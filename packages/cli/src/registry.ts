// RemixCN's registry engine: the contracts registry.json keeps, the order an
// item's dependencies install in, and the build of shadcn-format payloads.
// The remixcn executable and the workspace scripts share it.
import { iconLibraryOptions } from './preset.ts'
import { checkImport, findTailwindDirectives, tailwindDirectiveProblem } from './source.ts'

export const registrySchemaUrl = 'https://ui.shadcn.com/schema/registry.json'
export const registryItemSchemaUrl = 'https://ui.shadcn.com/schema/registry-item.json'

/** The item every item with registry source installs, directly or through a dependency. */
export const licensesItem = 'licenses'

export interface RegistryFile {
  path: string
  type: string
  target?: string
}

/** An entry of the root registry.json, in shadcn's registry-item format. */
export interface RegistryItem {
  name: string
  type: string
  title?: string
  description?: string
  registryDependencies?: string[]
  dependencies?: string[]
  devDependencies?: string[]
  files?: RegistryFile[]
  docs?: string
  categories?: string[]
  [field: string]: unknown
}

export interface Registry {
  $schema?: string
  name: string
  homepage: string
  include?: string[]
  items: RegistryItem[]
}

/** The parts of registry/catalog.json the registry contracts read. */
export interface CatalogItem {
  name: string
  title: string
  kind: 'component' | 'recipe' | 'helper' | 'pattern'
  source: string
  target: string
}

/** A block of registry/catalog.json: a page layout of several files in registry/blocks/<name>/. */
export interface CatalogBlock {
  name: string
  title: string
  category: string
  source: string
  /** Its files in registry/blocks/<name>/, the page that renders the block first. */
  files: string[]
}

export interface Catalog {
  namespace: string
  homepage: string
  entries: CatalogItem[]
  helpers: CatalogItem[]
  /** AI Elements patterns, which ship as recipes. */
  patterns?: CatalogItem[]
  /** Blocks: whole layouts, such as a page with its sidebar, grouped by category. */
  blocks?: { items: CatalogBlock[] }
}

function catalogItems(catalog: Catalog): CatalogItem[] {
  return [...catalog.entries, ...catalog.helpers, ...(catalog.patterns ?? [])]
}

export interface RegistrySource {
  registry: Registry
  catalog: Catalog
  /** The content of each listed file that exists, by path. */
  files: Map<string, string>
  /** The imports of each listed TypeScript and CSS file, by path. */
  imports: Map<string, string[]>
}

export const shippedTypes = [
  'registry:ui',
  'registry:component',
  'registry:lib',
  'registry:style',
  'registry:file',
  'registry:block',
]
const itemFields = new Set([
  '$schema',
  'name',
  'type',
  'title',
  'description',
  'registryDependencies',
  'dependencies',
  'devDependencies',
  'files',
  'docs',
  'categories',
])
export const itemName = /^[a-z0-9]+(-[a-z0-9]+)*$/
const licenseFiles = new Set(['LICENSE', 'THIRD_PARTY_NOTICES.md'])
const fileName = '[a-z0-9]+(-[a-z0-9]+)*'
const registrySource = new RegExp(`^registry/(ui|lib|examples)/${fileName}\\.(tsx?|css)$`)
// A block keeps its files in a directory of its own, so blocks never share a file.
const blockSource = new RegExp(`^registry/blocks/(${fileName})/${fileName}\\.tsx$`)
// A preset's icon library ships its icons as icons-<library>, which installs
// where icons.tsx goes, with the library's license texts (C-3684).
const iconLibraries = iconLibraryOptions.map(({ value }) => value).join('|')
const iconVariantSource = new RegExp(`^registry/lib/icons-(${iconLibraries})\\.tsx$`)
const iconNotice = new RegExp(`^registry/presets/icons/(${iconLibraries})/[A-Za-z][A-Za-z.-]*$`)

/** The item that draws RemixCN's own icons, which an icon library's item replaces. */
export const iconsItem = 'icons'

/** The item of a preset icon library's icons, such as icons-tabler. */
export function iconVariantItem(library: string): string {
  return `${iconsItem}-${library}`
}

/** Whether `name` is the item of a preset icon library's icons. */
export function isIconVariant(name: string): boolean {
  return iconLibraryOptions.some(({ value }) => iconVariantItem(value) === name)
}
const aliasDirectories = { ui: '@ui', lib: '@lib', examples: '@components' } as const
// #remixcn/components/ names a recipe in registry/examples, which installs in
// the app's components directory, and #remixcn/components/blocks/ a block's
// file in registry/blocks, which installs in its blocks directory.
const aliasImport = /^#remixcn\/(ui|lib|components)\/(.+)$/
const aliasFolders = { ui: 'ui', lib: 'lib', components: 'examples' } as const

/** The registry file an alias import names, such as registry/blocks/sidebar-01/page.tsx for #remixcn/components/blocks/sidebar-01/page.tsx. */
function aliasSource(alias: keyof typeof aliasFolders, rest: string) {
  if (alias === 'components' && rest.startsWith('blocks/')) return `registry/${rest}`
  return `registry/${aliasFolders[alias]}/${rest}`
}

/**
 * A relative path that names a file inside its directory: no parent or empty
 * segments, no backslashes, home, drive or percent-encoded parts.
 */
export function isPlainPath(path: string): boolean {
  // Rejecting control characters is the point of this pattern.
  // oxlint-disable-next-line no-control-regex
  return !/[\\%~:\0-\x1f]/.test(path) && path.split('/').every((segment) => !['', '.', '..'].includes(segment))
}

/**
 * Checks a listed source path before anything reads it. Items ship
 * registry/ui, registry/lib, registry/examples and registry/blocks source and
 * the license texts, and nothing else: no tests, server files, app code or
 * secrets.
 */
export function checkSourcePath(path: string): string | undefined {
  if (!isPlainPath(path)) return `"${path}" must be a plain relative path inside the workspace`

  if (!licenseFiles.has(path) && !registrySource.test(path) && !blockSource.test(path) && !iconNotice.test(path)) {
    return `"${path}" is not registry source: items ship registry/ui, registry/lib, registry/examples and registry/blocks/<block> files without tests, and the license texts`
  }
}

/**
 * Where a file installs, as a shadcn target placeholder for the user's ui, lib
 * or components alias. A block's files install in a directory named after it
 * under the components directory, such as @components/blocks/sidebar-01/.
 */
function expectedTarget(path: string) {
  if (licenseFiles.has(path)) return `@lib/remixcn/${path}`
  if (iconNotice.test(path)) return `@lib/remixcn/${path.slice('registry/'.length)}`
  if (iconVariantSource.test(path)) return `@lib/${iconsItem}.tsx`
  if (blockSource.test(path)) return `@components/${path.slice('registry/'.length)}`
  let [, directory, name] = path.split('/') as [string, keyof typeof aliasDirectories, string]
  return `${aliasDirectories[directory]}/${name}`
}

/**
 * Registry and plain CSS files keep their exact content in shadcn's CLI,
 * which rewrites the source of every other type.
 */
function expectedFileType(path: string) {
  if (licenseFiles.has(path) || iconNotice.test(path) || path.endsWith('.css')) return 'registry:file'
  if (path.startsWith('registry/ui/')) return 'registry:ui'
  if (path.startsWith('registry/examples/') || path.startsWith('registry/blocks/')) return 'registry:component'
  return 'registry:lib'
}

function expectedItemType(entry: CatalogItem) {
  if (entry.kind === 'component') return { type: 'registry:ui', kind: 'catalog component' }
  if (entry.kind === 'recipe') return { type: 'registry:component', kind: 'catalog recipe' }
  if (entry.kind === 'pattern') return { type: 'registry:component', kind: 'catalog pattern' }
  return entry.target.endsWith('.css')
    ? { type: 'registry:style', kind: 'catalog helper written in CSS' }
    : { type: 'registry:lib', kind: 'catalog helper written in TypeScript' }
}

export function isSafeTarget(target: string | undefined): boolean {
  let match = /^@(ui|lib|components)\/(.+)$/.exec(target ?? '')
  return match !== null && isPlainPath(match[2])
}

export function dependencyName(dependency: string): string | undefined {
  return dependency.startsWith('@remixcn/') ? dependency.slice('@remixcn/'.length) : undefined
}

function dependencyNames(item: RegistryItem) {
  return (item.registryDependencies ?? []).flatMap((dependency) => dependencyName(dependency) ?? [])
}

/**
 * Lists the items `name` installs, each after the items it depends on. Each
 * level goes in name order, so the list doesn't depend on how registry.json
 * orders items or dependencies. A cycle stops where it closes.
 */
export function dependencyClosure(items: RegistryItem[], name: string): string[] {
  let byName = new Map(items.map((item) => [item.name, item]))
  let closure: string[] = []
  let seen = new Set<string>()

  function visit(current: string) {
    let item = byName.get(current)
    if (!item || seen.has(current)) return
    seen.add(current)
    for (let dependency of [...new Set(dependencyNames(item))].sort()) visit(dependency)
    closure.push(current)
  }

  visit(name)
  return closure
}

function findCycles(items: RegistryItem[]): string[][] {
  let byName = new Map(items.map((item) => [item.name, item]))
  let cycles = new Map<string, string[]>()
  let done = new Set<string>()

  function visit(name: string, path: string[]) {
    let start = path.indexOf(name)
    if (start !== -1) {
      let cycle = path.slice(start)
      let first = cycle.indexOf([...cycle].sort()[0])
      let rotated = [...cycle.slice(first), ...cycle.slice(0, first)]
      cycles.set(rotated.join(), [...rotated, rotated[0]])
      return
    }
    let item = byName.get(name)
    if (!item || done.has(name)) return
    for (let dependency of [...new Set(dependencyNames(item))].sort()) visit(dependency, [...path, name])
    done.add(name)
  }

  for (let name of [...byName.keys()].sort()) visit(name, [])
  return [...cycles.values()]
}

function checkFile(item: RegistryItem, file: RegistryFile, source: RegistrySource): string[] {
  let pathProblem = checkSourcePath(file.path)
  if (pathProblem) return [`${item.name}: ${pathProblem}`]

  let problems: string[] = []
  let content = source.files.get(file.path)
  if (content === undefined) problems.push(`${item.name}: ${file.path} does not exist`)

  let type = expectedFileType(file.path)
  if (file.type !== type) problems.push(`${item.name}: ${file.path} has type ${type}`)

  if (!isSafeTarget(file.target)) {
    problems.push(`${item.name}: target "${file.target}" must stay inside the @ui/, @lib/ or @components/ directory`)
  } else if (file.target !== expectedTarget(file.path)) {
    problems.push(`${item.name}: ${file.path} installs to ${expectedTarget(file.path)}`)
  }

  if (content !== undefined && file.path.endsWith('.css')) {
    for (let directive of findTailwindDirectives(content)) {
      problems.push(`${item.name}: ${file.path}: ${tailwindDirectiveProblem(directive)}`)
    }
  }

  return problems
}

function checkImports(
  item: RegistryItem,
  file: RegistryFile,
  owners: Map<string, string>,
  imports: string[],
): string[] {
  let dependencies = new Set(dependencyNames(item))

  return imports.flatMap((specifier) => {
    let problem = checkImport(specifier, { allowRelative: false })
    if (problem) return [`${item.name}: ${file.path}: ${problem}`]

    let alias = aliasImport.exec(specifier)
    if (!alias) return []

    let owner = owners.get(aliasSource(alias[1] as keyof typeof aliasFolders, alias[2]!))
    if (owner === undefined) return [`${item.name}: ${file.path} imports ${specifier}, which no item ships`]
    if (owner !== item.name && !dependencies.has(owner)) {
      return [
        `${item.name}: ${file.path} imports ${specifier} from ${owner}, so it must list @remixcn/${owner} in registryDependencies`,
      ]
    }
    return []
  })
}

function checkCatalogEntry(item: RegistryItem, entry: CatalogItem | undefined): string[] {
  if (!entry) return [`${item.name}: not in registry/catalog.json`]

  let problems: string[] = []
  let expected = expectedItemType(entry)
  if (item.type !== expected.type) problems.push(`${item.name}: a ${expected.kind} has type ${expected.type}`)
  if (item.title && item.title !== entry.title) {
    problems.push(`${item.name}: title "${item.title}" differs from "${entry.title}" in registry/catalog.json`)
  }

  for (let file of item.files ?? []) {
    let notice = iconNotice.exec(file.path)
    if (notice) {
      if (item.name !== iconVariantItem(notice[1]!)) {
        problems.push(`${item.name}: ships ${file.path}, which only @remixcn/${iconVariantItem(notice[1]!)} ships`)
      }
    } else if (file.path.startsWith('registry/') && file.path !== entry.target) {
      problems.push(`${item.name}: ships ${file.path}, but registry/catalog.json gives it ${entry.target}`)
    }
  }

  return problems
}

/** A block ships exactly the files its catalog entry lists, in that order, as a registry:block. */
function checkCatalogBlock(item: RegistryItem, block: CatalogBlock | undefined): string[] {
  if (!block) return [`${item.name}: not a block in registry/catalog.json`]

  let problems: string[] = []
  if (item.type !== 'registry:block') problems.push(`${item.name}: a catalog block has type registry:block`)
  if (item.title && item.title !== block.title) {
    problems.push(`${item.name}: title "${item.title}" differs from "${block.title}" in registry/catalog.json`)
  }
  let paths = (item.files ?? []).map((file) => file.path).filter((path) => path.startsWith('registry/'))
  if (paths.join('\n') !== block.files.join('\n')) {
    problems.push(
      `${item.name}: ships ${paths.join(', ')}, but registry/catalog.json gives it ${block.files.join(', ')}`,
    )
  }
  for (let path of paths) {
    let match = blockSource.exec(path)
    if (match && match[1] !== item.name) problems.push(`${item.name}: ${path} belongs to registry/blocks/${item.name}/`)
  }
  return problems
}

/** What every item's check looks up, built once per registry. */
interface Lookups {
  names: Set<string>
  catalog: Map<string, CatalogItem>
  blocks: Map<string, CatalogBlock>
  /** The item that first lists each source path. */
  owners: Map<string, string>
}

function lookupsOf(source: RegistrySource): Lookups {
  let owners = new Map<string, string>()
  for (let item of source.registry.items) {
    for (let file of item.files ?? []) if (!owners.has(file.path)) owners.set(file.path, item.name)
  }
  return {
    names: new Set(source.registry.items.map((entry) => entry.name)),
    catalog: new Map(catalogItems(source.catalog).map((entry) => [entry.name, entry])),
    blocks: new Map((source.catalog.blocks?.items ?? []).map((block) => [block.name, block])),
    owners,
  }
}

function checkItem(item: RegistryItem, source: RegistrySource, lookups: Lookups): string[] {
  let problems: string[] = []
  let { names, catalog, blocks, owners } = lookups

  if (!itemName.test(item.name)) problems.push(`${item.name}: item names are lowercase words joined by hyphens`)
  if (item.name === 'registry') problems.push('registry: the index is registry.json, so no item may take this name')
  if (!shippedTypes.includes(item.type)) {
    problems.push(`${item.name}: type ${item.type} is not one RemixCN ships (${shippedTypes.join(', ')})`)
  }
  if (!item.title || !item.description) problems.push(`${item.name}: needs a title and a description`)

  for (let field of Object.keys(item).filter((field) => !itemFields.has(field))) {
    problems.push(`${item.name}: ${field} is not supported: items ship plain source files and the build writes meta`)
  }

  for (let field of ['dependencies', 'devDependencies'] as const) {
    if (item[field]?.length) {
      problems.push(
        `${item.name}: ${field} must stay empty: the app supplies remix and items add no npm packages (${item[field].join(', ')})`,
      )
    }
  }

  for (let dependency of item.registryDependencies ?? []) {
    let name = dependencyName(dependency)
    if (name === undefined) {
      problems.push(
        `${item.name}: depends on "${dependency}", but registryDependencies name @remixcn items; a bare name installs shadcn/ui's React component`,
      )
    } else if (name === item.name) problems.push(`${item.name}: depends on itself`)
    else if (!names.has(name))
      problems.push(`${item.name}: depends on ${dependency}, which registry.json does not list`)
  }

  let files = item.files ?? []
  if (files.length === 0) problems.push(`${item.name}: ships no files`)

  for (let file of files) {
    problems.push(...checkFile(item, file, source))
  }

  let shipsSource = files.some((file) => file.path.startsWith('registry/'))
  if (shipsSource && (item.type === 'registry:block' || blocks.has(item.name))) {
    problems.push(...checkCatalogBlock(item, blocks.get(item.name)))
  } else if (shipsSource) problems.push(...checkCatalogEntry(item, catalog.get(item.name)))
  else if (files.length > 0 && item.type !== 'registry:file') {
    problems.push(`${item.name}: an item of license texts has type registry:file`)
  }

  let paths = new Set(files.map((file) => file.path))
  if (item.name === licensesItem) {
    for (let missing of [...licenseFiles].filter((path) => !paths.has(path))) {
      problems.push(
        `${item.name}: ships ${[...licenseFiles].join(' and ')}, the license texts every item installs, but misses ${missing}`,
      )
    }
  } else {
    for (let path of [...licenseFiles].filter((path) => paths.has(path))) {
      problems.push(`${item.name}: only @remixcn/${licensesItem} ships ${path}`)
    }
  }

  for (let file of files) {
    let imports = source.imports.get(file.path)
    if (imports && checkSourcePath(file.path) === undefined) problems.push(...checkImports(item, file, owners, imports))
  }

  return problems
}

/**
 * Checks the root registry.json against RemixCN's contracts: names, types,
 * explicit @remixcn dependencies without cycles, safe source paths and
 * install targets, local imports that resolve inside the dependency closure,
 * no npm dependencies, and the license texts with every item.
 */
export function checkRegistry(source: RegistrySource): string[] {
  let { registry, catalog } = source
  let problems: string[] = []
  let namespace = catalog.namespace.replace(/^@/, '')

  if (registry.name !== namespace) {
    problems.push(`registry name must be "${namespace}", the catalog namespace without @`)
  }
  if (registry.homepage !== catalog.homepage) problems.push(`registry homepage must be ${catalog.homepage}`)
  if (registry.include !== undefined) problems.push('registry must list its items itself, without include')

  let lookups = lookupsOf(source)
  let seen = new Set<string>()
  for (let item of registry.items) {
    if (seen.has(item.name)) problems.push(`${item.name}: listed more than once`)
    seen.add(item.name)
    problems.push(...checkItem(item, source, lookups))
  }

  let installers = new Map<string, string[]>()
  for (let item of registry.items) {
    for (let file of item.files ?? []) {
      if (file.target) installers.set(file.target, [...(installers.get(file.target) ?? []), item.name])
    }
  }
  for (let [target, names] of installers) {
    // An icon library's item replaces icons.tsx; an install takes one of them.
    let shared = target === `@lib/${iconsItem}.tsx` && names.every((name) => name === iconsItem || isIconVariant(name))
    if (names.length > 1 && !shared) problems.push(`${target}: both ${names.join(' and ')} install a file there`)
  }

  for (let cycle of findCycles(registry.items)) problems.push(`dependency cycle: ${cycle.join(' → ')}`)

  for (let item of registry.items) {
    let shipsSource = (item.files ?? []).some((file) => file.path.startsWith('registry/'))
    if (shipsSource && !dependencyClosure(registry.items, item.name).includes(licensesItem)) {
      problems.push(
        `${item.name}: installs no license texts: list @remixcn/${licensesItem} in registryDependencies, directly or through a dependency`,
      )
    }
  }

  return problems
}

function normalizeNewlines(text: string) {
  return text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
}

function toJson(value: unknown) {
  return `${JSON.stringify(value, null, 2)}\n`
}

/** The URL a registry build is served at by default: r/ under its homepage, as the site serves it. */
export function defaultServedUrl(homepage: string): string {
  return new URL('r/', homepage).href
}

/**
 * Builds a registry that checkRegistry passed into its output files:
 * registry.json, the index, and <name>.json, each item with its files'
 * contents. Each @remixcn dependency becomes the absolute URL of its sibling
 * payload under `url`, where the folder is served, so a client that installs
 * an item by its URL finds its whole graph without a namespace. Keys, items
 * and dependencies come in a fixed order, so the same source always gives
 * the same bytes.
 */
export function buildRegistry(source: RegistrySource, options: { remix: string; url?: string }): Map<string, string> {
  let { registry, catalog } = source
  let url = options.url ?? defaultServedUrl(registry.homepage)
  let sources = new Map(
    [...catalogItems(catalog), ...(catalog.blocks?.items ?? [])].map((entry) => [entry.name, entry.source]),
  )
  let items = [...registry.items].sort((left, right) => (left.name < right.name ? -1 : 1))

  let payloads = items.map((item) => {
    let dependencies = [...new Set(dependencyNames(item))].sort().map((name) => new URL(`${name}.json`, url).href)
    let upstream = sources.get(item.name)
    let shipsSource = (item.files ?? []).some((file) => file.path.startsWith('registry/'))

    return {
      name: item.name,
      type: item.type,
      title: item.title,
      description: item.description,
      ...(dependencies.length > 0 && { registryDependencies: dependencies }),
      files: (item.files ?? []).map((file) => ({
        path: file.path,
        type: file.type,
        target: file.target,
        content: normalizeNewlines(source.files.get(file.path) ?? ''),
      })),
      ...(item.docs !== undefined && { docs: item.docs }),
      ...(item.categories !== undefined && { categories: [...item.categories] }),
      meta: {
        remix: options.remix,
        license: 'MIT',
        homepage: registry.homepage,
        ...(shipsSource && upstream !== undefined && { source: upstream }),
      },
    }
  })

  let index = {
    $schema: registrySchemaUrl,
    name: registry.name,
    homepage: registry.homepage,
    items: payloads.map((payload) => ({
      ...payload,
      files: payload.files.map(({ content: _content, ...file }) => file),
    })),
  }

  return new Map([
    ['registry.json', toJson(index)],
    ...payloads.map((payload): [string, string] => [
      `${payload.name}.json`,
      toJson({ $schema: registryItemSchemaUrl, ...payload }),
    ]),
  ])
}
