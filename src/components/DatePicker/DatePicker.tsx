import { useCallback, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'

import { formatDateGo, getDefaultDisplayFormat } from './helpers'
import {
  StyledContainer,
  StyledLabel,
  StyledMessage,
  StyledTrigger,
  StyledTriggerIcon,
  StyledTriggerText,
} from './styled'
import { DatePickerProps } from './types'
import { Calendar, type CalendarProps, type DateRangeValue } from '../Calendar'
import { HotkeyHint } from '../shared/hotkey'
import { PickerPopup, useMobilePicker } from '../shared/pickerPopup'
import { ChevronDown } from '../../icons/Lucide'
import { newClassNameGetter, useHotkey } from '../../lib'

const css = newClassNameGetter('date-picker')

const RANGE_SEPARATOR = ' – '

/** Props the picker consumes; everything else goes to the root element */
const OWN_PROPS = new Set<string>([
  'className',
  'classnames',
  'disabled',
  'displayFormat',
  'fullWidth',
  'hotkey',
  'hotkeyOptions',
  'label',
  'labels',
  'locale',
  'maxDate',
  'message',
  'minDate',
  'mobile',
  'mode',
  'numberOfMonths',
  'onChange',
  'onClose',
  'onOpen',
  'onPreset',
  'open',
  'placeholder',
  'portalRenderNode',
  'presets',
  'range',
  'ref',
  'size',
  'value',
  'variant',
  'weekStartsOn',
  'withTime',
])

const omitPickerProps = (props: DatePickerProps) =>
  Object.fromEntries(Object.entries(props).filter(([key]) => !OWN_PROPS.has(key)))

/**
 * A field-like button that opens a calendar: one date or a period, a day, a month or a
 * year, in a popup under the field or a bottom sheet on phones.
 */
export const DatePicker = (props: DatePickerProps) => {
  const {
    className,
    classnames,
    disabled = false,
    displayFormat,
    fullWidth = false,
    hotkey,
    hotkeyOptions,
    label,
    labels,
    locale = 'en',
    maxDate,
    message,
    minDate,
    mobile = 'auto',
    mode = 'date',
    numberOfMonths = 1,
    onClose,
    onOpen,
    open: controlledOpen,
    placeholder,
    portalRenderNode,
    ref,
    size = 'default',
    variant = 'normal',
    weekStartsOn = 1,
    withTime = false,
  } = props
  const rest = omitPickerProps(props)

  const [internalOpen, setInternalOpen] = useState(false)
  const [keyboardOpened, setKeyboardOpened] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const presetPicked = useRef(false)

  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : internalOpen
  const isMobile = useMobilePicker(mobile)
  const timeEnabled = withTime && mode === 'date'

  const format = displayFormat ?? `${getDefaultDisplayFormat(mode)}${timeEnabled ? ' 15:04' : ''}`
  const blank = format.replace(/2006|06|January|Jan|01|02|15|04/g, '__')

  const displayValue = useMemo(() => {
    const show = (date: Date) => formatDateGo(date, format, locale)
    if (!props.range) return props.value ? show(props.value) : null
    const [start, end] = props.value
    if (!start && !end) return null
    return `${start ? show(start) : '…'}${RANGE_SEPARATOR}${end ? show(end) : '…'}`
  }, [format, locale, props.range, props.value])

  const placeholderText =
    placeholder ?? (props.range ? `${blank}${RANGE_SEPARATOR}${blank}` : blank)

  const handleOpen = useCallback(
    (byKeyboard: boolean) => {
      if (disabled) return
      setKeyboardOpened(byKeyboard)
      if (!isControlled) setInternalOpen(true)
      onOpen?.()
    },
    [disabled, isControlled, onOpen],
  )

  const handleClose = useCallback(() => {
    if (!isControlled) setInternalOpen(false)
    onClose?.()
  }, [isControlled, onClose])

  const hotkeyState = useHotkey(
    hotkey,
    () => {
      triggerRef.current?.focus()
      if (!open) handleOpen(true)
    },
    {
      ...hotkeyOptions,
      enabled: !disabled,
      description: hotkeyOptions?.description ?? (label ? `Open ${label}` : undefined),
    },
  )

  const handleTriggerClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (open) handleClose()
    // a click fired by Enter / Space has no pointer details
    else handleOpen(event.detail === 0)
  }

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' && !open) {
      event.preventDefault()
      handleOpen(true)
    }
  }

  /** Closes once the value is complete; a preset always closes */
  const afterPick = (complete: boolean) => {
    if (presetPicked.current || (complete && !timeEnabled)) handleClose()
    presetPicked.current = false
  }

  const calendarProps = (fullWidthCalendar: boolean): CalendarProps => {
    const shared = {
      mode,
      locale,
      weekStartsOn,
      minDate,
      maxDate,
      withTime: timeEnabled,
      labels,
      fullWidth: fullWidthCalendar,
      numberOfMonths: fullWidthCalendar ? 1 : numberOfMonths,
      autoFocus: keyboardOpened,
      classnames: { header: classnames?.header, grid: classnames?.grid, cell: classnames?.cell },
    }

    if (props.range) {
      return {
        ...shared,
        range: true,
        value: props.value,
        presets: props.presets,
        onPreset: (preset) => {
          presetPicked.current = true
          props.onPreset?.(preset)
        },
        onChange: (next: DateRangeValue) => {
          props.onChange(next)
          afterPick(Boolean(next[0] && next[1]))
        },
      }
    }

    return {
      ...shared,
      value: props.value ?? null,
      presets: props.presets,
      onPreset: (preset) => {
        presetPicked.current = true
        props.onPreset?.(preset)
      },
      onChange: (next: Date) => {
        props.onChange?.(next)
        afterPick(true)
      },
    }
  }

  return (
    <StyledContainer
      {...rest}
      ref={(node) => {
        containerRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      }}
      $fullWidth={fullWidth}
      className={css('container', className)}
    >
      {label && <StyledLabel variant={variant}>{label}</StyledLabel>}
      <StyledTrigger
        ref={triggerRef}
        type="button"
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={label ? [label, displayValue].filter(Boolean).join(', ') : undefined}
        aria-keyshortcuts={hotkeyState.ariaKeyShortcuts}
        $size={size}
        $variant={variant}
        $disabled={disabled}
        $open={open}
        $hasValue={Boolean(displayValue)}
        className={css('trigger', classnames?.trigger)}
      >
        <StyledTriggerText>{displayValue ?? placeholderText}</StyledTriggerText>
        <HotkeyHint hotkey={hotkeyState} size={size} reveal="field" />
        <StyledTriggerIcon $open={open}>
          <ChevronDown size={size === 'compact' ? 16 : 20} />
        </StyledTriggerIcon>
      </StyledTrigger>

      <PickerPopup
        open={open}
        mobile={isMobile}
        anchorRef={containerRef}
        returnFocusRef={triggerRef}
        onClose={handleClose}
        title={label ?? labels?.sheetTitle ?? 'Select date'}
        closeLabel={labels?.close}
        portalRenderNode={portalRenderNode}
        className={css('calendar', classnames?.calendar)}
      >
        {(fullWidthCalendar) => <Calendar {...calendarProps(fullWidthCalendar)} />}
      </PickerPopup>

      {message && <StyledMessage variant={variant}>{message}</StyledMessage>}
    </StyledContainer>
  )
}
