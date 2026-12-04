// RemixCN Sidebar 01: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from '#remixcn/ui/sidebar.tsx'
import type { SidebarProps } from '#remixcn/ui/sidebar.tsx'

import { SearchForm } from '#remixcn/components/blocks/sidebar-01/search-form.tsx'
import { VersionSwitcher } from '#remixcn/components/blocks/sidebar-01/version-switcher.tsx'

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
  ],
}

const styles = {
  // The landmark sits between SidebarContent and its groups, so it spaces them
  // with the content's own gap, as they'd be without it.
  nav: css({ display: 'flex', flexDirection: 'column', gap: 'inherit' }),
}

const slug = (title: string) => title.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-')

/** The documentation's sidebar: a version switcher, a search form and the pages, grouped by section. */
export function AppSidebar(handle: Handle<SidebarProps>) {
  return () => (
    <Sidebar {...handle.props}>
      <SidebarHeader>
        <VersionSwitcher versions={data.versions} defaultVersion={data.versions[0]!} />
        <SearchForm />
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label="Documentation" mix={styles.nav}>
          {data.navMain.map((group) => (
            <SidebarGroup key={group.title}>
              <SidebarGroupLabel id={`nav-${slug(group.title)}`}>{group.title}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu aria-labelledby={`nav-${slug(group.title)}`}>
                  {group.items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton href={item.url} isActive={item.isActive}>
                        {item.title}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </nav>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
