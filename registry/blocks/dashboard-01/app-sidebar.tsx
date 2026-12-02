// RemixCN Dashboard 01: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { SearchIcon } from '#remixcn/lib/icons.tsx'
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
  FileIcon,
  FolderIcon,
  HelpIcon,
  ListIcon,
  LogoIcon,
  ReportIcon,
  SettingsIcon,
  UsersIcon,
} from '#remixcn/components/blocks/dashboard-01/icons.tsx'
import { NavDocuments } from '#remixcn/components/blocks/dashboard-01/nav-documents.tsx'
import { NavMain } from '#remixcn/components/blocks/dashboard-01/nav-main.tsx'
import { NavSecondary } from '#remixcn/components/blocks/dashboard-01/nav-secondary.tsx'
import { NavUser } from '#remixcn/components/blocks/dashboard-01/nav-user.tsx'

// Sample data: put your own pages, documents and account here.
const data = {
  user: { name: 'Alex Morgan', email: 'alex@example.com', initials: 'AM' },
  navMain: [
    { title: 'Dashboard', url: '#', icon: DashboardIcon },
    { title: 'Lifecycle', url: '#', icon: ListIcon },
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
    { name: 'Word Assistant', url: '#', icon: FileIcon },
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
              <LogoIcon />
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
