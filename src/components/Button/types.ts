import type { HTMLAttributes, ReactNode } from 'react'

import {
  HotkeyComponentOptions,
  HotkeyKeys,
  VacanoComponentProps,
  VacanoComponentSize,
} from '../../lib'

export type ButtonClassNames = {
  label?: string
  icon?: string
}

export type ButtonType = 'button' | 'submit' | 'reset' | 'link'
export type ButtonVariant =
  | 'normal'
  | 'system'
  | 'success'
  | 'warning'
  | 'danger'
  | 'transparent'
  | 'ghost'

export type ButtonProps = VacanoComponentProps<HTMLButtonElement, ButtonClassNames> &
  Omit<HTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
    children?: string
    disabled?: boolean
    fullWidth?: boolean
    icon?: ReactNode
    /** Key combination that clicks the button, e.g. `['Mod', 'S']`. Inactive while disabled or loading */
    hotkey?: HotkeyKeys
    /** Extra hotkey options; `description` defaults to the button label */
    hotkeyOptions?: HotkeyComponentOptions
    loading?: boolean
    size?: VacanoComponentSize
    type?: ButtonType
    variant?: ButtonVariant
  }
