import type { HTMLAttributes } from 'react'

import { HotkeyKeys, VacanoComponentProps, VacanoComponentSize } from '../../lib'

export type HotkeyClassNames = {
  key?: string
}

export type HotkeyProps = VacanoComponentProps<HTMLElement, HotkeyClassNames> &
  Omit<HTMLAttributes<HTMLElement>, 'className' | 'children'> & {
    /** Combination to display, e.g. `['Mod', 'Shift', 'P']` */
    keys: HotkeyKeys
    size?: VacanoComponentSize
  }
