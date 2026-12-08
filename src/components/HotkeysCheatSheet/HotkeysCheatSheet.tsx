import { useMemo } from 'react'

import {
  StyledContainer,
  StyledDescription,
  StyledEmpty,
  StyledGroup,
  StyledGroupTitle,
  StyledKeys,
  StyledRow,
} from './styled'
import { HotkeysCheatSheetProps } from './types'
import { Hotkey } from '../Hotkey'
import { HotkeyRegistration, newClassNameGetter, useHotkeys, useRegisteredHotkeys } from '../../lib'

const css = newClassNameGetter('hotkeys-cheat-sheet')

/**
 * Live list of the hotkeys registered in the app, grouped by `group`. Hotkeys without a
 * `description` are skipped; duplicates (same keys and description) are listed once.
 */
export const HotkeysCheatSheet = ({
  className,
  classnames,
  defaultGroup = 'General',
  disabledMessage = 'Hotkeys are turned off',
  emptyMessage = 'No hotkeys available',
  ref,
  showInactive = false,
  ...rest
}: HotkeysCheatSheetProps) => {
  const registrations = useRegisteredHotkeys()
  const { enabled } = useHotkeys()

  const groups = useMemo(() => {
    const seen = new Set<string>()
    const result = new Map<string, HotkeyRegistration[]>()

    // Newest registrations first, so the hotkey that would actually fire is the one listed
    for (const item of [...registrations].reverse()) {
      if (!item.description) continue
      if (!item.active && !showInactive) continue

      const id = `${item.keys.join('+')}|${item.description}`
      if (seen.has(id)) continue
      seen.add(id)

      const group = item.group ?? defaultGroup
      result.set(group, [...(result.get(group) ?? []), item])
    }

    for (const items of result.values()) {
      items.sort((a, b) => Number(b.active) - Number(a.active) || a.id - b.id)
    }

    return [...result.entries()]
  }, [defaultGroup, registrations, showInactive])

  if (!enabled) {
    return (
      <StyledContainer {...rest} ref={ref} className={css('container', className)}>
        <StyledEmpty className={css('empty')}>{disabledMessage}</StyledEmpty>
      </StyledContainer>
    )
  }

  return (
    <StyledContainer {...rest} ref={ref} className={css('container', className)}>
      {groups.length === 0 && <StyledEmpty className={css('empty')}>{emptyMessage}</StyledEmpty>}
      {groups.map(([group, items]) => (
        <StyledGroup key={group} className={css('group', classnames?.group)}>
          <StyledGroupTitle className={css('title', classnames?.title)}>{group}</StyledGroupTitle>
          {items.map((item) => (
            <StyledRow
              key={item.id}
              $inactive={!item.active}
              className={css('row', classnames?.row)}
            >
              <StyledDescription className={css('description', classnames?.description)}>
                {item.description}
              </StyledDescription>
              <StyledKeys className={css('keys', classnames?.keys)}>
                <Hotkey keys={item.keys} />
              </StyledKeys>
            </StyledRow>
          ))}
        </StyledGroup>
      ))}
    </StyledContainer>
  )
}
