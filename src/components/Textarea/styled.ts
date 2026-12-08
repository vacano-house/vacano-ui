import styled from '@emotion/styled'

import { TextareaVariant } from './types'
import { FieldLabel } from '../FieldLabel'
import { FieldMessage } from '../FieldMessage'
import { fieldBoxStyles, getFieldTokens } from '../shared/field'
import { OverlayHotkeyHint } from '../shared/hotkey'
import { alpha, COLORS } from '../../lib'

type StyledTextareaProps = {
  $variant: TextareaVariant
  $disabled: boolean
}

export const StyledContainer = styled.div<{ $fullWidth: boolean }>`
  display: grid;
  flex-direction: column;
  gap: 2px;
  width: ${(props) => (props.$fullWidth ? '100%' : 'fit-content')};
`

export const StyledLabel = styled(FieldLabel)`
  margin-left: 6px;
`

export const StyledTextareaField = styled.div`
  position: relative;
  display: grid;
`

export const StyledTextareaHint = styled(OverlayHotkeyHint)`
  top: 9px;
`

export const StyledTextarea = styled.textarea<StyledTextareaProps>`
  flex: 1;
  min-width: 0;
  outline: none;
  font-size: 14px;
  font-weight: 500;
  font-family: inherit;
  line-height: 1.5;
  padding: 10px 14px;
  border-radius: 16px;
  resize: vertical;
  color: ${(props) => getFieldTokens(props.$variant).color.static};

  ${(props) =>
    fieldBoxStyles({
      tone: props.$variant,
      disabled: props.$disabled,
      focusSelector: '&:focus',
    })}

  &::placeholder {
    color: ${(props) => getFieldTokens(props.$variant).placeholder.static};
  }

  &:disabled {
    cursor: not-allowed;
    resize: none;
    color: ${(props) => getFieldTokens(props.$variant).color.disabled};

    &::placeholder {
      color: ${(props) => getFieldTokens(props.$variant).placeholder.disabled};
    }
  }
`

export const StyledFooter = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 0 6px;
`

export const StyledMessage = styled(FieldMessage)`
  flex: 1;
  min-width: 0;
`

export const StyledCounter = styled.span<{ $variant: TextareaVariant }>`
  flex-shrink: 0;
  margin-left: auto;
  font-size: 12px;
  font-weight: 500;
  color: ${(props) => (props.$variant === 'error' ? COLORS.red : alpha(COLORS.black, 55))};
`
