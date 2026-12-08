import { keyframes } from '@emotion/react'
import styled from '@emotion/styled'

import { ENTER_DURATION_MS, EXIT_DURATION_MS, OFFSET_VAR, SHEET_EASING } from './constants'
import { Button } from '../Button'
import { alpha, COLORS, KEYFRAMES, Z_INDEX } from '../../lib'

type StyledOverlayProps = {
  $closing: boolean
}

type StyledSheetProps = {
  $closing: boolean
  $fullHeight: boolean
  $maxHeight: string
}

type StyledDragAreaProps = {
  $draggable: boolean
}

type StyledHeaderProps = StyledDragAreaProps & {
  $withHandle: boolean
}

type StyledBodyProps = {
  $paddingTop: number
}

const dragAreaStyles = ({ $draggable }: StyledDragAreaProps) => `
  touch-action: ${$draggable ? 'none' : 'auto'};
  cursor: ${$draggable ? 'grab' : 'auto'};
  user-select: ${$draggable ? 'none' : 'auto'};
  -webkit-user-select: ${$draggable ? 'none' : 'auto'};
`

/** Fades the backdrop in from transparent to whatever `background-color` it ends up with */
const backdropIn = keyframes`
  from { background-color: ${alpha(COLORS.black, 0)}; }
`

/**
 * Backdrop and stacking group of one sheet (the sheet is its child, as in Modal), so an
 * overlay opened later from inside the sheet stacks above the whole sheet. The backdrop
 * fades through `background-color`, not `opacity`, to leave the sheet itself opaque.
 */
export const StyledOverlay = styled.div<StyledOverlayProps>`
  position: fixed;
  inset: 0;
  z-index: ${Z_INDEX.modalOverlay};
  background-color: ${(props) => alpha(COLORS.black, props.$closing ? 0 : 40)};
  -webkit-tap-highlight-color: transparent;
  pointer-events: ${(props) => (props.$closing ? 'none' : 'auto')};
  transition: background-color ${EXIT_DURATION_MS}ms ease;
  animation: ${backdropIn} ${ENTER_DURATION_MS}ms ease-out;
`

export const StyledSheet = styled.div<StyledSheetProps>`
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: ${Z_INDEX.modal};
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: 100%;
  max-width: 640px;
  height: ${(props) => (props.$fullHeight ? props.$maxHeight : 'auto')};
  max-height: ${(props) => props.$maxHeight};
  margin: 0 auto;
  padding-bottom: env(safe-area-inset-bottom);
  background-color: ${COLORS.white};
  border-radius: 20px 20px 0 0;
  box-shadow:
    0 -2px 8px ${alpha(COLORS.black, 4)},
    0 -12px 40px ${alpha(COLORS.black, 14)};
  outline: none;
  pointer-events: ${(props) => (props.$closing ? 'none' : 'auto')};
  transform: ${(props) =>
    props.$closing ? 'translateY(100%)' : `translateY(var(${OFFSET_VAR}, 0px))`};
  transition: transform ${EXIT_DURATION_MS}ms ${SHEET_EASING};
  animation: ${KEYFRAMES.slideInBottom} ${ENTER_DURATION_MS}ms ${SHEET_EASING};

  &:focus,
  &:focus-visible {
    outline: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transform: translateY(var(${OFFSET_VAR}, 0px));
    opacity: ${(props) => (props.$closing ? 0 : 1)};
    transition: opacity ${EXIT_DURATION_MS}ms ease;
    animation-name: ${KEYFRAMES.fadeIn};
  }
`

export const StyledHandle = styled.div<StyledDragAreaProps>`
  display: flex;
  flex: none;
  justify-content: center;
  padding: 8px 0 4px;
  ${dragAreaStyles}

  &::before {
    content: '';
    width: 36px;
    height: 4px;
    border-radius: 2px;
    background-color: ${alpha(COLORS.black, 20)};
  }
`

export const StyledHeader = styled.div<StyledHeaderProps>`
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: ${(props) => (props.$withHandle ? '4px' : '12px')} 12px 8px 20px;
  ${dragAreaStyles}
`

export const StyledTitle = styled.h2`
  flex: 1 1 auto;
  min-width: 0;
  margin: 0;
  color: ${COLORS.black};
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
  overflow-wrap: anywhere;
`

export const StyledClose = styled(Button)`
  flex: none;
  margin-left: auto;
`

export const StyledBody = styled.div<StyledBodyProps>`
  flex: 1 1 auto;
  min-height: 0;
  padding: ${(props) => props.$paddingTop}px 20px 20px;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
`

export const StyledFooter = styled.div`
  display: flex;
  flex: none;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px 20px;
  border-top: 1px solid ${alpha(COLORS.black, 8)};
`
