import { useImperativeHandle, useRef } from 'react'

import {
  StyledContainer,
  StyledContent,
  StyledDescription,
  StyledInput,
  StyledLabel,
} from './styled'
import { CheckboxCardProps } from './types'
import { Checkbox } from '../Checkbox'
import { HotkeyHint } from '../shared/hotkey'
import { newClassNameGetter, useHotkey } from '../../lib'

const css = newClassNameGetter('checkbox-card')

export const CheckboxCard = ({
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
}: CheckboxCardProps) => {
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
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
      />
      <Checkbox
        className={classnames?.checkbox}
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
