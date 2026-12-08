/**
 * Text engine of `DateInput`: placeholders, formatting, input masking and parsing of a date or
 * a period typed as text. No React, no DOM.
 *
 * The format is European whatever the locale: `dd.mm.yyyy`, `mm.yyyy`, `yyyy`, and
 * `dd.mm.yyyy HH:mm` (24h) with `withTime`. A period is `start – end`, see `RANGE_SEPARATOR`.
 * All dates are local time.
 */

/** What a value is precise to: a day (optionally with a time), a month or a year. */
export type DateTextMode = 'date' | 'month' | 'year'

/**
 * Shape of the text. `withTime` adds `HH:mm` after the date and only applies to `mode: 'date'`;
 * it is ignored for `month` and `year`.
 */
export type DateTextOptions = { mode: DateTextMode; withTime?: boolean }

/**
 * Result of parsing one date.
 * - `empty`: nothing typed (or only whitespace)
 * - `partial`: still being typed (`26.1`, `26.11.`, `26.11.2026 14`)
 * - `invalid`: impossible (`31.02.2026`, `25:00`) or text that does not fit the format
 * - `out-of-range`: complete and possible, outside `minDate`…`maxDate`
 * - `valid`: complete, possible and in range
 * - `missing-time`: with `withTime`, the date is complete and in range but the time is not typed
 *   yet; `date` carries the default time (see `completeWithDefaultTime`)
 */
export type DateParseResult =
  | { status: 'empty' }
  | { status: 'partial' }
  | { status: 'invalid' }
  | { status: 'out-of-range'; date: Date }
  | { status: 'valid'; date: Date }
  | { status: 'missing-time'; date: Date }

/**
 * Options of `parseDateText`. `minDate`/`maxDate` are compared at the precision of `mode`
 * (whole days for `date`, with or without time; months for `month`; years for `year`).
 * `endOfPeriod` marks the end of a period: a missing time defaults to 23:59 instead of 00:00.
 */
export type DateParseOptions = DateTextOptions & {
  minDate?: Date
  maxDate?: Date
  endOfPeriod?: boolean
}

/** Options of `parseRangeText`: like `DateParseOptions`, `endOfPeriod` is set per side. */
export type DateRangeParseOptions = DateTextOptions & { minDate?: Date; maxDate?: Date }

/** Result of `parseRangeText`: each side of the period parsed on its own. */
export type DateRangeParseResult = { start: DateParseResult; end: DateParseResult }

/** Separator between the start and the end of a period: space, EN DASH (U+2013), space. */
export const RANGE_SEPARATOR = ' – '

const EN_DASH = '–'

type PartKind = 'day' | 'month' | 'year' | 'hour' | 'minute'

/** One numeric part of the format, with the separator written before it. */
type PartSpec = { kind: PartKind; size: number; separator: string }

const DAY: PartSpec = { kind: 'day', size: 2, separator: '' }
const MONTH_FIRST: PartSpec = { kind: 'month', size: 2, separator: '' }
const MONTH: PartSpec = { kind: 'month', size: 2, separator: '.' }
const YEAR_FIRST: PartSpec = { kind: 'year', size: 4, separator: '' }
const YEAR: PartSpec = { kind: 'year', size: 4, separator: '.' }
const HOUR: PartSpec = { kind: 'hour', size: 2, separator: ' ' }
const MINUTE: PartSpec = { kind: 'minute', size: 2, separator: ':' }

const PLACEHOLDERS: Record<PartKind, string> = {
  day: 'dd',
  month: 'mm',
  year: 'yyyy',
  hour: 'hh',
  minute: 'mm',
}

const hasTime = (options: DateTextOptions): boolean =>
  options.mode === 'date' && options.withTime === true

const getParts = (options: DateTextOptions): readonly PartSpec[] => {
  if (options.mode === 'year') return [YEAR_FIRST]
  if (options.mode === 'month') return [MONTH_FIRST, YEAR]
  return hasTime(options) ? [DAY, MONTH, YEAR, HOUR, MINUTE] : [DAY, MONTH, YEAR]
}

const isTimePart = (part: PartSpec): boolean => part.kind === 'hour' || part.kind === 'minute'

const pad = (value: number, size = 2): string => String(value).padStart(size, '0')

/**
 * Placeholder of the field: `'dd.mm.yyyy'`, `'mm.yyyy'`, `'yyyy'` or `'dd.mm.yyyy hh:mm'`
 * (`withTime` with `mode: 'date'`).
 */
export const getDatePlaceholder = (options: DateTextOptions): string =>
  getParts(options)
    .map((part) => part.separator + PLACEHOLDERS[part.kind])
    .join('')

/**
 * Formats a date as field text at the precision of `mode`: `'26.11.2026'`, `'11.2026'`,
 * `'2026'`, or `'26.11.2026 14:30'` with `withTime`. Returns `''` for `null` or an invalid Date.
 */
export const formatDateText = (date: Date | null, options: DateTextOptions): string => {
  if (!date || Number.isNaN(date.getTime())) return ''

  const year = pad(date.getFullYear(), 4)
  const month = pad(date.getMonth() + 1)

  if (options.mode === 'year') return year
  if (options.mode === 'month') return `${month}.${year}`

  const text = `${pad(date.getDate())}.${month}.${year}`

  return hasTime(options) ? `${text} ${pad(date.getHours())}:${pad(date.getMinutes())}` : text
}

/**
 * Formats a period as field text: `'01.09.2025 – 16.09.2025'`. Only a start gives the start
 * alone (`'01.09.2025'`, no trailing separator); only an end gives `' – 16.09.2025'`;
 * no dates give `''`.
 */
export const formatRangeText = (
  value: [Date | null, Date | null],
  options: DateTextOptions,
): string => {
  const start = formatDateText(value[0], options)
  const end = formatDateText(value[1], options)

  return end === '' ? start : `${start}${RANGE_SEPARATOR}${end}`
}

/**
 * Returns `date` at the default time of a value whose time was not typed: 00:00 for a single
 * date or the start of a period, 23:59 for the end of a period. Does not mutate `date`.
 */
export const completeWithDefaultTime = (date: Date, endOfPeriod: boolean): Date => {
  const result = new Date(date.getTime())

  result.setHours(endOfPeriod ? 23 : 0, endOfPeriod ? 59 : 0, 0, 0)

  return result
}

// ---------------------------------------------------------------------------------------------
// Masking
// ---------------------------------------------------------------------------------------------

/** One date being typed: the parts already filled and the digits of the current part. */
type Segment = {
  parts: readonly PartSpec[]
  values: string[]
  buffer: string
  /** The user typed the separator that follows the last filled part. */
  separatorTyped: boolean
}

const createSegment = (parts: readonly PartSpec[]): Segment => ({
  parts,
  values: [],
  buffer: '',
  separatorTyped: false,
})

const isSegmentFull = (segment: Segment): boolean => segment.values.length === segment.parts.length

const isSegmentEmpty = (segment: Segment): boolean =>
  segment.values.length === 0 && segment.buffer === ''

const isDigit = (char: string): boolean => char >= '0' && char <= '9'

const isPartSeparator = (char: string): boolean =>
  char === '.' || char === '/' || char === '-' || char === ':' || /\s/.test(char)

/** Adds a digit to the current part; a full segment drops it. */
const pushDigit = (segment: Segment, digit: string): void => {
  const part = segment.parts[segment.values.length]

  if (!part) return

  segment.buffer += digit
  segment.separatorTyped = false

  if (segment.buffer.length === part.size) {
    segment.values.push(segment.buffer)
    segment.buffer = ''
  }
}

/**
 * Closes the current part early, zero-padding it. A year is never closed early: `0026` is not
 * what anyone means by `26`.
 */
const closePart = (segment: Segment): boolean => {
  const part = segment.parts[segment.values.length]

  if (!part || segment.buffer === '' || part.kind === 'year') return false

  segment.values.push(segment.buffer.padStart(part.size, '0'))
  segment.buffer = ''

  return true
}

/** A typed separator closes the current part, or keeps the separator right after a full part. */
const pushSeparator = (segment: Segment): void => {
  closePart(segment)

  if (segment.buffer === '' && segment.values.length > 0 && !isSegmentFull(segment)) {
    segment.separatorTyped = true
  }
}

/** Separators go between parts only; a trailing one shows only when the user typed it. */
const renderSegment = (segment: Segment): string => {
  let text = ''

  segment.values.forEach((value, index) => {
    text += (segment.parts[index]?.separator ?? '') + value
  })

  const next = segment.parts[segment.values.length]

  if (next && (segment.buffer !== '' || segment.separatorTyped)) {
    text += next.separator + segment.buffer
  }

  return text
}

/**
 * A hyphen parts the period when the start is empty, or complete as a date with its time
 * either complete or not started. Anywhere else it is a date (or time) separator.
 */
const canPartPeriod = (start: Segment): boolean => {
  if (isSegmentEmpty(start)) return true
  if (start.buffer !== '') return false
  if (isSegmentFull(start)) return true

  return start.parts[start.values.length]?.kind === 'hour'
}

/**
 * Masks what the user typed into the field text of one date.
 *
 * - digits fill the parts and separators are inserted between parts: `26112026` → `26.11.2026`
 * - `.`, `/`, `-`, `:` or a space closes the current part early, zero-padding it:
 *   `1.2.2026` → `01.02.2026`, `1/` → `01.`, `26.11.2026 9:3` → `26.11.2026 09:3`
 *   (a year is never padded: a separator inside a year is ignored)
 * - letters and other characters are dropped; digits past the end of the format are dropped
 * - no separator is appended after a part unless the user typed it (`26.11` stays `26.11`,
 *   `26.11.` stays `26.11.`), so Backspace always works
 *
 * Idempotent: `maskDateText(maskDateText(x)) === maskDateText(x)`.
 */
export const maskDateText = (raw: string, options: DateTextOptions): string => {
  const segment = createSegment(getParts(options))

  for (const char of raw) {
    if (isDigit(char)) pushDigit(segment, char)
    else if (isPartSeparator(char)) pushSeparator(segment)
  }

  return renderSegment(segment)
}

/**
 * Masks what the user typed into the field text of a period, `start – end`. Each side follows
 * the rules of `maskDateText`, plus:
 *
 * - once the start is complete (with its time when `withTime`), the next digit starts the end
 *   and `RANGE_SEPARATOR` is inserted: `0109202516092025` → `01.09.2025 – 16.09.2025`
 * - a hyphen after a complete start parts the period: `01.09.2025-` → `01.09.2025 – `; with
 *   `withTime` this also works before the time is typed (the start then lacks its time)
 * - a hyphen before any digit leaves the start empty: `-` → ` – `, `-16092025` → ` – 16.09.2025`
 * - a hyphen inside an incomplete date is a date separator: `01-09-2025` → `01.09.2025`
 * - an EN DASH always parts the period
 * - text ending with whitespace + EN DASH (Backspace over the trailing space of ` – `) removes the
 *   separator: `01.09.2025 –` → `01.09.2025`
 *
 * Idempotent: `maskRangeText(maskRangeText(x)) === maskRangeText(x)`.
 */
export const maskRangeText = (raw: string, options: DateTextOptions): string => {
  const parts = getParts(options)
  const start = createSegment(parts)
  const end = createSegment(parts)
  const source = raw.replace(/\s+–$/, '')
  let parted = false

  const partPeriod = () => {
    closePart(start)
    start.separatorTyped = false
    parted = true
  }

  for (const char of source) {
    if (parted) {
      if (isDigit(char)) pushDigit(end, char)
      else if (isPartSeparator(char)) pushSeparator(end)
    } else if (char === EN_DASH) {
      partPeriod()
    } else if (isDigit(char)) {
      if (isSegmentFull(start)) {
        partPeriod()
        pushDigit(end, char)
      } else {
        pushDigit(start, char)
      }
    } else if (char === '-' && canPartPeriod(start)) {
      partPeriod()
    } else if (isPartSeparator(char)) {
      pushSeparator(start)
    }
  }

  const startText = renderSegment(start)

  return parted ? `${startText}${RANGE_SEPARATOR}${renderSegment(end)}` : startText
}

// ---------------------------------------------------------------------------------------------
// Parsing
// ---------------------------------------------------------------------------------------------

const buildTemplate = (parts: readonly PartSpec[]): string =>
  parts.map((part) => part.separator + '#'.repeat(part.size)).join('')

/** `text` is a prefix (or the whole) of the template: digits where digits go, exact separators. */
const fitsTemplate = (text: string, template: string): boolean => {
  if (text.length > template.length) return false

  for (let index = 0; index < text.length; index += 1) {
    const char = text.charAt(index)
    const expected = template.charAt(index)

    if (expected === '#' ? !isDigit(char) : char !== expected) return false
  }

  return true
}

/** Reads the parts that are fully present in `text` (which fits the template). */
const readFields = (
  text: string,
  parts: readonly PartSpec[],
): Partial<Record<PartKind, number>> => {
  const fields: Partial<Record<PartKind, number>> = {}
  let offset = 0

  for (const part of parts) {
    offset += part.separator.length

    if (offset + part.size > text.length) break

    fields[part.kind] = Number(text.slice(offset, offset + part.size))
    offset += part.size
  }

  return fields
}

const isLeapYear = (year: number): boolean =>
  (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0

const getDaysInMonth = (year: number, month: number): number => {
  if (month === 2) return isLeapYear(year) ? 29 : 28

  return month === 4 || month === 6 || month === 9 || month === 11 ? 30 : 31
}

/** Local date; `month` is 1-based. Years 1–99 are kept as is (not mapped to 19xx). */
const createLocalDate = (year: number, month: number, day: number, hours = 0, minutes = 0) => {
  const date = new Date(year, month - 1, day, hours, minutes, 0, 0)

  if (year < 100) date.setFullYear(year, month - 1, day)

  return date
}

/** The date (at 00:00) of the date parts, or `null` when that calendar date does not exist. */
const buildDate = (fields: Partial<Record<PartKind, number>>): Date | null => {
  const year = fields.year ?? 0
  const month = fields.month ?? 1
  const day = fields.day ?? 1

  if (year < 1 || month < 1 || month > 12 || day < 1 || day > getDaysInMonth(year, month)) {
    return null
  }

  return createLocalDate(year, month, day)
}

/** Comparable key of a date at the precision of `mode`. */
const getPrecisionKey = (date: Date, mode: DateTextMode): number => {
  const year = date.getFullYear()

  if (mode === 'year') return year
  if (mode === 'month') return year * 100 + date.getMonth()

  return year * 10000 + date.getMonth() * 100 + date.getDate()
}

const isOutOfRange = (date: Date, options: DateParseOptions): boolean => {
  const { minDate, maxDate, mode } = options
  const key = getPrecisionKey(date, mode)

  if (minDate && key < getPrecisionKey(minDate, mode)) return true
  if (maxDate && key > getPrecisionKey(maxDate, mode)) return true

  return false
}

/**
 * Parses the text of one date (as produced by `maskDateText` / `formatDateText`; surrounding
 * whitespace is ignored).
 *
 * - `empty` for empty or whitespace-only text
 * - `partial` while parts are incomplete (`26.1`, `26.11.`, `26.11.2026 14:3`)
 * - `invalid` for an impossible date or time (`31.02.2026`, `29.02.2026`, `25:00`, `12:60`) or
 *   text that does not fit the format; an impossible date is reported even while the time is
 *   still being typed
 * - `out-of-range` (with the date) outside `minDate`…`maxDate`, compared at the precision of
 *   `mode`; this takes precedence over `missing-time`
 * - `missing-time` with `withTime` when only the date is typed: the date at 00:00, or 23:59 with
 *   `endOfPeriod`
 * - `valid` otherwise. A `month` value is the 1st at 00:00, a `year` value 1 January at 00:00
 */
export const parseDateText = (text: string, options: DateParseOptions): DateParseResult => {
  const normalized = text.trim().replace(/\s+/g, ' ')

  if (normalized === '') return { status: 'empty' }

  const parts = getParts(options)
  const template = buildTemplate(parts)

  if (!fitsTemplate(normalized, template)) return { status: 'invalid' }

  const dateLength = buildTemplate(parts.filter((part) => !isTimePart(part))).length

  if (normalized.length < dateLength) return { status: 'partial' }

  const fields = readFields(normalized, parts)
  const date = buildDate(fields)

  if (!date) return { status: 'invalid' }

  if (hasTime(options) && normalized.length === dateLength) {
    const completed = completeWithDefaultTime(date, options.endOfPeriod === true)

    return isOutOfRange(completed, options)
      ? { status: 'out-of-range', date: completed }
      : { status: 'missing-time', date: completed }
  }

  if (normalized.length < template.length) return { status: 'partial' }

  if (hasTime(options)) {
    const hours = fields.hour ?? 0
    const minutes = fields.minute ?? 0

    if (hours > 23 || minutes > 59) return { status: 'invalid' }

    date.setHours(hours, minutes, 0, 0)
  }

  return isOutOfRange(date, options) ? { status: 'out-of-range', date } : { status: 'valid', date }
}

/**
 * Parses the text of a period. Splits on the first EN DASH (with or without spaces around it);
 * without a dash the whole text is the start and the end is `empty`. Each side is parsed with
 * `parseDateText`, the end with `endOfPeriod: true`. When both sides are `valid` and the end is
 * before the start, they are swapped (both stay `valid`).
 */
export const parseRangeText = (
  text: string,
  options: DateRangeParseOptions,
): DateRangeParseResult => {
  const index = text.indexOf(EN_DASH)
  const startText = index < 0 ? text : text.slice(0, index)
  const endText = index < 0 ? '' : text.slice(index + 1)
  const start = parseDateText(startText, { ...options, endOfPeriod: false })
  const end = parseDateText(endText, { ...options, endOfPeriod: true })

  if (
    start.status === 'valid' &&
    end.status === 'valid' &&
    end.date.getTime() < start.date.getTime()
  ) {
    return { start: end, end: start }
  }

  return { start, end }
}
