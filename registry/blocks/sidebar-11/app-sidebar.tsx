// RemixCN Sidebar 11: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { ChevronRightIcon } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  sidebarMenuButtonVariants,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarRail,
} from '#remixcn/ui/sidebar.tsx'
import type { SidebarProps } from '#remixcn/ui/sidebar.tsx'

import { FileIcon, FolderIcon } from '#remixcn/components/blocks/sidebar-11/icons.tsx'

/** A file's name, or a folder: its name, then what it holds. */
export type TreeItem = string | TreeFolder
export interface TreeFolder extends ReadonlyArray<string | TreeFolder> {
  0: string
}

// Sample data. A real app reads it from its repository.
const data = {
  changes: [
    { file: 'README.md', state: 'M', meaning: 'modified' },
    { file: 'api/hello/route.ts', state: 'U', meaning: 'untracked' },
    { file: 'app/layout.tsx', state: 'M', meaning: 'modified' },
  ],
  current: 'components/ui/button.tsx',
  open: ['components', 'components/ui'],
  tree: [
    ['app', ['api', ['hello', 'route.ts'], 'page.tsx', 'layout.tsx', ['blog', 'page.tsx']]],
    ['components', ['ui', 'button.tsx', 'card.tsx'], 'header.tsx', 'footer.tsx'],
    ['lib', 'util.ts'],
    ['public', 'favicon.ico', 'logo.svg'],
    '.prettierrc.json',
    '.gitignore',
    'server.ts',
    'tsconfig.json',
    'package.json',
    'README.md',
  ] satisfies TreeItem[],
}

const styles = {
  // The current file shows in medium weight, without a highlight.
  file: css({ '&[data-active]': { backgroundColor: 'transparent' } }),
  // The chevron points onward, and down while the folder is open.
  folder: css({
    '& > svg:first-child': { transition: 'rotate var(--duration-fast) var(--ease-in-out)' },
    '& > svg:first-child:dir(rtl)': { scale: '-1 1' },
    '&[aria-expanded="true"] > svg:first-child': { rotate: '90deg' },
    '&[aria-expanded="true"] > svg:first-child:dir(rtl)': { rotate: '-90deg' },
  }),
  hidden: css(visuallyHidden),
}

/** A file, or a folder whose files open under it, with the folders inside it. */
function Tree(handle: Handle<{ item: TreeItem; path: string }>) {
  return () => {
    let { item, path } = handle.props
    if (typeof item === 'string') {
      let file = `${path}${item}`
      return (
        <SidebarMenuItem>
          <SidebarMenuButton
            isActive={file === data.current}
            aria-current={file === data.current ? 'true' : undefined}
            mix={styles.file}
          >
            <FileIcon />
            <span>{item}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      )
    }

    let [name, ...items] = item
    let folder = `${path}${name}`
    return (
      <SidebarMenuItem>
        <collapsible.Context defaultOpen={data.open.includes(folder)}>
          <div data-slot="collapsible">
            <button mix={[sidebarMenuButtonVariants(), styles.folder, collapsible.trigger()]}>
              <ChevronRightIcon />
              <FolderIcon />
              <span>{name}</span>
            </button>
            <div mix={collapsible.panel()}>
              <SidebarMenuSub>
                {items.map((child) => (
                  <Tree key={typeof child === 'string' ? child : child[0]} item={child} path={`${folder}/`} />
                ))}
              </SidebarMenuSub>
            </div>
          </div>
        </collapsible.Context>
      </SidebarMenuItem>
    )
  }
}

/** A code editor's sidebar: the changed files with their state, and the project's files as a tree. */
export function AppSidebar(handle: Handle<SidebarProps>) {
  return () => (
    <Sidebar {...handle.props}>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel id="changes">Changes</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu aria-labelledby="changes">
              {data.changes.map((item) => (
                <SidebarMenuItem key={item.file}>
                  <SidebarMenuButton>
                    <FileIcon />
                    <span>{item.file}</span>
                  </SidebarMenuButton>
                  <SidebarMenuBadge>
                    <span aria-hidden="true">{item.state}</span>
                    <span mix={styles.hidden}>{item.meaning}</span>
                  </SidebarMenuBadge>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel id="files">Files</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu aria-labelledby="files">
              {data.tree.map((item) => (
                <Tree key={typeof item === 'string' ? item : item[0]} item={item} path="" />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
