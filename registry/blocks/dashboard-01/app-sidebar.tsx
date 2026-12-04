// RemixCN Dashboard 01: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '#remixcn/ui/sidebar.tsx'
import type { SidebarProps } from '#remixcn/ui/sidebar.tsx'

import {
  ChartBarIcon,
  DashboardIcon,
  DatabaseIcon,
  FileWordIcon,
  FolderIcon,
  HelpIcon,
  InnerShadowTopIcon,
  ListDetailsIcon,
  ReportIcon,
  SearchIcon,
  SettingsIcon,
  UsersIcon,
} from '#remixcn/components/blocks/dashboard-01/icons.tsx'
import { NavDocuments } from '#remixcn/components/blocks/dashboard-01/nav-documents.tsx'
import { NavMain } from '#remixcn/components/blocks/dashboard-01/nav-main.tsx'
import { NavSecondary } from '#remixcn/components/blocks/dashboard-01/nav-secondary.tsx'
import { NavUser } from '#remixcn/components/blocks/dashboard-01/nav-user.tsx'

// A portrait drawn for RemixCN, so the sample account needs no one's photo.
const portrait =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
  '<rect width="64" height="64" fill="#cbd5e1"/>' +
  '<path d="M14 64c1-13 8-21 18-21s17 8 18 21z" fill="#334155"/>' +
  '<path d="M27 36h10v9a5 5 0 0 1-10 0z" fill="#b08968"/>' +
  '<circle cx="32" cy="27" r="11" fill="#c9a27e"/>' +
  '<path d="M20 26c0-9 6-14 12-14s12 5 12 14c-3-4-7-6-12-6s-9 2-12 6z" fill="#1e293b"/>' +
  '</svg>'

// Sample data: put your own pages, documents and account here.
const data = {
  user: {
    name: 'Alex Morgan',
    email: 'alex@example.com',
    avatar: `data:image/svg+xml,${encodeURIComponent(portrait)}`,
    initials: 'AM',
  },
  navMain: [
    { title: 'Dashboard', url: '#', icon: DashboardIcon },
    { title: 'Lifecycle', url: '#', icon: ListDetailsIcon },
    { title: 'Analytics', url: '#', icon: ChartBarIcon },
    { title: 'Projects', url: '#', icon: FolderIcon },
    { title: 'Team', url: '#', icon: UsersIcon },
  ],
  navSecondary: [
    { title: 'Settings', url: '#', icon: SettingsIcon },
    { title: 'Get Help', url: '#', icon: HelpIcon },
    { title: 'Search', url: '#', icon: SearchIcon },
  ],
  documents: [
    { name: 'Data Library', url: '#', icon: DatabaseIcon },
    { name: 'Reports', url: '#', icon: ReportIcon },
    { name: 'Word Assistant', url: '#', icon: FileWordIcon },
  ],
}

const styles = {
  company: css({
    padding: 'calc(var(--spacing) * 1.5)',
    '& > svg': { width: '1.25rem', height: '1.25rem' },
    '& > span': { fontSize: 'var(--text-base)', lineHeight: 'var(--text-base--line-height)', fontWeight: 600 },
  }),
  nav: css({ display: 'flex', flex: '1 1 auto', flexDirection: 'column', gap: 'calc(var(--spacing) * 2)' }),
  foot: css({ marginBlockStart: 'auto' }),
}

/** The dashboard's sidebar: the company, quick actions, the pages, the documents, help links and the account. */
export function AppSidebar(handle: Handle<SidebarProps>) {
  return () => (
    <Sidebar collapsible="offcanvas" {...handle.props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton href="#" mix={styles.company}>
              <InnerShadowTopIcon />
              <span>Acme Inc.</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label="Main" mix={styles.nav}>
          <NavMain items={data.navMain} />
          <NavDocuments items={data.documents} />
          <NavSecondary items={data.navSecondary} mix={styles.foot} />
        </nav>
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
