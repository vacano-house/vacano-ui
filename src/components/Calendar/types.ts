import type { HTMLAttributes } from 'react'

import { VacanoComponentProps } from '../../lib'

/**
 * What a value is precise to, and so which grid picks it. A `month` value is the first day
 * of that month, a `year` value 1 January, both at local midnight.
 */
export type CalendarMode = 'date' | 'month' | 'year'

/** A period: first and last date, both included. Either end may be `null` while picking */
export type DateRangeValue = [Date | null, Date | null]

/**
 * A shortcut beside the grids ("Today", "Last 7 days") that picks its value in one click.
 * The application defines its own; the kit ships none.
 */
export type CalendarPreset<TValue extends Date | DateRangeValue> = {
  /** Stable id: the button's `data-preset` and how `onPreset` tells presets apart */
  key: string
  /** Button text. The kit translates nothing: pass a translated string */
  label: string
  /**
   * The value, computed from today (local midnight) on every render and click, so
   * "Last 7 days" stays current. The result is brought to `mode`, clamped to
   * `minDate`…`maxDate` and ordered; a preset wholly outside the bounds is disabled.
   */
  getValue: (today: Date) => TValue
}

/** Every text the calendar writes itself; month and weekday names come from `locale` */
export type CalendarLabels = {
  previousMonth?: string
  nextMonth?: string
  previousYear?: string
  nextYear?: string
  previousYears?: string
  nextYears?: string
  /** Read after a month title that opens the month grid: "November 2026, choose a month" */
  chooseMonth?: string
  /** Read after a year title that opens the year grid: "2026, choose a year" */
  chooseYear?: string
  /** `aria-label` of the presets group */
  presets?: string
  /** Caption of the single time field (`withTime`) */
  time?: string
  /** Caption of a period's start time (`withTime`) */
  timeStart?: string
  /** Caption of a period's end time (`withTime`) */
  timeEnd?: string
}

export type CalendarClassNames = {
  presets?: string
  preset?: string
  body?: string
  month?: string
  header?: string
  title?: string
  grid?: string
  cell?: string
  day?: string
  time?: string
}

export type CalendarSingleProps = {
  range?: false
  /** The picked date; `null` when nothing is picked */
  value: Date | null
  /** Called with the picked date: local midnight (or the time with `withTime`) */
  onChange: (value: Date) => void
  presets?: CalendarPreset<Date>[]
  /** Called with the clicked preset right before `onChange` */
  onPreset?: (preset: CalendarPreset<Date>) => void
}

export type CalendarRangeProps = {
  /** Pick a period (start and end) instead of one date */
  range: true
  value: DateRangeValue
  /** Called on every pick: `[start, null]` after the first, `[start, end]` after the second */
  onChange: (value: DateRangeValue) => void
  presets?: CalendarPreset<DateRangeValue>[]
  /** Called with the clicked preset right before `onChange` */
  onPreset?: (preset: CalendarPreset<DateRangeValue>) => void
}

export type CalendarSelectionProps = CalendarSingleProps | CalendarRangeProps

export type CalendarBaseProps = {
  /** What the value is precise to. Default `'date'` */
  mode?: CalendarMode
  /** Months of the day grid side by side; they wrap in a narrow container. Default `1` */
  numberOfMonths?: number
  /** First pickable date, included. Earlier dates stay visible, disabled */
  minDate?: Date
  /** Last pickable date, included */
  maxDate?: Date
  /** BCP 47 tag for month and weekday names. Default `'en'` */
  locale?: string
  /** First day of the week: `0` Sunday, `1` Monday. Default `1` */
  weekStartsOn?: 0 | 1
  /** Pick a time too: `HH:mm` fields under the grids (only with `mode="date"`) */
  withTime?: boolean
  /** Stretch to the container, cells growing up to 52px (bottom sheets, phones) */
  fullWidth?: boolean
  /** Move focus into the grid on mount (used when a picker opens from the keyboard) */
  autoFocus?: boolean
  labels?: CalendarLabels
}

export type CalendarProps = VacanoComponentProps<HTMLDivElement, CalendarClassNames> &
  Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'onChange' | 'defaultValue'> &
  CalendarBaseProps &
  CalendarSelectionProps

/** The grid on screen */
export type CalendarView = 'days' | 'months' | 'years'

/** Where a cell sits in the highlighted period */
export type CalendarRangePosition = 'start' | 'middle' | 'end' | 'single'
