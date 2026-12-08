# Select

Single selection dropdown with search and portal support.

*Also known as: dropdown, picker, option selector, single select*

<a href="/storybook/?path=/story/components-select--playground" target="_blank">View in Storybook</a>

## When to use

- Choosing one option from a predefined list. For multiple selections, use MultiSelect.
- For search with suggestions, use Autocomplete.

## Import

```tsx
import { Select } from '@vacano/ui'
```

## Usage

```tsx
const [value, setValue] = useState('')

const options = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'de', label: 'Germany' },
]

<Select
  value={value}
  options={options}
  onChange={setValue}
  placeholder="Select country"
/>
```

## With Label

```tsx
<Select
  label="Country"
  value={value}
  options={options}
  onChange={setValue}
/>
```

## Variants

```tsx
<Select variant="normal" value="" options={options} placeholder="Normal" />
<Select variant="error" value="" options={options} placeholder="Error" />
```

## Sizes

```tsx
<Select size="default" value="" options={options} placeholder="Default" />
<Select size="compact" value="" options={options} placeholder="Compact" />
```

## Disabled Options

```tsx
const options = [
  { value: 'active', label: 'Active' },
  { value: 'pending', label: 'Pending', disabled: true },
  { value: 'archived', label: 'Archived' },
]

<Select value="" options={options} placeholder="Select status" />
```

## Full Width

```tsx
<Select fullWidth value="" options={options} placeholder="Full width" />
```

## With Message

```tsx
<Select label="Country" variant="error" value="" options={options} message="Please select a country" />
<Select label="Region" value="" options={options} message="Optional field" />
```

## Portal Rendering

For use inside containers with `overflow: hidden`:

```tsx
<Select
  value={value}
  options={options}
  portalRenderNode={document.body}
/>
```

## Hotkey

`hotkey` focuses the select and opens its options. Single-key hotkeys such as `['S']` do not fire while the user is typing in another field; combos with ⌘ / Ctrl / Alt do. See [Hotkeys](/lib/hotkeys).

```tsx
<Select label="Status" options={options} value={value} onChange={setValue} hotkey={['S']} />
```

The hint sits before the chevron on hover. The open dropdown is a [hotkey layer](/lib/hotkeys#layers): Escape closes it without triggering page shortcuts. The hotkey is inactive while `disabled`; `aria-keyshortcuts` is set on the focusable element.

## States

All text-entry fields in the kit (Input, Textarea, Select, DatePicker, Autocomplete, Tags, MultiSelect, OtpCode) share one visual language, so they line up when placed side by side.

| State | Appearance |
|---|---|
| Default | White background, light 1px border, subtle shadow |
| Hover | Border darkens |
| Focus | Steel-blue border with a soft 3px halo on keyboard focus and while the dropdown is open |
| Error (`variant="error"`) | Red border, red label and message; the entered text keeps the default color |
| Disabled | Muted background and border, dimmed text, `cursor: not-allowed` |

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | **required** | Selected value |
| `options` | `SelectOption[]` | **required** | Array of options |
| `onChange` | `(value: string) => void` | - | Change handler |
| `label` | `string` | - | Label text |
| `placeholder` | `string` | `'Select...'` | Placeholder text |
| `variant` | `'normal' \| 'error'` | `'normal'` | Visual variant |
| `hotkey` | `HotkeyKeys` (`KeyboardEventKey[]`) | - | Combination that focuses the select and opens its options, e.g. `['S']`. `Mod` = ⌘ on macOS, Ctrl elsewhere |
| `hotkeyOptions` | `HotkeyComponentOptions` (`{ description?, group?, allowInInputs? }`) | - | Cheat-sheet description (defaults to `"Open {label}"`) and group; `allowInInputs` lets single-key hotkeys fire while typing in another field |
| `size` | `'compact' \| 'default'` | `'default'` | Select size |
| `disabled` | `boolean` | `false` | Disable select |
| `fullWidth` | `boolean` | `false` | Full width |
| `message` | `string` | - | Message text below select (error, hint) |
| `portalRenderNode` | `HTMLElement \| null` | - | Portal target for dropdown |
| `className` | `string` | - | CSS class name for the root element |
| `classnames` | `SelectClassNames` | - | Custom class names for inner elements |
| `ref` | `Ref<HTMLDivElement>` | - | Ref to the root container element |
| `data-test-id` | `string` | - | Test identifier attribute |

### Option Type

```tsx
type SelectOption = {
  value: string
  label: string
  disabled?: boolean
}
```

### ClassNames

| Key | Description |
|-----|-------------|
| `label` | Label element |
| `trigger` | Trigger button |
| `dropdown` | Dropdown container |
| `option` | Individual option |

## Related

- [Hotkeys](/lib/hotkeys) - Keyboard shortcuts, global on/off
- [MultiSelect](/components/multi-select) - Multiple option selection
- [Autocomplete](/components/autocomplete) - Search with async suggestions
- [Dropdown](/components/dropdown) - Custom dropdown menus
- [RadioGroup](/components/radio-group) - Radio button group for single selection
