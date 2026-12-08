import { describe, expect, it, vi } from 'vitest'

import { formatAriaKeyShortcuts, formatHotkey, formatHotkeyLabel } from './format'
import {
  getEventKeys,
  isApplePlatform,
  isSafeInEditable,
  matchesHotkey,
  parseHotkey,
} from './matching'
import { createHotkeyStore } from './store'

type FakeEvent = Partial<KeyboardEvent> & { key: string; code: string }

const keyEvent = (init: FakeEvent) => {
  let prevented = false
  return {
    metaKey: false,
    ctrlKey: false,
    altKey: false,
    shiftKey: false,
    repeat: false,
    isComposing: false,
    keyCode: 0,
    target: null,
    ...init,
    get defaultPrevented() {
      return prevented
    },
    preventDefault() {
      prevented = true
    },
  } as unknown as KeyboardEvent
}

const input = (type = 'text') => ({ tagName: 'INPUT', type, isContentEditable: false })

describe('parseHotkey', () => {
  it('resolves Mod to ⌘ on Apple platforms and Ctrl elsewhere', () => {
    expect([...parseHotkey(['Mod', 'S'], true).modifiers]).toEqual(['Meta'])
    expect([...parseHotkey(['Mod', 'S'], false).modifiers]).toEqual(['Control'])
  })

  it('normalises the main key', () => {
    expect(parseHotkey(['Shift', 'k' as never]).key).toBe('K')
    expect(parseHotkey([' ']).key).toBe(' ')
  })
})

describe('getEventKeys', () => {
  it('uses event.key for Latin layouts', () => {
    expect(getEventKeys(keyEvent({ key: 'k', code: 'KeyK' }))).toEqual(['K'])
  })

  it('falls back to the physical key on a Cyrillic layout', () => {
    expect(getEventKeys(keyEvent({ key: 'л', code: 'KeyK' }))).toEqual(['Л', 'K'])
  })

  it('falls back to the physical key when ⌥ changes the character', () => {
    expect(getEventKeys(keyEvent({ key: '˚', code: 'KeyK', altKey: true }))).toContain('K')
  })

  it('maps shifted digits and punctuation', () => {
    expect(getEventKeys(keyEvent({ key: '!', code: 'Digit1', shiftKey: true }))).toContain('1')
    expect(getEventKeys(keyEvent({ key: '?', code: 'Slash', shiftKey: true }))).toContain('/')
  })
})

describe('matchesHotkey', () => {
  const save = parseHotkey(['Mod', 'S'], true)

  it('matches the exact modifier set', () => {
    expect(matchesHotkey(save, keyEvent({ key: 's', code: 'KeyS', metaKey: true }))).toBe(true)
    expect(
      matchesHotkey(save, keyEvent({ key: 's', code: 'KeyS', metaKey: true, shiftKey: true })),
    ).toBe(false)
    expect(matchesHotkey(save, keyEvent({ key: 's', code: 'KeyS' }))).toBe(false)
  })

  it('matches ⌘K on a Russian layout', () => {
    const palette = parseHotkey(['Mod', 'K'], true)
    expect(matchesHotkey(palette, keyEvent({ key: 'л', code: 'KeyK', metaKey: true }))).toBe(true)
  })
})

describe('isSafeInEditable', () => {
  it('allows modifier combos, Escape and function keys', () => {
    expect(isSafeInEditable(parseHotkey(['Mod', 'Enter']))).toBe(true)
    expect(isSafeInEditable(parseHotkey(['Escape']))).toBe(true)
    expect(isSafeInEditable(parseHotkey(['F2']))).toBe(true)
  })

  it('blocks keys that type or edit text', () => {
    expect(isSafeInEditable(parseHotkey(['Enter']))).toBe(false)
    expect(isSafeInEditable(parseHotkey([' ']))).toBe(false)
    expect(isSafeInEditable(parseHotkey(['Shift', 'A']))).toBe(false)
  })
})

describe('format', () => {
  it('orders modifiers per platform', () => {
    expect(formatHotkey(['Mod', 'Shift', 'K'], true)).toEqual(['⇧', '⌘', 'K'])
    expect(formatHotkey(['Mod', 'Shift', 'K'], false)).toEqual(['Ctrl', 'Shift', 'K'])
  })

  it('builds aria-keyshortcuts and plain labels', () => {
    expect(formatAriaKeyShortcuts(['Mod', ' '], true)).toBe('Meta+Space')
    expect(formatHotkeyLabel(['Mod', 'K'], true)).toBe('⌘K')
    expect(formatHotkeyLabel(['Mod', 'K'], false)).toBe('Ctrl+K')
  })
})

describe('createHotkeyStore', () => {
  const create = () => createHotkeyStore({ listen: false })

  it('fires the matching handler and prevents the default action', () => {
    const store = create()
    const handler = vi.fn()
    store.register({ keys: ['Escape'], layer: 0, handler })

    const event = keyEvent({ key: 'Escape', code: 'Escape' })
    expect(store.dispatch(event)).toBe(true)
    expect(handler).toHaveBeenCalledTimes(1)
    expect(event.defaultPrevented).toBe(true)
  })

  it('does nothing while globally disabled', () => {
    const store = create()
    const handler = vi.fn()
    store.register({ keys: ['Escape'], layer: 0, handler })
    store.setEnabled(false)

    expect(store.dispatch(keyEvent({ key: 'Escape', code: 'Escape' }))).toBe(false)
    expect(handler).not.toHaveBeenCalled()
  })

  it('ignores typing keys inside text fields unless allowed', () => {
    const store = create()
    const plain = vi.fn()
    const allowed = vi.fn()
    store.register({ keys: ['Enter'], layer: 0, handler: plain })
    store.register({ keys: ['/'], layer: 0, handler: allowed, options: { allowInInputs: true } })

    store.dispatch(keyEvent({ key: 'Enter', code: 'Enter', target: input() as never }))
    store.dispatch(keyEvent({ key: '/', code: 'Slash', target: input() as never }))

    expect(plain).not.toHaveBeenCalled()
    expect(allowed).toHaveBeenCalledTimes(1)
  })

  it('still fires typing keys on checkboxes and buttons', () => {
    const store = create()
    const handler = vi.fn()
    store.register({ keys: ['Enter'], layer: 0, handler })

    store.dispatch(keyEvent({ key: 'Enter', code: 'Enter', target: input('checkbox') as never }))
    expect(handler).toHaveBeenCalledTimes(1)
  })

  it('suspends lower layers while a layer is open', () => {
    const store = create()
    const page = vi.fn()
    const modal = vi.fn()
    const layer = store.createLayer()
    store.register({ keys: ['Escape'], layer: 0, handler: page })
    store.register({ keys: ['Escape'], layer, handler: modal })

    store.openLayer(layer)
    store.dispatch(keyEvent({ key: 'Escape', code: 'Escape' }))
    expect(modal).toHaveBeenCalledTimes(1)
    expect(page).not.toHaveBeenCalled()

    store.closeLayer(layer)
    store.dispatch(keyEvent({ key: 'Escape', code: 'Escape' }))
    expect(page).toHaveBeenCalledTimes(1)
  })

  it('lets the most recently registered duplicate win', () => {
    const store = create()
    const first = vi.fn()
    const second = vi.fn()
    store.register({ keys: ['Mod', 'K'], layer: 0, handler: first })
    store.register({ keys: ['Mod', 'K'], layer: 0, handler: second })

    const mod = isApplePlatform() ? { metaKey: true } : { ctrlKey: true }
    store.dispatch(keyEvent({ key: 'k', code: 'KeyK', ...mod }))
    expect(first).not.toHaveBeenCalled()
    expect(second).toHaveBeenCalledTimes(1)

    // Mod resolves to one modifier only, so ⌘+Ctrl+K matches nothing
    store.dispatch(keyEvent({ key: 'k', code: 'KeyK', metaKey: true, ctrlKey: true }))
    expect(second).toHaveBeenCalledTimes(1)
  })

  it('skips auto-repeat and events already handled by a component', () => {
    const store = create()
    const handler = vi.fn()
    store.register({ keys: ['ArrowDown'], layer: 0, handler })

    store.dispatch(keyEvent({ key: 'ArrowDown', code: 'ArrowDown', repeat: true }))
    const handled = keyEvent({ key: 'ArrowDown', code: 'ArrowDown' })
    handled.preventDefault()
    store.dispatch(handled)

    expect(handler).not.toHaveBeenCalled()
  })

  it('lists registrations with their layer state', () => {
    const store = create()
    const layer = store.createLayer()
    const off = store.register({
      keys: ['Mod', 'S'],
      layer: 0,
      handler: () => {},
      options: { description: 'Save' },
    })
    store.openLayer(layer)

    expect(store.getRegistrations()).toEqual([
      expect.objectContaining({ keys: ['Mod', 'S'], description: 'Save', active: false }),
    ])

    off()
    expect(store.getRegistrations()).toEqual([])
  })
})
