import {
  type HotkeyComponentOptions,
  type HotkeyKeys,
  type VacanoComponentProps,
  type VacanoComponentSize,
} from '../../lib'

export type MenuButtonClassNames = {
  line?: string
}

export type MenuButtonProps = VacanoComponentProps<HTMLButtonElement, MenuButtonClassNames> &
  Omit<React.HTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
    open?: boolean
    defaultOpen?: boolean
    onOpenChange?: (open: boolean) => void
    size?: VacanoComponentSize
    disabled?: boolean
    /** Key combination that toggles the menu. The square button shows no inline hint */
    hotkey?: HotkeyKeys
    /** Extra hotkey options; `description` defaults to "Toggle menu" */
    hotkeyOptions?: HotkeyComponentOptions
  }
