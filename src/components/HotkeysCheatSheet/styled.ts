import styled from '@emotion/styled'

import { alpha, COLORS } from '../../lib'

export const StyledContainer = styled.div`
  display: grid;
  gap: 16px;
`

export const StyledGroup = styled.section`
  display: grid;
`

export const StyledGroupTitle = styled.h4`
  margin: 0 0 4px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${alpha(COLORS.black, 50)};
`

export const StyledRow = styled.div<{ $inactive: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 36px;
  border-bottom: 1px solid ${alpha(COLORS.black, 6)};
  opacity: ${({ $inactive }) => ($inactive ? 0.45 : 1)};

  &:last-of-type {
    border-bottom: none;
  }
`

export const StyledDescription = styled.span`
  min-width: 0;
  font-size: 14px;
  font-weight: 500;
  color: ${COLORS.black};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const StyledKeys = styled.span`
  flex-shrink: 0;
  color: ${alpha(COLORS.black, 70)};
`

export const StyledEmpty = styled.div`
  padding: 16px 0;
  font-size: 14px;
  color: ${alpha(COLORS.black, 50)};
  text-align: center;
`
