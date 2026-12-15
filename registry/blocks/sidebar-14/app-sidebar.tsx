// RemixCN Sidebar 14: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Sidebar, sidebar } from '#remixcn/ui/sidebar.tsx'
import type { SidebarProps } from '#remixcn/ui/sidebar.tsx'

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
  // Its own rule, so it renders after the menu button's and wins.
  section: css({ fontWeight: 500 }),
}

/** The page's table of contents: each section with its subsections below it. Pass `side="right"` to put it on the right. */
export function AppSidebar(handle: Handle<SidebarProps>) {
  return () => (
    <Sidebar {...handle.props}>
      <div mix={sidebar.content()}>
        <div mix={sidebar.group()}>
          <div id="table-of-contents" mix={sidebar.groupLabel()}>
            Table of Contents
          </div>
          <div mix={sidebar.groupContent()}>
            <ul aria-labelledby="table-of-contents" mix={sidebar.menu()}>
              {data.navMain.map((item) => (
                <li key={item.title} mix={sidebar.menuItem()}>
                  <a href={item.url} mix={[sidebar.menuButton(), styles.section]}>
                    {item.title}
                  </a>
                  {item.items.length > 0 ? (
                    <ul mix={sidebar.menuSub()}>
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
          </div>
        </div>
      </div>
      <button mix={sidebar.rail()} />
    </Sidebar>
  )
}
