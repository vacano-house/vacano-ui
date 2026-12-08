import type { HTMLAttributes, ReactNode } from 'react'

import { VacanoComponentProps, VacanoComponentSize } from '../../lib'

export type KbdProps = VacanoComponentProps<HTMLElement> &
  Omit<HTMLAttributes<HTMLElement>, 'className' | 'children'> & {
    /** Key label, e.g. `⌘`, `K`, `Esc` */
    children: ReactNode
    /** `compact` (16px) fits compact buttons, `default` is 18px tall */
    size?: VacanoComponentSize
  }
