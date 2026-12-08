import { createPortal } from 'react-dom'

import { StyledContainer } from './styled'
import { DrawerProps } from './types'
import { HotkeyLayer, newClassNameGetter } from '../../lib'

const css = newClassNameGetter('drawer')
export const Drawer = ({
  animated,
  children,
  className,
  closeOnEscape = true,
  onClose,
  open,
  position = 'right',
  ref,
  size = '400px',
  ...rest
}: DrawerProps) => {
  if (!open) {
    return null
  }

  return createPortal(
    <HotkeyLayer onEscape={closeOnEscape ? onClose : undefined}>
      <StyledContainer
        {...rest}
        ref={ref}
        className={css('container', className)}
        $animated={Boolean(animated)}
        $position={position}
        $size={size}
      >
        {children}
      </StyledContainer>
    </HotkeyLayer>,
    document.body,
  )
}
