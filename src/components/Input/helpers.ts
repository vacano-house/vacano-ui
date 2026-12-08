import { INPUT_SIZE_PROPS } from './constants'
import { VacanoComponentSize } from '../../lib'

export const getInputSizeProps = (size: VacanoComponentSize) => {
  return INPUT_SIZE_PROPS[size] ?? INPUT_SIZE_PROPS['default']
}
