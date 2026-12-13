// Builds a RemixCN registry folder: <out>/registry.json, the index, and
// <out>/<name>.json for each item, and for a registry that ships presets, the
// preset font files and their licenses under <out>/presets/fonts/, which a
// preset install downloads beside the JSON. It checks everything first, so a
// failed build writes nothing, and it swaps the new folder in whole.
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  realpathSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { basename, dirname, join, relative, sep } from 'node:path'

import { CliError } from './errors.ts'
import { checkRegistryUrl } from './network.ts'
import { presetFontFaces } from './preset-fonts.ts'
import { checkPresetFile, presetFilePath, presetFilesFolder } from './preset-files.ts'
import { buildRegistry, checkRegistry, checkSourcePath, defaultServedUrl } from './registry.ts'
import type { Catalog, Registry, RegistrySource } from './registry.ts'
import { allowsJsx, findCssImports, findScriptImports } from './source.ts'

/** A registry the build reads, with where each of its problems needs fixing. */
export interface RegistryInput {
  registry: unknown
  /** What the input's own checks call the registry, such as registry.json. */
  label: string
  /** Names the file to fix before a problem the contracts find. */
  locate: (problem: string) => string
}

export interface RegistryBuild {
  /** The folder that holds registry/catalog.json and, unless `readInput` reads the registry, registry.json. */
  root: string
  out: string
  /** The Remix version the items are written for, recorded in each item's meta. */
  remix: string
  /** The URL `out` is served at, ending in a slash. Dependencies name their payloads under it. Defaults to r/ under the registry's homepage. */
  url?: string
  /** Reads the imports of each TypeScript file. The default needs no compiler. */
  readScriptImports?: (root: string, files: Map<string, string>) => Map<string, string[]>
  /** Reads the registry, by default the root registry.json. A CliError it throws fails the build. */
  readInput?: (root: string) => RegistryInput
  /** Checks the registry before anything else reads it, with the input's label. */
  checkInput?: (registry: unknown, label: string) => string[]
  /** Checks the output before it is written. */
  checkOutput?: (output: Map<string, string>) => string[]
}

function fail(problems: string[], code: 'REGISTRY' | 'CONFLICT' = 'REGISTRY'): never {
  throw new CliError(code, `${problems.length} problem(s). Nothing was written.`, problems)
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Checks one item's shape, the fields the registry contracts read, naming it by `at`. */
export function checkItemShape(item: unknown, at: string): string[] {
  if (!isRecord(item)) return [`${at} must be an object`]

  let problems: string[] = []
  for (let field of ['name', 'type'] as const)
    if (typeof item[field] !== 'string') problems.push(`${at}.${field} must be text`)
  for (let field of ['title', 'description', 'docs'] as const) {
    if (item[field] !== undefined && typeof item[field] !== 'string') problems.push(`${at}.${field} must be text`)
  }
  for (let field of ['registryDependencies', 'dependencies', 'devDependencies', 'categories'] as const) {
    let list = item[field]
    if (list !== undefined && !(Array.isArray(list) && list.every((entry) => typeof entry === 'string'))) {
      problems.push(`${at}.${field} must be a list of text`)
    }
  }
  if (item.files !== undefined && !Array.isArray(item.files)) return [...problems, `${at}.files must be a list`]
  ;(item.files ?? []).forEach((file: unknown, fileIndex: number) => {
    if (
      !isRecord(file) ||
      typeof file.path !== 'string' ||
      typeof file.type !== 'string' ||
      typeof file.target !== 'string'
    ) {
      problems.push(`${at}.files.${fileIndex} needs a path, a type and a target`)
    }
  })
  return problems
}

/** Checks the shape the registry contracts read, so a malformed registry.json fails with a reason. */
export function checkRegistryShape(registry: unknown, file = 'registry.json'): string[] {
  if (!isRecord(registry)) return [`${file} must hold an object`]

  let problems: string[] = []
  for (let field of ['name', 'homepage'] as const) {
    if (typeof registry[field] !== 'string') problems.push(`${file}: ${field} must be text`)
  }
  if (!Array.isArray(registry.items)) return [...problems, `${file}: items must be a list`]

  registry.items.forEach((item: unknown, index) => problems.push(...checkItemShape(item, `${file}: items.${index}`)))
  return problems
}

/**
 * Reads each listed file that may ship. A link in its path could reach files
 * outside the workspace, so the file must be where its path says.
 */
function readFiles(root: string, registry: Registry) {
  let files = new Map<string, string>()
  let problems: string[] = []
  let realRoot = realpathSync(root)

  for (let item of registry.items) {
    for (let { path } of item.files ?? []) {
      let file = join(root, path)
      if (files.has(path) || checkSourcePath(path) !== undefined || !existsSync(file)) continue

      if (realpathSync(file) === join(realRoot, path) && statSync(file).isFile())
        files.set(path, readFileSync(file, 'utf8'))
      else problems.push(`${item.name}: ${path} must be a file inside the workspace, not a link`)
    }
  }

  return { files, problems }
}

function readScriptImportsWithoutCompiler(_root: string, files: Map<string, string>) {
  return new Map(
    [...files]
      .filter(([path]) => /\.tsx?$/.test(path))
      .map(([path, content]) => [path, findScriptImports(content, { jsx: allowsJsx(path) })]),
  )
}

/**
 * The preset files a registry with registry/presets/ serves: every font's
 * WOFF2 file and license, each checked against its pinned SHA-256.
 */
function readPresetFiles(root: string) {
  let files = new Map<string, Uint8Array>()
  let problems: string[] = []
  if (!existsSync(join(root, 'registry', presetFilesFolder))) return { files, problems }

  for (let path of new Set(presetFontFaces.flatMap((face) => [face.file, face.notice]))) {
    let file = join(root, path)
    if (!existsSync(file) || !statSync(file).isFile()) {
      problems.push(`${path} does not exist. Run bun run preset-assets.`)
      continue
    }
    let bytes = new Uint8Array(readFileSync(file))
    let problem = checkPresetFile(path, bytes)
    if (problem) problems.push(`${problem}. Run bun run preset-assets.`)
    else files.set(presetFilePath(path), bytes)
  }
  return { files, problems }
}

/** The files of a preset folder an earlier build wrote, relative to the output folder. */
const builtPresetFiles = new Set(
  presetFontFaces.flatMap((face) => [face.file, face.notice]).map((path) => presetFilePath(path)),
)

/** What an earlier build's presets folder holds beyond the font files and licenses it writes. */
function unbuiltPresetEntries(out: string): string[] {
  return readdirSync(join(out, presetFilesFolder), { recursive: true, withFileTypes: true, encoding: 'utf8' })
    .map((entry) => ({ entry, path: relative(out, join(entry.parentPath, entry.name)).split(sep).join('/') }))
    .filter(({ entry, path }) =>
      entry.isFile()
        ? !builtPresetFiles.has(path)
        : !entry.isDirectory() || ![...builtPresetFiles].some((file) => file.startsWith(`${path}/`)),
    )
    .map(({ path }) => path)
}

/** The build replaces only an earlier build: a folder of JSON files and its preset files. Anything else stays. */
function checkOutputFolder(out: string) {
  if (!existsSync(out)) return []

  let others = readdirSync(out, { withFileTypes: true })
    .filter((entry) => !(entry.isFile() && entry.name.endsWith('.json')))
    .filter((entry) => !(entry.isDirectory() && entry.name === presetFilesFolder))
    .map((entry) => entry.name)
  if (others.length === 0 && existsSync(join(out, presetFilesFolder))) others = unbuiltPresetEntries(out)
  others.sort()
  if (others.length === 0) return []

  return [`${out} holds ${others.join(' and ')}, not just a registry build, so the build won't replace it`]
}

/** The served URL must be one remixcn and shadcn fetch from, and name a folder. */
function checkServedUrl(url: string): string | undefined {
  if (!URL.canParse(url)) return `The registry URL ${url} is not an absolute URL`
  let parsed = new URL(url)
  if (!parsed.pathname.endsWith('/') || parsed.search !== '' || parsed.hash !== '') {
    return `The registry URL ${url} must name the folder the build is served from, ending in a slash`
  }
  return checkRegistryUrl(new URL('registry.json', parsed).href)
}

/** Writes the output beside its folder first, then swaps it in, so readers never see half a build. */
function writeOutput(out: string, output: Map<string, string | Uint8Array>) {
  mkdirSync(dirname(out), { recursive: true })
  let staging = mkdtempSync(join(dirname(out), `.${basename(out)}-`))
  let previous = `${staging}-previous`

  try {
    for (let [name, body] of output) {
      mkdirSync(dirname(join(staging, name)), { recursive: true })
      writeFileSync(join(staging, name), body)
    }
    chmodSync(staging, 0o755)
    if (existsSync(out)) renameSync(out, previous)
    renameSync(staging, out)
  } catch (error) {
    if (existsSync(previous) && !existsSync(out)) renameSync(previous, out)
    throw new CliError('WRITE', `Could not write ${out}: ${(error as Error).message}. The previous build is unchanged.`)
  } finally {
    rmSync(staging, { recursive: true, force: true })
    rmSync(previous, { recursive: true, force: true })
  }
}

/** Reads the root registry.json, as `remixcn build` names it. */
function readRootRegistry(root: string): RegistryInput {
  if (!existsSync(join(root, 'registry.json'))) fail(['registry.json does not exist'])
  try {
    let registry: unknown = JSON.parse(readFileSync(join(root, 'registry.json'), 'utf8'))
    return { registry, label: 'registry.json', locate: (problem) => `registry.json: ${problem}` }
  } catch (error) {
    fail([`registry.json is not valid JSON: ${(error as Error).message}`])
  }
}

/** Checks and builds the registry at `build.root`, then writes it to `build.out`. Returns the item names. */
export function buildRegistryFolder(build: RegistryBuild): string[] {
  let { root, out } = build

  let outputFolderProblems = checkOutputFolder(out)
  if (outputFolderProblems.length > 0) fail(outputFolderProblems, 'CONFLICT')

  let input = (build.readInput ?? readRootRegistry)(root)
  let registry = input.registry as Registry

  if (!existsSync(join(root, 'registry/catalog.json'))) fail(['registry/catalog.json does not exist'])
  let catalog: Catalog
  try {
    catalog = JSON.parse(readFileSync(join(root, 'registry/catalog.json'), 'utf8'))
  } catch (error) {
    fail([`registry/catalog.json is not valid JSON: ${(error as Error).message}`])
  }
  if (
    !isRecord(catalog) ||
    typeof catalog.namespace !== 'string' ||
    typeof catalog.homepage !== 'string' ||
    !Array.isArray(catalog.entries) ||
    !Array.isArray(catalog.helpers) ||
    (catalog.patterns !== undefined && !Array.isArray(catalog.patterns))
  ) {
    fail(['registry/catalog.json needs a namespace, a homepage, entries and helpers, and patterns as a list if any'])
  }

  let inputProblems = (build.checkInput ?? checkRegistryShape)(registry, input.label)
  if (inputProblems.length > 0) fail(inputProblems)

  let { files, problems: fileProblems } = readFiles(root, registry)
  if (fileProblems.length > 0) fail(fileProblems.map(input.locate))
  let presetFiles = readPresetFiles(root)
  if (presetFiles.problems.length > 0) fail(presetFiles.problems)

  let imports = (build.readScriptImports ?? readScriptImportsWithoutCompiler)(root, files)
  for (let [path, content] of files) {
    if (path.endsWith('.css')) imports.set(path, findCssImports(content))
  }

  let source: RegistrySource = { registry, catalog, files, imports }
  let problems = checkRegistry(source)
  if (problems.length > 0) fail(problems.map(input.locate))

  let url = build.url ?? defaultServedUrl(registry.homepage)
  let urlProblem = checkServedUrl(url)
  if (urlProblem) fail([urlProblem])

  let output = buildRegistry(source, { remix: build.remix, url })
  let outputProblems = build.checkOutput?.(output) ?? []
  if (outputProblems.length > 0) fail(outputProblems)

  writeOutput(out, new Map<string, string | Uint8Array>([...output, ...presetFiles.files]))
  return registry.items.map((item) => item.name).sort()
}
