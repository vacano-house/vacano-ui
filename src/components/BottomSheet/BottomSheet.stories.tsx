import { useState } from 'react'

import { Button, Input, Select } from '..'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { BottomSheet as BottomSheetComponent } from './BottomSheet'
import type { BottomSheetProps } from './types'
import { Copy, Edit, Share2, Trash2 } from '../../icons/Lucide'

const meta: Meta<typeof BottomSheetComponent> = {
  title: 'components/BottomSheet',
  component: BottomSheetComponent,
  parameters: {
    layout: 'centered',
    controls: {
      include: [
        'title',
        'closeOnOverlayClick',
        'closeOnEscape',
        'swipeToClose',
        'showHandle',
        'showCloseButton',
        'maxHeight',
        'fullHeight',
      ],
    },
  },
  args: {
    open: false,
    title: 'Sheet title',
    closeOnOverlayClick: true,
    closeOnEscape: true,
    swipeToClose: true,
    showHandle: true,
    showCloseButton: true,
    maxHeight: '90dvh',
    fullHeight: false,
  },
  argTypes: {
    title: { control: 'text' },
    closeOnOverlayClick: { control: 'boolean' },
    closeOnEscape: { control: 'boolean' },
    swipeToClose: { control: 'boolean' },
    showHandle: { control: 'boolean' },
    showCloseButton: { control: 'boolean' },
    maxHeight: { control: 'text' },
    fullHeight: { control: 'boolean' },
  },
}

export default meta

type Story = StoryObj<typeof BottomSheetComponent>

const paragraphStyle = { margin: 0, color: '#495057', fontSize: 14, lineHeight: 1.5 }

const PlaygroundStory = (args: BottomSheetProps) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open sheet</Button>
      <BottomSheetComponent {...args} open={open} onClose={() => setOpen(false)}>
        <p style={paragraphStyle}>
          Drag the handle or the header down to close, press Escape, tap the overlay or use the
          close button.
        </p>
      </BottomSheetComponent>
    </>
  )
}

export const Playground: Story = {
  render: (args) => <PlaygroundStory {...args} />,
}

const ACTIONS = [
  { label: 'Edit', icon: <Edit /> },
  { label: 'Duplicate', icon: <Copy /> },
  { label: 'Share', icon: <Share2 /> },
]

const ActionMenuStory = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open actions</Button>
      <BottomSheetComponent open={open} onClose={() => setOpen(false)} title="Invoice #1024">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {ACTIONS.map((action) => (
            <Button
              key={action.label}
              variant="transparent"
              icon={action.icon}
              fullWidth
              onClick={() => setOpen(false)}
            >
              {action.label}
            </Button>
          ))}
          <Button variant="danger" icon={<Trash2 />} fullWidth onClick={() => setOpen(false)}>
            Delete
          </Button>
        </div>
      </BottomSheetComponent>
    </>
  )
}

export const ActionMenu: Story = {
  render: () => <ActionMenuStory />,
}

const WithTitleAndFooterStory = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open filters</Button>
      <BottomSheetComponent
        open={open}
        onClose={() => setOpen(false)}
        title="Filters"
        footer={
          <>
            <Button variant="system" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Apply</Button>
          </>
        }
      >
        <p style={paragraphStyle}>
          The footer is pinned to the bottom of the sheet and stays visible while the body scrolls.
        </p>
      </BottomSheetComponent>
    </>
  )
}

export const WithTitleAndFooter: Story = {
  name: 'With Title and Footer',
  render: () => <WithTitleAndFooterStory />,
}

const LongContentStory = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open terms</Button>
      <BottomSheetComponent
        open={open}
        onClose={() => setOpen(false)}
        title="Terms of service"
        footer={
          <Button fullWidth onClick={() => setOpen(false)}>
            Accept
          </Button>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {Array.from({ length: 30 }, (_, index) => (
            <p key={index} style={paragraphStyle}>
              {index + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
              tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
            </p>
          ))}
        </div>
      </BottomSheetComponent>
    </>
  )
}

export const LongContent: Story = {
  render: () => <LongContentStory />,
}

const WithoutHandleStory = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open sheet</Button>
      <BottomSheetComponent
        open={open}
        onClose={() => setOpen(false)}
        title="No grab bar"
        showHandle={false}
      >
        <p style={paragraphStyle}>
          Without the handle the header is still a drag area. Close with the button, Escape or the
          overlay.
        </p>
      </BottomSheetComponent>
    </>
  )
}

export const WithoutHandle: Story = {
  render: () => <WithoutHandleStory />,
}

const COUNTRIES = [
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
  { value: 'it', label: 'Italy' },
  { value: 'es', label: 'Spain' },
]

const FormInsideStory = () => {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [country, setCountry] = useState('')

  return (
    <>
      <Button onClick={() => setOpen(true)}>Edit address</Button>
      <BottomSheetComponent
        open={open}
        onClose={() => setOpen(false)}
        title="Shipping address"
        footer={
          <>
            <Button variant="system" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Save</Button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Input
            label="Full name"
            placeholder="Jane Doe"
            value={name}
            onChange={(event) => setName(event.target.value)}
            fullWidth
            autoFocus
          />
          <Select
            label="Country"
            placeholder="Select a country"
            value={country}
            options={COUNTRIES}
            onChange={setCountry}
            portalRenderNode={document.body}
            fullWidth
          />
        </div>
      </BottomSheetComponent>
    </>
  )
}

export const FormInside: Story = {
  render: () => <FormInsideStory />,
}
