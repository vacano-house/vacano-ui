import { VacanoComponentSize } from '../../lib'

export const OPTION_HEIGHT = 40
export const OPTION_GAP = 2
export const DROPDOWN_PADDING = 4

export const SELECT_SIZE_PROPS: Record<
  VacanoComponentSize,
  {
    height: string
    padding: string
    radius: string
  }
> = {
  compact: {
    height: '32px',
    padding: '0 10px',
    radius: '14px',
  },
  default: {
    height: '40px',
    padding: '0 14px',
    radius: '16px',
  },
}
