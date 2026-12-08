# Kbd

A single keyboard key rendered as a keycap (`<kbd>`). The keycap tints from the surrounding text colour, so it reads well in body text, on dark surfaces and inside coloured buttons.

*Also known as: key, keycap, keyboard key, key symbol*

<a href="/storybook/?path=/story/components-kbd--playground" target="_blank">View in Storybook</a>

## When to use

- Mentioning one key in text: "Press <kbd>Esc</kbd> to close".
- For a combination with modifiers use [Hotkey](/components/hotkey), which also resolves platform symbols (`Mod` → ⌘ / Ctrl).

## Import

```tsx
import { Kbd } from '@vacano/ui'
```

## Usage

```tsx
<p>
  Press <Kbd>Esc</Kbd> to close the dialog.
</p>
```

## Sizes

```tsx
<Kbd size="compact">K</Kbd> {/* 16px, used inside compact buttons */}
<Kbd>K</Kbd>                {/* 18px */}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | - | Key label, e.g. `⌘`, `K`, `Esc` |
| `size` | `'compact' \| 'default'` | `'default'` | Keycap height: 16px or 18px |
| `className` | `string` | - | CSS class name for the root element |
| `ref` | `Ref<HTMLElement>` | - | Ref to the `<kbd>` element |
| `data-test-id` | `string` | - | Test identifier attribute |

All standard HTML attributes are also supported.

### ClassNames

| Key | Description |
|-----|-------------|
| root (`vacano_kbd_key`) | The keycap element |

The colour comes from `currentColor`: set `color` on a parent to change it.

## Related

- [Hotkey](/components/hotkey) - Key combination with platform symbols
- [Hotkeys](/lib/hotkeys) - Hotkey system
