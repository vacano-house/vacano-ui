import type { HTMLAttributes, ReactNode } from 'react'

import { VacanoComponentProps } from '../../lib'

export type HotkeysCheatSheetClassNames = {
  group?: string
  title?: string
  row?: string
  description?: string
  keys?: string
}

export type HotkeysCheatSheetProps = VacanoComponentProps<
  HTMLDivElement,
  HotkeysCheatSheetClassNames
> &
  Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'children'> & {
    /** Also list hotkeys suspended by an open overlay, dimmed. Default `false` */
    showInactive?: boolean
    /** Group name for hotkeys registered without `group`. Default `'General'` */
    defaultGroup?: string
    /** Shown when nothing is registered. Default `'No hotkeys available'` */
    emptyMessage?: ReactNode
    /** Shown while hotkeys are globally disabled. Default `'Hotkeys are turned off'` */
    disabledMessage?: ReactNode
  }
