import type { ChangeEventHandler, InputHTMLAttributes, ReactNode } from 'react'

import { HotkeyComponentOptions, HotkeyKeys, VacanoComponentProps } from '../../lib'

export type ToggleVariant = 'normal' | 'error'

export type ToggleClassNames = {
  input?: string
  track?: string
  thumb?: string
  label?: string
}

export type ToggleProps = VacanoComponentProps<HTMLInputElement, ToggleClassNames> &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'onChange' | 'className'> & {
    checked: boolean
    onChange: ChangeEventHandler<HTMLInputElement>
    label?: ReactNode
    variant?: ToggleVariant
    /** Key combination that toggles the control */
    hotkey?: HotkeyKeys
    /** Extra hotkey options; `description` defaults to the label */
    hotkeyOptions?: HotkeyComponentOptions
  }
