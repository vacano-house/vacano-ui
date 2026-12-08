import { CalendarLabels } from './types'

export const DEFAULT_CALENDAR_LABELS: Required<CalendarLabels> = {
  previousMonth: 'Previous month',
  nextMonth: 'Next month',
  previousYear: 'Previous year',
  nextYear: 'Next year',
  previousYears: 'Previous years',
  nextYears: 'Next years',
  chooseMonth: 'choose a month',
  chooseYear: 'choose a year',
  presets: 'Presets',
  time: 'Time',
  timeStart: 'From',
  timeEnd: 'To',
}

/** Day cell size: pointer, touch (`pointer: coarse`), and the cap of a `fullWidth` calendar */
export const CALENDAR_CELL = {
  default: 36,
  touch: 44,
  fullWidthMax: 52,
} as const

/** Gap between months shown side by side */
export const CALENDAR_MONTHS_GAP = 24

/** Days in a week row */
export const WEEK_LENGTH = 7
