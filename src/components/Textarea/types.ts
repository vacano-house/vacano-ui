import type { TextareaHTMLAttributes } from 'react'

import { HotkeyComponentOptions, HotkeyKeys, VacanoComponentProps } from '../../lib'

export type TextareaClassNames = {
  textarea?: string
  label?: string
}

export type TextareaVariant = 'normal' | 'error'

export type TextareaProps = VacanoComponentProps<HTMLTextAreaElement, TextareaClassNames> &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'> & {
    fullWidth?: boolean
    label?: string
    variant?: TextareaVariant
    /** Key combination that focuses the textarea */
    hotkey?: HotkeyKeys
    /** Extra hotkey options; `description` defaults to "Focus {label}" */
    hotkeyOptions?: HotkeyComponentOptions
    message?: string
    count?: number
  }
