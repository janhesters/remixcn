// The catalog and registry metadata the component pages are generated from,
// read at build time on the server: each entry's title, files, upstream
// sources, the registry item that ships it, and the files an install
// copies with it, in the order it copies them.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { defaultDirectories } from '../../../packages/cli/src/init.ts'
import { placeFiles } from '../../../packages/cli/src/install.ts'
import { dependencyClosure } from '../../../packages/cli/src/registry.ts'
import type { Item } from '../../../packages/cli/src/resolve.ts'
import type { Catalog, CatalogItem } from '../../../packages/cli/src/registry.ts'
import { readRegistryItems } from '../../../scripts/registry-manifest.ts'
import { homepage, repository } from './site.ts'

const root = new URL('../../../', import.meta.url)

function readJson<T>(file: string): T {
  return JSON.parse(readFileSync(new URL(file, root), 'utf8')) as T
}

export interface CatalogEntry extends CatalogItem {
  docs: string
  example?: string
  behavior?: string
  exampleTarget?: string
}

const catalog = readJson<
  Omit<Catalog, 'entries' | 'patterns'> & {
    entries: CatalogEntry[]
    patterns: CatalogEntry[]
    reconciliation: { docsOnlyRecipes: string[]; companionRecipes: string[] }
  }
>('registry/catalog.json')
const registry = { items: readRegistryItems(fileURLToPath(root)) }

/** A file an install copies: where it comes from, and where it lands with the default aliases. */
export interface InstalledFile {
  item: string
  path: string
  installsTo: string
}

export interface ComponentReference {
  name: string
  title: string
  /** A base entry or recipe of the catalog, or an AI Elements pattern. */
  kind: 'entry' | 'pattern'
  /**
   * What it ports: a shadcn/ui component, a recipe from shadcn/ui's docs, an
   * AI Elements pattern, or nothing, for a RemixCN component of its own, such
   * as Form, a companion to shadcn/ui's Forms guide.
   */
  origin: 'component' | 'recipe' | 'pattern' | 'remixcn'
  /** The registry item's description, which the page uses as its summary. */
  description: string
  /** The file users copy, such as `registry/ui/checkbox.tsx`. */
  target: string
  /** The file of its examples, such as `registry/examples/checkbox-example.tsx`. */
  exampleTarget?: string
  /** The `@remixcn` items it imports from. */
  dependencies: string[]
  /** Every file an install of the item copies, dependencies first. */
  files: InstalledFile[]
  /** The registry payload shadcn's tools read. */
  payload: string
  /** The page in the repository with its API, its composition notes and its source and behavior map. */
  notes: string
  /** Links to the source and docs the entry adapts. */
  upstream: { source: string; docs: string; example?: string; behavior?: string }
}

/** The family pages that document several entries in one file. */
const sharedNotes: Record<string, string> = {
  checkbox: 'controls',
  'radio-group': 'controls',
  switch: 'controls',
  toggle: 'controls',
  'toggle-group': 'controls',
}

function installPath(path: string, target: string | undefined): string {
  let placeholder = /^@(ui|lib|components)\/(.+)$/.exec(target ?? '')
  if (!placeholder) return path
  let directory = defaultDirectories[placeholder[1] as keyof typeof defaultDirectories]
  return `${directory}/${placeholder[2]}`
}

/** The source file of a repository path on GitHub. */
export function repositoryFile(path: string): string {
  return `${repository}/blob/main/${path}`
}

/** Every file an install of the names copies, each once, the dependencies of each name first. */
export function installedFiles(names: string[]): InstalledFile[] {
  let byName = new Map(registry.items.map((candidate) => [candidate.name, candidate]))
  let items = [...new Set(names.flatMap((name) => dependencyClosure(registry.items, name)))]
  return items.flatMap((dependency) =>
    (byName.get(dependency)?.files ?? []).map((file) => ({
      item: dependency,
      path: file.path,
      installsTo: installPath(file.path, file.target),
    })),
  )
}

/** A file an install copies, with the content a copy by hand gets in the app. */
export interface InstalledSource extends InstalledFile {
  /** The file as Manual shows it at the default aliases' path: its `#remixcn/` imports relative. */
  code: string
}

// placeFiles plans paths without touching the disk, so an app root of its own keeps them apart from this one.
const appRoot = '/remixcn-app'

/** The items of the given installed files, with their files' contents, for placeFiles. */
function itemsOf(files: InstalledFile[]): Item[] {
  let byName = new Map(registry.items.map((candidate) => [candidate.name, candidate]))
  return [...new Set(files.map((file) => file.item))].map((name) => ({
    name,
    type: byName.get(name)!.type,
    registryDependencies: [],
    source: name,
    files: (byName.get(name)!.files ?? []).map((file) => ({
      path: file.path,
      type: file.type,
      target: file.target ?? '',
      content: readFileSync(new URL(file.path, root), 'utf8'),
    })),
  }))
}

const appDirectories = {
  ui: `${appRoot}/${defaultDirectories.ui}`,
  lib: `${appRoot}/${defaultDirectories.lib}`,
  components: `${appRoot}/${defaultDirectories.components}`,
}

/** Every file an install of the names copies, as Manual shows them at the default aliases' paths. */
export function installedSources(names: string[]): InstalledSource[] {
  let files = installedFiles(names)
  let placed = placeFiles(itemsOf(files), { root: appRoot, directories: appDirectories })
  return files.map((file, index) => {
    let written = placed[index]!
    if (written.path !== `${appRoot}/${file.installsTo}`) {
      throw new Error(`${file.path} installs to ${written.path}, not ${file.installsTo}`)
    }
    return { ...file, code: written.content }
  })
}

/**
 * A file to copy by hand under the app's components directory, such as a
 * chart at `charts/chart-area-default.tsx`, as it reads there once the
 * names' files sit at the default aliases' paths: its `#remixcn/`
 * imports relative to the installed files. An import none of them installs
 * fails, so the command it's shown with can't miss one.
 */
export function copiedSource(path: string, code: string, names: string[]): string {
  let copied: Item = {
    name: path,
    type: 'registry:component',
    registryDependencies: [],
    source: path,
    files: [{ path, type: 'registry:component', target: `@components/${path}`, content: code }],
  }
  let placed = placeFiles([...itemsOf(installedFiles(names)), copied], { root: appRoot, directories: appDirectories })
  return placed.at(-1)!.content
}

/** The `#remixcn/` modules a snippet imports, such as `#remixcn/ui/field.tsx`. */
export function aliasImports(code: string): string[] {
  return [...new Set([...code.matchAll(/\bfrom\s+'(#remixcn\/[^']+)'/g)].map((match) => match[1]!))]
}

/** The catalog entry or helper whose file an alias import names, such as `field` for `#remixcn/ui/field.tsx`. */
export function entryOfImport(specifier: string): string {
  let match = /^#remixcn\/(ui|lib|components)\/([^/]+)$/.exec(specifier)
  let directory = match && (match[1] === 'components' ? 'examples' : match[1])
  let entry =
    match &&
    [...catalog.entries, ...catalog.patterns, ...catalog.helpers].find(
      (candidate) => candidate.target === `registry/${directory}/${match[2]}`,
    )
  if (!entry) throw new Error(`No catalog entry or helper ships ${specifier}`)
  return entry.name
}

/**
 * What a page's install command names: the entry, then each entry a snippet
 * imports that the entry doesn't install, such as Field for Select's usage.
 */
export function installNames(name: string, snippet: string): string[] {
  let installed = new Set(installedFiles([name]).map((file) => file.item))
  let extra = aliasImports(snippet)
    .map(entryOfImport)
    .filter((entry) => !installed.has(entry))
  return [name, ...new Set(extra)]
}

/** The items whose own files a Manual may show: every item but the blocks, which no Manual lists. */
export const manualItems: ReadonlyArray<{ name: string; title: string }> = registry.items
  .filter((item) => item.type !== 'registry:block')
  .map((item) => ({ name: item.name, title: item.title ?? item.name }))

/**
 * An item's own files, as every Manual that lists them shows them: where
 * they sit at the default aliases' paths, with relative
 * imports. Where a file lands doesn't depend on the item that asks for it.
 */
export function manualSources(name: string): InstalledSource[] {
  return installedSources([name]).filter((file) => file.item === name)
}

/** The registry payload of an item, such as https://remixcn.com/r/styles.json. */
export function payloadUrl(name: string): string {
  return new URL(`r/${name}.json`, homepage).href
}

/** Everything a component page shows about the entry `name`. Throws for an entry that doesn't ship. */
export function componentReference(name: string): ComponentReference {
  let pattern = catalog.patterns.find((candidate) => candidate.name === name)
  let entry = pattern ?? catalog.entries.find((candidate) => candidate.name === name)
  if (!entry) throw new Error(`The catalog has no entry ${name}`)
  let item = registry.items.find((candidate) => candidate.name === name)
  if (!item) throw new Error(`the registry doesn't ship ${name} yet: registry/items/ has no ${name}.json`)

  let files = installedFiles([name])

  return {
    name,
    title: entry.title,
    kind: pattern ? 'pattern' : 'entry',
    origin: pattern
      ? 'pattern'
      : catalog.reconciliation.companionRecipes.includes(name)
        ? 'remixcn'
        : catalog.reconciliation.docsOnlyRecipes.includes(name)
          ? 'recipe'
          : 'component',
    description: item.description ?? '',
    target: entry.target,
    ...(entry.exampleTarget && { exampleTarget: entry.exampleTarget }),
    dependencies: (item.registryDependencies ?? []).map((dependency) => dependency.replace(/^@remixcn\//, '')),
    files,
    payload: payloadUrl(name),
    notes: `docs/components/${sharedNotes[name] ?? name}.md`,
    upstream: {
      source: entry.source,
      docs: entry.docs,
      ...(entry.example && { example: entry.example }),
      ...(entry.behavior && { behavior: entry.behavior }),
    },
  }
}

/** Descriptions that start with what the entry does, such as `Keeps its content…`, which the opening joins with `it`. */
const verbLed = new Set(['Keeps', 'Joins', 'Sets', 'Shows', 'Previews'])

/**
 * What a reference page opens with: one sentence that says where the entry
 * comes from, how it reaches Remix V3 and what it does, from the registry
 * item's description, which may go on in further sentences. A port names the
 * shadcn/ui component, recipe or AI Elements pattern it ports; RemixCN's own
 * entries say they're RemixCN's.
 */
export function referenceSummary(reference: Pick<ComponentReference, 'title' | 'origin' | 'description'>): string {
  let { title } = reference
  let origin = {
    component: `RemixCN's ${title} ports shadcn/ui's ${title} component to Remix V3, as source you copy into your app`,
    recipe: `RemixCN's ${title} ports shadcn/ui's ${title} recipe to Remix V3, as source you copy into your app`,
    pattern: `RemixCN's ${title} ports the ${title} pattern of shadcn/ui's AI Elements to Remix V3, as source you copy into your app`,
    remixcn: `${title} is a RemixCN component for Remix V3, written for RemixCN rather than ported from a shadcn/ui component, as source you copy into your app`,
  }[reference.origin]
  let what = reference.description.replace(/^An AI Elements pattern: /, '')
  let first = /^[^\s']+/.exec(what)?.[0] ?? ''
  if (verbLed.has(first)) what = `it ${what[0]!.toLowerCase()}${what.slice(1)}`
  else if (!/^.[A-Z]/.test(what) && !properNames.has(first)) what = `${what[0]!.toLowerCase()}${what.slice(1)}`
  return `${origin}: ${what}`
}

/** The titles of the catalog's entries and patterns, which keep their capital where a description starts with one, as Sonner's does. */
const properNames = new Set([...catalog.entries, ...catalog.patterns].map((entry) => entry.title))

/** The names of every catalog entry, recipes too, but not the AI Elements patterns. */
export const catalogNames: string[] = catalog.entries.map((entry) => entry.name)

/** The install names of the AI Elements patterns, such as `ai-message`, in the catalog's order. */
export const patternNames: string[] = catalog.patterns.map((pattern) => pattern.name)

/** The page of a catalog entry or pattern, such as `docs/components/button/` or `docs/ai-elements/plan/`. */
export function referencePath(name: string): string {
  return patternNames.includes(name) ? `docs/ai-elements/${name}/` : `docs/components/${name}/`
}
