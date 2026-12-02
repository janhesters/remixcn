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
