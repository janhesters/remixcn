// What a preset means for an app's files: the preset components.json keeps,
// how a new preset merges into it, whole or only its theme or fonts, the
// registry URL of a style family, and preset.css, the stylesheet the Create
// preview applies for the same preset.
import { CliError } from './errors.ts'
import { defaultPreset, encodePreset, parsePresetCode, parsePresetText } from './preset.ts'
import type { PresetAdjustment, PresetConfig } from './preset.ts'
import { partFields, presetParts, presetStyleSheet, resolvePreset } from './preset-theme.ts'
import type { PresetPart } from './preset-theme.ts'
import type { ComponentsConfig } from './project.ts'

/** Where RemixCN serves each style family: one copy of every item per style, which the preset's settings layer onto. */
export const styledRegistryUrl = 'https://remixcn.com/r/styles/{style}/{name}.json'

/** The stylesheet an install writes for the preset, in the lib directory beside theme.css. */
export const presetFile = 'preset.css'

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

/** The style family components.json installs from, or undefined for RemixCN's unstyled registry. */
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

/** preset.css for a preset: the Create preview's stylesheet for the parts the app took, under a header. */
export function presetStyleSheetFile(preset: StoredPreset): string {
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
  return `${header}\n${presetStyleSheet(resolvePreset(preset.config), preset.parts)}`
}

/**
 * The registries with @remixcn pointing at the style families, as a preset
 * with a style needs. RemixCN's own unstyled URL moves to the families; a
 * mirror must name {style} itself.
 */
export function styledRegistries(registries: unknown, defaultUrl: string): Record<string, unknown> {
  let current = isRecord(registries) ? registries : {}
  let template = current['@remixcn']
  if (template === undefined || template === defaultUrl) return { ...current, '@remixcn': styledRegistryUrl }
  if (typeof template === 'string' && template.includes('{style}')) return current
  throw new CliError(
    'PROJECT',
    `registries.@remixcn in components.json serves one style, so it can't install a preset's style. Put {style} in its URL, such as ${styledRegistryUrl}.`,
    [`registries.@remixcn is ${JSON.stringify(template)}`],
  )
}
