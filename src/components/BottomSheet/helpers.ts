import { FOCUSABLE_SELECTOR, SWIPE_CLOSE_RATIO, SWIPE_FLICK_VELOCITY } from './constants'

type SwipeRelease = {
  /** How far the sheet is dragged down, px (never negative) */
  offset: number
  /** Height of the sheet, px */
  height: number
  /** Downward pointer speed at release, px/ms (negative when moving up) */
  velocity: number
}

/** Decides whether releasing a drag closes the sheet: far enough, or a fast flick down */
export const shouldCloseOnRelease = ({ offset, height, velocity }: SwipeRelease): boolean => {
  if (offset <= 0) return false
  if (height > 0 && offset >= height * SWIPE_CLOSE_RATIO) return true

  return velocity >= SWIPE_FLICK_VELOCITY
}

/** Elements reachable with Tab inside `container`, in DOM order */
export const getFocusableElements = (container: HTMLElement): HTMLElement[] => {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (element) =>
      element.tabIndex >= 0 && !element.closest('[inert]') && element.getClientRects().length > 0,
  )
}

let lockCount = 0
let restoreBodyStyles: (() => void) | null = null

/**
 * Locks page scroll and returns the unlock function. Reference-counted, so stacked sheets
 * share one lock and the original `overflow` / `padding-right` come back after the last one.
 */
export const lockBodyScroll = (): (() => void) => {
  if (typeof document === 'undefined') return () => {}

  if (lockCount === 0) {
    const { body, documentElement } = document
    const previousOverflow = body.style.overflow
    const previousPaddingRight = body.style.paddingRight
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth

    // Keep the page from shifting when a classic scrollbar disappears
    if (scrollbarWidth > 0) {
      const padding = parseFloat(window.getComputedStyle(body).paddingRight) || 0
      body.style.paddingRight = `${padding + scrollbarWidth}px`
    }
    body.style.overflow = 'hidden'

    restoreBodyStyles = () => {
      body.style.overflow = previousOverflow
      body.style.paddingRight = previousPaddingRight
    }
  }

  lockCount += 1
  let released = false

  return () => {
    if (released) return
    released = true
    lockCount -= 1

    if (lockCount === 0) {
      restoreBodyStyles?.()
      restoreBodyStyles = null
    }
  }
}
