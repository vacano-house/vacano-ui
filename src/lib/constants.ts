import { keyframes } from '@emotion/react'

import { KeyboardEventKey } from './types'

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const

export const COLORS = {
  black: '#212529',
  white: '#ffffff',
  red: '#C1121F',
  green: '#16a34a',
  yellow: '#ffb703',
  gray: '#e5e7eb',
  'steel-blue': '#0582ca',
  'iron-grey': '#495057',
  'baltic-blue': '#1e6091',
} as const

export const Z_INDEX = {
  dropdown: 100,
  modalOverlay: 1000,
  modal: 1001,
  portalDropdown: 1002,
  confirmation: 1003,
  confirmationBar: 1004,
} as const

export const KEYFRAMES = {
  rotate: keyframes`
    to {
      transform: rotate(1turn);
    }
  `,
  fadeIn: keyframes`
    from { opacity: 0; }
    to { opacity: 1; }
  `,
  fadeOut: keyframes`
    from { opacity: 1; }
    to { opacity: 0; }
  `,
  slideInLeft: keyframes`
    from { transform: translateX(-100%); }
    to { transform: translateX(0); }
  `,
  slideOutLeft: keyframes`
    from { transform: translateX(0); }
    to { transform: translateX(-100%); }
  `,
  slideInRight: keyframes`
    from { transform: translateX(100%); }
    to { transform: translateX(0); }
  `,
  slideOutRight: keyframes`
    from { transform: translateX(0); }
    to { transform: translateX(100%); }
  `,
  slideInTop: keyframes`
    from { transform: translateY(-100%); }
    to { transform: translateY(0); }
  `,
  slideOutTop: keyframes`
    from { transform: translateY(0); }
    to { transform: translateY(-100%); }
  `,
  slideInBottom: keyframes`
    from { transform: translateY(100%); }
    to { transform: translateY(0); }
  `,
  slideOutBottom: keyframes`
    from { transform: translateY(0); }
    to { transform: translateY(100%); }
  `,
  scaleIn: keyframes`
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
  `,
  slideInTopFade: keyframes`
    from { opacity: 0; transform: translateY(-100%); }
    to { opacity: 1; transform: translateY(0); }
  `,
  slideOutTopFade: keyframes`
    from { opacity: 1; transform: translateY(0); }
    to { opacity: 0; transform: translateY(-100%); }
  `,
  slideInBottomFade: keyframes`
    from { opacity: 0; transform: translateY(100%); }
    to { opacity: 1; transform: translateY(0); }
  `,
  slideOutBottomFade: keyframes`
    from { opacity: 1; transform: translateY(0); }
    to { opacity: 0; transform: translateY(100%); }
  `,
}

export const KEY_SYMBOLS: Partial<Record<KeyboardEventKey, { mac: string; other: string }>> = {
  // Modifiers
  Mod: { mac: '⌘', other: 'Ctrl' },
  Meta: { mac: '⌘', other: 'Win' },
  Control: { mac: '⌃', other: 'Ctrl' },
  Alt: { mac: '⌥', other: 'Alt' },
  Shift: { mac: '⇧', other: 'Shift' },

  // Navigation
  ArrowUp: { mac: '↑', other: '↑' },
  ArrowDown: { mac: '↓', other: '↓' },
  ArrowLeft: { mac: '←', other: '←' },
  ArrowRight: { mac: '→', other: '→' },
  Home: { mac: '↖', other: 'Home' },
  End: { mac: '↘', other: 'End' },
  PageUp: { mac: '⇞', other: 'PgUp' },
  PageDown: { mac: '⇟', other: 'PgDn' },

  // Whitespace & Enter
  ' ': { mac: 'Space', other: 'Space' },
  Enter: { mac: '↵', other: 'Enter' },
  Tab: { mac: '⇥', other: 'Tab' },

  // Editing
  Backspace: { mac: '⌫', other: 'Backspace' },
  Delete: { mac: '⌦', other: 'Del' },
  Escape: { mac: 'Esc', other: 'Esc' },
  Insert: { mac: 'Ins', other: 'Ins' },

  // System
  CapsLock: { mac: '⇪', other: 'Caps' },
  NumLock: { mac: '⇭', other: 'NumLk' },
}
