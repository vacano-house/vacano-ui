# Calendar

Inline calendar grid that picks one date or a period, precise to a day, a month or a year, with optional presets and time fields. It is the calendar inside [DatePicker](/components/date-picker) and [DateInput](/components/date-input).

*Also known as: date grid, inline calendar, month view, range calendar, date range picker grid, month picker, year picker*

<a href="/storybook/?path=/story/components-calendar--playground" target="_blank">View in Storybook</a>

## When to use

- A calendar that is always visible on the page (a booking page, a filter panel, a dashboard sidebar), or inside your own overlay (Modal, Drawer, BottomSheet, Dropdown, a card).
- For a form field that opens a calendar on click, use [DatePicker](/components/date-picker) (click to pick) or [DateInput](/components/date-input) (type or pick). Both render this component and pass most of its props through.
- The calendar draws no background, border or padding of its own: put it on a surface (a card, a popup, a sheet). Only the months / years grid opened from the title paints a white background over the day grid.

## Import

```tsx
import { Calendar, type DateRangeValue, type CalendarPreset } from '@vacano/ui'
```

Other exported types: `CalendarProps`, `CalendarMode`, `CalendarLabels`, `CalendarClassNames`, `CalendarBaseProps`, `CalendarSingleProps`, `CalendarRangeProps`, `CalendarSelectionProps`, `CalendarView`, `CalendarRangePosition`. The default texts are exported as `DEFAULT_CALENDAR_LABELS`.

`@vacano/ui/icons` also has an icon named `Calendar`. When you need both in one file, alias one of them: `import { Calendar as CalendarIcon } from '@vacano/ui/icons'`.

## Usage

One date. `value` and `onChange` are required; the calendar has no internal value.

```tsx
import { useState } from 'react'
import { Calendar } from '@vacano/ui'

export const DueDate = () => {
  const [date, setDate] = useState<Date | null>(null)

  return (
    <div style={{ padding: 16, border: '1px solid #e5e7eb', borderRadius: 16 }}>
      <Calendar value={date} onChange={setDate} />
    </div>
  )
}
```

`onChange` receives the picked day at local midnight (with `withTime`, at the chosen time). It is never called with `null`: the calendar cannot clear a value. Clear it from your own control by setting `value={null}`.

## Range

`range` picks a period. The value is `DateRangeValue`, a tuple `[start, end]`; both ends are included and either may be `null`.

```tsx
import { useState } from 'react'
import { Calendar, type DateRangeValue } from '@vacano/ui'

export const StatementPeriod = () => {
  const [period, setPeriod] = useState<DateRangeValue>([null, null])

  return <Calendar range numberOfMonths={2} value={period} onChange={setPeriod} />
}
```

How a period is picked:

| Step | Result | `onChange` receives |
|------|--------|---------------------|
| First click (no start yet) | Starts the period | `[start, null]` |
| Pointer moves over days, or keyboard focus moves | A lighter preview band follows from the start to the day under the pointer / focus | not called |
| Second click on or after the start | Ends the period (the same day twice gives a one-day period) | `[start, end]` |
| Second click before the start | The clicked day becomes the start, the old start becomes the end | `[clicked, oldStart]` |
| Click while the period is complete | Starts a new period | `[clicked, null]` |
| Click while only the end is set (`[null, end]`) | Starts a new period; the end is dropped | `[clicked, null]` |

Picks keep the days in order: the start is never after the end. With `withTime` this includes the times: changing From or To so that the start would come after the end swaps the two ends.

## Several months

`numberOfMonths` shows that many months of the day grid side by side (default `1`; values below `1` count as `1`). In a container too narrow for all of them they wrap onto the next row.

- The previous-month arrow sits on the first month, the next-month arrow on the last one.
- The arrows move the view by one month.
- Moving the keyboard focus past the last shown month (or before the first) moves the view so the focused month is shown.

```tsx
<Calendar range numberOfMonths={3} value={period} onChange={setPeriod} />
```

## Mode: date, month or year

`mode` sets what the value is precise to, and which grid picks it.

| `mode` | Grid that picks | Value passed to `onChange` |
|--------|-----------------|----------------------------|
| `'date'` (default) | Days, one month per panel | The day at local midnight |
| `'month'` | Months of a year (rows of three) | The 1st of the month at local midnight |
| `'year'` | Years, 12 cells per page (rows of three) | 1 January of the year at local midnight |

```tsx
const [month, setMonth] = useState<Date | null>(null)
const [years, setYears] = useState<DateRangeValue>([null, null])

<Calendar mode="month" value={month} onChange={setMonth} />
<Calendar mode="year" range value={years} onChange={setYears} />
```

`range` works in every mode. `withTime` works only with `mode="date"` and is ignored otherwise.

## Views and navigation

The title of a grid opens a coarser grid on top of it, for navigation only:

- Day grid: the title (`November 2026`) opens the months of that year. The months title (`2026`) opens the years.
- Years grid: a page of 12 cells that starts at a decade, e.g. `2020` to `2031`. The title shows the decade (`2020 – 2029`); the last two cells belong to the next decade and are muted (`data-outside`). The arrows move 10 years. The years title cannot be clicked.
- Picking in a navigation grid picks nothing and goes back down: a year opens its months, a month shows its days. `onChange` is not called.
- With `mode="month"` the months grid is the base grid and its title opens the years. With `mode="year"` there is only the years grid.
- While a months / years grid is open, the time fields (`withTime`) are hidden.

## Keyboard

Only one cell is in the tab order (roving `tabIndex`): one for all shown months of the day grid, one for an open months / years grid. While a months / years grid is open over the days, the day grid is `inert` (out of the tab order and the accessibility tree). It is the focused cell, else the selected one, else the first enabled one. Arrow keys move the focus; moving does not pick.

Day grid:

| Key | Moves focus to |
|-----|----------------|
| ← / → | Previous / next day |
| ↑ / ↓ | Same weekday of the previous / next week |
| Home / End | First / last day of the week (follows `weekStartsOn`) |
| PageUp / PageDown | Same day of the previous / next month |
| Shift + PageUp / Shift + PageDown | Same day of the previous / next year |
| Enter / Space | Picks the focused day |

Months and years grids (rows of three):

| Key | Months grid | Years grid |
|-----|-------------|------------|
| ← / → | Previous / next month | Previous / next year |
| ↑ / ↓ | 3 months back / forward | 3 years back / forward |
| Home / End | First / last cell of the row | First / last cell of the row |
| PageUp / PageDown | Same month of the previous / next year | 10 years back / forward |
| Enter / Space | Picks (or navigates down) | Picks (or navigates down) |

In range mode, while only the start is picked, moving the focus moves the preview band too. PageUp / PageDown keep the day of the month where the target month has it, else take its last day (31 January + PageDown → 28 or 29 February).

## Bounds: minDate and maxDate

```tsx
const today = new Date()
const in45Days = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 45)

<Calendar range numberOfMonths={2} minDate={today} maxDate={in45Days} value={period} onChange={setPeriod} />
```

- Both bounds are included and compared at the precision of `mode` (whole days for `'date'`, the time of the bound is ignored; whole months for `'month'`; whole years for `'year'`).
- Cells outside the bounds stay visible and focusable, are muted and marked `aria-disabled="true"`. Clicking them or pressing Enter on them does nothing. In a navigation grid (months / years opened from the title) they still navigate.
- The previous arrow is disabled when the first shown page reaches the month (year, decade) of `minDate`; the next arrow when the last shown page reaches `maxDate`.
- Without a value the calendar opens on today's month, or on the month of `minDate` (else `maxDate`) when today is outside the bounds. With a value it opens on the month of the value's start (its end when there is no start).

## Presets

Presets are shortcut buttons ("Today", "Last 7 days") that pick their value in one click. The kit ships none: define your own and pass translated labels.

```tsx
import { useState } from 'react'
import { Calendar, type CalendarPreset, type DateRangeValue } from '@vacano/ui'

const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)

const PRESETS: CalendarPreset<DateRangeValue>[] = [
  { key: 'today', label: 'Today', getValue: (today) => [today, today] },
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

export const ReportPeriod = ({ onPresetUsed }: { onPresetUsed: (key: string) => void }) => {
  const [period, setPeriod] = useState<DateRangeValue>([null, null])

  return (
    <Calendar
      range
      numberOfMonths={2}
      presets={PRESETS}
      onPreset={(preset) => onPresetUsed(preset.key)} // e.g. analytics; onChange follows
      value={period}
      onChange={setPeriod}
    />
  )
}
```

A single-date calendar takes `CalendarPreset<Date>[]` (`getValue` returns a `Date`); a `range` calendar takes `CalendarPreset<DateRangeValue>[]`.

Rules:

- `getValue(today)` gets today at local midnight. It runs on every render and its result is used on click, so "Last 7 days" stays current.
- The result is normalised before use: brought to the precision of `mode` (kept as is with `withTime`), clamped to `minDate`…`maxDate`, and a period is put in order.
- A preset is disabled (`disabled` attribute) when its value lies wholly outside the bounds. A range preset that returns `[null, null]` is always disabled.
- A preset whose value equals the current value (at `mode` precision; with `withTime` the time is ignored) is shown pressed: `aria-pressed="true"`.
- A click calls `onPreset(preset)` first, then `onChange(value)`, in the same event (React batches state updates made in both), and moves the view to the month of the value.
- Layout: a column of buttons on the left of the grids. With `fullWidth` the presets become a row of chips above the grids that scrolls sideways.
- The buttons sit in a `role="group"` named by `labels.presets`. Each button has `data-preset="{key}"`.

## Time: withTime

`withTime` adds 24-hour `HH:mm` fields under the grids. Only with `mode="date"`.

```tsx
const [meeting, setMeeting] = useState<Date | null>(null)
const [maintenance, setMaintenance] = useState<DateRangeValue>([null, null])

<Calendar withTime value={meeting} onChange={setMeeting} />
<Calendar withTime range numberOfMonths={2} value={maintenance} onChange={setMaintenance} />
```

- One field captioned `labels.time` ("Time") for a single date; two fields `labels.timeStart` ("From") and `labels.timeEnd` ("To") for a range.
- A field is disabled until its date exists (the end field until the end is picked).
- Picking a day keeps the time its role already has: a single date keeps the current value's time, a new start keeps the previous start's time. With no time yet, a start (or a single date) gets 00:00. An end is set to 23:59 when it is picked.
- Typing: digits only, other characters are dropped; the colon is inserted after two digits (`1430` → `14:30`); a colon after one digit pads the hour (`9:30` → `09:30`); at most four digits.
- Each complete, valid time calls `onChange` right away with the same day at the new time.
- A complete time that does not exist (`25:00`, `12:60`) turns the field red and changes nothing. Leaving the field puts the current time back.

## Locale and first day of the week

`locale` (BCP 47 tag, default `'en'`) sets the month and weekday names, via `Intl.DateTimeFormat`. Month names are stand-alone and capitalised (`Ноябрь`, not `ноября`). `weekStartsOn` sets the first column: `1` Monday (default) or `0` Sunday. The two props are independent: `locale="en-US"` still starts the week on Monday unless you pass `weekStartsOn={0}`.

```tsx
<Calendar locale="de" value={date} onChange={setDate} />
<Calendar locale="en-US" weekStartsOn={0} value={date} onChange={setDate} />
```

## Labels

`labels` overrides the texts the calendar writes itself; any key left out keeps its English default. Month and weekday names come from `locale`, not from `labels`.

| Key | Default | Where it is used |
|-----|---------|------------------|
| `previousMonth` | `'Previous month'` | `aria-label` of the previous arrow in the day grid |
| `nextMonth` | `'Next month'` | `aria-label` of the next arrow in the day grid |
| `previousYear` | `'Previous year'` | `aria-label` of the previous arrow in the months grid |
| `nextYear` | `'Next year'` | `aria-label` of the next arrow in the months grid |
| `previousYears` | `'Previous years'` | `aria-label` of the previous arrow in the years grid |
| `nextYears` | `'Next years'` | `aria-label` of the next arrow in the years grid |
| `chooseMonth` | `'choose a month'` | Appended to a month title's `aria-label`: `November 2026, choose a month` |
| `chooseYear` | `'choose a year'` | Appended to the months title's `aria-label`: `2026, choose a year` |
| `presets` | `'Presets'` | `aria-label` of the presets group |
| `time` | `'Time'` | Caption of the single time field (`withTime`) |
| `timeStart` | `'From'` | Caption of the start time field (`withTime` + `range`) |
| `timeEnd` | `'To'` | Caption of the end time field (`withTime` + `range`) |

```tsx
<Calendar
  locale="ru"
  labels={{ previousMonth: 'Предыдущий месяц', nextMonth: 'Следующий месяц', time: 'Время' }}
  value={date}
  onChange={setDate}
/>
```

## Full width

`fullWidth` stretches the calendar to its container: day cells grow (square) up to 52px, and presets turn into a chips row above the grids. Use it in bottom sheets and on phones. DatePicker and DateInput set it inside their bottom sheet.

Without `fullWidth` a day cell is 36px, or 44px on touch screens (`pointer: coarse`).

```tsx
<BottomSheet open={open} onClose={() => setOpen(false)} title="Period">
  <Calendar fullWidth range presets={PRESETS} value={period} onChange={setPeriod} />
</BottomSheet>
```

## Focus on mount

`autoFocus` moves the focus into the grid when the calendar mounts: to the value's start, else its end, else today. DatePicker and DateInput set it when the calendar was opened from the keyboard.

## Accessibility

- Each grid is a `<table role="grid">` labelled by its title; each cell is a `role="gridcell"` (`aria-selected` on picked ends) holding a `<button>`.
- Each cell button has a full `aria-label` in `locale` (with `'en'`: `Thursday, November 26, 2026`; `November 2026` in the months grid; `2026` in the years grid), `aria-current="date"` on today (this month / this year in the coarser grids) and `aria-disabled="true"` outside the bounds.
- Weekday headers are `<th scope="col">` with an `<abbr>` holding the full weekday name.
- Arrow buttons are disabled at the bounds. All texts are configurable with `labels`.

## Data attributes

For styling and tests. Values are empty strings unless a value is listed.

| Attribute | Element | Meaning |
|-----------|---------|---------|
| `data-mode` | Root | `'date'`, `'month'` or `'year'` |
| `data-view` | Day grids wrapper, months / years grid | `'days'`, `'months'` or `'years'` |
| `data-date` | Cell button | `yyyy-mm-dd` of the cell's day; month cells use the 1st (`2026-11-01`), year cells 1 January (`2026-01-01`) |
| `data-selected` | Cell button | The cell is the value (or an end of the period) |
| `data-today` | Cell button | Today (this month / this year in the coarser grids) |
| `data-range` | Cell (`td`) | Place in the period: `start`, `middle`, `end`, or `single` (start and end on the same cell, or only the start picked) |
| `data-preview` | Cell (`td`) | Part of the preview band while the end is being chosen |
| `data-preview-end` | Cell button | The day under the pointer / focus that would end the period; in a navigation grid, the month / year that holds the value |
| `data-outside` | Cell button | Years grid: the two cells past the decade |
| `aria-disabled="true"` | Cell button | Outside `minDate`…`maxDate` |
| `data-preset` | Preset button | The preset's `key` |
| `aria-pressed` | Preset button | `true` when the preset's value is the current value |

```tsx
// Testing Library
await user.click(screen.getByRole('button', { name: 'Thursday, November 26, 2026' })) // locale 'en'
container.querySelector('[data-date="2026-11-26"]')
```

## Props

The props are a union discriminated by `range`: without `range` (or `range={false}`) the single-date props apply, with `range` (`true`) the range props apply.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `range` | `false \| true` | `false` | Pick a period instead of one date. Decides the type of `value`, `onChange`, `presets` and `onPreset` |
| `value` | `Date \| null` (single) / `DateRangeValue` (range) | **required** | The picked date, `null` when none; with `range`, `[start, end]` |
| `onChange` | `(value: Date) => void` (single) / `(value: DateRangeValue) => void` (range) | **required** | Called on every pick, preset click and time change. Range: `[start, null]` after the first pick, `[start, end]` after the second |
| `presets` | `CalendarPreset<Date>[]` (single) / `CalendarPreset<DateRangeValue>[]` (range) | - | Shortcut buttons, see [Presets](#presets) |
| `onPreset` | `(preset: CalendarPreset<Date>) => void` (single) / `(preset: CalendarPreset<DateRangeValue>) => void` (range) | - | Called with the clicked preset right before `onChange` |
| `mode` | `'date' \| 'month' \| 'year'` (`CalendarMode`) | `'date'` | What the value is precise to |
| `numberOfMonths` | `number` | `1` | Months of the day grid side by side; they wrap in a narrow container. Only used with `mode="date"` |
| `minDate` | `Date` | - | First pickable date, included. Earlier cells stay visible, disabled |
| `maxDate` | `Date` | - | Last pickable date, included |
| `locale` | `string` | `'en'` | BCP 47 tag for month and weekday names |
| `weekStartsOn` | `0 \| 1` | `1` | First day of the week: `0` Sunday, `1` Monday |
| `withTime` | `boolean` | `false` | `HH:mm` fields under the grids. Only with `mode="date"` |
| `fullWidth` | `boolean` | `false` | Stretch to the container; cells grow up to 52px; presets become chips |
| `autoFocus` | `boolean` | `false` | Move focus into the grid on mount |
| `labels` | `CalendarLabels` | see [Labels](#labels) | Texts of arrows, titles, presets group and time fields |
| `className` | `string` | - | CSS class for the root element |
| `classnames` | `CalendarClassNames` | - | Class names for inner elements |
| `ref` | `Ref<HTMLDivElement>` | - | Ref to the root element |
| `data-test-id` | `string` | - | Test identifier on the root element |

All other `HTMLDivElement` attributes (`id`, `style`, `aria-*`, event handlers) are passed to the root element, except `className`, `onChange` and `defaultValue`.

### ClassNames

Every element also has a fixed class `vacano_calendar_{key}`; the root has `vacano_calendar_container`, the arrows `vacano_calendar_previous` / `vacano_calendar_next`.

| Key | Element |
|-----|---------|
| `presets` | Presets group (column or chips row) |
| `preset` | Each preset button |
| `body` | Wrapper of the grids and the time fields |
| `month` | Each month panel of the day grid (header + grid) |
| `header` | Each header row: arrows and title |
| `title` | Each title button (month, year or decade) |
| `grid` | Each grid (`table`) |
| `cell` | Each cell (`td`) |
| `day` | Each cell button (days, months and years) |
| `time` | Row of the time fields |

## Types

```tsx
/** What a value is precise to */
type CalendarMode = 'date' | 'month' | 'year'

/** A period: first and last date, both included. Either end may be `null` while picking */
type DateRangeValue = [Date | null, Date | null]

type CalendarPreset<TValue extends Date | DateRangeValue> = {
  /** Stable id: the button's `data-preset` and how `onPreset` tells presets apart */
  key: string
  /** Button text. The kit translates nothing: pass a translated string */
  label: string
  /** The value, computed from today (local midnight) on every render */
  getValue: (today: Date) => TValue
}

type CalendarLabels = {
  previousMonth?: string
  nextMonth?: string
  previousYear?: string
  nextYear?: string
  previousYears?: string
  nextYears?: string
  chooseMonth?: string
  chooseYear?: string
  presets?: string
  time?: string
  timeStart?: string
  timeEnd?: string
}

/** The grid on screen */
type CalendarView = 'days' | 'months' | 'years'

/** Where a cell sits in the highlighted period (`data-range`) */
type CalendarRangePosition = 'start' | 'middle' | 'end' | 'single'
```

## Related

- [DatePicker](/components/date-picker) - Field-like button that opens this calendar in a popup or bottom sheet
- [DateInput](/components/date-input) - Typed date field with this calendar under it
- [BottomSheet](/components/bottom-sheet) - Mobile surface for the calendar (use `fullWidth`)
- [Card](/components/card) - A surface to put an inline calendar on
- [DateRange](/components/date-range) - Displays a period as text
