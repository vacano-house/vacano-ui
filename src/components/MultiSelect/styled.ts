import styled from '@emotion/styled'

import { MultiSelectVariant } from './types'
import { FieldLabel } from '../FieldLabel'
import { FieldMessage } from '../FieldMessage'
import { DROPDOWN_ITEM, fieldBoxStyles, getFieldTokens } from '../shared/field'
import { HotkeyHint } from '../shared/hotkey'
import { COLORS } from '../../lib'

export const StyledContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`

export const StyledLabel = styled(FieldLabel)`
  margin-left: 6px;
`

export const StyledTrigger = styled.div<{
  $variant: MultiSelectVariant
  $disabled: boolean
  $hasChips: boolean
  $open: boolean
}>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  padding: 7px 14px 7px ${(props) => (props.$hasChips ? '8px' : '14px')};
  border-radius: 16px;
  cursor: ${(props) => (props.$disabled ? 'not-allowed' : 'pointer')};
  text-align: left;

  ${(props) =>
    fieldBoxStyles({
      tone: props.$variant,
      disabled: props.$disabled,
      focusSelector: '&:focus-visible',
      active: props.$open,
    })}

  ${(props) => props.$disabled && '& > * { opacity: 0.6; }'}
`

export const StyledPlaceholder = styled.span<{ $variant: MultiSelectVariant; $disabled: boolean }>`
  font-size: 14px;
  font-weight: 500;
  line-height: 24px;
  color: ${(props) =>
    getFieldTokens(props.$variant).placeholder[props.$disabled ? 'disabled' : 'static']};
`

export const StyledModalContent = styled.div`
  display: flex;
  flex-direction: column;
  padding: 20px;
  gap: 16px;
`

export const StyledModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const StyledModalTitle = styled.h3`
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: ${COLORS.black};
`

export const StyledOptionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-height: 200px;
  max-height: 300px;
  overflow-y: auto;
`

export const StyledOption = styled.label<{ $disabled: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: ${DROPDOWN_ITEM.radius};
  cursor: ${(props) => (props.$disabled ? 'not-allowed' : 'pointer')};
  opacity: ${(props) => (props.$disabled ? 0.5 : 1)};
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${(props) => (props.$disabled ? 'transparent' : DROPDOWN_ITEM.hover)};
  }
`

export const StyledOptionLabel = styled.span`
  font-size: 14px;
  color: ${COLORS.black};
`

export const StyledEmpty = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 16px;
  color: ${COLORS['iron-grey']};
  font-size: 14px;
  text-align: center;
`

export const StyledMessage = styled(FieldMessage)`
  margin-left: 6px;
`

export const StyledHint = styled(HotkeyHint)`
  margin-left: auto;
`
