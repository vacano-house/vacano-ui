import { CheckboxCardVariant } from './types'
import { FIELD_TOKENS } from '../shared/field'
import { alpha, COLORS, VacanoInteractiveElementState } from '../../lib'

type CheckboxCardVariantProps = {
  border: VacanoInteractiveElementState
  borderChecked: string
  background: VacanoInteractiveElementState
  backgroundChecked: string
  label: VacanoInteractiveElementState
  description: VacanoInteractiveElementState
}

export const CHECKBOX_CARD_VARIANT_PROPS: Record<CheckboxCardVariant, CheckboxCardVariantProps> = {
  normal: {
    border: {
      static: FIELD_TOKENS.normal.border.static,
      hover: FIELD_TOKENS.normal.border.hover,
      active: FIELD_TOKENS.normal.border.hover,
      disabled: FIELD_TOKENS.normal.border.disabled,
    },
    borderChecked: COLORS['black'],
    background: {
      static: COLORS['white'],
      hover: COLORS['white'],
      active: COLORS['white'],
      disabled: alpha(COLORS['black'], 5),
    },
    backgroundChecked: alpha(COLORS['black'], 5),
    label: {
      static: COLORS['black'],
      hover: COLORS['black'],
      active: COLORS['black'],
      disabled: alpha(COLORS['black'], 40),
    },
    description: {
      static: alpha(COLORS['black'], 60),
      hover: alpha(COLORS['black'], 60),
      active: alpha(COLORS['black'], 60),
      disabled: alpha(COLORS['black'], 30),
    },
  },
  error: {
    border: {
      static: FIELD_TOKENS.error.border.static,
      hover: FIELD_TOKENS.error.border.hover,
      active: FIELD_TOKENS.error.border.hover,
      disabled: FIELD_TOKENS.error.border.disabled,
    },
    borderChecked: COLORS['red'],
    background: {
      static: COLORS['white'],
      hover: COLORS['white'],
      active: COLORS['white'],
      disabled: alpha(COLORS['red'], 5),
    },
    backgroundChecked: alpha(COLORS['red'], 5),
    label: {
      static: COLORS['red'],
      hover: COLORS['red'],
      active: COLORS['red'],
      disabled: alpha(COLORS['red'], 40),
    },
    description: {
      static: alpha(COLORS['red'], 70),
      hover: alpha(COLORS['red'], 70),
      active: alpha(COLORS['red'], 70),
      disabled: alpha(COLORS['red'], 40),
    },
  },
}
