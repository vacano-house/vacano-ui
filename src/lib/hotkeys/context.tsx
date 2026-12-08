import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'

import { formatAriaKeyShortcuts } from './format'
import { BASE_LAYER, createHotkeyStore, HotkeyStore } from './store'
import {
  HotkeyHintsMode,
  HotkeyKeys,
  HotkeyOptions,
  HotkeyRegistration,
  HotkeySettings,
} from './types'

type HotkeysContextValue = {
  store: HotkeyStore
  setEnabled: (enabled: boolean) => void
}

/** Store used when the app renders no `HotkeysProvider`: hotkeys work, hints on hover */
const defaultStore = createHotkeyStore()

const HotkeysContext = createContext<HotkeysContextValue>({
  store: defaultStore,
  setEnabled: defaultStore.setEnabled,
})

const HotkeyLayerContext = createContext<number>(BASE_LAYER)

export type HotkeysProviderProps = {
  children?: ReactNode
  /** Controlled on/off switch for every hotkey in the subtree */
  enabled?: boolean
  /** Initial state when `enabled` is not controlled. Default `true` */
  defaultEnabled?: boolean
  /** Called by `useHotkeys().setEnabled` / `toggle` */
  onEnabledChange?: (enabled: boolean) => void
  /** How components show their hotkey hints. Default `'hover'` */
  hints?: HotkeyHintsMode
}

/**
 * Global switch and settings for hotkeys. Optional: without it hotkeys are enabled and
 * hints appear on hover.
 */
export const HotkeysProvider = ({
  children,
  enabled,
  defaultEnabled = true,
  onEnabledChange,
  hints = 'hover',
}: HotkeysProviderProps) => {
  const [store] = useState(() => createHotkeyStore({ enabled: enabled ?? defaultEnabled, hints }))
  const controlled = enabled !== undefined

  useLayoutEffect(() => {
    if (controlled) store.setEnabled(enabled)
  }, [controlled, enabled, store])

  useLayoutEffect(() => {
    store.setHints(hints)
  }, [hints, store])

  const setEnabled = useCallback(
    (value: boolean) => {
      if (!controlled) store.setEnabled(value)
      onEnabledChange?.(value)
    },
    [controlled, onEnabledChange, store],
  )

  const value = useMemo(() => ({ store, setEnabled }), [store, setEnabled])

  return <HotkeysContext.Provider value={value}>{children}</HotkeysContext.Provider>
}

export type HotkeyLayerProps = {
  children?: ReactNode
  /** Rendered layers suspend the hotkeys of everything below. Default `true` */
  active?: boolean
  /** Shortcut for an `Escape` hotkey inside the layer, e.g. to close a modal */
  onEscape?: () => void
}

/**
 * Opens a hotkey layer for its subtree. While it is mounted and `active`, only hotkeys
 * registered inside it fire; page hotkeys below are suspended. Modal, Drawer and the
 * confirmation bars open a layer automatically.
 */
export const HotkeyLayer = ({ children, active = true, onEscape }: HotkeyLayerProps) => {
  const { store } = useContext(HotkeysContext)
  const parent = useContext(HotkeyLayerContext)
  const [id] = useState(() => store.createLayer())

  useLayoutEffect(() => {
    if (!active) return
    store.openLayer(id)
    return () => store.closeLayer(id)
  }, [active, id, store])

  return (
    <HotkeyLayerContext.Provider value={active ? id : parent}>
      {active && onEscape && <LayerEscape onEscape={onEscape} />}
      {children}
    </HotkeyLayerContext.Provider>
  )
}

const LayerEscape = ({ onEscape }: { onEscape: () => void }) => {
  useHotkey(['Escape'], onEscape, { description: 'Close' })
  return null
}

export const useHotkeysStore = () => useContext(HotkeysContext).store

export const useHotkeySettings = (): HotkeySettings => {
  const store = useHotkeysStore()
  return useSyncExternalStore(store.subscribeSettings, store.getSettings, store.getSettings)
}

export type UseHotkeysResult = HotkeySettings & {
  setEnabled: (enabled: boolean) => void
  toggle: () => void
}

/** Reads and switches the global hotkey state */
export const useHotkeys = (): UseHotkeysResult => {
  const { setEnabled } = useContext(HotkeysContext)
  const settings = useHotkeySettings()

  const toggle = useCallback(() => setEnabled(!settings.enabled), [setEnabled, settings.enabled])

  return { ...settings, setEnabled, toggle }
}

/** Every hotkey currently registered in the app, for cheat sheets and help screens */
export const useRegisteredHotkeys = (): HotkeyRegistration[] => {
  const store = useHotkeysStore()
  return useSyncExternalStore(
    store.subscribeRegistrations,
    store.getRegistrations,
    store.getRegistrations,
  )
}

/**
 * Registers a hotkey in the nearest store for the lifetime of the component.
 * Returns whether a registration is requested (keys present and `enabled !== false`).
 */
const useHotkeyRegistration = (
  keys: HotkeyKeys | null | undefined,
  handler: (event: KeyboardEvent) => void,
  layer: number,
  options: HotkeyOptions,
): boolean => {
  const store = useHotkeysStore()
  const handlerRef = useRef(handler)

  useEffect(() => {
    handlerRef.current = handler
  })

  // Re-register only when the combination itself changes, not on every new array
  const signature = keys && keys.length > 0 ? JSON.stringify(keys) : ''
  const enabled = options.enabled !== false && signature !== ''
  const { allowInInputs, preventDefault, repeat, description, group } = options

  useEffect(() => {
    if (!enabled) return

    return store.register({
      keys: JSON.parse(signature) as HotkeyKeys,
      layer,
      handler: (event) => handlerRef.current(event),
      options: { allowInInputs, preventDefault, repeat, description, group },
    })
  }, [store, layer, signature, enabled, allowInInputs, preventDefault, repeat, description, group])

  return enabled
}

export type UseHotkeyResult = {
  /** The hotkey is registered, globally enabled and on the top layer: pressing it fires */
  active: boolean
  /**
   * How the component should render its hint, `null` for no hint at all.
   * `'idle'` keeps the hint's space but never reveals it (e.g. a disabled button), so the
   * component does not change size when it gets disabled.
   */
  hint: HotkeyHintsMode | 'idle' | null
  /** Keys to display; empty when `hint` is `null` */
  keys: HotkeyKeys
  /** Value for `aria-keyshortcuts`; set only while `active` */
  ariaKeyShortcuts: string | undefined
}

/**
 * Binds a key combination to a callback for the lifetime of the component.
 *
 * ```tsx
 * useHotkey(['Mod', 'S'], save, { description: 'Save' })
 * ```
 */
export const useHotkey = (
  keys: HotkeyKeys | null | undefined,
  handler: (event: KeyboardEvent) => void,
  options: HotkeyOptions = {},
): UseHotkeyResult => {
  const layer = useContext(HotkeyLayerContext)
  const settings = useHotkeySettings()
  const registered = useHotkeyRegistration(keys, handler, layer, options)

  const hasKeys = Boolean(keys && keys.length > 0)
  const active = registered && settings.enabled && settings.topLayer === layer
  const showHint = hasKeys && settings.enabled && settings.hints !== 'never'

  let hint: UseHotkeyResult['hint'] = null
  if (showHint) hint = active ? settings.hints : 'idle'

  return {
    active,
    hint,
    keys: showHint && keys ? keys : [],
    ariaKeyShortcuts: active ? formatAriaKeyShortcuts(keys) : undefined,
  }
}
