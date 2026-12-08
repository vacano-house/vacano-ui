import { useId, useMemo, type HTMLAttributes } from 'react'

import { CalendarTimeField } from './CalendarTimeField'
import {
  addMonths,
  getDateLabel,
  getMonthNames,
  getMonthWeeks,
  getWeekdays,
  toKey,
} from './helpers'
import {
  StyledBody,
  StyledCalendar,
  StyledCell,
  StyledDay,
  StyledGrid,
  StyledHeader,
  StyledMonth,
  StyledMonths,
  StyledNavButton,
  StyledPeriodView,
  StyledPreset,
  StyledPresets,
  StyledTimes,
  StyledTitle,
  StyledWeekday,
} from './styled'
import { CalendarProps, CalendarView } from './types'
import { useCalendar } from './useCalendar'
import { ChevronLeft, ChevronRight } from '../../icons/Lucide'
import { newClassNameGetter } from '../../lib'

const css = newClassNameGetter('calendar')

const VIEW_MODE = { days: 'date', months: 'month', years: 'year' } as const

/** Props the calendar consumes; everything else goes to the root element */
const OWN_PROPS = new Set<string>([
  'autoFocus',
  'className',
  'classnames',
  'fullWidth',
  'labels',
  'locale',
  'maxDate',
  'minDate',
  'mode',
  'numberOfMonths',
  'onChange',
  'onPreset',
  'presets',
  'range',
  'ref',
  'value',
  'weekStartsOn',
  'withTime',
])

const omitCalendarProps = (props: CalendarProps) =>
  Object.fromEntries(
    Object.entries(props).filter(([key]) => !OWN_PROPS.has(key)),
  ) as HTMLAttributes<HTMLDivElement>

type Cell = Date | null

/** Marks cells whose neighbour in the row is outside the band, to round the band off */
const getCaps = (row: { position?: string }[]) =>
  row.map((cell, i) => ({
    left: Boolean(cell.position && (i === 0 || !row[i - 1]?.position)),
    right: Boolean(cell.position && (i === row.length - 1 || !row[i + 1]?.position)),
  }))

/**
 * A grid of days, months or years that picks one date or a period. Draws no background or
 * border: it takes the surface it is put on (a dropdown, a bottom sheet, a card).
 */
export const Calendar = (props: CalendarProps) => {
  const {
    className,
    classnames,
    fullWidth = false,
    locale = 'en',
    mode = 'date',
    ref,
    weekStartsOn = 1,
  } = props
  const rest = omitCalendarProps(props)

  const calendar = useCalendar(props)
  const { labels, view, baseView, overlay, navigation } = calendar
  const id = useId()

  const weekdays = useMemo(() => getWeekdays(locale, weekStartsOn), [locale, weekStartsOn])
  const monthNames = useMemo(() => getMonthNames(locale), [locale])
  const shortMonthNames = useMemo(() => getMonthNames(locale, 'short'), [locale])

  const visibleDays = useMemo(
    () =>
      Array.from({ length: calendar.months }, (_, i) => addMonths(calendar.viewMonth, i)).flatMap(
        (month) =>
          getMonthWeeks(month.getFullYear(), month.getMonth(), weekStartsOn)
            .flat()
            .filter((d): d is Date => d !== null),
      ),
    [calendar.months, calendar.viewMonth, weekStartsOn],
  )

  const chips = fullWidth
  const hasPresets = calendar.presetItems.length > 0

  /* ------------------------------- Pieces -------------------------------- */

  const renderNav = (direction: -1 | 1) => (
    <StyledNavButton
      type="button"
      aria-label={direction < 0 ? navigation.previousLabel : navigation.nextLabel}
      disabled={direction < 0 ? navigation.previousDisabled : navigation.nextDisabled}
      onClick={() => calendar.shiftView(direction)}
      className={css(direction < 0 ? 'previous' : 'next')}
    >
      {direction < 0 ? <ChevronLeft /> : <ChevronRight />}
    </StyledNavButton>
  )

  const renderCell = (
    date: Cell,
    gridView: CalendarView,
    label: string,
    cap: { left: boolean; right: boolean },
    tabbable: boolean,
    emptyKey: string,
    outside = false,
  ) => {
    if (!date) {
      return <StyledCell key={emptyKey} $fullWidth={fullWidth} aria-hidden />
    }
    const state = calendar.getCellState(date, gridView)
    const period = gridView !== 'days'

    return (
      <StyledCell
        key={state.key}
        role="gridcell"
        aria-selected={state.selected || undefined}
        data-range={state.position}
        data-preview={state.preview ? '' : undefined}
        data-cap-left={cap.left ? '' : undefined}
        data-cap-right={cap.right ? '' : undefined}
        $fullWidth={fullWidth}
        className={css('cell', classnames?.cell)}
      >
        <StyledDay
          type="button"
          data-date={state.key}
          data-selected={state.selected ? '' : undefined}
          data-today={state.today ? '' : undefined}
          data-preview-end={state.previewEnd || state.holdsValue ? '' : undefined}
          data-outside={outside ? '' : undefined}
          aria-label={getDateLabel(date, VIEW_MODE[gridView], locale)}
          aria-current={state.today ? 'date' : undefined}
          aria-disabled={state.disabled || undefined}
          tabIndex={tabbable ? 0 : -1}
          onClick={() => calendar.selectCell(date, gridView)}
          onFocus={() => calendar.handleCellFocus(date)}
          onMouseEnter={() => calendar.handleCellHover(date)}
          $fullWidth={fullWidth}
          $period={period}
          className={css('day', classnames?.day)}
        >
          {label}
        </StyledDay>
      </StyledCell>
    )
  }

  /** One cell of a grid is in the tab order: the focused one, else the first enabled */
  const pickTabbable = (cells: Date[], gridView: CalendarView): string | undefined => {
    const states = cells.map((date) => calendar.getCellState(date, gridView))
    return (
      states.find((s) => s.focusable)?.key ??
      states.find((s) => s.selected)?.key ??
      states.find((s) => !s.disabled)?.key ??
      states[0]?.key
    )
  }

  const renderMonthPanel = (index: number, tabbable: string | undefined) => {
    const month = addMonths(calendar.viewMonth, index)
    const weeks = getMonthWeeks(month.getFullYear(), month.getMonth(), weekStartsOn)
    const titleId = `${id}-m${index}`
    const title = `${monthNames[month.getMonth()]} ${month.getFullYear()}`
    const first = index === 0
    const last = index === calendar.months - 1

    return (
      <StyledMonth key={index} $fullWidth={fullWidth} className={css('month', classnames?.month)}>
        <StyledHeader className={css('header', classnames?.header)}>
          {first ? renderNav(-1) : <span />}
          <StyledTitle
            type="button"
            id={titleId}
            aria-label={`${title}, ${labels.chooseMonth}`}
            onClick={() => calendar.openOverlay('months', month)}
            className={css('title', classnames?.title)}
          >
            {title}
          </StyledTitle>
          {last ? renderNav(1) : <span />}
        </StyledHeader>
        {renderDayGrid(weeks, titleId, tabbable)}
      </StyledMonth>
    )
  }

  const renderDayGrid = (weeks: Cell[][], titleId: string, tabbable: string | undefined) => {
    return (
      <StyledGrid
        role="grid"
        aria-labelledby={titleId}
        $fullWidth={fullWidth}
        onKeyDown={calendar.handleGridKeyDown}
        onMouseLeave={() => calendar.handleCellHover(null)}
        className={css('grid', classnames?.grid)}
      >
        <thead>
          <tr>
            {weekdays.map((day) => (
              <StyledWeekday key={day.long} scope="col" $fullWidth={fullWidth}>
                <abbr title={day.long}>{day.short}</abbr>
              </StyledWeekday>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, row) => {
            const states = week.map((d) => (d ? calendar.getCellState(d, 'days') : {}))
            const caps = getCaps(states)
            return (
              <tr key={row}>
                {week.map((date, col) =>
                  renderCell(
                    date,
                    'days',
                    date ? String(date.getDate()) : '',
                    caps[col]!,
                    Boolean(date && toKey(date) === tabbable),
                    `${titleId}-${row}-${col}`,
                  ),
                )}
              </tr>
            )
          })}
        </tbody>
      </StyledGrid>
    )
  }

  const renderPeriodView = (gridView: 'months' | 'years', isOverlay: boolean) => {
    const titleId = `${id}-${gridView}`
    const cells: { date: Date; label: string; outside: boolean }[] =
      gridView === 'months'
        ? shortMonthNames.map((name, month) => ({
            date: new Date(calendar.monthsYear, month, 1),
            label: name,
            outside: false,
          }))
        : Array.from({ length: 12 }, (_, i) => ({
            date: new Date(calendar.yearsStart + i, 0, 1),
            label: String(calendar.yearsStart + i),
            outside: i >= 10,
          }))

    const tabbable = pickTabbable(
      cells.map((c) => c.date),
      gridView,
    )
    const rows = Array.from({ length: 4 }, (_, r) => cells.slice(r * 3, r * 3 + 3))
    const title =
      gridView === 'months'
        ? String(calendar.monthsYear)
        : `${calendar.yearsStart} – ${calendar.yearsStart + 9}`
    const canClimb = gridView === 'months'

    return (
      <StyledPeriodView
        data-view={gridView}
        $overlay={isOverlay}
        $fullWidth={fullWidth}
        className={css('view')}
      >
        <StyledHeader className={css('header', classnames?.header)}>
          {renderNav(-1)}
          <StyledTitle
            type="button"
            id={titleId}
            disabled={!canClimb}
            aria-label={canClimb ? `${title}, ${labels.chooseYear}` : undefined}
            onClick={() => canClimb && calendar.openOverlay('years')}
            className={css('title', classnames?.title)}
          >
            {title}
          </StyledTitle>
          {renderNav(1)}
        </StyledHeader>
        <StyledGrid
          role="grid"
          aria-labelledby={titleId}
          $fullWidth
          onKeyDown={calendar.handleGridKeyDown}
          onMouseLeave={() => calendar.handleCellHover(null)}
          className={css('grid', classnames?.grid)}
        >
          <tbody>
            {rows.map((row, r) => {
              const caps = getCaps(row.map((c) => calendar.getCellState(c.date, gridView)))
              return (
                <tr key={r}>
                  {row.map((cell, i) =>
                    renderCell(
                      cell.date,
                      gridView,
                      cell.label,
                      caps[i]!,
                      toKey(cell.date) === tabbable,
                      `${titleId}-${r}-${i}`,
                      cell.outside,
                    ),
                  )}
                </tr>
              )
            })}
          </tbody>
        </StyledGrid>
      </StyledPeriodView>
    )
  }

  const dayTabbable = baseView === 'days' ? pickTabbable(visibleDays, 'days') : undefined

  /* -------------------------------- Render -------------------------------- */

  return (
    <StyledCalendar
      {...rest}
      ref={(node) => {
        calendar.rootRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      }}
      data-mode={mode}
      $fullWidth={fullWidth}
      $chipsPresets={chips}
      className={css('container', className)}
    >
      {hasPresets && (
        <StyledPresets
          role="group"
          aria-label={labels.presets}
          $chips={chips}
          className={css('presets', classnames?.presets)}
        >
          {calendar.presetItems.map((preset) => (
            <StyledPreset
              key={preset.key}
              type="button"
              data-preset={preset.key}
              aria-pressed={preset.active}
              disabled={preset.disabled}
              onClick={preset.select}
              $chip={chips}
              className={css('preset', classnames?.preset)}
            >
              {preset.label}
            </StyledPreset>
          ))}
        </StyledPresets>
      )}

      <StyledBody $fullWidth={fullWidth} className={css('body', classnames?.body)}>
        {baseView === 'days' ? (
          <StyledMonths data-view="days" inert={Boolean(overlay)} $fullWidth={fullWidth}>
            {Array.from({ length: calendar.months }, (_, i) => renderMonthPanel(i, dayTabbable))}
          </StyledMonths>
        ) : (
          renderPeriodView(baseView, false)
        )}

        {overlay && renderPeriodView(overlay as 'months' | 'years', true)}

        {calendar.timeItems.length > 0 && view === 'days' && (
          <StyledTimes className={css('time', classnames?.time)}>
            {calendar.timeItems.map((item) => (
              <CalendarTimeField
                key={item.key}
                label={item.label}
                date={item.date}
                onChange={item.change}
              />
            ))}
          </StyledTimes>
        )}
      </StyledBody>
    </StyledCalendar>
  )
}

Calendar.displayName = 'Calendar'
