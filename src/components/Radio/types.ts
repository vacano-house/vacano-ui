import type { ChangeEventHandler, InputHTMLAttributes, ReactNode } from 'react'

import { HotkeyComponentOptions, HotkeyKeys, VacanoComponentProps } from '../../lib'

export type RadioVariant = 'normal' | 'error'

export type RadioClassNames = {
  input?: string
  box?: string
  dot?: string
  label?: string
}

export type RadioProps = VacanoComponentProps<HTMLInputElement, RadioClassNames> &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'onChange' | 'className'> & {
    checked: boolean
    onChange: ChangeEventHandler<HTMLInputElement>
    label?: ReactNode
    variant?: RadioVariant
    /** Key combination that selects the radio */
    hotkey?: HotkeyKeys
    /** Extra hotkey options; `description` defaults to the label */
    hotkeyOptions?: HotkeyComponentOptions
  }
