import styled from '@emotion/styled'

import { KBD_SIZE_PROPS } from './constants'
import { VacanoComponentSize } from '../../lib'

/**
 * Keycap tinted from `currentColor`, so it reads well on any surface: white text on a
 * primary button, dark text on a transparent one, body text in a paragraph.
 */
export const StyledKbd = styled.kbd<{ $size: VacanoComponentSize }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  flex-shrink: 0;
  height: ${({ $size }) => KBD_SIZE_PROPS[$size].height};
  min-width: ${({ $size }) => KBD_SIZE_PROPS[$size].minWidth};
  padding: ${({ $size }) => KBD_SIZE_PROPS[$size].padding};
  border-radius: ${({ $size }) => KBD_SIZE_PROPS[$size].radius};
  font-family: inherit;
  font-size: ${({ $size }) => KBD_SIZE_PROPS[$size].fontSize};
  font-weight: 500;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  color: inherit;
  background-color: color-mix(in srgb, currentColor 10%, transparent);
  box-shadow: inset 0 -1px 0 color-mix(in srgb, currentColor 16%, transparent);
`
