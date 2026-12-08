import { VacanoComponentSize } from '../../lib'

export const DATE_PICKER_SIZE_PROPS: Record<
  VacanoComponentSize,
  {
    height: string
    padding: string
    radius: string
    iconSize: number
  }
> = {
  compact: {
    height: '32px',
    padding: '0 10px',
    radius: '14px',
    iconSize: 16,
  },
  default: {
    height: '40px',
    padding: '0 14px',
    radius: '16px',
    iconSize: 20,
  },
}

export const CALENDAR_CELL_SIZE = 36
export const CALENDAR_GAP = 2
export const CALENDAR_PADDING = 12
