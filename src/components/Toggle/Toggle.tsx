import { useImperativeHandle, useRef } from 'react'

import { StyledContainer, StyledInput, StyledLabel, StyledThumb, StyledTrack } from './styled'
import { ToggleProps } from './types'
import { HotkeyHint } from '../shared/hotkey'
import { newClassNameGetter, useHotkey } from '../../lib'

const css = newClassNameGetter('toggle')

export const Toggle = ({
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
}: ToggleProps) => {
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
      <StyledTrack
        className={css('track', classnames?.track)}
        $checked={checked}
        $disabled={Boolean(disabled)}
        $variant={variant}
      >
        <StyledThumb
          className={css('thumb', classnames?.thumb)}
          $checked={checked}
          $variant={variant}
        />
      </StyledTrack>
      {label && (
        <StyledLabel className={css('label', classnames?.label)} $variant={variant}>
          {label}
        </StyledLabel>
      )}
      <HotkeyHint hotkey={hotkeyState} reveal="host" />
    </StyledContainer>
  )
}
