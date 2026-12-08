import styled from '@emotion/styled'

import { CALENDAR_CELL, CALENDAR_MONTHS_GAP, WEEK_LENGTH } from './constants'
import { controlFocusRing, FIELD_TOKENS } from '../shared/field'
import { alpha, COLORS } from '../../lib'

const BAND = alpha(COLORS.black, 6)
const BAND_PREVIEW = alpha(COLORS.black, 4)
const SELECTED_BG = COLORS.black
const HOVER_BG = alpha(COLORS.black, 6)
const MUTED = alpha(COLORS.black, 50)
const DISABLED = alpha(COLORS.black, 25)

const cellSize = (fullWidth: boolean) =>
  fullWidth
    ? `
    width: 100%;
    max-width: ${CALENDAR_CELL.fullWidthMax}px;
    aspect-ratio: 1;
    height: auto;
  `
    : `
    width: ${CALENDAR_CELL.default}px;
    height: ${CALENDAR_CELL.default}px;

    @media (pointer: coarse) {
      width: ${CALENDAR_CELL.touch}px;
      height: ${CALENDAR_CELL.touch}px;
    }
  `

export const StyledCalendar = styled.div<{ $fullWidth: boolean; $chipsPresets: boolean }>`
  position: relative;
  display: flex;
  flex-direction: ${({ $chipsPresets }) => ($chipsPresets ? 'column' : 'row')};
  gap: 16px;
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'fit-content')};
  max-width: 100%;
  color: ${COLORS.black};
  font-size: 14px;
`

/* -------------------------------- Presets -------------------------------- */

export const StyledPresets = styled.div<{ $chips: boolean }>`
  display: flex;
  flex-direction: ${({ $chips }) => ($chips ? 'row' : 'column')};
  gap: 2px;
  flex-shrink: 0;
  ${({ $chips }) =>
    $chips
      ? `
    gap: 6px;
    overflow-x: auto;
    padding-bottom: 2px;
    scrollbar-width: none;
    &::-webkit-scrollbar { display: none; }
  `
      : `
    min-width: 148px;
    padding-right: 12px;
    border-right: 1px solid ${alpha(COLORS.black, 8)};
  `}
`

export const StyledPreset = styled.button<{ $chip: boolean }>`
  display: flex;
  align-items: center;
  flex-shrink: 0;
  min-height: 32px;
  padding: ${({ $chip }) => ($chip ? '0 12px' : '0 10px')};
  border: ${({ $chip }) => ($chip ? `1px solid ${FIELD_TOKENS.normal.border.static}` : 'none')};
  border-radius: ${({ $chip }) => ($chip ? '16px' : '10px')};
  background: transparent;
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  color: ${COLORS.black};
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    border-color 0.15s ease;

  &:hover:not(:disabled):not([aria-pressed='true']) {
    background-color: ${HOVER_BG};
  }

  &[aria-pressed='true'] {
    background-color: ${SELECTED_BG};
    border-color: ${SELECTED_BG};
    color: ${COLORS.white};
  }

  &:disabled {
    color: ${DISABLED};
    cursor: not-allowed;
  }

  &:focus-visible {
    ${controlFocusRing()}
  }
`

/* ---------------------------------- Body --------------------------------- */

export const StyledBody = styled.div<{ $fullWidth: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  ${({ $fullWidth }) => ($fullWidth ? 'width: 100%;' : '')}
`

export const StyledMonths = styled.div<{ $fullWidth: boolean }>`
  display: flex;
  flex-wrap: wrap;
  gap: 16px ${CALENDAR_MONTHS_GAP}px;
  ${({ $fullWidth }) => ($fullWidth ? 'width: 100%;' : '')}
`

export const StyledMonth = styled.div<{ $fullWidth: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 4px;
  ${({ $fullWidth }) => ($fullWidth ? 'width: 100%;' : '')}
`

export const StyledHeader = styled.div`
  display: grid;
  grid-template-columns: 28px 1fr 28px;
  align-items: center;
  gap: 4px;
  height: 32px;
`

export const StyledTitle = styled.button`
  justify-self: center;
  padding: 4px 8px;
  border: none;
  border-radius: 8px;
  background: transparent;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  color: ${COLORS.black};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover:not(:disabled) {
    background-color: ${HOVER_BG};
  }

  &:disabled {
    cursor: default;
  }

  &:focus-visible {
    ${controlFocusRing()}
  }
`

export const StyledNavButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: ${COLORS.black};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover:not(:disabled) {
    background-color: ${HOVER_BG};
  }

  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

  &:focus-visible {
    ${controlFocusRing()}
  }

  & svg {
    width: 16px;
    height: 16px;
  }
`

/* ---------------------------------- Grid --------------------------------- */

export const StyledGrid = styled.table<{ $fullWidth: boolean }>`
  border-collapse: collapse;
  border-spacing: 0;
  table-layout: fixed;
  ${({ $fullWidth }) => ($fullWidth ? 'width: 100%;' : '')}
`

export const StyledWeekday = styled.th<{ $fullWidth: boolean }>`
  padding: 0;
  height: 28px;
  ${({ $fullWidth }) => ($fullWidth ? `width: calc(100% / ${WEEK_LENGTH});` : '')}
  font-size: 12px;
  font-weight: 500;
  color: ${MUTED};
  text-align: center;

  & abbr {
    text-decoration: none;
  }
`

/**
 * A cell draws the period's band behind its button: the full width in the middle, the
 * right half on the start, the left half on the end. Row edges round the band off.
 */
export const StyledCell = styled.td<{ $fullWidth: boolean }>`
  position: relative;
  padding: 1px 0;
  text-align: center;

  &::before {
    content: '';
    position: absolute;
    top: 1px;
    bottom: 1px;
    left: 0;
    right: 0;
    background-color: transparent;
    pointer-events: none;
  }

  &[data-range='middle']::before {
    background-color: ${BAND};
  }

  &[data-range='start']::before {
    left: 50%;
    background-color: ${BAND};
  }

  &[data-range='end']::before {
    right: 50%;
    background-color: ${BAND};
  }

  &[data-preview]::before {
    background-color: ${BAND_PREVIEW};
  }

  &[data-cap-left][data-range='middle']::before,
  &[data-cap-left][data-range='end']::before {
    border-top-left-radius: 10px;
    border-bottom-left-radius: 10px;
  }

  &[data-cap-right][data-range='middle']::before,
  &[data-cap-right][data-range='start']::before {
    border-top-right-radius: 10px;
    border-bottom-right-radius: 10px;
  }
`

export const StyledDay = styled.button<{ $fullWidth: boolean; $period: boolean }>`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  ${({ $fullWidth, $period }) =>
    $period
      ? `
    width: 100%;
    height: 40px;
    @media (pointer: coarse) { height: 44px; }
  `
      : cellSize($fullWidth)}
  padding: 0;
  border: none;
  border-radius: 10px;
  background: transparent;
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: ${COLORS.black};
  cursor: pointer;
  transition:
    background-color 0.12s ease,
    color 0.12s ease;

  &:hover:not([aria-disabled='true']):not([data-selected]) {
    background-color: ${HOVER_BG};
  }

  &[data-today]::after {
    content: '';
    position: absolute;
    bottom: 5px;
    left: 50%;
    width: 4px;
    height: 4px;
    margin-left: -2px;
    border-radius: 50%;
    background-color: ${COLORS['steel-blue']};
  }

  &[data-selected] {
    background-color: ${SELECTED_BG};
    color: ${COLORS.white};
    font-weight: 600;
  }

  &[data-selected][data-today]::after {
    background-color: ${COLORS.white};
  }

  &[data-preview-end] {
    box-shadow: inset 0 0 0 1px ${SELECTED_BG};
  }

  &[aria-disabled='true'] {
    color: ${DISABLED};
    cursor: not-allowed;
  }

  &[data-outside] {
    color: ${MUTED};
  }

  &:focus-visible {
    outline: 2px solid ${COLORS['steel-blue']};
    outline-offset: 1px;
    z-index: 1;
  }
`

/* ------------------------------ Month / year ----------------------------- */

export const StyledPeriodView = styled.div<{ $overlay: boolean; $fullWidth: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 4px;
  ${({ $fullWidth }) => ($fullWidth ? 'width: 100%;' : `width: ${CALENDAR_CELL.default * 7}px;`)}
  ${({ $overlay }) =>
    $overlay
      ? `
    position: absolute;
    inset: 0;
    z-index: 2;
    width: auto;
    align-items: center;
    background-color: ${COLORS.white};

    & > * {
      width: 100%;
      max-width: ${CALENDAR_CELL.default * 7}px;
    }
  `
      : ''}
`

/* ---------------------------------- Time --------------------------------- */

export const StyledTimes = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 12px;
  border-top: 1px solid ${alpha(COLORS.black, 8)};
`
