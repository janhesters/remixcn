// RemixCN Sidebar 12: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, Fragment } from 'remix/component'
import type { Handle } from 'remix/component'

import { ChevronRightIcon } from '#remixcn/lib/icons.tsx'
import { indicator, mergeStyles } from '#remixcn/lib/styles.ts'
import { sidebar } from '#remixcn/ui/sidebar.tsx'

export interface CalendarList {
  name: string
  items: string[]
}

const styles = {
  // A native disclosure, so a list opens also before the script runs. Its
  // label spans the sidebar, with a chevron at its end that points down
  // while the list is open.
  list: css({
    '&[open] > summary > svg': { rotate: '90deg' },
    '&[open] > summary > svg:dir(rtl)': { rotate: '-90deg' },
  }),
  label: css({
    width: '100%',
    listStyle: 'none',
    color: 'var(--sidebar-foreground)',
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    cursor: 'default',
    '&::-webkit-details-marker': { display: 'none' },
    '&:hover': { backgroundColor: 'var(--sidebar-accent)', color: 'var(--sidebar-accent-foreground)' },
    '& > svg': { marginInlineStart: 'auto', transition: 'rotate var(--duration-fast) var(--ease-out)' },
    '& > svg:dir(rtl)': { scale: '-1 1' },
  }),
  separator: css({ marginInline: 0 }),
  // A native check box, so a calendar shows or hides also before the script
  // runs. It fills and shows a check while the calendar shows.
  box: css(
    mergeStyles(
      {
        appearance: 'none',
        flexShrink: 0,
        boxSizing: 'border-box',
        width: '1rem',
        height: '1rem',
        margin: 0,
        border: '1px solid var(--sidebar-border)',
        borderRadius: 'var(--radius-sm)',
        backgroundColor: 'transparent',
        color: 'var(--sidebar-primary-foreground)',
        cursor: 'inherit',
        '&:checked': { borderColor: 'var(--sidebar-primary)', backgroundColor: 'var(--sidebar-primary)' },
        '&:focus-visible': { outlineColor: 'var(--sidebar-ring)' },
      },
      indicator('check', { when: '&:checked', size: '0.75rem' }),
    ),
  ),
}

/** Lists of calendars that open and close, each calendar a check box that shows or hides it. */
export function Calendars(handle: Handle<{ calendars: CalendarList[] }>) {
  return () => (
    <>
      {handle.props.calendars.map((calendar, index) => (
        <Fragment key={calendar.name}>
          <div mix={sidebar.group()}>
            <details open={index === 0} mix={styles.list}>
              <summary mix={[sidebar.groupLabel(), styles.label]}>
                {calendar.name}
                <ChevronRightIcon />
              </summary>
              <div mix={sidebar.groupContent()}>
                <ul aria-label={calendar.name} mix={sidebar.menu()}>
                  {calendar.items.map((item, position) => (
                    <li key={item} mix={sidebar.menuItem()}>
                      <label mix={sidebar.menuButton()}>
                        {/* The first two of each list show from the start. */}
                        <input type="checkbox" defaultChecked={position < 2} mix={styles.box} />
                        <span>{item}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          </div>
          <hr mix={[sidebar.separator(), styles.separator]} />
        </Fragment>
      ))}
    </>
  )
}
