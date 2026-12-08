# Hotkey

Displays a key combination as keycaps with platform symbols: `['Mod', 'K']` renders ⌘ K on macOS and Ctrl K on Windows / Linux. Display only: to bind a shortcut use the `hotkey` prop of a component or [`useHotkey`](/lib/hotkeys#usehotkey).

*Also known as: shortcut, key combination, keyboard shortcut display, key bindings*

<a href="/storybook/?path=/story/components-hotkey--playground" target="_blank">View in Storybook</a>

## When to use

- Showing a shortcut in menus, help screens, tooltips or onboarding text.
- Components with a `hotkey` prop render their own hint; do not add a `Hotkey` next to them.

## Import

```tsx
import { Hotkey } from '@vacano/ui'
```

## Usage

```tsx
<Hotkey keys={['Mod', 'K']} />
<Hotkey keys={['Mod', 'Shift', 'Z']} />
<Hotkey keys={['Escape']} />
<Hotkey keys={['Shift', '/']} />
```

## In a menu row

```tsx
<div style={{ display: 'flex', justifyContent: 'space-between' }}>
  <span>Command palette</span>
  <Hotkey keys={['Mod', 'K']} />
</div>
```

## Sizes

```tsx
<Hotkey keys={['Mod', 'K']} size="compact" />
<Hotkey keys={['Mod', 'K']} />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `keys` | `HotkeyKeys` (`KeyboardEventKey[]`) | - | Combination. `Mod` = ⌘ on macOS, Ctrl elsewhere. Modifiers are sorted in platform order. Renders nothing for `[]` |
| `size` | `'compact' \| 'default'` | `'default'` | Keycap size, see [Kbd](/components/kbd) |
| `title` | `string` | `aria-keyshortcuts` form, e.g. `Meta+K` | Native tooltip |
| `className` | `string` | - | CSS class name for the root element |
| `classnames` | `HotkeyClassNames` | - | Custom class names for inner elements |
| `ref` | `Ref<HTMLElement>` | - | Ref to the outer `<kbd>` element |
| `data-test-id` | `string` | - | Test identifier attribute |

### ClassNames

| Key | Description |
|-----|-------------|
| `key` | Each keycap |

## Related

- [Kbd](/components/kbd) - Single key
- [HotkeysCheatSheet](/components/hotkeys-cheat-sheet) - List of registered shortcuts
- [Hotkeys](/lib/hotkeys) - Hotkey system, `formatHotkey`
