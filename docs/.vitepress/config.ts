import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Vacano UI',
  description: 'Vacano React components library',
  base: '/',
  head: [['link', { rel: 'icon', href: '/logo.svg' }]],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Vacano UI',
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Components', link: '/components/' },
      { text: 'Utilities', link: '/lib/' },
      { text: 'Storybook', link: '/storybook/', target: '_blank' },
      { text: 'MCP', link: '/guide/mcp' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Introduction',
          items: [
            { text: 'Getting Started', link: '/guide/getting-started' },
            { text: 'Installation', link: '/guide/installation' },
            { text: "What's new in 2.1", link: '/guide/whats-new-2-1' },
            { text: 'Migrating to 2.0', link: '/guide/migration-v2' },
            { text: 'MCP Server', link: '/guide/mcp' },
          ],
        },
      ],
      '/components/': [
        {
          text: 'Overview',
          items: [
            { text: 'All Components', link: '/components/' },
            { text: 'Icons', link: '/components/icons' },
          ],
        },
        {
          text: 'Form',
          items: [
            { text: 'Autocomplete', link: '/components/autocomplete' },
            { text: 'Button', link: '/components/button' },
            { text: 'Calendar', link: '/components/calendar' },
            { text: 'Checkbox', link: '/components/checkbox' },
            { text: 'CheckboxCard', link: '/components/checkbox-card' },
            { text: 'CheckboxGroup', link: '/components/checkbox-group' },
            { text: 'DateInput', link: '/components/date-input' },
            { text: 'DatePicker', link: '/components/date-picker' },
            { text: 'FileUpload', link: '/components/file-upload' },
            { text: 'Input', link: '/components/input' },
            { text: 'MultiSelect', link: '/components/multi-select' },
            { text: 'OtpCode', link: '/components/otp-code' },
            { text: 'Radio', link: '/components/radio' },
            { text: 'RadioCard', link: '/components/radio-card' },
            { text: 'RadioGroup', link: '/components/radio-group' },
            { text: 'Select', link: '/components/select' },
            { text: 'Tags', link: '/components/tags' },
            { text: 'Textarea', link: '/components/textarea' },
            { text: 'Toggle', link: '/components/toggle' },
            { text: 'ToggleCard', link: '/components/toggle-card' },
            { text: 'ToggleGroup', link: '/components/toggle-group' },
          ],
        },
        {
          text: 'Form Wrappers',
          items: [{ text: 'Overview', link: '/components/form-wrappers' }],
        },
        {
          text: 'Data Display',
          items: [
            { text: 'Avatar', link: '/components/avatar' },
            { text: 'AvatarGroup', link: '/components/avatar-group' },
            { text: 'Badge', link: '/components/badge' },
            { text: 'Card', link: '/components/card' },
            { text: 'Chip', link: '/components/chip' },
            { text: 'DateRange', link: '/components/date-range' },
            { text: 'Hashtag', link: '/components/hashtag' },
            { text: 'Heading', link: '/components/heading' },
            { text: 'Overline', link: '/components/overline' },
            { text: 'Progress', link: '/components/progress' },
            { text: 'Skeleton', link: '/components/skeleton' },
            { text: 'StepLog', link: '/components/step-log' },
            { text: 'Stat', link: '/components/stat' },
            { text: 'Tabs', link: '/components/tabs' },
            { text: 'Timeline', link: '/components/timeline' },
            { text: 'User', link: '/components/user' },
          ],
        },
        {
          text: 'Feedback',
          items: [
            { text: 'Alert', link: '/components/alert' },
            { text: 'EmptyState', link: '/components/empty-state' },
            { text: 'Confirmation', link: '/components/confirmation' },
            { text: 'Modal', link: '/components/modal' },
            { text: 'NotifyConfirmation', link: '/components/notify-confirmation' },
            { text: 'Drawer', link: '/components/drawer' },
            { text: 'BottomSheet', link: '/components/bottom-sheet' },
            { text: 'Notification', link: '/components/notification' },
            { text: 'PendingScreen', link: '/components/pending-screen' },
            { text: 'SaveProgress', link: '/components/save-progress' },
            { text: 'Spinner', link: '/components/spinner' },
            { text: 'Toastr', link: '/components/toastr' },
            { text: 'Tooltip', link: '/components/tooltip' },
          ],
        },
        {
          text: 'Layout',
          items: [
            { text: 'Container', link: '/components/container' },
            { text: 'Divider', link: '/components/divider' },
            { text: 'ShellScreen', link: '/components/shell-screen' },
            { text: 'Panel', link: '/components/panel' },
          ],
        },
        {
          text: 'Navigation',
          items: [
            { text: 'Accordion', link: '/components/accordion' },
            { text: 'Breadcrumbs', link: '/components/breadcrumbs' },
            { text: 'Dropdown', link: '/components/dropdown' },
            { text: 'MenuButton', link: '/components/menu-button' },
            { text: 'Pagination', link: '/components/pagination' },
            { text: 'Stepper', link: '/components/stepper' },
          ],
        },
        {
          text: 'Utility',
          items: [
            { text: 'FieldLabel', link: '/components/field-label' },
            { text: 'FieldMessage', link: '/components/field-message' },
            { text: 'GlobalStyle', link: '/components/global-style' },
            { text: 'Hotkey', link: '/components/hotkey' },
            { text: 'HotkeysCheatSheet', link: '/components/hotkeys-cheat-sheet' },
            { text: 'Kbd', link: '/components/kbd' },
            { text: 'SplitFlapText', link: '/components/split-flap-text' },
            { text: 'FieldRow', link: '/components/field-row' },
          ],
        },
      ],
      '/lib/': [
        {
          text: 'Overview',
          items: [{ text: 'All Utilities', link: '/lib/' }],
        },
        {
          text: 'Constants',
          items: [{ text: 'Constants', link: '/lib/constants' }],
        },
        {
          text: 'Utils',
          items: [
            { text: 'Colors', link: '/lib/colors' },
            { text: 'Media', link: '/lib/media' },
            { text: 'Platform', link: '/lib/platform' },
          ],
        },
        {
          text: 'Hotkeys',
          items: [{ text: 'Hotkeys', link: '/lib/hotkeys' }],
        },
        {
          text: 'Validation',
          items: [{ text: 'Validation', link: '/lib/validation' }],
        },
        {
          text: 'Types',
          items: [{ text: 'Types', link: '/lib/types' }],
        },
      ],
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/vacano-house/vacano-ui' }],
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026 Vacano',
    },
    search: {
      provider: 'local',
    },
  },
})
