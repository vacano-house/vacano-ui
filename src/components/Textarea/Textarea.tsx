import { useImperativeHandle, useRef } from 'react'

import {
  StyledContainer,
  StyledCounter,
  StyledFooter,
  StyledLabel,
  StyledMessage,
  StyledTextarea,
  StyledTextareaField,
  StyledTextareaHint,
} from './styled'
import { TextareaProps } from './types'
import { newClassNameGetter, useHotkey } from '../../lib'

const css = newClassNameGetter('textarea')

export const Textarea = ({
  className,
  classnames,
  count,
  disabled,
  fullWidth,
  hotkey,
  hotkeyOptions,
  label,
  message,
  ref,
  value,
  variant = 'normal',
  rows = 4,
  ...rest
}: TextareaProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useImperativeHandle(ref, () => textareaRef.current!, [])

  const hotkeyState = useHotkey(hotkey, () => textareaRef.current?.focus(), {
    ...hotkeyOptions,
    enabled: !disabled,
    description: hotkeyOptions?.description ?? (label ? `Focus ${label}` : undefined),
  })

  const length = typeof value === 'string' ? value.length : 0
  const showFooter = message || count !== undefined

  return (
    <StyledContainer className={css('container', className)} $fullWidth={Boolean(fullWidth)}>
      {label && (
        <StyledLabel variant={variant} className={css('label', classnames?.label)}>
          {label}
        </StyledLabel>
      )}
      <StyledTextareaField>
        <StyledTextarea
          {...rest}
          ref={textareaRef}
          aria-keyshortcuts={rest['aria-keyshortcuts'] ?? hotkeyState.ariaKeyShortcuts}
          rows={rows}
          value={value}
          disabled={disabled}
          $disabled={Boolean(disabled)}
          $variant={variant}
          className={css('textarea', classnames?.textarea)}
        />
        <StyledTextareaHint hotkey={hotkeyState} reveal="field" />
      </StyledTextareaField>
      {showFooter && (
        <StyledFooter>
          {message && (
            <StyledMessage variant={variant} className={css('message')}>
              {message}
            </StyledMessage>
          )}
          {count !== undefined && (
            <StyledCounter $variant={variant} className={css('counter')}>
              {length}/{count}
            </StyledCounter>
          )}
        </StyledFooter>
      )}
    </StyledContainer>
  )
}
