import { useMemo } from 'react'

import { StyledHotkey } from './styled'
import { HotkeyProps } from './types'
import { Kbd } from '../Kbd'
import { formatAriaKeyShortcuts, formatHotkey, newClassNameGetter } from '../../lib'

const css = newClassNameGetter('hotkey')

/**
 * Displays a key combination with platform symbols: `['Mod', 'K']` renders ⌘ K on macOS
 * and Ctrl K on Windows / Linux.
 */
export const Hotkey = ({
  className,
  classnames,
  keys,
  ref,
  size = 'default',
  ...rest
}: HotkeyProps) => {
  const symbols = useMemo(() => formatHotkey(keys), [keys])

  if (symbols.length === 0) {
    return null
  }

  return (
    <StyledHotkey
      {...rest}
      ref={ref}
      title={rest.title ?? formatAriaKeyShortcuts(keys)}
      className={css('container', className)}
    >
      {symbols.map((symbol, index) => (
        <Kbd key={`${symbol}-${index}`} size={size} className={css('key', classnames?.key)}>
          {symbol}
        </Kbd>
      ))}
    </StyledHotkey>
  )
}
