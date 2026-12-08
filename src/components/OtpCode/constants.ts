import { VacanoComponentSize } from '../../lib'

export const OTP_CODE_SIZE_PROPS: Record<
  VacanoComponentSize,
  {
    width: string
    height: string
    fontSize: string
    radius: string
    gap: string
  }
> = {
  compact: {
    width: '36px',
    height: '40px',
    fontSize: '16px',
    radius: '10px',
    gap: '8px',
  },
  default: {
    width: '44px',
    height: '52px',
    fontSize: '20px',
    radius: '12px',
    gap: '10px',
  },
}
