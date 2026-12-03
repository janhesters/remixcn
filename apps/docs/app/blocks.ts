// The site's catalog of blocks, read at build time on the server from the
// catalog and registry.json: each category that ships, its blocks in the
// catalog's order, and each block's files, add command and preview URL. The
// browse pages and the preview pages both read it, so a block that ships
// shows in both, and a category shows once its first block ships.
import { readFileSync } from 'node:fs'

import type { RegistryItem } from '../../../packages/cli/src/registry.ts'
import { defaultDirectories } from '../../../packages/cli/src/init.ts'
import { itemUrl } from './install.ts'
import { href } from './site.ts'

const root = new URL('../../../', import.meta.url)

function readJson<T>(file: string): T {
  return JSON.parse(readFileSync(new URL(file, root), 'utf8')) as T
}

interface CatalogBlock {
  name: string
  title: string
  category: string
  source: string
  docs: string
  files: string[]
}

interface CatalogCategory {
  name: string
  title: string
  description: string
}

interface CatalogBlocks {
  categories: CatalogCategory[]
  items: CatalogBlock[]
}

/** One file of a block: where it is in the repository, where it installs, and its source. */
export interface BlockFile {
  path: string
  /** Where the file lands in an app set up as the Installation guide shows. */
  installsTo: string
  code: string
}

export interface SiteBlock {
  name: string
  title: string
  category: string
  /** The registry item's description. */
  description: string
  /** The page module first, then the block's other files. */
  files: BlockFile[]
  /** The `@remixcn` items it installs with it. */
  dependencies: string[]
  /** The shadcn command that adds it from the registry. */
  command: string
  /** Its payload on the registry, which the command can name instead. */
  payload: string
  /** The page that renders it alone, which its preview frames. */
  preview: string
  /** The page path of its preview, under the site's base path. */
  previewPath: string
  /** How tall its preview frame is on a wide screen, as shadcn's registry item gives it. */
  height: string
  upstream: { source: string; docs: string }
}

export interface SiteCategory {
  name: string
  title: string
  description: string
  /** The page path of its collection, such as `blocks/sidebar/`. */
  path: string
  blocks: SiteBlock[]
}

/**
 * The frame heights shadcn's registry items set with `meta.iframeHeight`, at
 * the pinned commit. Every other block's frame is 930px tall, as the
 * reference's block viewer makes it.
 */
const frameHeights: Record<string, string> = { 'dashboard-01': '1000px' }

const frameHeight = '930px'

/** The day the blocks with a calendar call today, so their previews and screenshots stay the same. */
export const blockToday = '2026-10-08'

function installsTo(target: string | undefined, path: string): string {
  let placeholder = /^@components\/(.+)$/.exec(target ?? '')
  return placeholder ? `${defaultDirectories.components}/${placeholder[1]}` : path
}

/** Builds the site's blocks from the catalog and the items registry.json ships. */
export function siteBlocks(
  catalog: CatalogBlocks,
  items: RegistryItem[],
  readSource: (path: string) => string,
): SiteCategory[] {
  let shipped = new Map(items.filter((item) => item.type === 'registry:block').map((item) => [item.name, item]))

  return catalog.categories
    .map((category) => ({
      name: category.name,
      title: category.title,
      description: category.description,
      path: `blocks/${category.name}/`,
      blocks: catalog.items.flatMap((block): SiteBlock[] => {
        let item = shipped.get(block.name)
        if (block.category !== category.name || !item) return []
        let targets = new Map((item.files ?? []).map((file) => [file.path, file.target]))
        let previewPath = `blocks/view/${block.name}/`
        return [
          {
            name: block.name,
            title: block.title,
            category: block.category,
            description: item.description ?? '',
            files: block.files.map((path) => ({
              path,
              installsTo: installsTo(targets.get(path), path),
              code: readSource(path),
            })),
            dependencies: (item.registryDependencies ?? []).map((name) => name.replace(/^@remixcn\//, '')),
            command: `npx shadcn@latest add @remixcn/${block.name}`,
            payload: itemUrl(block.name),
            preview: href(previewPath),
            previewPath,
            height: frameHeights[block.name] ?? frameHeight,
            upstream: { source: block.source, docs: block.docs },
          },
        ]
      }),
    }))
    .filter((category) => category.blocks.length > 0)
}

/** The categories that ship, with their blocks. */
export const blockCategories: SiteCategory[] = siteBlocks(
  readJson<{ blocks: CatalogBlocks }>('registry/catalog.json').blocks,
  readJson<{ items: RegistryItem[] }>('registry.json').items,
  (path) => readFileSync(new URL(path, root), 'utf8'),
)

/** Every block that ships, in the order of its category and the catalog. */
export const allBlocks: SiteBlock[] = blockCategories.flatMap((category) => category.blocks)

/**
 * The blocks `blocks/` features, in the order of shadcn's Blocks page at the
 * pinned commit (`FEATURED_BLOCKS` in `apps/v4/app/(app)/blocks/page.tsx`).
 * A block that doesn't ship yet stays out.
 */
export const featuredNames = ['dashboard-01', 'sidebar-07', 'sidebar-03', 'login-03', 'login-04']

/** Picks the named blocks that ship, in the order of the names. */
export function pickBlocks(names: string[], blocks: SiteBlock[]): SiteBlock[] {
  return names.flatMap((name) => blocks.filter((block) => block.name === name))
}

export const featuredBlocks: SiteBlock[] = pickBlocks(featuredNames, allBlocks)

/**
 * The categories the gallery's navigation leaves out, as shadcn's
 * `registryCategories` hides Dashboard: its block is featured, and its page
 * stays for the links to it.
 */
export const hiddenCategories = new Set(['dashboard'])

/** A folder or a file in a block's file tree. */
export interface FileTreeNode {
  /** A file's name, or a folder's path below its parent, such as `app/ui/public`. */
  name: string
  /** A file's index in the block's files. */
  file?: number
  children?: FileTreeNode[]
}

/**
 * The tree of the files a block installs, in their order, as the reference's
 * Code view lists them. A folder with only one folder in it joins it on one
 * row, such as `app/ui/public/components/blocks/sidebar-07`, so deep install
 * paths don't push the names out of the narrow list.
 */
export function fileTree(paths: string[]): FileTreeNode[] {
  interface Folder {
    folders: Map<string, Folder>
    entries: Array<{ folder: string } | { file: number; name: string }>
  }
  let make = (): Folder => ({ folders: new Map(), entries: [] })
  let root = make()
  paths.forEach((path, index) => {
    let parts = path.split('/')
    let name = parts.pop()!
    let folder = root
    for (let part of parts) {
      let next = folder.folders.get(part)
      if (!next) {
        next = make()
        folder.folders.set(part, next)
        folder.entries.push({ folder: part })
      }
      folder = next
    }
    folder.entries.push({ file: index, name })
  })

  let nodes = (folder: Folder): FileTreeNode[] =>
    folder.entries.map((entry) => {
      if ('file' in entry) return { name: entry.name, file: entry.file }
      let name = entry.folder
      let inner = folder.folders.get(name)!
      while (inner.entries.length === 1 && 'folder' in inner.entries[0]!) {
        let only = inner.entries[0].folder
        name = `${name}/${only}`
        inner = inner.folders.get(only)!
      }
      return { name, children: nodes(inner) }
    })

  return nodes(root)
}
