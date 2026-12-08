# DateInput

Date field you can type into or pick from: `dd.mm.yyyy` with separators inserted while typing, and a [Calendar](/components/calendar) under the field (a [BottomSheet](/components/bottom-sheet) on phones). One date or a period; a day, a month or a year; optionally with a time.

*Also known as: date field, masked date input, typed date, date entry, date range input, datetime input*

<a href="/storybook/?path=/story/components-dateinput--playground" target="_blank">View in Storybook</a>

## When to use

- Dates people often know and type faster than they click: birth dates, trade dates, document dates, statement periods.
- Use [DatePicker](/components/date-picker) when the date should only be picked (no typing), or when you need a custom display format (`displayFormat`) or a controlled `open` state.
- Use [Calendar](/components/calendar) for an always-visible calendar on the page.
- With react-hook-form, use [`FormDateInput`](/components/form-wrappers) from `@vacano/ui/form`.

## Import

```tsx
import { DateInput } from '@vacano/ui'
import type { DateInputProps, DateInputLabels, DateInputClassNames, DateRangeValue } from '@vacano/ui'
```

Other exported types: `DateInputBaseProps`, `DateInputVariant`. Presets use `CalendarPreset` from `@vacano/ui`.

## Usage

`value` and `onChange` are required.

```tsx
import { useState } from 'react'
import { DateInput } from '@vacano/ui'

export const TradeDate = () => {
  const [date, setDate] = useState<Date | null>(null)

  return <DateInput label="Trade date" value={date} onChange={setDate} />
}
```

## Format

The text format is day-month-year with dots, whatever the `locale` (`locale` only changes the calendar's month and weekday names). All dates are local time.

| `mode` | `withTime` | Text | Placeholder | Value passed to `onChange` |
|--------|-----------|------|-------------|----------------------------|
| `'date'` (default) | `false` | `26.11.2026` | `dd.mm.yyyy` | The day at 00:00 |
| `'date'` | `true` | `26.11.2026 14:30` (24h) | `dd.mm.yyyy hh:mm` | The day at the typed time |
| `'month'` | ignored | `11.2026` | `mm.yyyy` | The 1st of the month at 00:00 |
| `'year'` | ignored | `2026` | `yyyy` | 1 January at 00:00 |

With `range` the placeholder is two of these joined by ` – `: `dd.mm.yyyy – dd.mm.yyyy`. Pass `placeholder` to replace it.

## Typing

Every change (typed or pasted) is reformatted at once:

| Rule | Typed | Field shows |
|------|-------|-------------|
| Digits fill the parts; separators are inserted between parts | `26112026` | `26.11.2026` |
| `.`, `/`, `-`, `:` or a space closes the current part early and zero-pads it | `1.2.2026`, `1/2/2026`, `1-2-2026` | `01.02.2026` |
| A year is never padded: a separator inside a year is ignored | `1.2.26` | `01.02.26` (still incomplete) |
| Letters and other characters are dropped | `ab26c11x2026` | `26.11.2026` |
| Digits past the end of the format are dropped | `2611202699` | `26.11.2026` |
| No separator is added after a part unless typed, so Backspace always works | `26.11` | `26.11` |
| With `withTime`, the time follows the date | `261120261430` | `26.11.2026 14:30` |
| A colon after one hour digit pads the hour | `26.11.2026 9:30` | `26.11.2026 09:30` |

Only the day-month-year order is read: ISO text such as `2026-11-26` does not become 26 November.

### Typing a period (`range`)

The same rules apply to each end, plus:

| Rule | Typed | Field shows |
|------|-------|-------------|
| Once the start is complete (with its time when `withTime`), the next digit starts the end and ` – ` (EN DASH, U+2013, with spaces) is inserted | `0109202516092025` | `01.09.2025 – 16.09.2025` |
| A hyphen after a complete start parts the period (with `withTime`, also before the start's time is typed) | `01.09.2025-` | `01.09.2025 – ` |
| A hyphen before any digit leaves the start empty | `-16092025` | ` – 16.09.2025` |
| A hyphen inside an incomplete date is a date separator | `1-9-2025-16-9-2025` | `01.09.2025 – 16.09.2025` |
| An EN DASH always parts the period | `01.09.2025–16.09.2025` | `01.09.2025 – 16.09.2025` |
| Backspace over the space after the dash removes the separator | `01.09.2025 –` | `01.09.2025` |

## When onChange fires

`onChange` fires while typing, as soon as the text stands for a new value. It is not called for text that is still incomplete or wrong; the last good value stays.

| Field text | Single (`value: Date \| null`) | Range (`value: DateRangeValue`) |
|------------|--------------------------------|---------------------------------|
| A whole, existing date inside the bounds | `onChange(date)` | Fires once each end is a whole date or empty: `01.09.2025` → `[start, null]`; ` – 16.09.2025` → `[null, end]`; both → `[start, end]` |
| Emptied | `onChange(null)` | `onChange([null, null])`; an emptied end gives `[start, null]` |
| Incomplete (`26.11.`, `26.11.2026 14`) | not called | not called while an end is incomplete |
| Impossible (`31.02.2026`, `26.11.2026 25:00`) | not called, error message | not called, error message |
| Outside `minDate`…`maxDate` | not called, error message | not called, error message |
| Date typed without its time (`withTime`) | not called until the field is left, see [Leaving the field](#leaving-the-field) | same |

- `onChange` is not called again when the parsed value equals the current one.
- Range: when both ends are whole (with their time, when `withTime`) and the end is before the start, they are swapped before `onChange` (`16.09.2025 – 01.09.2025` gives `[1 Sep, 16 Sep]`). The text is rewritten in order when the field loses focus.
- A pick in the calendar or a preset calls `onChange` and rewrites the text at once.
- When `value` changes from outside (a form reset, another control) the text is replaced, unless the field has focus and its text already stands for the new value.

## Range

`range` puts a whole period in one field. `value` is `[start, end]`, either end may be `null`.

```tsx
import { useState } from 'react'
import { DateInput, type DateRangeValue } from '@vacano/ui'

export const StatementPeriod = () => {
  const [period, setPeriod] = useState<DateRangeValue>([null, null])

  return (
    <DateInput
      range
      label="Statement period"
      numberOfMonths={2}
      value={period}
      onChange={setPeriod}
    />
  )
}
```

The text of a period is `start – end`. With only a start it is the start alone (`01.09.2025`); with only an end it is ` – 16.09.2025`.

## Mode: month or year

```tsx
<DateInput label="Report month" mode="month" value={month} onChange={setMonth} />
<DateInput label="Fiscal year" mode="year" value={year} onChange={setYear} />
```

The calendar opens on the months or years grid. See [Calendar: Mode](/components/calendar#mode-date-month-or-year).

## Time: withTime

`withTime` adds a 24-hour time: `dd.mm.yyyy HH:mm`. Only with `mode="date"`.

```tsx
<DateInput label="Meeting" withTime value={meeting} onChange={setMeeting} />
<DateInput label="Maintenance window" range withTime numberOfMonths={2} value={slot} onChange={setSlot} />
```

- A date typed without its time gets 00:00 (23:59 for the end of a period) when the field is left.
- The calendar shows time fields under the grids and stays open after a pick so the time can be set. See [Calendar: Time](/components/calendar#time-withtime).

## Validation

```tsx
const today = new Date()
const in30Days = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 30)

<DateInput
  label="Delivery date"
  minDate={today}
  maxDate={in30Days}
  message="Within the next 30 days"
  value={date}
  onChange={setDate}
/>
```

While the field holds a bad date, it turns red (`variant` error look, `aria-invalid`) and its message is replaced:

| Text | Message (from `labels`) | Default |
|------|-------------------------|---------|
| A date or time that does not exist: `31.02.2026`, `29.02.2026`, `00.01.2026`, `13.2026`, `26.11.2026 24:00` | `invalidDate` | `'Enter a valid date'` |
| A whole date outside `minDate`…`maxDate` (both included, compared at the precision of `mode`; a bound's time is ignored) | `outOfRange` | `'This date is not available'` |

In a period, `invalidDate` wins when one end is impossible and the other out of range. The error disappears when the text becomes valid, incomplete or empty, when a date is picked, and when the field loses focus. The calendar marks out-of-range days as disabled.

Required fields are not checked by DateInput: validate `null` in your form (see [FormDateInput](/components/form-wrappers)).

## Leaving the field

On blur the text is tidied:

- `withTime`: a date with no time typed is completed with 00:00, or 23:59 for the end of a period, `onChange` is called with it, and the text shows the time (`26.11.2026` → `26.11.2026 00:00`). A period typed in reverse without times is put in order here.
- Otherwise the text is rewritten from `value`: incomplete, impossible or out-of-range text is replaced by the last good value (or emptied), and a reversed period is shown in order.
- Any error message is cleared.
- Your `onBlur` runs after that.

## Opening the calendar

| Action | Desktop (popup) | Phone, 767px and narrower with `mobile="auto"` (bottom sheet) |
|--------|-----------------|------------------------------------------------------------------|
| Click / tap in the text | Opens the popup; the caret stays in the field so typing goes on, and the calendar follows the typed date | Only focuses the field (numeric keyboard); does not open |
| ↓ in the field | Opens the popup and moves focus into the calendar grid | Does nothing |
| Calendar button (right edge) | Toggles the popup; opening moves focus into the calendar | Opens the bottom sheet, focus in the calendar |

- `mobile={true}` always uses the bottom sheet, `mobile={false}` always the popup. During server rendering `'auto'` counts as desktop.
- The calendar button is not in the tab order (`tabIndex={-1}`): keyboard users open the calendar with ↓.
- The calendar cannot open while `disabled` or `readOnly` (the button is disabled too).
- Clicking anywhere in the field box (padding included) puts the caret in the input.
- The popup opens under the field, flips above it when there is more room there, and shifts left to stay on screen. Without `portalRenderNode` it is rendered inside the component (absolutely positioned); with it, it is portaled into that node with `position: fixed`. The bottom sheet is always portaled to `document.body`.
- The popup shows `numberOfMonths` months; the bottom sheet always shows one, full width, with presets as chips.

## Closing the calendar

| Event | Closes? |
|-------|---------|
| A date picked (single) | Yes |
| First end of a period picked | No |
| Second end picked (both ends set) | Yes |
| Any pick with `withTime` | No: it stays open to set the time |
| A preset clicked | Yes, always (also with `withTime`) |
| Escape | Yes (the popup is a [hotkey layer](/lib/hotkeys#layers): page hotkeys are suspended while it is open) |
| Click outside the field and the popup | Yes |
| Calendar button while open | Yes |
| Bottom sheet: close button, tap on the overlay, swipe down, Escape | Yes |

When the calendar closes with focus inside it, focus returns to the input.

## Presets

Shortcut buttons beside the calendar. Same type and rules as [Calendar presets](/components/calendar#presets); a preset click also closes the calendar.

```tsx
import { DateInput, type CalendarPreset, type DateRangeValue } from '@vacano/ui'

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

<DateInput range label="Statement period" numberOfMonths={2} presets={PRESETS} value={period} onChange={setPeriod} />
```

A single-date field takes `CalendarPreset<Date>[]`; a `range` field takes `CalendarPreset<DateRangeValue>[]`. `onPreset(preset)` is called right before `onChange`.

## Labels

`labels` takes every text the field and its calendar write; anything left out keeps its English default. It accepts all [Calendar labels](/components/calendar#labels) plus:

| Key | Default | Where it is used |
|-----|---------|------------------|
| `openCalendar` | `'Open calendar'` | `aria-label` of the calendar button |
| `invalidDate` | `'Enter a valid date'` | Message under a field holding a date that does not exist |
| `outOfRange` | `'This date is not available'` | Message under a field holding a date outside `minDate`…`maxDate` |
| `sheetTitle` | `'Select date'` | Bottom sheet title and popup `aria-label` when there is no `label` |
| `close` | `'Close'` | `aria-label` of the bottom sheet's close button |

```tsx
<DateInput
  label="Дата сделки"
  locale="ru"
  labels={{
    openCalendar: 'Открыть календарь',
    invalidDate: 'Введите существующую дату',
    outOfRange: 'Эта дата недоступна',
    close: 'Закрыть',
    previousMonth: 'Предыдущий месяц',
    nextMonth: 'Следующий месяц',
  }}
  value={date}
  onChange={setDate}
/>
```

## Hotkey

`hotkey` focuses the input (it does not open the calendar; press ↓ then). Single-key hotkeys such as `['D']` do not fire while the user is typing in another field; combos with ⌘ / Ctrl / Alt do. See [Hotkeys](/lib/hotkeys).

```tsx
<DateInput label="Trade date" value={date} onChange={setDate} hotkey={['D']} />
```

The hint sits before the calendar button on hover and hides while the field has focus. The hotkey is inactive while `disabled`; `aria-keyshortcuts` is set on the input. `hotkeyOptions.description` defaults to `"Focus {label}"`.

## Sizes and states

```tsx
<DateInput label="Compact" size="compact" value={date} onChange={setDate} />
<DateInput label="Error" variant="error" message="Required" value={null} onChange={setDate} />
<DateInput label="Disabled" disabled value={date} onChange={setDate} />
<DateInput label="Read only" readOnly value={date} onChange={setDate} />
<DateInput label="Full width" fullWidth value={date} onChange={setDate} />
```

| State | Appearance |
|---|---|
| Default | White background, light 1px border, subtle shadow (same look as Input, Select, DatePicker) |
| Focus | Steel-blue border with a soft halo while the input has focus and while the popup is open |
| Error (`variant="error"`, or a bad typed date) | Red border, red label and message |
| Disabled | Muted field, `cursor: not-allowed`, calendar button disabled |
| Read only | Text cannot be changed, calendar cannot be opened |

`size`: `'default'` is 40px tall, `'compact'` 32px.

## Accessibility

- The input has `role="combobox"`, `aria-haspopup="dialog"`, `aria-expanded` (calendar open), `inputMode="numeric"` (numeric keyboard on phones) and `autoComplete="off"`.
- `aria-invalid="true"` while the field shows an error (from `variant="error"` or a bad typed date).
- `aria-describedby` points to the message element while a message is shown, joined with any `aria-describedby` you pass.
- The accessible name is `aria-label` if you pass one, else `label`.
- The calendar button has `aria-label={labels.openCalendar}` and `aria-expanded`.
- The popup has `role="dialog"` and `aria-label` = `label` (else `labels.sheetTitle`). The calendar inside follows the [Calendar keyboard model](/components/calendar#keyboard).

## Form integration

```tsx
import { useForm } from 'react-hook-form'
import { FormDateInput } from '@vacano/ui/form'
import type { DateRangeValue } from '@vacano/ui'

type Values = { tradeDate: Date | null; period: DateRangeValue }

const { control } = useForm<Values>({
  defaultValues: { tradeDate: null, period: [null, null] },
})

<FormDateInput control={control} name="tradeDate" label="Trade date" />
<FormDateInput control={control} name="period" label="Statement period" range />
```

`FormDateInput` takes every DateInput prop except `value` / `onChange`, binds the field's `ref`, `name` and `onBlur`, and shows the validation message in red. See [Form Wrappers](/components/form-wrappers).

## Props

The props are a union discriminated by `range`: without `range` (or `range={false}`) the single-date props apply, with `range` (`true`) the range props apply.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `range` | `false \| true` | `false` | A period in one field instead of one date. Decides the type of `value`, `onChange`, `presets` and `onPreset` |
| `value` | `Date \| null` (single) / `DateRangeValue` (range) | **required** | The date in the field; with `range`, `[start, end]` |
| `onChange` | `(value: Date \| null) => void` (single) / `(value: DateRangeValue) => void` (range) | **required** | Called once a date is typed in full or picked, with `null` once the field is emptied; range: once each end is a whole date or empty. See [When onChange fires](#when-onchange-fires) |
| `presets` | `CalendarPreset<Date>[]` (single) / `CalendarPreset<DateRangeValue>[]` (range) | - | Shortcut buttons in the calendar |
| `onPreset` | `(preset: CalendarPreset<Date>) => void` (single) / `(preset: CalendarPreset<DateRangeValue>) => void` (range) | - | Called with the clicked preset right before `onChange` |
| `mode` | `'date' \| 'month' \| 'year'` (`CalendarMode`) | `'date'` | What the value is precise to: typed as `dd.mm.yyyy`, `mm.yyyy` or `yyyy` |
| `withTime` | `boolean` | `false` | A time too: `dd.mm.yyyy HH:mm`. Only with `mode="date"` |
| `minDate` | `Date` | - | First date that can be typed or picked, included |
| `maxDate` | `Date` | - | Last date that can be typed or picked, included |
| `numberOfMonths` | `number` | `1` | Months side by side in the popup (the bottom sheet shows one) |
| `locale` | `string` | `'en'` | Month and weekday names of the calendar (does not change the typed format) |
| `weekStartsOn` | `0 \| 1` | `1` | First day of the calendar week: `0` Sunday, `1` Monday |
| `mobile` | `'auto' \| boolean` | `'auto'` | Where the calendar opens: `'auto'` = bottom sheet at 767px and narrower, popup above; `true` = always bottom sheet; `false` = always popup |
| `labels` | `DateInputLabels` | see [Labels](#labels) | Texts of the field and its calendar |
| `label` | `string` | - | Label above the field; also the input's accessible name and the bottom sheet title |
| `message` | `string` | - | Helper text under the field; replaced by `labels.invalidDate` / `labels.outOfRange` while the typed date is bad |
| `variant` | `'normal' \| 'error'` (`DateInputVariant`) | `'normal'` | Visual variant. A bad typed date shows `'error'` whatever this is |
| `size` | `'compact' \| 'default'` | `'default'` | Field size: 32px / 40px |
| `fullWidth` | `boolean` | `false` | Stretch to the container width |
| `placeholder` | `string` | `'dd.mm.yyyy'` (per `mode`, see [Format](#format)) | Placeholder text |
| `disabled` | `boolean` | `false` | Disable the field and the calendar button |
| `readOnly` | `boolean` | `false` | Text cannot be edited and the calendar cannot be opened |
| `portalRenderNode` | `HTMLElement \| null` | - | Portal the popup into this node (`position: fixed`), for containers with `overflow: hidden`. Not used by the bottom sheet |
| `hotkey` | `HotkeyKeys` (`KeyboardEventKey[]`) | - | Combination that focuses the field, e.g. `['D']`. `Mod` = ⌘ on macOS, Ctrl elsewhere |
| `hotkeyOptions` | `HotkeyComponentOptions` (`{ description?, group?, allowInInputs? }`) | - | Cheat-sheet description (defaults to `"Focus {label}"`) and group; `allowInInputs` lets single-key hotkeys fire while typing in another field |
| `id` | `string` | generated | `id` of the input |
| `onFocus` / `onBlur` / `onClick` / `onKeyDown` | native input handlers | - | Called as usual. `onBlur` runs after the text is tidied; if `onKeyDown` calls `preventDefault()`, ↓ does not open the calendar |
| `className` | `string` | - | CSS class for the root element |
| `classnames` | `DateInputClassNames` | - | Class names for inner elements |
| `ref` | `Ref<HTMLInputElement>` | - | Ref to the `<input>` element |
| `data-test-id` | `string` | - | Test identifier, set on the `<input>` |

All other native `<input>` attributes (`name`, `autoFocus`, `required`, `aria-label`, `onPaste`, …) are passed to the input. Not accepted: `type`, `size`, `value`, `defaultValue`, `onChange`, `prefix` (the component sets them or uses its own). The component always sets `role`, `inputMode`, `autoComplete`, `aria-haspopup`, `aria-expanded` and `aria-invalid` itself; your `aria-describedby` is kept and joined with the message's id.

### ClassNames

Every element also has a fixed class `vacano_date-input_{key}`; the root has `vacano_date-input_container`.

| Key | Element |
|-----|---------|
| `label` | Label above the field |
| `field` | The field box (border, background) holding the input and the button |
| `input` | The `<input>` |
| `button` | The calendar button |
| `message` | Message under the field |
| `calendar` | The popup, or the bottom sheet, holding the calendar |

Elements inside the calendar have the [Calendar classes](/components/calendar#classnames) `vacano_calendar_*`.

### DateInputLabels

```tsx
type DateInputLabels = CalendarLabels & {
  openCalendar?: string // default 'Open calendar'
  invalidDate?: string // default 'Enter a valid date'
  outOfRange?: string // default 'This date is not available'
  sheetTitle?: string // default 'Select date'
  close?: string // default 'Close'
}
```

## Related

- [Calendar](/components/calendar) - The calendar inside the field, also usable on its own
- [DatePicker](/components/date-picker) - Pick-only field with a custom display format
- [BottomSheet](/components/bottom-sheet) - The surface used on phones
- [Form Wrappers](/components/form-wrappers) - `FormDateInput` for react-hook-form
- [Input](/components/input) - Plain text field
- [Hotkeys](/lib/hotkeys) - Keyboard shortcuts, global on/off
