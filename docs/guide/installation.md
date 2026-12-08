# Installation

Upgrading from 1.x? See [Migrating to 2.0](/guide/migration-v2).

## Requirements

- Node.js >= 22.0.0
- React >= 19.0.0
- @emotion/react >= 11.0.0
- @emotion/styled >= 11.0.0

## Package Manager

::: code-group

```bash [pnpm]
pnpm add @vacano/ui @emotion/react @emotion/styled
```

```bash [npm]
npm install @vacano/ui @emotion/react @emotion/styled
```

```bash [yarn]
yarn add @vacano/ui @emotion/react @emotion/styled
```

:::

## Peer Dependencies

Vacano UI requires the following peer dependencies:

| Package | Version | Required | Needed for |
|---------|---------|----------|------------|
| `react` | ^19.0.0 | Yes | Everything |
| `react-dom` | ^19.0.0 | Yes | Everything |
| `@emotion/react` | ^11.0.0 | Yes | Styling, `css` prop |
| `@emotion/styled` | ^11.0.0 | Yes | Component styles |
| `react-hook-form` | ^7.0.0 | Optional | `@vacano/ui/form` |
| `yup` | ^1.0.0 | Optional | `@vacano/ui/validation` |

Emotion, React and the optional peers are never bundled into Vacano UI: your app provides a single copy. That keeps one Emotion cache (so a `CacheProvider` in your app reaches every component, `css` prop included) and lets your bundler pick Emotion's server build, so components render their styles into the HTML during SSR.

`react-hook-form` and `yup` are only needed when you import the entry point that uses them; `@vacano/ui` and `@vacano/ui/lib` work without them.

## Setup

### 1. Configure Emotion

Add the JSX pragma to your build configuration. For Vite:

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react({
      jsxImportSource: '@emotion/react',
    }),
  ],
})
```

### 2. Add GlobalStyle

Wrap your app with the `GlobalStyle` component to apply base styles and the Inter font:

```tsx
import { GlobalStyle } from '@vacano/ui'

function App() {
  return (
    <>
      <GlobalStyle />
      {/* Your app content */}
    </>
  )
}
```

### 3. Hotkeys (optional)

Hotkeys work without setup. Add `HotkeysProvider` to let users turn every shortcut off or to change how hints are shown:

```tsx
import { HotkeysProvider } from '@vacano/ui/lib'

function App() {
  const [shortcuts, setShortcuts] = useState(true)

  return (
    <HotkeysProvider enabled={shortcuts} onEnabledChange={setShortcuts} hints="hover">
      {/* Your app content */}
    </HotkeysProvider>
  )
}
```

See [Hotkeys](/lib/hotkeys).

### 4. TypeScript Configuration

For optimal TypeScript support, ensure your `tsconfig.json` includes:

```json
{
  "compilerOptions": {
    "jsx": "react-jsx",
    "jsxImportSource": "@emotion/react",
    "moduleResolution": "bundler"
  }
}
```

## Import Components

```tsx
// Import components
import { Button, Input, Card, Modal } from '@vacano/ui'

// Import icons
import { Search, User } from '@vacano/ui/icons'

// Import utilities
import { COLORS, BREAKPOINTS, useHotkey } from '@vacano/ui/lib'

// Form wrappers (needs react-hook-form)
import { FormInput } from '@vacano/ui/form'

// Yup schema factories (needs yup)
import { validation } from '@vacano/ui/validation'
```

## Bundle Size

The library supports tree-shaking. Only imported components will be included in your bundle.

```tsx
// Only Button will be bundled
import { Button } from '@vacano/ui'
```

## Icons

Vacano UI includes 1800+ Lucide icons as React components:

```tsx
import { Check, X, Plus, Minus } from '@vacano/ui/icons'

function Controls() {
  return (
    <div>
      <Check size={24} color="green" />
      <X size={24} color="red" />
    </div>
  )
}
```

## Next Steps

- [Getting Started](/guide/getting-started) - Quick start guide
- [Components](/components/) - Browse all components
- [Storybook](/storybook/) - Interactive playground
