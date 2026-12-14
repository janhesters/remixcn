// RemixCN Sidebar 15: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, Fragment, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { CheckIcon, ChevronRightIcon } from '#remixcn/lib/icons.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import {
  SidebarGroup,
  SidebarGroupContent,
  sidebarGroupLabelVariants,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from '#remixcn/ui/sidebar.tsx'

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
  // A box that fills and shows a check while the calendar shows.
  box: css({
    display: 'flex',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    width: '1rem',
    aspectRatio: '1',
    border: '1px solid var(--sidebar-border)',
    borderRadius: 'var(--radius-xs)',
    color: 'var(--sidebar-primary-foreground)',
    '& > svg': { visibility: 'hidden', width: '0.75rem', height: '0.75rem' },
    ':where([aria-pressed="true"]) > &': {
      borderColor: 'var(--sidebar-primary)',
      backgroundColor: 'var(--sidebar-primary)',
      '& > svg': { visibility: 'visible' },
    },
  }),
}

/** Lists of calendars that open and close, each calendar a toggle that shows or hides it. */
export function Calendars(handle: Handle<{ calendars: CalendarList[] }>) {
  // The first two of each list show from the start.
  let shown = new Set(handle.props.calendars.flatMap(({ items }) => items.slice(0, 2)))

  return () => (
    <>
      {handle.props.calendars.map((calendar, index) => (
        <Fragment key={calendar.name}>
          <SidebarGroup>
            <collapsible.Context defaultOpen={index === 0}>
              <div data-slot="collapsible">
                <button mix={[sidebarGroupLabelVariants(), styles.label, collapsible.trigger()]}>
                  {calendar.name}
                  <ChevronRightIcon />
                </button>
                <div mix={collapsible.panel()}>
                  <SidebarGroupContent>
                    <SidebarMenu aria-label={calendar.name}>
                      {calendar.items.map((item) => (
                        <SidebarMenuItem key={item}>
                          <SidebarMenuButton
                            aria-pressed={shown.has(item) ? 'true' : 'false'}
                            mix={on('click', () => {
                              if (!shown.delete(item)) shown.add(item)
                              handle.update()
                            })}
                          >
                            <span mix={styles.box}>
                              <CheckIcon />
                            </span>
                            <span>{item}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </div>
              </div>
            </collapsible.Context>
          </SidebarGroup>
          <SidebarSeparator mix={styles.separator} />
        </Fragment>
      ))}
    </>
  )
}
