// RemixCN Sidebar 15: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, Fragment } from 'remix/component'
import type { Handle } from 'remix/component'

import { ChevronRightIcon } from '#remixcn/lib/icons.tsx'
import { indicator, mergeStyles } from '#remixcn/lib/styles.ts'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { sidebar } from '#remixcn/ui/sidebar.tsx'

export interface CalendarList {
  name: string
  items: string[]
}

const styles = {
  // The label opens and closes its list, with a chevron at its end that
  // points down while the list is open.
  label: css({
    width: '100%',
    border: 0,
    backgroundColor: 'transparent',
    color: 'var(--sidebar-foreground)',
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    textAlign: 'start',
    cursor: 'pointer',
    '&:hover': { backgroundColor: 'var(--sidebar-accent)', color: 'var(--sidebar-accent-foreground)' },
    '& > svg': { marginInlineStart: 'auto', transition: 'rotate var(--duration-fast) var(--ease-in-out)' },
    '& > svg:dir(rtl)': { scale: '-1 1' },
    '&[aria-expanded="true"] > svg': { rotate: '90deg' },
    '&[aria-expanded="true"] > svg:dir(rtl)': { rotate: '-90deg' },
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
        borderRadius: 'var(--radius-xs)',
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
            <collapsible.Context defaultOpen={index === 0}>
              <div data-slot="collapsible">
                <button mix={[sidebar.groupLabel(), styles.label, collapsible.trigger()]}>
                  {calendar.name}
                  <ChevronRightIcon />
                </button>
                <div mix={collapsible.panel()}>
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
                </div>
              </div>
            </collapsible.Context>
          </div>
          <hr mix={[sidebar.separator(), styles.separator]} />
        </Fragment>
      ))}
    </>
  )
}
