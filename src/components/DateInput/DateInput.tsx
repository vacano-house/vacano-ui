import {
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react'

import { DATE_INPUT_SIZE_PROPS, DEFAULT_DATE_INPUT_LABELS } from './constants'
import {
  formatDateText,
  formatRangeText,
  getDatePlaceholder,
  maskDateText,
  maskRangeText,
  parseDateText,
  parseRangeText,
  RANGE_SEPARATOR,
  type DateParseResult,
} from './helpers'
import {
  StyledCalendarButton,
  StyledContainer,
  StyledField,
  StyledInput,
  StyledLabel,
  StyledMessage,
} from './styled'
import { DateInputProps } from './types'
import { Calendar, type CalendarProps, type DateRangeValue } from '../Calendar'
import { HotkeyHint } from '../shared/hotkey'
import { PickerPopup, useMobilePicker } from '../shared/pickerPopup'
import { Calendar as CalendarIcon } from '../../icons/Lucide'
import { newClassNameGetter, useHotkey } from '../../lib'

const css = newClassNameGetter('date-input')

type InputError = 'invalid' | 'out-of-range' | null

/** Props the field consumes; the rest are native input attributes */
const OWN_PROPS = new Set<string>([
  'className',
  'classnames',
  'disabled',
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
  'onBlur',
  'onChange',
  'onClick',
  'onKeyDown',
  'onPreset',
  'placeholder',
  'portalRenderNode',
  'presets',
  'range',
  'readOnly',
  'ref',
  'size',
  'value',
  'variant',
  'weekStartsOn',
  'withTime',
])

const omitOwnProps = (props: DateInputProps) =>
  Object.fromEntries(Object.entries(props).filter(([key]) => !OWN_PROPS.has(key)))

const errorOf = (...results: DateParseResult[]): InputError => {
  if (results.some((r) => r.status === 'invalid')) return 'invalid'
  if (results.some((r) => r.status === 'out-of-range')) return 'out-of-range'
  return null
}

const settled = (r: DateParseResult) => r.status === 'valid' || r.status === 'empty'
const dateOf = (r: DateParseResult): Date | null =>
  r.status === 'valid' || r.status === 'missing-time' || r.status === 'out-of-range' ? r.date : null

const sameDate = (a: Date | null, b: Date | null) =>
  (a?.getTime() ?? null) === (b?.getTime() ?? null)

/**
 * A date field you can type into or pick from: `dd.mm.yyyy` with separators inserted while
 * typing, and a calendar under the field (a bottom sheet on phones). One date or a period;
 * a day, a month or a year; optionally with a time.
 */
export const DateInput = (props: DateInputProps) => {
  const {
    className,
    classnames,
    disabled = false,
    fullWidth = false,
    hotkey,
    hotkeyOptions,
    label,
    locale = 'en',
    maxDate,
    message,
    minDate,
    mobile = 'auto',
    mode = 'date',
    numberOfMonths = 1,
    onBlur,
    onClick,
    onKeyDown,
    placeholder,
    portalRenderNode,
    readOnly = false,
    ref,
    size = 'default',
    variant = 'normal',
    weekStartsOn = 1,
    withTime = false,
  } = props
  const rest = omitOwnProps(props)
  const labels = { ...DEFAULT_DATE_INPUT_LABELS, ...props.labels }

  const timeEnabled = withTime && mode === 'date'
  const textOptions = { mode, withTime: timeEnabled }
  const parseOptions = { ...textOptions, minDate, maxDate }

  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const presetPicked = useRef(false)
  const focusedRef = useRef(false)
  useImperativeHandle(ref, () => inputRef.current!, [])

  const isMobile = useMobilePicker(mobile)
  const [open, setOpen] = useState(false)
  const [keyboardOpened, setKeyboardOpened] = useState(false)
  const [error, setError] = useState<InputError>(null)

  const formatValue = (): string =>
    props.range
      ? formatRangeText(props.value, textOptions)
      : formatDateText(props.value, textOptions)

  const formatted = formatValue()
  const [text, setText] = useState(formatted)

  /** Whether `candidate` already stands for the current value (so typing is not overwritten) */
  const representsValue = (candidate: string): boolean => {
    if (props.range) {
      const { start, end } = parseRangeText(candidate, parseOptions)
      return formatRangeText([dateOf(start), dateOf(end)], textOptions) === formatted
    }
    const result = parseDateText(candidate, parseOptions)
    return formatDateText(dateOf(result), textOptions) === formatted
  }

  useEffect(() => {
    if (focusedRef.current && representsValue(text)) return
    setText(formatted)
    setError(null)
    // the value changed from outside: calendar pick, preset, form reset
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formatted])

  const id = useId()
  const inputId = props.id ?? `${id}-input`
  const messageId = `${id}-message`

  const hotkeyState = useHotkey(hotkey, () => inputRef.current?.focus(), {
    ...hotkeyOptions,
    enabled: !disabled,
    description: hotkeyOptions?.description ?? (label ? `Focus ${label}` : undefined),
  })

  const canOpen = !disabled && !readOnly

  const openCalendar = (byKeyboard: boolean) => {
    if (!canOpen) return
    setKeyboardOpened(byKeyboard)
    setOpen(true)
  }

  const closeCalendar = () => setOpen(false)

  /* ------------------------------- Typing -------------------------------- */

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const masked = props.range
      ? maskRangeText(event.target.value, textOptions)
      : maskDateText(event.target.value, textOptions)
    setText(masked)

    if (props.range) {
      const { start, end } = parseRangeText(masked, parseOptions)
      setError(errorOf(start, end))
      if (settled(start) && settled(end)) {
        const next: DateRangeValue = [dateOf(start), dateOf(end)]
        if (!sameDate(next[0], props.value[0]) || !sameDate(next[1], props.value[1])) {
          props.onChange(next)
        }
      }
      return
    }

    const result = parseDateText(masked, parseOptions)
    setError(errorOf(result))
    if (result.status === 'valid' && !sameDate(result.date, props.value))
      props.onChange(result.date)
    if (result.status === 'empty' && props.value) props.onChange(null)
  }

  /** Leaving the field: a date without its time gets 00:00 (23:59 for an end); the rest is tidied */
  const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    focusedRef.current = false

    if (props.range) {
      const { start, end } = parseRangeText(text, parseOptions)
      const complete = (r: DateParseResult) => r.status === 'missing-time' || settled(r)
      if (
        complete(start) &&
        complete(end) &&
        (start.status === 'missing-time' || end.status === 'missing-time')
      ) {
        const [from, to] = [dateOf(start), dateOf(end)]
        // ends typed without times are swapped here: the parser only orders complete ends
        const next: DateRangeValue = from && to && to < from ? [to, from] : [from, to]
        props.onChange(next)
        setText(formatRangeText(next, textOptions))
      } else {
        setText(formatted)
      }
    } else {
      const result = parseDateText(text, parseOptions)
      if (result.status === 'missing-time') {
        props.onChange(result.date)
        setText(formatDateText(result.date, textOptions))
      } else {
        setText(formatted)
      }
    }

    setError(null)
    onBlur?.(event)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    if (event.key === 'ArrowDown' && !open && !isMobile) {
      event.preventDefault()
      openCalendar(true)
    }
  }

  const handleInputClick = (event: MouseEvent<HTMLInputElement>) => {
    onClick?.(event)
    // on a phone a tap brings up the keyboard to type; the button opens the calendar
    if (!open && !isMobile) openCalendar(false)
  }

  const handleFieldMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement
    if (target === inputRef.current || target.closest('button')) return
    event.preventDefault()
    inputRef.current?.focus()
  }

  /* ------------------------------- Picking ------------------------------- */

  const afterPick = (complete: boolean) => {
    if (presetPicked.current || (complete && !timeEnabled)) closeCalendar()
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
          setText(formatRangeText(next, textOptions))
          setError(null)
          afterPick(Boolean(next[0] && next[1]))
        },
      }
    }

    return {
      ...shared,
      value: props.value,
      presets: props.presets,
      onPreset: (preset) => {
        presetPicked.current = true
        props.onPreset?.(preset)
      },
      onChange: (next: Date) => {
        props.onChange(next)
        setText(formatDateText(next, textOptions))
        setError(null)
        afterPick(true)
      },
    }
  }

  /* -------------------------------- Render ------------------------------- */

  const shownVariant = error ? 'error' : variant
  const shownMessage =
    error === 'invalid'
      ? labels.invalidDate
      : error === 'out-of-range'
        ? labels.outOfRange
        : message
  const datePlaceholder = getDatePlaceholder(textOptions)
  const placeholderText =
    placeholder ??
    (props.range ? `${datePlaceholder}${RANGE_SEPARATOR}${datePlaceholder}` : datePlaceholder)

  return (
    <StyledContainer
      ref={containerRef}
      $fullWidth={fullWidth}
      className={css('container', className)}
    >
      {label && (
        <StyledLabel variant={shownVariant} className={css('label', classnames?.label)}>
          {label}
        </StyledLabel>
      )}
      <StyledField
        $size={size}
        $variant={shownVariant}
        $disabled={disabled}
        $open={open && !isMobile}
        onMouseDown={handleFieldMouseDown}
        className={css('field', classnames?.field)}
      >
        <StyledInput
          {...rest}
          ref={inputRef}
          id={inputId}
          type="text"
          role="combobox"
          inputMode="numeric"
          autoComplete="off"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-invalid={shownVariant === 'error' || undefined}
          aria-label={rest['aria-label'] ?? label}
          aria-describedby={
            [rest['aria-describedby'], shownMessage ? messageId : undefined]
              .filter(Boolean)
              .join(' ') || undefined
          }
          aria-keyshortcuts={hotkeyState.ariaKeyShortcuts}
          value={text}
          placeholder={placeholderText}
          disabled={disabled}
          readOnly={readOnly}
          onChange={handleChange}
          onFocus={(event) => {
            focusedRef.current = true
            props.onFocus?.(event)
          }}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          onClick={handleInputClick}
          $variant={shownVariant}
          className={css('input', classnames?.input)}
        />
        <HotkeyHint hotkey={hotkeyState} size={size} reveal="field" />
        <StyledCalendarButton
          type="button"
          tabIndex={-1}
          aria-label={labels.openCalendar}
          aria-expanded={open}
          disabled={!canOpen}
          onClick={() => (open ? closeCalendar() : openCalendar(true))}
          $size={size}
          className={css('button', classnames?.button)}
        >
          <CalendarIcon size={DATE_INPUT_SIZE_PROPS[size].icon} />
        </StyledCalendarButton>
      </StyledField>

      <PickerPopup
        open={open}
        mobile={isMobile}
        anchorRef={containerRef}
        returnFocusRef={inputRef}
        onClose={closeCalendar}
        title={label ?? labels.sheetTitle}
        closeLabel={labels.close}
        portalRenderNode={portalRenderNode}
        className={css('calendar', classnames?.calendar)}
      >
        {(fullWidthCalendar) => <Calendar {...calendarProps(fullWidthCalendar)} />}
      </PickerPopup>

      {shownMessage && (
        <StyledMessage
          id={messageId}
          variant={shownVariant}
          className={css('message', classnames?.message)}
        >
          {shownMessage}
        </StyledMessage>
      )}
    </StyledContainer>
  )
}
