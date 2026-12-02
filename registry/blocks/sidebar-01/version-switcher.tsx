// RemixCN Sidebar 01: https://janhesters.github.io/remixcn/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  dropdownMenuTrigger,
  dropdownMenuValueChangeType,
} from '#remixcn/ui/dropdown-menu.tsx'
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '#remixcn/ui/sidebar.tsx'

import { GalleryIcon, UpDownIcon } from '#remixcn/components/blocks/sidebar-01/icons.tsx'

const styles = {
  trigger: css({
    '&[aria-expanded="true"]': {
      backgroundColor: 'var(--sidebar-accent)',
      color: 'var(--sidebar-accent-foreground)',
    },
    '& > svg:last-child': { marginInlineStart: 'auto' },
  }),
  logo: css({
    display: 'flex',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    width: 'calc(var(--spacing) * 8)',
    aspectRatio: '1',
    borderRadius: 'var(--radius-lg)',
    backgroundColor: 'var(--sidebar-primary)',
    color: 'var(--sidebar-primary-foreground)',
    '& > svg': { width: '1rem', height: '1rem' },
  }),
  text: css({ display: 'flex', flexDirection: 'column', gap: 'calc(var(--spacing) * 0.5)', lineHeight: 1 }),
  title: css({ fontWeight: 500 }),
}

export interface VersionSwitcherProps {
  versions: string[]
  defaultVersion: string
}

/** The documentation's name and version, as a button that opens a menu of the other versions. */
export function VersionSwitcher(handle: Handle<VersionSwitcherProps>) {
  let selected = handle.props.defaultVersion

  return () => (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <SidebarMenuButton size="lg" mix={[styles.trigger, dropdownMenuTrigger()]}>
            <span mix={styles.logo}>
              <GalleryIcon />
            </span>
            <span mix={styles.text}>
              <span mix={styles.title}>Documentation</span>
              <span>v{selected}</span>
            </span>
            <UpDownIcon />
          </SidebarMenuButton>
          <DropdownMenuContent align="start">
            <DropdownMenuRadioGroup
              aria-label="Version"
              value={selected}
              mix={on(dropdownMenuValueChangeType, (event) => {
                selected = event.value
                void handle.update()
              })}
            >
              {handle.props.versions.map((version) => (
                <DropdownMenuRadioItem key={version} value={version}>
                  v{version}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
