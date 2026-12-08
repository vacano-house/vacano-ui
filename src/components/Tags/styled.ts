import styled from '@emotion/styled'

import { TagsVariant } from './types'
import { FieldLabel } from '../FieldLabel'
import { FieldMessage } from '../FieldMessage'
import { DROPDOWN_ITEM, DROPDOWN_SURFACE, fieldBoxStyles, getFieldTokens } from '../shared/field'
import { alpha, COLORS, Z_INDEX } from '../../lib'

export const StyledContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
`

export const StyledLabel = styled(FieldLabel)`
  margin-left: 6px;
`

export const StyledTrigger = styled.div<{
  $variant: TagsVariant
  $disabled: boolean
  $hasChips: boolean
}>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  padding: 7px 14px 7px ${(props) => (props.$hasChips ? '8px' : '14px')};
  border-radius: 16px;
  cursor: ${(props) => (props.$disabled ? 'not-allowed' : 'text')};

  ${(props) =>
    fieldBoxStyles({
      tone: props.$variant,
      disabled: props.$disabled,
      focusSelector: '&:focus-within',
    })}

  ${(props) => props.$disabled && '& > * { opacity: 0.6; }'}
`

export const StyledInput = styled.input<{ $disabled: boolean; $variant: TagsVariant }>`
  flex: 1;
  min-width: 80px;
  height: 24px;
  padding: 0;
  border: none;
  outline: none;
  background: transparent;
  font-size: 14px;
  font-weight: 500;
  color: ${(props) => getFieldTokens(props.$variant).color.static};
  cursor: ${(props) => (props.$disabled ? 'not-allowed' : 'text')};

  &::placeholder {
    color: ${(props) => getFieldTokens(props.$variant).placeholder.static};
  }

  &:disabled {
    cursor: not-allowed;
    color: ${(props) => getFieldTokens(props.$variant).color.disabled};
  }
`

const dropdownStyles = `
  display: grid;
  gap: 2px;
  padding: 4px;
  max-height: 200px;
  overflow-y: auto;
  ${DROPDOWN_SURFACE}
`

const getDropdownTransform = ($open: boolean, $position: 'bottom' | 'top') => {
  if ($open) return 'translateY(0)'
  return $position === 'bottom' ? 'translateY(-8px)' : 'translateY(8px)'
}

const getDropdownTransition = `
  opacity 0.15s ease,
  transform 0.15s ease,
  visibility 0.15s;
`

export const StyledDropdown = styled.div<{ $open: boolean; $position: 'bottom' | 'top' }>`
  position: absolute;
  left: 0;
  right: 0;
  ${(props) =>
    props.$position === 'bottom' ? 'top: calc(100% + 4px);' : 'bottom: calc(100% + 4px);'}
  z-index: ${Z_INDEX.dropdown};
  ${dropdownStyles}
  opacity: ${(props) => (props.$open ? 1 : 0)};
  visibility: ${(props) => (props.$open ? 'visible' : 'hidden')};
  transform: ${(props) => getDropdownTransform(props.$open, props.$position)};
  transition: ${getDropdownTransition};
`

export const StyledPortalDropdown = styled.div<{ $open: boolean; $position: 'bottom' | 'top' }>`
  position: fixed;
  z-index: ${Z_INDEX.portalDropdown};
  ${dropdownStyles}
  opacity: ${(props) => (props.$open ? 1 : 0)};
  visibility: ${(props) => (props.$open ? 'visible' : 'hidden')};
  transform: ${(props) => getDropdownTransform(props.$open, props.$position)};
  transition: ${getDropdownTransition};
`

export const StyledOption = styled.button`
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 40px;
  padding: 8px 10px;
  border: none;
  border-radius: ${DROPDOWN_ITEM.radius};
  background: transparent;
  font-size: 14px;
  font-weight: 500;
  color: ${COLORS.black};
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${DROPDOWN_ITEM.hover};
  }
`

export const StyledEmpty = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px 14px;
  color: ${alpha(COLORS.black, 50)};
  font-size: 14px;
  text-align: center;
`

export const StyledMessage = styled(FieldMessage)`
  margin-left: 6px;
`
