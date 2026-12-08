import type { Meta, StoryObj } from '@storybook/react-vite'

import { Hotkey } from './Hotkey'

const meta: Meta<typeof Hotkey> = {
  title: 'components/Hotkey',
  component: Hotkey,
  parameters: { layout: 'centered' },
  args: { keys: ['Mod', 'Shift', 'P'], size: 'default' },
  argTypes: {
    keys: { control: 'object' },
    size: { control: 'select', options: ['compact', 'default'] },
  },
}

export default meta

type Story = StoryObj<typeof Hotkey>

export const Playground: Story = {}

export const Combinations: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'auto auto', gap: '12px 32px' }}>
      <span>Command palette</span>
      <Hotkey keys={['Mod', 'K']} />
      <span>Redo</span>
      <Hotkey keys={['Mod', 'Shift', 'Z']} />
      <span>Submit</span>
      <Hotkey keys={['Mod', 'Enter']} />
      <span>Help</span>
      <Hotkey keys={['Shift', '/']} />
      <span>Close</span>
      <Hotkey keys={['Escape']} />
    </div>
  ),
}

export const OnDarkSurface: Story = {
  render: () => (
    <div style={{ padding: 16, borderRadius: 12, background: '#212529', color: '#fff' }}>
      <Hotkey keys={['Mod', 'Enter']} />
    </div>
  ),
}
