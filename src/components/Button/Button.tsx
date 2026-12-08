import { useImperativeHandle, useMemo, useRef, useState } from 'react'

import { StyledButton, StyledIcon, StyledLabel, StyledLoading } from './styled'
import { ButtonProps } from './types'
import { HotkeyReveal } from '../shared/hotkey'
import { newClassNameGetter, useHotkey } from '../../lib'

const css = newClassNameGetter('button')

/** How long a button shows its pressed state after its hotkey fires */
const HOTKEY_PRESS_MS = 150

export const Button = ({
  children,
  className,
  classnames,
  disabled,
  fullWidth,
  hotkey,
  hotkeyOptions,
  icon,
  loading,
  onClick,
  ref = null,
  size = 'default',
  type = 'button',
  variant = 'normal',
  ...rest
}: ButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [pressed, setPressed] = useState(false)

  useImperativeHandle(ref, () => buttonRef.current!, [])

  const hotkeyState = useHotkey(
    hotkey,
    () => {
      setPressed(true)
      setTimeout(() => setPressed(false), HOTKEY_PRESS_MS)
      buttonRef.current?.click()
    },
    {
      ...hotkeyOptions,
      enabled: !disabled && !loading,
      description: hotkeyOptions?.description ?? children ?? rest['aria-label'] ?? rest.title,
    },
  )

  const computedType = useMemo(() => {
    switch (type) {
      case 'link':
        return 'button'

      default:
        return type
    }
  }, [type])

  return (
    <StyledButton
      {...rest}
      onClick={onClick}
      ref={buttonRef}
      type={computedType}
      disabled={disabled}
      aria-keyshortcuts={rest['aria-keyshortcuts'] ?? hotkeyState.ariaKeyShortcuts}
      data-pressed={pressed || undefined}
      className={css('container', className)}
      $variant={variant}
      $size={size}
      $fullWidth={Boolean(fullWidth)}
      $iconOnly={Boolean(icon) && !children && hotkeyState.hint === null}
    >
      <HotkeyReveal hotkey={hotkeyState} size={size}>
        {loading && <StyledLoading $size={size} />}
        {icon && !loading && <StyledIcon $size={size}>{icon}</StyledIcon>}
        {children && (
          <StyledLabel className={css('label', classnames?.label)}>{children}</StyledLabel>
        )}
      </HotkeyReveal>
    </StyledButton>
  )
}
