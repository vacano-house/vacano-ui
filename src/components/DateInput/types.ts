import type { InputHTMLAttributes } from 'react'

import type { CalendarLabels, CalendarMode, CalendarPreset, DateRangeValue } from '../Calendar'
import {
  HotkeyComponentOptions,
  HotkeyKeys,
  VacanoComponentProps,
  VacanoComponentSize,
} from '../../lib'

export type DateInputVariant = 'normal' | 'error'

export type DateInputClassNames = {
  label?: string
  field?: string
  input?: string
  button?: string
  message?: string
  /** The popup (or bottom sheet) holding the calendar */
  calendar?: string
}

/** Every text the field and its calendar write; anything omitted keeps its English default */
export type DateInputLabels = CalendarLabels & {
  /** The calendar button's `aria-label`. Default `'Open calendar'` */
  openCalendar?: string
  /** Under a field holding a date that does not exist. Default `'Enter a valid date'` */
  invalidDate?: string
  /** Under a field holding a date outside `minDate`…`maxDate`. Default `'This date is not available'` */
  outOfRange?: string
  /** Bottom sheet title when there is no `label`. Default `'Select date'` */
  sheetTitle?: string
  /** The bottom sheet's close button. Default `'Close'` */
  close?: string
}

type DateInputSingleProps = {
  range?: false
  /** The date in the field */
  value: Date | null
  /** Called once a date is typed in full or picked, and with `null` once the field is emptied */
  onChange: (value: Date | null) => void
  presets?: CalendarPreset<Date>[]
  onPreset?: (preset: CalendarPreset<Date>) => void
}

type DateInputRangeProps = {
  /** A period in one field: `01.09.2025 – 16.09.2025` */
  range: true
  value: DateRangeValue
  /** Called once each end is a whole date or empty */
  onChange: (value: DateRangeValue) => void
  presets?: CalendarPreset<DateRangeValue>[]
  onPreset?: (preset: CalendarPreset<DateRangeValue>) => void
}

export type DateInputBaseProps = VacanoComponentProps<HTMLInputElement, DateInputClassNames> &
  Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'className' | 'size' | 'value' | 'defaultValue' | 'onChange' | 'prefix' | 'type'
  > & {
    /** What the value is precise to: typed as `dd.mm.yyyy`, `mm.yyyy` or `yyyy`. Default `'date'` */
    mode?: CalendarMode
    /** Months side by side in the popup (the bottom sheet shows one). Default `1` */
    numberOfMonths?: number
    /** First date that can be typed or picked, included */
    minDate?: Date
    /** Last date that can be typed or picked, included */
    maxDate?: Date
    /** Month and weekday names of the calendar. Default `'en'` */
    locale?: string
    /** First day of the calendar week. Default `1` */
    weekStartsOn?: 0 | 1
    /** A time too: `dd.mm.yyyy HH:mm` (`mode="date"` only) */
    withTime?: boolean
    /** Where the calendar opens: a bottom sheet at 767px and narrower with `'auto'` */
    mobile?: 'auto' | boolean
    labels?: DateInputLabels
    label?: string
    /** Helper text under the field; a bad typed date replaces it with its own message */
    message?: string
    variant?: DateInputVariant
    size?: VacanoComponentSize
    fullWidth?: boolean
    /** Portal node for the popup (for overflow hidden containers) */
    portalRenderNode?: HTMLElement | null
    /** Key combination that focuses the field */
    hotkey?: HotkeyKeys
    /** Extra hotkey options; `description` defaults to "Focus {label}" */
    hotkeyOptions?: HotkeyComponentOptions
  }

export type DateInputProps = DateInputBaseProps & (DateInputSingleProps | DateInputRangeProps)
