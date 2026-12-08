import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Calendar } from './Calendar'
import { CalendarPreset, DateRangeValue } from './types'

const meta: Meta<typeof Calendar> = {
  title: 'components/Calendar',
  component: Calendar,
  parameters: { layout: 'padded' },
}

export default meta

type Story = StoryObj<typeof Calendar>

const muted = { fontSize: 12, color: '#6b7280', marginBottom: 12 }

const fmt = (date: Date | null) =>
  date
    ? date.toLocaleString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : '—'

const Surface = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      display: 'inline-block',
      padding: 16,
      border: '1px solid rgba(33,37,41,0.08)',
      borderRadius: 16,
      background: '#fff',
      boxShadow: '0 12px 32px rgba(33,37,41,0.10)',
    }}
  >
    {children}
  </div>
)

const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)

const RANGE_PRESETS: CalendarPreset<DateRangeValue>[] = [
  { key: 'today', label: 'Today', getValue: (today) => [today, today] },
  { key: 'last-7', label: 'Last 7 days', getValue: (today) => [addDays(today, -6), today] },
  { key: 'last-30', label: 'Last 30 days', getValue: (today) => [addDays(today, -29), today] },
  {
    key: 'this-month',
    label: 'This month',
    getValue: (today) => [
      new Date(today.getFullYear(), today.getMonth(), 1),
      new Date(today.getFullYear(), today.getMonth() + 1, 0),
    ],
  },
  {
    key: 'last-month',
    label: 'Last month',
    getValue: (today) => [
      new Date(today.getFullYear(), today.getMonth() - 1, 1),
      new Date(today.getFullYear(), today.getMonth(), 0),
    ],
  },
  {
    key: 'ytd',
    label: 'Year to date',
    getValue: (today) => [new Date(today.getFullYear(), 0, 1), today],
  },
]

const SingleDemo = () => {
  const [value, setValue] = useState<Date | null>(new Date())
  return (
    <div>
      <div style={muted}>Value: {fmt(value)}</div>
      <Surface>
        <Calendar value={value} onChange={setValue} />
      </Surface>
    </div>
  )
}

export const Playground: Story = {
  render: () => <SingleDemo />,
}

const RangeDemo = ({ months }: { months: number }) => {
  const [value, setValue] = useState<DateRangeValue>([null, null])
  return (
    <div>
      <div style={muted}>
        Start: {fmt(value[0])} · End: {fmt(value[1])}
      </div>
      <Surface>
        <Calendar range numberOfMonths={months} value={value} onChange={setValue} />
      </Surface>
    </div>
  )
}

export const Range: Story = {
  render: () => <RangeDemo months={2} />,
}

export const ThreeMonths: Story = {
  render: () => <RangeDemo months={3} />,
}

export const FourMonths: Story = {
  render: () => <RangeDemo months={4} />,
}

const PresetsDemo = () => {
  const [value, setValue] = useState<DateRangeValue>([null, null])
  const [preset, setPreset] = useState<string>('—')
  return (
    <div>
      <div style={muted}>
        Last preset: {preset} · {fmt(value[0])} – {fmt(value[1])}
      </div>
      <Surface>
        <Calendar
          range
          numberOfMonths={2}
          presets={RANGE_PRESETS}
          onPreset={(p) => setPreset(p.label)}
          value={value}
          onChange={setValue}
        />
      </Surface>
    </div>
  )
}

export const Presets: Story = {
  render: () => <PresetsDemo />,
}

const TimeDemo = () => {
  const [single, setSingle] = useState<Date | null>(null)
  const [range, setRange] = useState<DateRangeValue>([null, null])
  return (
    <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <div>
        <div style={muted}>Single: {fmt(single)}</div>
        <Surface>
          <Calendar withTime value={single} onChange={setSingle} />
        </Surface>
      </div>
      <div>
        <div style={muted}>
          Range: {fmt(range[0])} – {fmt(range[1])}
        </div>
        <Surface>
          <Calendar withTime range numberOfMonths={2} value={range} onChange={setRange} />
        </Surface>
      </div>
    </div>
  )
}

export const WithTime: Story = {
  render: () => <TimeDemo />,
}

const ModesDemo = () => {
  const [month, setMonth] = useState<Date | null>(null)
  const [months, setMonths] = useState<DateRangeValue>([null, null])
  const [year, setYear] = useState<Date | null>(null)
  return (
    <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <div>
        <div style={muted}>Month: {month?.toDateString() ?? '—'}</div>
        <Surface>
          <Calendar mode="month" value={month} onChange={setMonth} />
        </Surface>
      </div>
      <div>
        <div style={muted}>
          Month range: {months[0]?.toDateString() ?? '—'} – {months[1]?.toDateString() ?? '—'}
        </div>
        <Surface>
          <Calendar mode="month" range value={months} onChange={setMonths} />
        </Surface>
      </div>
      <div>
        <div style={muted}>Year: {year?.getFullYear() ?? '—'}</div>
        <Surface>
          <Calendar mode="year" value={year} onChange={setYear} />
        </Surface>
      </div>
    </div>
  )
}

export const Modes: Story = {
  render: () => <ModesDemo />,
}

const BoundsDemo = () => {
  const today = new Date()
  const [value, setValue] = useState<DateRangeValue>([null, null])
  return (
    <div>
      <div style={muted}>Only the next 45 days can be picked</div>
      <Surface>
        <Calendar
          range
          numberOfMonths={2}
          minDate={today}
          maxDate={addDays(today, 45)}
          value={value}
          onChange={setValue}
        />
      </Surface>
    </div>
  )
}

export const MinMaxDates: Story = {
  render: () => <BoundsDemo />,
}

const LocalesDemo = () => {
  const [value, setValue] = useState<Date | null>(new Date())
  return (
    <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
      {(['ru', 'de', 'fr', 'en-US'] as const).map((locale) => (
        <div key={locale}>
          <div style={muted}>
            {locale}
            {locale === 'en-US' ? ' · weekStartsOn={0}' : ''}
          </div>
          <Surface>
            <Calendar
              locale={locale}
              weekStartsOn={locale === 'en-US' ? 0 : 1}
              value={value}
              onChange={setValue}
            />
          </Surface>
        </div>
      ))}
    </div>
  )
}

export const Locales: Story = {
  render: () => <LocalesDemo />,
}

const FullWidthDemo = () => {
  const [value, setValue] = useState<DateRangeValue>([null, null])
  return (
    <div style={{ width: 380, padding: 16, border: '1px dashed #ccc', borderRadius: 16 }}>
      <div style={muted}>fullWidth: the calendar of a bottom sheet on a phone</div>
      <Calendar fullWidth range presets={RANGE_PRESETS} value={value} onChange={setValue} />
    </div>
  )
}

export const FullWidth: Story = {
  render: () => <FullWidthDemo />,
}
