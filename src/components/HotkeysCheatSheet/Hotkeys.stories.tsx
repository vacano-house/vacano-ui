import { useCallback, useState, type ReactNode } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { HotkeysCheatSheet } from './HotkeysCheatSheet'
import { Button } from '../Button'
import { Checkbox } from '../Checkbox'
import { ConfirmationProvider, useConfirmation } from '../Confirmation'
import { DatePicker } from '../DatePicker'
import { Drawer } from '../Drawer'
import { Hotkey } from '../Hotkey'
import { Input } from '../Input'
import { Kbd } from '../Kbd'
import { Modal } from '../Modal'
import { MultiSelect } from '../MultiSelect'
import { Select } from '../Select'
import { Tabs } from '../Tabs'
import { Tags } from '../Tags'
import { Textarea } from '../Textarea'
import { Toggle } from '../Toggle'
import { ToggleCard } from '../ToggleCard'
import { Plus, Save, Search, SlidersHorizontal, Trash2 } from '../../icons/Lucide'
import { HotkeyHintsMode, HotkeysProvider, useHotkey, useHotkeys } from '../../lib'

const meta: Meta = {
  title: 'Hotkeys/Overview',
  parameters: { layout: 'fullscreen' },
}

export default meta

type Story = StoryObj

const STATUSES = [
  { value: 'todo', label: 'To do' },
  { value: 'progress', label: 'In progress' },
  { value: 'done', label: 'Done' },
]

const PEOPLE = [
  { value: 'anna', label: 'Anna' },
  { value: 'boris', label: 'Boris' },
  { value: 'chen', label: 'Chen' },
  { value: 'dana', label: 'Dana' },
]

const HINT_TABS = [
  { value: 'hover', label: 'Hints on hover' },
  { value: 'always', label: 'Always' },
  { value: 'never', label: 'Never' },
]

const muted = { fontSize: 12, color: '#6b7280' }

const Panel = ({ title, children }: { title: string; children: ReactNode }) => (
  <section
    style={{
      display: 'grid',
      gap: 16,
      alignContent: 'start',
      padding: 20,
      border: '1px solid #e5e7eb',
      borderRadius: 16,
      background: '#fff',
    }}
  >
    <div style={{ fontSize: 13, fontWeight: 600 }}>{title}</div>
    {children}
  </section>
)

/* -------------------------------------------------------------------------- */
/*                                 Playground                                 */
/* -------------------------------------------------------------------------- */

const Workspace = ({
  hints,
  onHintsChange,
}: {
  hints: HotkeyHintsMode
  onHintsChange: (hints: HotkeyHintsMode) => void
}) => {
  const { enabled, setEnabled } = useHotkeys()
  const { show } = useConfirmation()

  const [log, setLog] = useState<string[]>([])
  const [tab, setTab] = useState('overview')
  const [status, setStatus] = useState('')
  const [due, setDue] = useState<Date | null>(null)
  const [people, setPeople] = useState<string[]>([])
  const [labels, setLabels] = useState<string[]>(['design'])
  const [urgent, setUrgent] = useState(false)
  const [notify, setNotify] = useState(true)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [onlyMine, setOnlyMine] = useState(false)
  const [archived, setArchived] = useState(false)
  const [compact, setCompact] = useState(false)

  const record = useCallback((entry: string) => {
    setLog((prev) => [`${new Date().toLocaleTimeString()} · ${entry}`, ...prev].slice(0, 8))
  }, [])

  // A hotkey without a component: plain useHotkey
  useHotkey(['Mod', 'Shift', 'L'], () => setLog([]), {
    description: 'Clear event log',
    group: 'App',
  })

  return (
    <div
      style={{
        display: 'grid',
        alignContent: 'start',
        gap: 20,
        padding: 24,
        background: '#f8f9fa',
        minHeight: '100vh',
      }}
    >
      <header
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 16,
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'grid', gap: 4 }}>
          <div style={{ fontSize: 20, fontWeight: 700 }}>Hotkeys playground</div>
          <div style={muted}>
            Hover any control to see its shortcut. Press <Hotkey keys={['Shift', '/']} /> for the
            full list.
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Tabs
            tabs={HINT_TABS}
            value={hints}
            onChange={(value) => onHintsChange(value as HotkeyHintsMode)}
          />
          <Toggle
            label="Hotkeys enabled"
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
          />
        </div>
      </header>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <Button icon={<Plus />} hotkey={['C']} onClick={() => record('Create issue')}>
          Create
        </Button>
        <Button
          icon={<Save />}
          variant="system"
          hotkey={['Mod', 'S']}
          onClick={() => record('Saved')}
        >
          Save
        </Button>
        <Button
          icon={<SlidersHorizontal />}
          variant="transparent"
          hotkey={['F']}
          onClick={() => setFiltersOpen(true)}
        >
          Filters
        </Button>
        <Button variant="transparent" hotkey={['Mod', ',']} onClick={() => setSettingsOpen(true)}>
          Settings
        </Button>
        <Button
          icon={<Trash2 />}
          variant="danger"
          hotkey={['Mod', 'Backspace']}
          hotkeyOptions={{ group: 'Danger zone' }}
          onClick={() =>
            show(
              'Delete this issue? This cannot be undone.',
              () => record('Deleted'),
              () => record('Delete cancelled'),
            )
          }
        >
          Delete
        </Button>
        <Button variant="ghost" hotkey={['Shift', '/']} onClick={() => setSheetOpen(true)}>
          Shortcuts
        </Button>
      </div>

      <Tabs
        value={tab}
        onChange={(value) => {
          setTab(value)
          record(`Tab: ${value}`)
        }}
        tabs={[
          { value: 'overview', label: 'Overview', hotkey: ['1'] },
          { value: 'activity', label: 'Activity', hotkey: ['2'] },
          { value: 'history', label: 'History', hotkey: ['3'] },
        ]}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 360px', gap: 20 }}>
        <Panel title="Issue">
          <Input
            label="Search"
            prefix={<Search />}
            placeholder="Search issues…"
            hotkey={['/']}
            fullWidth
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <Select
              label="Status"
              placeholder="Select status"
              options={STATUSES}
              value={status}
              onChange={(value) => {
                setStatus(value)
                record(`Status: ${value}`)
              }}
              hotkey={['S']}
              fullWidth
            />
            <DatePicker
              label="Due date"
              placeholder="Pick a date"
              value={due}
              onChange={(value) => {
                setDue(value)
                record('Due date changed')
              }}
              hotkey={['D']}
              fullWidth
            />
          </div>
          <MultiSelect
            label="Assignees"
            placeholder="Assign people"
            options={PEOPLE}
            value={people}
            onChange={setPeople}
            hotkey={['A']}
          />
          <Tags
            label="Labels"
            placeholder="Add label"
            value={labels}
            onChange={setLabels}
            hotkey={['L']}
          />
          <Textarea label="Notes" placeholder="Write a note…" hotkey={['N']} fullWidth />
          <div style={{ display: 'flex', gap: 24 }}>
            <Checkbox
              label="Urgent"
              checked={urgent}
              onChange={(e) => {
                setUrgent(e.target.checked)
                record(`Urgent: ${e.target.checked ? 'on' : 'off'}`)
              }}
              hotkey={['U']}
            />
            <Toggle
              label="Notify watchers"
              checked={notify}
              onChange={(e) => {
                setNotify(e.target.checked)
                record(`Notify: ${e.target.checked ? 'on' : 'off'}`)
              }}
              hotkey={['W']}
            />
          </div>
        </Panel>

        <div style={{ display: 'grid', gap: 20, alignContent: 'start' }}>
          <Panel title="Registered right now">
            <HotkeysCheatSheet showInactive />
          </Panel>
          <Panel title="Event log">
            {log.length === 0 ? (
              <div style={muted}>Press a shortcut…</div>
            ) : (
              <div style={{ display: 'grid', gap: 6, fontSize: 13 }}>
                {log.map((entry, index) => (
                  <div key={`${entry}-${index}`} style={{ opacity: index === 0 ? 1 : 0.6 }}>
                    {entry}
                  </div>
                ))}
              </div>
            )}
          </Panel>
        </div>
      </div>

      <Modal open={settingsOpen} width="420px" animated>
        <div style={{ display: 'grid', gap: 16, padding: 24 }}>
          <div style={{ fontSize: 18, fontWeight: 600 }}>Settings</div>
          <div style={muted}>
            The modal opens a hotkey layer: page shortcuts are suspended until it closes.
          </div>
          <ToggleCard
            label="Compact mode"
            description="Denser lists and tables"
            checked={compact}
            onChange={(e) => setCompact(e.target.checked)}
            hotkey={['M']}
            fullWidth
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <Button
              variant="transparent"
              hotkey={['Escape']}
              onClick={() => setSettingsOpen(false)}
            >
              Cancel
            </Button>
            <Button
              hotkey={['Mod', 'Enter']}
              onClick={() => {
                setSettingsOpen(false)
                record('Settings applied')
              }}
            >
              Apply
            </Button>
          </div>
        </div>
      </Modal>

      <Drawer open={filtersOpen} onClose={() => setFiltersOpen(false)} size="360px" animated>
        <div style={{ display: 'grid', gap: 16, padding: 24 }}>
          <div style={{ fontSize: 18, fontWeight: 600 }}>Filters</div>
          <div style={muted}>
            Press <Kbd>Esc</Kbd> to close: the drawer passes <code>onClose</code>.
          </div>
          <Checkbox
            label="Only mine"
            checked={onlyMine}
            onChange={(e) => setOnlyMine(e.target.checked)}
            hotkey={['M']}
          />
          <Checkbox
            label="Include archived"
            checked={archived}
            onChange={(e) => setArchived(e.target.checked)}
            hotkey={['R']}
          />
        </div>
      </Drawer>

      <Modal open={sheetOpen} onClose={() => setSheetOpen(false)} width="440px" animated>
        <div style={{ display: 'grid', gap: 16, padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 18, fontWeight: 600 }}>Keyboard shortcuts</div>
            <Hotkey keys={['Escape']} />
          </div>
          <div style={muted}>Page shortcuts, listed while this layer is open:</div>
          <HotkeysCheatSheet showInactive />
        </div>
      </Modal>
    </div>
  )
}

const PlaygroundDemo = () => {
  const [enabled, setEnabled] = useState(true)
  const [hints, setHints] = useState<HotkeyHintsMode>('hover')

  return (
    <HotkeysProvider enabled={enabled} onEnabledChange={setEnabled} hints={hints}>
      <ConfirmationProvider>
        <Workspace hints={hints} onHintsChange={setHints} />
      </ConfirmationProvider>
    </HotkeysProvider>
  )
}

export const Playground: Story = {
  render: () => <PlaygroundDemo />,
}

/* -------------------------------------------------------------------------- */
/*                                   Display                                  */
/* -------------------------------------------------------------------------- */

const COMBOS: { label: string; keys: Parameters<typeof Hotkey>[0]['keys'] }[] = [
  { label: 'Command palette', keys: ['Mod', 'K'] },
  { label: 'Save', keys: ['Mod', 'S'] },
  { label: 'Redo', keys: ['Mod', 'Shift', 'Z'] },
  { label: 'Submit', keys: ['Mod', 'Enter'] },
  { label: 'Search', keys: ['/'] },
  { label: 'Close', keys: ['Escape'] },
  { label: 'Help', keys: ['Shift', '/'] },
  { label: 'Next item', keys: ['ArrowDown'] },
]

export const Display: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'grid', gap: 32, maxWidth: 640 }}>
      <div style={{ display: 'grid', gap: 8 }}>
        <div style={muted}>
          <code>Mod</code> renders ⌘ on macOS and Ctrl on Windows / Linux; modifiers are sorted in
          platform order.
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', rowGap: 12 }}>
          {COMBOS.map((combo) => (
            <div key={combo.label} style={{ display: 'contents' }}>
              <span style={{ fontSize: 14 }}>{combo.label}</span>
              <Hotkey keys={combo.keys} />
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: 'grid', gap: 8 }}>
        <div style={muted}>Keycaps tint from the text colour, so they fit any surface:</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          <span style={{ fontSize: 14 }}>
            Press <Hotkey keys={['Mod', 'K']} /> to search
          </span>
          <span
            style={{ padding: '8px 12px', borderRadius: 12, background: '#212529', color: '#fff' }}
          >
            <Hotkey keys={['Mod', 'Enter']} />
          </span>
          <span
            style={{ padding: '8px 12px', borderRadius: 12, background: '#0582ca', color: '#fff' }}
          >
            <Hotkey keys={['Shift', 'Escape']} />
          </span>
          <Hotkey keys={['Mod', 'K']} size="compact" />
        </div>
      </div>
    </div>
  ),
}

/* -------------------------------------------------------------------------- */
/*                                  Coverage                                  */
/* -------------------------------------------------------------------------- */

const CoverageDemo = ({ hints }: { hints: HotkeyHintsMode }) => {
  const [checked, setChecked] = useState(false)
  const [toggled, setToggled] = useState(false)
  const [tab, setTab] = useState('a')

  return (
    <HotkeysProvider hints={hints}>
      <div style={{ display: 'grid', gap: 20, maxWidth: 720 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <Button hotkey={['Mod', 'S']}>Save</Button>
          <Button variant="system" hotkey={['Mod', 'Enter']}>
            Submit
          </Button>
          <Button variant="transparent" hotkey={['Escape']}>
            Cancel
          </Button>
          <Button variant="danger" icon={<Trash2 />} hotkey={['Mod', 'Backspace']} />
          <Button size="compact" hotkey={['C']}>
            Compact
          </Button>
          <Button disabled hotkey={['X']}>
            Disabled
          </Button>
        </div>
        <Tabs
          value={tab}
          onChange={setTab}
          tabs={[
            { value: 'a', label: 'First', hotkey: ['1'] },
            { value: 'b', label: 'Second', hotkey: ['2'] },
            { value: 'c', label: 'Third', hotkey: ['3'] },
          ]}
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <Input label="Search" placeholder="Search…" hotkey={['/']} fullWidth />
          <Select
            label="Status"
            options={STATUSES}
            value=""
            placeholder="Select status"
            hotkey={['S']}
            fullWidth
          />
        </div>
        <div style={{ display: 'flex', gap: 24 }}>
          <Checkbox
            label="Checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            hotkey={['U']}
          />
          <Toggle
            label="Toggle"
            checked={toggled}
            onChange={(e) => setToggled(e.target.checked)}
            hotkey={['T']}
          />
        </div>
      </div>
    </HotkeysProvider>
  )
}

export const HintsOnHover: Story = {
  name: 'Hints: hover (default)',
  parameters: { layout: 'padded' },
  render: () => <CoverageDemo hints="hover" />,
}

export const HintsAlways: Story = {
  name: 'Hints: always',
  parameters: { layout: 'padded' },
  render: () => <CoverageDemo hints="always" />,
}

export const HintsNever: Story = {
  name: 'Hints: never',
  parameters: { layout: 'padded' },
  render: () => <CoverageDemo hints="never" />,
}
