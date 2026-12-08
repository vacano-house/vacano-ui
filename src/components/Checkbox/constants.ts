import { CheckboxVariant } from './types'
import { CONTROL_BORDER } from '../shared/field'
import { COLORS } from '../../lib'

export const CHECKBOX_VARIANT_PROPS: Record<
  CheckboxVariant,
  {
    box: {
      border: string
      borderHover: string
      borderChecked: string
      background: string
      backgroundChecked: string
    }
    label: string
    icon: string
  }
> = {
  normal: {
    box: {
      border: CONTROL_BORDER.normal.static,
      borderHover: CONTROL_BORDER.normal.hover,
      borderChecked: COLORS['black'],
      background: COLORS['white'],
      backgroundChecked: COLORS['black'],
    },
    label: COLORS['black'],
    icon: COLORS['white'],
  },
  error: {
    box: {
      border: CONTROL_BORDER.error.static,
      borderHover: CONTROL_BORDER.error.hover,
      borderChecked: COLORS['red'],
      background: COLORS['white'],
      backgroundChecked: COLORS['red'],
    },
    label: COLORS['red'],
    icon: COLORS['white'],
  },
}
