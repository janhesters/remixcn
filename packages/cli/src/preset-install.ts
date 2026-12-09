// What a preset means for an app's files: the preset components.json keeps,
// how a new preset merges into it, whole or only its theme or fonts, the icons
// item that draws its icon library, the font files and notices it copies, and
// preset.css, the stylesheet the Create preview applies for the same preset.
// Every style installs the same components: the style is kept in
// components.json, for a registry URL that names {style}.
import { createHash } from 'node:crypto'
import { join } from 'node:path'

import type { Change } from './add.ts'
import { CliError } from './errors.ts'
import type { FetchBytes } from './network.ts'
import { defaultPreset, encodePreset, parsePresetCode, parsePresetText } from './preset.ts'
import type { PresetAdjustment, PresetConfig } from './preset.ts'
import {
  checkPresetFile,
  fontStyleSheet,
  fontStyleSheetFile,
  presetFilePath,
  presetFilesFolder,
  presetFontFiles,
} from './preset-files.ts'
import { presetIconFiles } from './preset-icon-files.ts'
import { presetIconLibraries } from './preset-icons.ts'
import { earlierPresetStyleSheets, partFields, presetParts, presetStyleSheet, resolvePreset } from './preset-theme.ts'
import type { PresetPart } from './preset-theme.ts'
import { defaultNamespace } from './project.ts'
import type { ComponentsConfig } from './project.ts'
import { iconsItem, iconVariantItem } from './registry.ts'
import type { Item } from './resolve.ts'

/** The stylesheet an install writes for the preset, in the lib directory beside theme.css. */
export const presetFile = 'preset.css'

/** Where the preset's fonts.css goes, from the lib directory. */
export const fontStyleSheetPath = `remixcn/${presetFilesFolder}/${fontStyleSheetFile}`

/** The preset components.json keeps: its code, and the parts the app took from it. */
export interface StoredPreset {
  config: PresetConfig
  code: string
  parts: PresetPart[]
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Reads a preset the user gives, such as b0 or "--preset b0". A preset that doesn't parse is a usage error. */
export function readPresetInput(text: string): { config: PresetConfig; code: string; adjustments: PresetAdjustment[] } {
  let result = parsePresetText(text)
  if (!result.ok) {
    throw new CliError(
      'USAGE',
      `${result.failure.message} Copy a preset code, such as b0, from Create on the RemixCN site.`,
    )
  }
  return { config: result.config, code: result.code, adjustments: result.adjustments }
}

const onlyNames: Record<string, PresetPart> = { theme: 'theme', font: 'font', fonts: 'font' }

/** Reads --only, such as theme, font or theme,font, as shadcn's apply does. */
export function parseOnly(value: string): PresetPart[] {
  let names = value
    .split(',')
    .map((name) => name.trim().toLowerCase())
    .filter(Boolean)
  let unknown = names.filter((name) => !Object.hasOwn(onlyNames, name))
  if (names.length === 0 || unknown.length > 0) {
    throw new CliError(
      'USAGE',
      `--only takes theme, font or theme,font, not "${value}". Leave it out to apply the whole preset.`,
    )
  }
  let parts = new Set(names.map((name) => onlyNames[name]))
  return presetParts.filter((part) => parts.has(part))
}

/** Lists what's wrong with components.json's preset, if it has one. */
export function checkStoredPreset(value: unknown): string[] {
  if (value === undefined) return []
  if (!isRecord(value) || typeof value.code !== 'string' || !Array.isArray(value.parts)) {
    return ['preset must be { "code": "<preset code>", "parts": [...] }, as remixcn init --preset writes it']
  }
  let problems: string[] = []
  let parsed = parsePresetCode(value.code)
  if (!parsed.ok) problems.push(`preset.code: ${parsed.failure.message}`)
  else if (parsed.code !== value.code)
    problems.push(`preset.code "${value.code}" reads as "${parsed.code}". Run remixcn apply --preset ${parsed.code}.`)

  let parts = value.parts as unknown[]
  if (
    parts.length === 0 ||
    new Set(parts).size !== parts.length ||
    !parts.every((part) => presetParts.includes(part as PresetPart))
  ) {
    problems.push(`preset.parts must list some of ${presetParts.join(', ')}, each once`)
  }
  return problems
}

/** The preset components.json keeps, or undefined when it has none. Call checkStoredPreset first. */
export function storedPreset(config: ComponentsConfig | undefined): StoredPreset | undefined {
  let value = config?.preset
  if (value === undefined) return undefined
  let problems = checkStoredPreset(value)
  if (problems.length > 0) throw new CliError('PROJECT', 'components.json has a preset remixcn cannot read:', problems)

  let { code, parts } = value as { code: string; parts: PresetPart[] }
  let parsed = parsePresetCode(code)
  if (!parsed.ok) throw new Error('checkStoredPreset let an invalid code through')
  return { config: parsed.config, code: parsed.code, parts: presetParts.filter((part) => parts.includes(part)) }
}

/** The preset style components.json keeps, which fills in a registry URL's {style}, or undefined without one. */
export function storedStyle(config: ComponentsConfig | undefined): string | undefined {
  let stored = storedPreset(config)
  return stored?.parts.includes('style') ? stored.config.style : undefined
}

/** components.json's preset field for `preset`. */
export function presetField(preset: StoredPreset): { code: string; parts: PresetPart[] } {
  return { code: preset.code, parts: [...preset.parts] }
}

/**
 * The preset an app keeps after it applies `incoming`: every choice of it,
 * or with `only`, just the choices of those parts on top of what the app
 * kept, so the rest of its settings and its component family stay.
 */
export function mergePreset(
  stored: StoredPreset | undefined,
  incoming: PresetConfig,
  only?: readonly PresetPart[],
): StoredPreset {
  if (only === undefined) return { config: incoming, code: encodePreset(incoming), parts: [...presetParts] }

  let merged: Record<string, string> = { ...(stored?.config ?? defaultPreset) }
  for (let part of only) for (let field of partFields[part]) merged[field] = incoming[field]

  let parsed = parsePresetCode(encodePreset(merged as unknown as PresetConfig))
  if (!parsed.ok) throw new CliError('USAGE', `The preset can't apply in part: ${parsed.failure.message}`)
  let parts = new Set([...(stored?.parts ?? []), ...only])
  return { config: parsed.config, code: parsed.code, parts: presetParts.filter((part) => parts.has(part)) }
}

/**
 * preset.css for a preset: the Create preview's stylesheet for the parts the
 * app took, under a header, and with the fonts, an import of the fonts.css
 * that loads their files from the app.
 */
export function presetStyleSheetFile(preset: StoredPreset): string {
  return writtenPresetStyleSheetFiles(preset)[0]!
}

/**
 * Every preset.css remixcn has written for a preset, this version's first,
 * then the earlier versions'. An install replaces any of them as its own
 * output; other content is the app's edit.
 */
export function writtenPresetStyleSheetFiles(preset: StoredPreset): string[] {
  let only =
    preset.parts.length === presetParts.length
      ? ''
      : `, ${preset.parts.filter((part) => part !== 'style').join(' and ')} only`
  let header = [
    '/*',
    ` * RemixCN preset ${preset.code}${only}.`,
    ' * remixcn writes this file from the preset: link it right after theme.css.',
    ' */',
  ].join('\n')
  let fonts = preset.parts.includes('font') ? `@import './${fontStyleSheetPath}';\n\n` : ''
  let resolved = resolvePreset(preset.config)
  return [presetStyleSheet(resolved, preset.parts), ...earlierPresetStyleSheets(resolved, preset.parts)].map(
    (sheet) => `${header}\n${fonts}${sheet}`,
  )
}

/** The icon library an app with this preset draws, or undefined for RemixCN's own icons. */
export function presetIconLibrary(preset: StoredPreset | undefined) {
  return preset?.parts.includes('style') ? preset.config.iconLibrary : undefined
}

/** The @remixcn items an app with this preset installs in place of others: its icon library's icons for icons. */
export function presetReplacements(preset: StoredPreset | undefined): Record<string, string> | undefined {
  let library = presetIconLibrary(preset)
  return library === undefined ? undefined : { [iconsItem]: iconVariantItem(library) }
}

function sha256Problem(path: string, content: string) {
  return checkPresetFile(path, new TextEncoder().encode(content))
}

function sha256(content: string) {
  return `sha256-${createHash('sha256').update(content).digest('base64')}`
}

/**
 * Checks the icons item a preset installs before anything is written: its
 * icons.tsx and each of its library's license texts are the ones RemixCN
 * publishes, by their pinned SHA-256.
 */
export function checkPresetIcons(items: Item[], preset: StoredPreset | undefined): void {
  let library = presetIconLibrary(preset)
  if (library === undefined) return
  let item = items.find(({ name }) => name === iconVariantItem(library))
  if (!item) return

  let problems: string[] = []
  let icons = item.files.find((file) => file.target === `@lib/${iconsItem}.tsx`)
  if (!icons) problems.push(`${item.name} ships no ${iconsItem}.tsx`)
  else if (sha256(icons.content) !== presetIconFiles[library]) {
    problems.push(`${item.name}'s ${iconsItem}.tsx doesn't match the drawings RemixCN publishes`)
  }
  for (let notice of presetIconLibraries[library].notices) {
    let target = `@lib/remixcn/${presetFilePath(notice)}`
    let file = item.files.find((candidate) => candidate.target === target)
    let problem = file ? sha256Problem(notice, file.content) : `${item.name} ships no ${presetFilePath(notice)}`
    if (problem) problems.push(problem)
  }
  if (problems.length > 0) {
    throw new CliError(
      'REGISTRY',
      `The preset's ${library} icons can't be installed, so nothing was written:`,
      problems,
    )
  }
}

/**
 * The URL of a preset file the @remixcn registry serves: beside its
 * {name}.json payloads, where the build writes presets/, with the template's
 * query string, so a mirror such as .../r/{name}.json?version=1 serves it too.
 */
function presetFileUrl(registries: Record<string, string>, path: string): string {
  let template = registries[defaultNamespace] ?? ''
  let marker = 'remixcn-preset-file'
  let payload = URL.canParse(template.replaceAll('{name}', marker))
    ? new URL(template.replaceAll('{name}', marker))
    : undefined
  if (!payload || template.split('{name}').length !== 2 || !payload.pathname.endsWith(`/${marker}.json`)) {
    throw new CliError(
      'PROJECT',
      `registries.${defaultNamespace} in components.json must name its payloads as {name}.json at the end of the URL's path, so remixcn finds the preset's fonts beside the items.`,
      [`registries.${defaultNamespace} is ${JSON.stringify(template)}`],
    )
  }
  let url = new URL(path, payload)
  url.search = payload.search
  return url.href
}

export interface PresetFilesOptions {
  /** The app's lib directory. */
  lib: string
  /** The app's registries, with {style} filled in. */
  registries: Record<string, string>
  fetchBytes?: FetchBytes
}

/**
 * The font files, their licenses and fonts.css a preset with fonts installs
 * under the lib directory's remixcn/presets/, downloaded beside the @remixcn
 * registry's JSON and checked before anything is written. A preset without
 * fonts installs none, and an app keeps the files of fonts it used before.
 */
export async function presetFileChanges(preset: StoredPreset, options: PresetFilesOptions): Promise<Change[]> {
  if (!preset.parts.includes('font')) return []
  let { fetchBytes } = options
  if (!fetchBytes) throw new Error('A preset with fonts needs fetchBytes to download them')

  let problems: string[] = []
  let changes: Change[] = []
  for (let path of presetFontFiles(preset.config)) {
    let url = presetFileUrl(options.registries, presetFilePath(path))
    let bytes: Uint8Array
    try {
      bytes = await fetchBytes(url)
    } catch (error) {
      if (!(error instanceof CliError) || error.code !== 'REGISTRY') throw error
      problems.push(error.message)
      continue
    }
    let problem = checkPresetFile(path, bytes)
    if (problem) problems.push(`${problem}: ${url}`)
    else changes.push({ path: join(options.lib, 'remixcn', presetFilePath(path)), content: bytes })
  }
  if (problems.length > 0) {
    throw new CliError('REGISTRY', "The preset's fonts can't be installed, so nothing was written:", problems)
  }

  return [...changes, { path: join(options.lib, fontStyleSheetPath), content: fontStyleSheet(preset.config) }]
}
