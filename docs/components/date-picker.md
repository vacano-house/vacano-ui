# DatePicker

Field-like button that opens a [Calendar](/components/calendar): one date or a period, precise to a day, a month or a year, optionally with a time and presets. The calendar opens in a popup under the field, or in a [BottomSheet](/components/bottom-sheet) on phones.

*Also known as: date selector, calendar dropdown, date range picker, month picker, year picker, datetime picker*

<a href="/storybook/?path=/story/components-datepicker--playground" target="_blank">View in Storybook</a>

## When to use

- Picking a date, month, year or period by clicking, shown in a format you choose (`displayFormat`).
- Use [DateInput](/components/date-input) when people should also be able to type the date.
- Use [Calendar](/components/calendar) for an always-visible calendar on the page.
- With react-hook-form, use [`FormDatePicker`](/components/form-wrappers) from `@vacano/ui/form`.

## Import

```tsx
import { DatePicker } from '@vacano/ui'
import type { DatePickerProps, DatePickerLabels, DatePickerClassNames, DateRangeValue } from '@vacano/ui'
```

Other exported types: `DatePickerBaseProps`, `DatePickerMode`, `DatePickerVariant`. The Go-style formatter is exported too: `formatDateGo(date, format, locale?)`.

## Usage

```tsx
import { useState } from 'react'
import { DatePicker } from '@vacano/ui'

export const DueDate = () => {
  const [date, setDate] = useState<Date | null>(null)

  return <DatePicker label="Due date" value={date} onChange={setDate} />
}
```

`onChange` receives the picked date at local midnight (with `withTime`, at the chosen time). It is never called with `null`: the picker has no clear action. Clear the value from your own control by setting `value={null}`.

## Range

`range` picks a period. `value` is `DateRangeValue` (`[Date | null, Date | null]`); with `range`, `value` and `onChange` are required.

```tsx
import { useState } from 'react'
import { DatePicker, type DateRangeValue } from '@vacano/ui'

export const StatementPeriod = () => {
  const [period, setPeriod] = useState<DateRangeValue>([null, null])

  return (
    <DatePicker
      range
      label="Statement period"
      numberOfMonths={2}
      value={period}
      onChange={setPeriod}
    />
  )
}
```

- `onChange` is called on every pick: `[start, null]` after the first click, `[start, end]` after the second. How clicks build a period (a click before the start swaps the ends, a click on a complete period starts a new one) is described in [Calendar: Range](/components/calendar#range).
- The field shows `start – end` (EN DASH with spaces). A missing end (or start) shows as `…`: `01.09.2025 – …`. With no dates the placeholder is shown.
- The calendar closes once both ends are picked (with `withTime` it stays open).

## Several months

`numberOfMonths` shows that many months side by side in the popup (default `1`). The bottom sheet always shows one month.

```tsx
<DatePicker range numberOfMonths={3} label="Trip" value={trip} onChange={setTrip} />
```

## Selection Modes

`mode` sets what the value is precise to and which grid the calendar opens on.

```tsx
// Day (default): the day at local midnight
<DatePicker mode="date" value={date} onChange={setDate} />

// Month: the 1st of the month at local midnight
<DatePicker mode="month" value={month} onChange={setMonth} />

// Year: 1 January at local midnight
<DatePicker mode="year" value={year} onChange={setYear} />

// Any mode works with range
<DatePicker mode="month" range value={months} onChange={setMonths} />
```

## Time: withTime

`withTime` adds `HH:mm` fields under the calendar (one for a date, From / To for a period). Only with `mode="date"`; ignored for `'month'` and `'year'`.

```tsx
<DatePicker label="Meeting" withTime value={meeting} onChange={setMeeting} />
<DatePicker label="Maintenance window" range withTime numberOfMonths={2} value={slot} onChange={setSlot} />
```

- The calendar stays open after a pick so the time can be set; close it with Escape or a click outside.
- The default display format gets ` 15:04`: `26.11.2026 14:30`.
- A picked day keeps the time already set for its role; with none yet, a start (or a single date) gets 00:00 and an end 23:59. Time field rules: [Calendar: Time](/components/calendar#time-withtime).

## Presets

Shortcut buttons beside the calendar ("Last 7 days"). The kit ships none. A single-date picker takes `CalendarPreset<Date>[]`, a `range` picker `CalendarPreset<DateRangeValue>[]`.

```tsx
import { DatePicker, type CalendarPreset, type DateRangeValue } from '@vacano/ui'

const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)

const PRESETS: CalendarPreset<DateRangeValue>[] = [
  { key: 'today', label: 'Today', getValue: (today) => [today, today] },
  { key: 'last-7', label: 'Last 7 days', getValue: (today) => [addDays(today, -6), today] },
  { key: 'last-30', label: 'Last 30 days', getValue: (today) => [addDays(today, -29), today] },
]

<DatePicker
  range
  label="Statement period"
  numberOfMonths={2}
  presets={PRESETS}
  onPreset={(preset) => track('period_preset', preset.key)}
  value={period}
  onChange={setPeriod}
/>
```

- `onPreset(preset)` is called right before `onChange`.
- A preset click always closes the calendar, also with `withTime`.
- Values are normalised to `mode`, clamped to `minDate`…`maxDate` and ordered; a preset wholly outside the bounds is disabled; the preset matching the value is pressed. See [Calendar: Presets](/components/calendar#presets).
- In the popup, presets are a column on the left; in the bottom sheet, a row of chips above the calendar.

## Display Format

`displayFormat` uses Go-style tokens (reference time: Mon Jan 2 15:04:05 2006). Names (`January`, `Monday`, …) come from `locale`.

| Token | Output | Token | Output |
|-------|--------|-------|--------|
| `2006` | 4-digit year | `15` | Hour 00–23 |
| `06` | 2-digit year | `03` | Hour 01–12, zero-padded |
| `January` | Full month name | `3` | Hour 1–12 |
| `Jan` | Short month name | `04` | Minute 00–59 |
| `01` | Month 01–12 | `05` | Second 00–59 |
| `1` | Month 1–12 | `PM` | `AM` / `PM` |
| `02` | Day 01–31 | `pm` | `am` / `pm` |
| `2` | Day 1–31 | `Monday` | Full weekday name |
| `_2` | Day, space-padded | `Mon` | Short weekday name |

Default format by `mode`: `'02.01.2006'` (`26.11.2026`), `'January 2006'` (`November 2026`), `'2006'` (`2026`). With `withTime` and `mode="date"`, `' 15:04'` is appended. Any other character is printed as is.

```tsx
<DatePicker displayFormat="2006-01-02" value={date} onChange={setDate} />          // 2026-11-26
<DatePicker displayFormat="Mon, 2 Jan 2006" value={date} onChange={setDate} />     // Thu, 26 Nov 2026
<DatePicker displayFormat="02.01.2006 03:04 PM" withTime value={date} onChange={setDate} />  // 26.11.2026 02:30 PM
```

The default `placeholder` is the format with the tokens `2006`, `06`, `January`, `Jan`, `01`, `02`, `15`, `04` replaced by `__` (`'02.01.2006'` gives `__.__.__`); with `range` it is two of them joined by ` – `. Pass `placeholder` to replace it.

## Locale and week start

`locale` (BCP 47, default `'en'`) sets month and weekday names in the calendar and in `displayFormat`. `weekStartsOn` sets the first column of the calendar: `1` Monday (default) or `0` Sunday. They are independent: `locale="en-US"` still starts on Monday unless you pass `weekStartsOn={0}`.

```tsx
<DatePicker locale="de" displayFormat="2. January 2006" value={date} onChange={setDate} />  // 26. November 2026
<DatePicker locale="en-US" weekStartsOn={0} displayFormat="01/02/2006" value={date} onChange={setDate} />  // 11/26/2026
```

## Min/Max Date

```tsx
<DatePicker
  value={date}
  onChange={setDate}
  minDate={new Date(2026, 0, 1)}
  maxDate={new Date(2026, 11, 31)}
/>
```

Both bounds are included and compared at the precision of `mode`. Dates outside stay visible in the calendar, disabled; the arrows stop at the bounds. See [Calendar: Bounds](/components/calendar#bounds-mindate-and-maxdate).

## Phones: bottom sheet

`mobile` decides where the calendar opens:

| `mobile` | Calendar opens in |
|----------|-------------------|
| `'auto'` (default) | A bottom sheet when the screen is 767px wide or narrower (`(max-width: 767px)`), the popup otherwise. During server rendering it counts as wide |
| `true` | Always a bottom sheet |
| `false` | Always the popup |

In the bottom sheet the calendar is full width with one month and presets as chips. The sheet's title is `label`, else `labels.sheetTitle` (`'Select date'`); its close button is named `labels.close` (`'Close'`). It closes on its close button, a tap on the overlay, a swipe down or Escape. The sheet is always portaled to `document.body`.

## Opening and closing

The trigger is a `<button>` with `aria-haspopup="dialog"` and `aria-expanded`.

| Action | Result |
|--------|--------|
| Click on the trigger | Opens the calendar; focus stays on the trigger |
| Enter / Space on the trigger | Opens the calendar and moves focus into its grid |
| ↓ on the trigger | Opens the calendar and moves focus into its grid |
| `hotkey` | Focuses the trigger and opens the calendar with focus in its grid |
| Click on the trigger while open | Closes |

Inside the calendar the [Calendar keyboard model](/components/calendar#keyboard) applies.

| Event | Closes? |
|-------|---------|
| A date picked (single) | Yes |
| First end of a period picked | No |
| Second end picked (both ends set) | Yes |
| Any pick or time change with `withTime` | No: it stays open to set the time |
| A preset clicked | Yes, always |
| Escape | Yes |
| Click outside the picker and the popup | Yes |
| Bottom sheet: close button, overlay tap, swipe down | Yes |

When the calendar closes with focus inside it, focus returns to the trigger. The popup is mounted only while open: query its content after opening.

## Controlled Open State

Pass `open` to control visibility. The picker then only calls `onOpen` and `onClose`; every closing event above (including picks) calls `onClose`.

```tsx
const [open, setOpen] = useState(false)

<DatePicker
  value={date}
  onChange={setDate}
  open={open}
  onOpen={() => setOpen(true)}
  onClose={() => setOpen(false)}
/>
```

Without `open`, the picker keeps its own state and still calls `onOpen` / `onClose`.

## Portal Rendering

By default the popup is rendered inside the picker, absolutely positioned under the field (above it when there is more room there; shifted left to stay on screen). Inside a container with `overflow: hidden`, portal it out:

```tsx
<DatePicker value={date} onChange={setDate} portalRenderNode={document.body} />
```

With `portalRenderNode` the popup uses `position: fixed` and follows the field on scroll and resize. `portalRenderNode` does not affect the bottom sheet.

## Labels

`labels` takes all [Calendar labels](/components/calendar#labels) (arrow names, time captions, …) plus:

| Key | Default | Where it is used |
|-----|---------|------------------|
| `sheetTitle` | `'Select date'` | Bottom sheet title and popup `aria-label` when there is no `label` |
| `close` | `'Close'` | `aria-label` of the bottom sheet's close button |

```tsx
<DatePicker
  locale="de"
  labels={{ sheetTitle: 'Datum wählen', close: 'Schließen', previousMonth: 'Vorheriger Monat', nextMonth: 'Nächster Monat' }}
  value={date}
  onChange={setDate}
/>
```

## With Message

```tsx
<DatePicker label="Start date" variant="error" message="Start date is required" value={date} onChange={setDate} />
<DatePicker label="End date" message="Optional" value={date} onChange={setDate} />
```

## Variants & Sizes

```tsx
<DatePicker variant="normal" value={date} onChange={setDate} />
<DatePicker variant="error" value={date} onChange={setDate} />

<DatePicker size="default" value={date} onChange={setDate} />  // 40px
<DatePicker size="compact" value={date} onChange={setDate} />  // 32px

<DatePicker fullWidth value={date} onChange={setDate} />
<DatePicker disabled value={date} onChange={setDate} />
```

## Hotkey

`hotkey` focuses the trigger and opens the calendar. Single-key hotkeys such as `['D']` do not fire while the user is typing in another field; combos with ⌘ / Ctrl / Alt do. See [Hotkeys](/lib/hotkeys).

```tsx
<DatePicker label="Due date" value={date} onChange={setDate} hotkey={['D']} />
```

The hint sits before the chevron on hover. The open calendar is a [hotkey layer](/lib/hotkeys#layers): Escape closes it without triggering page shortcuts. The hotkey is inactive while `disabled`; `aria-keyshortcuts` is set on the trigger. `hotkeyOptions.description` defaults to `"Open {label}"`.

## States

All text-entry fields in the kit (Input, Textarea, Select, DatePicker, DateInput, Autocomplete, Tags, MultiSelect, OtpCode) share one visual language, so they line up when placed side by side.

| State | Appearance |
|---|---|
| Default | White background, light 1px border, subtle shadow |
| Hover | Border darkens |
| Focus | Steel-blue border with a soft 3px halo on keyboard focus and while the calendar is open |
| Error (`variant="error"`) | Red border, red label and message; the entered text keeps the default color |
| Disabled | Muted background and border, dimmed text, `cursor: not-allowed` |

## Props

`DatePickerProps` is a union discriminated by `range`: `DatePickerBaseProps & (single props | range props)`. Without `range` (or `range={false}`) the single-date props apply; with `range` (`true`) the range props apply and `value` / `onChange` become required.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `range` | `false \| true` | `false` | Pick a period `[start, end]` instead of one date. Decides the type of `value`, `onChange`, `presets` and `onPreset` |
| `value` | `Date \| null` (single, optional) / `DateRangeValue` (range, **required**) | - | Selected date; with `range`, `[start, end]` |
| `onChange` | `(date: Date \| null) => void` (single, optional) / `(value: DateRangeValue) => void` (range, **required**) | - | Called with the picked date (never `null` in practice). Range: on every pick, `[start, null]` then `[start, end]` |
| `presets` | `CalendarPreset<Date>[]` (single) / `CalendarPreset<DateRangeValue>[]` (range) | - | Shortcut buttons beside the calendar |
| `onPreset` | `(preset: CalendarPreset<Date>) => void` (single) / `(preset: CalendarPreset<DateRangeValue>) => void` (range) | - | Called with the clicked preset right before `onChange` |
| `mode` | `'date' \| 'month' \| 'year'` (`DatePickerMode`) | `'date'` | What the value is precise to |
| `displayFormat` | `string` | `'02.01.2006'` / `'January 2006'` / `'2006'` by `mode`; `+ ' 15:04'` with `withTime` | Go-style display format, see [Display Format](#display-format) |
| `placeholder` | `string` | `displayFormat` with tokens replaced by `__` | Text shown when no date is selected |
| `locale` | `string` | `'en'` | Locale for month/weekday names in the calendar and the display format (e.g. `"en-US"`, `"ru"`, `"de"`) |
| `weekStartsOn` | `0 \| 1` | `1` | First day of week: `0` Sunday, `1` Monday |
| `minDate` | `Date` | - | First selectable date, included |
| `maxDate` | `Date` | - | Last selectable date, included |
| `numberOfMonths` | `number` | `1` | Months side by side in the popup (the bottom sheet always shows one) |
| `withTime` | `boolean` | `false` | Pick a time too (`mode="date"` only); the calendar stays open after a pick to set it |
| `mobile` | `'auto' \| boolean` | `'auto'` | Where the calendar opens: `'auto'` = bottom sheet at 767px and narrower; `true` = always bottom sheet; `false` = always popup |
| `labels` | `DatePickerLabels` | see [Labels](#labels) | Texts of the picker and its calendar |
| `label` | `string` | - | Label text above the trigger; also the trigger's accessible name (`"{label}, {shown value}"`), the bottom sheet title and the popup's `aria-label` |
| `message` | `string` | - | Message text below the picker (error, hint) |
| `size` | `'compact' \| 'default'` | `'default'` | Trigger size: 32px / 40px |
| `variant` | `'normal' \| 'error'` (`DatePickerVariant`) | `'normal'` | Visual variant |
| `hotkey` | `HotkeyKeys` (`KeyboardEventKey[]`) | - | Combination that opens the calendar, e.g. `['D']`. `Mod` = ⌘ on macOS, Ctrl elsewhere |
| `hotkeyOptions` | `HotkeyComponentOptions` (`{ description?, group?, allowInInputs? }`) | - | Cheat-sheet description (defaults to `"Open {label}"`) and group; `allowInInputs` lets single-key hotkeys fire while typing in another field |
| `disabled` | `boolean` | `false` | Disable the picker (and its hotkey) |
| `fullWidth` | `boolean` | `false` | Stretch to the container width (otherwise at least 180px, fitting the content) |
| `portalRenderNode` | `HTMLElement \| null` | - | Portal the popup into this node (`position: fixed`), for containers with `overflow: hidden`. Not used by the bottom sheet |
| `open` | `boolean` | - | Controlled open state |
| `onOpen` | `() => void` | - | Called when the calendar asks to open (click, Enter / Space, ↓, hotkey) |
| `onClose` | `() => void` | - | Called when the calendar asks to close (pick, preset, Escape, outside click, sheet close) |
| `className` | `string` | - | CSS class for the root element |
| `classnames` | `DatePickerClassNames` | - | Custom class names for inner elements |
| `ref` | `Ref<HTMLDivElement>` | - | Ref to the root container element |
| `data-test-id` | `string` | - | Test identifier on the root element |

### ClassNames

The root has the fixed class `vacano_date-picker_container`, the trigger `vacano_date-picker_trigger`, the popup / sheet `vacano_date-picker_calendar`. Elements inside the calendar have the [Calendar classes](/components/calendar#classnames) (`vacano_calendar_header`, `vacano_calendar_grid`, …).

| Key | Element |
|-----|---------|
| `trigger` | The field-like trigger button |
| `calendar` | The popup (`role="dialog"`) or the bottom sheet holding the calendar |
| `header` | Each month / year header inside the calendar (passed to Calendar's `header`) |
| `grid` | Each grid of the calendar (passed to Calendar's `grid`) |
| `cell` | Each calendar cell (passed to Calendar's `cell`) |

### DatePickerLabels

```tsx
type DatePickerLabels = CalendarLabels & {
  /** Title of the bottom sheet when there is no `label`. Default 'Select date' */
  sheetTitle?: string
  /** The bottom sheet's close button. Default 'Close' */
  close?: string
}
```

## Related

- [Calendar](/components/calendar) - The calendar inside the picker, also usable on its own
- [DateInput](/components/date-input) - Date field you can type into
- [BottomSheet](/components/bottom-sheet) - The surface used on phones
- [Form Wrappers](/components/form-wrappers) - `FormDatePicker` for react-hook-form
- [DateRange](/components/date-range) - Displays a period as text
- [Hotkeys](/lib/hotkeys) - Keyboard shortcuts, global on/off
- [Input](/components/input) - Basic text input
