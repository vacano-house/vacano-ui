import { describe, expect, it } from 'vitest'

import {
  completeWithDefaultTime,
  formatDateText,
  formatRangeText,
  getDatePlaceholder,
  maskDateText,
  maskRangeText,
  parseDateText,
  parseRangeText,
  RANGE_SEPARATOR,
} from './text'
import type { DateTextOptions } from './text'

const DATE: DateTextOptions = { mode: 'date' }
const DATE_TIME: DateTextOptions = { mode: 'date', withTime: true }
const MONTH: DateTextOptions = { mode: 'month' }
const YEAR: DateTextOptions = { mode: 'year' }

/** Local date, 1-based month. */
const at = (year: number, month: number, day: number, hours = 0, minutes = 0) =>
  new Date(year, month - 1, day, hours, minutes)

describe('RANGE_SEPARATOR', () => {
  it('is space, EN DASH, space', () => {
    expect(RANGE_SEPARATOR).toBe(' – ')
  })
})

describe('getDatePlaceholder', () => {
  it('matches each mode', () => {
    expect(getDatePlaceholder(DATE)).toBe('dd.mm.yyyy')
    expect(getDatePlaceholder(MONTH)).toBe('mm.yyyy')
    expect(getDatePlaceholder(YEAR)).toBe('yyyy')
    expect(getDatePlaceholder(DATE_TIME)).toBe('dd.mm.yyyy hh:mm')
  })

  it('ignores withTime outside date mode', () => {
    expect(getDatePlaceholder({ mode: 'month', withTime: true })).toBe('mm.yyyy')
  })
})

describe('formatDateText', () => {
  it('returns an empty string for null or an invalid Date', () => {
    expect(formatDateText(null, DATE)).toBe('')
    expect(formatDateText(new Date(NaN), DATE)).toBe('')
  })

  it('formats at the precision of the mode', () => {
    const date = at(2026, 11, 6, 9, 5)

    expect(formatDateText(date, DATE)).toBe('06.11.2026')
    expect(formatDateText(date, MONTH)).toBe('11.2026')
    expect(formatDateText(date, YEAR)).toBe('2026')
    expect(formatDateText(date, DATE_TIME)).toBe('06.11.2026 09:05')
  })
})

describe('formatRangeText', () => {
  const start = at(2025, 9, 1)
  const end = at(2025, 9, 16)

  it('formats both, one or no side', () => {
    expect(formatRangeText([start, end], DATE)).toBe('01.09.2025 – 16.09.2025')
    expect(formatRangeText([start, null], DATE)).toBe('01.09.2025')
    expect(formatRangeText([null, end], DATE)).toBe(' – 16.09.2025')
    expect(formatRangeText([null, null], DATE)).toBe('')
  })

  it('produces text the mask keeps as is', () => {
    const onlyEnd = formatRangeText([null, end], DATE)

    expect(maskRangeText(onlyEnd, DATE)).toBe(onlyEnd)
  })
})

describe('completeWithDefaultTime', () => {
  it('sets 00:00 for a start and 23:59 for an end without mutating the input', () => {
    const date = at(2026, 11, 26, 14, 30)

    expect(completeWithDefaultTime(date, false)).toEqual(at(2026, 11, 26, 0, 0))
    expect(completeWithDefaultTime(date, true)).toEqual(at(2026, 11, 26, 23, 59))
    expect(date).toEqual(at(2026, 11, 26, 14, 30))
  })
})

describe('maskDateText', () => {
  it('inserts separators as parts fill', () => {
    expect(maskDateText('26112026', DATE)).toBe('26.11.2026')
    expect(maskDateText('261', DATE)).toBe('26.1')
    expect(maskDateText('26112', DATE)).toBe('26.11.2')
  })

  it('never appends a separator the user did not type (Backspace stays possible)', () => {
    expect(maskDateText('26', DATE)).toBe('26')
    expect(maskDateText('26.1', DATE)).toBe('26.1')
    expect(maskDateText('26.11', DATE)).toBe('26.11')
    expect(maskDateText('26.11.', DATE)).toBe('26.11.')
    expect(maskDateText('26.11.2026', DATE_TIME)).toBe('26.11.2026')
  })

  it('closes a part early on a manual separator, zero-padding it', () => {
    expect(maskDateText('1.2.2026', DATE)).toBe('01.02.2026')
    expect(maskDateText('1/', DATE)).toBe('01.')
    expect(maskDateText('1/2/2026', DATE)).toBe('01.02.2026')
    expect(maskDateText('1-2-2026', DATE)).toBe('01.02.2026')
    expect(maskDateText('1 2 2026', DATE)).toBe('01.02.2026')
  })

  it('ignores repeated separators and separators before any digit', () => {
    expect(maskDateText('26..11', DATE)).toBe('26.11')
    expect(maskDateText('.', DATE)).toBe('')
  })

  it('never pads a year', () => {
    expect(maskDateText('1.2.26', DATE)).toBe('01.02.26')
    expect(maskDateText('1.2.26.', DATE)).toBe('01.02.26')
  })

  it('drops letters and other characters', () => {
    expect(maskDateText('ab26c11x2026', DATE)).toBe('26.11.2026')
    expect(maskDateText('26,11;2026', DATE)).toBe('26.11.2026')
  })

  it('never exceeds the format length', () => {
    expect(maskDateText('2611202699', DATE)).toBe('26.11.2026')
    expect(maskDateText('26.11.2026 extra 99', DATE)).toBe('26.11.2026')
  })

  it('masks a month', () => {
    expect(maskDateText('1120', MONTH)).toBe('11.20')
    expect(maskDateText('112026', MONTH)).toBe('11.2026')
    expect(maskDateText('1.2026', MONTH)).toBe('01.2026')
    expect(maskDateText('11202612', MONTH)).toBe('11.2026')
    expect(maskDateText('112026', { mode: 'month', withTime: true })).toBe('11.2026')
  })

  it('masks a year', () => {
    expect(maskDateText('2026', YEAR)).toBe('2026')
    expect(maskDateText('20261', YEAR)).toBe('2026')
    expect(maskDateText('2a0b2c6', YEAR)).toBe('2026')
  })

  it('lets the time flow on after the date', () => {
    expect(maskDateText('261120261430', DATE_TIME)).toBe('26.11.2026 14:30')
    expect(maskDateText('2611202614', DATE_TIME)).toBe('26.11.2026 14')
    expect(maskDateText('2611202614305', DATE_TIME)).toBe('26.11.2026 14:30')
    expect(maskDateText('26.11.2026 ', DATE_TIME)).toBe('26.11.2026 ')
    expect(maskDateText('26.11.2026 14:', DATE_TIME)).toBe('26.11.2026 14:')
  })

  it('closes the hours on a colon after one digit', () => {
    expect(maskDateText('26.11.2026 9:3', DATE_TIME)).toBe('26.11.2026 09:3')
    expect(maskDateText('26.11.2026 9:30', DATE_TIME)).toBe('26.11.2026 09:30')
    expect(maskDateText('26112026 9:30', DATE_TIME)).toBe('26.11.2026 09:30')
  })
})

describe('maskRangeText', () => {
  it('inserts the range separator once the end gets a digit', () => {
    expect(maskRangeText('0109202516092025', DATE)).toBe('01.09.2025 – 16.09.2025')
    expect(maskRangeText('01092025', DATE)).toBe('01.09.2025')
    expect(maskRangeText('010920251', DATE)).toBe('01.09.2025 – 1')
    expect(maskRangeText('0109202516092025123', DATE)).toBe('01.09.2025 – 16.09.2025')
  })

  it('parts the period on a hyphen after a complete start', () => {
    expect(maskRangeText('01.09.2025-', DATE)).toBe('01.09.2025 – ')
    expect(maskRangeText('01.09.2025 - 16.09.2025', DATE)).toBe('01.09.2025 – 16.09.2025')
    expect(maskRangeText('01.09.2025–16.09.2025', DATE)).toBe('01.09.2025 – 16.09.2025')
  })

  it('leaves the start empty on a hyphen before any digit', () => {
    expect(maskRangeText('-', DATE)).toBe(' – ')
    expect(maskRangeText('-16092025', DATE)).toBe(' – 16.09.2025')
    expect(maskRangeText('--', DATE)).toBe(' – ')
  })

  it('treats a hyphen inside an incomplete date as a date separator', () => {
    expect(maskRangeText('01-09-2025', DATE)).toBe('01.09.2025')
    expect(maskRangeText('1-9-2025-16-9-2025', DATE)).toBe('01.09.2025 – 16.09.2025')
  })

  it('removes the separator when Backspace eats its trailing space', () => {
    expect(maskRangeText('01.09.2025 –', DATE)).toBe('01.09.2025')
    expect(maskRangeText(' –', DATE)).toBe('')
    expect(maskRangeText('01.09.2025 – ', DATE)).toBe('01.09.2025 – ')
  })

  it('masks periods with a time', () => {
    expect(maskRangeText('010920251000160920251800', DATE_TIME)).toBe(
      '01.09.2025 10:00 – 16.09.2025 18:00',
    )
    expect(maskRangeText('01.09.2025-', DATE_TIME)).toBe('01.09.2025 – ')
    expect(maskRangeText('01.09.2025 -16.09.2025', DATE_TIME)).toBe('01.09.2025 – 16.09.2025')
    expect(maskRangeText('01.09.2025 10-', DATE_TIME)).toBe('01.09.2025 10:')
  })

  it('masks periods of months and years', () => {
    expect(maskRangeText('092025122025', MONTH)).toBe('09.2025 – 12.2025')
    expect(maskRangeText('9.2025-12.2025', MONTH)).toBe('09.2025 – 12.2025')
    expect(maskRangeText('20252026', YEAR)).toBe('2025 – 2026')
    expect(maskRangeText('2025-2026', YEAR)).toBe('2025 – 2026')
  })
})

describe('masking is idempotent', () => {
  const inputs = [
    '',
    ' ',
    '-',
    '--',
    ' –',
    '2',
    '26',
    '26.',
    '26.1',
    '26.11',
    '26.11.',
    '26.11.2',
    '1/',
    '1.2.26',
    '1.2.26.',
    '26112026',
    '2611202614',
    '26112026 9:3',
    '26.11.2026 ',
    '26.11.2026 14:',
    '261120261430',
    'ab26c11x2026zz',
    '01.09.2025-',
    '01.09.2025 –',
    '01.09.2025 – ',
    '01.09 – 1',
    '2 – 1',
    '2–1',
    '202 – 1',
    '0109202516092025',
    '-16092025',
    '1-9-2025-16-9-2025',
    '010920251000160920251800',
    ' – 16.09.2025',
    '01.09.2025 – 16.09.2025 ',
  ]
  const modes = [DATE, DATE_TIME, MONTH, YEAR]

  it('for one date', () => {
    for (const options of modes) {
      for (const input of inputs) {
        const once = maskDateText(input, options)

        expect(maskDateText(once, options), `${options.mode} ${input}`).toBe(once)
      }
    }
  })

  it('for a period', () => {
    for (const options of modes) {
      for (const input of inputs) {
        const once = maskRangeText(input, options)

        expect(maskRangeText(once, options), `${options.mode} ${input}`).toBe(once)
      }
    }
  })
})

describe('parseDateText', () => {
  it('reports empty text', () => {
    expect(parseDateText('', DATE)).toEqual({ status: 'empty' })
    expect(parseDateText('   ', DATE)).toEqual({ status: 'empty' })
  })

  it('reports text still being typed', () => {
    expect(parseDateText('26.1', DATE)).toEqual({ status: 'partial' })
    expect(parseDateText('26.11.', DATE)).toEqual({ status: 'partial' })
    expect(parseDateText('26.11.202', DATE)).toEqual({ status: 'partial' })
    expect(parseDateText('11.20', MONTH)).toEqual({ status: 'partial' })
    expect(parseDateText('202', YEAR)).toEqual({ status: 'partial' })
    expect(parseDateText('26.11.2026 14', DATE_TIME)).toEqual({ status: 'partial' })
    expect(parseDateText('26.11.2026 14:3', DATE_TIME)).toEqual({ status: 'partial' })
  })

  it('parses a complete value at the precision of the mode', () => {
    expect(parseDateText('26.11.2026', DATE)).toEqual({ status: 'valid', date: at(2026, 11, 26) })
    expect(parseDateText(' 26.11.2026 ', DATE)).toEqual({ status: 'valid', date: at(2026, 11, 26) })
    expect(parseDateText('11.2026', MONTH)).toEqual({ status: 'valid', date: at(2026, 11, 1) })
    expect(parseDateText('2026', YEAR)).toEqual({ status: 'valid', date: at(2026, 1, 1) })
  })

  it('checks real calendar dates, leap years included', () => {
    expect(parseDateText('29.02.2024', DATE)).toEqual({ status: 'valid', date: at(2024, 2, 29) })
    expect(parseDateText('29.02.2000', DATE)).toEqual({ status: 'valid', date: at(2000, 2, 29) })
    expect(parseDateText('29.02.2026', DATE)).toEqual({ status: 'invalid' })
    expect(parseDateText('29.02.1900', DATE)).toEqual({ status: 'invalid' })
    expect(parseDateText('31.02.2026', DATE)).toEqual({ status: 'invalid' })
    expect(parseDateText('31.04.2026', DATE)).toEqual({ status: 'invalid' })
    expect(parseDateText('00.01.2026', DATE)).toEqual({ status: 'invalid' })
    expect(parseDateText('01.13.2026', DATE)).toEqual({ status: 'invalid' })
    expect(parseDateText('13.2026', MONTH)).toEqual({ status: 'invalid' })
    expect(parseDateText('0000', YEAR)).toEqual({ status: 'invalid' })
  })

  it('reports text that does not fit the format as invalid', () => {
    expect(parseDateText('hello', DATE)).toEqual({ status: 'invalid' })
    expect(parseDateText('2026-11-26', DATE)).toEqual({ status: 'invalid' })
    expect(parseDateText('26.11.20261', DATE)).toEqual({ status: 'invalid' })
  })

  it('parses a time', () => {
    expect(parseDateText('26.11.2026 14:30', DATE_TIME)).toEqual({
      status: 'valid',
      date: at(2026, 11, 26, 14, 30),
    })
    expect(parseDateText('26.11.2026 00:00', DATE_TIME)).toEqual({
      status: 'valid',
      date: at(2026, 11, 26),
    })
    expect(parseDateText('26.11.2026 25:00', DATE_TIME)).toEqual({ status: 'invalid' })
    expect(parseDateText('26.11.2026 24:00', DATE_TIME)).toEqual({ status: 'invalid' })
    expect(parseDateText('26.11.2026 23:60', DATE_TIME)).toEqual({ status: 'invalid' })
    expect(parseDateText('31.02.2026 1', DATE_TIME)).toEqual({ status: 'invalid' })
  })

  it('reports a missing time with the default time', () => {
    expect(parseDateText('26.11.2026', DATE_TIME)).toEqual({
      status: 'missing-time',
      date: at(2026, 11, 26, 0, 0),
    })
    expect(parseDateText('26.11.2026 ', { ...DATE_TIME, endOfPeriod: true })).toEqual({
      status: 'missing-time',
      date: at(2026, 11, 26, 23, 59),
    })
  })

  it('compares min/max at whole days in date mode', () => {
    const minDate = at(2026, 11, 26, 15, 0)
    const maxDate = at(2026, 11, 28, 10, 0)

    expect(parseDateText('26.11.2026', { ...DATE, minDate, maxDate }).status).toBe('valid')
    expect(parseDateText('28.11.2026', { ...DATE, minDate, maxDate }).status).toBe('valid')
    expect(parseDateText('25.11.2026', { ...DATE, minDate, maxDate })).toEqual({
      status: 'out-of-range',
      date: at(2026, 11, 25),
    })
    expect(parseDateText('29.11.2026', { ...DATE, minDate, maxDate }).status).toBe('out-of-range')
    expect(parseDateText('28.11.2026 18:00', { ...DATE_TIME, maxDate }).status).toBe('valid')
  })

  it('reports out-of-range before missing-time', () => {
    expect(parseDateText('25.11.2026', { ...DATE_TIME, minDate: at(2026, 11, 26) })).toEqual({
      status: 'out-of-range',
      date: at(2026, 11, 25),
    })
  })

  it('compares min/max at whole months in month mode', () => {
    const minDate = at(2026, 11, 15)
    const maxDate = at(2026, 12, 15)

    expect(parseDateText('11.2026', { ...MONTH, minDate, maxDate }).status).toBe('valid')
    expect(parseDateText('12.2026', { ...MONTH, minDate, maxDate }).status).toBe('valid')
    expect(parseDateText('10.2026', { ...MONTH, minDate, maxDate }).status).toBe('out-of-range')
    expect(parseDateText('01.2027', { ...MONTH, minDate, maxDate }).status).toBe('out-of-range')
  })

  it('compares min/max at whole years in year mode', () => {
    const minDate = at(2026, 6, 1)
    const maxDate = at(2027, 1, 1)

    expect(parseDateText('2026', { ...YEAR, minDate, maxDate }).status).toBe('valid')
    expect(parseDateText('2027', { ...YEAR, minDate, maxDate }).status).toBe('valid')
    expect(parseDateText('2025', { ...YEAR, minDate, maxDate })).toEqual({
      status: 'out-of-range',
      date: at(2025, 1, 1),
    })
    expect(parseDateText('2028', { ...YEAR, minDate, maxDate }).status).toBe('out-of-range')
  })

  it('round-trips with formatDateText', () => {
    const date = at(2026, 2, 3, 7, 45)

    expect(parseDateText(formatDateText(date, DATE_TIME), DATE_TIME)).toEqual({
      status: 'valid',
      date,
    })
  })
})

describe('parseRangeText', () => {
  it('parses both sides', () => {
    expect(parseRangeText('01.09.2025 – 16.09.2025', DATE)).toEqual({
      start: { status: 'valid', date: at(2025, 9, 1) },
      end: { status: 'valid', date: at(2025, 9, 16) },
    })
  })

  it('splits on the EN DASH with or without spaces', () => {
    expect(parseRangeText('01.09.2025–16.09.2025', DATE)).toEqual({
      start: { status: 'valid', date: at(2025, 9, 1) },
      end: { status: 'valid', date: at(2025, 9, 16) },
    })
  })

  it('parses one side or none', () => {
    expect(parseRangeText('', DATE)).toEqual({
      start: { status: 'empty' },
      end: { status: 'empty' },
    })
    expect(parseRangeText('01.09.2025', DATE)).toEqual({
      start: { status: 'valid', date: at(2025, 9, 1) },
      end: { status: 'empty' },
    })
    expect(parseRangeText(' – 16.09.2025', DATE)).toEqual({
      start: { status: 'empty' },
      end: { status: 'valid', date: at(2025, 9, 16) },
    })
    expect(parseRangeText('01.09.2025 – 16.09', DATE).end).toEqual({ status: 'partial' })
  })

  it('swaps a reversed period when both sides are valid', () => {
    expect(parseRangeText('16.09.2025 – 01.09.2025', DATE)).toEqual({
      start: { status: 'valid', date: at(2025, 9, 1) },
      end: { status: 'valid', date: at(2025, 9, 16) },
    })
    expect(parseRangeText('2026 – 2025', YEAR)).toEqual({
      start: { status: 'valid', date: at(2025, 1, 1) },
      end: { status: 'valid', date: at(2026, 1, 1) },
    })
  })

  it('does not swap when a side is not valid', () => {
    const options = { ...DATE, maxDate: at(2025, 9, 10) }

    expect(parseRangeText('09.09.2025 – 16.09.2025', options)).toEqual({
      start: { status: 'valid', date: at(2025, 9, 9) },
      end: { status: 'out-of-range', date: at(2025, 9, 16) },
    })
    expect(parseRangeText('16.09.2025 – 01.09.202', DATE).end).toEqual({ status: 'partial' })
  })

  it('completes a missing time with 00:00 for the start and 23:59 for the end', () => {
    expect(parseRangeText('01.09.2025 – 16.09.2025', DATE_TIME)).toEqual({
      start: { status: 'missing-time', date: at(2025, 9, 1, 0, 0) },
      end: { status: 'missing-time', date: at(2025, 9, 16, 23, 59) },
    })
    expect(parseRangeText('01.09.2025 10:00 – 01.09.2025 18:30', DATE_TIME)).toEqual({
      start: { status: 'valid', date: at(2025, 9, 1, 10, 0) },
      end: { status: 'valid', date: at(2025, 9, 1, 18, 30) },
    })
  })
})
