import { StyledKbd } from './styled'
import { KbdProps } from './types'
import { newClassNameGetter } from '../../lib'

const css = newClassNameGetter('kbd')

/**
 * A single keyboard key. For a whole combination use `Hotkey`.
 */
export const Kbd = ({ children, className, ref, size = 'default', ...rest }: KbdProps) => {
  return (
    <StyledKbd {...rest} ref={ref} $size={size} className={css('key', className)}>
      {children}
    </StyledKbd>
  )
}
