/**
 * Go-style date formatting
 * Reference time: Mon Jan 2 15:04:05 MST 2006
 *
 * Tokens:
 * - 2006: 4-digit year
 * - 06: 2-digit year
 * - January: full month name
 * - Jan: short month name
 * - 01: zero-padded month (01-12)
 * - 1: month (1-12)
 * - Monday: full weekday name
 * - Mon: short weekday name
 * - 02: zero-padded day (01-31)
 * - 2: day (1-31)
 * - _2: space-padded day
 * - 15: 24-hour hour (00-23)
 * - 03: 12-hour hour zero-padded (01-12)
 * - 3: 12-hour hour (1-12)
 * - 04: minute (00-59)
 * - 05: second (00-59)
 * - PM: AM/PM uppercase
 * - pm: am/pm lowercase
 */
export const formatDateGo = (date: Date, format: string, locale: string = 'en'): string => {
  const year = date.getFullYear()
  const month = date.getMonth()
  const day = date.getDate()
  const hours = date.getHours()
  const minutes = date.getMinutes()
  const seconds = date.getSeconds()

  const hour12 = hours % 12 || 12
  const isPM = hours >= 12

  const monthLong = new Intl.DateTimeFormat(locale, { month: 'long' }).format(date)
  const monthShort = new Intl.DateTimeFormat(locale, { month: 'short' }).format(date)
  const weekdayLong = new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(date)
  const weekdayShort = new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(date)

  const pad = (n: number): string => n.toString().padStart(2, '0')
  const spacePad = (n: number): string => n.toString().padStart(2, ' ')

  // Use placeholder approach to avoid token collision
  // First replace tokens with unique placeholders, then replace placeholders with values
  // Placeholder IDs use only letters to avoid being matched by digit tokens
  const placeholder = (id: string) => `\x00${id}\x00`

  // Tokens ordered by length (longest first) to avoid partial matches
  // Each token maps to [placeholder_id, actual_value]
  const tokens: [string, string, string][] = [
    ['2006', 'YEARFOUR', year.toString()],
    ['January', 'MONTHLONG', monthLong],
    ['Monday', 'WEEKDAYLONG', weekdayLong],
    ['Jan', 'MONTHSHORT', monthShort],
    ['Mon', 'WEEKDAYSHORT', weekdayShort],
    ['06', 'YEARTWO', year.toString().slice(-2)],
    ['01', 'MONTHPAD', pad(month + 1)],
    ['_2', 'DAYSPACE', spacePad(day)],
    ['02', 'DAYPAD', pad(day)],
    ['15', 'HOURTWENTYFOUR', pad(hours)],
    ['03', 'HOURTWELVEPAD', pad(hour12)],
    ['04', 'MINUTE', pad(minutes)],
    ['05', 'SECOND', pad(seconds)],
    ['PM', 'AMPMUP', isPM ? 'PM' : 'AM'],
    ['pm', 'AMPMLOW', isPM ? 'pm' : 'am'],
    // Single character tokens must come last
    ['1', 'MONTH', (month + 1).toString()],
    ['2', 'DAY', day.toString()],
    ['3', 'HOURTWELVE', hour12.toString()],
  ]

  let result = format

  // First pass: replace all tokens with placeholders
  for (const [token, id] of tokens) {
    result = result.split(token).join(placeholder(id))
  }

  // Second pass: replace all placeholders with actual values
  for (const [, id, value] of tokens) {
    result = result.split(placeholder(id)).join(value)
  }

  return result
}

/**
 * Get default display format based on mode
 */
export const getDefaultDisplayFormat = (mode: 'date' | 'month' | 'year'): string => {
  switch (mode) {
    case 'date':
      return '02.01.2006'
    case 'month':
      return 'January 2006'
    case 'year':
      return '2006'
  }
}
