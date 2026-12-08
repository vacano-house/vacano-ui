import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

import styled from '@emotion/styled'

import { Hotkey } from '../Hotkey'
import { alpha, COLORS, VacanoComponentSize, type UseHotkeyResult } from '../../lib'

const HINT_CLASS = 'vacano_hotkey-hint'

/** Gap between content and the hint, matches the gap inside buttons */
const REVEAL_GAP = 6

const EASE_OUT = 'cubic-bezier(0.2, 0, 0, 1)'

const hiddenHint = `
  opacity: 0;
  transform: translateX(-2px);
`

const shownHint = `
  opacity: 1;
  transform: none;
`

const StyledHint = styled(Hotkey)`
  flex-shrink: 0;
  /* one muted tone in every field and control, whatever its text colour */
  color: ${alpha(COLORS.black, 55)};
  pointer-events: none;
  user-select: none;
  transition:
    opacity 0.15s ease,
    transform 0.2s ${EASE_OUT};

  &[data-hint='hover'],
  &[data-hint='idle'] {
    ${hiddenHint}
  }

  &[data-reveal='host'] {
    *:hover > &[data-hint='hover'],
    *:focus-visible > &[data-hint='hover'],
    input:focus-visible ~ &[data-hint='hover'] {
      ${shownHint}
    }
  }

  &[data-reveal='field'] {
    *:hover > &[data-hint='hover'] {
      ${shownHint}
    }

    /* hidden while the field has focus, even under the pointer or in 'always' mode */
    *:focus-within > &[data-hint],
    *:focus-within:hover > &[data-hint] {
      ${hiddenHint}
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: opacity 0.15s ease;
    transform: none !important;
  }
`

type HotkeyHintProps = {
  hotkey: UseHotkeyResult
  size?: VacanoComponentSize
  /**
   * `host`: shows while the parent element is hovered or keyboard-focused (checkboxes,
   * toggles, cards). `field`: shows on hover and hides while the field has focus.
   */
  reveal: 'host' | 'field'
  className?: string
}

/**
 * Hotkey hint that fades in inside its parent. Must be a direct child of the hovered
 * element. Renders nothing when hints are off.
 */
export const HotkeyHint = ({ hotkey, size = 'default', reveal, className }: HotkeyHintProps) => {
  if (!hotkey.hint) return null

  return (
    <StyledHint
      keys={hotkey.keys}
      size={size}
      aria-hidden
      title=""
      data-hint={hotkey.hint}
      data-reveal={reveal}
      className={[HINT_CLASS, className].filter(Boolean).join(' ')}
    />
  )
}

/**
 * Hint pinned to the right edge of a field whose text runs underneath it (Autocomplete,
 * Textarea). Its background masks the text while it is visible on hover.
 */
export const OverlayHotkeyHint = styled(HotkeyHint)`
  position: absolute;
  right: 10px;
  padding: 2px 0 2px 8px;
  background: linear-gradient(to right, transparent, ${COLORS.white} 8px);
`

const StyledReveal = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${REVEAL_GAP}px;
  min-width: 0;
  max-width: 100%;
  transition: transform 0.2s ${EASE_OUT};

  & > .${HINT_CLASS} {
    transition:
      opacity 0.15s ease,
      transform 0.2s ${EASE_OUT};
  }

  &[data-hint='hover'],
  &[data-hint='idle'] {
    transform: translateX(var(--vacano-hotkey-shift, 0px));

    & > .${HINT_CLASS} {
      ${hiddenHint}
    }
  }

  *:hover > &[data-hint='hover'],
  *:focus-visible > &[data-hint='hover'] {
    transform: none;

    & > .${HINT_CLASS} {
      ${shownHint}
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    & > .${HINT_CLASS} {
      transition: opacity 0.15s ease;
    }
  }
`

type HotkeyRevealProps = {
  hotkey: UseHotkeyResult
  size?: VacanoComponentSize
  children?: ReactNode
}

/**
 * Wraps the content of a button-like element and appends the hotkey hint. The hint's
 * space is always reserved, so the element never changes size; at rest the content is
 * shifted to stay visually centred, on hover it slides aside and the keys fade in.
 * Must be a direct child of the hovered element.
 */
export const HotkeyReveal = ({ hotkey, size = 'default', children }: HotkeyRevealProps) => {
  const ref = useRef<HTMLSpanElement>(null)
  const [shift, setShift] = useState(0)
  const visible = hotkey.hint !== null
  const signature = hotkey.keys.join('+')

  useLayoutEffect(() => {
    const hint = ref.current?.querySelector<HTMLElement>(`.${HINT_CLASS}`)
    if (!visible || !hint) return

    const measure = () => setShift((hint.offsetWidth + REVEAL_GAP) / 2)
    measure()

    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(hint)
    return () => observer.disconnect()
  }, [visible, signature])

  if (!visible) return <>{children}</>

  return (
    <StyledReveal
      ref={ref}
      data-hint={hotkey.hint}
      style={{ '--vacano-hotkey-shift': `${shift}px` } as CSSProperties}
    >
      {children}
      <Hotkey keys={hotkey.keys} size={size} aria-hidden title="" className={HINT_CLASS} />
    </StyledReveal>
  )
}
