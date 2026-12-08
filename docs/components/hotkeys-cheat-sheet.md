# HotkeysCheatSheet

Live list of the shortcuts registered in the app, grouped by `group`. It updates as components mount, unmount or open overlays.

*Also known as: keyboard shortcuts dialog, shortcut list, help panel, keymap*

<a href="/storybook/?path=/story/hotkeys-overview--playground" target="_blank">View in Storybook</a>

## When to use

- A "Keyboard shortcuts" dialog, usually opened with `['Shift', '/']` (the `?` key).
- A help sidebar or settings page.

## Import

```tsx
import { HotkeysCheatSheet } from '@vacano/ui'
```

## Usage

```tsx
import { Button, HotkeysCheatSheet, Modal } from '@vacano/ui'

const ShortcutsDialog = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button variant="ghost" hotkey={['Shift', '/']} onClick={() => setOpen(true)}>
        Shortcuts
      </Button>
      <Modal open={open} onClose={() => setOpen(false)}>
        <HotkeysCheatSheet showInactive />
      </Modal>
    </>
  )
}
```

Inside a modal the page's shortcuts are suspended (the modal opens a [layer](/lib/hotkeys#layers)); pass `showInactive` to still list them, dimmed.

## Rules

- Only hotkeys with a `description` are listed. Components fill it from their label; for `useHotkey` pass `description`.
- Duplicates (same keys and description) are listed once.
- Hotkeys without `group` go to `defaultGroup`.
- While hotkeys are globally disabled, `disabledMessage` is shown instead of the list.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `showInactive` | `boolean` | `false` | Also list hotkeys suspended by an open overlay, dimmed |
| `defaultGroup` | `string` | `'General'` | Group for hotkeys registered without `group` |
| `emptyMessage` | `ReactNode` | `'No hotkeys available'` | Shown when nothing is registered |
| `disabledMessage` | `ReactNode` | `'Hotkeys are turned off'` | Shown while hotkeys are globally disabled |
| `className` | `string` | - | CSS class name for the root element |
| `classnames` | `HotkeysCheatSheetClassNames` | - | Custom class names for inner elements |
| `ref` | `Ref<HTMLDivElement>` | - | Ref to the root element |
| `data-test-id` | `string` | - | Test identifier attribute |

### ClassNames

| Key | Description |
|-----|-------------|
| `group` | Group section |
| `title` | Group title |
| `row` | One shortcut row |
| `description` | Action name |
| `keys` | Keys container |

## Related

- [Hotkeys](/lib/hotkeys) - `useRegisteredHotkeys` for a custom list
- [Hotkey](/components/hotkey) - Key combination display
- [Modal](/components/modal) - Typical container
