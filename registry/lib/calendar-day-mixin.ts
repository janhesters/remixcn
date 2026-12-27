// RemixCN Calendar day mixin: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createElement, createMixin, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import type { CivilDate } from '#remixcn/lib/civil-date.ts'
import { disabledState, keptRadius, mergeStyles, transition } from '#remixcn/lib/styles.ts'

/** The states a day draws, such as a Calendar's `CalendarDay`, or only the ones your cell has. */
export interface CalendarDayState {
  date?: CivilDate
  today?: boolean
  /** Whether the day belongs to the month before or after the one it shows in. */
  outside?: boolean
  selected?: boolean
  disabled?: boolean
  rangeStart?: boolean
  rangeEnd?: boolean
  rangeMiddle?: boolean
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const cell = 'var(--cell-size, calc(var(--spacing) * 7))'
const cellRadius = 'var(--cell-radius, var(--radius-md))'
// A day is as round as shadcn's Button, and rounder than its cell and a range's ends.
const dayRadius = `var(--cell-radius, ${keptRadius('md', 'var(--radius-lg)')})`
const hoverFill = 'light-dark(var(--muted), color-mix(in oklab, var(--muted) 50%, transparent))'

const dayButtonStyles = css(
  mergeStyles(
    {
      fontSize: 'var(--text-sm)',
      position: 'relative',
      isolation: 'isolate',
      zIndex: 1,
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: space(1),
      width: '100%',
      minWidth: cell,
      aspectRatio: '1 / 1',
      margin: 0,
      padding: 0,
      // No edge, also in forced colors, which paints transparent borders. Picked days get one there.
      border: 'none',
      borderRadius: dayRadius,
      backgroundColor: 'transparent',
      color: 'inherit',
      fontFamily: 'inherit',
      fontWeight: 400,
      lineHeight: 1,
      '& > span': { fontSize: 'var(--text-xs)', opacity: 0.7 },
      '@media (hover: hover)': {
        '&:hover:not(:disabled)': { backgroundColor: hoverFill, color: 'var(--foreground)' },
        '&[data-selected-single]:hover:not(:disabled), &[data-range-start]:hover:not(:disabled), &[data-range-end]:hover:not(:disabled)':
          { backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' },
      },
      '&:active:not(:disabled, [aria-disabled="true"], [aria-haspopup])': { transform: 'translateY(1px)' },
      '&:focus-visible': { zIndex: 2 },
      // Today also stands out in weight, not only in fill.
      '&[data-today]': { backgroundColor: 'var(--muted)', color: 'var(--foreground)', fontWeight: 600 },
      '&[data-outside]': { color: 'var(--muted-foreground)' },
      '&[data-range-middle]': { borderRadius: 0, backgroundColor: 'var(--muted)', color: 'var(--foreground)' },
      '&[data-selected-single], &[data-range-start], &[data-range-end]': {
        backgroundColor: 'var(--primary)',
        color: 'var(--primary-foreground)',
      },
      '&[data-range-start], &[data-range-end]': { borderRadius: cellRadius },
      // The outer corners of a picked day at either end of its row are the cell's.
      '[data-slot="calendar-day"][data-selected]:first-of-type > &': {
        borderStartStartRadius: cellRadius,
        borderEndStartRadius: cellRadius,
      },
      '[data-slot="calendar-day"][data-selected]:last-child > &': {
        borderStartEndRadius: cellRadius,
        borderEndEndRadius: cellRadius,
      },
      '&:disabled': { color: 'var(--muted-foreground)' },
      '@media (forced-colors: active)': {
        '&[data-selected-single], &[data-range-start], &[data-range-end]': { border: '2px solid Highlight' },
        '&[data-range-middle]': { border: '1px dashed Highlight' },
        '&[data-today]': { textDecoration: 'underline' },
      },
    },
    transition('background-color', 'color', 'transform'),
    disabledState,
  ),
)
const dayLook = createMixin<HTMLElement, [state: CalendarDayState]>((handle, type) => {
  // Only a native button submits by default, so only it gets type="button".
  let defaults = type === 'button' ? { type: 'button' } : null
  let flag = (on: boolean | undefined) => (on ? '' : undefined)

  return (day) => {
    let single = day.selected && !day.rangeStart && !day.rangeEnd && !day.rangeMiddle
    return createElement(handle.element, {
      mix: attrs({
        ...defaults,
        'data-slot': 'calendar-day-button',
        'data-day': day.date,
        'data-today': flag(day.today),
        'data-outside': flag(day.outside),
        'data-selected-single': flag(single),
        'data-range-start': flag(day.rangeStart),
        'data-range-end': flag(day.rangeEnd),
        'data-range-middle': flag(day.rangeMiddle),
        disabled: day.disabled || undefined,
        'aria-current': day.today ? 'date' : undefined,
      }),
    })
  }
})

/**
 * shadcn's calendar day look on the element you render: its size, fills and
 * corners, with data-slot="calendar-day-button" and the data attributes of the
 * states you pass, aria-current="date" on today, and disabled on a disabled
 * day. On a native `<button>`, it defaults to type="button". Your own
 * attributes win. `calendar.day()` in `registry/ui/calendar.tsx` is its public
 * entry.
 */
export function calendarDayMixin(state: CalendarDayState = {}): MixInput<HTMLElement> {
  return [dayButtonStyles, dayLook(state)]
}
