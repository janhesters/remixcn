// remixcn apply: brings an app remixcn set up to a preset, as one change that
// a failure undoes. The whole preset also moves the app's components to the
// preset's style family; --only theme or font changes just those settings
// and keeps the components as they are.
import { existsSync, readFileSync } from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'

import { commit, readSetUpProject } from './add.ts'
import type { Change, Context, FileResult, WriteOptions } from './add.ts'
import { CliError } from './errors.ts'
import { placeFiles } from './install.ts'
import {
  mergePreset,
  presetField,
  presetFile,
  presetStyleSheetFile,
  readPresetInput,
  storedPreset,
  styledRegistries,
} from './preset-install.ts'
import type { StoredPreset } from './preset-install.ts'
import type { PresetPart } from './preset-theme.ts'
import {
  defaultNamespace,
  defaultRegistryUrl,
  isInside,
  readComponentsConfig,
  registriesOf,
  remixVersion,
} from './project.ts'
import type { Directories } from './project.ts'
import { isSafeTarget, itemName } from './registry.ts'
import { resolveItems } from './resolve.ts'

export interface ApplyOptions extends WriteOptions {
  preset: string
  /** --only: the parts to take from the preset. Undefined takes all of it. */
  only?: PresetPart[]
}

export interface ApplyResult {
  dryRun: boolean
  /** The preset the app keeps now: its code and the parts it took. */
  preset: { code: string; parts: PresetPart[] }
  /** The preset's stylesheet, relative to the app. */
  stylesheet: string
  /** The items installed again from the preset's style family. */
  items: string[]
  files: FileResult[]
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Whether the app's components come from another family than the one `next` names. */
function switchesFamily(kept: StoredPreset | undefined, next: StoredPreset) {
  if (!next.parts.includes('style')) return false
  if (!kept?.parts.includes('style')) return true
  return kept.config.style !== next.config.style || kept.config.iconLibrary !== next.config.iconLibrary
}

/**
 * The @remixcn items the app holds: each one of the family's index with a
 * file at the place its target installs to. Items placed elsewhere with
 * --path, and items of other registries, stay as they are.
 */
async function installedItems(
  registries: Record<string, string>,
  directories: Directories,
  context: Context,
): Promise<string[]> {
  let location = registries[defaultNamespace].replaceAll('{name}', 'registry')
  let index = await context.fetchJson(location)
  if (!isRecord(index) || !Array.isArray(index.items))
    throw new CliError('REGISTRY', `${location} is not a registry index`)

  return index.items.flatMap((item: unknown) => {
    if (!isRecord(item) || typeof item.name !== 'string' || !itemName.test(item.name) || !Array.isArray(item.files))
      return []
    let installed = item.files.some((file: unknown) => {
      if (!isRecord(file) || typeof file.target !== 'string' || !isSafeTarget(file.target)) return false
      let [, alias, rest] = /^@(ui|lib|components)\/(.+)$/.exec(file.target) as unknown as [
        string,
        keyof Directories,
        string,
      ]
      let path = resolve(directories[alias], rest)
      return isInside(directories[alias], path) && existsSync(path)
    })
    return installed ? [item.name] : []
  })
}

function readText(path: string) {
  return existsSync(path) ? readFileSync(path, 'utf8') : undefined
}

export async function apply(options: ApplyOptions, context: Context): Promise<ApplyResult> {
  let chosen = readPresetInput(options.preset)
  let { project, config, directories } = readSetUpProject(options.root)
  let configFile = readComponentsConfig(project.root)
  let indent = /^[ \t]+(?=")/m.exec(configFile?.text ?? '')?.[0] ?? '  '

  let kept = storedPreset(config)
  let next = mergePreset(kept, chosen.config, options.only)
  let nextConfig = { ...config, preset: presetField(next) }
  if (next.parts.includes('style')) nextConfig.registries = styledRegistries(config.registries, defaultRegistryUrl)
  let registries = registriesOf(nextConfig)

  // preset.css is remixcn's to replace while it holds what remixcn wrote for the kept preset; an edited one is a conflict.
  let stylesheet = join(directories.lib, presetFile)
  let current = readText(stylesheet)
  let content = presetStyleSheetFile(next)
  let written = current === undefined || current === content || (kept && current === presetStyleSheetFile(kept))

  let changes: Change[] = [
    {
      path: join(project.root, 'components.json'),
      content: `${JSON.stringify(nextConfig, null, indent)}\n`,
      merge: true,
    },
    { path: stylesheet, content, merge: !!written },
  ]

  let items: string[] = []
  if (switchesFamily(kept, next)) {
    let installed = await installedItems(registries, directories, context)
    if (installed.length > 0) {
      let resolved = await resolveItems(
        installed.map((name) => `${defaultNamespace}/${name}`),
        { registries, cwd: context.cwd, fetchJson: context.fetchJson, remix: remixVersion(project) },
      )
      items = resolved.items.map((item) => item.name)
      changes.push(...placeFiles(resolved.items, { root: project.root, directories, requested: resolved.requested }))
    }
  }

  return {
    dryRun: options.dryRun,
    preset: presetField(next),
    stylesheet: relative(project.root, stylesheet).split(sep).join('/'),
    items,
    files: await commit(changes, options, context),
  }
}
