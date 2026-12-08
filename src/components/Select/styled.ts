import styled from '@emotion/styled'

import { getSelectSizeProps } from './helpers'
import { SelectVariant } from './types'
import { FieldLabel } from '../FieldLabel'
import { FieldMessage } from '../FieldMessage'
import { DROPDOWN_ITEM, DROPDOWN_SURFACE, fieldBoxStyles, getFieldTokens } from '../shared/field'
import { alpha, COLORS, VacanoComponentSize, Z_INDEX } from '../../lib'

export const StyledContainer = styled.div<{ $fullWidth: boolean }>`
  position: relative;
  display: grid;
  gap: 2px;
  min-width: 180px;
  width: ${(props) => (props.$fullWidth ? '100%' : 'fit-content')};
`

export const StyledLabel = styled(FieldLabel)`
  margin-left: 6px;
`

export const StyledMessage = styled(FieldMessage)`
  margin-left: 6px;
`

export const StyledTrigger = styled.button<{
  $size: VacanoComponentSize
  $variant: SelectVariant
  $disabled: boolean
  $hasValue: boolean
  $open: boolean
}>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  outline: none;
  font-size: 14px;
  font-weight: 500;
  text-align: left;
  cursor: ${(props) => (props.$disabled ? 'not-allowed' : 'pointer')};
  height: ${(props) => getSelectSizeProps(props.$size).height};
  padding: ${(props) => getSelectSizeProps(props.$size).padding};
  border-radius: ${(props) => getSelectSizeProps(props.$size).radius};
  color: ${(props) => {
    const tokens = getFieldTokens(props.$variant)
    if (!props.$hasValue) {
      return tokens.placeholder[props.$disabled ? 'disabled' : 'static']
    }
    return tokens.color[props.$disabled ? 'disabled' : 'static']
  }};

  ${(props) =>
    fieldBoxStyles({
      tone: props.$variant,
      disabled: props.$disabled,
      focusSelector: '&:focus-visible',
      active: props.$open,
    })}
`

export const StyledTriggerText = styled.span`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const StyledChevron = styled.span<{ $open: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform 0.2s ease;
  transform: rotate(${(props) => (props.$open ? '180deg' : '0deg')});
`

const dropdownStyles = `
  display: grid;
  gap: 2px;
  padding: 4px;
  ${DROPDOWN_SURFACE}
`

export const StyledDropdown = styled.div`
  position: absolute;
  left: -4px;
  width: calc(100% + 8px);
  overflow: hidden;
  z-index: ${Z_INDEX.dropdown};
  ${dropdownStyles}
`

export const StyledPortalDropdown = styled.div`
  position: fixed;
  overflow: hidden;
  z-index: ${Z_INDEX.portalDropdown};
  ${dropdownStyles}
`

export const StyledOption = styled.button<{ $selected: boolean; $disabled: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  min-width: 0;
  height: 40px;
  padding: 0 14px;
  border: none;
  background: ${(props) => (props.$selected ? DROPDOWN_ITEM.selected : 'transparent')};
  border-radius: ${DROPDOWN_ITEM.radius};
  font-size: 14px;
  font-weight: 500;
  text-align: left;
  cursor: ${(props) => (props.$disabled ? 'not-allowed' : 'pointer')};
  color: ${(props) => (props.$disabled ? alpha(COLORS.black, 40) : COLORS.black)};
  transition: background-color 0.15s ease;

  &:hover:not(:disabled) {
    background: ${(props) => (props.$selected ? DROPDOWN_ITEM.selected : DROPDOWN_ITEM.hover)};
  }

  & > span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-width: 0;
  }
`

export const StyledCheckmark = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${COLORS.black};
`
