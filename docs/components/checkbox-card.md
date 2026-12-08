# CheckboxCard

Card-style checkbox with label and description.

*Also known as: selection card, toggle card, option card with checkbox*

<a href="/storybook/?path=/story/components-checkboxcard--playground" target="_blank">View in Storybook</a>

## When to use

- Rich checkbox with label and description (settings, feature toggles, plan selection). For simple checkboxes, use Checkbox.
- For mutual exclusion cards, use RadioCard.

## Import

```tsx
import { CheckboxCard } from '@vacano/ui'
```

## Usage

```tsx
const [checked, setChecked] = useState(false)

<CheckboxCard
  checked={checked}
  onChange={(e) => setChecked(e.target.checked)}
  label="Premium Plan"
  description="Access all features and priority support"
/>
```

## With Description

```tsx
<CheckboxCard
  checked={true}
  onChange={() => {}}
  label="Email notifications"
  description="Receive updates about your account"
/>
```

## Full Width

```tsx
<CheckboxCard
  fullWidth
  checked={false}
  onChange={() => {}}
  label="Full Width Card"
  description="This card takes full width"
/>
```

## Variants

```tsx
<CheckboxCard variant="normal" checked={true} onChange={() => {}} label="Normal" />
<CheckboxCard variant="error" checked={true} onChange={() => {}} label="Error" />
```

## Disabled

```tsx
<CheckboxCard disabled checked={true} onChange={() => {}} label="Disabled" />
```

## Hotkey

`hotkey` toggles the card (fires `onChange` like a click). The hint appears at the right edge of the card on hover and on keyboard focus. Single-key hotkeys do not fire while the user types in a text field. See [Hotkeys](/lib/hotkeys).

```tsx
<CheckboxCard label="Backups" checked={on} onChange={(e) => setOn(e.target.checked)} hotkey={['B']} />
```

## States

| State | Appearance |
|---|---|
| Hover | Border darkens |
| Keyboard focus | 2px steel-blue ring with a 2px offset around the card (red for `variant="error"`), shown only for keyboard navigation (`:focus-visible`) |
| Disabled | Reduced opacity, `cursor: not-allowed` |

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `checked` | `boolean` | **required** | Checked state |
| `onChange` | `ChangeEventHandler<HTMLInputElement>` | **required** | Change handler |
| `label` | `string` | **required** | Label text |
| `description` | `string` | - | Description text |
| `fullWidth` | `boolean` | `false` | Full width card |
| `variant` | `'normal' \| 'error'` | `'normal'` | Visual variant |
| `hotkey` | `HotkeyKeys` (`KeyboardEventKey[]`) | - | Combination that toggles the card. Inactive while `disabled` |
| `hotkeyOptions` | `HotkeyComponentOptions` (`{ description?, group?, allowInInputs? }`) | - | Cheat-sheet description (defaults to the label) and group; `allowInInputs` lets single-key hotkeys fire while typing in another field |
| `disabled` | `boolean` | `false` | Disable card |
| `className` | `string` | - | CSS class for root element |
| `classnames` | `CheckboxCardClassNames` | - | Custom class names for inner elements |
| `ref` | `Ref<HTMLInputElement>` | - | Ref to the underlying input element |
| `data-test-id` | `string` | - | Test identifier for automated testing |

Also accepts all standard `InputHTMLAttributes<HTMLInputElement>` except `type`, `checked`, `onChange`, and `className`.

### ClassNames

| Key | Description |
|-----|-------------|
| `checkbox` | Checkbox element |
| `content` | Content container |
| `label` | Label text |
| `description` | Description text |

## Related

- [ToggleCard](/components/toggle-card) - Card-style toggle switch
- [Checkbox](/components/checkbox) - Simple checkbox
- [CheckboxGroup](/components/checkbox-group) - Group of checkboxes
- [RadioCard](/components/radio-card) - Card-style radio for mutual exclusion
