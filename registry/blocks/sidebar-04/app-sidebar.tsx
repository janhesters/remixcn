// RemixCN Sidebar 04: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Sidebar, sidebar } from '#remixcn/ui/sidebar.tsx'
import type { SidebarProps } from '#remixcn/ui/sidebar.tsx'

import { GalleryIcon } from '#remixcn/components/blocks/sidebar-04/icons.tsx'

// Sample data: put your own pages and their URLs here.
const data = {
  navMain: [
    {
      title: 'Getting Started',
      url: '#',
      items: [
        { title: 'Installation', url: '#' },
        { title: 'Project Structure', url: '#' },
      ],
    },
    {
      title: 'Build Your Application',
      url: '#',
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
      url: '#',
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
      url: '#',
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
      url: '#',
      items: [{ title: 'Contribution Guide', url: '#' }],
    },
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
  text: css({ display: 'flex', flexDirection: 'column', gap: 'calc(var(--spacing) * 0.5)', lineHeight: 1 }),
  strong: css({ fontWeight: 500 }),
  // Its own rule, so it renders after the menu button's and wins.
  section: css({ fontWeight: 500 }),
  menu: css({ gap: 'calc(var(--spacing) * 2)' }),
  // shadcn's ml-0 clears only the start margin, so the list keeps its end margin.
  sub: css({ marginInlineStart: 0, borderInlineStart: 0, paddingInline: 'calc(var(--spacing) * 1.5)' }),
}

/** The documentation's sidebar, floating beside the page: its name, then each section's page with its subpages below it. */
export function AppSidebar(handle: Handle<SidebarProps>) {
  return () => (
    <Sidebar variant="floating" {...handle.props}>
      <div mix={sidebar.header()}>
        <ul mix={sidebar.menu()}>
          <li mix={sidebar.menuItem()}>
            <a href="#" mix={sidebar.menuButton({ size: 'lg' })}>
              <span mix={styles.logo}>
                <GalleryIcon />
              </span>
              <span mix={styles.text}>
                <span mix={styles.strong}>Documentation</span>
                <span>v1.0.0</span>
              </span>
            </a>
          </li>
        </ul>
      </div>
      <div mix={sidebar.content()}>
        <div mix={sidebar.group()}>
          <nav aria-label="Documentation">
            <ul mix={[sidebar.menu(), styles.menu]}>
              {data.navMain.map((item) => (
                <li key={item.title} mix={sidebar.menuItem()}>
                  <a href={item.url} mix={[sidebar.menuButton(), styles.section]}>
                    {item.title}
                  </a>
                  {item.items.length > 0 ? (
                    <ul mix={[sidebar.menuSub(), styles.sub]}>
                      {item.items.map((sub) => (
                        <li key={sub.title} mix={sidebar.menuSubItem()}>
                          <a href={sub.url} mix={sidebar.menuSubButton({ isActive: sub.isActive })}>
                            {sub.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </Sidebar>
  )
}
