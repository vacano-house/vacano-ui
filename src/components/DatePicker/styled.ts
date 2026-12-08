import styled from '@emotion/styled'

import { DATE_PICKER_SIZE_PROPS } from './constants'
import { DatePickerVariant } from './types'
import { FieldLabel } from '../FieldLabel'
import { FieldMessage } from '../FieldMessage'
import { fieldBoxStyles, getFieldTokens } from '../shared/field'
import { VacanoComponentSize } from '../../lib'

export const StyledContainer = styled.div<{ $fullWidth: boolean }>`
  position: relative;
  display: inline-flex;
  flex-direction: column;
  gap: 2px;
  min-width: 180px;
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'fit-content')};
`

export const StyledLabel = styled(FieldLabel)`
  margin-left: 6px;
`

export const StyledMessage = styled(FieldMessage)`
  margin-left: 6px;
`

export const StyledTrigger = styled.button<{
  $size: VacanoComponentSize
  $variant: DatePickerVariant
  $disabled: boolean
  $open: boolean
  $hasValue: boolean
}>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};
  outline: none;
  font-size: 14px;
  font-weight: 500;
  text-align: left;
  height: ${({ $size }) => DATE_PICKER_SIZE_PROPS[$size].height};
  padding: ${({ $size }) => DATE_PICKER_SIZE_PROPS[$size].padding};
  border-radius: ${({ $size }) => DATE_PICKER_SIZE_PROPS[$size].radius};
  color: ${({ $variant, $disabled, $hasValue }) =>
    $hasValue
      ? getFieldTokens($variant).color[$disabled ? 'disabled' : 'static']
      : getFieldTokens($variant).placeholder[$disabled ? 'disabled' : 'static']};

  ${({ $variant, $disabled, $open }) =>
    fieldBoxStyles({
      tone: $variant,
      disabled: $disabled,
      focusSelector: '&:focus-visible',
      active: $open,
    })}
`

export const StyledTriggerText = styled.span`
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const StyledTriggerIcon = styled.span<{ $open: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform 0.15s ease;
  transform: ${({ $open }) => ($open ? 'rotate(180deg)' : 'rotate(0deg)')};
`
