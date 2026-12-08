import { useImperativeHandle, useRef } from 'react'

import { StyledBox, StyledContainer, StyledDot, StyledInput, StyledLabel } from './styled'
import { RadioProps } from './types'
import { HotkeyHint } from '../shared/hotkey'
import { newClassNameGetter, useHotkey } from '../../lib'

const css = newClassNameGetter('radio')

export const Radio = ({
  checked,
  className,
  classnames,
  disabled,
  hotkey,
  hotkeyOptions,
  label,
  onChange,
  ref,
  variant = 'normal',
  ...rest
}: RadioProps) => {
  const inputRef = useRef<HTMLInputElement>(null)

  useImperativeHandle(ref, () => inputRef.current!, [])

  const hotkeyState = useHotkey(hotkey, () => inputRef.current?.click(), {
    ...hotkeyOptions,
    enabled: !disabled,
    description: hotkeyOptions?.description ?? (typeof label === 'string' ? label : undefined),
  })

  return (
    <StyledContainer
      className={css('container', className)}
      $disabled={Boolean(disabled)}
      $variant={variant}
    >
      <StyledInput
        {...rest}
        ref={inputRef}
        aria-keyshortcuts={rest['aria-keyshortcuts'] ?? hotkeyState.ariaKeyShortcuts}
        type="radio"
        className={css('input', classnames?.input)}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
      />
      <StyledBox
        className={css('box', classnames?.box)}
        $checked={checked}
        $disabled={Boolean(disabled)}
        $variant={variant}
      >
        <StyledDot className={css('dot', classnames?.dot)} $visible={checked} $variant={variant} />
      </StyledBox>
      {label && (
        <StyledLabel className={css('label', classnames?.label)} $variant={variant}>
          {label}
        </StyledLabel>
      )}
      <HotkeyHint hotkey={hotkeyState} reveal="host" />
    </StyledContainer>
  )
}
