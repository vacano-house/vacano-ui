import { describe, expect, it } from 'vitest'

import {
  addMonths,
  clampToBounds,
  compareAt,
  END_TIME,
  getMonthWeeks,
  getRangePosition,
  getYearPage,
  isOutOfBounds,
  isSameValue,
  moveFocus,
  normalizePresetValue,
  orderRange,
  toKey,
  toPrecision,
  withTimeOf,
} from './helpers'

const d = (y: number, m: number, day = 1, h = 0, min = 0) => new Date(y, m - 1, day, h, min)
const key = (date: Date | null) => (date ? toKey(date) : null)

describe('getMonthWeeks', () => {
  it('always returns six rows of seven', () => {
    const weeks = getMonthWeeks(2027, 1, 1) // February 2027 fits in four weeks
    expect(weeks).toHaveLength(6)
    weeks.forEach((week) => expect(week).toHaveLength(7))
  })

  it('pads the start according to weekStartsOn', () => {
    // 1 December 2026 is a Tuesday
    expect(getMonthWeeks(2026, 11, 1)[0]!.findIndex(Boolean)).toBe(1)
    expect(getMonthWeeks(2026, 11, 0)[0]!.findIndex(Boolean)).toBe(2)
  })

  it('contains every day of the month once', () => {
    const days = getMonthWeeks(2024, 1, 1).flat().filter(Boolean)
    expect(days).toHaveLength(29) // leap February
  })
})

describe('precision helpers', () => {
  it('compares at the precision of the mode', () => {
    expect(compareAt(d(2026, 3, 1), d(2026, 3, 31), 'month')).toBe(0)
    expect(compareAt(d(2026, 3, 1), d(2026, 3, 31), 'date')).toBeLessThan(0)
    expect(compareAt(d(2026, 1, 1), d(2026, 12, 31), 'year')).toBe(0)
  })

  it('reduces a date to its month or year', () => {
    expect(key(toPrecision(d(2026, 3, 17, 15, 30), 'month'))).toBe('2026-03-01')
    expect(key(toPrecision(d(2026, 3, 17), 'year'))).toBe('2026-01-01')
  })

  it('checks and clamps bounds', () => {
    const min = d(2026, 3, 10)
    const max = d(2026, 4, 20)
    expect(isOutOfBounds(d(2026, 3, 9), 'date', min, max)).toBe(true)
    expect(isOutOfBounds(d(2026, 3, 1), 'month', min, max)).toBe(false)
    expect(key(clampToBounds(d(2026, 5, 1), 'date', min, max))).toBe('2026-04-20')
  })

  it('keeps the day when adding months where it exists', () => {
    expect(key(addMonths(d(2026, 1, 31), 1))).toBe('2026-02-28')
    expect(key(addMonths(d(2024, 1, 31), 1))).toBe('2024-02-29')
    expect(key(addMonths(d(2026, 3, 15), -14))).toBe('2025-01-15')
  })

  it('pages years by decade, twelve at a time', () => {
    expect(getYearPage(2026)).toEqual([
      2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031,
    ])
  })
})

describe('periods', () => {
  it('orders the two ends', () => {
    const [start, end] = orderRange([d(2026, 5, 9), d(2026, 5, 1)])
    expect([key(start), key(end)]).toEqual(['2026-05-01', '2026-05-09'])
  })

  it('tells where a day sits in a period', () => {
    const start = d(2026, 5, 1)
    const end = d(2026, 5, 9)
    expect(getRangePosition(d(2026, 5, 1), start, end, 'date')).toBe('start')
    expect(getRangePosition(d(2026, 5, 5), start, end, 'date')).toBe('middle')
    expect(getRangePosition(d(2026, 5, 9), start, end, 'date')).toBe('end')
    expect(getRangePosition(d(2026, 5, 10), start, end, 'date')).toBeUndefined()
    expect(getRangePosition(d(2026, 5, 1), start, null, 'date')).toBe('single')
    expect(getRangePosition(d(2026, 5, 3), start, start, 'date')).toBeUndefined()
  })

  it('works on reversed ends and coarser modes', () => {
    expect(getRangePosition(d(2026, 6, 15), d(2026, 9, 1), d(2026, 4, 1), 'month')).toBe('middle')
    expect(getRangePosition(d(2026, 4, 30), d(2026, 9, 1), d(2026, 4, 1), 'month')).toBe('start')
  })

  it('keeps a time when moving to another day', () => {
    const moved = withTimeOf(d(2026, 5, 3), d(2026, 1, 1, 9, 45), END_TIME)
    expect([moved.getHours(), moved.getMinutes(), moved.getDate()]).toEqual([9, 45, 3])
    const fresh = withTimeOf(d(2026, 5, 3), null, END_TIME)
    expect([fresh.getHours(), fresh.getMinutes()]).toEqual([23, 59])
  })
})

describe('presets', () => {
  const min = d(2026, 3, 1)
  const max = d(2026, 3, 31)

  it('clamps a period to the bounds and orders it', () => {
    const { value, disabled } = normalizePresetValue(
      [d(2026, 4, 5), d(2026, 2, 20)],
      'date',
      false,
      min,
      max,
    )
    expect(disabled).toBe(false)
    expect([key(value[0]), key(value[1])]).toEqual(['2026-03-01', '2026-03-31'])
  })

  it('disables a preset wholly outside the bounds', () => {
    expect(
      normalizePresetValue([d(2026, 5, 1), d(2026, 5, 9)], 'date', false, min, max).disabled,
    ).toBe(true)
    expect(normalizePresetValue(d(2026, 6, 1), 'date', false, min, max).disabled).toBe(true)
  })

  it('brings a value to the precision of the mode', () => {
    const { value } = normalizePresetValue(d(2026, 3, 17), 'month', false)
    expect(key(value)).toBe('2026-03-01')
  })

  it('compares values for the pressed state', () => {
    expect(
      isSameValue([d(2026, 3, 1), d(2026, 3, 7)], [d(2026, 3, 1), d(2026, 3, 7)], 'date'),
    ).toBe(true)
    expect(isSameValue([d(2026, 3, 1), null], [d(2026, 3, 1), d(2026, 3, 7)], 'date')).toBe(false)
    expect(isSameValue(d(2026, 3, 1, 10), d(2026, 3, 1), 'date')).toBe(true)
  })
})

describe('moveFocus', () => {
  const tuesday = d(2026, 12, 8)

  it('moves by day and week in the days grid', () => {
    expect(key(moveFocus(tuesday, 'ArrowLeft', 'days', false, 1))).toBe('2026-12-07')
    expect(key(moveFocus(tuesday, 'ArrowDown', 'days', false, 1))).toBe('2026-12-15')
  })

  it('jumps to the ends of the week, by weekStartsOn', () => {
    expect(key(moveFocus(tuesday, 'Home', 'days', false, 1))).toBe('2026-12-07')
    expect(key(moveFocus(tuesday, 'End', 'days', false, 1))).toBe('2026-12-13')
    expect(key(moveFocus(tuesday, 'Home', 'days', false, 0))).toBe('2026-12-06')
  })

  it('pages by month, or by year with Shift', () => {
    expect(key(moveFocus(d(2026, 1, 31), 'PageDown', 'days', false, 1))).toBe('2026-02-28')
    expect(key(moveFocus(tuesday, 'PageUp', 'days', true, 1))).toBe('2025-12-08')
  })

  it('moves in rows of three in the months grid', () => {
    const may = d(2026, 5, 1)
    expect(key(moveFocus(may, 'ArrowDown', 'months', false, 1))).toBe('2026-08-01')
    expect(key(moveFocus(may, 'Home', 'months', false, 1))).toBe('2026-04-01')
    expect(key(moveFocus(may, 'End', 'months', false, 1))).toBe('2026-06-01')
  })

  it('moves in rows of three in the years grid, from the page start', () => {
    const year = d(2027, 1, 1) // page 2020–2031: 2027 is in the third row, middle column
    expect(key(moveFocus(year, 'Home', 'years', false, 1, 2020))).toBe('2026-01-01')
    expect(key(moveFocus(year, 'End', 'years', false, 1, 2020))).toBe('2028-01-01')
    expect(key(moveFocus(year, 'ArrowUp', 'years', false, 1, 2020))).toBe('2024-01-01')
  })

  it('ignores other keys', () => {
    expect(moveFocus(tuesday, 'a', 'days', false, 1)).toBeNull()
  })
})
