import { VacanoComponentSize } from '../../lib'

export const KBD_SIZE_PROPS: Record<
  VacanoComponentSize,
  { height: string; minWidth: string; padding: string; fontSize: string; radius: string }
> = {
  compact: {
    height: '16px',
    minWidth: '16px',
    padding: '0 3px',
    fontSize: '10px',
    radius: '4px',
  },
  default: {
    height: '18px',
    minWidth: '18px',
    padding: '0 4px',
    fontSize: '11px',
    radius: '5px',
  },
}
