# Migrating to 2.0

Version 2.0 rebuilds keyboard shortcuts, fixes how the package is bundled, and unifies the look of every form control. This page lists every breaking change with its replacement, then the behaviour and visual changes that need no code edits.

*Also known as: upgrade guide, breaking changes, changelog 2.0, v1 to v2*

## Checklist

1. Install the new peer dependency: `@emotion/styled`.
2. Move `validation` imports to `@vacano/ui/validation`.
3. Rename hotkey APIs: `keyBindings` → `hotkey`, `useKeyBinding` → `useHotkey`, `KeysBindings` → `Hotkey`, `KeySymbol` → `Kbd`, `getKeySymbols` → `formatHotkey`.
4. Replace `'Meta'` with `'Mod'` in shortcuts that should be ⌘ on macOS and Ctrl on Windows / Linux.
5. Optionally wrap the app in `HotkeysProvider` to get a global on/off switch.

Find everything to change:

```bash
grep -rnE "keyBindings|useKeyBinding|KeysBindings|KeySymbol|getKeySymbols|validation \} from '@vacano/ui(/lib)?'|'Meta'," src
```

## 1. Packaging

### `@emotion/styled` is a peer dependency

It used to be a regular dependency and was bundled into the package, together with `@emotion/react/jsx-runtime` and Emotion internals. Now every Emotion, React, react-hook-form and yup import stays external.

```bash
pnpm add @emotion/styled
```

What this fixes:

- **SSR**: components render their `<style>` tags into the server HTML; before, the bundled browser build of Emotion skipped them and pages were unstyled until hydration.
- **Emotion cache**: one Emotion instance, so a `CacheProvider` in the app reaches every Vacano component, `css` prop included.
- **CommonJS types**: `require` consumers now get `*.d.cts` declarations.

### Validation moved to its own entry point

`yup` is an optional peer, but `validation` was exported from `@vacano/ui` and `@vacano/ui/lib`, so every app had to install yup.

```tsx
// 1.x
import { validation } from '@vacano/ui/lib'
import { validation } from '@vacano/ui'

// 2.0
import { validation } from '@vacano/ui/validation'
```

The API of `validation.*` is unchanged. `@vacano/ui` and `@vacano/ui/lib` no longer need yup.

## 2. Hotkeys

The hotkey system was rewritten. See [Hotkeys](/lib/hotkeys) for the full reference.

### API renames

| 1.x | 2.0 | Notes |
|-----|-----|-------|
| `<Button keyBindings={['Meta', 'S']}>` | `<Button hotkey={['Mod', 'S']}>` | `hotkeyOptions={{ description, group }}` is optional |
| `useKeyBinding(keys, callback)` | `useHotkey(keys, callback, options?)` | Returns `{ active, hint, keys, ariaKeyShortcuts }` |
| `<KeysBindings keys={[…]} variant="dark" />` | `<Hotkey keys={[…]} />` | No `variant`: keycaps tint from the text colour (`currentColor`) |
| `<KeySymbol symbol="⌘" variant="light" />` | `<Kbd>⌘</Kbd>` | Label is `children`; `size?: 'compact' \| 'default'` |
| `getKeySymbols(keys)` | `formatHotkey(keys)` | Modifiers are now sorted in platform order |
| `ButtonClassNames.binding` | removed | The hint is rendered by the button itself |
| `import … from '@vacano/ui/lib'` `hooks` module | `hotkeys` module | `useKeyBinding` no longer exists |

### Use `Mod` instead of `Meta`

`KeyboardEventKey` has a new value, `'Mod'`: ⌘ on macOS / iOS, Ctrl on Windows / Linux. `['Meta', 'S']` on Windows is Win+S (opens system search) and never reaches the page.

```tsx
// 1.x
<Button keyBindings={['Meta', 'S']}>Save</Button>

// 2.0
<Button hotkey={['Mod', 'S']}>Save</Button>
```

Keep `'Meta'` / `'Control'` only when you really need that exact key on every platform.

### Behaviour changes

| Area | 1.x | 2.0 |
|------|-----|-----|
| Typing in a field | Every shortcut fired, e.g. a button with `['Enter']` or `[' ']` fired while typing in a textarea | Shortcuts that would type or edit text are ignored in inputs, textareas, selects and contenteditable. ⌘ / Ctrl / Alt combos, `Escape` and F-keys still fire. Opt back in per hotkey with `allowInInputs` |
| Overlays | Page and modal shortcuts fired together (two `Escape`s both ran) | Modal, Drawer, the Confirmation bar and open Select / DatePicker / Dropdown open a [layer](/lib/hotkeys#layers): only their shortcuts fire until they close |
| Keyboard layouts | Matched `event.key`: ⌘K did nothing on a Cyrillic layout, ⌥K did nothing on macOS | Letters, digits and punctuation also match the physical key |
| Hints | Keys always visible inside the button | Hidden until hover / keyboard focus; the button keeps its width (space is reserved). Configure with `<HotkeysProvider hints="hover" \| "always" \| "never">` |
| Disabled / loading button | Shortcut was swallowed (default prevented) and did nothing | Shortcut is inactive and the key keeps its browser behaviour |
| Feedback | none | The button flashes its pressed state when its shortcut fires |
| Accessibility | none | `aria-keyshortcuts` on every element with a hotkey |
| Key repeat | Ignored | Ignored, and the browser default is still prevented while the key is held |

### Symbol changes (`KEY_SYMBOLS`)

| Key | 1.x (macOS / other) | 2.0 (macOS / other) |
|-----|---------------------|---------------------|
| `Mod` | - | ⌘ / Ctrl |
| `Shift` | ⇧ / ⇧ | ⇧ / Shift |
| `Enter` | Enter / Enter | ↵ / Enter |
| `' '` | ␣ / ␣ | Space / Space |
| `Tab` | ⇥ / ⇥ | ⇥ / Tab |
| `Backspace` | ⌫ / ⌫ | ⌫ / Backspace |
| `Delete` | ⌦ / ⌦ | ⌦ / Del |
| `Home`, `End`, `PageUp`, `PageDown` | arrows on both | arrows / Home, End, PgUp, PgDn |

### New

- `HotkeysProvider` — global on/off (`enabled`, `defaultEnabled`, `onEnabledChange`) and hint mode (`hints`).
- `useHotkeys()` — `{ enabled, setEnabled, toggle, hints, topLayer }` for a "Keyboard shortcuts" setting.
- `HotkeyLayer`, `useRegisteredHotkeys`, `formatHotkeyLabel`, `formatAriaKeyShortcuts`, `isApplePlatform`.
- `HotkeysCheatSheet` component — live list of the shortcuts available right now.
- `hotkey` / `hotkeyOptions` props on `Input`, `Textarea`, `Autocomplete`, `Select`, `DatePicker`, `MultiSelect`, `Tags`, `Checkbox`, `Radio`, `Toggle`, `CheckboxCard`, `RadioCard`, `ToggleCard`, `MenuButton`; `hotkey` on `TabItem`.
- `Modal` and `Drawer`: `onClose` and `closeOnEscape` (default `true`) — Escape closes them.
- `Confirmation` bar: ⌘ / Ctrl + Enter confirms. `NotifyConfirmation`: Escape discards, ⌘ / Ctrl + Enter confirms.

## 3. Form controls: visual changes

No code changes are required; review screenshots of forms.

| Area | 1.x | 2.0 |
|------|-----|-----|
| Field border | 60% black | Light 16% border, darker on hover, white background, subtle shadow |
| Focus | No visible focus on fields | Steel-blue border with a soft halo on Input, Textarea, Select, DatePicker, Autocomplete, Tags, MultiSelect, OtpCode; 2px keyboard focus ring on Checkbox, Radio, Toggle, cards, Button, FileUpload, Tabs, Accordion, StepLog |
| Error state | Red border **and red text** | Red border, red label and message; the entered text keeps the default colour. Chips in Tags / MultiSelect stay gray |
| Tags, MultiSelect | Dashed border, 8px radius, 44px tall | Same as other fields: solid border, 16px radius, 40px tall |
| Dropdown panels | Four different radii and shadows | One surface for Select, Autocomplete, Tags and the DatePicker calendar |
| Checkbox / Radio / Toggle cards | 12px radius | 16px radius, field border colour |
| Input `prefix` | Gray box with a divider | Muted inline text or icon inside the field; clicking it focuses the input. `prefix` now accepts icons in TypeScript (it clashed with the HTML `prefix` attribute); new `classnames.prefix` slot |
| `GlobalStyle` focus ring | `rgba(0, 122, 255, 0.5)` | `COLORS['steel-blue']`, same as the components |

### Keyboard access

- `MultiSelect` trigger is focusable (`role="combobox"`) and opens with Enter, Space or ArrowDown.
- `FileUpload` dropzone opens the file dialog with Enter or Space.

## Related

- [What's new in 2.1](/guide/whats-new-2-1) - Calendar, DateInput, BottomSheet and the rebuilt DatePicker
- [Hotkeys](/lib/hotkeys) - Hotkey system reference
- [Installation](/guide/installation) - Peer dependencies
- [Validation](/lib/validation) - `@vacano/ui/validation`
