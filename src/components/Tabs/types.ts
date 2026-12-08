import { HotkeyKeys, VacanoComponentProps } from '../../lib'

export type TabItem = {
  value: string
  label: string
  disabled?: boolean
  /** Key combination that selects the tab, e.g. `['1']` or `['Alt', '1']` */
  hotkey?: HotkeyKeys
}

export type TabsClassNames = {
  tab?: string
}

export type TabsProps = VacanoComponentProps<HTMLDivElement, TabsClassNames> & {
  value: string
  tabs: TabItem[]
  onChange: (value: string) => void
}
