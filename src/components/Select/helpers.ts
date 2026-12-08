import { SELECT_SIZE_PROPS } from './constants'
import { VacanoComponentSize } from '../../lib'

export const getSelectSizeProps = (size: VacanoComponentSize) => {
  return SELECT_SIZE_PROPS[size] ?? SELECT_SIZE_PROPS['default']
}
