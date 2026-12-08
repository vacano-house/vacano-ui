import type { HTMLAttributes, ReactNode } from 'react'

import { VacanoComponentProps } from '../../lib'

export type BottomSheetClassNames = {
  overlay?: string
  sheet?: string
  handle?: string
  header?: string
  title?: string
  close?: string
  body?: string
  footer?: string
}

export type BottomSheetLabels = {
  /** Accessible name of the close button. Default `'Close'` */
  close?: string
}

export type BottomSheetProps = VacanoComponentProps<HTMLDivElement, BottomSheetClassNames> &
  Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'title'> & {
    /** Shows the sheet. It stays mounted for the exit animation after `open` turns `false` */
    open: boolean
    /** Called by Escape, overlay click, the close button and a swipe down */
    onClose?: () => void
    /** Header title; also names the dialog via `aria-labelledby` */
    title?: ReactNode
    /** Scrollable body */
    children?: ReactNode
    /** Area pinned below the body (actions); stays visible while the body scrolls */
    footer?: ReactNode
    /** Close on a click on the dimmed overlay. Default `true` */
    closeOnOverlayClick?: boolean
    /** Close on Escape when `onClose` is set. Default `true` */
    closeOnEscape?: boolean
    /** Drag the handle or header down to close. Needs `onClose`. Default `true` */
    swipeToClose?: boolean
    /** Show the grab bar at the top. Default `true` */
    showHandle?: boolean
    /** Show the close button in the header. Needs `onClose`. Default `true` */
    showCloseButton?: boolean
    /** Maximum sheet height, any CSS length. Default `'90dvh'` */
    maxHeight?: string
    /** Make the sheet `maxHeight` tall even with little content. Default `false` */
    fullHeight?: boolean
    /** Texts of built-in controls. Default `{ close: 'Close' }` */
    labels?: BottomSheetLabels
    /** Element the sheet is portaled into. Default `document.body` */
    portalRenderNode?: HTMLElement | null
  }
