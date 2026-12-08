import {
  HotkeyComponentOptions,
  HotkeyKeys,
  VacanoComponentProps,
  VacanoComponentSize,
} from '../../lib'

export type SelectOption = {
  value: string
  label: string
  disabled?: boolean
}

export type SelectVariant = 'normal' | 'error'

export type SelectClassNames = {
  label?: string
  trigger?: string
  dropdown?: string
  option?: string
}

export type SelectProps = VacanoComponentProps<HTMLDivElement, SelectClassNames> & {
  value: string
  options: SelectOption[]
  onChange?: (value: string) => void
  label?: string
  placeholder?: string
  variant?: SelectVariant
  /** Key combination that focuses the select and opens its options */
  hotkey?: HotkeyKeys
  /** Extra hotkey options; `description` defaults to "Open {label}" */
  hotkeyOptions?: HotkeyComponentOptions
  size?: VacanoComponentSize
  disabled?: boolean
  fullWidth?: boolean
  message?: string
  portalRenderNode?: HTMLElement | null
}
