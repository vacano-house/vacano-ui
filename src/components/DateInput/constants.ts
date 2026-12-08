import { VacanoComponentSize } from '../../lib'

export const DEFAULT_DATE_INPUT_LABELS = {
  openCalendar: 'Open calendar',
  invalidDate: 'Enter a valid date',
  outOfRange: 'This date is not available',
  sheetTitle: 'Select date',
  close: 'Close',
} as const

export const DATE_INPUT_SIZE_PROPS: Record<
  VacanoComponentSize,
  { height: string; radius: string; inset: string; icon: number; button: string }
> = {
  compact: { height: '32px', radius: '14px', inset: '10px', icon: 16, button: '24px' },
  default: { height: '40px', radius: '16px', inset: '14px', icon: 18, button: '28px' },
}
