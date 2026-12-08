import type { ChangeEventHandler, InputHTMLAttributes } from 'react'

import { HotkeyComponentOptions, HotkeyKeys, VacanoComponentProps } from '../../lib'

export type ToggleCardVariant = 'normal' | 'error'

export type ToggleCardClassNames = {
  toggle?: string
  content?: string
  label?: string
  description?: string
}

export type ToggleCardProps = VacanoComponentProps<HTMLInputElement, ToggleCardClassNames> &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'onChange' | 'className'> & {
    checked: boolean
    onChange: ChangeEventHandler<HTMLInputElement>
    label: string
    description?: string
    fullWidth?: boolean
    variant?: ToggleCardVariant
    /** Key combination that toggles the control */
    hotkey?: HotkeyKeys
    /** Extra hotkey options; `description` defaults to the label */
    hotkeyOptions?: HotkeyComponentOptions
  }
