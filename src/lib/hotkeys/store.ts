import {
  isEditableTarget,
  isSafeInEditable,
  matchesHotkey,
  ParsedHotkey,
  parseHotkey,
} from './matching'
import {
  HotkeyHintsMode,
  HotkeyKeys,
  HotkeyOptions,
  HotkeyRegistration,
  HotkeySettings,
} from './types'

export const BASE_LAYER = 0

type Entry = {
  id: number
  keys: HotkeyKeys
  parsed: ParsedHotkey
  layer: number
  handler: (event: KeyboardEvent) => void
  options: HotkeyOptions
}

type Listener = () => void

export type RegisterHotkeyInput = {
  keys: HotkeyKeys
  layer: number
  handler: (event: KeyboardEvent) => void
  options?: HotkeyOptions
}

export type HotkeyStore = {
  getSettings: () => HotkeySettings
  subscribeSettings: (listener: Listener) => () => void
  getRegistrations: () => HotkeyRegistration[]
  subscribeRegistrations: (listener: Listener) => () => void
  setEnabled: (enabled: boolean) => void
  setHints: (hints: HotkeyHintsMode) => void
  register: (input: RegisterHotkeyInput) => () => void
  /** Reserves an id for a layer without opening it */
  createLayer: () => number
  /** Puts a layer on top: hotkeys of the layers below stop firing until it closes */
  openLayer: (id: number) => void
  closeLayer: (id: number) => void
  /** Runs the matching hotkey for a keyboard event. Returns `true` when one fired. */
  dispatch: (event: KeyboardEvent) => boolean
}

export type CreateHotkeyStoreOptions = {
  enabled?: boolean
  hints?: HotkeyHintsMode
  /** Attach a `keydown` listener to `window` while hotkeys are registered. Default `true` */
  listen?: boolean
}

export const createHotkeyStore = ({
  enabled = true,
  hints = 'hover',
  listen = true,
}: CreateHotkeyStoreOptions = {}): HotkeyStore => {
  let entries: Entry[] = []
  let layers: number[] = [BASE_LAYER]
  let nextId = 1
  let nextLayer = 1

  let settings: HotkeySettings = { enabled, hints, topLayer: BASE_LAYER }
  let registrations: HotkeyRegistration[] = []

  const settingsListeners = new Set<Listener>()
  const registrationListeners = new Set<Listener>()

  let detach: (() => void) | null = null

  const emitSettings = () => settingsListeners.forEach((listener) => listener())

  const emitRegistrations = () => {
    const topLayer = settings.topLayer
    registrations = entries.map((entry) => ({
      id: entry.id,
      keys: entry.keys,
      description: entry.options.description,
      group: entry.options.group,
      layer: entry.layer,
      active: entry.layer === topLayer,
    }))
    registrationListeners.forEach((listener) => listener())
  }

  const updateSettings = (patch: Partial<HotkeySettings>) => {
    const next = { ...settings, ...patch }
    if (
      next.enabled === settings.enabled &&
      next.hints === settings.hints &&
      next.topLayer === settings.topLayer
    ) {
      return
    }
    settings = next
    emitSettings()
  }

  const dispatch = (event: KeyboardEvent): boolean => {
    if (!settings.enabled) return false
    if (event.defaultPrevented || event.isComposing || event.keyCode === 229) return false

    const editable = isEditableTarget(event.target)
    let match: Entry | null = null

    for (const entry of entries) {
      if (entry.layer !== settings.topLayer) continue
      if (!matchesHotkey(entry.parsed, event)) continue
      if (editable && !entry.options.allowInInputs && !isSafeInEditable(entry.parsed)) continue
      // The most recently registered hotkey wins
      if (!match || entry.id > match.id) match = entry
    }

    if (!match) return false

    if (match.options.preventDefault !== false) {
      event.preventDefault()
    }

    if (event.repeat && !match.options.repeat) {
      return true
    }

    match.handler(event)
    return true
  }

  const ensureListener = () => {
    if (!listen || detach || typeof window === 'undefined') return
    const handleKeyDown = (event: KeyboardEvent) => {
      dispatch(event)
    }
    window.addEventListener('keydown', handleKeyDown)
    detach = () => window.removeEventListener('keydown', handleKeyDown)
  }

  const releaseListener = () => {
    if (entries.length > 0 || !detach) return
    detach()
    detach = null
  }

  return {
    getSettings: () => settings,
    subscribeSettings: (listener) => {
      settingsListeners.add(listener)
      return () => settingsListeners.delete(listener)
    },
    getRegistrations: () => registrations,
    subscribeRegistrations: (listener) => {
      registrationListeners.add(listener)
      return () => registrationListeners.delete(listener)
    },
    setEnabled: (value) => updateSettings({ enabled: value }),
    setHints: (value) => updateSettings({ hints: value }),
    register: ({ keys, layer, handler, options = {} }) => {
      const entry: Entry = {
        id: nextId++,
        keys,
        parsed: parseHotkey(keys),
        layer,
        handler,
        options,
      }
      entries = [...entries, entry]
      ensureListener()
      emitRegistrations()

      return () => {
        entries = entries.filter((item) => item !== entry)
        releaseListener()
        emitRegistrations()
      }
    },
    createLayer: () => nextLayer++,
    openLayer: (id) => {
      if (layers.includes(id)) return
      layers = [...layers, id]
      updateSettings({ topLayer: id })
      emitRegistrations()
    },
    closeLayer: (id) => {
      if (!layers.includes(id)) return
      layers = layers.filter((layer) => layer !== id)
      updateSettings({ topLayer: layers[layers.length - 1] ?? BASE_LAYER })
      emitRegistrations()
    },
    dispatch,
  }
}
