import { CalendarMode, CalendarRangePosition, DateRangeValue } from './types'

const pad = (n: number) => String(n).padStart(2, '0')

export const startOfDay = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate())

export const startOfMonth = (date: Date): Date => new Date(date.getFullYear(), date.getMonth(), 1)

export const startOfYear = (date: Date): Date => new Date(date.getFullYear(), 0, 1)

/** The date at the precision of `mode`, at local midnight */
export const toPrecision = (date: Date, mode: CalendarMode): Date => {
  if (mode === 'month') return startOfMonth(date)
  if (mode === 'year') return startOfYear(date)
  return startOfDay(date)
}

export const addDays = (date: Date, days: number): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)

/** Adds months, keeping the day where the target month has it (31 Jan + 1 → 28/29 Feb) */
export const addMonths = (date: Date, months: number): Date => {
  const target = new Date(date.getFullYear(), date.getMonth() + months, 1)
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate()
  return new Date(target.getFullYear(), target.getMonth(), Math.min(date.getDate(), lastDay))
}

export const addYears = (date: Date, years: number): Date => addMonths(date, years * 12)

/** `yyyy-mm-dd` of the date's day */
export const toKey = (date: Date): string =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

export const fromKey = (key: string): Date => {
  const [year = 1970, month = 1, day = 1] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}

/** Compares two dates at the precision of `mode`: negative, zero or positive */
export const compareAt = (a: Date, b: Date, mode: CalendarMode): number =>
  toPrecision(a, mode).getTime() - toPrecision(b, mode).getTime()

export const isSameAt = (a: Date | null, b: Date | null, mode: CalendarMode): boolean =>
  Boolean(a && b && compareAt(a, b, mode) === 0)

export const isOutOfBounds = (
  date: Date,
  mode: CalendarMode,
  minDate?: Date,
  maxDate?: Date,
): boolean =>
  Boolean(
    (minDate && compareAt(date, minDate, mode) < 0) ||
    (maxDate && compareAt(date, maxDate, mode) > 0),
  )

/** Brings a date inside `minDate`…`maxDate` at the precision of `mode` */
export const clampToBounds = (
  date: Date,
  mode: CalendarMode,
  minDate?: Date,
  maxDate?: Date,
): Date => {
  if (minDate && compareAt(date, minDate, mode) < 0) return toPrecision(minDate, mode)
  if (maxDate && compareAt(date, maxDate, mode) > 0) return toPrecision(maxDate, mode)
  return date
}

/** Puts a period in order */
export const orderRange = ([start, end]: DateRangeValue): DateRangeValue =>
  start && end && end.getTime() < start.getTime() ? [end, start] : [start, end]

/**
 * Where `date` sits in the period `start`…`end`, comparing at `mode` precision.
 * `undefined` when outside it or when the period has no start.
 */
export const getRangePosition = (
  date: Date,
  start: Date | null,
  end: Date | null,
  mode: CalendarMode,
): CalendarRangePosition | undefined => {
  if (!start) return undefined
  if (!end) return isSameAt(date, start, mode) ? 'single' : undefined

  const [from, to] = orderRange([start, end]) as [Date, Date]
  const afterStart = compareAt(date, from, mode)
  const beforeEnd = compareAt(date, to, mode)

  if (afterStart === 0 && beforeEnd === 0) return 'single'
  if (afterStart === 0) return 'start'
  if (beforeEnd === 0) return 'end'
  if (afterStart > 0 && beforeEnd < 0) return 'middle'
  return undefined
}

/**
 * The days of a month in six rows of seven, so the grid never changes height.
 * `null` where a day belongs to another month.
 */
export const getMonthWeeks = (
  year: number,
  month: number,
  weekStartsOn: 0 | 1,
): (Date | null)[][] => {
  const first = new Date(year, month, 1)
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const lead = (first.getDay() - weekStartsOn + 7) % 7

  const cells: (Date | null)[] = []
  for (let i = 0; i < lead; i++) cells.push(null)
  for (let day = 1; day <= daysInMonth; day++) cells.push(new Date(year, month, day))
  while (cells.length < 42) cells.push(null)

  const weeks: (Date | null)[][] = []
  for (let i = 0; i < 42; i += 7) weeks.push(cells.slice(i, i + 7))
  return weeks
}

/** The twelve years shown together: a decade plus the next two, e.g. 2020 – 2031 */
export const getYearPage = (year: number): number[] => {
  const start = Math.floor(year / 10) * 10
  return Array.from({ length: 12 }, (_, i) => start + i)
}

const capitalize = (text: string) => text.charAt(0).toLocaleUpperCase() + text.slice(1)

/** Stand-alone month names (`Ноябрь`, not `ноября`) */
export const getMonthNames = (locale: string, width: 'long' | 'short' = 'long'): string[] =>
  Array.from({ length: 12 }, (_, month) =>
    capitalize(new Intl.DateTimeFormat(locale, { month: width }).format(new Date(2024, month, 1))),
  )

export const getWeekdays = (
  locale: string,
  weekStartsOn: 0 | 1,
): { short: string; long: string }[] =>
  Array.from({ length: 7 }, (_, i) => {
    // 7 January 2024 is a Sunday
    const date = new Date(2024, 0, 7 + ((weekStartsOn + i) % 7))
    return {
      short: new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(date),
      long: new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(date),
    }
  })

/** `Thursday, 26 November 2026` / `November 2026` / `2026` in `locale` */
export const getDateLabel = (date: Date, mode: CalendarMode, locale: string): string => {
  if (mode === 'year') return String(date.getFullYear())
  if (mode === 'month') {
    return `${getMonthNames(locale)[date.getMonth()]} ${date.getFullYear()}`
  }
  return new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

/** `HH:mm` of a date */
export const formatTime = (date: Date | null): string =>
  date ? `${pad(date.getHours())}:${pad(date.getMinutes())}` : ''

/** The day of `date` with the time of `timeSource`, or `fallback` when there is none */
export const withTimeOf = (
  date: Date,
  timeSource: Date | null,
  fallback: { hours: number; minutes: number },
): Date => {
  const hours = timeSource ? timeSource.getHours() : fallback.hours
  const minutes = timeSource ? timeSource.getMinutes() : fallback.minutes
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), hours, minutes)
}

export const START_TIME = { hours: 0, minutes: 0 }
export const END_TIME = { hours: 23, minutes: 59 }

/** Makes a preset's value fit the calendar: precision, bounds and order */
export const normalizePresetValue = <T extends Date | DateRangeValue>(
  value: T,
  mode: CalendarMode,
  withTime: boolean,
  minDate?: Date,
  maxDate?: Date,
): { value: T; disabled: boolean } => {
  const fit = (date: Date | null): Date | null => {
    if (!date) return null
    const precise = withTime && mode === 'date' ? date : toPrecision(date, mode)
    return clampToBounds(precise, mode, minDate, maxDate)
  }

  if (value instanceof Date) {
    return { value: fit(value) as T, disabled: isOutOfBounds(value, mode, minDate, maxDate) }
  }

  const [start, end] = orderRange(value as DateRangeValue)
  const outside =
    (start && end
      ? (maxDate && compareAt(start, maxDate, mode) > 0) ||
        (minDate && compareAt(end, minDate, mode) < 0)
      : [start, end].every((d) => !d || isOutOfBounds(d, mode, minDate, maxDate))) ?? false

  return { value: [fit(start), fit(end)] as T, disabled: Boolean(outside) }
}

/** Whether two values are the same at `mode` precision (presets' pressed state) */
export const isSameValue = (
  a: Date | DateRangeValue | null,
  b: Date | DateRangeValue | null,
  mode: CalendarMode,
): boolean => {
  if (a instanceof Date || b instanceof Date || !a || !b) {
    return a instanceof Date && b instanceof Date && isSameAt(a, b, mode)
  }
  const sameEnd = (x: Date | null, y: Date | null) => (!x && !y) || isSameAt(x, y, mode)
  return sameEnd(a[0], b[0]) && sameEnd(a[1], b[1])
}

export type GridKey =
  | 'ArrowLeft'
  | 'ArrowRight'
  | 'ArrowUp'
  | 'ArrowDown'
  | 'Home'
  | 'End'
  | 'PageUp'
  | 'PageDown'

/**
 * Where a key moves the focus in the grid of `view`, following the WAI-ARIA date picker
 * pattern. `null` for keys the grid does not handle. `yearPageStart` is the first year on
 * screen in the years grid (rows of three start there).
 */
export const moveFocus = (
  date: Date,
  key: string,
  view: 'days' | 'months' | 'years',
  shiftKey: boolean,
  weekStartsOn: 0 | 1,
  yearPageStart = Math.floor(date.getFullYear() / 10) * 10,
): Date | null => {
  if (view === 'days') {
    switch (key) {
      case 'ArrowLeft':
        return addDays(date, -1)
      case 'ArrowRight':
        return addDays(date, 1)
      case 'ArrowUp':
        return addDays(date, -7)
      case 'ArrowDown':
        return addDays(date, 7)
      case 'Home':
        return addDays(date, -((date.getDay() - weekStartsOn + 7) % 7))
      case 'End':
        return addDays(date, 6 - ((date.getDay() - weekStartsOn + 7) % 7))
      case 'PageUp':
        return shiftKey ? addYears(date, -1) : addMonths(date, -1)
      case 'PageDown':
        return shiftKey ? addYears(date, 1) : addMonths(date, 1)
      default:
        return null
    }
  }

  // months grid moves by months, years grid by years; both are rows of three
  const unit = view === 'months' ? 1 : 12
  const column =
    view === 'months' ? date.getMonth() % 3 : (date.getFullYear() - yearPageStart + 120) % 3
  const page = view === 'months' ? 12 : 120

  switch (key) {
    case 'ArrowLeft':
      return addMonths(date, -unit)
    case 'ArrowRight':
      return addMonths(date, unit)
    case 'ArrowUp':
      return addMonths(date, -unit * 3)
    case 'ArrowDown':
      return addMonths(date, unit * 3)
    case 'Home':
      return addMonths(date, -unit * column)
    case 'End':
      return addMonths(date, unit * (2 - column))
    case 'PageUp':
      return addMonths(date, -page)
    case 'PageDown':
      return addMonths(date, page)
    default:
      return null
  }
}
