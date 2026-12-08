import type { BottomSheetLabels } from './types'

export const DEFAULT_LABELS: Required<BottomSheetLabels> = {
  close: 'Close',
}

export const DEFAULT_MAX_HEIGHT = '90dvh'

/** Enter animation of the sheet and the overlay */
export const ENTER_DURATION_MS = 250

/** Exit animation; the sheet stays mounted this long after `open` turns `false` */
export const EXIT_DURATION_MS = 200

/** Deceleration curve close to the native iOS sheet */
export const SHEET_EASING = 'cubic-bezier(0.32, 0.72, 0, 1)'

/** CSS custom property holding the current drag offset of the sheet */
export const OFFSET_VAR = '--vacano-bottom-sheet-offset'

/** Pointer travel before a press on the handle or header becomes a drag */
export const DRAG_THRESHOLD_PX = 4

/** Share of the sheet height the sheet must be dragged down to close on release */
export const SWIPE_CLOSE_RATIO = 0.25

/** Downward speed (px/ms) that closes the sheet on release regardless of distance */
export const SWIPE_FLICK_VELOCITY = 0.5

/** A flick only counts if the pointer was still moving this recently before release */
export const SWIPE_FLICK_MAX_IDLE_MS = 100

/** Presses on these elements inside the drag area never start a drag */
export const NO_DRAG_SELECTOR =
  'button, a[href], input, select, textarea, label, [role="button"], [contenteditable]'

export const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'iframe',
  'audio[controls]',
  'video[controls]',
  '[contenteditable]:not([contenteditable="false"])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')
