import styled from '@emotion/styled'

import { INPUT_PREFIX_GAP } from './constants'
import { getInputSizeProps } from './helpers'
import { InputVariant } from './types'
import { FieldLabel } from '../FieldLabel'
import { FieldMessage } from '../FieldMessage'
import { fieldBoxStyles, getFieldTokens } from '../shared/field'
import { alpha, COLORS, VacanoComponentSize } from '../../lib'

type StyledInputProps = {
  $size: VacanoComponentSize
  $variant: InputVariant
  $wrapped: boolean
  $disabled: boolean
}

export const StyledInputContainer = styled.div<{ $fullWidth: boolean }>`
  display: grid;
  flex-direction: column;
  gap: 2px;
  width: ${(props) => (props.$fullWidth ? '100%' : 'fit-content')};
`

export const StyledLabel = styled(FieldLabel)`
  margin-left: 6px;
`

export const StyledMessage = styled(FieldMessage)`
  margin-left: 6px;
`

export const StyledInputWrapper = styled.div<{
  $size: VacanoComponentSize
  $variant: InputVariant
  $disabled: boolean
}>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 ${(props) => getInputSizeProps(props.$size).inset};
  border-radius: ${(props) => getInputSizeProps(props.$size).radius};
  cursor: ${(props) => (props.$disabled ? 'not-allowed' : 'text')};

  ${(props) =>
    fieldBoxStyles({
      tone: props.$variant,
      disabled: props.$disabled,
      focusSelector: '&:focus-within',
    })}
`

export const StyledPrefix = styled.span<{
  $size: VacanoComponentSize
  $variant: InputVariant
  $disabled: boolean
  $textual: boolean
}>`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  /* the wrapper gap is 8px: text prefixes sit closer to the value */
  margin-right: ${(props) =>
    props.$textual
      ? `calc(${INPUT_PREFIX_GAP.text} - 8px)`
      : `calc(${INPUT_PREFIX_GAP.icon} - 8px)`};
  font-size: 14px;
  font-weight: 500;
  white-space: pre;
  user-select: none;
  color: ${(props) =>
    props.$disabled ? getFieldTokens(props.$variant).color.disabled : alpha(COLORS.black, 55)};
  transition: color 0.15s ease;

  & svg {
    width: ${(props) => getInputSizeProps(props.$size).prefixSize};
    height: ${(props) => getInputSizeProps(props.$size).prefixSize};
  }

  div:focus-within > & {
    color: ${(props) => alpha(COLORS.black, props.$textual ? 55 : 80)};
  }
`

export const StyledInput = styled.input<StyledInputProps>`
  flex: 1;
  min-width: 0;
  outline: none;
  font-size: 14px;
  font-weight: 500;
  height: ${(props) => getInputSizeProps(props.$size).height};
  padding: 0 ${(props) => getInputSizeProps(props.$size).inset};
  border-radius: ${(props) => getInputSizeProps(props.$size).radius};
  color: ${(props) => getFieldTokens(props.$variant).color.static};

  ${(props) =>
    props.$wrapped
      ? `
    height: calc(${getInputSizeProps(props.$size).height} - 2px);
    padding: 0;
    border: none;
    border-radius: 0;
    background-color: transparent;
  `
      : fieldBoxStyles({
          tone: props.$variant,
          disabled: props.$disabled,
          focusSelector: '&:focus',
        })}

  &::placeholder {
    color: ${(props) => getFieldTokens(props.$variant).placeholder.static};
  }

  &:disabled {
    cursor: not-allowed;
    color: ${(props) => getFieldTokens(props.$variant).color.disabled};

    &::placeholder {
      color: ${(props) => getFieldTokens(props.$variant).placeholder.disabled};
    }
  }
`
