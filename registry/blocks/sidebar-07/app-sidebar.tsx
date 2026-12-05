// RemixCN Sidebar 07: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarRail } from '#remixcn/ui/sidebar.tsx'
import type { SidebarProps } from '#remixcn/ui/sidebar.tsx'

import {
  AudioIcon,
  BookIcon,
  ConsoleIcon,
  FrameIcon,
  GalleryIcon,
  MapIcon,
  PieIcon,
  RobotIcon,
  SlidersIcon,
  TerminalIcon,
} from '#remixcn/components/blocks/sidebar-07/icons.tsx'
import { NavMain } from '#remixcn/components/blocks/sidebar-07/nav-main.tsx'
import { NavProjects } from '#remixcn/components/blocks/sidebar-07/nav-projects.tsx'
import { NavUser } from '#remixcn/components/blocks/sidebar-07/nav-user.tsx'
import { TeamSwitcher } from '#remixcn/components/blocks/sidebar-07/team-switcher.tsx'

// Sample data: put your own teams, pages, projects and account here.
const data = {
  user: { name: 'Alex Morgan', email: 'alex@example.com', initials: 'AM' },
  teams: [
    { name: 'Acme Inc', logo: GalleryIcon, plan: 'Enterprise' },
    { name: 'Acme Corp.', logo: AudioIcon, plan: 'Startup' },
    { name: 'Evil Corp.', logo: TerminalIcon, plan: 'Free' },
  ],
  navMain: [
    {
      title: 'Playground',
      icon: ConsoleIcon,
      isActive: true,
      items: [
        { title: 'History', url: '#' },
        { title: 'Starred', url: '#' },
        { title: 'Settings', url: '#' },
      ],
    },
    {
      title: 'Models',
      icon: RobotIcon,
      items: [
        { title: 'Genesis', url: '#' },
        { title: 'Explorer', url: '#' },
        { title: 'Quantum', url: '#' },
      ],
    },
    {
      title: 'Documentation',
      icon: BookIcon,
      items: [
        { title: 'Introduction', url: '#' },
        { title: 'Get Started', url: '#' },
        { title: 'Tutorials', url: '#' },
        { title: 'Changelog', url: '#' },
      ],
    },
    {
      title: 'Settings',
      icon: SlidersIcon,
      items: [
        { title: 'General', url: '#' },
        { title: 'Team', url: '#' },
        { title: 'Billing', url: '#' },
        { title: 'Limits', url: '#' },
      ],
    },
  ],
  projects: [
    { name: 'Design Engineering', url: '#', icon: FrameIcon },
    { name: 'Sales & Marketing', url: '#', icon: PieIcon },
    { name: 'Travel', url: '#', icon: MapIcon },
  ],
}

// The landmark holds both groups, so it keeps the content's gap between them.
const styles = {
  nav: css({ display: 'flex', flexDirection: 'column', gap: 'calc(var(--spacing) * 2)' }),
}

/** An app's sidebar that collapses to icons: a team switcher, the sections, the projects and the account. */
export function AppSidebar(handle: Handle<SidebarProps>) {
  return () => (
    <Sidebar collapsible="icon" {...handle.props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label="Main" mix={styles.nav}>
          <NavMain items={data.navMain} />
          <NavProjects projects={data.projects} />
        </nav>
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
