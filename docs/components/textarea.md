# Textarea

Multiline text field for entering long text.

*Also known as: multiline input, text area, rich text field*

<a href="/storybook/?path=/story/components-textarea--playground" target="_blank">View in Storybook</a>

## When to use

- Multiline text entry (descriptions, comments, notes). For single-line text, use Input.
- For code editing, consider a dedicated code editor.

## Import

```tsx
import { Textarea } from '@vacano/ui'
```

## Basic Usage

```tsx
<Textarea label="Description" placeholder="Enter description..." />
```

## Variants

```tsx
<Textarea variant="normal" label="Normal" placeholder="Normal textarea" />
<Textarea variant="error" label="Error" placeholder="Error textarea" />
```

## Rows

The number of visible rows can be configured via the `rows` prop:

```tsx
<Textarea rows={2} label="Small" placeholder="2 rows" />
<Textarea rows={4} label="Default" placeholder="4 rows (default)" />
<Textarea rows={8} label="Large" placeholder="8 rows" />
```

## Full Width

```tsx
<Textarea fullWidth label="Full width" placeholder="Expands to container width" />
```

## Disabled

```tsx
<Textarea disabled label="Disabled" placeholder="Disabled textarea" />
<Textarea disabled label="Disabled with value" value="Some text" />
```

## Without Label

```tsx
<Textarea placeholder="Textarea without label" />
```

## Controlled

```tsx
const [value, setValue] = useState('')

<Textarea
  value={value}
  onChange={(e) => setValue(e.target.value)}
  label="Controlled"
  placeholder="Controlled textarea"
/>
```

## With Message

```tsx
<Textarea label="Bio" variant="error" message="Bio is required" />
<Textarea label="Notes" message="Optional field" />
```

## With Character Count

```tsx
<Textarea label="Description" count={200} placeholder="Max 200 characters" />
```

## Hotkey

`hotkey` focuses the textarea. Single-key hotkeys such as `['N']` do not fire while the user is typing in another field; combos with ⌘ / Ctrl / Alt do. See [Hotkeys](/lib/hotkeys).

```tsx
<Textarea label="Notes" hotkey={['N']} />
```

The hint is pinned to the top-right corner on hover and hides while the textarea is focused. The hotkey is inactive while `disabled`; `aria-keyshortcuts` is set on the focusable element.

## States

All text-entry fields in the kit (Input, Textarea, Select, DatePicker, Autocomplete, Tags, MultiSelect, OtpCode) share one visual language, so they line up when placed side by side.

| State | Appearance |
|---|---|
| Default | White background, light 1px border, subtle shadow |
| Hover | Border darkens |
| Focus | Steel-blue border with a soft 3px halo while the textarea has focus |
| Error (`variant="error"`) | Red border, red label and message; the entered text keeps the default color |
| Disabled | Muted background and border, dimmed text, `cursor: not-allowed` |

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | - | Label text above the field |
| `variant` | `'normal' \| 'error'` | `'normal'` | Visual variant |
| `hotkey` | `HotkeyKeys` (`KeyboardEventKey[]`) | - | Combination that focuses the textarea, e.g. `['N']`. `Mod` = ⌘ on macOS, Ctrl elsewhere |
| `hotkeyOptions` | `HotkeyComponentOptions` (`{ description?, group?, allowInInputs? }`) | - | Cheat-sheet description (defaults to `"Focus {label}"`) and group; `allowInInputs` lets single-key hotkeys fire while typing in another field |
| `rows` | `number` | `4` | Number of visible rows |
| `fullWidth` | `boolean` | `false` | Takes full container width |
| `message` | `string` | - | Message text below textarea (error, hint) |
| `count` | `number` | - | Max character count (shows counter) |
| `className` | `string` | - | CSS class name for the root element |
| `classnames` | `TextareaClassNames` | - | Custom class names for inner elements |
| `ref` | `Ref<HTMLTextAreaElement>` | - | Ref to the underlying textarea element |
| `data-test-id` | `string` | - | Test identifier attribute |

All standard HTML textarea attributes are also supported (e.g. `value`, `onChange`, `placeholder`, `disabled`, `name`, `maxLength`, etc.).

### ClassNames

| Key | Description |
|-----|-------------|
| `textarea` | Textarea element |
| `label` | Label element |

## Related

- [Hotkeys](/lib/hotkeys) - Keyboard shortcuts, global on/off
- [Input](/components/input) - Single-line text input
- [FieldLabel](/components/field-label) - Standalone form label
- [FieldMessage](/components/field-message) - Validation and helper messages
