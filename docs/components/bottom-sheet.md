# BottomSheet

Modal sheet that slides up from the bottom edge of the screen, with a grab bar, optional title and close button, a scrollable body and a pinned footer. Closes on Escape, overlay click, close button or a swipe down. Renders via `createPortal` to `document.body`.

*Also known as: bottom drawer, action sheet, mobile sheet, modal sheet, half sheet, swipeable panel*

<a href="/storybook/?path=/story/components-bottomsheet--playground" target="_blank">View in Storybook</a>

## When to use

- Phone layouts: action menus, filters, short forms, pickers (DatePicker / DateInput on narrow screens).
- Any time a dialog should be reachable with the thumb and dismissible with a swipe.
- For a centered dialog on wide screens use Modal; for a side panel use Drawer.
- BottomSheet never looks at the viewport width. Choosing between a sheet and a popup is the caller's job (see [Sheet on phones, popup on desktop](#sheet-on-phones-popup-on-desktop)).

## Import

```tsx
import { BottomSheet } from '@vacano/ui'
import type { BottomSheetClassNames, BottomSheetLabels, BottomSheetProps } from '@vacano/ui'
```

## Usage

`open` is controlled. Pass `onClose` so Escape, the overlay, the close button and the swipe gesture can close the sheet.

```tsx
import { useState } from 'react'
import { BottomSheet, Button } from '@vacano/ui'

export const Example = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open sheet</Button>
      <BottomSheet open={open} onClose={() => setOpen(false)} title="Sheet title">
        <p>Sheet content</p>
      </BottomSheet>
    </>
  )
}
```

## Title and footer

`footer` is pinned below the body and stays visible while the body scrolls. It is a flex row (`gap: 8px`, right-aligned, wraps).

```tsx
<BottomSheet
  open={open}
  onClose={() => setOpen(false)}
  title="Filters"
  footer={
    <>
      <Button variant="system" onClick={() => setOpen(false)}>Cancel</Button>
      <Button onClick={applyFilters}>Apply</Button>
    </>
  }
>
  <CheckboxGroup value={statuses} onChange={setStatuses} options={STATUS_OPTIONS} />
</BottomSheet>
```

## Action menu

```tsx
import { Copy, Edit, Trash2 } from '@vacano/ui/icons'

<BottomSheet open={open} onClose={() => setOpen(false)} title="Invoice #1024">
  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
    <Button variant="transparent" icon={<Edit />} fullWidth onClick={edit}>Edit</Button>
    <Button variant="transparent" icon={<Copy />} fullWidth onClick={duplicate}>Duplicate</Button>
    <Button variant="danger" icon={<Trash2 />} fullWidth onClick={remove}>Delete</Button>
  </div>
</BottomSheet>
```

## Long content and height

The sheet grows with its content up to `maxHeight` (default `'90dvh'`); beyond that the body scrolls (`overflow-y: auto; overscroll-behavior: contain`) while the header and footer stay in place. `fullHeight` makes the sheet `maxHeight` tall even with little content.

```tsx
// Always 70% of the dynamic viewport height
<BottomSheet open={open} onClose={close} title="Terms" maxHeight="70dvh" fullHeight>
  <TermsText />
</BottomSheet>
```

## Form inside

Use `autoFocus` on the field that should receive focus when the sheet opens. Give dropdown-style fields inside the sheet `portalRenderNode={document.body}` so their list is not clipped by the scrolling body (portal dropdowns stack above the sheet).

```tsx
<BottomSheet
  open={open}
  onClose={() => setOpen(false)}
  title="Shipping address"
  footer={
    <>
      <Button variant="system" onClick={() => setOpen(false)}>Cancel</Button>
      <Button onClick={save}>Save</Button>
    </>
  }
>
  <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} fullWidth autoFocus />
  <Select
    label="Country"
    value={country}
    options={COUNTRIES}
    onChange={setCountry}
    portalRenderNode={document.body}
    fullWidth
  />
</BottomSheet>
```

## Sheet on phones, popup on desktop

BottomSheet has no breakpoint logic. Pick the container in the app, e.g. with `window.matchMedia` (767px matches `mediaDown('md')` from `@vacano/ui/lib`):

```tsx
import { useSyncExternalStore, type ReactNode } from 'react'
import { BottomSheet, Modal } from '@vacano/ui'

const PHONE_QUERY = '(max-width: 767px)'

const useMediaQuery = (query: string): boolean =>
  useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => false, // server render: assume desktop
  )

type ResponsiveDialogProps = {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export const ResponsiveDialog = ({ open, onClose, title, children }: ResponsiveDialogProps) => {
  const isPhone = useMediaQuery(PHONE_QUERY)

  if (isPhone) {
    return (
      <BottomSheet open={open} onClose={onClose} title={title}>
        {children}
      </BottomSheet>
    )
  }

  return (
    <Modal open={open} onClose={onClose} aria-label={title}>
      <div style={{ padding: 24 }}>{children}</div>
    </Modal>
  )
}
```

## Closing

| Trigger | Prop that controls it | Notes |
|---------|-----------------------|-------|
| Escape | `closeOnEscape` (default `true`) | Only the top-most overlay closes |
| Click/tap on the dimmed overlay | `closeOnOverlayClick` (default `true`) | The press must start on the overlay; a text selection dragged out of the sheet does not close it |
| Close button in the header | `showCloseButton` (default `true`) | Accessible name from `labels.close` |
| Swipe down on the handle or header | `swipeToClose` (default `true`) | Closes when released past 25% of the sheet height or after a fast downward flick; otherwise the sheet springs back |

Every trigger calls `onClose`; the sheet closes only when the owner sets `open={false}`. Without `onClose` none of them is active: no close button, no swipe, no Escape. The swipe is a gesture shortcut only: keep at least one of the button, Escape or overlay enabled so the sheet can be closed without it.

After `open` turns `false` the sheet stays mounted for its ~200ms exit animation, then unmounts. With `prefers-reduced-motion: reduce` the sheet fades instead of sliding.

## Hotkeys

While open, the sheet is a [hotkey layer](/lib/hotkeys#layers): hotkeys of the page underneath are suspended and only hotkeys of components inside it fire. Pass `onClose` to close it with Escape (`closeOnEscape={false}` turns that off). A Select or other overlay opened inside the sheet takes Escape first.

```tsx
<BottomSheet open={open} onClose={() => setOpen(false)} title="Quick actions">
  <Button hotkey={['Mod', 'Enter']} onClick={apply}>Apply</Button>
</BottomSheet>
```

## Accessibility

- The sheet element has `role="dialog"` and `aria-modal="true"`. It is named by `title` (`aria-labelledby`); without a title pass `aria-label` (or your own `aria-labelledby`).
- On open, focus moves into the sheet: to the sheet element itself (`tabIndex={-1}`), or stays on a child that took it with `autoFocus`.
- Tab and Shift+Tab cycle inside the sheet.
- On close, focus returns to the element that was focused before opening (unless the app moved focus elsewhere meanwhile).
- Page scroll is locked while the sheet is mounted (the previous `body` `overflow` is restored after the last open sheet closes; stacked sheets share one lock).
- The handle is decorative (`aria-hidden`); the close button carries the accessible name `labels.close` (default `'Close'`). Pass translated `labels` in localized apps.
- The body keeps native touch scrolling; only the handle and header use `touch-action: none` for the swipe.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `boolean` | **required** | Shows the sheet. After it turns `false` the sheet stays mounted for the exit animation |
| `onClose` | `() => void` | - | Called by Escape, overlay click, the close button and a swipe down. Without it none of these are active |
| `title` | `ReactNode` | - | Header title (16px / 600). Also names the dialog via `aria-labelledby` |
| `children` | `ReactNode` | - | Scrollable body content |
| `footer` | `ReactNode` | - | Area pinned below the body (actions); stays visible while the body scrolls |
| `closeOnOverlayClick` | `boolean` | `true` | Close on a click/tap on the dimmed overlay. Needs `onClose` |
| `closeOnEscape` | `boolean` | `true` | Close on Escape. Needs `onClose` |
| `swipeToClose` | `boolean` | `true` | Drag the handle or header down to close. Needs `onClose` |
| `showHandle` | `boolean` | `true` | Show the grab bar at the top |
| `showCloseButton` | `boolean` | `true` | Show the close button in the header. Rendered only when `onClose` is set |
| `maxHeight` | `string` | `'90dvh'` | Maximum height of the sheet, any CSS length |
| `fullHeight` | `boolean` | `false` | Make the sheet `maxHeight` tall even with little content |
| `labels` | `BottomSheetLabels` | `{ close: 'Close' }` | Texts of built-in controls: `{ close?: string }` is the close button's `aria-label` |
| `portalRenderNode` | `HTMLElement \| null` | `document.body` | Element the sheet is portaled into |
| `className` | `string` | - | CSS class name applied to the sheet element (same element as `classnames.sheet`) |
| `classnames` | `BottomSheetClassNames` | - | Custom class names for sub-elements |
| `ref` | `Ref<HTMLDivElement>` | - | Ref forwarded to the sheet element (`null` while unmounted) |
| `data-test-id` | `string` | - | Test identifier attribute on the sheet element |

The component also accepts all standard `HTMLDivElement` attributes (except `className` and `title`, which are overridden by the component props). They are applied to the sheet element (`role="dialog"`), e.g. `aria-label`, `id`, `onKeyDown`.

### BottomSheetLabels

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `close` | `string` | `'Close'` | Accessible name of the close button |

### BottomSheetClassNames

| Key | Description |
|-----|-------------|
| `overlay` | Full-screen dimmed backdrop; the sheet is rendered inside it |
| `sheet` | The sheet panel (`role="dialog"`) |
| `handle` | Grab-bar area at the top; the 36x4px pill is drawn with `::before` |
| `header` | Header row holding the title and the close button |
| `title` | Title heading (`h2`) |
| `close` | Close button |
| `body` | Scrollable content area |
| `footer` | Pinned footer area |

## Related

- [Modal](/components/modal) - Centered overlay dialog for wider screens
- [Drawer](/components/drawer) - Slide-out side panel
- [DatePicker](/components/date-picker) - Date selection field; its calendar fits in a BottomSheet on narrow screens
- [DateInput](/components/date-input) - Typed date entry field
