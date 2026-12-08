import type { HTMLAttributes, ReactNode } from 'react'

import { VacanoComponentProps } from '../../lib'

export type DrawerPosition = 'left' | 'right' | 'top' | 'bottom'

export type DrawerProps = VacanoComponentProps<HTMLDivElement> &
  Omit<HTMLAttributes<HTMLDivElement>, 'className'> & {
    open: boolean
    animated?: boolean
    children?: ReactNode
    position?: DrawerPosition
    size?: string
    /**
     * Called when the user asks to close the drawer. With `closeOnEscape` (default) the
     * Escape key calls it.
     */
    onClose?: () => void
    /** Close on Escape when `onClose` is set. Default `true` */
    closeOnEscape?: boolean
  }
