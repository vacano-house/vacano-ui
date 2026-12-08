import { RadioVariant } from './types'
import { CONTROL_BORDER } from '../shared/field'
import { COLORS } from '../../lib'

export const RADIO_VARIANT_PROPS: Record<
  RadioVariant,
  {
    box: {
      border: string
      borderHover: string
      borderChecked: string
      background: string
      backgroundChecked: string
    }
    dot: string
    label: string
  }
> = {
  normal: {
    box: {
      border: CONTROL_BORDER.normal.static,
      borderHover: CONTROL_BORDER.normal.hover,
      borderChecked: COLORS['black'],
      background: COLORS['white'],
      backgroundChecked: COLORS['white'],
    },
    dot: COLORS['black'],
    label: COLORS['black'],
  },
  error: {
    box: {
      border: CONTROL_BORDER.error.static,
      borderHover: CONTROL_BORDER.error.hover,
      borderChecked: COLORS['red'],
      background: COLORS['white'],
      backgroundChecked: COLORS['white'],
    },
    dot: COLORS['red'],
    label: COLORS['red'],
  },
}
