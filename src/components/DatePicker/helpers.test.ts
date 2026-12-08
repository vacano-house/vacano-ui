import { describe, expect, it } from 'vitest'

import { formatDateGo, getDefaultDisplayFormat } from './helpers'

describe('formatDateGo', () => {
  // Test date: August 13, 2026, 15:04:05
  const testDate = new Date(2026, 7, 13, 15, 4, 5)

  it('formats DD.MM.YYYY correctly', () => {
    expect(formatDateGo(testDate, '02.01.2006')).toBe('13.08.2026')
  })

  it('formats MM/DD/YYYY correctly', () => {
    expect(formatDateGo(testDate, '01/02/2006')).toBe('08/13/2026')
  })

  it('formats YYYY-MM-DD correctly', () => {
    expect(formatDateGo(testDate, '2006-01-02')).toBe('2026-08-13')
  })

  it('formats with full month name', () => {
    expect(formatDateGo(testDate, 'January 2, 2006', 'en')).toBe('August 13, 2026')
  })

  it('formats with short month name', () => {
    expect(formatDateGo(testDate, 'Jan 2, 2006', 'en')).toBe('Aug 13, 2026')
  })

  it('formats with weekday', () => {
    const result = formatDateGo(testDate, 'Monday, January 2, 2006', 'en')
    expect(result).toBe('Thursday, August 13, 2026')
  })

  it('formats with short weekday', () => {
    const result = formatDateGo(testDate, 'Mon, Jan 2, 2006', 'en')
    expect(result).toBe('Thu, Aug 13, 2026')
  })

  it('formats 2-digit year', () => {
    expect(formatDateGo(testDate, '02/01/06')).toBe('13/08/26')
  })

  it('formats time 24-hour', () => {
    expect(formatDateGo(testDate, '15:04:05')).toBe('15:04:05')
  })

  it('formats time 12-hour with AM/PM', () => {
    expect(formatDateGo(testDate, '03:04:05 PM')).toBe('03:04:05 PM')
  })

  it('formats time 12-hour AM', () => {
    const morningDate = new Date(2026, 7, 13, 9, 30, 0)
    expect(formatDateGo(morningDate, '03:04 PM')).toBe('09:30 AM')
  })

  it('formats with locale ru', () => {
    const result = formatDateGo(testDate, '02 January 2006', 'ru')
    // Russian month name will vary by environment, just check structure
    expect(result).toMatch(/^\d{2} \S+ \d{4}$/)
  })

  it('handles single digit day without padding', () => {
    const date = new Date(2026, 0, 5)
    expect(formatDateGo(date, '2 Jan 2006', 'en')).toBe('5 Jan 2026')
  })

  it('handles single digit month without padding', () => {
    const date = new Date(2026, 0, 15)
    expect(formatDateGo(date, '02/1/2006')).toBe('15/1/2026')
  })

  it('handles space-padded day', () => {
    const date = new Date(2026, 0, 5)
    expect(formatDateGo(date, '_2 Jan 2006', 'en')).toBe(' 5 Jan 2026')
  })
})

describe('getDefaultDisplayFormat', () => {
  it('returns date format for date mode', () => {
    expect(getDefaultDisplayFormat('date')).toBe('02.01.2006')
  })

  it('returns month format for month mode', () => {
    expect(getDefaultDisplayFormat('month')).toBe('January 2006')
  })

  it('returns year format for year mode', () => {
    expect(getDefaultDisplayFormat('year')).toBe('2006')
  })
})
