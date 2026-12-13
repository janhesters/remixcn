// RemixCN Sidebar 10: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { ArrowDownIcon, CopyIcon, EllipsisIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { Popover, PopoverContent, popoverOpenChangeType, popoverTrigger } from '#remixcn/ui/popover.tsx'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '#remixcn/ui/sidebar.tsx'

import {
  ArrowUpIcon,
  BellIcon,
  ChartLineIcon,
  DocumentIcon,
  GalleryIcon,
  LinkIcon,
  RedoIcon,
  SlidersIcon,
  StarIcon,
  TrashCanIcon,
  TrashIcon,
  UndoIcon,
} from '#remixcn/components/blocks/sidebar-10/icons.tsx'

interface Action {
  label: string
  icon: (handle: Handle<IconProps>) => () => RemixNode
}

const groups: Action[][] = [
  [
    { label: 'Customize Page', icon: SlidersIcon },
    { label: 'Turn into wiki', icon: DocumentIcon },
  ],
  [
    { label: 'Copy Link', icon: LinkIcon },
    { label: 'Duplicate', icon: CopyIcon },
    { label: 'Move to', icon: RedoIcon },
    { label: 'Move to Trash', icon: TrashIcon },
  ],
  [
    { label: 'Undo', icon: UndoIcon },
    { label: 'View analytics', icon: ChartLineIcon },
    { label: 'Version History', icon: GalleryIcon },
    { label: 'Show delete pages', icon: TrashCanIcon },
    { label: 'Notifications', icon: BellIcon },
  ],
  [
    { label: 'Import', icon: ArrowUpIcon },
    { label: 'Export', icon: ArrowDownIcon },
  ],
]

const styles = {
  root: css({
    display: 'flex',
    alignItems: 'center',
    gap: 'calc(var(--spacing) * 2)',
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
  }),
  edited: css({
    display: 'none',
    color: 'var(--muted-foreground)',
    fontWeight: 500,
    '@media (width >= 48rem)': { display: 'inline-block' },
  }),
  open: css({ '&[aria-expanded="true"]': { backgroundColor: 'var(--accent)' } }),
  content: css({ width: '14rem', padding: 0, borderRadius: 'var(--radius-lg)' }),
  list: css({ backgroundColor: 'transparent' }),
  group: css({ borderBottom: '1px solid var(--border)', '&:last-child': { borderBottom: 0 } }),
}

/**
 * The page's actions: when it was edited, a Favorite button for your app to wire up, and
 * a popover of everything else, which opens as the page loads, as shadcn's does. As it
 * opens, it takes focus only on a page of its own that has focus, so a frame, such as a
 * gallery's preview that loads later, leaves the reader's place and focus around it.
 * Once it closes, it takes focus each time it opens.
 */
export function NavActions(handle: Handle) {
  let loading = true
  let quiet = () => typeof window !== 'undefined' && (window.top !== window || !document.hasFocus())
  let initialFocus = () => (loading && quiet() ? false : undefined)

  return () => (
    <div mix={styles.root}>
      <div mix={styles.edited}>Edit Oct 08</div>
      <button aria-label="Favorite" mix={button({ variant: 'ghost', size: 'icon-sm' })}>
        <StarIcon />
      </button>
      <Popover defaultOpen>
        <button
          aria-label="Page actions"
          mix={[button({ variant: 'ghost', size: 'icon-sm' }), styles.open, popoverTrigger()]}
        >
          <EllipsisIcon />
        </button>
        <PopoverContent
          align="end"
          aria-label="Page actions"
          initialFocus={initialFocus()}
          mix={[
            styles.content,
            on(popoverOpenChangeType, (event) => {
              if (event.open || !loading) return
              loading = false
              void handle.update()
            }),
          ]}
        >
          <Sidebar collapsible="none" mix={styles.list}>
            <SidebarContent>
              {groups.map((group, index) => (
                <SidebarGroup key={index} mix={styles.group}>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {group.map((action) => (
                        <SidebarMenuItem key={action.label}>
                          <SidebarMenuButton>
                            <action.icon />
                            <span>{action.label}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              ))}
            </SidebarContent>
          </Sidebar>
        </PopoverContent>
      </Popover>
    </div>
  )
}
