import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'

import { DEFAULT_CALENDAR_LABELS } from './constants'
import {
  addMonths,
  compareAt,
  END_TIME,
  fromKey,
  getRangePosition,
  getYearPage,
  isOutOfBounds,
  isSameAt,
  isSameValue,
  moveFocus,
  normalizePresetValue,
  orderRange,
  START_TIME,
  startOfDay,
  startOfMonth,
  toKey,
  toPrecision,
  withTimeOf,
} from './helpers'
import {
  CalendarBaseProps,
  CalendarMode,
  CalendarPreset,
  CalendarSelectionProps,
  CalendarView,
  DateRangeValue,
} from './types'

type UseCalendarParams = CalendarBaseProps & CalendarSelectionProps

const BASE_VIEW: Record<CalendarMode, CalendarView> = {
  date: 'days',
  month: 'months',
  year: 'years',
}

const VIEW_MODE: Record<CalendarView, CalendarMode> = {
  days: 'date',
  months: 'month',
  years: 'year',
}

export type CalendarPresetItem = {
  key: string
  label: string
  active: boolean
  disabled: boolean
  select: () => void
}

export type CalendarTimeItem = {
  key: 'time' | 'start' | 'end'
  label: string
  date: Date | null
  change: (hours: number, minutes: number) => void
}

export const useCalendar = (params: UseCalendarParams) => {
  const {
    mode = 'date',
    numberOfMonths = 1,
    minDate,
    maxDate,
    weekStartsOn = 1,
    withTime = false,
    autoFocus = false,
  } = params
  const labels = { ...DEFAULT_CALENDAR_LABELS, ...params.labels }
  const months = Math.max(1, Math.floor(numberOfMonths))
  const timeEnabled = withTime && mode === 'date'
  const baseView = BASE_VIEW[mode]

  const today = startOfDay(new Date())
  const [start, end]: DateRangeValue = params.range ? params.value : [params.value, null]

  const initialFocus = useMemo(() => {
    const candidate = start ?? end ?? today
    return toPrecision(
      isOutOfBounds(candidate, mode, minDate, maxDate) ? (minDate ?? maxDate ?? today) : candidate,
      mode,
    )
    // only on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /** First month shown by the days grid */
  const [viewMonth, setViewMonth] = useState(() => startOfMonth(initialFocus))
  /** Year shown by the months grid */
  const [monthsYear, setMonthsYear] = useState(() => initialFocus.getFullYear())
  /** First year of the twelve shown by the years grid */
  const [yearsStart, setYearsStart] = useState(() => getYearPage(initialFocus.getFullYear())[0]!)
  /** A coarser grid opened over the calendar's own grid by its title */
  const [overlay, setOverlay] = useState<CalendarView | null>(null)
  const [focusDate, setFocusDate] = useState<Date>(initialFocus)
  const [hoverDate, setHoverDate] = useState<Date | null>(null)

  const view: CalendarView = overlay ?? baseView
  const rootRef = useRef<HTMLDivElement>(null)
  const moveDomFocus = useRef(autoFocus)

  // Keep the shown page in step with the value when it changes from outside (typing, presets)
  const startKey = start ? toKey(start) : ''
  const syncedStartKey = useRef(startKey)
  useEffect(() => {
    // the initial page already shows the value (clamped to the bounds): only follow changes
    if (syncedStartKey.current === startKey) return
    syncedStartKey.current = startKey
    if (!start) return
    const lastShown = addMonths(viewMonth, months - 1)
    if (
      mode === 'date' &&
      (compareAt(start, viewMonth, 'month') < 0 || compareAt(start, lastShown, 'month') > 0)
    ) {
      setViewMonth(startOfMonth(start))
    }
    if (mode === 'month') setMonthsYear(start.getFullYear())
    if (mode === 'year') setYearsStart(getYearPage(start.getFullYear())[0]!)
    setFocusDate(toPrecision(start, mode))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startKey])

  // Move the DOM focus after keyboard navigation (and on mount with autoFocus)
  useEffect(() => {
    if (!moveDomFocus.current) return
    moveDomFocus.current = false
    const button = rootRef.current?.querySelector<HTMLButtonElement>(
      `[data-view="${view}"] [data-date="${toKey(focusDate)}"]`,
    )
    button?.focus()
  }, [focusDate, view])

  /* ------------------------------ Selection ------------------------------ */

  const isDisabledAt = useCallback(
    (date: Date, gridView: CalendarView) =>
      isOutOfBounds(date, VIEW_MODE[gridView], minDate, maxDate),
    [maxDate, minDate],
  )

  const pickValue = (date: Date) => {
    if (isOutOfBounds(date, mode, minDate, maxDate)) return

    if (!params.range) {
      const next = timeEnabled
        ? withTimeOf(date, params.value, START_TIME)
        : toPrecision(date, mode)
      params.onChange(next)
      return
    }

    const asStart = (day: Date) =>
      timeEnabled ? withTimeOf(day, start, START_TIME) : toPrecision(day, mode)
    const asEnd = (day: Date, source: Date | null) =>
      timeEnabled ? withTimeOf(day, source, END_TIME) : toPrecision(day, mode)

    if (!start || end) {
      params.onChange([asStart(date), null])
    } else if (compareAt(date, start, mode) < 0) {
      // a second pick before the start: the two ends stay in order
      params.onChange([asStart(date), asEnd(start, null)])
    } else {
      params.onChange([start, asEnd(date, null)])
    }
    setHoverDate(null)
  }

  const selectCell = (date: Date, gridView: CalendarView) => {
    if (gridView === baseView) {
      pickValue(date)
      setFocusDate(toPrecision(date, mode))
      return
    }

    // navigating a coarser grid picks nothing: it goes back down
    if (gridView === 'years') {
      setMonthsYear(date.getFullYear())
      setOverlay(baseView === 'months' ? null : 'months')
      setFocusDate(new Date(date.getFullYear(), focusDate.getMonth(), 1))
      moveDomFocus.current = true
      return
    }

    // months grid over the days
    setViewMonth(startOfMonth(date))
    setOverlay(null)
    const day = Math.min(
      focusDate.getDate(),
      new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate(),
    )
    setFocusDate(new Date(date.getFullYear(), date.getMonth(), day))
    moveDomFocus.current = true
  }

  /* ----------------------------- Navigation ------------------------------ */

  const openOverlay = (next: CalendarView, panelDate?: Date) => {
    if (next === 'months') {
      const year = (panelDate ?? viewMonth).getFullYear()
      setMonthsYear(year)
      setFocusDate(new Date(year, (panelDate ?? focusDate).getMonth(), 1))
    } else {
      const year = view === 'months' ? monthsYear : (panelDate ?? viewMonth).getFullYear()
      setYearsStart(getYearPage(year)[0]!)
      setFocusDate(new Date(year, 0, 1))
    }
    setOverlay(next)
    moveDomFocus.current = true
  }

  const shiftView = (direction: -1 | 1) => {
    if (view === 'days') {
      setViewMonth((prev) => addMonths(prev, direction))
      setFocusDate((prev) => addMonths(prev, direction))
    } else if (view === 'months') {
      setMonthsYear((prev) => prev + direction)
      setFocusDate((prev) => addMonths(prev, 12 * direction))
    } else {
      setYearsStart((prev) => prev + 10 * direction)
      setFocusDate((prev) => addMonths(prev, 120 * direction))
    }
  }

  const navigation = (() => {
    if (view === 'days') {
      const lastShown = addMonths(viewMonth, months - 1)
      return {
        previousLabel: labels.previousMonth,
        nextLabel: labels.nextMonth,
        previousDisabled: Boolean(minDate && compareAt(viewMonth, minDate, 'month') <= 0),
        nextDisabled: Boolean(maxDate && compareAt(lastShown, maxDate, 'month') >= 0),
      }
    }
    if (view === 'months') {
      return {
        previousLabel: labels.previousYear,
        nextLabel: labels.nextYear,
        previousDisabled: Boolean(minDate && monthsYear <= minDate.getFullYear()),
        nextDisabled: Boolean(maxDate && monthsYear >= maxDate.getFullYear()),
      }
    }
    return {
      previousLabel: labels.previousYears,
      nextLabel: labels.nextYears,
      previousDisabled: Boolean(minDate && yearsStart <= minDate.getFullYear()),
      nextDisabled: Boolean(maxDate && yearsStart + 11 >= maxDate.getFullYear()),
    }
  })()

  /** Brings the page on screen to the focused date after keyboard moves */
  const revealFocus = (date: Date) => {
    if (view === 'days') {
      const lastShown = addMonths(viewMonth, months - 1)
      if (compareAt(date, viewMonth, 'month') < 0) setViewMonth(startOfMonth(date))
      else if (compareAt(date, lastShown, 'month') > 0) {
        setViewMonth(startOfMonth(addMonths(date, -(months - 1))))
      }
    } else if (view === 'months') {
      setMonthsYear(date.getFullYear())
    } else if (date.getFullYear() < yearsStart || date.getFullYear() > yearsStart + 11) {
      setYearsStart(getYearPage(date.getFullYear())[0]!)
    }
  }

  const handleGridKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const target = (event.target as HTMLElement).closest<HTMLElement>('[data-date]')
    if (!target?.dataset.date) return
    const current = fromKey(target.dataset.date)
    const next = moveFocus(current, event.key, view, event.shiftKey, weekStartsOn, yearsStart)
    if (!next) return

    event.preventDefault()
    const precise = toPrecision(next, VIEW_MODE[view])
    revealFocus(precise)
    setFocusDate(precise)
    moveDomFocus.current = true
    if (params.range && start && !end && view === baseView) setHoverDate(precise)
  }

  const handleCellFocus = (date: Date) => {
    setFocusDate(date)
    if (params.range && start && !end && view === baseView) setHoverDate(date)
  }

  const handleCellHover = (date: Date | null) => {
    if (params.range && start && !end) setHoverDate(date)
  }

  /* ------------------------------ Cell state ----------------------------- */

  const previewEnd = params.range && start && !end && hoverDate ? hoverDate : null
  const [bandStart, bandEnd] = previewEnd ? orderRange([start, previewEnd]) : [start, end]

  const getCellState = (date: Date, gridView: CalendarView) => {
    const cellMode = VIEW_MODE[gridView]
    const ownGrid = gridView === baseView
    const selected = ownGrid && (isSameAt(date, start, cellMode) || isSameAt(date, end, cellMode))
    const position =
      ownGrid && params.range ? getRangePosition(date, bandStart, bandEnd, cellMode) : undefined

    return {
      key: toKey(date),
      selected,
      position,
      preview: Boolean(previewEnd && position),
      previewEnd: Boolean(previewEnd && isSameAt(date, previewEnd, cellMode) && !selected),
      /** In a coarser grid opened for navigation: the month / year that holds the value */
      holdsValue: !ownGrid && (isSameAt(date, start, cellMode) || isSameAt(date, end, cellMode)),
      today: isSameAt(date, today, cellMode),
      disabled: isDisabledAt(date, gridView),
      focusable: isSameAt(date, focusDate, cellMode),
    }
  }

  /* -------------------------------- Presets ------------------------------ */

  const presetItems: CalendarPresetItem[] = (params.presets ?? []).map((preset) => {
    const raw = (preset as CalendarPreset<Date | DateRangeValue>).getValue(today)
    const { value, disabled } = normalizePresetValue(raw, mode, timeEnabled, minDate, maxDate)
    const current = params.range ? params.value : params.value

    return {
      key: preset.key,
      label: preset.label,
      disabled,
      active: isSameValue(current, value, timeEnabled ? 'date' : mode),
      select: () => {
        if (disabled) return
        if (params.range) {
          params.onPreset?.(preset as CalendarPreset<DateRangeValue>)
          params.onChange(value as DateRangeValue)
        } else {
          params.onPreset?.(preset as CalendarPreset<Date>)
          params.onChange(value as Date)
        }
        const first = value instanceof Date ? value : (value[0] ?? value[1])
        if (first) {
          setViewMonth(startOfMonth(first))
          setFocusDate(toPrecision(first, mode))
        }
        setOverlay(null)
      },
    }
  })

  /* --------------------------------- Time -------------------------------- */

  const setTime = (date: Date, hours: number, minutes: number) =>
    new Date(date.getFullYear(), date.getMonth(), date.getDate(), hours, minutes)

  const timeItems: CalendarTimeItem[] = !timeEnabled
    ? []
    : params.range
      ? [
          {
            key: 'start',
            label: labels.timeStart,
            date: start,
            change: (h, m) => start && params.onChange(orderRange([setTime(start, h, m), end])),
          },
          {
            key: 'end',
            label: labels.timeEnd,
            date: end,
            change: (h, m) => end && params.onChange(orderRange([start, setTime(end, h, m)])),
          },
        ]
      : [
          {
            key: 'time',
            label: labels.time,
            date: params.value,
            change: (h, m) => params.value && params.onChange(setTime(params.value, h, m)),
          },
        ]

  return {
    rootRef,
    labels,
    months,
    view,
    baseView,
    overlay,
    viewMonth,
    monthsYear,
    yearsStart,
    navigation,
    presetItems,
    timeItems,
    getCellState,
    selectCell,
    openOverlay,
    shiftView,
    handleGridKeyDown,
    handleCellFocus,
    handleCellHover,
  }
}
