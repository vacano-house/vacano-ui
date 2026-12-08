import { HotkeyKeys } from './types'
import { getOperatingSystem } from '../utils/platform'

export type HotkeyModifier = 'Control' | 'Alt' | 'Shift' | 'Meta'

/** Display / aria order of modifiers (Apple HIG: ⌃ ⌥ ⇧ ⌘) */
export const MODIFIER_ORDER: HotkeyModifier[] = ['Control', 'Alt', 'Shift', 'Meta']

const MODIFIERS = new Set<string>(['Mod', ...MODIFIER_ORDER])

export type ParsedHotkey = {
  modifiers: Set<HotkeyModifier>
  /** Main key, normalised: letters upper-case, `' '` for Space */
  key: string | null
}

/** Physical key → layout-independent key, used when `event.key` is not usable */
const CODE_TO_KEY: Record<string, string> = {
  Minus: '-',
  Equal: '=',
  BracketLeft: '[',
  BracketRight: ']',
  Backslash: '\\',
  Semicolon: ';',
  Quote: "'",
  Comma: ',',
  Period: '.',
  Slash: '/',
  Backquote: '`',
  Space: ' ',
}

export const isApplePlatform = (): boolean => {
  const os = getOperatingSystem()
  return os === 'macos' || os === 'ios'
}

export const resolveModifier = (key: string, apple = isApplePlatform()): string => {
  if (key !== 'Mod') return key
  return apple ? 'Meta' : 'Control'
}

const normalizeKey = (key: string): string => {
  return key.length === 1 ? key.toUpperCase() : key
}

export const isModifierKey = (key: string): boolean => MODIFIERS.has(key)

export const parseHotkey = (keys: HotkeyKeys, apple = isApplePlatform()): ParsedHotkey => {
  const modifiers = new Set<HotkeyModifier>()
  let key: string | null = null

  for (const raw of keys) {
    if (isModifierKey(raw)) {
      modifiers.add(resolveModifier(raw, apple) as HotkeyModifier)
    } else {
      key = normalizeKey(raw)
    }
  }

  return { modifiers, key }
}

/**
 * Sorts a hotkey for display: modifiers in platform order, then the main key.
 * `Mod` is resolved to the platform modifier.
 */
export const sortHotkey = (keys: HotkeyKeys, apple = isApplePlatform()): string[] => {
  const parsed = parseHotkey(keys, apple)
  const result: string[] = MODIFIER_ORDER.filter((m) => parsed.modifiers.has(m))
  if (parsed.key) result.push(parsed.key)
  return result
}

const isAsciiPrintable = (key: string) => key.length === 1 && key >= ' ' && key <= '~'

type KeyEventLike = Pick<
  KeyboardEvent,
  'key' | 'code' | 'metaKey' | 'ctrlKey' | 'altKey' | 'shiftKey'
>

/**
 * Keys an event can stand for. `event.key` first; the physical `event.code` is added when
 * the layout or a modifier changed the character: a Cyrillic layout (`л` for K), ⌥ on macOS
 * (`˚` for K) or Shift (`!` for 1).
 */
export const getEventKeys = (event: KeyEventLike): string[] => {
  const keys: string[] = []
  const fromKey = event.key ? normalizeKey(event.key) : ''

  if (fromKey) keys.push(fromKey)

  if (!isAsciiPrintable(event.key ?? '') || event.shiftKey || event.altKey) {
    const code = event.code ?? ''
    let fromCode: string | undefined

    if (/^Key[A-Z]$/.test(code)) fromCode = code.slice(3)
    else if (/^Digit[0-9]$/.test(code)) fromCode = code.slice(5)
    else fromCode = CODE_TO_KEY[code]

    if (fromCode && !keys.includes(fromCode)) keys.push(fromCode)
  }

  return keys
}

export const getEventModifiers = (event: KeyEventLike): Set<HotkeyModifier> => {
  const modifiers = new Set<HotkeyModifier>()
  if (event.ctrlKey) modifiers.add('Control')
  if (event.altKey) modifiers.add('Alt')
  if (event.shiftKey) modifiers.add('Shift')
  if (event.metaKey) modifiers.add('Meta')
  return modifiers
}

export const matchesHotkey = (parsed: ParsedHotkey, event: KeyEventLike): boolean => {
  if (!parsed.key) return false

  const active = getEventModifiers(event)
  if (active.size !== parsed.modifiers.size) return false
  for (const modifier of parsed.modifiers) {
    if (!active.has(modifier)) return false
  }

  return getEventKeys(event).includes(parsed.key)
}

const SAFE_IN_INPUTS = new Set([
  'Escape',
  'F1',
  'F2',
  'F3',
  'F4',
  'F5',
  'F6',
  'F7',
  'F8',
  'F9',
  'F10',
  'F11',
  'F12',
])

/**
 * A hotkey is safe inside a text field when it cannot type or edit text:
 * it uses ⌘ / Ctrl / Alt, or it is Escape / a function key.
 */
export const isSafeInEditable = (parsed: ParsedHotkey): boolean => {
  if (parsed.modifiers.has('Meta') || parsed.modifiers.has('Control')) return true
  if (parsed.modifiers.has('Alt')) return true
  return parsed.key !== null && SAFE_IN_INPUTS.has(parsed.key)
}

const NON_TEXT_INPUT_TYPES = new Set([
  'button',
  'checkbox',
  'color',
  'file',
  'hidden',
  'image',
  'radio',
  'range',
  'reset',
  'submit',
])

export const isEditableTarget = (target: EventTarget | null): boolean => {
  if (!target || typeof (target as HTMLElement).tagName !== 'string') return false
  const element = target as HTMLElement

  if (element.isContentEditable) return true

  switch (element.tagName) {
    case 'TEXTAREA':
    case 'SELECT':
      return true
    case 'INPUT':
      return !NON_TEXT_INPUT_TYPES.has(((element as HTMLInputElement).type || 'text').toLowerCase())
    default:
      return false
  }
}
