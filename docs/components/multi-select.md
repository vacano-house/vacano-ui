# MultiSelect

Multiple selection component with search, chips display, and modal picker.

*Also known as: multi picker, multiple selection, multi dropdown, tag selector*

<a href="/storybook/?path=/story/components-multiselect--playground" target="_blank">View in Storybook</a>

## When to use

- Selecting multiple options from a list via modal picker. For free-form tags, use Tags.
- For a simple group of checkboxes, use CheckboxGroup.

## Import

```tsx
import { MultiSelect } from '@vacano/ui'
```

## Usage

```tsx
const [values, setValues] = useState<string[]>([])

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
]

<MultiSelect
  value={values}
  options={options}
  onChange={setValues}
  placeholder="Select frameworks"
/>
```

## With Label

```tsx
<MultiSelect
  label="Technologies"
  value={values}
  options={options}
  onChange={setValues}
/>
```

## Max Visible Chips

Limit the number of visible chips:

```tsx
<MultiSelect
  value={['react', 'vue', 'angular']}
  options={options}
  onChange={setValues}
  maxVisible={2}
/>
```

## Custom Empty Message

```tsx
<MultiSelect
  value={values}
  options={options}
  onChange={setValues}
  emptyMessage="No frameworks found"
/>
```

## Custom Modal Title

```tsx
<MultiSelect
  value={values}
  options={options}
  onChange={setValues}
  modalTitle="Choose Frameworks"
/>
```

## Search Placeholder

```tsx
<MultiSelect
  value={values}
  options={options}
  onChange={setValues}
  searchPlaceholder="Search frameworks..."
/>
```

## Variants

```tsx
<MultiSelect variant="normal" value={[]} options={options} onChange={() => {}} />
<MultiSelect variant="error" value={[]} options={options} onChange={() => {}} />
```

## With Message

```tsx
<MultiSelect label="Skills" variant="error" value={[]} options={options} onChange={() => {}} message="Please select at least one skill" />
<MultiSelect label="Interests" value={[]} options={options} onChange={() => {}} message="Optional field" />
```

## Disabled

```tsx
<MultiSelect disabled value={['react']} options={options} onChange={() => {}} />
```

## Keyboard

The trigger is focusable with `Tab` (`role="combobox"`, `aria-haspopup="dialog"`, `aria-expanded`). Press `Enter`, `Space` or `ArrowDown` to open the picker modal. Chip delete buttons inside the trigger are reachable with `Tab` as well. A disabled MultiSelect is removed from the tab order.

## Hotkey

`hotkey` opens the picker modal. Single-key hotkeys such as `['A']` do not fire while the user is typing in another field; combos with ⌘ / Ctrl / Alt do. See [Hotkeys](/lib/hotkeys).

```tsx
<MultiSelect label="Assignees" options={people} value={value} onChange={setValue} hotkey={['A']} />
```

The hint sits at the right edge of the trigger on hover. In the picker modal, Escape closes it (the close button shows its Esc hint). The hotkey is inactive while `disabled`; `aria-keyshortcuts` is set on the focusable element.

## States

All text-entry fields in the kit (Input, Textarea, Select, DatePicker, Autocomplete, Tags, MultiSelect, OtpCode) share one visual language, so they line up when placed side by side.

| State | Appearance |
|---|---|
| Default | White background, light 1px border, subtle shadow |
| Hover | Border darkens |
| Focus | Steel-blue border with a soft 3px halo on keyboard focus and while the picker modal is open |
| Error (`variant="error"`) | Red border, red label and message; the entered text keeps the default color |
| Disabled | Muted background and border, dimmed text, `cursor: not-allowed` |

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string[]` | **required** | Selected values |
| `options` | `MultiSelectOption[]` | **required** | Array of options |
| `onChange` | `(value: string[]) => void` | **required** | Change handler |
| `label` | `string` | - | Label text |
| `placeholder` | `string` | `'Select...'` | Placeholder text |
| `variant` | `'normal' \| 'error'` | `'normal'` | Visual variant |
| `hotkey` | `HotkeyKeys` (`KeyboardEventKey[]`) | - | Combination that opens the picker modal, e.g. `['A']`. `Mod` = ⌘ on macOS, Ctrl elsewhere |
| `hotkeyOptions` | `HotkeyComponentOptions` (`{ description?, group?, allowInInputs? }`) | - | Cheat-sheet description (defaults to `"Open {label}"`) and group; `allowInInputs` lets single-key hotkeys fire while typing in another field |
| `disabled` | `boolean` | `false` | Disable component |
| `message` | `string` | - | Message text below component (error, hint) |
| `maxVisible` | `number` | `Infinity` | Max visible chips before showing "+N" overflow |
| `emptyMessage` | `ReactNode` | `'No options found'` | Empty state message when search has no results |
| `searchPlaceholder` | `string` | `'Search...'` | Search input placeholder text |
| `modalTitle` | `string` | `'Select options'` | Modal header title |
| `className` | `string` | - | CSS class name for the root element |
| `classnames` | `MultiSelectClassNames` | - | Custom class names for inner elements |
| `ref` | `Ref<HTMLDivElement>` | - | Ref to the root container element |
| `data-test-id` | `string` | - | Test identifier attribute |

### Option Type

```tsx
type MultiSelectOption = {
  value: string
  label: string
  disabled?: boolean
}
```

### ClassNames

| Key | Description |
|-----|-------------|
| `trigger` | Trigger container |
| `chips` | Chips container |
| `chip` | Individual chip |
| `placeholder` | Placeholder text |
| `modal` | Modal container |
| `search` | Search input |
| `options` | Options list |
| `option` | Individual option |
| `empty` | Empty state |

## Related

- [Hotkeys](/lib/hotkeys) - Keyboard shortcuts, global on/off
- [Select](/components/select) - Single option selection
- [Tags](/components/tags) - Tag input with free-form entry
- [CheckboxGroup](/components/checkbox-group) - Simple checkbox group
