import type { Meta, StoryObj } from '@storybook/react-vite'

import { Kbd } from './Kbd'

const meta: Meta<typeof Kbd> = {
  title: 'components/Kbd',
  component: Kbd,
  parameters: { layout: 'centered' },
  args: { children: '⌘', size: 'default' },
  argTypes: {
    size: { control: 'select', options: ['compact', 'default'] },
  },
}

export default meta

type Story = StoryObj<typeof Kbd>

export const Playground: Story = {}

export const Keys: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
      {['⌘', '⌥', '⌃', '⇧', '↵', 'Esc', '⌫', 'Tab', 'K', '/', 'Space'].map((key) => (
        <Kbd key={key}>{key}</Kbd>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Kbd size="compact">K</Kbd>
      <Kbd>K</Kbd>
    </div>
  ),
}

export const InText: Story = {
  render: () => (
    <p style={{ fontSize: 14 }}>
      Press <Kbd>Esc</Kbd> to close the dialog.
    </p>
  ),
}
