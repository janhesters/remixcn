// RemixCN Sidebar 10: https://janhesters.github.io/remixcn/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { ArrowDownIcon, CopyIcon, EllipsisIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { Button } from '#remixcn/ui/button.tsx'
import { Popover, PopoverContent, popoverTrigger } from '#remixcn/ui/popover.tsx'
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
  RedoIcon,
  SlidersIcon,
  StarIcon,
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
    { label: 'Copy Link', icon: CopyIcon },
    { label: 'Duplicate', icon: CopyIcon },
    { label: 'Move to', icon: RedoIcon },
    { label: 'Move to Trash', icon: TrashIcon },
  ],
  [
    { label: 'Undo', icon: UndoIcon },
    { label: 'View analytics', icon: ChartLineIcon },
    { label: 'Version History', icon: GalleryIcon },
    { label: 'Show delete pages', icon: TrashIcon },
    { label: 'Notifications', icon: BellIcon },
  ],
  [
    { label: 'Import', icon: ArrowUpIcon },
    { label: 'Export', icon: ArrowDownIcon },
  ],
]

const styles = {
  root: css({ display: 'flex', alignItems: 'center', gap: 'calc(var(--spacing) * 2)', fontSize: 'var(--text-sm)' }),
  edited: css({
    display: 'none',
    color: 'var(--muted-foreground)',
    fontWeight: 500,
    '@media (width >= 48rem)': { display: 'inline-block' },
  }),
  star: css({ '&[aria-pressed="true"] svg': { fill: 'currentColor' } }),
  open: css({ '&[aria-expanded="true"]': { backgroundColor: 'var(--accent)' } }),
  content: css({ width: '14rem', overflow: 'hidden', padding: 0, borderRadius: 'var(--radius-lg)' }),
  list: css({ backgroundColor: 'transparent' }),
  group: css({ borderBottom: '1px solid var(--border)', '&:last-child': { borderBottom: 0 } }),
}

/** The page's actions: when it was edited, a star that marks it a favorite, and a popover of everything else. */
export function NavActions(handle: Handle) {
  let starred = false

  return () => (
    <div mix={styles.root}>
      <div mix={styles.edited}>Edit Oct 08</div>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Favorite"
        aria-pressed={starred ? 'true' : 'false'}
        mix={[
          styles.star,
          on('click', () => {
            starred = !starred
            handle.update()
          }),
        ]}
      >
        <StarIcon />
      </Button>
      <Popover>
        <Button variant="ghost" size="icon-sm" aria-label="Page actions" mix={[styles.open, popoverTrigger()]}>
          <EllipsisIcon />
        </Button>
        <PopoverContent align="end" aria-label="Page actions" mix={styles.content}>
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
