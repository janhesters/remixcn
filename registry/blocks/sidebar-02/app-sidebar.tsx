// RemixCN Sidebar 02: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { ChevronRightIcon } from '#remixcn/lib/icons.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  sidebarGroupLabelVariants,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from '#remixcn/ui/sidebar.tsx'
import type { SidebarProps } from '#remixcn/ui/sidebar.tsx'

import { SearchForm } from '#remixcn/components/blocks/sidebar-02/search-form.tsx'
import { VersionSwitcher } from '#remixcn/components/blocks/sidebar-02/version-switcher.tsx'

// Sample data: put your own pages and their URLs here.
const data = {
  versions: ['1.0.1', '1.1.0-alpha', '2.0.0-beta1'],
  navMain: [
    {
      title: 'Getting Started',
      items: [
        { title: 'Installation', url: '#' },
        { title: 'Project Structure', url: '#' },
      ],
    },
    {
      title: 'Build Your Application',
      items: [
        { title: 'Routing', url: '#' },
        { title: 'Data Fetching', url: '#', isActive: true },
        { title: 'Rendering', url: '#' },
        { title: 'Caching', url: '#' },
        { title: 'Styling', url: '#' },
        { title: 'Optimizing', url: '#' },
        { title: 'Configuring', url: '#' },
        { title: 'Testing', url: '#' },
        { title: 'Authentication', url: '#' },
        { title: 'Deploying', url: '#' },
        { title: 'Upgrading', url: '#' },
        { title: 'Examples', url: '#' },
      ],
    },
    {
      title: 'API Reference',
      items: [
        { title: 'Components', url: '#' },
        { title: 'File Conventions', url: '#' },
        { title: 'Functions', url: '#' },
        { title: 'Configuration Options', url: '#' },
        { title: 'CLI', url: '#' },
        { title: 'Edge Runtime', url: '#' },
      ],
    },
    {
      title: 'Architecture',
      items: [
        { title: 'Accessibility', url: '#' },
        { title: 'Fast Refresh', url: '#' },
        { title: 'Compiler', url: '#' },
        { title: 'Supported Browsers', url: '#' },
        { title: 'Bundler', url: '#' },
      ],
    },
    {
      title: 'Community',
      items: [{ title: 'Contribution Guide', url: '#' }],
    },
  ],
}

const styles = {
  content: css({ gap: 0 }),
  // The label opens and closes its section, so it reads as a row of the menu.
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
    '& > svg': { marginInlineStart: 'auto', transition: 'rotate var(--duration-fast) var(--ease-out)' },
    '& > svg:dir(rtl)': { scale: '-1 1' },
    '&[aria-expanded="true"] > svg': { rotate: '90deg' },
    '&[aria-expanded="true"] > svg:dir(rtl)': { rotate: '-90deg' },
  }),
}

/** The documentation's sidebar: a version switcher, a search form and the pages, in sections that open and close. */
export function AppSidebar(handle: Handle<SidebarProps>) {
  return () => (
    <Sidebar {...handle.props}>
      <SidebarHeader>
        <VersionSwitcher versions={data.versions} defaultVersion={data.versions[0]!} />
        <SearchForm />
      </SidebarHeader>
      <SidebarContent mix={styles.content}>
        <nav aria-label="Documentation">
          {data.navMain.map((group) => (
            <collapsible.Context key={group.title} defaultOpen>
              <div data-slot="collapsible">
                <SidebarGroup>
                  <button mix={[sidebarGroupLabelVariants(), styles.label, collapsible.trigger()]}>
                    {group.title}
                    <ChevronRightIcon />
                  </button>
                  <div mix={collapsible.panel()}>
                    <SidebarGroupContent>
                      <SidebarMenu aria-label={group.title}>
                        {group.items.map((item) => (
                          <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton href={item.url} isActive={item.isActive}>
                              {item.title}
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        ))}
                      </SidebarMenu>
                    </SidebarGroupContent>
                  </div>
                </SidebarGroup>
              </div>
            </collapsible.Context>
          ))}
        </nav>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
