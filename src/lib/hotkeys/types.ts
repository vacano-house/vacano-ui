import { KeyboardEventKey } from '../types'

/**
 * A key combination: any number of modifiers plus one main key, e.g. `['Mod', 'S']`.
 * `Mod` resolves to ⌘ on macOS / iOS and to Ctrl on every other platform.
 */
export type HotkeyKeys = KeyboardEventKey[]

/**
 * How hotkey hints are shown inside components:
 * - `hover`: on pointer hover and keyboard focus (default)
 * - `always`: permanently visible
 * - `never`: hidden, hotkeys still work
 */
export type HotkeyHintsMode = 'hover' | 'always' | 'never'

export type HotkeyOptions = {
  /** Turn this hotkey off without unmounting the component. Default `true` */
  enabled?: boolean
  /**
   * Fire while focus is in a text field. By default, hotkeys that would type a character
   * (no ⌘ / Ctrl / Alt) are ignored inside inputs, textareas and contenteditable elements.
   * `Escape` and `F1`–`F12` always pass.
   */
  allowInInputs?: boolean
  /** Call `preventDefault()` on the matched event. Default `true` */
  preventDefault?: boolean
  /** Fire again while the key is held down. Default `false` */
  repeat?: boolean
  /** Human-readable action name, listed by `HotkeysCheatSheet` */
  description?: string
  /** Section in `HotkeysCheatSheet` */
  group?: string
}

/** A registered hotkey, as exposed by `useRegisteredHotkeys` */
export type HotkeyRegistration = {
  id: number
  keys: HotkeyKeys
  description?: string
  group?: string
  /** Layer the hotkey belongs to: `0` is the page, overlays open higher layers */
  layer: number
  /** `false` while an overlay above its layer is open */
  active: boolean
}

export type HotkeySettings = {
  enabled: boolean
  hints: HotkeyHintsMode
  /** Id of the top-most open layer; only its hotkeys fire */
  topLayer: number
}

/** Options a component forwards to its own hotkey */
export type HotkeyComponentOptions = Pick<HotkeyOptions, 'allowInInputs' | 'description' | 'group'>
