import { useImperativeHandle, useRef } from 'react'

import {
  StyledContainer,
  StyledContent,
  StyledDescription,
  StyledInput,
  StyledLabel,
} from './styled'
import { RadioCardProps } from './types'
import { Radio } from '../Radio'
import { HotkeyHint } from '../shared/hotkey'
import { newClassNameGetter, useHotkey } from '../../lib'

const css = newClassNameGetter('radio-card')

export const RadioCard = ({
  checked,
  className,
  classnames,
  description,
  disabled,
  hotkey,
  hotkeyOptions,
  fullWidth = false,
  label,
  onChange,
  ref,
  variant = 'normal',
  ...rest
}: RadioCardProps) => {
  const inputRef = useRef<HTMLInputElement>(null)

  useImperativeHandle(ref, () => inputRef.current!, [])

  const hotkeyState = useHotkey(hotkey, () => inputRef.current?.click(), {
    ...hotkeyOptions,
    enabled: !disabled,
    description: hotkeyOptions?.description ?? label,
  })

  return (
    <StyledContainer
      className={css('container', className)}
      $checked={checked}
      $disabled={Boolean(disabled)}
      $fullWidth={fullWidth}
      $variant={variant}
      data-disabled={disabled}
    >
      <StyledInput
        {...rest}
        ref={inputRef}
        aria-keyshortcuts={rest['aria-keyshortcuts'] ?? hotkeyState.ariaKeyShortcuts}
        type="radio"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
      />
      <Radio
        className={classnames?.radio}
        checked={checked}
        disabled={disabled}
        variant={variant}
        onChange={() => {}}
        tabIndex={-1}
        aria-hidden
      />
      <StyledContent className={css('content', classnames?.content)}>
        <StyledLabel className={css('label', classnames?.label)} $variant={variant}>
          {label}
        </StyledLabel>
        {description && (
          <StyledDescription
            className={css('description', classnames?.description)}
            $variant={variant}
          >
            {description}
          </StyledDescription>
        )}
      </StyledContent>
      <HotkeyHint hotkey={hotkeyState} reveal="host" />
    </StyledContainer>
  )
}
