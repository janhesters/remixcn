// Assembles this workspace's registry manifest from one file per item:
// registry/manifest.json holds the registry-wide fields, and
// registry/items/<name>.json each item, so two items change two files (#1275).
// The registry build, the site and the checks all read the manifest here. A
// workspace without registry/manifest.json keeps its root registry.json, as
// `remixcn build` reads it.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

import { checkItemShape, checkRegistryShape } from '../packages/cli/src/build.ts'
import type { RegistryInput } from '../packages/cli/src/build.ts'
import { CliError } from '../packages/cli/src/errors.ts'
import { itemName } from '../packages/cli/src/registry.ts'
import type { Registry, RegistryItem } from '../packages/cli/src/registry.ts'

export const manifestHeader = 'registry/manifest.json'
export const itemsFolder = 'registry/items'
export const rootManifest = 'registry.json'

export interface ManifestChecks {
  /** Checks the header's fields, such as against shadcn's registry schema. */
  checkHeader?: (header: Record<string, unknown>) => string[]
  /** Checks one item, such as against shadcn's registry-item schema. */
  checkItem?: (item: unknown) => string[]
}

export interface RegistryManifest extends RegistryInput {
  registry: Registry
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function fail(problems: string[]): never {
  throw new CliError('REGISTRY', `${problems.length} problem(s). Nothing was written.`, problems)
}

function readJsonFile(root: string, path: string): { value?: unknown; problem?: string } {
  try {
    return { value: JSON.parse(readFileSync(join(root, path), 'utf8')) }
  } catch (error) {
    return { problem: `${path} is not valid JSON: ${(error as Error).message}` }
  }
}

/** Whether the workspace keeps its items in registry/items/ rather than a root registry.json. */
export function usesItemFiles(root: string): boolean {
  return existsSync(join(root, manifestHeader))
}

function readRootManifest(root: string): RegistryManifest {
  if (!existsSync(join(root, rootManifest))) fail([`${rootManifest} does not exist`])
  let { value, problem } = readJsonFile(root, rootManifest)
  if (problem) fail([problem])

  return { registry: value as Registry, label: rootManifest, locate: (text) => `${rootManifest}: ${text}` }
}

/**
 * Names the file a problem of the assembled manifest needs fixed in: the
 * item's own file for a problem that starts with its name, the header for the
 * registry-wide fields, and the items folder for one that spans items.
 */
function locator(files: Map<string, string>) {
  return (problem: string) => {
    let name = /^([^:\s]+):/.exec(problem)?.[1]
    let file = name === undefined ? undefined : files.get(name)
    if (file) return `${file}: ${problem}`
    if (/^registry\b/.test(problem)) return `${manifestHeader}: ${problem}`
    return `${itemsFolder}/: ${problem}`
  }
}

function byCodePoint(left: string, right: string): number {
  return left < right ? -1 : left > right ? 1 : 0
}

function readItemFiles(root: string, checks: ManifestChecks) {
  let problems: string[] = []
  let items: RegistryItem[] = []
  let files = new Map<string, string>()
  let folder = join(root, itemsFolder)

  if (!existsSync(folder) || !statSync(folder).isDirectory()) {
    return { items, files, problems: [`${itemsFolder}/ does not exist: it holds one <name>.json file per item`] }
  }

  let byName = new Map<string, Array<{ path: string; item: RegistryItem }>>()
  let entries = readdirSync(folder, { withFileTypes: true })
  for (let entry of entries) {
    let path = `${itemsFolder}/${entry.name}`
    if (!entry.isFile() || !entry.name.endsWith('.json')) {
      problems.push(`${path}: ${itemsFolder}/ holds only one <name>.json file per item`)
      continue
    }

    let { value: item, problem } = readJsonFile(root, path)
    if (problem) {
      problems.push(problem)
      continue
    }
    let itemProblems = [
      ...checkItemShape(item, path),
      ...(checks.checkItem?.(item) ?? []).map((text) => `${path}: ${text}`),
    ]
    if (itemProblems.length === 0 && !itemName.test((item as RegistryItem).name)) {
      itemProblems.push(`${path}: ${(item as RegistryItem).name}: item names are lowercase words joined by hyphens`)
    }
    if (itemProblems.length > 0) {
      problems.push(...itemProblems)
      continue
    }

    let { name } = item as RegistryItem
    byName.set(name, [...(byName.get(name) ?? []), { path, item: item as RegistryItem }])
  }

  for (let name of [...byName.keys()].sort(byCodePoint)) {
    let holders = byName.get(name)!
    let paths = holders.map((holder) => holder.path).sort(byCodePoint)
    if (holders.length > 1) {
      problems.push(`${paths.join(' and ')} hold the same item ${name}: keep it in ${itemsFolder}/${name}.json alone`)
    } else if (paths[0] !== `${itemsFolder}/${name}.json`) {
      problems.push(`${paths[0]} holds the item ${name}: name the file ${name}.json, after its item`)
    } else {
      files.set(name, paths[0])
      items.push(holders[0].item)
    }
  }

  return { items, files, problems }
}

function readSplitManifest(root: string, checks: ManifestChecks): RegistryManifest {
  let problems: string[] = []
  if (existsSync(join(root, rootManifest))) {
    problems.push(
      `${rootManifest} and ${manifestHeader} both exist: this registry's items live in ${itemsFolder}/, so remove ${rootManifest}`,
    )
  }

  let { value: header, problem } = readJsonFile(root, manifestHeader)
  if (problem) problems.push(problem)
  else if (!isRecord(header)) problems.push(`${manifestHeader} must hold an object`)
  else {
    if ('items' in header) {
      problems.push(
        `${manifestHeader}: items don't belong in the header: each one has its own ${itemsFolder}/<name>.json`,
      )
    }
    let fields = Object.fromEntries(Object.entries(header).filter(([field]) => field !== 'items'))
    problems.push(
      ...checkRegistryShape({ ...fields, items: [] }, manifestHeader),
      ...(checks.checkHeader?.(fields) ?? []).map((text) => `${manifestHeader}: ${text}`),
    )
  }

  let { items, files, problems: itemProblems } = readItemFiles(root, checks)
  problems.push(...itemProblems)
  if (problems.length > 0) fail(problems)

  return {
    registry: { ...(header as Record<string, unknown>), items } as unknown as Registry,
    label: `the registry that ${manifestHeader} and ${itemsFolder}/ assemble`,
    locate: locator(files),
  }
}

/**
 * Reads the workspace's registry manifest: assembled from registry/manifest.json
 * and registry/items/, items in name order, or read from a root registry.json.
 * Throws a CliError that names the file to fix when a file is malformed, two
 * files hold one item, or both layouts exist.
 */
export function readRegistryManifest(root: string, checks: ManifestChecks = {}): RegistryManifest {
  return usesItemFiles(root) ? readSplitManifest(root, checks) : readRootManifest(root)
}

/** The items of the workspace's registry, as the build reads them. */
export function readRegistryItems(root: string): RegistryItem[] {
  return readRegistryManifest(root).registry.items
}
