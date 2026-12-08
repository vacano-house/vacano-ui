# Toggle

Toggle switch for binary on/off settings.

*Also known as: switch, toggle switch, on/off switch*

<a href="/storybook/?path=/story/components-toggle--playground" target="_blank">View in Storybook</a>

## When to use

- Binary on/off settings where the effect is immediate (e.g. enable notifications). For form checkboxes that require submit, use Checkbox.
- For card-style toggles, use ToggleCard. For grouping multiple toggles, use ToggleGroup.

## Import

```tsx
import { Toggle } from '@vacano/ui'
```

## Usage

```tsx
const [enabled, setEnabled] = useState(false)

<Toggle
  checked={enabled}
  onChange={(e) => setEnabled(e.target.checked)}
  label="Enable notifications"
/>
```

## With Label

```tsx
<Toggle checked={true} onChange={() => {}} label="Dark mode" />
```

## Without Label

```tsx
<Toggle checked={false} onChange={() => {}} />
```

## Variants

```tsx
<Toggle variant="normal" checked={true} onChange={() => {}} label="Normal" />
<Toggle variant="error" checked={true} onChange={() => {}} label="Error" />
```

## Disabled

```tsx
<Toggle disabled checked={true} onChange={() => {}} label="Disabled on" />
<Toggle disabled checked={false} onChange={() => {}} label="Disabled off" />
```

## Hotkey

`hotkey` toggles the switch (fires `onChange` like a click). The hint appears after the label on hover and on keyboard focus. Single-key hotkeys do not fire while the user types in a text field. See [Hotkeys](/lib/hotkeys).

```tsx
<Toggle label="Notify" checked={notify} onChange={(e) => setNotify(e.target.checked)} hotkey={['W']} />
```

## States

| State | Appearance |
|---|---|
| Hover | Unchecked track darkens |
| Keyboard focus | 2px steel-blue ring with a 2px offset around the track (red for `variant="error"`), shown only for keyboard navigation (`:focus-visible`) |
| Disabled | Reduced opacity, `cursor: not-allowed` |

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `checked` | `boolean` | **required** | Toggle state |
| `onChange` | `ChangeEventHandler<HTMLInputElement>` | **required** | Change handler |
| `label` | `ReactNode` | - | Label content (text or any renderable node) |
| `variant` | `'normal' \| 'error'` | `'normal'` | Visual variant |
| `hotkey` | `HotkeyKeys` (`KeyboardEventKey[]`) | - | Combination that toggles the switch. Inactive while `disabled` |
| `hotkeyOptions` | `HotkeyComponentOptions` (`{ description?, group?, allowInInputs? }`) | - | Cheat-sheet description (defaults to the label) and group; `allowInInputs` lets single-key hotkeys fire while typing in another field |
| `disabled` | `boolean` | `false` | Disable toggle |
| `className` | `string` | - | CSS class name for the root element |
| `classnames` | `ToggleClassNames` | - | Custom class names for inner elements |
| `ref` | `Ref<HTMLInputElement>` | - | Ref to the underlying input element |
| `data-test-id` | `string` | - | Test identifier attribute |

All standard HTML input attributes are also supported (except `type`, `checked`, `onChange`, and `className` which are controlled by the component).

### ClassNames

| Key | Description |
|-----|-------------|
| `input` | Hidden input element |
| `track` | Toggle track (background pill) |
| `thumb` | Toggle thumb (sliding circle) |
| `label` | Label text |

## Related

- [Checkbox](/components/checkbox) - Checkbox input
- [ToggleCard](/components/toggle-card) - Card-style toggle with description
- [ToggleGroup](/components/toggle-group) - Group of toggles
