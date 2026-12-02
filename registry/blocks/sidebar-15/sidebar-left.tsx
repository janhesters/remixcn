// RemixCN Sidebar 15: https://janhesters.github.io/remixcn/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { CalendarIcon, SearchIcon } from '#remixcn/lib/icons.tsx'
import { Sidebar, SidebarContent, SidebarHeader, SidebarRail } from '#remixcn/ui/sidebar.tsx'
import type { SidebarProps } from '#remixcn/ui/sidebar.tsx'

import {
  AudioIcon,
  BlocksIcon,
  GalleryIcon,
  HomeIcon,
  InboxIcon,
  QuestionIcon,
  SlidersIcon,
  SparkleIcon,
  TerminalIcon,
  TrashIcon,
} from '#remixcn/components/blocks/sidebar-15/icons.tsx'
import { NavFavorites } from '#remixcn/components/blocks/sidebar-15/nav-favorites.tsx'
import { NavMain } from '#remixcn/components/blocks/sidebar-15/nav-main.tsx'
import { NavSecondary } from '#remixcn/components/blocks/sidebar-15/nav-secondary.tsx'
import { NavWorkspaces } from '#remixcn/components/blocks/sidebar-15/nav-workspaces.tsx'
import { TeamSwitcher } from '#remixcn/components/blocks/sidebar-15/team-switcher.tsx'

// Sample data. A real app reads it from its server.
const data = {
  teams: [
    { name: 'Acme Inc', logo: GalleryIcon, plan: 'Enterprise' },
    { name: 'Acme Corp.', logo: AudioIcon, plan: 'Startup' },
    { name: 'Evil Corp.', logo: TerminalIcon, plan: 'Free' },
  ],
  navMain: [
    { title: 'Search', url: '#', icon: SearchIcon },
    { title: 'Ask AI', url: '#', icon: SparkleIcon },
    { title: 'Home', url: '#', icon: HomeIcon, isActive: true },
    { title: 'Inbox', url: '#', icon: InboxIcon, badge: '10' },
  ],
  navSecondary: [
    { title: 'Calendar', url: '#', icon: CalendarIcon },
    { title: 'Settings', url: '#', icon: SlidersIcon },
    { title: 'Templates', url: '#', icon: BlocksIcon },
    { title: 'Trash', url: '#', icon: TrashIcon },
    { title: 'Help', url: '#', icon: QuestionIcon },
  ],
  favorites: [
    { name: 'Project Management & Task Tracking', url: '#', emoji: '📊' },
    { name: 'Family Recipe Collection & Meal Planning', url: '#', emoji: '🍳' },
    { name: 'Fitness Tracker & Workout Routines', url: '#', emoji: '💪' },
    { name: 'Book Notes & Reading List', url: '#', emoji: '📚' },
    { name: 'Sustainable Gardening Tips & Plant Care', url: '#', emoji: '🌱' },
    { name: 'Language Learning Progress & Resources', url: '#', emoji: '🗣️' },
    { name: 'Home Renovation Ideas & Budget Tracker', url: '#', emoji: '🏠' },
    { name: 'Personal Finance & Investment Portfolio', url: '#', emoji: '💰' },
    { name: 'Movie & TV Show Watchlist with Reviews', url: '#', emoji: '🎬' },
    { name: 'Daily Habit Tracker & Goal Setting', url: '#', emoji: '✅' },
  ],
  workspaces: [
    {
      name: 'Personal Life Management',
      emoji: '🏠',
      pages: [
        { name: 'Daily Journal & Reflection', emoji: '📔' },
        { name: 'Health & Wellness Tracker', emoji: '🍏' },
        { name: 'Personal Growth & Learning Goals', emoji: '🌟' },
      ],
    },
    {
      name: 'Professional Development',
      emoji: '💼',
      pages: [
        { name: 'Career Objectives & Milestones', emoji: '🎯' },
        { name: 'Skill Acquisition & Training Log', emoji: '🧠' },
        { name: 'Networking Contacts & Events', emoji: '🤝' },
      ],
    },
    {
      name: 'Creative Projects',
      emoji: '🎨',
      pages: [
        { name: 'Writing Ideas & Story Outlines', emoji: '✍️' },
        { name: 'Art & Design Portfolio', emoji: '🖼️' },
        { name: 'Music Composition & Practice Log', emoji: '🎵' },
      ],
    },
    {
      name: 'Home Management',
      emoji: '🏡',
      pages: [
        { name: 'Household Budget & Expense Tracking', emoji: '💰' },
        { name: 'Home Maintenance Schedule & Tasks', emoji: '🔧' },
        { name: 'Family Calendar & Event Planning', emoji: '📅' },
      ],
    },
    {
      name: 'Travel & Adventure',
      emoji: '🧳',
      pages: [
        { name: 'Trip Planning & Itineraries', emoji: '🗺️' },
        { name: 'Travel Bucket List & Inspiration', emoji: '🌎' },
        { name: 'Travel Journal & Photo Gallery', emoji: '📸' },
      ],
    },
  ],
}

const styles = {
  // The sidebar meets the page without a line.
  sidebar: css({ borderInline: 0 }),
  nav: css({ display: 'flex', flex: '1 1 auto', flexDirection: 'column' }),
  foot: css({ marginBlockStart: 'auto' }),
}

/** The left sidebar of a notes app: the team, the main places, favorites, workspaces, and links at its foot. */
export function SidebarLeft(handle: Handle<SidebarProps>) {
  return () => (
    <Sidebar {...handle.props} mix={[styles.sidebar, handle.props.mix]}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
        <NavMain items={data.navMain} />
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label="Pages" mix={styles.nav}>
          <NavFavorites favorites={data.favorites} />
          <NavWorkspaces workspaces={data.workspaces} />
          <NavSecondary items={data.navSecondary} mix={styles.foot} />
        </nav>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
