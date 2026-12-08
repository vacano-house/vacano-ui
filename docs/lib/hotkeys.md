# Hotkeys

App-wide keyboard shortcuts: a global on/off switch, hint display settings, layers for overlays, and the `hotkey` prop every interactive component accepts.

*Also known as: keyboard shortcuts, key bindings, accelerators, shortcut keys, keymap*

<a href="/storybook/?path=/story/hotkeys-overview--playground" target="_blank">View in Storybook</a>

## When to use

- Give an action a shortcut: pass `hotkey` to a component (`Button`, `Input`, `Select`, `Tabs` items, `Checkbox`, …). The component registers the hotkey, shows the hint inside itself on hover, and sets `aria-keyshortcuts`.
- Bind a shortcut that has no component: call `useHotkey`.
- Let users turn every shortcut off (an accessibility setting, a "disable shortcuts" toggle): wrap the app in `HotkeysProvider` and call `useHotkeys().setEnabled`.
- List the shortcuts available right now: render [HotkeysCheatSheet](/components/hotkeys-cheat-sheet).
- Display a combination as text: [Hotkey](/components/hotkey) and [Kbd](/components/kbd).

## Import

```tsx
import {
  HotkeyLayer,
  HotkeysProvider,
  useHotkey,
  useHotkeys,
  useRegisteredHotkeys,
  formatHotkey,
  formatHotkeyLabel,
  formatAriaKeyShortcuts,
} from '@vacano/ui/lib'

import type {
  HotkeyKeys,
  HotkeyHintsMode,
  HotkeyOptions,
  HotkeyComponentOptions,
  HotkeyRegistration,
} from '@vacano/ui/lib'
```

Everything is also exported from `@vacano/ui`.

## Key combinations

A hotkey is an array of `KeyboardEventKey` values: any modifiers plus one main key.

```tsx
['Mod', 'S']          // ⌘S on macOS, Ctrl+S on Windows / Linux
['Mod', 'Shift', 'P'] // ⇧⌘P / Ctrl+Shift+P
['Escape']
['/']                 // single keys: ignored while typing in a text field
['Shift', '/']        // "?" — write the physical key plus Shift, not '?'
['Alt', '1']
```

| Rule | Behaviour |
|---|---|
| `Mod` | ⌘ (`Meta`) on macOS / iOS, `Control` everywhere else. Prefer it over `Meta`: `Meta` on Windows is the Win key |
| Exact modifiers | `['Mod', 'S']` does not fire for ⇧⌘S |
| Keyboard layouts | Letters, digits and punctuation also match by physical key, so `['Mod', 'K']` works on a Russian layout and `['Alt', 'K']` works on macOS (where ⌥K types `˚`) |
| Text fields | While focus is in an input, textarea, select or contenteditable, hotkeys that would type or edit text are skipped. Combos with ⌘ / Ctrl / Alt, `Escape` and `F1`–`F12` still fire. Override per hotkey with `allowInInputs` |
| Key repeat | Holding a key does not re-fire (`repeat: false`); the browser default is still prevented |
| Handled events | Events a component already handled (`event.defaultPrevented`) are ignored, e.g. Escape inside an open Select |
| Conflicts | When two hotkeys on the same layer match, the most recently mounted one fires |
| Browser-reserved | `Mod+N`, `Mod+T`, `Mod+W`, `Mod+Q` cannot be intercepted in browsers; do not use them |

## HotkeysProvider

Optional. Without it hotkeys are enabled and hints appear on hover. Wrap the app once to control them globally.

```tsx
import { HotkeysProvider } from '@vacano/ui/lib'

// Uncontrolled
<HotkeysProvider defaultEnabled hints="hover">
  <App />
</HotkeysProvider>

// Controlled, e.g. persisted in user settings
const [enabled, setEnabled] = useState(settings.hotkeys)

<HotkeysProvider enabled={enabled} onEnabledChange={setEnabled} hints="hover">
  <App />
</HotkeysProvider>
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `enabled` | `boolean` | - | Controlled on/off switch for every hotkey in the subtree |
| `defaultEnabled` | `boolean` | `true` | Initial state when `enabled` is not controlled |
| `onEnabledChange` | `(enabled: boolean) => void` | - | Called by `useHotkeys().setEnabled` / `toggle` |
| `hints` | `'hover' \| 'always' \| 'never'` | `'hover'` | How components show their hint: on hover and keyboard focus, permanently, or never (hotkeys still work) |
| `children` | `ReactNode` | - | App content |

While disabled: no hotkey fires, hints are not rendered (components drop the space reserved for them), `aria-keyshortcuts` is removed and `HotkeysCheatSheet` shows its disabled message.

## useHotkeys

Reads and switches the global state from anywhere under the provider.

```tsx
import { Toggle } from '@vacano/ui'
import { useHotkeys } from '@vacano/ui/lib'

const ShortcutsSetting = () => {
  const { enabled, setEnabled } = useHotkeys()

  return (
    <Toggle
      label="Keyboard shortcuts"
      checked={enabled}
      onChange={(e) => setEnabled(e.target.checked)}
    />
  )
}
```

| Field | Type | Description |
|-------|------|-------------|
| `enabled` | `boolean` | Hotkeys are on |
| `hints` | `HotkeyHintsMode` | Current hint mode |
| `topLayer` | `number` | Id of the top-most open layer (`0` = page) |
| `setEnabled` | `(enabled: boolean) => void` | Turn hotkeys on or off |
| `toggle` | `() => void` | Flip `enabled` |

Do not bind the "turn shortcuts back on" action to a hotkey: it cannot fire while hotkeys are off.

## useHotkey

Binds a combination for the lifetime of a component. Use it for actions without a component of their own.

```tsx
import { useHotkey } from '@vacano/ui/lib'

const Editor = () => {
  useHotkey(['Mod', 'S'], save, { description: 'Save', group: 'Document' })
  useHotkey(['Mod', 'Shift', 'L'], clearLog, { description: 'Clear log' })
  useHotkey(['Escape'], closePanel, { enabled: panelOpen })

  // ...
}
```

```ts
useHotkey(
  keys: HotkeyKeys | null | undefined,
  handler: (event: KeyboardEvent) => void,
  options?: HotkeyOptions,
): UseHotkeyResult
```

### HotkeyOptions

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `enabled` | `boolean` | `true` | Turn this hotkey off without unmounting |
| `allowInInputs` | `boolean` | `false` | Fire even when it would type into a focused text field |
| `preventDefault` | `boolean` | `true` | Call `event.preventDefault()` on match |
| `repeat` | `boolean` | `false` | Fire again while the key is held |
| `description` | `string` | - | Action name listed by `HotkeysCheatSheet`. Hotkeys without it are not listed |
| `group` | `string` | - | Section in `HotkeysCheatSheet` (default section: `General`) |

### UseHotkeyResult

| Field | Type | Description |
|-------|------|-------------|
| `active` | `boolean` | Registered, globally enabled and on the top layer: pressing it fires |
| `hint` | `'hover' \| 'always' \| 'idle' \| null` | How to render a hint. `'idle'` keeps the hint's space but never reveals it (e.g. disabled button); `null` renders no hint |
| `keys` | `HotkeyKeys` | Keys to display (empty when `hint` is `null`) |
| `ariaKeyShortcuts` | `string \| undefined` | Value for `aria-keyshortcuts`, set only while `active` |

## Layers

Overlays suspend the page's hotkeys. While a layer is open, only hotkeys registered inside it fire; closing it restores the page. `Modal`, `Drawer`, the `Confirmation` bar and open `Select` / `DatePicker` / `DateInput` / `Dropdown` popovers open a layer automatically. Two `Escape` hotkeys (page + modal) therefore never fire together.

Use `HotkeyLayer` for custom overlays:

```tsx
import { HotkeyLayer } from '@vacano/ui/lib'

const CommandPalette = ({ open, onClose }) =>
  open ? (
    <HotkeyLayer onEscape={onClose}>
      <Palette />
    </HotkeyLayer>
  ) : null
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `active` | `boolean` | `true` | Open the layer. With `false` children stay on the parent layer |
| `onEscape` | `() => void` | - | Registers an `Escape` hotkey (description `Close`) inside the layer |
| `children` | `ReactNode` | - | Content whose hotkeys belong to the layer |

## useRegisteredHotkeys

Every hotkey currently registered, for custom help screens. `HotkeysCheatSheet` is built on it.

```tsx
const hotkeys = useRegisteredHotkeys()
// [{ id, keys, description, group, layer, active }]
```

| Field | Type | Description |
|-------|------|-------------|
| `id` | `number` | Registration order |
| `keys` | `HotkeyKeys` | Combination |
| `description` | `string \| undefined` | From options or the component label |
| `group` | `string \| undefined` | From options |
| `layer` | `number` | `0` for the page, higher for overlays |
| `active` | `boolean` | `false` while an overlay above its layer is open |

## Formatting

| Function | Example (macOS) | Example (Windows) |
|----------|-----------------|-------------------|
| `formatHotkey(keys)` → `string[]` | `['⇧', '⌘', 'K']` | `['Ctrl', 'Shift', 'K']` |
| `formatHotkeyLabel(keys)` → `string` | `'⇧⌘K'` | `'Ctrl+Shift+K'` |
| `formatAriaKeyShortcuts(keys)` → `string` | `'Shift+Meta+K'` | `'Control+Shift+K'` |

Modifiers are sorted in platform order (⌃ ⌥ ⇧ ⌘ / Ctrl Alt Shift Win). Symbols come from [`KEY_SYMBOLS`](/lib/constants#key-symbols). `isApplePlatform()` tells which set is used.

## Component support

| Component | `hotkey` does | Hint |
|-----------|---------------|------|
| `Button` | Clicks the button (flashes its pressed state); inactive while `disabled` / `loading` | Inside the button: space reserved, label slides aside and keys fade in on hover / keyboard focus |
| `Tabs` (`TabItem.hotkey`) | Selects the tab | Inside the tab, like Button |
| `MenuButton` | Toggles the menu | None (square icon button); listed in the cheat sheet |
| `Input`, `Textarea`, `Autocomplete`, `Tags`, `DateInput` | Focuses the field | Right edge of the field on hover, hidden while focused |
| `Select`, `DatePicker`, `MultiSelect` | Opens the options / calendar / picker | Before the chevron / at the right edge |
| `Checkbox`, `Toggle`, `Radio` | Toggles / selects (fires `onChange`) | After the label |
| `CheckboxCard`, `ToggleCard`, `RadioCard` | Toggles / selects | Inside the card, at the right |
| `Modal`, `Drawer` | `onClose` + `closeOnEscape` (default) close on Escape | - |

Every component also accepts `hotkeyOptions?: HotkeyComponentOptions` (`description`, `group`, `allowInInputs`). The description defaults to the label: `"Save"` for a button, `"Focus Search"` for an input, `"Open Status"` for a select.

## Related

- [Hotkey](/components/hotkey) - Display a key combination
- [Kbd](/components/kbd) - Display a single key
- [HotkeysCheatSheet](/components/hotkeys-cheat-sheet) - List available shortcuts
- [Button](/components/button) - Most common hotkey target
- [Constants](/lib/constants#key-symbols) - `KEY_SYMBOLS`
