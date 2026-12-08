import type { InputHTMLAttributes } from 'react'

import {
  HotkeyComponentOptions,
  HotkeyKeys,
  VacanoComponentProps,
  VacanoComponentSize,
} from '../../lib'

export type AutocompleteClassNames = {
  input?: string
  label?: string
  dropdown?: string
  item?: string
}

export type AutocompleteVariant = 'normal' | 'error'

export type AutocompleteSuggestion = {
  id: string
  value: string
  image_url: string | null
}

export type AutocompleteValue = {
  value: string
  image_url: string | null
}

export type AutocompleteProps = VacanoComponentProps<HTMLInputElement, AutocompleteClassNames> &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'size' | 'onChange' | 'value'> & {
    value?: AutocompleteValue
    onChange?: (value: AutocompleteValue) => void
    onSearch: (query: string) => Promise<AutocompleteSuggestion[]>
    debounceMs?: number
    minChars?: number
    fullWidth?: boolean
    label?: string
    size?: VacanoComponentSize
    variant?: AutocompleteVariant
    /** Key combination that focuses the input */
    hotkey?: HotkeyKeys
    /** Extra hotkey options; `description` defaults to "Focus {label}" */
    hotkeyOptions?: HotkeyComponentOptions
    noResultsMessage?: string
    message?: string
    portalRenderNode?: HTMLElement | null
  }
