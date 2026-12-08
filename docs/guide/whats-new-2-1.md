# What's new in 2.1

Version 2.1 adds a standalone `Calendar`, a typed `DateInput`, a `BottomSheet` for phones, and rebuilds `DatePicker` on the new calendar: periods, several months side by side, presets and time. Existing single-date `DatePicker` code keeps working.

*Also known as: changelog 2.1, release notes, date range picker, calendar update*

## Install

```bash
pnpm add @vacano/ui@^2.1.0
```

No new peer dependencies. Coming from 1.x, follow [Migrating to 2.0](/guide/migration-v2) first.

## DatePicker

`DatePicker` is rebuilt on the new [Calendar](/components/calendar) component. Single-date code (`value`, `onChange`, `mode`, `displayFormat`, `placeholder`, `minDate`, `maxDate`, `locale`, `weekStartsOn`, `open`, `onOpen`, `onClose`, `portalRenderNode`, `hotkey`, `classnames`) keeps working.

### New DatePicker props

| Prop | Type | Default | What it does |
|------|------|---------|--------------|
| `range` | `boolean` | `false` | Pick a period; `value` becomes `[Date \| null, Date \| null]` (`DateRangeValue`) and `value` / `onChange` become required |
| `numberOfMonths` | `number` | `1` | Months side by side in the popup |
| `presets` / `onPreset` | `CalendarPreset<Date>[]` or `CalendarPreset<DateRangeValue>[]` / `(preset) => void` | - | Shortcut buttons ("Last 7 days") beside the calendar |
| `withTime` | `boolean` | `false` | `HH:mm` fields under the calendar (`mode="date"` only); the default display format gets ` 15:04` |
| `mobile` | `'auto' \| boolean` | `'auto'` | Bottom sheet instead of the popup at 767px and narrower |
| `labels` | `DatePickerLabels` | English | Texts of the calendar, the bottom sheet title and close button |

New exported types: `DatePickerLabels`, `DatePickerBaseProps`, and from Calendar `DateRangeValue`, `CalendarPreset`, `CalendarLabels`, `CalendarMode`.

### Upgrade notes

| 2.0 | 2.1 | What to do |
|-----|-----|------------|
| `DatePickerProps` was one object type | A union discriminated by `range`: `DatePickerBaseProps & (single props \| range props)` | A plain `Omit<DatePickerProps, 'value' \| 'onChange'>` collapses the union and breaks `range` typing. Use a distributive Omit: `type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never` |
| `DatePickerPosition` (`'top' \| 'bottom'`) | Still exported, `@deprecated`: nothing uses it any more | Remove the import when convenient; it will go in the next major |
| `CalendarView` exported from `DatePicker/types` | Exported by `Calendar` instead, same values `'days' \| 'months' \| 'years'` | None: `import type { CalendarView } from '@vacano/ui'` still works |
| Calendar always mounted, hidden with CSS while closed | Mounted only while open | Tests and code that look for calendar elements must open the picker first |
| Fixed classes `vacano_date-picker_header`, `vacano_date-picker_grid`, `vacano_date-picker_cell` | `vacano_calendar_header`, `vacano_calendar_grid`, `vacano_calendar_cell` (custom `classnames.header` / `grid` / `cell` still apply) | Update global CSS selectors |
| Calendar markup: `div` grids of buttons | `<table role="grid">` per month, `<td role="gridcell">` with a `<button data-date="yyyy-mm-dd">` per cell | Update DOM-based tests; query cells by `data-date` or by role and accessible name |
| `classnames.calendar` on the calendar box | On the popup (`role="dialog"`), or on the bottom sheet on phones | Check styles that targeted the old box |

### Behaviour changes

| Area | 2.0 | 2.1 |
|------|-----|-----|
| Phones | The same dropdown on every screen | With the default `mobile="auto"` the calendar opens in a [BottomSheet](/components/bottom-sheet) at 767px and narrower. Pass `mobile={false}` to keep the popup |
| Keyboard | Every cell was its own Tab stop; no arrow keys; focus stayed on the trigger after opening | Enter / Space / ↓ on the trigger open the calendar with focus in the grid; arrows, Home / End, PageUp / PageDown (Shift for years) move; Enter picks; Escape closes and returns focus to the trigger |
| Years grid | 12 years around the current one, arrows move 12 | Pages of 12 cells starting at a decade (`2020` – `2031`), arrows move 10 |
| Popup position | Flipped above the field near the bottom of the screen | Same, and also shifts left to stay inside the screen; follows content size changes |
| Accessibility | No popup semantics | Trigger has `aria-haspopup="dialog"` and `aria-expanded`; the popup is a named `role="dialog"`; cells carry full date names, `aria-selected`, `aria-current="date"`, `aria-disabled` |

The `weekStartsOn` default is `1` (Monday), as before; older docs wrongly listed `0`.

### New components

- [Calendar](/components/calendar) — the inline calendar grid: one date or a period, day / month / year, presets, time fields, full keyboard support.
- [DateInput](/components/date-input) — a typed date field (`dd.mm.yyyy`, separators inserted while typing) with the calendar in a popup or bottom sheet.
- [BottomSheet](/components/bottom-sheet) — a swipeable modal sheet from the bottom edge.
- `FormDateInput` in `@vacano/ui/form` — react-hook-form wrapper for DateInput. `FormDatePicker` and `FormDateInput` both accept `range` (form value `[Date | null, Date | null]`). See [Form Wrappers](/components/form-wrappers).

## Related

- [Calendar](/components/calendar) - Calendar grid
- [DateInput](/components/date-input) - Typed date field
- [DatePicker](/components/date-picker) - Rebuilt picker
- [BottomSheet](/components/bottom-sheet) - Mobile sheet
- [Form Wrappers](/components/form-wrappers) - `FormDateInput`, `range` in `FormDatePicker`
- [Migrating to 2.0](/guide/migration-v2) - Upgrading from 1.x
