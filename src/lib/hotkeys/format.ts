import { isApplePlatform, sortHotkey } from './matching'
import { HotkeyKeys } from './types'
import { KEY_SYMBOLS } from '../constants'
import { KeyboardEventKey } from '../types'

/**
 * Display symbols of a hotkey for the current platform, modifiers first.
 *
 * ```ts
 * formatHotkey(['Mod', 'Shift', 'K']) // macOS: ['⇧', '⌘', 'K'], Windows: ['Ctrl', 'Shift', 'K']
 * ```
 */
export const formatHotkey = (keys?: HotkeyKeys | null, apple = isApplePlatform()): string[] => {
  if (!keys || keys.length === 0) return []

  return sortHotkey(keys, apple).map((key) => {
    const symbol = KEY_SYMBOLS[key as KeyboardEventKey]
    if (!symbol) return key
    return apple ? symbol.mac : symbol.other
  })
}

/**
 * Value for the `aria-keyshortcuts` attribute, e.g. `Meta+Shift+K`.
 */
export const formatAriaKeyShortcuts = (
  keys?: HotkeyKeys | null,
  apple = isApplePlatform(),
): string | undefined => {
  if (!keys || keys.length === 0) return undefined

  return sortHotkey(keys, apple)
    .map((key) => (key === ' ' ? 'Space' : key))
    .join('+')
}

/**
 * Plain-text label of a hotkey, e.g. `⌘K` on macOS or `Ctrl+K` elsewhere.
 */
export const formatHotkeyLabel = (keys?: HotkeyKeys | null, apple = isApplePlatform()): string => {
  return formatHotkey(keys, apple).join(apple ? '' : '+')
}
