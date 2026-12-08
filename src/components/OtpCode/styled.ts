import styled from '@emotion/styled'

import { getOtpCodeSizeProps } from './helpers'
import { OtpCodeVariant } from './types'
import { FieldLabel } from '../FieldLabel'
import { FieldMessage } from '../FieldMessage'
import { fieldBoxStyles, getFieldTokens } from '../shared/field'
import { VacanoComponentSize } from '../../lib'

type StyledInputProps = {
  $size: VacanoComponentSize
  $variant: OtpCodeVariant
  $disabled: boolean
}

export const StyledContainer = styled.div`
  display: inline-flex;
  flex-direction: column;
  gap: 2px;
`

export const StyledLabel = styled(FieldLabel)`
  margin-left: 6px;
`

export const StyledInputsWrapper = styled.div<{ $size: VacanoComponentSize }>`
  display: flex;
  gap: ${(props) => getOtpCodeSizeProps(props.$size).gap};
`

export const StyledInput = styled.input<StyledInputProps>`
  width: ${(props) => getOtpCodeSizeProps(props.$size).width};
  height: ${(props) => getOtpCodeSizeProps(props.$size).height};
  border-radius: ${(props) => getOtpCodeSizeProps(props.$size).radius};
  font-size: ${(props) => getOtpCodeSizeProps(props.$size).fontSize};
  font-weight: 600;
  text-align: center;
  outline: none;
  caret-color: ${(props) => getFieldTokens(props.$variant).border.focus};
  color: ${(props) => getFieldTokens(props.$variant).color.static};

  ${(props) =>
    fieldBoxStyles({
      tone: props.$variant,
      disabled: props.$disabled,
      focusSelector: '&:focus',
    })}

  &:disabled {
    color: ${(props) => getFieldTokens(props.$variant).color.disabled};
  }

  &::selection {
    background-color: transparent;
  }
`

export const StyledMessage = styled(FieldMessage)`
  margin-left: 6px;
`
