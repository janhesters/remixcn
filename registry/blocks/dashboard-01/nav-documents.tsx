// RemixCN Dashboard 01: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import type { IconProps } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { menu } from '#remixcn/ui/dropdown-menu.tsx'
import { getSidebarContext, sidebar } from '#remixcn/ui/sidebar.tsx'

import { DotsIcon, FolderIcon, Share3Icon, TrashIcon } from '#remixcn/components/blocks/dashboard-01/icons.tsx'

export interface DocumentLink {
  name: string
  url: string
  icon: (handle: Handle<IconProps>) => () => RemixNode
}

const styles = {
  // Hidden while the sidebar is collapsed to icons, on a wide screen with scripting.
  group: css({
    '@media (width >= 48rem) and (scripting: enabled)': {
      ':where([data-slot="sidebar"][data-collapsible="icon"]) &': { display: 'none' },
    },
  }),
  action: css({ '&[aria-expanded="true"]': { backgroundColor: 'var(--muted)' } }),
  hidden: css(visuallyHidden),
  menu: css({ minWidth: '8rem' }),
  more: css({ color: 'color-mix(in oklab, var(--sidebar-foreground) 70%, transparent)' }),
}

/** The documents, each with a menu of actions beside it. */
export function NavDocuments(handle: Handle<{ items: DocumentLink[] }>) {
  return () => {
    let state = getSidebarContext(handle)
    let labelId = `${handle.id}-label`

    return (
      <div mix={[sidebar.group(), styles.group]}>
        <div id={labelId} mix={sidebar.groupLabel()}>
          Documents
        </div>
        <ul aria-labelledby={labelId} mix={sidebar.menu()}>
          {handle.props.items.map((item) => (
            <li key={item.name} mix={sidebar.menuItem()}>
              <a href={item.url} mix={sidebar.menuButton()}>
                <item.icon />
                <span>{item.name}</span>
              </a>
              <menu.Context>
                <button mix={[sidebar.menuAction({ showOnHover: true }), styles.action, menu.trigger()]}>
                  <DotsIcon />
                  <span mix={styles.hidden}>More for {item.name}</span>
                </button>
                <div
                  aria-label={item.name}
                  mix={[
                    menu.content({
                      side: state.isMobile ? 'bottom' : 'inline-end',
                      align: state.isMobile ? 'end' : 'start',
                    }),
                    styles.menu,
                  ]}
                >
                  <a href={item.url} mix={menu.item()}>
                    <FolderIcon />
                    <span>Open</span>
                  </a>
                  <button mix={menu.item()}>
                    <Share3Icon />
                    <span>Share</span>
                  </button>
                  <hr mix={menu.separator()} />
                  <button mix={menu.item({ variant: 'destructive' })}>
                    <TrashIcon />
                    <span>Delete</span>
                  </button>
                </div>
              </menu.Context>
            </li>
          ))}
          <li mix={sidebar.menuItem()}>
            <button mix={[sidebar.menuButton(), styles.more]}>
              <DotsIcon />
              <span>More</span>
            </button>
          </li>
        </ul>
      </div>
    )
  }
}
