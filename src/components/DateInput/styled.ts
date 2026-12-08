import styled from '@emotion/styled'

import { DATE_INPUT_SIZE_PROPS } from './constants'
import { DateInputVariant } from './types'
import { FieldLabel } from '../FieldLabel'
import { FieldMessage } from '../FieldMessage'
import { controlFocusRing, fieldBoxStyles, getFieldTokens } from '../shared/field'
import { alpha, COLORS, VacanoComponentSize } from '../../lib'

export const StyledContainer = styled.div<{ $fullWidth: boolean }>`
  position: relative;
  display: grid;
  gap: 2px;
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'fit-content')};
`

export const StyledLabel = styled(FieldLabel)`
  margin-left: 6px;
`

export const StyledMessage = styled(FieldMessage)`
  margin-left: 6px;
`

export const StyledField = styled.div<{
  $size: VacanoComponentSize
  $variant: DateInputVariant
  $disabled: boolean
  $open: boolean
}>`
  display: flex;
  align-items: center;
  gap: 8px;
  height: ${({ $size }) => DATE_INPUT_SIZE_PROPS[$size].height};
  padding: 0 6px 0 ${({ $size }) => DATE_INPUT_SIZE_PROPS[$size].inset};
  border-radius: ${({ $size }) => DATE_INPUT_SIZE_PROPS[$size].radius};
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'text')};

  ${({ $variant, $disabled, $open }) =>
    fieldBoxStyles({
      tone: $variant,
      disabled: $disabled,
      focusSelector: '&:focus-within',
      active: $open,
    })}
`

export const StyledInput = styled.input<{ $variant: DateInputVariant }>`
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: none;
  outline: none;
  background: transparent;
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: ${({ $variant }) => getFieldTokens($variant).color.static};

  &::placeholder {
    color: ${({ $variant }) => getFieldTokens($variant).placeholder.static};
  }

  &:disabled {
    cursor: not-allowed;
    color: ${({ $variant }) => getFieldTokens($variant).color.disabled};

    &::placeholder {
      color: ${({ $variant }) => getFieldTokens($variant).placeholder.disabled};
    }
  }
`

export const StyledCalendarButton = styled.button<{ $size: VacanoComponentSize }>`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: ${({ $size }) => DATE_INPUT_SIZE_PROPS[$size].button};
  height: ${({ $size }) => DATE_INPUT_SIZE_PROPS[$size].button};
  padding: 0;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: ${alpha(COLORS.black, 55)};
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;

  &:hover:not(:disabled) {
    background-color: ${alpha(COLORS.black, 6)};
    color: ${COLORS.black};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &:focus-visible {
    ${controlFocusRing()}
  }
`
