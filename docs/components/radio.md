# Radio

Radio button input with label support.

*Also known as: radio button, option button, single choice*

<a href="/storybook/?path=/story/components-radio--playground" target="_blank">View in Storybook</a>

## When to use

- Mutually exclusive choice from 2-5 options. For more options, use Select.
- For card-style, use RadioCard. For grouped layout, use RadioGroup.

## Import

```tsx
import { Radio } from '@vacano/ui'
```

## Usage

```tsx
const [selected, setSelected] = useState('option1')

<Radio
  checked={selected === 'option1'}
  onChange={() => setSelected('option1')}
  label="Option 1"
  name="options"
/>
<Radio
  checked={selected === 'option2'}
  onChange={() => setSelected('option2')}
  label="Option 2"
  name="options"
/>
```

## Variants

```tsx
<Radio variant="normal" checked={true} onChange={() => {}} label="Normal" />
<Radio variant="error" checked={true} onChange={() => {}} label="Error" />
```

## Disabled

```tsx
<Radio disabled checked={true} onChange={() => {}} label="Disabled checked" />
<Radio disabled checked={false} onChange={() => {}} label="Disabled unchecked" />
```

## Hotkey

`hotkey` selects the radio (fires `onChange` like a click). The hint appears after the label on hover and on keyboard focus. Single-key hotkeys do not fire while the user types in a text field. See [Hotkeys](/lib/hotkeys).

```tsx
<Radio label="Express" checked={value === 'express'} onChange={() => setValue('express')} hotkey={['E']} />
```

## States

| State | Appearance |
|---|---|
| Hover | Unchecked circle border darkens |
| Keyboard focus | 2px steel-blue ring with a 2px offset around the circle (red for `variant="error"`), shown only for keyboard navigation (`:focus-visible`) |
| Disabled | Reduced opacity, `cursor: not-allowed` |

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `checked` | `boolean` | **required** | Checked state |
| `onChange` | `ChangeEventHandler<HTMLInputElement>` | **required** | Change handler |
| `label` | `ReactNode` | - | Label content (text or any renderable node) |
| `variant` | `'normal' \| 'error'` | `'normal'` | Visual variant |
| `hotkey` | `HotkeyKeys` (`KeyboardEventKey[]`) | - | Combination that selects the radio. Inactive while `disabled` |
| `hotkeyOptions` | `HotkeyComponentOptions` (`{ description?, group?, allowInInputs? }`) | - | Cheat-sheet description (defaults to the label) and group; `allowInInputs` lets single-key hotkeys fire while typing in another field |
| `disabled` | `boolean` | `false` | Disable radio |
| `name` | `string` | - | Input name for grouping |
| `className` | `string` | - | CSS class name for the root element |
| `classnames` | `RadioClassNames` | - | Custom class names for inner elements |
| `ref` | `Ref<HTMLInputElement>` | - | Ref to the underlying input element |
| `data-test-id` | `string` | - | Test identifier attribute |

All standard HTML input attributes are also supported (except `type`, `checked`, `onChange`, and `className` which are controlled by the component).

### ClassNames

| Key | Description |
|-----|-------------|
| `input` | Hidden input element |
| `box` | Visual radio circle |
| `dot` | Selected dot indicator |
| `label` | Label text |

## Related

- [RadioCard](/components/radio-card) - Card-style radio with description
- [RadioGroup](/components/radio-group) - Group of radio buttons
- [Checkbox](/components/checkbox) - Binary on/off toggle
- [Select](/components/select) - Dropdown selection for many options
