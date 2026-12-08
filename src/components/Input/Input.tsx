import { useImperativeHandle, useRef, type MouseEvent } from 'react'

import {
  StyledInput,
  StyledInputContainer,
  StyledInputWrapper,
  StyledLabel,
  StyledMessage,
  StyledPrefix,
} from './styled'
import { InputProps } from './types'
import { HotkeyHint } from '../shared/hotkey'
import { newClassNameGetter, useHotkey } from '../../lib'

const css = newClassNameGetter('input')

export const Input = ({
  className,
  classnames,
  disabled,
  fullWidth,
  hotkey,
  hotkeyOptions,
  label,
  ref,
  message,
  prefix,
  size = 'default',
  variant = 'normal',
  ...rest
}: InputProps) => {
  const inputRef = useRef<HTMLInputElement>(null)

  useImperativeHandle(ref, () => inputRef.current!, [])

  const hotkeyState = useHotkey(hotkey, () => inputRef.current?.focus(), {
    ...hotkeyOptions,
    enabled: !disabled,
    description: hotkeyOptions?.description ?? (label ? `Focus ${label}` : undefined),
  })

  const hasPrefix = prefix !== undefined && prefix !== null
  const isTextPrefix = typeof prefix === 'string' || typeof prefix === 'number'
  const hasHint = hotkeyState.hint !== null
  const wrapped = hasPrefix || hasHint

  // Clicks on the prefix, the hint or the padding around them put the caret into the input
  const handleWrapperMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    const field = inputRef.current
    if (!field || disabled || e.target === field) return
    e.preventDefault()
    field.focus()
  }

  const input = (
    <StyledInput
      {...rest}
      ref={inputRef}
      disabled={disabled}
      aria-keyshortcuts={rest['aria-keyshortcuts'] ?? hotkeyState.ariaKeyShortcuts}
      $size={size}
      $variant={variant}
      $wrapped={wrapped}
      $disabled={Boolean(disabled)}
      className={css('input', classnames?.input)}
    />
  )

  return (
    <StyledInputContainer className={css('container', className)} $fullWidth={Boolean(fullWidth)}>
      <StyledLabel variant={variant} className={css('label', classnames?.label)}>
        {label}
      </StyledLabel>
      {wrapped ? (
        <StyledInputWrapper
          $size={size}
          $variant={variant}
          $disabled={Boolean(disabled)}
          onMouseDown={handleWrapperMouseDown}
          className={css('field')}
        >
          {hasPrefix && (
            <StyledPrefix
              $size={size}
              $variant={variant}
              $disabled={Boolean(disabled)}
              $textual={isTextPrefix}
              className={css('prefix', classnames?.prefix)}
            >
              {prefix}
            </StyledPrefix>
          )}
          {input}
          <HotkeyHint hotkey={hotkeyState} size={size} reveal="field" />
        </StyledInputWrapper>
      ) : (
        input
      )}
      {message && <StyledMessage variant={variant}>{message}</StyledMessage>}
    </StyledInputContainer>
  )
}
