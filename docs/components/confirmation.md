# Confirmation

Confirmation dialog that appears at the bottom center of the screen.

*Also known as: confirm dialog, yes/no dialog, action confirmation, delete confirmation*

<a href="/storybook/?path=/story/components-confirmation--playground" target="_blank">View in Storybook</a>

## When to use

- Simple confirmation before destructive or important actions. Supports async with loading spinner.
- For complex forms in overlays, use Modal.

## Import

```tsx
import { ConfirmationProvider, useConfirmation } from '@vacano/ui'
```

## Setup

Wrap your application with `ConfirmationProvider`:

```tsx
function App() {
  return (
    <ConfirmationProvider>
      <YourApp />
    </ConfirmationProvider>
  )
}
```

## Usage

```tsx
function MyComponent() {
  const { show } = useConfirmation()

  const handleDelete = () => {
    show(
      'Are you sure you want to delete this item?',
      () => console.log('Confirmed!'),
      () => console.log('Cancelled'),
    )
  }

  return <Button onClick={handleDelete}>Delete Item</Button>
}
```

## Custom Labels

```tsx
const { show } = useConfirmation()

show(
  'Discard unsaved changes?',
  () => handleDiscard(),
  () => handleCancel(),
  { confirmLabel: 'Discard', cancelLabel: 'Keep Editing' }
)
```

## Async with Loading

If `onConfirm` returns a Promise, the confirm button will show a loading spinner:

```tsx
const { show } = useConfirmation()

show(
  'Delete this item?',
  async () => {
    await api.deleteItem(id)  // Shows spinner until resolved
  },
  undefined,
  { confirmLabel: 'Delete', cancelLabel: 'Cancel' }
)
```

## Rich Message Content

```tsx
const { show } = useConfirmation()

show(
  <div>
    <strong>Warning!</strong>
    <p>This action cannot be undone.</p>
  </div>,
  handleConfirm,
)
```

## Hook Return

| Property | Type | Description |
|----------|------|-------------|
| `show` | `(message: ReactNode, onConfirm: () => void \| Promise<void>, onCancel?: () => void, options?: ConfirmationOptions) => void` | Show confirmation |
| `hide` | `() => void` | Hide confirmation |

## Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `confirmLabel` | `string` | `'Confirm'` | Confirm button label |
| `cancelLabel` | `string` | `'Cancel'` | Cancel button label |

## Behavior

- **Escape** — Cancel and hide (the Cancel button shows the Esc hint on hover)
- **⌘ / Ctrl + Enter** — Confirm
- **Hotkey layer** — while shown, page hotkeys are suspended (see [Hotkeys](/lib/hotkeys#layers))
- **Loading** — If `onConfirm` returns Promise, shows spinner and disables Cancel
- Only one confirmation can be shown at a time

## Related

- [Modal](/components/modal) - Full overlay dialog
- [Button](/components/button) - Trigger for confirmation actions
