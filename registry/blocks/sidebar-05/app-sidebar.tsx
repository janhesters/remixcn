// RemixCN Sidebar 05: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { MinusIcon } from '#remixcn/lib/icons.tsx'
import { Sidebar, sidebar } from '#remixcn/ui/sidebar.tsx'
import type { SidebarProps } from '#remixcn/ui/sidebar.tsx'

import { GalleryIcon, PlusIcon } from '#remixcn/components/blocks/sidebar-05/icons.tsx'
import { SearchForm } from '#remixcn/components/blocks/sidebar-05/search-form.tsx'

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
  // A native disclosure, so a section opens also before the script runs.
  // Its summary shows plus while it's closed and minus while it's open.
  section: css({
    '& > summary': { listStyle: 'none', '&::-webkit-details-marker': { display: 'none' } },
    '& > summary > svg': { marginInlineStart: 'auto' },
    '&[open] > summary > svg:first-of-type, &:not([open]) > summary > svg:last-of-type': { display: 'none' },
  }),
}

/** The documentation's sidebar: its name, a search form, then sections that open and close to show their pages. */
export function AppSidebar(handle: Handle<SidebarProps>) {
  return () => (
    <Sidebar {...handle.props}>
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
        <SearchForm />
      </div>
      <div mix={sidebar.content()}>
        <div mix={sidebar.group()}>
          <nav aria-label="Documentation">
            <ul mix={sidebar.menu()}>
              {data.navMain.map((item, index) => (
                <li key={item.title} mix={sidebar.menuItem()}>
                  <details open={index === 1} mix={styles.section}>
                    <summary mix={sidebar.menuButton()}>
                      {item.title}
                      <PlusIcon />
                      <MinusIcon />
                    </summary>
                    <ul mix={sidebar.menuSub()}>
                      {item.items.map((sub) => (
                        <li key={sub.title} mix={sidebar.menuSubItem()}>
                          <a href={sub.url} mix={sidebar.menuSubButton({ isActive: sub.isActive })}>
                            {sub.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <button mix={sidebar.rail()} />
    </Sidebar>
  )
}
