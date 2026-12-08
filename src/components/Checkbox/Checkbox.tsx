import { useImperativeHandle, useRef } from 'react'

import { StyledBox, StyledContainer, StyledIcon, StyledInput, StyledLabel } from './styled'
import { CheckboxProps } from './types'
import { HotkeyHint } from '../shared/hotkey'
import { Check, Minus } from '../../icons/Lucide'
import { newClassNameGetter, useHotkey } from '../../lib'

const css = newClassNameGetter('checkbox')

export const Checkbox = ({
  checked,
  className,
  classnames,
  disabled,
  hotkey,
  hotkeyOptions,
  indeterminate = false,
  label,
  onChange,
  ref,
  variant = 'normal',
  ...rest
}: CheckboxProps) => {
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
        type="checkbox"
        className={css('input', classnames?.input)}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
      />
      <StyledBox
        className={css('box', classnames?.box)}
        $checked={checked}
        $disabled={Boolean(disabled)}
        $indeterminate={indeterminate}
        $variant={variant}
      >
        <StyledIcon
          className={css('icon', classnames?.icon)}
          $visible={indeterminate || checked}
          $variant={variant}
        >
          {indeterminate ? <Minus /> : <Check />}
        </StyledIcon>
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
