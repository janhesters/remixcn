// RemixCN Sidebar 16: https://remixcn.com/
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
  BookIcon,
  ConsoleIcon,
  FrameIcon,
  LifebuoyIcon,
  MapIcon,
  PieIcon,
  RobotIcon,
  SendIcon,
  SlidersIcon,
  TerminalIcon,
} from '#remixcn/components/blocks/sidebar-16/icons.tsx'
import { NavMain } from '#remixcn/components/blocks/sidebar-16/nav-main.tsx'
import { NavProjects } from '#remixcn/components/blocks/sidebar-16/nav-projects.tsx'
import { NavSecondary } from '#remixcn/components/blocks/sidebar-16/nav-secondary.tsx'
import { NavUser } from '#remixcn/components/blocks/sidebar-16/nav-user.tsx'

// Sample data: put your own teams, pages, projects and account here.
const data = {
  user: { name: 'Alex Morgan', email: 'alex@example.com', initials: 'AM' },
  navMain: [
    {
      title: 'Playground',
      url: '#',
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
      url: '#',
      icon: RobotIcon,
      items: [
        { title: 'Genesis', url: '#' },
        { title: 'Explorer', url: '#' },
        { title: 'Quantum', url: '#' },
      ],
    },
    {
      title: 'Documentation',
      url: '#',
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
      url: '#',
      icon: SlidersIcon,
      items: [
        { title: 'General', url: '#' },
        { title: 'Team', url: '#' },
        { title: 'Billing', url: '#' },
        { title: 'Limits', url: '#' },
      ],
    },
  ],
  navSecondary: [
    { title: 'Support', url: '#', icon: LifebuoyIcon },
    { title: 'Feedback', url: '#', icon: SendIcon },
  ],
  projects: [
    { name: 'Design Engineering', url: '#', icon: FrameIcon },
    { name: 'Sales & Marketing', url: '#', icon: PieIcon },
    { name: 'Travel', url: '#', icon: MapIcon },
  ],
}

const styles = {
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
  company: css({
    display: 'grid',
    flex: '1 1 auto',
    minWidth: 0,
    textAlign: 'start',
    fontSize: 'var(--text-sm)',
    lineHeight: 1.25,
    '& > span': { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
    '& > span:first-child': { fontWeight: 500 },
    '& > span:last-child': { fontSize: 'var(--text-xs)', lineHeight: 'var(--text-xs--line-height)' },
  }),
  nav: css({ display: 'flex', flex: '1 1 auto', flexDirection: 'column', gap: 'calc(var(--spacing) * 2)' }),
  foot: css({ marginBlockStart: 'auto' }),
  // On a wide screen, it starts below the site's header.
  sidebar: css({
    '@media (width >= 48rem)': {
      insetBlockStart: 'var(--header-height)',
      height: 'calc(100svh - var(--header-height))',
    },
  }),
}

/** An app's sidebar below the site's header: the company, the sections, the projects, help links at its foot and the account. */
export function AppSidebar(handle: Handle<SidebarProps>) {
  return () => (
    <Sidebar {...handle.props} mix={[styles.sidebar, handle.props.mix]}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" href="#">
              <span mix={styles.logo}>
                <TerminalIcon />
              </span>
              <span mix={styles.company}>
                <span>Acme Inc</span>
                <span>Enterprise</span>
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label="Main" mix={styles.nav}>
          <NavMain items={data.navMain} />
          <NavProjects projects={data.projects} />
          <NavSecondary items={data.navSecondary} mix={styles.foot} />
        </nav>
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
