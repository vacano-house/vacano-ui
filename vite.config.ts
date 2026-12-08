import { copyFileSync, existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

const ENTRIES = {
  index: 'src/index.ts',
  icons: 'src/icons/Lucide/index.ts',
  lib: 'src/lib/index.ts',
  form: 'src/form/index.ts',
  validation: 'src/validation.ts',
}

const pkg = JSON.parse(readFileSync(resolve(__dirname, 'package.json'), 'utf-8')) as {
  dependencies?: Record<string, string>
  peerDependencies?: Record<string, string>
}

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * Every dependency and peer dependency stays external, including subpath imports
 * (`@emotion/react/jsx-runtime`, `react-dom/client`). Plain strings only match exactly,
 * which used to bundle @emotion/styled, @emotion/react/jsx-runtime and their internals.
 */
const external = [
  ...Object.keys(pkg.dependencies ?? {}),
  ...Object.keys(pkg.peerDependencies ?? {}),
].map((name) => new RegExp(`^${escapeRegExp(name)}($|/)`))

export default defineConfig({
  plugins: [
    react({
      jsxImportSource: '@emotion/react',
    }),
    dts({
      include: ['src'],
      exclude: ['src/**/*.test.ts', 'src/**/*.test.tsx', 'src/**/*.stories.tsx'],
      rollupTypes: true,
      // package.json points `require` consumers at *.d.cts: emit them next to *.d.ts
      afterBuild: () => {
        for (const name of Object.keys(ENTRIES)) {
          const source = resolve(__dirname, `dist/${name}.d.ts`)
          if (existsSync(source)) copyFileSync(source, resolve(__dirname, `dist/${name}.d.cts`))
        }
      },
    }),
  ],
  build: {
    lib: {
      entry: Object.fromEntries(
        Object.entries(ENTRIES).map(([name, path]) => [name, resolve(__dirname, path)]),
      ),
      formats: ['es', 'cjs'],
    },
    rollupOptions: {
      external,
      output: {
        // CJS output: read `.default` of transpiled-ESM dependencies (@emotion/styled exposes
        // `exports.default`), the way TypeScript's esModuleInterop does
        interop: 'auto',
      },
    },
    sourcemap: true,
    minify: 'esbuild',
  },
})
