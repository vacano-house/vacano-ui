# Input

Text input field with label support and validation variants.

*Also known as: text field, text input, form field, text box*

<a href="/storybook/?path=/story/components-input--playground" target="_blank">View in Storybook</a>

## When to use

- Single-line text entry. For multiline, use Textarea.
- For search with suggestions, use Autocomplete. For selection from options, use Select.

## Import

```tsx
import { Input } from '@vacano/ui'
```

## Usage

```tsx
const [value, setValue] = useState('')

<Input
  value={value}
  onChange={(e) => setValue(e.target.value)}
  placeholder="Enter text"
/>
```

## With Label

```tsx
<Input label="Email" placeholder="Enter your email" />
```

## Variants

```tsx
<Input variant="normal" label="Normal" />
<Input variant="error" label="Error" />
```

## Sizes

```tsx
<Input size="default" label="Default Size" />
<Input size="compact" label="Compact Size" />
```

## Full Width

```tsx
<Input fullWidth label="Full Width Input" />
```

## With Message

```tsx
<Input label="Email" variant="error" message="Invalid email address" />
<Input label="Username" message="Must be at least 3 characters" />
```

## With Prefix

`prefix` renders inline at the start of the field, in a muted color, with no background or divider. The value continues right after it, so `https://` + `vacano.dev` reads as one URL. Clicking the prefix puts the caret into the input.

- **Text prefix** (`string` or `number`): 4px gap before the value. Whitespace inside the string is preserved, so `prefix="+1 "` keeps its trailing space.
- **Icon prefix** (any other `ReactNode`, e.g. a Lucide icon): 8px gap. Nested `svg` elements are sized to 18px (`default`) or 16px (`compact`), and the icon darkens slightly while the field is focused.

```tsx
import { Input } from '@vacano/ui'
import { Mail, Search } from '@vacano/ui/icons'

<Input label="Website" prefix="https://" placeholder="example.com" />
<Input label="Price" prefix="$" placeholder="0.00" type="number" />
<Input label="Search" prefix={<Search />} placeholder="Search…" />
<Input label="Email" prefix={<Mail />} type="email" placeholder="you@example.com" />
```

## Disabled

```tsx
<Input disabled label="Disabled" value="Cannot edit" />
```

## Hotkey

`hotkey` focuses the input. Single-key hotkeys such as `['/']` do not fire while the user is typing in another field; combos with ⌘ / Ctrl / Alt do. See [Hotkeys](/lib/hotkeys).

```tsx
<Input label="Search" prefix={<Search />} placeholder="Search…" hotkey={['/']} />
<Input label="Email" hotkey={['Mod', 'E']} />
```

The hint sits at the right edge of the field on hover and hides while the input is focused. The hotkey is inactive while `disabled`; `aria-keyshortcuts` is set on the focusable element.

## States

All text-entry fields in the kit (Input, Textarea, Select, DatePicker, Autocomplete, Tags, MultiSelect, OtpCode) share one visual language, so they line up when placed side by side.

| State | Appearance |
|---|---|
| Default | White background, light 1px border, subtle shadow |
| Hover | Border darkens |
| Focus | Steel-blue border with a soft 3px halo while the input has focus (with `prefix`, the whole field including the prefix is highlighted) |
| Error (`variant="error"`) | Red border, red label and message; the entered text keeps the default color |
| Disabled | Muted background and border, dimmed text, `cursor: not-allowed` |

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | - | Label text above input |
| `variant` | `'normal' \| 'error'` | `'normal'` | Visual variant |
| `hotkey` | `HotkeyKeys` (`KeyboardEventKey[]`) | - | Combination that focuses the input, e.g. `['/']`. `Mod` = ⌘ on macOS, Ctrl elsewhere |
| `hotkeyOptions` | `HotkeyComponentOptions` (`{ description?, group?, allowInInputs? }`) | - | Cheat-sheet description (defaults to `"Focus {label}"`) and group; `allowInInputs` lets single-key hotkeys fire while typing in another field |
| `size` | `'compact' \| 'default'` | `'default'` | Input size |
| `fullWidth` | `boolean` | `false` | Full width input |
| `message` | `string` | - | Message text below input (error, hint) |
| `prefix` | `ReactNode` | - | Inline content at the start of the field: text (`'https://'`, `'$'`) or an icon element. Rendered muted, without a background or divider; see [With Prefix](#with-prefix) |
| `className` | `string` | - | CSS class name for the root element |
| `classnames` | `InputClassNames` | - | Custom class names for inner elements |
| `ref` | `Ref<HTMLInputElement>` | - | Ref to the underlying input element |
| `data-test-id` | `string` | - | Test identifier attribute |

All standard HTML input attributes are also supported (e.g. `value`, `onChange`, `placeholder`, `disabled`, `type`, `name`, `autoFocus`, etc.).

### ClassNames

| Key | Description |
|-----|-------------|
| `input` | Input element |
| `label` | Label element |
| `prefix` | Prefix element (only rendered when `prefix` is set) |

## Related

- [Hotkeys](/lib/hotkeys) - Keyboard shortcuts, global on/off
- [FieldLabel](/components/field-label) - Standalone form label
- [FieldMessage](/components/field-message) - Validation and helper messages
- [Textarea](/components/textarea) - Multiline text input
- [Autocomplete](/components/autocomplete) - Search input with suggestions
