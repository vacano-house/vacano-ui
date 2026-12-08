import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from 'react'
import { createPortal } from 'react-dom'

import styled from '@emotion/styled'

import { DROPDOWN_SURFACE } from './field'
import { BottomSheet } from '../BottomSheet'
import { HotkeyLayer, KEYFRAMES, Z_INDEX } from '../../lib'

/** Width at and below which pickers open a bottom sheet with `mobile="auto"` */
export const PICKER_MOBILE_QUERY = '(max-width: 767px)'

const GAP = 4
const VIEWPORT_MARGIN = 8

const subscribeToQuery = (query: string) => (onChange: () => void) => {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {}
  const list = window.matchMedia(query)
  list.addEventListener('change', onChange)
  return () => list.removeEventListener('change', onChange)
}

/** Resolves a picker's `mobile` prop: `'auto'` follows the screen width */
export const useMobilePicker = (mobile: 'auto' | boolean = 'auto'): boolean => {
  const matches = useSyncExternalStore(
    subscribeToQuery(PICKER_MOBILE_QUERY),
    () =>
      typeof window !== 'undefined' && Boolean(window.matchMedia?.(PICKER_MOBILE_QUERY).matches),
    () => false,
  )
  return mobile === 'auto' ? matches : mobile
}

const StyledPopup = styled.div<{ $portal: boolean }>`
  position: ${({ $portal }) => ($portal ? 'fixed' : 'absolute')};
  z-index: ${({ $portal }) => ($portal ? Z_INDEX.portalDropdown : Z_INDEX.dropdown)};
  padding: 12px;
  /* size to the calendar, not to the (narrower) field it hangs from */
  width: max-content;
  max-width: calc(100vw - ${VIEWPORT_MARGIN * 2}px);
  ${DROPDOWN_SURFACE}
  animation: ${KEYFRAMES.fadeIn} 0.12s ease-out;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

type Placement = { vertical: 'bottom' | 'top'; top: number; left: number }

type PickerPopupProps = {
  open: boolean
  /** The field the popup belongs to: positions it and counts as "inside" for outside clicks */
  anchorRef: RefObject<HTMLElement | null>
  /** Where focus goes back when the popup closes with the focus inside it */
  returnFocusRef?: RefObject<HTMLElement | null>
  onClose: () => void
  /** Render a bottom sheet instead of a popup */
  mobile: boolean
  /** Title of the bottom sheet and accessible name of the popup */
  title: string
  closeLabel?: string
  portalRenderNode?: HTMLElement | null
  className?: string
  /** Gets `true` inside the bottom sheet: render the content full width */
  children: (fullWidth: boolean) => ReactNode
}

/**
 * The surface a picker opens: a popup under its field (flipping above near the bottom of
 * the screen, shifting left near the right edge), or a bottom sheet on phones. Escape and
 * a click outside close it; page hotkeys are suspended while it is open.
 */
export const PickerPopup = ({
  open,
  anchorRef,
  returnFocusRef,
  onClose,
  mobile,
  title,
  closeLabel,
  portalRenderNode,
  className,
  children,
}: PickerPopupProps) => {
  const popupRef = useRef<HTMLDivElement>(null)
  const [placement, setPlacement] = useState<Placement>({ vertical: 'bottom', top: 0, left: 0 })

  const place = useCallback(() => {
    const anchor = anchorRef.current
    const popup = popupRef.current
    if (!anchor || !popup) return

    const rect = anchor.getBoundingClientRect()
    const height = popup.offsetHeight
    const width = popup.offsetWidth
    const below = window.innerHeight - rect.bottom - GAP
    const above = rect.top - GAP
    const vertical = below < height && above > below ? 'top' : 'bottom'

    // keep the popup inside the viewport horizontally
    const overflowRight = rect.left + width - (window.innerWidth - VIEWPORT_MARGIN)
    const shift = overflowRight > 0 ? -Math.min(overflowRight, rect.left - VIEWPORT_MARGIN) : 0

    if (portalRenderNode) {
      setPlacement({
        vertical,
        top: vertical === 'bottom' ? rect.bottom + GAP : rect.top - height - GAP,
        left: rect.left + shift,
      })
    } else {
      setPlacement({ vertical, top: 0, left: shift })
    }
  }, [anchorRef, portalRenderNode])

  useLayoutEffect(() => {
    if (!open || mobile) return
    place()
    // the content may grow after mount (overlay views, time fields)
    const observer =
      typeof ResizeObserver !== 'undefined' && popupRef.current ? new ResizeObserver(place) : null
    if (observer && popupRef.current) observer.observe(popupRef.current)
    window.addEventListener('resize', place)
    if (portalRenderNode) window.addEventListener('scroll', place, true)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', place)
      window.removeEventListener('scroll', place, true)
    }
  }, [mobile, open, place, portalRenderNode])

  // Click outside closes the popup (the sheet handles its own overlay)
  useEffect(() => {
    if (!open || mobile) return
    const handleMouseDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (anchorRef.current?.contains(target) || popupRef.current?.contains(target)) return
      onClose()
    }
    document.addEventListener('mousedown', handleMouseDown)
    return () => document.removeEventListener('mousedown', handleMouseDown)
  }, [anchorRef, mobile, onClose, open])

  // Focus that was inside the popup goes back to the field when it closes
  const wasOpen = useRef(open)
  useEffect(() => {
    if (wasOpen.current && !open) {
      const active = document.activeElement
      if (!active || active === document.body) returnFocusRef?.current?.focus()
    }
    wasOpen.current = open
  }, [open, returnFocusRef])

  const handleClose = () => {
    const inside = popupRef.current?.contains(document.activeElement)
    onClose()
    if (inside) returnFocusRef?.current?.focus()
  }

  if (mobile) {
    return (
      <BottomSheet
        open={open}
        onClose={handleClose}
        title={title}
        labels={closeLabel ? { close: closeLabel } : undefined}
        className={className}
      >
        {children(true)}
      </BottomSheet>
    )
  }

  if (!open) return null

  const popup = (
    <HotkeyLayer onEscape={handleClose}>
      <StyledPopup
        ref={popupRef}
        role="dialog"
        aria-label={title}
        data-placement={placement.vertical}
        $portal={Boolean(portalRenderNode)}
        className={className}
        style={
          portalRenderNode
            ? { top: placement.top, left: placement.left }
            : placement.vertical === 'bottom'
              ? { top: `calc(100% + ${GAP}px)`, left: placement.left }
              : { bottom: `calc(100% + ${GAP}px)`, left: placement.left }
        }
      >
        {children(false)}
      </StyledPopup>
    </HotkeyLayer>
  )

  return portalRenderNode ? createPortal(popup, portalRenderNode) : popup
}
