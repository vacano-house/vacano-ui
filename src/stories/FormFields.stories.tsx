import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Autocomplete } from '../components/Autocomplete'
import { Button } from '../components/Button'
import { Checkbox } from '../components/Checkbox'
import { CheckboxCard } from '../components/CheckboxCard'
import { DatePicker } from '../components/DatePicker'
import { FileUpload } from '../components/FileUpload'
import { Input } from '../components/Input'
import { MultiSelect } from '../components/MultiSelect'
import { OtpCode } from '../components/OtpCode'
import { Radio } from '../components/Radio'
import { RadioCard } from '../components/RadioCard'
import { Select } from '../components/Select'
import { Tags } from '../components/Tags'
import { Textarea } from '../components/Textarea'
import { Toggle } from '../components/Toggle'
import { ToggleCard } from '../components/ToggleCard'
import { Globe, Mail, Search } from '../icons/Lucide'

const meta: Meta = {
  title: 'Form fields/Overview',
  parameters: { layout: 'padded' },
}

export default meta

const OPTIONS = [
  { value: 'a', label: 'Amsterdam' },
  { value: 'b', label: 'Berlin' },
  { value: 'c', label: 'Copenhagen' },
]

type Variant = 'normal' | 'error'

const Row = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '120px repeat(4, 240px)', gap: 24 }}>
    <div style={{ fontSize: 12, color: '#666', paddingTop: 26 }}>{title}</div>
    {children}
  </div>
)

const Cell = ({ children }: { children: React.ReactNode }) => <div>{children}</div>

const STATES: { title: string; variant: Variant; disabled?: boolean; filled?: boolean }[] = [
  { title: 'Normal', variant: 'normal' },
  { title: 'Filled', variant: 'normal', filled: true },
  { title: 'Error', variant: 'error', filled: true },
  { title: 'Disabled', variant: 'normal', disabled: true, filled: true },
]

const AllFieldsDemo = () => {
  const [tags, setTags] = useState<string[]>(['design'])
  const [multi, setMulti] = useState<string[]>(['a'])

  return (
    <div style={{ display: 'grid', gap: 28 }}>
      <Row title="">
        {STATES.map((s) => (
          <div key={s.title} style={{ fontSize: 12, fontWeight: 600 }}>
            {s.title}
          </div>
        ))}
      </Row>
      <Row title="Input">
        {STATES.map((s) => (
          <Cell key={s.title}>
            <Input
              label="Email"
              placeholder="you@example.com"
              defaultValue={s.filled ? 'jane@vacano.dev' : undefined}
              variant={s.variant}
              disabled={s.disabled}
              message={s.variant === 'error' ? 'Enter a valid email' : undefined}
              fullWidth
            />
          </Cell>
        ))}
      </Row>
      <Row title="Input prefix">
        {STATES.map((s) => (
          <Cell key={s.title}>
            <Input
              label="Website"
              prefix="https://"
              placeholder="vacano.dev"
              defaultValue={s.filled ? 'vacano.dev' : undefined}
              variant={s.variant}
              disabled={s.disabled}
              fullWidth
            />
          </Cell>
        ))}
      </Row>
      <Row title="Prefix: text">
        <Cell>
          <Input label="Price" prefix="$" placeholder="0.00" fullWidth />
        </Cell>
        <Cell>
          <Input label="Phone" prefix="+1" defaultValue="234 567 8900" fullWidth />
        </Cell>
        <Cell>
          <Input label="Handle" prefix="@" defaultValue="vacano" fullWidth />
        </Cell>
        <Cell>
          <Input
            label="Site (compact)"
            prefix="https://"
            size="compact"
            defaultValue="vacano.dev"
            fullWidth
          />
        </Cell>
      </Row>
      <Row title="Prefix: icon">
        <Cell>
          <Input label="Search" prefix={<Search />} placeholder="Search…" fullWidth />
        </Cell>
        <Cell>
          <Input label="Email" prefix={<Mail />} defaultValue="jane@vacano.dev" fullWidth />
        </Cell>
        <Cell>
          <Input
            label="Domain"
            prefix={<Globe />}
            variant="error"
            defaultValue="vacano"
            fullWidth
          />
        </Cell>
        <Cell>
          <Input
            label="Search (compact)"
            prefix={<Search />}
            size="compact"
            placeholder="Search…"
            fullWidth
          />
        </Cell>
      </Row>
      <Row title="Select">
        {STATES.map((s) => (
          <Cell key={s.title}>
            <Select
              label="City"
              placeholder="Select city"
              value={s.filled ? 'b' : ''}
              options={OPTIONS}
              variant={s.variant}
              disabled={s.disabled}
              fullWidth
            />
          </Cell>
        ))}
      </Row>
      <Row title="DatePicker">
        {STATES.map((s) => (
          <Cell key={s.title}>
            <DatePicker
              label="Date"
              placeholder="Select date"
              value={s.filled ? new Date(2026, 11, 8) : null}
              variant={s.variant}
              disabled={s.disabled}
              fullWidth
            />
          </Cell>
        ))}
      </Row>
      <Row title="Autocomplete">
        {STATES.map((s) => (
          <Cell key={s.title}>
            <Autocomplete
              label="Search"
              placeholder="Type to search..."
              value={s.filled ? { value: 'Berlin', image_url: null } : undefined}
              onSearch={async () => []}
              variant={s.variant}
              disabled={s.disabled}
              fullWidth
            />
          </Cell>
        ))}
      </Row>
      <Row title="Textarea">
        {STATES.map((s) => (
          <Cell key={s.title}>
            <Textarea
              label="Bio"
              placeholder="Tell us about yourself"
              defaultValue={s.filled ? 'Designer & engineer' : undefined}
              variant={s.variant}
              disabled={s.disabled}
              fullWidth
            />
          </Cell>
        ))}
      </Row>
      <Row title="Tags">
        {STATES.map((s) => (
          <Cell key={s.title}>
            <Tags
              label="Tags"
              placeholder="Add tag"
              value={s.filled ? tags : []}
              onChange={setTags}
              variant={s.variant}
              disabled={s.disabled}
            />
          </Cell>
        ))}
      </Row>
      <Row title="MultiSelect">
        {STATES.map((s) => (
          <Cell key={s.title}>
            <MultiSelect
              label="Cities"
              placeholder="Select cities"
              value={s.filled ? multi : []}
              onChange={setMulti}
              options={OPTIONS}
              variant={s.variant}
              disabled={s.disabled}
            />
          </Cell>
        ))}
      </Row>
      <Row title="OtpCode">
        {STATES.map((s) => (
          <Cell key={s.title}>
            <OtpCode
              label="Code"
              length={4}
              value={s.filled ? '12' : ''}
              onChange={() => {}}
              variant={s.variant}
              disabled={s.disabled}
            />
          </Cell>
        ))}
      </Row>
      <Row title="Checkbox / Radio / Toggle">
        {STATES.map((s) => (
          <Cell key={s.title}>
            <div style={{ display: 'grid', gap: 10, paddingTop: 20 }}>
              <Checkbox
                label="Checkbox"
                checked={Boolean(s.filled)}
                onChange={() => {}}
                variant={s.variant}
                disabled={s.disabled}
              />
              <Radio
                label="Radio"
                checked={Boolean(s.filled)}
                onChange={() => {}}
                variant={s.variant}
                disabled={s.disabled}
              />
              <Toggle
                label="Toggle"
                checked={Boolean(s.filled)}
                onChange={() => {}}
                variant={s.variant}
                disabled={s.disabled}
              />
            </div>
          </Cell>
        ))}
      </Row>
      <Row title="Cards">
        {STATES.map((s) => (
          <Cell key={s.title}>
            <div style={{ display: 'grid', gap: 8 }}>
              <CheckboxCard
                label="Checkbox card"
                description="Description"
                checked={Boolean(s.filled)}
                onChange={() => {}}
                variant={s.variant}
                disabled={s.disabled}
                fullWidth
              />
              <RadioCard
                label="Radio card"
                checked={false}
                onChange={() => {}}
                variant={s.variant}
                disabled={s.disabled}
                fullWidth
              />
              <ToggleCard
                label="Toggle card"
                checked={Boolean(s.filled)}
                onChange={() => {}}
                variant={s.variant}
                disabled={s.disabled}
                fullWidth
              />
            </div>
          </Cell>
        ))}
      </Row>
      <Row title="FileUpload / Button">
        <Cell>
          <FileUpload onChange={() => {}} />
        </Cell>
        <Cell>
          <Button>Submit</Button>
        </Cell>
      </Row>
    </div>
  )
}

export const AllFields: StoryObj = {
  render: () => <AllFieldsDemo />,
}
