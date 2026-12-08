# Getting Started

Vacano UI is a React component library built with Emotion CSS-in-JS. It provides a set of customizable, accessible components for building modern web applications.

## Features

- **50+ Components** - Form controls, data display, feedback, layout, navigation, and utility components
- **1800+ Icons** - Lucide icon components included
- **TypeScript** - Full TypeScript support with strict typing
- **Emotion CSS-in-JS** - Styled components with transient props
- **Customizable** - All components accept `className` and `classnames` props
- **React 19** - Built for the latest React version

## Quick Start

```bash
# Install the package
pnpm add @vacano/ui @emotion/react @emotion/styled

# or with npm
npm install @vacano/ui @emotion/react @emotion/styled
```

## Basic Usage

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

The library provides three main export points:

| Export | Description |
|--------|-------------|
| `@vacano/ui` | Main components |
| `@vacano/ui/icons` | Lucide icon components |
| `@vacano/ui/lib` | Utilities, hooks, constants, and types |

## Using Icons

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

## Using Utilities

```tsx
import { COLORS, BREAKPOINTS, useHotkey } from '@vacano/ui/lib'

// Access design tokens
console.log(COLORS.black) // '#212529'
console.log(BREAKPOINTS.md) // 768

// Keyboard shortcuts: ⌘K on macOS, Ctrl+K elsewhere (see /lib/hotkeys)
useHotkey(['Mod', 'K'], () => openPalette(), { description: 'Command palette' })
```

## Component Sizes

Most form components support two sizes:

- `default` - Standard size for most use cases
- `compact` - Smaller size for dense UIs

```tsx
<Button size="compact">Compact</Button>
<Button size="default">Default</Button>
```

## Next Steps

- [Installation](/guide/installation) - Detailed installation instructions
- [Components](/components/) - Browse all available components
- [Storybook](/storybook/) - Interactive component playground
