import {
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { createPortal } from 'react-dom'

import {
  DEFAULT_LABELS,
  DEFAULT_MAX_HEIGHT,
  DRAG_THRESHOLD_PX,
  EXIT_DURATION_MS,
  NO_DRAG_SELECTOR,
  OFFSET_VAR,
  SWIPE_FLICK_MAX_IDLE_MS,
} from './constants'
import { getFocusableElements, lockBodyScroll, shouldCloseOnRelease } from './helpers'
import {
  StyledBody,
  StyledClose,
  StyledFooter,
  StyledHandle,
  StyledHeader,
  StyledOverlay,
  StyledSheet,
  StyledTitle,
} from './styled'
import { BottomSheetProps } from './types'
import { X } from '../../icons/Lucide'
import { HotkeyLayer, newClassNameGetter } from '../../lib'

const css = newClassNameGetter('bottom-sheet')

type DragState = {
  pointerId: number
  startY: number
  lastY: number
  lastTime: number
  /** Downward speed, px/ms */
  velocity: number
  /** Current downward offset of the sheet, px */
  offset: number
  /** The press moved past the threshold and became a drag */
  active: boolean
}

const getActiveElement = (): Element | null => {
  return typeof document === 'undefined' ? null : document.activeElement
}

const isRenderable = (node: unknown): boolean => {
  return node !== undefined && node !== null && node !== false
}

export const BottomSheet = ({
  children,
  className,
  classnames,
  closeOnEscape = true,
  closeOnOverlayClick = true,
  footer,
  fullHeight = false,
  labels,
  maxHeight = DEFAULT_MAX_HEIGHT,
  onClose,
  onKeyDown,
  open,
  portalRenderNode,
  ref,
  showCloseButton = true,
  showHandle = true,
  swipeToClose = true,
  title,
  ...rest
}: BottomSheetProps) => {
  const titleId = useId()
  const sheetRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<DragState | null>(null)
  const openRef = useRef(open)
  const overlayPressedRef = useRef(false)

  // The sheet stays mounted through its exit animation. Focus to restore on close is read
  // while rendering the opening, before any `autoFocus` child inside the sheet takes it.
  const [mounted, setMounted] = useState(open)
  const [prevOpen, setPrevOpen] = useState(open)
  const [returnFocusTo, setReturnFocusTo] = useState<Element | null>(() =>
    open ? getActiveElement() : null,
  )

  if (open !== prevOpen) {
    setPrevOpen(open)

    if (open) {
      setMounted(true)
      setReturnFocusTo(getActiveElement())
    }
  }

  useImperativeHandle(ref, () => (mounted ? sheetRef.current : null) as HTMLDivElement, [mounted])

  useLayoutEffect(() => {
    openRef.current = open
  }, [open])

  useEffect(() => {
    if (open || !mounted) return

    const timer = window.setTimeout(() => setMounted(false), EXIT_DURATION_MS)

    return () => window.clearTimeout(timer)
  }, [open, mounted])

  useEffect(() => {
    if (!mounted) return

    return lockBodyScroll()
  }, [mounted])

  useEffect(() => {
    if (!open) return

    const sheet = sheetRef.current

    if (sheet) {
      sheet.style.setProperty(OFFSET_VAR, '0px')

      if (!sheet.contains(document.activeElement)) {
        sheet.focus({ preventScroll: true })
      }
    }

    return () => {
      const active = document.activeElement
      // The owner moved focus somewhere on purpose: leave it there
      if (active && active !== document.body && !sheet?.contains(active)) return

      if (
        returnFocusTo instanceof HTMLElement &&
        returnFocusTo !== document.body &&
        returnFocusTo.isConnected
      ) {
        returnFocusTo.focus({ preventScroll: true })
      }
    }
  }, [open, returnFocusTo])

  if (!mounted || typeof document === 'undefined') {
    return null
  }

  const closing = !open
  const canSwipe = swipeToClose && open && Boolean(onClose)
  const hasTitle = isRenderable(title)
  const hasCloseButton = showCloseButton && Boolean(onClose)
  const hasHeader = hasTitle || hasCloseButton
  const bodyPaddingTop = hasHeader ? 4 : showHandle ? 8 : 20

  const handleClose = () => {
    onClose?.()
  }

  const handleOverlayMouseDown = (event: ReactMouseEvent<HTMLDivElement>) => {
    // Only a press that starts on the backdrop itself counts as an overlay click, so a text
    // selection dragged out of the sheet does not close it
    overlayPressedRef.current = event.target === event.currentTarget

    // Keep focus inside the sheet when the backdrop is pressed
    if (overlayPressedRef.current) event.preventDefault()
  }

  const handleOverlayClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    const pressed = overlayPressedRef.current
    overlayPressedRef.current = false

    if (closeOnOverlayClick && pressed && event.target === event.currentTarget) {
      onClose?.()
    }
  }

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)

    if (event.defaultPrevented || event.key !== 'Tab') return

    const sheet = sheetRef.current
    const active = document.activeElement

    // Keys from a portal rendered inside the sheet (a nested sheet, a dropdown) are theirs
    if (!sheet || (active !== sheet && !sheet.contains(active))) return

    const focusable = getFocusableElements(sheet)
    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    if (!first || !last) {
      event.preventDefault()
      return
    }

    if (event.shiftKey && (active === first || active === sheet)) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && active === last) {
      event.preventDefault()
      first.focus()
    }
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!canSwipe || dragRef.current?.active) return
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (event.target instanceof Element && event.target.closest(NO_DRAG_SELECTOR)) return

    dragRef.current = {
      pointerId: event.pointerId,
      startY: event.clientY,
      lastY: event.clientY,
      lastTime: event.timeStamp,
      velocity: 0,
      offset: 0,
      active: false,
    }
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    const sheet = sheetRef.current

    if (!drag || !sheet || drag.pointerId !== event.pointerId) return

    const delta = event.clientY - drag.startY

    if (!drag.active) {
      // The press ended outside the drag area before it became a drag
      if (event.buttons === 0) {
        dragRef.current = null
        return
      }

      if (Math.abs(delta) < DRAG_THRESHOLD_PX) return

      // Capture only once it is a drag, so a plain click still reaches its target
      drag.active = true
      event.currentTarget.setPointerCapture(event.pointerId)
      sheet.style.transition = 'none'
    }

    const elapsed = event.timeStamp - drag.lastTime

    if (elapsed > 0) {
      const speed = (event.clientY - drag.lastY) / elapsed
      drag.velocity = drag.velocity * 0.2 + speed * 0.8
    }

    drag.lastY = event.clientY
    drag.lastTime = event.timeStamp
    drag.offset = Math.max(0, delta)
    sheet.style.setProperty(OFFSET_VAR, `${drag.offset}px`)
  }

  const handlePointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current

    if (!drag || drag.pointerId !== event.pointerId) return

    dragRef.current = null

    const sheet = sheetRef.current

    if (!drag.active || !sheet) return

    sheet.style.transition = ''

    const idle = event.timeStamp - drag.lastTime > SWIPE_FLICK_MAX_IDLE_MS
    const close =
      event.type === 'pointerup' &&
      shouldCloseOnRelease({
        offset: drag.offset,
        height: sheet.offsetHeight,
        velocity: idle ? 0 : drag.velocity,
      })

    if (!close) {
      sheet.style.setProperty(OFFSET_VAR, '0px')
      return
    }

    // The exit animation continues from the dragged position
    onClose?.()

    window.requestAnimationFrame(() => {
      // The owner kept the sheet open: slide it back
      if (openRef.current) sheet.style.setProperty(OFFSET_VAR, '0px')
    })
  }

  const dragHandlers = {
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerEnd,
    onPointerCancel: handlePointerEnd,
    onLostPointerCapture: handlePointerEnd,
  }

  return createPortal(
    <HotkeyLayer active={open} onEscape={closeOnEscape ? onClose : undefined}>
      <StyledOverlay
        className={css('overlay', classnames?.overlay)}
        onMouseDown={handleOverlayMouseDown}
        onClick={handleOverlayClick}
        $closing={closing}
      >
        <StyledSheet
          role="dialog"
          aria-modal="true"
          aria-labelledby={hasTitle ? titleId : undefined}
          tabIndex={-1}
          {...rest}
          ref={sheetRef}
          className={css('sheet', className, classnames?.sheet)}
          onKeyDown={handleKeyDown}
          $closing={closing}
          $fullHeight={fullHeight}
          $maxHeight={maxHeight}
        >
          {showHandle && (
            <StyledHandle
              {...dragHandlers}
              aria-hidden="true"
              className={css('handle', classnames?.handle)}
              $draggable={canSwipe}
            />
          )}
          {hasHeader && (
            <StyledHeader
              {...dragHandlers}
              className={css('header', classnames?.header)}
              $draggable={canSwipe}
              $withHandle={showHandle}
            >
              {hasTitle && (
                <StyledTitle id={titleId} className={css('title', classnames?.title)}>
                  {title}
                </StyledTitle>
              )}
              {hasCloseButton && (
                <StyledClose
                  variant="transparent"
                  size="default"
                  icon={<X />}
                  aria-label={labels?.close ?? DEFAULT_LABELS.close}
                  className={css('close', classnames?.close)}
                  onClick={handleClose}
                />
              )}
            </StyledHeader>
          )}
          <StyledBody className={css('body', classnames?.body)} $paddingTop={bodyPaddingTop}>
            {children}
          </StyledBody>
          {isRenderable(footer) && (
            <StyledFooter className={css('footer', classnames?.footer)}>{footer}</StyledFooter>
          )}
        </StyledSheet>
      </StyledOverlay>
    </HotkeyLayer>,
    portalRenderNode ?? document.body,
  )
}
