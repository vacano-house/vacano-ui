import { VacanoComponentSize } from '../../lib'

export const INPUT_SIZE_PROPS: Record<
  VacanoComponentSize,
  {
    height: string
    padding: string
    radius: string
    /** Horizontal inset of the field content */
    inset: string
    /** Icon size inside the prefix slot */
    prefixSize: string
  }
> = {
  compact: {
    height: '32px',
    padding: '0 10px',
    radius: '14px',
    inset: '10px',
    prefixSize: '16px',
  },
  default: {
    height: '40px',
    padding: '0 14px',
    radius: '16px',
    inset: '14px',
    prefixSize: '18px',
  },
}

/** Space between the prefix and the value: tight for text, wider for icons */
export const INPUT_PREFIX_GAP = {
  text: '4px',
  icon: '8px',
} as const
