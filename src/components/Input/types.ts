import type { InputHTMLAttributes, ReactNode } from 'react'

import {
  HotkeyComponentOptions,
  HotkeyKeys,
  VacanoComponentProps,
  VacanoComponentSize,
} from '../../lib'

export type InputClassNames = {
  input?: string
  label?: string
  prefix?: string
}

export type InputVariant = 'normal' | 'error'

export type InputProps = VacanoComponentProps<HTMLInputElement, InputClassNames> &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'size' | 'prefix'> & {
    fullWidth?: boolean
    label?: string
    size?: VacanoComponentSize
    variant?: InputVariant
    message?: string
    prefix?: ReactNode
    /** Key combination that focuses the input, e.g. `['/']` or `['Mod', 'K']` */
    hotkey?: HotkeyKeys
    /** Extra hotkey options; `description` defaults to "Focus {label}" */
    hotkeyOptions?: HotkeyComponentOptions
  }
