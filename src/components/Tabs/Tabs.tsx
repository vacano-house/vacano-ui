import { StyledContainer, StyledTab } from './styled'
import { TabItem, TabsProps } from './types'
import { HotkeyReveal } from '../shared/hotkey'
import { newClassNameGetter, useHotkey } from '../../lib'

const css = newClassNameGetter('tabs')

type TabProps = {
  tab: TabItem
  active: boolean
  className: string
  onSelect: (value: string) => void
}

const Tab = ({ tab, active, className, onSelect }: TabProps) => {
  const hotkeyState = useHotkey(tab.hotkey, () => onSelect(tab.value), {
    enabled: !tab.disabled,
    description: tab.label,
    group: 'Tabs',
  })

  return (
    <StyledTab
      type="button"
      role="tab"
      aria-selected={active}
      aria-keyshortcuts={hotkeyState.ariaKeyShortcuts}
      $active={active}
      $disabled={Boolean(tab.disabled)}
      disabled={tab.disabled}
      onClick={() => onSelect(tab.value)}
      className={className}
    >
      <HotkeyReveal hotkey={hotkeyState} size="compact">
        {tab.label}
      </HotkeyReveal>
    </StyledTab>
  )
}

export const Tabs = ({ className, classnames, onChange, ref, tabs, value, ...rest }: TabsProps) => {
  return (
    <StyledContainer {...rest} ref={ref} className={css('container', className)} role="tablist">
      {tabs.map((tab) => (
        <Tab
          key={tab.value}
          tab={tab}
          active={value === tab.value}
          onSelect={onChange}
          className={css('tab', classnames?.tab)}
        />
      ))}
    </StyledContainer>
  )
}
