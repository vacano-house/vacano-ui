import { useEffect, useState, type ChangeEvent } from 'react'

import { formatTime } from './helpers'
import { Input } from '../Input'

type CalendarTimeFieldProps = {
  label: string
  date: Date | null
  onChange: (hours: number, minutes: number) => void
  className?: string
}

/** `HH:mm` from what was typed: digits are enough, a colon after one digit closes the hours */
const maskTime = (raw: string): string => {
  const [hoursPart = '', minutesPart] = raw.split(':')
  let digits = raw.replace(/\D/g, '')

  if (minutesPart !== undefined && hoursPart.replace(/\D/g, '').length === 1) {
    digits = `0${digits}`
  }

  digits = digits.slice(0, 4)
  return digits.length > 2 ? `${digits.slice(0, 2)}:${digits.slice(2)}` : digits
}

const parseTime = (text: string): { hours: number; minutes: number } | null => {
  const match = /^(\d{2}):(\d{2})$/.exec(text)
  if (!match) return null
  const hours = Number(match[1])
  const minutes = Number(match[2])
  return hours < 24 && minutes < 60 ? { hours, minutes } : null
}

/**
 * A 24-hour time field under the grids. Disabled until its date is picked; a time that
 * does not exist turns it red and changes nothing; leaving it puts the time back.
 */
export const CalendarTimeField = ({ label, date, onChange, className }: CalendarTimeFieldProps) => {
  const committed = formatTime(date)
  const [text, setText] = useState(committed)
  const [focused, setFocused] = useState(false)

  useEffect(() => {
    if (!focused) setText(committed)
  }, [committed, focused])

  const complete = text.length === 5
  const invalid = complete && !parseTime(text)

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = maskTime(event.target.value)
    setText(next)
    const time = parseTime(next)
    if (time) onChange(time.hours, time.minutes)
  }

  return (
    <Input
      label={label}
      size="compact"
      value={text}
      placeholder="hh:mm"
      inputMode="numeric"
      autoComplete="off"
      disabled={!date}
      variant={invalid ? 'error' : 'normal'}
      onChange={handleChange}
      onFocus={() => setFocused(true)}
      onBlur={() => {
        setFocused(false)
        setText(committed)
      }}
      className={className}
      style={{ width: 96 }}
    />
  )
}
