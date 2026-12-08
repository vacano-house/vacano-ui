import type { CalendarLabels, CalendarMode, CalendarPreset, DateRangeValue } from '../Calendar'
import {
  HotkeyComponentOptions,
  HotkeyKeys,
  VacanoComponentProps,
  VacanoComponentSize,
} from '../../lib'

export type DatePickerMode = CalendarMode

export type DatePickerVariant = 'normal' | 'error'

/**
 * @deprecated Unused since 2.1: the popup places itself. Kept so 2.1 stays a minor
 * release; removed in the next major.
 */
export type DatePickerPosition = 'top' | 'bottom'

export type DatePickerClassNames = {
  /** The field-like button */
  trigger?: string
  /** The popup (or the bottom sheet) holding the calendar */
  calendar?: string
  /** Month / year header inside the calendar */
  header?: string
  /** Each grid of the calendar */
  grid?: string
  /** Each calendar cell */
  cell?: string
}

/** Texts of the picker itself; the calendar's own texts come from `CalendarLabels` */
export type DatePickerLabels = CalendarLabels & {
  /** Title of the bottom sheet when there is no `label`. Default `'Select date'` */
  sheetTitle?: string
  /** The bottom sheet's close button. Default `'Close'` */
  close?: string
}

type DatePickerSingleProps = {
  range?: false
  /** Selected date */
  value?: Date | null
  /** Called with the picked date */
  onChange?: (date: Date | null) => void
  presets?: CalendarPreset<Date>[]
  onPreset?: (preset: CalendarPreset<Date>) => void
}

type DatePickerRangeProps = {
  /** Pick a period: `[start, end]` */
  range: true
  value: DateRangeValue
  /** Called on every pick: `[start, null]`, then `[start, end]` */
  onChange: (value: DateRangeValue) => void
  presets?: CalendarPreset<DateRangeValue>[]
  onPreset?: (preset: CalendarPreset<DateRangeValue>) => void
}

export type DatePickerBaseProps = VacanoComponentProps<HTMLDivElement, DatePickerClassNames> & {
  /** What the value is precise to. Default `'date'` */
  mode?: DatePickerMode
  /** Display format using Go-style date formatting (e.g. "02.01.2006", "January 2006") */
  displayFormat?: string
  /** Placeholder text when no date selected */
  placeholder?: string
  /** Locale for month/weekday names (e.g. "en-US", "ru", "de") */
  locale?: string
  /** First day of week: 0 = Sunday, 1 = Monday */
  weekStartsOn?: 0 | 1
  /** Minimum selectable date */
  minDate?: Date
  /** Maximum selectable date */
  maxDate?: Date
  /** Months side by side in the popup (the bottom sheet always shows one). Default `1` */
  numberOfMonths?: number
  /** Pick a time too (`mode="date"` only); the popup stays open to set it */
  withTime?: boolean
  /** Where the calendar opens: a bottom sheet at 767px and narrower with `'auto'` */
  mobile?: 'auto' | boolean
  /** Texts of the picker and its calendar */
  labels?: DatePickerLabels
  /** Input size variant */
  size?: VacanoComponentSize
  /** Input style variant */
  variant?: DatePickerVariant
  /** Key combination that opens the calendar */
  hotkey?: HotkeyKeys
  /** Extra hotkey options; `description` defaults to "Open {label}" */
  hotkeyOptions?: HotkeyComponentOptions
  /** Whether the picker is disabled */
  disabled?: boolean
  /** Full width mode */
  fullWidth?: boolean
  /** Label text */
  label?: string
  /** Portal render node for the popup (for overflow hidden containers) */
  portalRenderNode?: HTMLElement | null
  /** Controlled open state */
  open?: boolean
  /** Callback when the calendar opens */
  onOpen?: () => void
  /** Callback when the calendar closes */
  onClose?: () => void
  /** Message text below the picker */
  message?: string
}

export type DatePickerProps = DatePickerBaseProps & (DatePickerSingleProps | DatePickerRangeProps)
