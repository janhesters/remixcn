import { isBuiltin } from 'node:module'
import { posix } from 'node:path'

import { homepage } from '../packages/cli/src/homepage.ts'

export { checkSourceHeader } from '../packages/cli/src/header.ts'

export {
  checkImport,
  findCssImports,
  findCssUrls,
  findFontFaces,
  findTailwindDirectives,
} from '../packages/cli/src/source.ts'

export const seoPhrase = 'shadcn components for Remix V3'
export { homepage }
export const repositoryUrl = 'git+https://github.com/janhesters/remixcn.git'
export const requiredKeywords = [
  seoPhrase,
  'shadcn',
  'shadcn-ui',
  'remix',
  'remix-v3',
  'registry',
  'ui-components',
  'accessibility',
  'design-system',
]

const moduleTrace = /^======== Resolving module '(.+)' from '(.+)'\. ========$/
const typeReferenceTrace = /^======== Resolving type reference directive '(.+?)', containing file '(.+?)'/

/**
 * Reads each file's imports and type references from `tsc --traceResolution`
 * output. TypeScript's parser finds them, so text in strings, comments and JSX
 * never counts as an import.
 */
export function parseResolutionTrace(trace: string): Map<string, string[]> {
  let imports = new Map<string, string[]>()

  for (let line of trace.split('\n')) {
    let match = moduleTrace.exec(line) ?? typeReferenceTrace.exec(line)
    if (!match) continue

    let [, specifier, file] = match
    let specifiers = imports.get(file) ?? []
    if (!specifiers.includes(specifier)) specifiers.push(specifier)
    imports.set(file, specifiers)
  }

  return imports
}

export interface CatalogItem {
  name: string
  title: string
  kind: 'component' | 'recipe' | 'helper' | 'pattern'
  batch: number
  source: string
  docs?: string
  example?: string
  behavior?: string
  /** Files at another pinned upstream commit, such as Remix UI's, that the target also adapts. */
  adaptedFrom?: string[]
  compatibleWith?: string
  note?: string
  dependsOn: string[]
  upstreamImports: string[]
  target: string
  /** A component's copyable examples, at registry/examples/<name>-example.tsx. */
  exampleTarget?: string
}

export interface UpstreamSource {
  repository: string
  commit: string
  [field: string]: string
}

export interface Catalog {
  name: string
  namespace: string
  homepage: string
  upstream: { shadcn: UpstreamSource; [name: string]: UpstreamSource }
  reconciliation: {
    sourceFiles: number
    docsPages: number
    docsOnlyRecipes: string[]
    /** RemixCN recipes that accompany a shadcn guide rather than a Components page, such as Form. */
    companionRecipes?: string[]
    sourceOnly: string[]
    registryWithoutSource: string[]
    note?: string
  }
  /** The pinned index of the AI Elements pages that `patterns` reconciles against. */
  aiElements?: { index: string; docsPages: number; note?: string }
  upstreamImportNotes?: Record<string, string>
  /** A batch with a ticket holds AI Elements patterns, and that ticket ports them. */
  batches: Array<{ id: number; title: string; description: string; ticket?: string }>
  outOfScope: Array<{ name: string; reason: string }>
  entries: CatalogItem[]
  helpers: CatalogItem[]
  /** The AI Elements patterns: recipes of base entries, apart from the base Components count. */
  patterns?: CatalogItem[]
  /** The Blocks collection: whole layouts, by category. */
  blocks?: CatalogBlocks
  /** The charts gallery: shadcn's chart examples, by category, which ship in no registry item. */
  charts?: CatalogCharts
  /** The base entries the registry lacked at a handover, each with the ticket that owns it. */
  handover?: {
    request: string
    date: string
    note?: string
    absent: Array<{ name: string; owner: string; delivered?: string }>
  }
}

export interface CatalogBlock {
  name: string
  title: string
  kind: 'block'
  /** The category it shows under, such as sidebar. */
  category: string
  /** Its folder in shadcn's Base blocks at the pinned commit. */
  source: string
  docs: string
  dependsOn: string[]
  upstreamImports: string[]
  /** Its files in registry/blocks/<name>/, page.tsx first, which exports the block's Page. */
  files: string[]
}

export interface CatalogBlocks {
  /** The pinned index of shadcn's Base blocks. */
  index: string
  note?: string
  /** A category ships every block of its upstream category, once its ticket lands. */
  categories: Array<{ name: string; title: string; description: string; upstreamBlocks: number; ticket: string }>
  items: CatalogBlock[]
}

export interface CatalogChart {
  /** The upstream example's ID, such as chart-area-default. */
  name: string
  /** The title its card shows, as upstream's does. */
  title: string
  /** The category it shows under, such as area. */
  category: string
  /** Its file in shadcn's chart examples at the gallery's pinned commit. */
  source: string
  docs: string
  /** Its file in registry/examples/charts/, named after it. */
  target: string
  /** Whether it takes the gallery's whole width, as upstream's interactive charts do. */
  fullWidth?: boolean
}

export interface CatalogCharts {
  /** The pinned list of shadcn's charts gallery, whose commit every chart's source names. */
  index: string
  /** The ticket that ports them. */
  ticket: string
  note?: string
  /** A category lists every chart its upstream category has. */
  categories: Array<{ name: string; title: string; description: string; upstreamCharts: number }>
  items: CatalogChart[]
}

const targetDirectories = {
  component: 'registry/ui',
  recipe: 'registry/examples',
  helper: 'registry/lib',
  pattern: 'registry/examples',
}
// Helpers include the theme stylesheet and the icons, so they may be CSS or TSX.
const targetExtensions = { component: ['tsx'], recipe: ['tsx'], helper: ['ts', 'tsx', 'css'], pattern: ['tsx'] }
const aiElementsPages = 'apps/v4/content/docs/ai-elements/base'
const aiElementsDocs = 'https://ui.shadcn.com/docs/ai-elements/base'

/** Every item of the catalog: the base entries, the helpers and the AI Elements patterns. */
export function catalogItems(catalog: Catalog): CatalogItem[] {
  return [...catalog.entries, ...catalog.helpers, ...(catalog.patterns ?? [])]
}

/** The upstream name of a pattern: its AI Elements page, such as tool for .../ai-elements/base/tool.mdx. */
function patternPage(catalog: Catalog, pattern: CatalogItem): string | undefined {
  let { repository, commit } = catalog.upstream.shadcn
  let prefix = `${repository}/blob/${commit}/${aiElementsPages}/`
  if (!pattern.source.startsWith(prefix)) return undefined
  return /^([a-z0-9]+(?:-[a-z0-9]+)*)\.mdx$/.exec(pattern.source.slice(prefix.length))?.[1]
}

function checkPattern(pattern: CatalogItem, catalog: Catalog): string[] {
  let problems: string[] = []
  let { repository, commit } = catalog.upstream.shadcn
  let { name } = pattern
  let page = patternPage(catalog, pattern)

  if (page === undefined) {
    problems.push(`${name}: source must link ${aiElementsPages}/<pattern>.mdx at shadcn commit ${commit}`)
  } else {
    let docs = `${aiElementsDocs}/${page}`
    if (pattern.docs !== docs) problems.push(`${name}: docs must link ${docs}, the page its source renders`)

    // A base entry keeps its name and install path, so a pattern of the same name takes the ai- prefix.
    let taken = catalog.entries.some((entry) => entry.name === page)
    let installId = taken ? `ai-${page}` : page
    if (name !== installId) {
      problems.push(
        taken
          ? `${name}: installs as ${installId}, so the base ${page} item keeps its name and install path`
          : `${name}: installs as ${installId}, the name of its upstream page`,
      )
    }
  }

  if (
    pattern.example !== undefined &&
    !pattern.example.startsWith(`${repository}/blob/${commit}/apps/v4/examples/base/`)
  ) {
    problems.push(`${name}: example must link a file in apps/v4/examples/base at shadcn commit ${commit}`)
  }

  return problems
}

/** Checks the patterns against the pinned AI Elements index: one pattern per page, as many as it lists. */
function checkPatternReconciliation(catalog: Catalog): string[] {
  let patterns = catalog.patterns ?? []
  let problems: string[] = []
  let { repository, commit } = catalog.upstream.shadcn

  let pages = new Map<string, string>()
  for (let pattern of patterns) {
    let page = patternPage(catalog, pattern)
    if (page === undefined) continue

    let first = pages.get(page)
    if (first === undefined) pages.set(page, pattern.name)
    else problems.push(`${pattern.name}: links the same AI Elements page as ${first}`)
  }

  let { aiElements } = catalog
  if (aiElements === undefined) {
    if (patterns.length > 0) {
      problems.push(
        `aiElements: needs the pinned index of the AI Elements pages to count the ${patterns.length} patterns against`,
      )
    }
    return problems
  }

  if (aiElements.index !== `${repository}/blob/${commit}/${aiElementsPages}/meta.json`) {
    problems.push(`aiElements: index must link ${aiElementsPages}/meta.json at shadcn commit ${commit}`)
  }
  if (patterns.length !== aiElements.docsPages) {
    problems.push(`aiElements: ${patterns.length} patterns, but docsPages says ${aiElements.docsPages}`)
  }

  return problems
}

function expectedTargets(item: CatalogItem) {
  return targetExtensions[item.kind].map((extension) => `${targetDirectories[item.kind]}/${item.name}.${extension}`)
}

// registry/lib/name.ts, .tsx or .css
function describeTargets([first, ...rest]: string[]) {
  if (rest.length === 0) return first

  let extensions = rest.map((target) => target.slice(target.lastIndexOf('.')))
  return `${[first, ...extensions.slice(0, -1)].join(', ')} or ${extensions.at(-1)}`
}

function checkItem(item: CatalogItem, catalog: Catalog, byName: Map<string, CatalogItem>): string[] {
  let problems: string[] = []
  let { shadcn } = catalog.upstream

  // Components and recipes port shadcn/ui files. Helpers may also port the
  // behavior of another pinned upstream, such as Base UI or Remix.
  let pinned = item.kind === 'helper' ? Object.values(catalog.upstream) : [shadcn]
  if (item.kind === 'pattern') {
    problems.push(...checkPattern(item, catalog))
  } else if (!pinned.some(({ repository, commit }) => item.source.startsWith(`${repository}/blob/${commit}/`))) {
    problems.push(
      item.kind === 'helper'
        ? `${item.name}: source must link a file at a pinned upstream commit`
        : `${item.name}: source must link a file at shadcn commit ${shadcn.commit}`,
    )
  }

  let upstreams = Object.values(catalog.upstream)
  for (let link of item.adaptedFrom ?? []) {
    if (!upstreams.some(({ repository, commit }) => link.startsWith(`${repository}/blob/${commit}/`))) {
      problems.push(`${item.name}: adaptedFrom must link a file at a pinned upstream commit: ${link}`)
    }
  }

  let companion = catalog.reconciliation.companionRecipes?.includes(item.name) ?? false
  if (companion) {
    if (item.kind !== 'recipe') problems.push(`${item.name}: only a recipe can be a companion recipe`)
    if (!item.docs?.startsWith('https://ui.shadcn.com/docs/')) {
      problems.push(`${item.name}: docs must link the shadcn guide it accompanies`)
    }
  } else if (
    (item.kind === 'component' || item.kind === 'recipe') &&
    !item.docs?.startsWith('https://ui.shadcn.com/docs/components/')
  ) {
    problems.push(`${item.name}: docs must link a page of the Components docs`)
  }

  let batch = catalog.batches.find(({ id }) => id === item.batch)
  if (!batch) {
    problems.push(`${item.name}: batch ${item.batch} does not exist`)
  } else if (item.kind === 'pattern' && batch.ticket === undefined) {
    problems.push(`${item.name}: batch ${item.batch} has no ticket; a pattern lands in a ticketed AI Elements batch`)
  } else if (item.kind !== 'pattern' && batch.ticket !== undefined) {
    problems.push(`${item.name}: batch ${item.batch} is an AI Elements batch, which holds only patterns`)
  }

  let targets = expectedTargets(item)
  if (!targets.includes(item.target)) {
    problems.push(`${item.name}: a ${item.kind} belongs at ${describeTargets(targets)}`)
  }

  for (let name of item.dependsOn) {
    let dependency = byName.get(name)
    if (!dependency) problems.push(`${item.name}: depends on ${name}, which is not in the catalog`)
    else if (dependency.batch > item.batch) {
      problems.push(`${item.name}: depends on ${name}, which lands in a later batch (${dependency.batch})`)
    }
  }

  if (item.exampleTarget !== undefined) {
    let exampleTarget = `${targetDirectories.recipe}/${item.name}-example.tsx`
    if (item.kind !== 'component') {
      problems.push(`${item.name}: only a component names an example; a ${item.kind} is its own example`)
    } else if (item.exampleTarget !== exampleTarget) {
      problems.push(`${item.name}: its example belongs at ${exampleTarget}`)
    }
  }

  if (item.compatibleWith !== undefined) {
    if (!byName.has(item.compatibleWith)) {
      problems.push(`${item.name}: compatible with ${item.compatibleWith}, which is not in the catalog`)
    }
    if (!item.dependsOn.includes(item.compatibleWith)) {
      problems.push(`${item.name}: must depend on ${item.compatibleWith}, the entry it is compatible with`)
    }
  }

  return problems
}

function sameNames(left: string[], right: string[]) {
  return left.length === right.length && [...left].sort().join() === [...right].sort().join()
}

function checkReconciliation(catalog: Catalog): string[] {
  let problems: string[] = []
  let { reconciliation, entries } = catalog
  let components = entries.filter((entry) => entry.kind === 'component')
  let companions = [...new Set(reconciliation.companionRecipes)]
  let recipes = entries
    .filter((entry) => entry.kind === 'recipe' && !companions.includes(entry.name))
    .map((entry) => entry.name)
  let names = new Set(entries.map((entry) => entry.name))

  if (components.length !== reconciliation.sourceFiles) {
    problems.push(
      `reconciliation: ${components.length} component entries, but sourceFiles says ${reconciliation.sourceFiles}`,
    )
  }

  if (!sameNames(recipes, reconciliation.docsOnlyRecipes)) {
    problems.push(
      `reconciliation: recipes are ${recipes.join(', ')}, but docsOnlyRecipes says ${reconciliation.docsOnlyRecipes.join(', ')}`,
    )
  }

  for (let name of companions) {
    if (!entries.some((entry) => entry.name === name)) {
      problems.push(`reconciliation: companion recipe ${name} is not an entry`)
    }
  }

  let docsPages = entries.length - reconciliation.sourceOnly.length - companions.length
  if (docsPages !== reconciliation.docsPages) {
    problems.push(
      `reconciliation: ${docsPages} entries have their own docs page, but docsPages says ${reconciliation.docsPages}`,
    )
  }

  for (let name of reconciliation.sourceOnly) {
    if (!components.some((entry) => entry.name === name)) {
      problems.push(`reconciliation: sourceOnly ${name} is not a component entry`)
    }
  }

  for (let name of reconciliation.registryWithoutSource) {
    if (names.has(name)) problems.push(`reconciliation: ${name} has no source file, so it can't be an entry`)
  }

  return problems
}

/** Checks the catalog's links, batches, dependencies, targets and reconciliation counts. */
export function checkCatalog(catalog: Catalog): string[] {
  let items = catalogItems(catalog)
  // The first item of a name wins, so a pattern that reuses a base name can't move the base entry's batch.
  let byName = new Map<string, CatalogItem>()
  for (let item of items) if (!byName.has(item.name)) byName.set(item.name, item)
  let problems = items.flatMap((item) => checkItem(item, catalog, byName))
  if (catalog.homepage !== homepage)
    problems.push(`catalog: homepage must be ${homepage}, the site's one public origin`)

  let seen = new Set<string>()
  for (let { name } of items) {
    if (seen.has(name)) problems.push(`${name}: listed more than once`)
    seen.add(name)
  }

  for (let { name } of catalog.outOfScope) {
    if (byName.has(name)) problems.push(`${name}: listed as out of scope and as an entry`)
  }

  problems.push(...checkReconciliation(catalog))
  problems.push(...checkPatternReconciliation(catalog))

  for (let batch of catalog.batches) {
    if (!items.some((item) => item.batch === batch.id)) problems.push(`batch ${batch.id} has no entries`)
  }

  return problems
}

const ticket = /^#[1-9][0-9]*$/
const blockFile = /^[a-z0-9]+(-[a-z0-9]+)*\.tsx$/
const shadcnBlocks = 'apps/v4/registry/bases/base/blocks'

function checkBlock(block: CatalogBlock, catalog: Catalog, names: Set<string>): string[] {
  let problems: string[] = []
  let { repository, commit } = catalog.upstream.shadcn
  let category = catalog.blocks?.categories.find(({ name }) => name === block.category)

  if (!category) problems.push(`${block.name}: category ${block.category} is not in blocks.categories`)
  if (!new RegExp(`^${block.category}-[0-9]{2}$`).test(block.name)) {
    problems.push(`${block.name}: a block is named after its category and number, such as ${block.category}-01`)
  }
  if (block.kind !== 'block') problems.push(`${block.name}: a block's kind is block`)
  if (block.source !== `${repository}/tree/${commit}/${shadcnBlocks}/${block.name}`) {
    problems.push(`${block.name}: source must link its folder in shadcn's Base blocks at commit ${commit}`)
  }
  if (block.docs !== `https://ui.shadcn.com/blocks/${block.category}#${block.name}`) {
    problems.push(`${block.name}: docs must link https://ui.shadcn.com/blocks/${block.category}#${block.name}`)
  }
  for (let name of block.dependsOn) {
    if (!names.has(name)) problems.push(`${block.name}: depends on ${name}, which is not in the catalog`)
  }

  let folder = `registry/blocks/${block.name}/`
  if (block.files[0] !== `${folder}page.tsx`) problems.push(`${block.name}: its first file is ${folder}page.tsx`)
  for (let file of block.files) {
    if (!file.startsWith(folder) || !blockFile.test(file.slice(folder.length))) {
      problems.push(`${block.name}: ${file} must be a .tsx file in ${folder}`)
    }
  }
  if (new Set(block.files).size !== block.files.length) problems.push(`${block.name}: a file is listed twice`)

  return problems
}

/**
 * Checks the Blocks collection: each block's category, links, dependencies
 * and files, and that a category lists every block its upstream category has.
 */
export function checkCatalogBlocks(catalog: Catalog): string[] {
  let blocks = catalog.blocks
  if (!blocks) return []

  let names = new Set(catalogItems(catalog).map(({ name }) => name))
  let problems = blocks.items.flatMap((block) => checkBlock(block, catalog, names))

  let seen = new Set<string>()
  for (let { name } of blocks.items) {
    if (seen.has(name) || names.has(name)) problems.push(`${name}: listed more than once`)
    seen.add(name)
  }

  for (let { name, upstreamBlocks, ticket: owner } of blocks.categories) {
    let count = blocks.items.filter(({ category }) => category === name).length
    if (count !== upstreamBlocks) {
      problems.push(`blocks: category ${name} lists ${count} blocks, and its upstream category has ${upstreamBlocks}`)
    }
    if (!ticket.test(owner)) problems.push(`blocks: category ${name} needs the ticket that ports it, such as #175`)
  }

  return problems
}

const chartsIndex =
  /^https:\/\/github\.com\/shadcn-ui\/ui\/blob\/([0-9a-f]{40})\/apps\/v4\/app\/\(app\)\/charts\/charts\.tsx$/
const shadcnCharts = 'apps/v4/registry/new-york-v4/charts'

/**
 * Checks the charts gallery: each chart's category, links and file, that the
 * names are unique, and that a category lists every chart its upstream
 * category has.
 */
export function checkCatalogCharts(catalog: Catalog): string[] {
  let charts = catalog.charts
  if (!charts) return []

  let problems: string[] = []
  let commit = chartsIndex.exec(charts.index)?.[1]
  if (!commit) problems.push('charts: index must link apps/v4/app/(app)/charts/charts.tsx at a full shadcn commit')
  if (!ticket.test(charts.ticket)) problems.push('charts: needs the ticket that ports them, such as #448')

  let names = new Set(catalogItems(catalog).map(({ name }) => name))
  let categories = new Set(charts.categories.map(({ name }) => name))
  let seen = new Set<string>()
  for (let chart of charts.items) {
    if (seen.has(chart.name) || names.has(chart.name)) problems.push(`${chart.name}: listed more than once`)
    seen.add(chart.name)
    if (!categories.has(chart.category))
      problems.push(`${chart.name}: category ${chart.category} is not in charts.categories`)
    if (!chart.name.startsWith(`chart-${chart.category}-`) && chart.name !== `chart-${chart.category}`) {
      problems.push(`${chart.name}: a chart is named after its category, such as chart-${chart.category}-default`)
    }
    if (commit && chart.source !== `https://github.com/shadcn-ui/ui/blob/${commit}/${shadcnCharts}/${chart.name}.tsx`) {
      problems.push(`${chart.name}: source must link its file in shadcn's chart examples at commit ${commit}`)
    }
    if (chart.docs !== `https://ui.shadcn.com/charts/${chart.category}#${chart.name}`) {
      problems.push(`${chart.name}: docs must link https://ui.shadcn.com/charts/${chart.category}#${chart.name}`)
    }
    if (chart.target !== `registry/examples/charts/${chart.name}.tsx`) {
      problems.push(`${chart.name}: its file belongs at registry/examples/charts/${chart.name}.tsx`)
    }
  }

  for (let { name, upstreamCharts } of charts.categories) {
    let count = charts.items.filter(({ category }) => category === name).length
    if (count !== upstreamCharts) {
      problems.push(`charts: category ${name} lists ${count} charts, and its upstream category has ${upstreamCharts}`)
    }
  }

  return problems
}

/** Reports catalog blocks that the registry doesn't ship: a category ships whole. */
export function checkBlockInventory(catalog: Catalog, shipped: string[]): string[] {
  let shipping = new Set(shipped)
  return (catalog.blocks?.items ?? [])
    .filter(({ name }) => !shipping.has(name))
    .map(({ name }) => `${name}: the registry has no ${name} item, and its category ships`)
}

/**
 * Checks the handover inventory against the items the registry ships: every
 * base entry without an item has an owner ticket, and an entry absent at the
 * handover that ships since names the PR that delivered it. A catalog entry
 * alone installs nothing, so this keeps each missing payload owned.
 */
export function checkInventory(catalog: Catalog, shipped: string[]): string[] {
  let problems: string[] = []
  let shipping = new Set(shipped)
  let base = new Set(catalog.entries.map((entry) => entry.name))
  let absent = catalog.handover?.absent ?? []
  let listed = new Set<string>()

  for (let { name, owner, delivered } of absent) {
    if (!base.has(name)) {
      problems.push(`handover: ${name} is not a base entry`)
      continue
    }
    if (listed.has(name)) {
      problems.push(`handover: ${name} listed more than once`)
      continue
    }
    listed.add(name)

    if (!ticket.test(owner)) problems.push(`handover: ${name} needs an owner ticket, such as #21`)
    if (delivered !== undefined && !ticket.test(delivered)) {
      problems.push(`handover: ${name} needs the delivering PR, such as #79`)
    } else if (delivered === undefined && shipping.has(name)) {
      problems.push(`handover: ${name} ships now, so it needs the PR that delivered it`)
    } else if (delivered !== undefined && !shipping.has(name)) {
      problems.push(`handover: ${name} is marked delivered by ${delivered}, but the registry has no ${name} item`)
    }
  }

  let unowned = catalog.entries.filter(({ name }) => !shipping.has(name) && !listed.has(name))
  for (let { name } of unowned) {
    problems.push(`${name}: the registry has no ${name} item, and handover.absent names no owner for it`)
  }

  return problems
}

/** Reports registry source files that no catalog entry names as its target. */
export function checkRegistryFiles(catalog: Catalog, files: string[]): string[] {
  let targets = new Set([
    ...catalogItems(catalog).flatMap((item) =>
      item.exampleTarget ? [item.target, item.exampleTarget] : [item.target],
    ),
    ...(catalog.blocks?.items ?? []).flatMap((block) => block.files),
    ...(catalog.charts?.items ?? []).map((chart) => chart.target),
  ])

  return files
    .filter((file) => !/\.test(\.browser|\.e2e)?\.tsx?$/.test(file) && !targets.has(file))
    .map((file) => `${file}: not a target in registry/catalog.json`)
}

export interface PackageJson {
  name: string
  description?: string
  keywords?: string[]
  homepage?: string
  repository?: { type: string; url: string; directory?: string }
  license?: string
  engines?: { node?: string }
  bin?: Record<string, string>
  files?: string[]
  dependencies?: Record<string, string>
  peerDependencies?: Record<string, string>
  optionalDependencies?: Record<string, string>
}

function quoteKeyword(keyword: string) {
  return keyword.includes(' ') ? `"${keyword}"` : keyword
}

/** Checks the names, SEO phrase, homepage and keywords Jan approved on C-976. */
export function checkPackageMetadata(pkg: PackageJson): string[] {
  let problems: string[] = []

  if (!pkg.description?.includes(seoPhrase)) problems.push(`${pkg.name}: description must contain "${seoPhrase}"`)

  let missing = requiredKeywords.filter((keyword) => !pkg.keywords?.includes(keyword))
  if (missing.length > 0) problems.push(`${pkg.name}: keywords miss ${missing.map(quoteKeyword).join(', ')}`)

  if (pkg.homepage !== homepage) problems.push(`${pkg.name}: homepage must be ${homepage}`)
  if (pkg.repository?.url !== repositoryUrl) problems.push(`${pkg.name}: repository must be ${repositoryUrl}`)
  if (pkg.license !== 'MIT') problems.push(`${pkg.name}: license must be MIT`)

  return problems
}

/**
 * What the remixcn package ships beside package.json, README.md and LICENSE,
 * which npm always adds: the compiled executable, the components.json schema,
 * and the license texts of the projects its presets adapt.
 */
export const cliPackageFiles = ['dist', 'components.schema.json', 'THIRD_PARTY_NOTICES.md']

/** Checks the remixcn executable's package contract: its bin, files, Node range and empty runtime dependencies. */
export function checkCliPackage(pkg: PackageJson, workspace: Pick<PackageJson, 'engines'>): string[] {
  let problems: string[] = []

  if (pkg.name !== 'remixcn') problems.push(`${pkg.name}: name must be remixcn`)
  if (pkg.bin?.remixcn !== './dist/bin.js') problems.push(`${pkg.name}: bin must map remixcn to ./dist/bin.js`)
  if (pkg.files?.join(',') !== cliPackageFiles.join(',')) {
    problems.push(`${pkg.name}: files must be exactly ${quoted(cliPackageFiles)}, so the package ships nothing else`)
  }

  if (pkg.engines?.node !== workspace.engines?.node) {
    problems.push(`${pkg.name}: engines.node must match the workspace (${workspace.engines?.node})`)
  }

  for (let field of ['dependencies', 'peerDependencies', 'optionalDependencies'] as const) {
    let names = Object.keys(pkg[field] ?? {})
    if (names.length > 0) problems.push(`${pkg.name}: ${field} must be empty (${names.join(', ')})`)
  }

  return problems
}

/**
 * Checks one import of the remixcn executable's source. The published package
 * has no dependencies and ships only its compiled source, so the executable
 * imports Node built-ins and its own files.
 */
export function checkCliImport(file: string, specifier: string): string | undefined {
  if (isBuiltin(specifier)) return undefined

  if (specifier.startsWith('./') || specifier.startsWith('../')) {
    return posix.join(posix.dirname(file), specifier).startsWith('packages/cli/src/')
      ? undefined
      : `"${specifier}": the published package holds only packages/cli/src, so import nothing outside it`
  }

  return `"${specifier}": the remixcn executable runs on Node and Web built-ins only, so it imports no package`
}

/** Browser-reachable packages get remix from the consuming app and nothing else. */
export function checkBrowserPackage(pkg: PackageJson): string[] {
  let extra = Object.keys(pkg.dependencies ?? {}).filter((name) => name !== 'remix')
  return extra.length > 0 ? [`${pkg.name}: dependencies may only list remix (${extra.join(', ')})`] : []
}

/** Lists the keys directly under a top-level block of a workflow, such as `on:`. */
function readBlockKeys(workflow: string, block: string): string[] {
  let lines = workflow.split('\n')
  let start = lines.indexOf(`${block}:`)
  if (start === -1) return []

  let keys: string[] = []
  for (let line of lines.slice(start + 1)) {
    if (line !== '' && !line.startsWith(' ')) break
    let key = /^ {2}([\w-]+):/.exec(line)?.[1]
    if (key) keys.push(key)
  }
  return keys
}

function quoted(values: string[]) {
  return values.map((value) => `"${value}"`).join(', ')
}

/** An action reference pinned to a full commit SHA, such as `actions/checkout@<sha>`. */
const pinnedAction = /^[\w.-]+\/[\w./-]+@[0-9a-f]{40}$/

/** Whether a trimmed step line runs `action` pinned to a full commit SHA, with or without a version comment. */
function usesPinned(line: string, action: string): boolean {
  let reference = /^(?:- )?uses:\s*([^\s#]+)(?:\s+#.*)?$/.exec(line)?.[1]
  return reference !== undefined && reference.startsWith(`${action}@`) && pinnedAction.test(reference)
}

/** A step of a workflow, as `workflowSteps` reads it. */
interface WorkflowStep {
  at: number
  lines: string[]
  fields: string[]
  inputs: string[]
}

/**
 * Each step of a workflow's jobs, from its `- ` line to the next one, with
 * where it starts: every line trimmed, and the step's own fields apart, read
 * from its `- ` line and the lines indented to its level, so a key nested
 * deeper, such as a `with:` input, never counts as the step's (#883). Those
 * nested lines are its `inputs`, without comments.
 */
function workflowSteps(workflow: string): WorkflowStep[] {
  return [...workflow.matchAll(/^ {6}- .*\n(?: {8}.*\n| *\n)*/gm)].map((match) => {
    let lines = match[0].split('\n')
    return {
      at: match.index,
      lines: lines.map((line) => line.trim()),
      fields: lines.flatMap((line) => {
        let field = /^ {6}- (.+)$/.exec(line)?.[1] ?? /^ {8}(\S.*)$/.exec(line)?.[1]
        return field === undefined || field.startsWith('#') ? [] : [field.trim()]
      }),
      inputs: lines.flatMap((line) => /^ {9,}([^\s#].*)$/.exec(line)?.[1]!.trim() ?? []),
    }
  })
}

/** The longest one try of a checkout may run before its step stops it (#1652). */
export const checkoutMinutes = 2

/** The one condition a first try of a checkout may have, as in the CI job, which checks out after a failed lane too. */
const checkoutCondition = '!cancelled()'

/** A checkout's two tries (#1652): the first, and the retry, the step right after it. */
interface CheckoutPair {
  first: WorkflowStep
  retry: WorkflowStep | undefined
}

/** Pairs each checkout of a workflow with the checkout step right after it, its retry (#1652). */
export function readCheckouts(workflow: string): CheckoutPair[] {
  let steps = workflowSteps(workflow)
  let checksOut = (step: WorkflowStep | undefined) =>
    step !== undefined && step.fields.some((field) => /^uses:\s*["']?actions\/checkout@/.test(field))
  let pairs: CheckoutPair[] = []
  for (let index = 0; index < steps.length; index++) {
    if (!checksOut(steps[index])) continue
    let retry = checksOut(steps[index + 1]) ? steps[index + 1] : undefined
    pairs.push({ first: steps[index]!, retry })
    if (retry) index++
  }
  return pairs
}

/** A step's own field, such as its `id`, or undefined when it has none. */
function stepField(step: WorkflowStep, key: string): string | undefined {
  return step.fields
    .find((field) => field.startsWith(`${key}:`))
    ?.slice(key.length + 1)
    .trim()
}

/** The condition a checkout's retry runs on: the first try failed or timed out, and nothing canceled the job. */
function retryCondition(first: WorkflowStep): string {
  let failed = `steps.${stepField(first, 'id')}.outcome == 'failure'`
  return `\${{ ${stepField(first, 'if') === undefined ? '' : `${checkoutCondition} && `}${failed} }}`
}

/**
 * Checks each checkout's two tries (#1652): a fetch that stalls would hold a
 * job until its limit, so each try stops after `checkoutMinutes`, and only a
 * first one that failed or timed out gets the one retry, right after it. The
 * retry reads the first try's `outcome`, since `continue-on-error` turns its
 * conclusion into success, and has no `continue-on-error` of its own, so a
 * second failure fails the job. Neither runs once the job is canceled. Both
 * run the same action with the same inputs, without keeping credentials.
 */
function checkCheckouts(workflow: string): string[] {
  return readCheckouts(workflow).flatMap(({ first, retry }) => {
    let name = quoted([stepField(first, 'name') ?? stepField(first, 'id') ?? 'checkout'])
    let problems: string[] = []
    let condition = stepField(first, 'if')
    if (condition !== undefined && condition !== `\${{ ${checkoutCondition} }}`) {
      problems.push(`checkout ${name}: its first try has no condition but "\${{ ${checkoutCondition} }}"`)
    }
    if (stepField(first, 'id') === undefined || stepField(first, 'continue-on-error') !== 'true') {
      problems.push(`checkout ${name}: its first try has an "id" and "continue-on-error: true", so its retry can run`)
    }
    if (!first.inputs.includes('persist-credentials: false')) {
      problems.push(`checkout ${name}: keep no credentials, as "persist-credentials: false"`)
    }
    if (retry === undefined) {
      return [...problems, `checkout ${name}: the next step retries it once, with actions/checkout`]
    }
    if ([first, retry].some((step) => stepField(step, 'timeout-minutes') !== `${checkoutMinutes}`)) {
      problems.push(`checkout ${name}: each try stops after its step's "timeout-minutes: ${checkoutMinutes}"`)
    }
    if (stepField(retry, 'id') === undefined || stepField(retry, 'id') === stepField(first, 'id')) {
      problems.push(`checkout ${name}: its retry has an "id" of its own`)
    }
    if (stepField(retry, 'if') !== retryCondition(first)) {
      problems.push(
        `checkout ${name}: its retry runs only when the first try failed, as "if: ${retryCondition(first)}"`,
      )
    }
    if (stepField(retry, 'continue-on-error') !== undefined) {
      problems.push(`checkout ${name}: its retry has no "continue-on-error", so a second failure fails the job`)
    }
    let runs = (step: WorkflowStep) =>
      [stepField(step, 'uses'), stepField(step, 'with'), ...[...step.inputs].sort()].join('\n')
    if (runs(first) !== runs(retry)) {
      problems.push(`checkout ${name}: both tries run the same pinned action with the same inputs`)
    }
    return problems
  })
}

/**
 * The rules every workflow keeps: free hosted runners, actions pinned to a
 * commit, checkouts with one retry (#1652), caches without fallback keys, and
 * no secrets.
 */
function checkRunnerAndInputs(workflow: string, localActions: readonly string[] = []): string[] {
  let problems: string[] = []

  for (let [, runner] of workflow.matchAll(/^\s*runs-on:\s*(.+?)\s*$/gm)) {
    if (runner !== 'ubuntu-24.04') {
      problems.push(
        `runs-on "${runner}": use ubuntu-24.04, a standard hosted runner that is free for public repositories`,
      )
    }
  }

  for (let [, action] of workflow.matchAll(/^\s*(?:- )?uses:\s*([^\s#]+)/gm)) {
    let local = /^\.\/\.github\/workflows\/[\w.-]+\.yml$/.test(action) || localActions.includes(action)
    if (!local && !pinnedAction.test(action)) problems.push(`"${action}": pin each action to a full commit SHA`)
  }

  problems.push(...checkCheckouts(workflow))

  if (/^\s*restore-keys:/m.test(workflow)) {
    problems.push('restore-keys: caches restore their exact key only, so a cache from another lockfile never stands in')
  }

  let secrets = [...workflow.matchAll(/\$\{\{\s*(secrets\.[\w-]+)/g)].map((match) => match[1])
  if (secrets.length > 0) problems.push(`workflows read no secrets (${quoted(secrets)})`)

  return problems
}

const publishing = [
  /\b(?:npm|bun|yarn|pnpm) publish\b/,
  /^\s*environment:/m,
  /\bgh release\b/,
  /actions\/deploy-pages@/,
  /actions\/upload-pages-artifact@/,
]

/** What the CI workflow mustn't do since #543: plan its jobs, give lanes deadlines, or install browsers and Ubuntu packages itself. */
const retired = [
  { pattern: /\bcheck --plan\b/, why: 'CI plans no jobs' },
  { pattern: /--deadline-minutes\b/, why: 'CI gives no lane a deadline' },
  { pattern: /\bplaywright install\b/, why: 'CI installs no browser, since the Playwright image brings them' },
  {
    pattern: /\bapt(?:-get)?\b|apt-mirrors|apt-archives/,
    why: 'CI installs no Ubuntu package, since the Playwright image brings them',
  },
  { pattern: /ms-playwright/, why: 'CI caches no browser' },
]

/** The longest any job but the CI gate may run before Actions stops it: a safety limit, not a lane deadline. */
export const jobMinutes = 15

/**
 * The longest the CI gate, the job named CI, may run (#1370): it may wait for
 * main's push run of a pull request's base while that run is queued or
 * running, a bounded wait far within the six hours GitHub allows a job.
 */
export const gateMinutes = 90

/**
 * The longest a job's `Run the checks` step may run: three minutes below the
 * job's limit, so a check that hangs still leaves the job time to scan and
 * upload its diagnostics, which a job stopped at its own limit skips.
 */
export const checkMinutes = 12

/**
 * The most a CI job may ask for: reading the repository, and its Actions runs,
 * which the gate reads to prove a pull request's base (#1039).
 */
const jobScopes = ['actions: read', 'contents: read']

/**
 * Checks a GitHub Actions workflow against the CI contract: it runs for pull
 * requests, also when one moves to another base, main, a manual run and the
 * nightly's call, only reads the
 * repository, and a job at most its Actions runs too, pins each action to a
 * commit and its container to the Playwright image of the locked version,
 * runs on free hosted runners without secrets within 15 minutes a job, the
 * CI gate within 90 (#1370),
 * publishes and deploys nothing, and keeps its diagnostics briefly. It plans no jobs, gives no lane a deadline, and
 * installs no browser or Ubuntu package (#543).
 */
export function checkWorkflow(workflow: string, { image }: { image: string }): string[] {
  let problems: string[] = []

  for (let trigger of readBlockKeys(workflow, 'on')) {
    if (!['pull_request', 'push', 'workflow_dispatch', 'workflow_call'].includes(trigger)) {
      problems.push(`trigger "${trigger}": CI runs only for pull requests, pushes, a manual run and the nightly's call`)
    }
  }
  if (!/^ {2}pull_request:\n {4}types: \[opened, synchronize, reopened, edited\]$/m.test(workflow)) {
    problems.push(
      'pull_request must run for "opened", "synchronize", "reopened" and "edited", so a pull request moved to main runs again (#1039)',
    )
  }
  if (!/^ {2}push:\n {4}branches: \[main\]$/m.test(workflow))
    problems.push('push must run for main only, as "branches: [main]"')

  let writes = [...workflow.matchAll(/^\s*([\w-]+: write(?:-all)?)\s*$/gm)].map((match) => match[1])
  if (!/^permissions:\n {2}contents: read\n(?! )/m.test(workflow) || writes.length > 0) {
    let found = writes.length > 0 ? ` (${quoted(writes)})` : ''
    problems.push(`permissions must be "contents: read" only, and no job asks for write access${found}`)
  }

  for (let [, inline, body] of workflow.matchAll(/^ {4}permissions:(.*)\n((?: {6}.+\n)*)/gm)) {
    let scopes = body!.split('\n').flatMap((line) => line.trim() || [])
    let other = inline!.trim() ? [inline!.trim()] : scopes.filter((scope) => !jobScopes.includes(scope))
    if (other.length > 0 || scopes.length === 0) {
      problems.push(`a job may ask only for ${quoted(jobScopes)} (${quoted(other)})`)
    }
  }

  problems.push(...checkRunnerAndInputs(workflow))

  let images = [...workflow.matchAll(/^\s*image:\s*(\S+)\s*$/gm)].map((match) => match[1]!)
  if (images.length === 0) problems.push(`the test jobs run in the ${image} container`)
  for (let other of images.filter((found) => found !== image)) {
    problems.push(`image "${other}": run in ${image}, the image of the locked Playwright version`)
  }

  let gate = /^ {2}[\w-]+:\n {4}name: CI\n(?:(?: {4}.*)?\n)*/m.exec(workflow)?.[0] ?? ''
  let limitsOf = (text: string) => [...text.matchAll(/^\s*timeout-minutes:\s*(.+?)\s*$/gm)].map((match) => match[1]!)
  for (let limit of limitsOf(workflow.replace(gate, '')).filter((limit) => !(Number(limit) <= jobMinutes))) {
    problems.push(`timeout-minutes ${limit}: a job ends within ${jobMinutes} minutes, a fixed number`)
  }
  for (let limit of limitsOf(gate).filter((limit) => !(Number(limit) <= gateMinutes))) {
    problems.push(`timeout-minutes ${limit}: the CI job ends within ${gateMinutes} minutes, a fixed number`)
  }

  let checkSteps = [...workflow.matchAll(/^( *)- name: Run the checks\n((?:\1  .*\n)*)/gm)]
  if (checkSteps.length === 0) problems.push('each job runs its checks in a step named "Run the checks"')
  for (let [, , body] of checkSteps) {
    if (!new RegExp(`^ *timeout-minutes: ${checkMinutes}$`, 'm').test(body!)) {
      problems.push(
        `each "Run the checks" step stops after ${checkMinutes} minutes, so a hung check leaves time to upload its diagnostics`,
      )
    }
  }

  for (let { pattern, why } of retired) {
    let found = pattern.exec(workflow)?.[0]
    if (found) problems.push(`"${found}": ${why} (#543)`)
  }

  let published = publishing.flatMap((pattern) => pattern.exec(workflow)?.[0].trim() ?? [])
  if (published.length > 0) problems.push(`workflows publish and deploy nothing (${quoted(published)})`)

  let uploads = workflow.match(/uses:\s*actions\/upload-artifact@/g)?.length ?? 0
  let retention = [...workflow.matchAll(/^\s*retention-days:\s*(\d+)/gm)].map((match) => Number(match[1]))
  if (retention.length < uploads) {
    let counts = `${uploads} upload${uploads === 1 ? '' : 's'}, ${retention.length} limit${retention.length === 1 ? '' : 's'}`
    problems.push(`each upload-artifact step sets retention-days (${counts})`)
  }
  for (let days of retention.filter((days) => days > 14)) {
    problems.push(`retention-days ${days}: keep diagnostics for 14 days at most`)
  }

  return problems
}

/**
 * Checks the nightly workflow: it runs only on its schedule or by hand, only
 * reads the repository and its Actions runs, which CI's gate may ask for
 * (#1039), and calls the CI workflow on the newest Node, in a concurrency
 * group of its own, so it never holds or cancels a run of a pull request or
 * main (#543).
 */
export function checkNightlyWorkflow(workflow: string, { node }: { node: string }): string[] {
  let problems: string[] = []

  let triggers = readBlockKeys(workflow, 'on')
  for (let trigger of triggers) {
    if (trigger !== 'schedule' && trigger !== 'workflow_dispatch') {
      problems.push(`trigger "${trigger}": the nightly runs only on its schedule or by hand`)
    }
  }
  if (!triggers.includes('schedule')) problems.push('the nightly runs on a schedule')
  if (!/^permissions:\n {2}actions: read\n {2}contents: read\n(?! )/m.test(workflow) || /: write/.test(workflow)) {
    problems.push(`permissions must be ${quoted(jobScopes)} only`)
  }
  if (!/^concurrency:\n {2}group: nightly\n {2}cancel-in-progress: false$/m.test(workflow)) {
    problems.push('concurrency must be the "nightly" group, apart from the runs of pull requests and main')
  }
  if (!/^ {4}uses: \.\/\.github\/workflows\/ci\.yml\n {4}with:\n {6}node: (\S+)$/m.test(workflow)) {
    problems.push('the nightly calls ./.github/workflows/ci.yml with the Node version it runs on')
  } else if (/^ {6}node: (\S+)$/m.exec(workflow)![1] !== node) {
    problems.push(`the nightly runs on Node ${node}`)
  }
  problems.push(...checkRunnerAndInputs(workflow))
  return problems
}

/** The checks each CI job runs, the same for every event (#1039): the static job's and each test job's `bun run check` arguments. */
export interface CiChecks {
  static: string
  tests: string[]
}

/**
 * Reads the static job's `CHECK` and the test matrix's entries, as plain values.
 * A value that an expression picks, such as one per event, throws, so pull
 * requests can't drift from main again unnoticed.
 */
export function readCiChecks(workflow: string): CiChecks {
  let staticCheck = /^ {6}CHECK: ([^$'"\n]+)$/m.exec(workflow)
  let matrix = /^ {8}check:\n((?: {10}- [^$'"\n]+\n)+)/m.exec(workflow)
  if (!staticCheck || !matrix) {
    throw new Error("CI's static lanes or test matrix are no longer plain lists, the same for every event")
  }
  return {
    static: staticCheck[1]!.trim(),
    tests: matrix[1]!
      .split('\n')
      .filter(Boolean)
      .map((line) => line.slice('          - '.length)),
  }
}

const pagesPermissions = ['contents: read', 'pages: write', 'id-token: write']

/** Where the Pages workflow checks out its own revision's artifact wait (#836), apart from the commit it deploys. */
export const pagesWaitCheckout = '.pages-workflow'

/** The artifact wait's action, as the Pages workflow runs it from that checkout. */
export const pagesWaitAction = `./${pagesWaitCheckout}/.github/actions/pages-artifact-wait`

/**
 * Checks the Pages workflow's wait for its upload (#836): after the upload
 * check, it checks out the workflow's own revision into `pagesWaitCheckout`
 * with `actions/checkout` pinned to a full commit SHA, without credentials,
 * installs the wait's client from its lockfile without lifecycle scripts, and
 * runs the wait within a step timeout of at most two minutes, for the deploy
 * action's artifact name and the upload step's ID, before the deploy action.
 * No step runs on a condition or goes on after an error, apart from the two
 * tries of a checkout, which `checkCheckouts` reads (#1652), so a failed wait
 * stops the deployment.
 */
function checkPagesWait(workflow: string, uploadCheck: number, deploy: number): string[] {
  let problems: string[] = []
  let steps = workflowSteps(workflow)
  let find = (lines: string[], holds: (step: { fields: string[] }) => boolean = () => true) =>
    steps.find((step) => holds(step) && lines.every((line) => step.lines.includes(line)))?.at ?? -1

  let checkout = find(
    [
      'ref: ${{ github.sha }}',
      `path: ${pagesWaitCheckout}`,
      `sparse-checkout: ${pagesWaitAction.slice(`./${pagesWaitCheckout}/`.length)}`,
      'persist-credentials: false',
    ],
    (step) => step.fields.some((field) => usesPinned(field, 'actions/checkout')),
  )
  let install = find([
    `working-directory: ${pagesWaitAction.slice(2)}`,
    'run: npm ci --ignore-scripts --no-audit --no-fund',
  ])
  let waitStep = steps.find((step) => step.lines.includes(`uses: ${pagesWaitAction}`))
  let wait = waitStep?.at ?? -1
  let limit = waitStep?.lines.find((line) => line.startsWith('timeout-minutes: '))?.slice('timeout-minutes: '.length)
  let passed =
    waitStep !== undefined &&
    waitStep.lines.includes('name: github-pages') &&
    waitStep.lines.includes('artifact-id: ${{ steps.upload.outputs.artifact_id }}') &&
    /^ {6}- id: upload\n {8}uses: actions\/upload-pages-artifact@/m.test(workflow)
  let deployName = /^ {10}artifact_name: (.+)$/m.exec(workflow.slice(Math.max(deploy, 0)))?.[1]

  if (checkout === -1) {
    problems.push(
      `check out the artifact wait with actions/checkout pinned to a full commit SHA, from the workflow's own revision, as "ref: \${{ github.sha }}", into ${pagesWaitCheckout}, with "persist-credentials: false"`,
    )
  }
  if (install === -1) {
    problems.push(`install the artifact wait's client from its lockfile without scripts, as "npm ci --ignore-scripts"`)
  }
  if (!passed || (deployName !== undefined && deployName !== 'github-pages')) {
    problems.push(
      `wait with ${pagesWaitAction} for "name: github-pages", the deploy action's artifact, and the "artifact-id" of the upload step, "id: upload"`,
    )
  }
  if (waitStep !== undefined && !(limit !== undefined && Number(limit) > 0 && Number(limit) <= 2)) {
    problems.push(
      `the wait ends within its step's "timeout-minutes: 2" (${quoted(limit === undefined ? [] : [limit])})`,
    )
  }
  let order = [uploadCheck, checkout, install, wait, deploy]
  if (order.every((at) => at !== -1) && order.some((at, index) => index > 0 && at < order[index - 1]!)) {
    problems.push('check the upload, check out and install the wait, wait for the upload, and deploy it, in that order')
  }

  let retried = new Map<number, string>()
  for (let { first, retry } of readCheckouts(workflow)) {
    if (!retry) continue
    retried.set(first.at, 'continue-on-error: true')
    retried.set(retry.at, `if: ${retryCondition(first)}`)
  }
  let conditional = steps.flatMap((step) =>
    step.lines
      .map((line) => line.replace(/^- /, ''))
      .filter((line) => /^(?:if|continue-on-error):/.test(line) && line !== retried.get(step.at)),
  )
  if (conditional.length > 0) {
    problems.push(
      `a failed step stops the job before the deployment, so no step has a condition (${quoted(conditional)})`,
    )
  }
  return problems
}

/** The module a commit's site build checks its registry with (#943), whose presence the Pages workflow reads. */
const registryChecks = 'scripts/registry-checks.ts'

/** The Pages workflow's lines that put a Bun on the path: the folder mise names for the commit's own Bun, read inline or kept as `installed`. */
const bunPathLines = ['echo "$(mise where "$bun")/bin" >> "$GITHUB_PATH"', 'echo "$installed/bin" >> "$GITHUB_PATH"']

/**
 * Checks the Pages workflow's setup (#943), step by step: after the commit
 * check, an exact Node from a pinned actions/setup-node, a pinned
 * jdx/mise-action, one step that reads package.json's packageManager,
 * installs that Bun with mise and puts the folder mise names for it on the
 * path, then "bun install --frozen-lockfile", all before the site build. No
 * other line adds a folder to the path, so the build runs only that Bun.
 */
function checkPagesSetup(workflow: string, onMain: number, site: number): string[] {
  let steps = workflowSteps(workflow)
  let at = (holds: (step: { lines: string[]; fields: string[] }) => boolean) => steps.find(holds)?.at ?? -1
  let node = at(
    (step) =>
      step.fields.some((field) => usesPinned(field, 'actions/setup-node')) &&
      step.lines.some((line) => /^node-version: \d+\.\d+\.\d+$/.test(line)),
  )
  let mise = at((step) => step.fields.some((field) => usesPinned(field, 'jdx/mise-action')))
  let bun = at((step) => {
    let read = step.lines.indexOf('bun="$(node -p \'require("./package.json").packageManager\')"')
    let install = step.lines.indexOf('mise install "$bun"')
    let path = step.lines.findIndex((line) => bunPathLines.includes(line))
    let kept =
      step.lines[path] !== bunPathLines[1] ||
      step.lines.some((line, index) => index < path && /\binstalled="\$\(mise where "\$bun"\)"/.test(line))
    return read !== -1 && read < install && install < path && kept
  })
  let install = at((step) => step.fields.includes('run: bun install --frozen-lockfile'))
  let order = [Math.max(onMain, 0), node, mise, bun, install, site]

  let problems: string[] = []
  if (order.some((index) => index === -1) || order.some((index, place) => place > 0 && index < order[place - 1]!)) {
    problems.push(
      'after the commit check and before the site build, set up an exact Node with a pinned actions/setup-node, set up mise with a pinned jdx/mise-action, install the Bun that package.json\'s packageManager names with "mise install", put the folder mise names for it on the path, and install with "bun install --frozen-lockfile", in that order',
    )
  }
  let paths = workflow
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.includes('GITHUB_PATH') && !bunPathLines.includes(line))
  if (paths.length > 0) {
    problems.push(`only the folder mise names for the commit's Bun goes on the path (${quoted(paths)})`)
  }
  return problems
}

/**
 * Where the Pages workflow's "Check the registry" step starts, or -1: a commit
 * whose site build checks its registry, which has `registryChecks`, deploys
 * it as built, and an earlier one, deployed for a rollback, builds it again
 * with build:registry, which ran those checks then (#943).
 */
function checkPagesRegistry(workflow: string): number {
  let step = workflowSteps(workflow).find((candidate) => candidate.fields.includes('name: Check the registry'))
  if (step === undefined) return -1
  let script = step.lines.slice(step.lines.indexOf('run: |') + 1).filter(Boolean)
  let gated =
    script[0] === `if [ -f ${registryChecks} ]; then` &&
    script.length === 5 &&
    script[1]!.startsWith('echo ') &&
    script[2] === 'else' &&
    script[3] === 'bun run build:registry -- --out dist/site/r' &&
    script[4] === 'fi'
  return gated ? step.at : -1
}

/**
 * Checks the Pages workflow (R-1202, #39): it deploys the site and the
 * registry only when started by hand, for the reviewed commit its required
 * `commit` input names, which it checks out and checks is on main, from the
 * workflow on main only. A push or a merge deploys nothing. The input reaches
 * a script only through the environment. It runs in one job of the
 * github-pages environment that may write only Pages and its OIDC token, never
 * cancels a running deployment, ends within 10 minutes, and keeps the rules
 * every workflow keeps. It sets up the commit's Node and Bun and installs
 * from the lockfile, builds the site with its checked registry, which an
 * earlier commit builds again, records the checksums, uploads that one folder
 * with its hidden .nojekyll, and checks the upload holds exactly the site's
 * files before it deploys. Then it waits until the artifact service lists that
 * upload, with its own action from the workflow's revision, installed from its
 * lockfile without scripts, within a step timeout, so the deploy action's one
 * lookup finds it (#836). Its checks are its own steps, never a script of the
 * checked-out commit, so a rollback to an earlier commit still deploys. No
 * failed step lets the deployment go on.
 */
export function checkPagesWorkflow(workflow: string): string[] {
  let problems: string[] = []

  let triggers = readBlockKeys(workflow, 'on')
  for (let trigger of triggers) {
    if (trigger !== 'workflow_dispatch') {
      problems.push(`trigger "${trigger}": Pages deploys only when Jan starts it by hand, never on a push or merge`)
    }
  }
  if (!triggers.includes('workflow_dispatch')) problems.push('Pages must be startable by hand, with workflow_dispatch')
  if (!/^ {4}inputs:\n {6}commit:\n(?: {8}.+\n)*? {8}required: true$/m.test(workflow)) {
    problems.push('workflow_dispatch takes the reviewed commit as its required "commit" input')
  }
  if (!/^ {4}if: github\.ref == 'refs\/heads\/main'$/m.test(workflow)) {
    problems.push('the job runs only from the workflow on main, as "if: github.ref == \'refs/heads/main\'"')
  }
  let reviewed = ['ref: ${{ inputs.commit }}', 'fetch-depth: 0']
  if (!readCheckouts(workflow).some(({ first }) => reviewed.every((input) => first.inputs.includes(input)))) {
    problems.push(
      'checkout takes the named commit, with main\'s history, as "ref: ${{ inputs.commit }}" and "fetch-depth: 0"',
    )
  }
  let onMain = workflow.indexOf('git merge-base --is-ancestor "$COMMIT" origin/main')
  if (onMain === -1) problems.push('the job checks that the commit is on main, with git merge-base --is-ancestor')
  let scripted = workflow
    .split('\n')
    .filter((line) => line.includes('${{ inputs.') && !/^ +(?:ref|COMMIT): \$\{\{ inputs\.commit \}\}$/.test(line))
    .map((line) => line.trim())
  if (scripted.length > 0) {
    problems.push(`the input reaches a script only through the environment, as COMMIT (${quoted(scripted)})`)
  }

  if (!/^permissions:\n {2}contents: read\n(?! )/m.test(workflow)) {
    problems.push('the workflow\'s permissions must be "contents: read" only')
  }
  let jobs = readBlockKeys(workflow, 'jobs')
  if (jobs.length !== 1) problems.push(`Pages builds and deploys in one job (${quoted(jobs)})`)
  let jobPermissions = /^ {4}permissions:\n((?: {6}.+\n)*)/m
    .exec(workflow)?.[1]
    ?.split('\n')
    .filter(Boolean)
    .map((line) => line.trim())
  let granted = [...workflow.matchAll(/^\s*([\w-]+: (?:read|write)(?:-all)?)\s*$/gm)].map((match) => match[1]!)
  let expected = ['contents: read', ...pagesPermissions]
  if (
    jobPermissions === undefined ||
    jobPermissions.join(',') !== pagesPermissions.join(',') ||
    granted.join(',') !== expected.join(',')
  ) {
    problems.push(`the job's permissions must be ${quoted(pagesPermissions)}, and nothing else asks for access`)
  }

  if (!/^ {4}environment:\n {6}name: github-pages$/m.test(workflow)) {
    problems.push('the job deploys in the github-pages environment')
  }
  if (!/^concurrency:\n {2}group: pages\n {2}cancel-in-progress: false$/m.test(workflow)) {
    problems.push('concurrency must be the "pages" group, without canceling a deployment in progress')
  }
  let limits = [...workflow.matchAll(/^\s*timeout-minutes:\s*(.+?)\s*$/gm)].map((match) => match[1]!)
  if (!/^ {4}timeout-minutes: 10$/m.test(workflow) || limits.some((limit) => !(Number(limit) <= 10))) {
    problems.push(`the job ends within 10 minutes, as "timeout-minutes: 10" (${quoted(limits)})`)
  }

  problems.push(...checkRunnerAndInputs(workflow, [pagesWaitAction]))

  let published = [/\b(?:npm|bun|yarn|pnpm) publish\b/, /\bgh release\b/].flatMap(
    (pattern) => pattern.exec(workflow)?.[0].trim() ?? [],
  )
  if (published.length > 0) problems.push(`Pages publishes nothing but the site (${quoted(published)})`)

  let site = workflow.indexOf('run: bun run build:site -- --out dist/site\n')
  let setup = checkPagesSetup(workflow, onMain, site)
  problems.push(...setup)
  let registry = checkPagesRegistry(workflow)
  if (registry === -1) {
    problems.push(
      `after the site build, a step named "Check the registry" deploys the registry the site build checked when the commit has ${registryChecks}, and builds it again with "bun run build:registry -- --out dist/site/r" otherwise`,
    )
  }
  let checksums = workflow.indexOf('      - name: Record the commit and checksums\n')
  let upload =
    /^\s*- (?:id: upload\n {8})?uses: actions\/upload-pages-artifact@\S+.*\n {8}with:\n {10}path: dist\/site$/m.exec(
      workflow,
    )?.index ?? -1
  let uploadCheck = workflow.indexOf("      - name: Check that the upload holds exactly the site's files\n")
  let deploy = /^\s*uses: actions\/deploy-pages@/m.exec(workflow)?.index ?? -1
  if (
    site === -1 ||
    site < onMain ||
    (registry !== -1 && registry < site) ||
    checksums < registry ||
    upload < checksums ||
    uploadCheck < upload ||
    deploy < uploadCheck
  ) {
    problems.push(
      'check the commit is on main, build the site into dist/site with its registry, check the registry, record the checksums, upload dist/site, check the upload, and deploy it, in that order',
    )
  }
  problems.push(...checkPagesWait(workflow, uploadCheck, deploy))
  if (!/^ {10}path: dist\/site\n {10}include-hidden-files: true$/m.test(workflow)) {
    problems.push('the upload keeps the site\'s .nojekyll, as "include-hidden-files: true"')
  }
  let scripts = [...workflow.matchAll(/^.*\b(?:node|bun) (?:run )?scripts\/\S+.*$/gm)].map((match) => match[0].trim())
  if (scripts.length > 0) {
    problems.push(
      `the checks run as the workflow's own steps, since an earlier commit for a rollback may lack a script (${quoted(scripts)})`,
    )
  }

  return problems
}
