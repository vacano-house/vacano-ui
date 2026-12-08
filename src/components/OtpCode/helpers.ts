import { OTP_CODE_SIZE_PROPS } from './constants'
import { VacanoComponentSize } from '../../lib'

export const getOtpCodeSizeProps = (size: VacanoComponentSize) => {
  return OTP_CODE_SIZE_PROPS[size] ?? OTP_CODE_SIZE_PROPS['default']
}
