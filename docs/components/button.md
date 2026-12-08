# Button

Clickable button with multiple variants, sizes, and keyboard binding support.

*Also known as: action button, CTA, call-to-action, submit button, click target*

<a href="/storybook/?path=/story/components-button--playground" target="_blank">View in Storybook</a>

## When to use

- Primary actions and form submissions. Use `variant="transparent"` for secondary actions.
- For navigation, use `type="link"`. For icon-only actions in toolbars, omit children.

## Import

```tsx
import { Button } from '@vacano/ui'
```

## Usage

```tsx
<Button>Default Button</Button>
<Button variant="success">Success</Button>
<Button variant="danger">Delete</Button>
```

## Variants

| Variant | Description |
|---------|-------------|
| `normal` | Default gray button |
| `system` | Blue system action button |
| `success` | Green success button |
| `warning` | Yellow warning button |
| `danger` | Red danger/delete button |
| `transparent` | Transparent background with border |
| `ghost` | Subtle tinted background, no border |

```tsx
<Button variant="normal">Normal</Button>
<Button variant="system">System</Button>
<Button variant="success">Success</Button>
<Button variant="warning">Warning</Button>
<Button variant="danger">Danger</Button>
<Button variant="transparent">Transparent</Button>
<Button variant="ghost">Ghost</Button>
```

## Sizes

```tsx
<Button size="default">Default</Button>
<Button size="compact">Compact</Button>
```

## With Icon

```tsx
import { Plus } from '@vacano/ui/icons'

<Button icon={<Plus size={16} />}>Add Item</Button>
```

## Hotkey

`hotkey` clicks the button when the combination is pressed (the button flashes its pressed state) and sets `aria-keyshortcuts`. `Mod` is ⌘ on macOS and Ctrl on Windows / Linux.

```tsx
<Button hotkey={['Mod', 'S']} onClick={save}>Save</Button>
<Button variant="system" hotkey={['Mod', 'Enter']} type="submit">Submit</Button>
<Button variant="transparent" hotkey={['Escape']} onClick={close}>Cancel</Button>
<Button variant="danger" icon={<Trash2 />} aria-label="Delete" hotkey={['Mod', 'Backspace']} />
```

The hint lives inside the button. Its space is always reserved, so the button never changes width: at rest the label is centred, on hover or keyboard focus the label slides aside and the keys fade in. With `HotkeysProvider hints="always"` the keys are always visible, with `hints="never"` they are not rendered.

- While `disabled` or `loading` the hotkey does not fire and the hint stays hidden (space kept, no width jump).
- Single-key hotkeys (`['C']`, `['Enter']`) do not fire while the user types in a text field; combos with ⌘ / Ctrl / Alt and `Escape` do.
- Inside a `Modal` / `Drawer` the button's hotkey belongs to that overlay's layer and page hotkeys are suspended.
- The cheat-sheet description defaults to the label (or `aria-label`); override with `hotkeyOptions={{ description, group }}`.

See [Hotkeys](/lib/hotkeys) for the global switch and matching rules.

## Loading State

```tsx
<Button loading>Saving...</Button>
```

## Full Width

```tsx
<Button fullWidth>Full Width Button</Button>
```

## Link Button

```tsx
<Button type="link">Link Style</Button>
```

## Focus

Buttons show a 2px steel-blue ring with a 2px offset on keyboard focus (`:focus-visible`). Mouse clicks do not show the ring.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `string` | - | Button label text |
| `variant` | `'normal' \| 'system' \| 'success' \| 'warning' \| 'danger' \| 'transparent' \| 'ghost'` | `'normal'` | Visual variant |
| `size` | `'compact' \| 'default'` | `'default'` | Button size |
| `type` | `'button' \| 'submit' \| 'reset' \| 'link'` | `'button'` | Button type |
| `icon` | `ReactNode` | - | Icon element |
| `hotkey` | `HotkeyKeys` (`KeyboardEventKey[]`) | - | Combination that clicks the button, e.g. `['Mod', 'S']`. Inactive while `disabled` or `loading` |
| `hotkeyOptions` | `HotkeyComponentOptions` (`{ description?, group?, allowInInputs? }`) | - | Cheat-sheet description (defaults to the label) and group; `allowInInputs` lets single-key hotkeys fire while typing |
| `loading` | `boolean` | `false` | Show loading spinner |
| `disabled` | `boolean` | `false` | Disable button |
| `fullWidth` | `boolean` | `false` | Full width button |
| `className` | `string` | - | CSS class name for the root element |
| `classnames` | `ButtonClassNames` | - | Custom class names for inner elements |
| `ref` | `Ref<HTMLButtonElement>` | - | Ref to the underlying button element |
| `data-test-id` | `string` | - | Test identifier attribute |

All standard HTML button attributes are also supported.

### ClassNames

| Key | Description |
|-----|-------------|
| `label` | Label text element |
| `icon` | Icon container |

## Related

- [Hotkeys](/lib/hotkeys) - Hotkey system, global on/off
- [Hotkey](/components/hotkey) - Display a key combination
- [Spinner](/components/spinner) - Loading indicator used in Button's loading state
