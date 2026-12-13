// Checks registry and docs browser source against RemixCN's contracts.
// Usage: node scripts/check-components.ts [workspace directory]
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, posix } from 'node:path'

import { CliError } from '../packages/cli/src/errors.ts'
import { presetFontFaces } from '../packages/cli/src/preset-fonts.ts'

import {
  catalogItems,
  checkBlockInventory,
  checkBrowserPackage,
  checkCatalog,
  checkCatalogBlocks,
  checkCatalogCharts,
  checkImport,
  checkInventory,
  checkRegistryFiles,
  checkSourceHeader,
  findCssImports,
  findCssUrls,
  findFontFaces,
  findTailwindDirectives,
} from './contracts.ts'
import type { Catalog, PackageJson } from './contracts.ts'
import { manifestHeader, readRegistryItems, rootManifest, usesItemFiles } from './registry-manifest.ts'
import { readScriptImports } from './typescript.ts'

const root = process.argv[2] ?? '.'
const sourceExtension = /\.(tsx?|css)$/
const testFile = /\.test(\.browser|\.e2e)?\.tsx?$/

// Create's preview sheet is the one browser-reachable file that may load fonts:
// the preset fonts' local faces, which packages/cli/src/preset-fonts.ts maps (C-3685).
const createStylesheet = 'apps/docs/app/public/create-assets.css'

function checkCreateFaces(css: string): string[] {
  let mapped = new Set(presetFontFaces.map((face) => face.file))
  let problems: string[] = []
  for (let url of findCssUrls(css)) {
    let file = posix.normalize(posix.join(posix.dirname(createStylesheet), url))
    if (!mapped.has(file)) problems.push(`${url} isn't a preset font file packages/cli/src/preset-fonts.ts maps`)
    else if (!existsSync(join(root, file))) problems.push(`${url} names a preset font file that doesn't exist`)
  }
  return problems
}

function listSource(directory: string): string[] {
  if (!existsSync(join(root, directory))) return []

  return readdirSync(join(root, directory), { recursive: true, encoding: 'utf8' })
    .map((file) => `${directory}/${file.replaceAll('\\', '/')}`)
    .filter((file) => sourceExtension.test(file) && !testFile.test(file) && !/\/(node_modules|dist)\//.test(file))
    .sort()
}

function checkSource(file: string, imports: Map<string, string[]>, allowRelative: boolean): string[] {
  let problems: string[]

  if (file.endsWith('.css')) {
    let css = readFileSync(join(root, file), 'utf8')
    problems = findCssImports(css).flatMap((specifier) => checkImport(specifier, { allowRelative }) ?? [])
    problems.push(
      ...findTailwindDirectives(css).map(
        (directive) => `${directive} is a Tailwind directive, which browser-reachable source must not use`,
      ),
    )
    if (file === createStylesheet) {
      problems.push(...checkCreateFaces(css))
    } else if (findFontFaces(css) > 0) {
      problems.push('@font-face loads a font file; browser-reachable source uses system fonts')
    }
  } else {
    problems = (imports.get(file) ?? []).flatMap((specifier) => checkImport(specifier, { allowRelative }) ?? [])
  }

  return problems.map((problem) => `${file}: ${problem}`)
}

let catalog = JSON.parse(readFileSync(join(root, 'registry/catalog.json'), 'utf8')) as Catalog
let shipped: string[] | undefined
let manifestProblems: string[] = []
if (usesItemFiles(root) || existsSync(join(root, rootManifest))) {
  try {
    shipped = readRegistryItems(root).map(({ name }) => name)
  } catch (error) {
    if (!(error instanceof CliError)) throw error
    manifestProblems = error.details
  }
}
let registryFiles = ['registry/ui', 'registry/lib', 'registry/examples', 'registry/blocks'].flatMap(listSource)
let docsFiles = listSource('apps/docs').filter((file) => file.includes('/public/'))
let imports = readScriptImports(
  root,
  [...registryFiles, ...docsFiles].filter((file) => !file.endsWith('.css')),
)

// A component's example file names its title as "<title> examples", each file of a block the block's title, and each gallery chart its card's title.
function headerTitle(file: string): string | undefined {
  for (let item of catalogItems(catalog)) {
    if (item.target === file) return item.title
    if (item.exampleTarget === file) return `${item.title} examples`
  }
  return (
    catalog.blocks?.items.find((block) => block.files.includes(file))?.title ??
    catalog.charts?.items.find((chart) => chart.target === file)?.title
  )
}

function checkHeader(file: string): string[] {
  let title = headerTitle(file)
  if (title === undefined) return []

  return checkSourceHeader(readFileSync(join(root, file), 'utf8'), title).map((problem) => `${file}: ${problem}`)
}

let problems = [
  ...checkCatalog(catalog).map((problem) => `registry/catalog.json: ${problem}`),
  ...checkCatalogBlocks(catalog).map((problem) => `registry/catalog.json: ${problem}`),
  ...checkCatalogCharts(catalog).map((problem) => `registry/catalog.json: ${problem}`),
  ...manifestProblems,
  ...(shipped
    ? checkInventory(catalog, shipped)
    : catalog.handover && manifestProblems.length === 0
      ? [
          `handover names owners for entries the registry lacks, but neither ${manifestHeader} nor ${rootManifest} exists, so they can't be checked`,
        ]
      : []
  ).map((problem) => `registry/catalog.json: ${problem}`),
  ...(shipped ? checkBlockInventory(catalog, shipped) : []).map((problem) => `registry/catalog.json: ${problem}`),
  ...checkRegistryFiles(catalog, registryFiles),
  ...registryFiles.flatMap(checkHeader),
  ...registryFiles.flatMap((file) => checkSource(file, imports, false)),
  ...docsFiles.flatMap((file) => checkSource(file, imports, true)),
]

let docsPackage = join(root, 'apps/docs/package.json')
if (existsSync(docsPackage)) {
  let pkg = JSON.parse(readFileSync(docsPackage, 'utf8')) as PackageJson
  problems.push(...checkBrowserPackage(pkg).map((problem) => `apps/docs/package.json: ${problem}`))
}

if (problems.length > 0) {
  for (let problem of problems) process.stderr.write(`✗ ${problem}\n`)
  process.stderr.write(`\n${problems.length} problem(s). AGENTS.md describes the contracts.\n`)
  process.exitCode = 1
} else {
  let entries = catalog.entries.length
  let helpers = catalog.helpers.length
  let patterns = catalog.patterns?.length ?? 0
  let batches = catalog.batches.length
  let blocks = catalog.blocks?.items.length ?? 0
  let charts = catalog.charts?.items.length ?? 0
  let files = registryFiles.length + docsFiles.length
  process.stdout.write(
    `✓ registry/catalog.json: ${entries} entries, ${helpers} helpers and ${patterns} AI Elements patterns in ${batches} batches, ${blocks} blocks and ${charts} gallery charts\n`,
  )
  process.stdout.write(`✓ ${files} browser-reachable files import only remix/component and #remixcn aliases\n`)
}
