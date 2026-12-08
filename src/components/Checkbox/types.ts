import type { ChangeEventHandler, InputHTMLAttributes, ReactNode } from 'react'

import { HotkeyComponentOptions, HotkeyKeys, VacanoComponentProps } from '../../lib'

export type CheckboxVariant = 'normal' | 'error'

export type CheckboxClassNames = {
  input?: string
  box?: string
  icon?: string
  label?: string
}

export type CheckboxProps = VacanoComponentProps<HTMLInputElement, CheckboxClassNames> &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'onChange' | 'className'> & {
    checked: boolean
    onChange: ChangeEventHandler<HTMLInputElement>
    indeterminate?: boolean
    label?: ReactNode
    variant?: CheckboxVariant
    /** Key combination that toggles the control */
    hotkey?: HotkeyKeys
    /** Extra hotkey options; `description` defaults to the label */
    hotkeyOptions?: HotkeyComponentOptions
  }
