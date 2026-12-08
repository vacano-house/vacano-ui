import styled from '@emotion/styled'

import { getCheckboxCardVariantProps } from './helpers'
import { CheckboxCardVariant } from './types'
import { controlFocusRing, FIELD_SHADOW } from '../shared/field'

type StyledContainerProps = {
  $checked: boolean
  $disabled: boolean
  $fullWidth: boolean
  $variant: CheckboxCardVariant
}

type StyledLabelProps = {
  $variant: CheckboxCardVariant
}

type StyledDescriptionProps = {
  $variant: CheckboxCardVariant
}

export const StyledContainer = styled.label<StyledContainerProps>`
  display: grid;
  grid-template-columns: auto 1fr;
  grid-auto-flow: column;
  grid-auto-columns: auto;
  align-items: start;
  gap: 8px;
  padding: 12px;
  background-color: ${(props) => {
    const variantProps = getCheckboxCardVariantProps(props.$variant)
    if (props.$disabled) return variantProps.background.disabled
    if (props.$checked) return variantProps.backgroundChecked
    return variantProps.background.static
  }};
  border: 1px solid
    ${(props) => {
      const variantProps = getCheckboxCardVariantProps(props.$variant)
      if (props.$disabled) return variantProps.border.disabled
      if (props.$checked) return variantProps.borderChecked
      return variantProps.border.static
    }};
  border-radius: 16px;
  cursor: ${(props) => (props.$disabled ? 'not-allowed' : 'pointer')};
  box-shadow: ${(props) => (props.$disabled ? 'none' : FIELD_SHADOW)};
  transition:
    border-color 0.15s ease,
    background-color 0.15s ease;
  width: ${(props) => (props.$fullWidth ? '100%' : 'fit-content')};
  min-width: 0;

  &:has(> input:focus-visible) {
    ${(props) => controlFocusRing(props.$variant)}
  }

  &:hover:not([data-disabled='true']) {
    border-color: ${(props) => {
      const variantProps = getCheckboxCardVariantProps(props.$variant)
      if (props.$checked) return variantProps.borderChecked
      return variantProps.border.hover
    }};
  }

  .vacano_checkbox_container {
    pointer-events: none;
  }
`

export const StyledInput = styled.input`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`

export const StyledContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`

export const StyledLabel = styled.span<StyledLabelProps>`
  font-size: 14px;
  font-weight: 500;
  line-height: 1.4;
  color: ${(props) => getCheckboxCardVariantProps(props.$variant).label.static};

  label[data-disabled='true'] & {
    color: ${(props) => getCheckboxCardVariantProps(props.$variant).label.disabled};
  }
`

export const StyledDescription = styled.span<StyledDescriptionProps>`
  font-size: 12px;
  font-weight: 400;
  line-height: 1.4;
  color: ${(props) => getCheckboxCardVariantProps(props.$variant).description.static};

  label[data-disabled='true'] & {
    color: ${(props) => getCheckboxCardVariantProps(props.$variant).description.disabled};
  }
`
