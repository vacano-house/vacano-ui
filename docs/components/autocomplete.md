# Autocomplete

Async search input with suggestions dropdown.

*Also known as: typeahead, search input, async search, combobox, suggestion input*

<a href="/storybook/?path=/story/components-autocomplete--playground" target="_blank">View in Storybook</a>

## When to use

- Search with async suggestions from API. For static option lists, use Select.
- For multiple selections, use MultiSelect or Tags.

## Import

```tsx
import { Autocomplete } from '@vacano/ui'
```

## Usage

```tsx
import { Autocomplete, AutocompleteValue, AutocompleteSuggestion } from '@vacano/ui'

const [value, setValue] = useState<AutocompleteValue>({ value: '', image_url: null })

const handleSearch = async (query: string): Promise<AutocompleteSuggestion[]> => {
  const response = await fetch(`/api/search?q=${query}`)
  return response.json() // [{ id, value, image_url }]
}

<Autocomplete
  label="Search"
  placeholder="Type to search..."
  value={value}
  onChange={setValue}
  onSearch={handleSearch}
/>
```

## With Images

Suggestions can include images (avatars, icons, etc.):

```tsx
const handleSearch = async (query: string) => {
  return [
    { id: '1', value: 'John Doe', image_url: 'https://example.com/avatar.jpg' },
    { id: '2', value: 'Jane Smith', image_url: null },
  ]
}

<Autocomplete
  label="Select User"
  onSearch={handleSearch}
  value={value}
  onChange={setValue}
/>
```

## Variants

```tsx
<Autocomplete variant="normal" label="Normal" onSearch={handleSearch} />
<Autocomplete variant="error" label="Error" onSearch={handleSearch} />
```

## Sizes

```tsx
<Autocomplete size="default" label="Default Size" onSearch={handleSearch} />
<Autocomplete size="compact" label="Compact Size" onSearch={handleSearch} />
```

## Custom Debounce

```tsx
<Autocomplete
  debounceMs={500}
  label="Slow Search"
  onSearch={handleSearch}
/>
```

## Minimum Characters

```tsx
<Autocomplete
  minChars={3}
  label="Search (min 3 chars)"
  onSearch={handleSearch}
/>
```

## Custom No Results Message

For internationalization:

```tsx
<Autocomplete
  noResultsMessage="Ничего не найдено"
  label="Поиск"
  onSearch={handleSearch}
/>
```

## Portal rendering

When the Autocomplete is placed inside a container with `overflow: hidden` or `overflow: auto`, the dropdown will be clipped. Use `portalRenderNode` to render the dropdown via a portal so it escapes the container:

```tsx
<Autocomplete
  label="City"
  onSearch={handleSearch}
  value={value}
  onChange={setValue}
  portalRenderNode={document.body}
/>
```

The dropdown automatically tracks the input position on scroll and resize when rendered in a portal.

## Full Width

```tsx
<Autocomplete fullWidth label="Full Width" onSearch={handleSearch} />
```

## With Message

```tsx
<Autocomplete label="User" variant="error" onSearch={handleSearch} message="User not found" />
<Autocomplete label="Search" onSearch={handleSearch} message="Start typing to search" />
```

## Disabled

```tsx
<Autocomplete
  disabled
  label="Disabled"
  value={{ value: 'Selected value', image_url: null }}
  onSearch={handleSearch}
/>
```

## Hotkey

`hotkey` focuses the input. Single-key hotkeys such as `['/']` do not fire while the user is typing in another field; combos with ⌘ / Ctrl / Alt do. See [Hotkeys](/lib/hotkeys).

```tsx
<Autocomplete label="City" onSearch={search} hotkey={['Mod', 'K']} />
```

The hint sits at the right edge on hover (replaced by the spinner while loading) and hides while the input is focused. The hotkey is inactive while `disabled`; `aria-keyshortcuts` is set on the focusable element.

## States

All text-entry fields in the kit (Input, Textarea, Select, DatePicker, Autocomplete, Tags, MultiSelect, OtpCode) share one visual language, so they line up when placed side by side.

| State | Appearance |
|---|---|
| Default | White background, light 1px border, subtle shadow |
| Hover | Border darkens |
| Focus | Steel-blue border with a soft 3px halo while the input has focus |
| Error (`variant="error"`) | Red border, red label and message; the entered text keeps the default color |
| Disabled | Muted background and border, dimmed text, `cursor: not-allowed` |

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onSearch` | `(query: string) => Promise<AutocompleteSuggestion[]>` | **required** | Async search function |
| `onChange` | `(value: AutocompleteValue) => void` | - | Called on value change |
| `value` | `AutocompleteValue` | - | Current value |
| `debounceMs` | `number` | `300` | Debounce delay in ms |
| `minChars` | `number` | `1` | Min characters to trigger search |
| `noResultsMessage` | `string` | `'No results found'` | Empty state message |
| `label` | `string` | - | Label text |
| `variant` | `'normal' \| 'error'` | `'normal'` | Visual variant |
| `hotkey` | `HotkeyKeys` (`KeyboardEventKey[]`) | - | Combination that focuses the input, e.g. `['/']`. `Mod` = ⌘ on macOS, Ctrl elsewhere |
| `hotkeyOptions` | `HotkeyComponentOptions` (`{ description?, group?, allowInInputs? }`) | - | Cheat-sheet description (defaults to `"Focus {label}"`) and group; `allowInInputs` lets single-key hotkeys fire while typing in another field |
| `size` | `'compact' \| 'default'` | `'default'` | Input size |
| `fullWidth` | `boolean` | `false` | Full width input |
| `message` | `string` | - | Message text below input (error, hint) |
| `portalRenderNode` | `HTMLElement \| null` | - | Portal render node for dropdown (for overflow hidden containers). When set, dropdown is rendered via `createPortal` with fixed positioning. |
| `disabled` | `boolean` | `false` | Disabled state |
| `className` | `string` | - | CSS class name for the root element |
| `classnames` | `AutocompleteClassNames` | - | Custom class names for inner elements |
| `ref` | `Ref<HTMLInputElement>` | - | Ref to the underlying input element |
| `data-test-id` | `string` | - | Test identifier attribute |

All standard HTML input attributes are also supported (except `className`, `size`, `onChange`, and `value` which are controlled by the component).

### Types

```tsx
type AutocompleteSuggestion = {
  id: string
  value: string
  image_url: string | null
}

type AutocompleteValue = {
  value: string
  image_url: string | null
}
```

### ClassNames

| Key | Description |
|-----|-------------|
| `input` | Input element |
| `label` | Label element |
| `dropdown` | Dropdown container |
| `item` | Suggestion item |

## Related

- [Hotkeys](/lib/hotkeys) - Keyboard shortcuts, global on/off
- [Input](/components/input) - Basic text input
- [Select](/components/select) - Static option selection
- [Tags](/components/tags) - Tag input with suggestions
- [MultiSelect](/components/multi-select) - Multiple option selection
