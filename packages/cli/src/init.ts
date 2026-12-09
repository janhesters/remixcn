// remixcn init: prepares an existing Remix 3 app for RemixCN. It writes
// components.json, maps the default #remixcn aliases in package.json imports,
// and installs the theme and license texts, as one change. It installs no npm
// package and replaces no file the user changed without --overwrite.
import { existsSync, readFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

import { commit } from './add.ts'
import type { Change, Context, FileResult, WriteOptions } from './add.ts'
import { CliError } from './errors.ts'
import { placeFiles } from './install.ts'
import {
  checkPresetIcons,
  mergePreset,
  presetField,
  presetFile,
  presetFileChanges,
  presetReplacements,
  presetStyleSheetFile,
  writtenPresetStyleSheetFiles,
  readPresetInput,
  storedPreset,
} from './preset-install.ts'
import type { StoredPreset } from './preset-install.ts'
import {
  aliasNames,
  checkComponentsConfig,
  checkRemixProject,
  configSchemaUrl,
  previousConfigSchemaUrls,
  configVersion,
  defaultAliases,
  defaultNamespace,
  defaultRegistryUrl,
  readComponentsConfig,
  readProject,
  registriesOf,
  remixVersion,
  resolveAlias,
  resolveDirectories,
} from './project.ts'
import type { ComponentsConfig, Project } from './project.ts'
import { resolveItems } from './resolve.ts'

/** Where the default aliases point: browser-reachable directories of a remix new app. */
export const defaultDirectories = {
  ui: 'app/ui/public/components/ui',
  lib: 'app/ui/public/lib',
  components: 'app/ui/public/components',
}

export const themeItem = `${defaultNamespace}/theme`

export interface InitOptions extends WriteOptions {
  items: string[]
  /** --preset: a preset code to set the app up in, whole. */
  preset?: string
}

export interface InitResult {
  dryRun: boolean
  items: string[]
  files: FileResult[]
  /** The installed theme stylesheet, relative to the app. */
  theme?: string
  /** With --preset: its code, and its stylesheet relative to the app. */
  preset?: { code: string; stylesheet: string }
  warnings: string[]
}

function indentOf(text: string | undefined) {
  return /^[ \t]+(?=")/m.exec(text ?? '')?.[0] ?? '  '
}

function toJson(value: unknown, indent: string) {
  return `${JSON.stringify(value, null, indent)}\n`
}

/** Adds the entries of `defaults` that `value` lacks, after the ones it has. */
function withDefaults(value: unknown, defaults: Record<string, unknown>): Record<string, unknown> {
  let existing = typeof value === 'object' && value !== null ? (value as Record<string, unknown>) : {}
  return { ...existing, ...Object.fromEntries(Object.entries(defaults).filter(([key]) => existing[key] === undefined)) }
}

/**
 * Fills in what RemixCN needs and keeps every other field in its place.
 * Changing a value the user set is a conflict that only --overwrite allows.
 */
function mergeConfig(
  existing: ComponentsConfig | undefined,
  overwrite: boolean,
  preset?: StoredPreset,
): ComponentsConfig {
  let required: Record<string, unknown> = { $schema: configSchemaUrl, version: configVersion, rsc: false, tsx: true }
  // A new file lists css before the aliases; init fills it in once the theme has a place.
  let config: ComponentsConfig = existing ? { ...existing } : { ...required, css: undefined }
  let conflicts: string[] = []

  for (let [field, value] of Object.entries(required)) {
    let current = config[field]
    let ours = field === '$schema' && typeof current === 'string' && previousConfigSchemaUrls.includes(current)
    if (config[field] === undefined || overwrite || ours) config[field] = value
    else if (config[field] !== value) {
      conflicts.push(
        `components.json sets ${field} to ${JSON.stringify(config[field])}; RemixCN needs ${JSON.stringify(value)}`,
      )
    }
  }
  let kept = preset && !overwrite ? storedPreset(config) : undefined
  if (preset && kept && (kept.code !== preset.code || kept.parts.length !== preset.parts.length)) {
    conflicts.push(
      `components.json keeps preset ${kept.code}; --preset asks for ${preset.code}. remixcn apply --preset ${preset.code} switches an app that's set up`,
    )
  }
  if (conflicts.length > 0) {
    throw new CliError(
      'CONFLICT',
      'components.json has settings RemixCN would change, so nothing was written. Pass --overwrite to change them.',
      conflicts,
    )
  }

  config.aliases = withDefaults(config.aliases, defaultAliases)
  config.registries = withDefaults(config.registries, { [defaultNamespace]: defaultRegistryUrl })
  if (preset) config.preset = presetField(preset)
  return config
}

/** Maps each default alias that doesn't resolve yet to its default directory in package.json imports. */
function addImports(project: Project, config: ComponentsConfig): Project {
  let existing = project.packageJson.value.imports
  if (existing !== undefined && (typeof existing !== 'object' || existing === null || Array.isArray(existing))) {
    throw new CliError('PROJECT', 'package.json imports must map import aliases such as "#app/*" to paths')
  }
  let imports: Record<string, unknown> = { ...existing }
  let unresolved: string[] = []

  for (let name of aliasNames) {
    let alias = String(config.aliases?.[name])
    if (resolveAlias(project, alias) !== undefined) continue
    if (alias === defaultAliases[name]) imports[`${alias}/*`] = `./${defaultDirectories[name]}/*`
    else unresolved.push(`aliases.${name} "${alias}" matches no package.json imports or tsconfig.json paths entry`)
  }
  if (unresolved.length > 0) {
    throw new CliError(
      'PROJECT',
      "components.json has aliases remixcn can't resolve to a directory. Map them, or remove them so init sets the defaults:",
      unresolved,
    )
  }

  if (Object.keys(imports).length === Object.keys(project.packageJson.value.imports ?? {}).length) return project
  return { ...project, packageJson: { ...project.packageJson, value: { ...project.packageJson.value, imports } } }
}

export async function init(options: InitOptions, context: Context): Promise<InitResult> {
  let project = readProject(options.root)
  checkRemixProject(project)

  let chosen = options.preset === undefined ? undefined : mergePreset(undefined, readPresetInput(options.preset).config)
  let existing = readComponentsConfig(project.root)
  let config = mergeConfig(existing?.value, options.overwrite, chosen)
  let problems = checkComponentsConfig(config)
  if (problems.length > 0) throw new CliError('PROJECT', "components.json can't be set up for RemixCN:", problems)

  let prepared = addImports(project, config)
  let directories = resolveDirectories(prepared, config)

  let registries = registriesOf(config)
  // Without --preset, the items keep drawing the icon library the app's saved preset names.
  let effective = chosen ?? storedPreset(config)
  let { items, requested } = await resolveItems([themeItem, ...options.items], {
    registries,
    cwd: context.cwd,
    fetchJson: context.fetchJson,
    remix: remixVersion(project),
    replace: presetReplacements(effective),
  })
  checkPresetIcons(items, effective)
  let files = placeFiles(items, { root: project.root, directories, requested })
  let presetFiles = chosen
    ? await presetFileChanges(chosen, { lib: directories.lib, registries, fetchBytes: context.fetchBytes })
    : []

  let theme = files.find((file) => file.item === 'theme' && file.path.endsWith('.css'))
  if (config.css === undefined && theme) config.css = relative(project.root, theme.path).split(sep).join('/')

  let indent = indentOf(existing?.text ?? project.packageJson.text)
  let changes: Change[] = [
    { path: join(project.root, 'components.json'), content: toJson(config, indent), merge: true },
  ]
  let stylesheet = chosen && join(directories.lib, presetFile)
  if (chosen && stylesheet) {
    // A preset.css an earlier remixcn wrote for the same preset is its own to replace; an edited one still asks.
    let current = existsSync(stylesheet) ? readFileSync(stylesheet, 'utf8') : undefined
    let merge = current !== undefined && writtenPresetStyleSheetFiles(chosen).includes(current)
    changes.push({ path: stylesheet, content: presetStyleSheetFile(chosen), merge }, ...presetFiles)
  }
  if (prepared !== project) {
    changes.push({
      path: project.packageJson.path,
      content: toJson(prepared.packageJson.value, indentOf(project.packageJson.text)),
      merge: true,
    })
  }

  let warnings = aliasNames
    .filter((name) => !directories[name].split(sep).includes('public'))
    .map(
      (name) =>
        `${relative(project.root, directories[name])} is not in a public/ directory, so Remix's asset server won't serve the ${name} files. Point aliases.${name} at a directory under app/**/public/.`,
    )

  return {
    dryRun: options.dryRun,
    items: items.map((item) => item.name),
    files: await commit([...changes, ...files], options, context),
    ...(theme && { theme: relative(project.root, theme.path).split(sep).join('/') }),
    ...(chosen &&
      stylesheet && {
        preset: { code: chosen.code, stylesheet: relative(project.root, stylesheet).split(sep).join('/') },
      }),
    warnings,
  }
}

/** The step that lets Remix's asset server serve a preset's font files, which preset.css loads from the app. */
export const presetFontsStep =
  "The preset loads its fonts from the app, so let the asset server serve them. In app/assets.ts, give createAssetServer:\n     files: { extensions: ['.woff2'] }"

/** The step that links a preset's stylesheet, right after the theme, and with fonts, serves their files. */
export function presetLinkStep(stylesheet: string, fonts = true): string {
  let link = `Link the preset right after the theme. Resolve its URL in app/assets.ts:\n     export const presetHref = await assetServer.getHref('${stylesheet}')\n   and render it after the theme's link:\n     <link rel="stylesheet" href={presetHref} />`
  return fonts ? `${link}\n   ${presetFontsStep}` : link
}

/** The steps that wire RemixCN into the app, following the Remix 3 guides. */
export function nextSteps(theme: string | undefined, preset?: string): string[] {
  let stylesheet = theme ?? `${defaultDirectories.lib}/theme.css`
  let presetSteps = preset ? [presetLinkStep(preset)] : []
  return [
    `Link the theme in <head>, before any other stylesheet. Resolve its URL once in app/assets.ts:\n     export const themeHref = await assetServer.getHref('${stylesheet}')\n   and render it in app/actions/document.tsx:\n     <link rel="stylesheet" href={themeHref} />`,
    ...presetSteps,
    'Let the asset server serve the components: allowFiles in app/assets.ts must cover "app/**/public/**".',
    "Interactive components are clientEntry(...) modules. Start the browser runtime once with run() in app/actions/public/entry.ts, and render scriptEntry's <ImportMap> and module script in the document, as Remix's Interactivity guide shows (node_modules/remix/guides/05-interactivity.md).",
    'Add components: npx remixcn add button',
  ]
}
