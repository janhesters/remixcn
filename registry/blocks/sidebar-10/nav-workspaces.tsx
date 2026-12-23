// RemixCN Sidebar 10: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { ChevronRightIcon, EllipsisIcon } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { sidebar } from '#remixcn/ui/sidebar.tsx'

import { PlusIcon } from '#remixcn/components/blocks/sidebar-10/icons.tsx'

export interface Workspace {
  name: string
  /** A symbol before the name, which screen readers skip. */
  emoji: string
  pages: Array<{ name: string; emoji: string }>
}

const styles = {
  // It covers the workspace's symbol, and points down while the pages show. Without scripting, nothing
  // could press it, so it leaves and the pages show.
  toggle: css({
    insetInlineStart: 'calc(var(--spacing) * 2)',
    insetInlineEnd: 'auto',
    backgroundColor: 'var(--sidebar-accent)',
    color: 'var(--sidebar-accent-foreground)',
    '& > svg': { transition: 'rotate var(--duration-fast) var(--ease-in-out)' },
    '& > svg:dir(rtl)': { scale: '-1 1' },
    '&[aria-expanded="true"] > svg': { rotate: '90deg' },
    '&[aria-expanded="true"] > svg:dir(rtl)': { rotate: '-90deg' },
    '@media (scripting: none)': { display: 'none' },
  }),
  pages: css({ '@media (scripting: none)': { contentVisibility: 'visible' } }),
  // One line each, cut short as shadcn's are: the link's title and its name keep the whole page name.
  page: css({ '& > span:last-child': { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }),
  more: css({ color: 'color-mix(in oklab, var(--sidebar-foreground) 70%, transparent)' }),
  hidden: css(visuallyHidden),
}

/** Workspaces whose pages open under them, each with a button that adds a page. */
export function NavWorkspaces(handle: Handle<{ workspaces: Workspace[] }>) {
  return () => (
    <div mix={sidebar.group()}>
      <div id="nav-workspaces" mix={sidebar.groupLabel()}>
        Workspaces
      </div>
      <div mix={sidebar.groupContent()}>
        <ul aria-labelledby="nav-workspaces" mix={sidebar.menu()}>
          {handle.props.workspaces.map((workspace) => (
            <li key={workspace.name} mix={sidebar.menuItem()}>
              <collapsible.Context>
                <div data-slot="collapsible">
                  <a href="#" mix={sidebar.menuButton()}>
                    <span aria-hidden="true">{workspace.emoji}</span>
                    <span>{workspace.name}</span>
                  </a>
                  <button mix={[sidebar.menuAction({ showOnHover: true }), styles.toggle, collapsible.trigger()]}>
                    <ChevronRightIcon />
                    <span mix={styles.hidden}>{workspace.name} pages</span>
                  </button>
                  <button mix={sidebar.menuAction({ showOnHover: true })}>
                    <PlusIcon />
                    <span mix={styles.hidden}>Add a page to {workspace.name}</span>
                  </button>
                  <div mix={[collapsible.panel({ hiddenUntilFound: true }), styles.pages]}>
                    <ul mix={sidebar.menuSub()}>
                      {workspace.pages.map((page) => (
                        <li key={page.name} mix={sidebar.menuSubItem()}>
                          <a href="#" title={page.name} mix={[sidebar.menuSubButton(), styles.page]}>
                            <span aria-hidden="true">{page.emoji}</span>
                            <span>{page.name}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </collapsible.Context>
            </li>
          ))}
          <li mix={sidebar.menuItem()}>
            <button mix={[sidebar.menuButton(), styles.more]}>
              <EllipsisIcon />
              <span>More</span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  )
}
