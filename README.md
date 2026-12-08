<p align="center">
  <img src="./assets/logo-with-text.svg" alt="Vacano UI" width="300" />
</p>

<p align="center">
  React component library built with Emotion CSS-in-JS
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-2.1.0-blue" />
  <a href="https://www.npmjs.com/package/@vacano/ui"><img src="https://img.shields.io/npm/v/@vacano/ui" alt="npm version" /></a>
  <a href="https://github.com/vacano-house/vacano-ui/blob/master/LICENSE.md"><img src="https://img.shields.io/npm/l/@vacano/ui" alt="license" /></a>
</p>

<p align="center">
  <a href="https://ui.vacano.io">Documentation</a> ·
  <a href="https://ui.vacano.io/storybook/">Storybook</a> ·
</p>

## Features

- **50+ Components** - Form controls, data display, feedback, layout, navigation, and utility components
- **1800+ Icons** - Lucide icon components included
- **TypeScript** - Full TypeScript support with strict typing
- **Emotion CSS-in-JS** - Styled components with transient props
- **Customizable** - All components accept `className` and `classnames` props
- **Hotkeys** - `hotkey` prop on every interactive component, in-place hints on hover, a global on/off switch and layers for overlays
- **SSR-ready** - Emotion and React stay external: one Emotion instance, styles rendered on the server
- **React 19** - Built for the latest React version

## Installation

```bash
pnpm add @vacano/ui @emotion/react @emotion/styled
```

Optional peers: `react-hook-form` for `@vacano/ui/form`, `yup` for `@vacano/ui/validation`.

Upgrading from 1.x? See the [migration guide](https://ui.vacano.io/guide/migration-v2). New in 2.1: [Calendar, DateInput, BottomSheet](https://ui.vacano.io/guide/whats-new-2-1).

## Quick Start

```tsx
import { Button, Input, Card } from '@vacano/ui'
import { GlobalStyle } from '@vacano/ui'

function App() {
  return (
    <>
      <GlobalStyle />
      <Card>
        <Input label="Email" placeholder="Enter your email" />
        <Button variant="success">Submit</Button>
      </Card>
    </>
  )
}
```

## Package Exports

| Export | Description |
|--------|-------------|
| `@vacano/ui` | Main components |
| `@vacano/ui/icons` | Lucide icon components |
| `@vacano/ui/lib` | Utilities, hotkeys (`HotkeysProvider`, `useHotkey`), constants, and types |
| `@vacano/ui/form` | react-hook-form wrappers (FormInput, FormSelect, etc.) |
| `@vacano/ui/validation` | Yup schema factories (`validation.email()`, …) |

## Hotkeys

```tsx
import { Button, Input } from '@vacano/ui'
import { HotkeysProvider } from '@vacano/ui/lib'

<HotkeysProvider enabled={settings.shortcuts} hints="hover">
  <Button hotkey={['Mod', 'S']} onClick={save}>Save</Button>
  <Input label="Search" hotkey={['/']} />
</HotkeysProvider>
```

`Mod` is ⌘ on macOS and Ctrl elsewhere. Hints appear inside the component on hover; overlays (Modal, Drawer) suspend page shortcuts. See [Hotkeys](https://ui.vacano.io/lib/hotkeys).

## Components

### Form
Autocomplete, Button, Calendar, Checkbox, CheckboxCard, CheckboxGroup, DateInput, DatePicker, FileUpload, Input, MultiSelect, OtpCode, Radio, RadioCard, RadioGroup, Select, Tags, Textarea, Toggle, ToggleCard, ToggleGroup

### Form Wrappers
18 `Form*` components for react-hook-form (`@vacano/ui/form`): FormInput, FormSelect, FormCheckbox, …

### Data Display
Avatar, AvatarGroup, Badge, Card, Chip, DateRange, Hashtag, Heading, Overline, Progress, Skeleton, StepLog, Stat, Tabs, Timeline, User

### Feedback
Alert, EmptyState, Confirmation, Modal, NotifyConfirmation, Drawer, BottomSheet, Notification, PendingScreen, SaveProgress, Spinner, Toastr, Tooltip

### Layout
Container, Divider, ShellScreen, Panel

### Navigation
Accordion, Breadcrumbs, Dropdown, MenuButton, Pagination, Stepper

### Utility
FieldLabel, FieldMessage, GlobalStyle, Hotkey, HotkeysCheatSheet, Kbd, SplitFlapText, FieldRow

## Icons

```tsx
import { Search, User, Settings } from '@vacano/ui/icons'

function Header() {
  return (
    <nav>
      <Search size={20} />
      <User size={20} />
      <Settings size={20} />
    </nav>
  )
}
```

## Requirements

- Node.js >= 22.0.0
- React >= 19.0.0
- @emotion/react >= 11.0.0
- @emotion/styled >= 11.0.0

## Development

```bash
# Install dependencies
pnpm install

# Start Storybook
pnpm storybook

# Build library
pnpm build

# Run tests
pnpm test:run

# Type check
pnpm typecheck

# Lint
pnpm lint
```

## License

MIT
