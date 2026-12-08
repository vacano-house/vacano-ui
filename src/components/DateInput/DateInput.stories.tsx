import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { DateInput } from './DateInput'
import type { CalendarPreset, DateRangeValue } from '../Calendar'

const meta: Meta<typeof DateInput> = {
  title: 'components/DateInput',
  component: DateInput,
  parameters: { layout: 'padded' },
}

export default meta

type Story = StoryObj<typeof DateInput>

const muted = { fontSize: 12, color: '#6b7280' }

const show = (date: Date | null) => (date ? date.toLocaleString('en-GB') : '—')

const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)

const PRESETS: CalendarPreset<DateRangeValue>[] = [
  { key: 'last-7', label: 'Last 7 days', getValue: (today) => [addDays(today, -6), today] },
  { key: 'last-30', label: 'Last 30 days', getValue: (today) => [addDays(today, -29), today] },
  {
    key: 'last-month',
    label: 'Last month',
    getValue: (today) => [
      new Date(today.getFullYear(), today.getMonth() - 1, 1),
      new Date(today.getFullYear(), today.getMonth(), 0),
    ],
  },
]

const Single = (props: { label: string; mode?: 'date' | 'month' | 'year'; withTime?: boolean }) => {
  const [value, setValue] = useState<Date | null>(null)
  return (
    <div style={{ display: 'grid', gap: 6, width: 320 }}>
      <DateInput {...props} value={value} onChange={setValue} fullWidth />
      <span style={muted}>onChange → {show(value)}</span>
    </div>
  )
}

const Range = (props: {
  label: string
  numberOfMonths?: number
  withTime?: boolean
  presets?: CalendarPreset<DateRangeValue>[]
  mobile?: boolean
}) => {
  const [value, setValue] = useState<DateRangeValue>([null, null])
  return (
    <div style={{ display: 'grid', gap: 6, width: 360 }}>
      <DateInput {...props} range value={value} onChange={setValue} fullWidth />
      <span style={muted}>
        onChange → {show(value[0])} – {show(value[1])}
      </span>
    </div>
  )
}

export const Playground: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 8 }}>
      <div style={muted}>
        Type <code>26112026</code> — the dots go in by themselves. Click the field, press ↓ or the
        calendar button to pick.
      </div>
      <Single label="Trade date" />
    </div>
  ),
}

export const RangeField: Story = {
  name: 'Range',
  render: () => (
    <div style={{ display: 'grid', gap: 8 }}>
      <div style={muted}>
        Type <code>0109202516092025</code>, or start with <code>-</code> to leave the start empty.
      </div>
      <Range label="Statement period" numberOfMonths={2} />
    </div>
  ),
}

export const Presets: Story = {
  render: () => <Range label="Statement period" numberOfMonths={2} presets={PRESETS} />,
}

export const Modes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      <Single label="Report month" mode="month" />
      <Single label="Fiscal year" mode="year" />
    </div>
  ),
}

export const WithTime: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      <Single label="Meeting" withTime />
      <Range label="Maintenance window" withTime numberOfMonths={2} />
    </div>
  ),
}

const ValidationDemo = () => {
  const today = new Date()
  const [value, setValue] = useState<Date | null>(null)
  return (
    <div style={{ display: 'grid', gap: 8, width: 320 }}>
      <div style={muted}>
        Only the next 30 days. Try <code>31022026</code> (does not exist) or a date in the past.
      </div>
      <DateInput
        label="Delivery date"
        minDate={today}
        maxDate={addDays(today, 30)}
        message="Within the next 30 days"
        value={value}
        onChange={setValue}
        fullWidth
      />
    </div>
  )
}

export const Validation: Story = {
  render: () => <ValidationDemo />,
}

export const SizesAndStates: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16, width: 320 }}>
      <DateInput label="Compact" size="compact" value={null} onChange={() => {}} fullWidth />
      <DateInput
        label="Error"
        variant="error"
        message="Required"
        value={null}
        onChange={() => {}}
        fullWidth
      />
      <DateInput label="Disabled" disabled value={new Date()} onChange={() => {}} fullWidth />
      <DateInput label="Read only" readOnly value={new Date()} onChange={() => {}} fullWidth />
    </div>
  ),
}

export const Mobile: Story = {
  name: 'Mobile: bottom sheet',
  render: () => (
    <div style={{ display: 'grid', gap: 8 }}>
      <div style={muted}>
        <code>mobile</code> forces the bottom sheet; a tap in the field types, the button picks.
      </div>
      <Range label="Period" mobile presets={PRESETS} />
    </div>
  ),
}
