import { alpha, COLORS } from '../../lib'

/**
 * Shared visual language for every form control in the kit.
 *
 * Text-entry fields (Input, Textarea, Select, DatePicker, Autocomplete, Tags,
 * MultiSelect, OtpCode) use `fieldBoxStyles`: a light hairline border that darkens
 * on hover and turns into an accent border with a soft halo on focus.
 *
 * Discrete controls (Checkbox, Radio, Toggle, *Card, Button, FileUpload) use
 * `controlFocusRing`: a solid 2px keyboard-only ring with a 2px offset.
 */

export type FieldTone = 'normal' | 'error'

type FieldToneTokens = {
  border: { static: string; hover: string; focus: string; disabled: string }
  background: { static: string; disabled: string }
  color: { static: string; disabled: string }
  placeholder: { static: string; disabled: string }
  /** Soft halo drawn around a focused field */
  halo: string
  /** Solid keyboard focus ring for discrete controls */
  ring: string
}

export const FIELD_TOKENS: Record<FieldTone, FieldToneTokens> = {
  normal: {
    border: {
      static: alpha(COLORS.black, 16),
      hover: alpha(COLORS.black, 32),
      focus: COLORS['steel-blue'],
      disabled: alpha(COLORS.black, 8),
    },
    background: {
      static: COLORS.white,
      disabled: alpha(COLORS.black, 4),
    },
    color: {
      static: COLORS.black,
      disabled: alpha(COLORS.black, 45),
    },
    placeholder: {
      static: alpha(COLORS.black, 45),
      disabled: alpha(COLORS.black, 30),
    },
    halo: alpha(COLORS['steel-blue'], 20),
    ring: COLORS['steel-blue'],
  },
  error: {
    border: {
      static: alpha(COLORS.red, 70),
      hover: COLORS.red,
      focus: COLORS.red,
      disabled: alpha(COLORS.red, 25),
    },
    background: {
      static: COLORS.white,
      disabled: alpha(COLORS.red, 4),
    },
    color: {
      static: COLORS.black,
      disabled: alpha(COLORS.black, 45),
    },
    placeholder: {
      static: alpha(COLORS.black, 45),
      disabled: alpha(COLORS.black, 30),
    },
    halo: alpha(COLORS.red, 18),
    ring: COLORS.red,
  },
}

/** Border of small selection controls (checkbox box, radio circle) */
export const CONTROL_BORDER: Record<FieldTone, { static: string; hover: string }> = {
  normal: {
    static: alpha(COLORS.black, 32),
    hover: alpha(COLORS.black, 55),
  },
  error: {
    static: alpha(COLORS.red, 70),
    hover: COLORS.red,
  },
}

export const FIELD_SHADOW = `0 1px 2px ${alpha(COLORS.black, 5)}`

export const FIELD_TRANSITION = `
  border-color 0.15s ease,
  box-shadow 0.15s ease,
  background-color 0.15s ease
`

/** Floating surface of dropdowns, listboxes and calendars attached to a field */
export const DROPDOWN_SURFACE = `
  background-color: ${COLORS.white};
  border: 1px solid ${alpha(COLORS.black, 8)};
  border-radius: 16px;
  box-shadow:
    0 2px 6px ${alpha(COLORS.black, 4)},
    0 12px 32px ${alpha(COLORS.black, 10)};
`

/** Item inside a dropdown surface: inset by 4px, rounded, tinted on hover */
export const DROPDOWN_ITEM = {
  radius: '12px',
  hover: alpha(COLORS.black, 5),
  selected: alpha(COLORS.black, 7),
}

export const getFieldTokens = (tone: FieldTone | undefined): FieldToneTokens => {
  return FIELD_TOKENS[tone ?? 'normal'] ?? FIELD_TOKENS.normal
}

type FieldBoxOptions = {
  tone: FieldTone
  disabled: boolean
  /** Selector that marks the field as focused, e.g. `&:focus` or `&:focus-within` */
  focusSelector: string
  /** Forces the focused look, e.g. while a dropdown is open */
  active?: boolean
}

/**
 * Border, background, hover and focus treatment of a text-entry field box.
 */
export const fieldBoxStyles = ({
  tone,
  disabled,
  focusSelector,
  active = false,
}: FieldBoxOptions): string => {
  const tokens = getFieldTokens(tone)
  const focused = `
    outline: none;
    border-color: ${tokens.border.focus};
    box-shadow: ${FIELD_SHADOW}, 0 0 0 3px ${tokens.halo};
  `

  if (disabled) {
    return `
      border: 1px solid ${tokens.border.disabled};
      background-color: ${tokens.background.disabled};
      box-shadow: none;
      cursor: not-allowed;
    `
  }

  return `
    border: 1px solid ${tokens.border.static};
    background-color: ${tokens.background.static};
    box-shadow: ${FIELD_SHADOW};
    transition: ${FIELD_TRANSITION};

    &:hover {
      border-color: ${tokens.border.hover};
    }

    ${active ? `&, &:hover { ${focused} }` : ''}

    ${focusSelector}, ${focusSelector}:hover {
      ${focused}
    }
  `
}

/**
 * Keyboard focus ring of discrete controls. Pass the selector of the element
 * that should receive the ring.
 */
export const controlFocusRing = (tone: FieldTone = 'normal'): string => `
  outline: 2px solid ${getFieldTokens(tone).ring};
  outline-offset: 2px;
`
