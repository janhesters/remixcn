// RemixCN's presets: the choices of shadcn/create, the code that carries them,
// and the one parse path that URL state, pasted text and the CLI share.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) at the commit
// SOURCES.md pins: packages/registry/src/preset/preset.ts for the code,
// apps/v4/registry/config.ts and the create page for the options and rules.
// Browser-safe: it imports nothing, and reads input only as data.

export const presetSource = 'https://github.com/shadcn-ui/ui/tree/c1ead5c92572ce6e95dc7bb3221feaf2b3aa59a7'

/** One choice of a picker, in the order shadcn/create lists it. */
export interface PresetOption<Value extends string> {
  value: Value
  label: string
}

export const styleOptions = [
  { value: 'vega', label: 'Vega', description: 'Clean, neutral, and familiar' },
  { value: 'nova', label: 'Nova', description: 'Reduced padding and margins' },
  { value: 'maia', label: 'Maia', description: 'Rounded, with generous spacing.' },
  { value: 'lyra', label: 'Lyra', description: 'Boxy and sharp. For mono fonts.' },
  { value: 'mira', label: 'Mira', description: 'Made for compact interfaces.' },
  { value: 'luma', label: 'Luma', description: 'Fluid, luminous, and soft.' },
  { value: 'sera', label: 'Sera', description: 'Editorial and typographic.' },
  { value: 'rhea', label: 'Rhea', description: 'Like Luma but compact.' },
] as const

export const baseColorOptions = [
  { value: 'neutral', label: 'Neutral' },
  { value: 'stone', label: 'Stone' },
  { value: 'zinc', label: 'Zinc' },
  { value: 'mauve', label: 'Mauve' },
  { value: 'olive', label: 'Olive' },
  { value: 'mist', label: 'Mist' },
  { value: 'taupe', label: 'Taupe' },
] as const

/** The theme and chart color pickers' choices: the base grays first, then the colors. */
export const themeOptions = [
  ...baseColorOptions,
  { value: 'amber', label: 'Amber' },
  { value: 'blue', label: 'Blue' },
  { value: 'cyan', label: 'Cyan' },
  { value: 'emerald', label: 'Emerald' },
  { value: 'fuchsia', label: 'Fuchsia' },
  { value: 'green', label: 'Green' },
  { value: 'indigo', label: 'Indigo' },
  { value: 'lime', label: 'Lime' },
  { value: 'orange', label: 'Orange' },
  { value: 'pink', label: 'Pink' },
  { value: 'purple', label: 'Purple' },
  { value: 'red', label: 'Red' },
  { value: 'rose', label: 'Rose' },
  { value: 'sky', label: 'Sky' },
  { value: 'teal', label: 'Teal' },
  { value: 'violet', label: 'Violet' },
  { value: 'yellow', label: 'Yellow' },
] as const

/** The font pickers' choices, with the family and the CSS variable shadcn's font items set. */
export const fontOptions = [
  sans('geist', 'Geist'),
  sans('inter', 'Inter'),
  sans('noto-sans', 'Noto Sans'),
  sans('nunito-sans', 'Nunito Sans'),
  sans('figtree', 'Figtree'),
  sans('roboto', 'Roboto'),
  sans('raleway', 'Raleway'),
  sans('dm-sans', 'DM Sans'),
  sans('public-sans', 'Public Sans'),
  sans('outfit', 'Outfit'),
  sans('oxanium', 'Oxanium'),
  sans('manrope', 'Manrope'),
  sans('space-grotesk', 'Space Grotesk'),
  sans('montserrat', 'Montserrat'),
  sans('ibm-plex-sans', 'IBM Plex Sans'),
  sans('source-sans-3', 'Source Sans 3'),
  sans('instrument-sans', 'Instrument Sans'),
  mono('geist-mono', 'Geist Mono'),
  mono('jetbrains-mono', 'JetBrains Mono'),
  serif('noto-serif', 'Noto Serif'),
  serif('roboto-slab', 'Roboto Slab'),
  serif('merriweather', 'Merriweather'),
  serif('lora', 'Lora'),
  serif('playfair-display', 'Playfair Display'),
  serif('eb-garamond', 'EB Garamond'),
  serif('instrument-serif', 'Instrument Serif', "'Instrument Serif', serif"),
] as const

function sans<Value extends string>(value: Value, label: string) {
  return { value, label, type: 'sans', family: `'${label} Variable', sans-serif`, variable: '--font-sans' } as const
}

function mono<Value extends string>(value: Value, label: string) {
  return { value, label, type: 'mono', family: `'${label} Variable', monospace`, variable: '--font-mono' } as const
}

function serif<Value extends string>(value: Value, label: string, family = `'${label} Variable', serif`) {
  return { value, label, type: 'serif', family, variable: '--font-serif' } as const
}

export const iconLibraryOptions = [
  { value: 'lucide', label: 'Lucide' },
  { value: 'tabler', label: 'Tabler Icons' },
  { value: 'hugeicons', label: 'HugeIcons' },
  { value: 'phosphor', label: 'Phosphor Icons' },
  { value: 'remixicon', label: 'Remix Icon' },
] as const

/** The radius picker's choices. Default keeps the palette's own radius. */
export const radiusOptions = [
  { value: 'default', label: 'Default', size: undefined },
  { value: 'none', label: 'None', size: '0' },
  { value: 'small', label: 'Small', size: '0.45rem' },
  { value: 'medium', label: 'Medium', size: '0.625rem' },
  { value: 'large', label: 'Large', size: '0.875rem' },
] as const

/** The menu picker's choices: a color and a surface each. */
export const menuColorOptions = [
  { value: 'default', label: 'Default / Solid', color: 'default', surface: 'solid' },
  { value: 'default-translucent', label: 'Default / Translucent', color: 'default', surface: 'translucent' },
  { value: 'inverted', label: 'Inverted / Solid', color: 'inverted', surface: 'solid' },
  { value: 'inverted-translucent', label: 'Inverted / Translucent', color: 'inverted', surface: 'translucent' },
] as const

export const menuAccentOptions = [
  { value: 'subtle', label: 'Subtle' },
  { value: 'bold', label: 'Bold' },
] as const

type Values<Options extends readonly { value: string }[]> = Options[number]['value']

export type PresetStyle = Values<typeof styleOptions>
export type PresetBaseColor = Values<typeof baseColorOptions>
export type PresetTheme = Values<typeof themeOptions>
export type PresetFont = Values<typeof fontOptions>
export type PresetIconLibrary = Values<typeof iconLibraryOptions>
export type PresetRadius = Values<typeof radiusOptions>
export type PresetMenuColor = Values<typeof menuColorOptions>
export type PresetMenuAccent = Values<typeof menuAccentOptions>

/**
 * The choices a preset makes for the files it installs. RemixCN is always the
 * component base, so a preset names none. Preview state, such as the canvas,
 * the color mode or a picker's lock, belongs to the editor and isn't part of it.
 */
export interface PresetConfig {
  style: PresetStyle
  baseColor: PresetBaseColor
  theme: PresetTheme
  chartColor: PresetTheme
  iconLibrary: PresetIconLibrary
  font: PresetFont
  /** `inherit` uses the body font, whichever it is later. */
  fontHeading: PresetFont | 'inherit'
  radius: PresetRadius
  menuColor: PresetMenuColor
  menuAccent: PresetMenuAccent
}

export type PresetField = keyof PresetConfig

const fieldOptions: { [Field in PresetField]: readonly string[] } = {
  style: styleOptions.map(({ value }) => value),
  baseColor: baseColorOptions.map(({ value }) => value),
  theme: themeOptions.map(({ value }) => value),
  chartColor: themeOptions.map(({ value }) => value),
  iconLibrary: iconLibraryOptions.map(({ value }) => value),
  font: fontOptions.map(({ value }) => value),
  fontHeading: ['inherit', ...fontOptions.map(({ value }) => value)],
  radius: radiusOptions.map(({ value }) => value),
  menuColor: menuColorOptions.map(({ value }) => value),
  menuAccent: menuAccentOptions.map(({ value }) => value),
}

export const presetFields = Object.keys(fieldOptions) as PresetField[]

/** The themes and chart colors a base gray takes: its own gray and every color. */
export function themesForBaseColor(baseColor: PresetBaseColor): PresetTheme[] {
  let grays: readonly string[] = fieldOptions.baseColor
  return themeOptions.map(({ value }) => value).filter((theme) => theme === baseColor || !grays.includes(theme))
}

// Code order, from shadcn's preset.ts. Never reorder; only append. Gray is a
// value of shadcn's code that no picker offers and no palette defines.
export const presetCodeValues = {
  style: ['nova', 'vega', 'maia', 'lyra', 'mira', 'luma', 'sera', 'rhea'],
  baseColor: ['neutral', 'stone', 'zinc', 'gray', 'mauve', 'olive', 'mist', 'taupe'],
  theme: [
    'neutral',
    'stone',
    'zinc',
    'gray',
    'amber',
    'blue',
    'cyan',
    'emerald',
    'fuchsia',
    'green',
    'indigo',
    'lime',
    'orange',
    'pink',
    'purple',
    'red',
    'rose',
    'sky',
    'teal',
    'violet',
    'yellow',
    'mauve',
    'olive',
    'mist',
    'taupe',
  ],
  iconLibrary: ['lucide', 'hugeicons', 'tabler', 'phosphor', 'remixicon'],
  font: [
    'inter',
    'noto-sans',
    'nunito-sans',
    'figtree',
    'roboto',
    'raleway',
    'dm-sans',
    'public-sans',
    'outfit',
    'jetbrains-mono',
    'geist',
    'geist-mono',
    'lora',
    'merriweather',
    'playfair-display',
    'noto-serif',
    'roboto-slab',
    'oxanium',
    'manrope',
    'space-grotesk',
    'montserrat',
    'ibm-plex-sans',
    'source-sans-3',
    'instrument-sans',
    'eb-garamond',
    'instrument-serif',
  ],
  radius: ['default', 'none', 'small', 'medium', 'large'],
  menuAccent: ['subtle', 'bold'],
  menuColor: ['default', 'inverted', 'default-translucent', 'inverted-translucent'],
} as const

interface CodeField {
  key: PresetField
  values: readonly string[]
  bits: number
}

// Version a: 40 bits, without chart color or heading font.
const fieldsV1: readonly CodeField[] = [
  { key: 'menuColor', values: presetCodeValues.menuColor, bits: 3 },
  { key: 'menuAccent', values: presetCodeValues.menuAccent, bits: 3 },
  { key: 'radius', values: presetCodeValues.radius, bits: 4 },
  { key: 'font', values: presetCodeValues.font, bits: 6 },
  { key: 'iconLibrary', values: presetCodeValues.iconLibrary, bits: 6 },
  { key: 'theme', values: presetCodeValues.theme, bits: 6 },
  { key: 'baseColor', values: presetCodeValues.baseColor, bits: 6 },
  { key: 'style', values: presetCodeValues.style, bits: 6 },
]

// Version b: 51 bits, adding chart color and heading font.
const fieldsV2: readonly CodeField[] = [
  ...fieldsV1,
  { key: 'chartColor', values: presetCodeValues.theme, bits: 6 },
  { key: 'fontHeading', values: ['inherit', ...presetCodeValues.font], bits: 5 },
]

const codeVersions: Readonly<Record<string, readonly CodeField[]>> = { a: fieldsV1, b: fieldsV2 }

/** The version of the codes encodePreset writes: shadcn's second, which carries every choice of a RemixCN preset. */
export const presetCodeVersion = 'b'

/**
 * Before version b, a base gray's theme drew its charts from one of the
 * colored themes. A version a code gets that chart color back.
 */
export const legacyChartColors: Readonly<Partial<Record<PresetTheme, PresetTheme>>> = {
  neutral: 'blue',
  stone: 'lime',
  zinc: 'amber',
  mauve: 'emerald',
  olive: 'violet',
  mist: 'rose',
  taupe: 'cyan',
}

export const defaultPreset: PresetConfig = {
  style: 'nova',
  baseColor: 'neutral',
  theme: 'neutral',
  chartColor: 'neutral',
  iconLibrary: 'lucide',
  font: 'inter',
  fontHeading: 'inherit',
  radius: 'default',
  menuColor: 'default',
  menuAccent: 'subtle',
}

/** Each style's own preset, as shadcn's CLI offers them. */
export const stylePresets: readonly { title: string; description: string; config: PresetConfig }[] = [
  stylePreset('nova', 'Lucide / Geist', { font: 'geist' }),
  stylePreset('vega', 'Lucide / Inter', {}),
  stylePreset('maia', 'Hugeicons / Figtree', { iconLibrary: 'hugeicons', font: 'figtree' }),
  stylePreset('lyra', 'Phosphor / JetBrains Mono', { iconLibrary: 'phosphor', font: 'jetbrains-mono' }),
  stylePreset('mira', 'Hugeicons / Inter', { iconLibrary: 'hugeicons' }),
  stylePreset('luma', 'Lucide / Inter', {}),
  stylePreset('sera', 'Lucide / Noto Sans + Playfair Display', {
    baseColor: 'taupe',
    theme: 'taupe',
    chartColor: 'taupe',
    font: 'noto-sans',
    fontHeading: 'playfair-display',
  }),
  stylePreset('rhea', 'Lucide / Inter', {}),
]

function stylePreset(style: PresetStyle, description: string, choices: Partial<PresetConfig>) {
  let title = styleOptions.find(({ value }) => value === style)?.label ?? style
  return { title, description, config: { ...defaultPreset, style, ...choices } }
}

const base62 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

/** Writes a preset as a version b code, such as `b0` for the default preset. */
export function encodePreset(config: PresetConfig): string {
  let bits = 0
  let offset = 0
  for (let field of fieldsV2) {
    let index = field.values.indexOf(config[field.key])
    if (index === -1) throw new Error(`${field.key} "${config[field.key]}" has no place in a preset code.`)
    bits += index * 2 ** offset
    offset += field.bits
  }

  let digits = ''
  do {
    digits = base62[bits % 62] + digits
    bits = Math.floor(bits / 62)
  } while (bits > 0)
  return presetCodeVersion + digits
}

/** Why input didn't become a preset. Nothing of the input applies. */
export type PresetFailure =
  | { kind: 'empty'; message: string }
  | { kind: 'malformed-code'; code: string; message: string }
  | { kind: 'unknown-value'; field: PresetField; value: string; message: string }
  | { kind: 'unsupported-value'; field: PresetField; value: string; message: string }
  | { kind: 'incompatible-value'; field: 'theme' | 'chartColor'; value: string; baseColor: string; message: string }

/** A change the source rules made to a valid input, such as a bold accent on a translucent menu. */
export interface PresetAdjustment {
  field: PresetField
  from: string
  to: string
  reason: string
}

export type PresetResult =
  | { ok: true; config: PresetConfig; code: string; adjustments: PresetAdjustment[] }
  | { ok: false; failure: PresetFailure }

type Fields = Partial<Record<PresetField, string>>

const fail = (failure: PresetFailure): PresetResult => ({ ok: false, failure })

function malformed(code: string, problem: string): PresetResult {
  return fail({ kind: 'malformed-code', code, message: `"${code}" isn't a preset code: ${problem}.` })
}

/** Reads a code's choices, or why it isn't a code. A value no picker offers stays in, for the checks to name. */
function decodeFields(code: string): { fields: Fields } | { failure: PresetResult } {
  let fields = codeVersions[code[0]]
  if (!fields) return { failure: malformed(code, 'it must start with a or b, a version shadcn/create writes') }
  if (code.length < 2 || code.length > 10) {
    return { failure: malformed(code, 'it must be a version letter and 1 to 9 base62 digits') }
  }

  let bits = 0
  for (let digit of code.slice(1)) {
    let value = base62.indexOf(digit)
    if (value === -1) return { failure: malformed(code, `"${digit}" isn't a base62 digit`) }
    bits = bits * 62 + value
  }

  let width = fields.reduce((sum, field) => sum + field.bits, 0)
  if (bits >= 2 ** width) return { failure: malformed(code, `it holds more than the ${width} bits its version has`) }

  let decoded: Fields = {}
  let offset = 0
  for (let field of fields) {
    let index = Math.floor(bits / 2 ** offset) % 2 ** field.bits
    let value = field.values[index]
    if (value === undefined) {
      return { failure: malformed(code, `its ${field.key} is number ${index}, which names no ${field.key}`) }
    }
    decoded[field.key] = value
    offset += field.bits
  }
  return { fields: decoded }
}

function checkValue(field: PresetField, value: string): PresetFailure | undefined {
  if (fieldOptions[field].includes(value)) return undefined
  let encodable: readonly string[] =
    field === 'baseColor'
      ? presetCodeValues.baseColor
      : field === 'theme' || field === 'chartColor'
        ? presetCodeValues.theme
        : []
  if (encodable.includes(value)) {
    return {
      kind: 'unsupported-value',
      field,
      value,
      message: `${field} "${value}" is in shadcn's code format, but shadcn/create offers no palette for it.`,
    }
  }
  return {
    kind: 'unknown-value',
    field,
    value,
    message: `${field} "${value}" isn't one of: ${fieldOptions[field].join(', ')}.`,
  }
}

function incompatible(field: 'theme' | 'chartColor', config: PresetConfig): PresetFailure | undefined {
  let value = config[field]
  if (themesForBaseColor(config.baseColor).includes(value)) return undefined
  return {
    kind: 'incompatible-value',
    field,
    value,
    baseColor: config.baseColor,
    message: `${field} "${value}" isn't available with base color "${config.baseColor}": only its own gray or a color is.`,
  }
}

/** The radius a style allows: Lyra and Sera have none, and Rhea takes its default for large, as shadcn/create's editor sets it. */
export function styleRadius({ style, radius }: Pick<PresetConfig, 'style' | 'radius'>): PresetRadius {
  if (style === 'lyra' || style === 'sera') return 'none'
  if (style === 'rhea' && radius === 'large') return 'default'
  return radius
}

const isTranslucent = (menuColor: PresetMenuColor) => menuColor.endsWith('-translucent')

/**
 * The rules shadcn/create applies to every preset it reads: a heading font
 * that matches the body is stored as inherit, and a translucent menu takes
 * the subtle accent. A picker's change also applies the style's radius:
 * Lyra and Sera have none, and Rhea has no large one.
 */
function applyRules(
  config: PresetConfig,
  { withStyleRadius }: { withStyleRadius: boolean },
): { config: PresetConfig; adjustments: PresetAdjustment[] } {
  let adjustments: PresetAdjustment[] = []
  let next = { ...config }
  let set = <Field extends PresetField>(field: Field, to: PresetConfig[Field], reason: string) => {
    if (next[field] === to) return
    adjustments.push({ field, from: next[field], to, reason })
    next[field] = to
  }

  if (next.fontHeading === next.font) set('fontHeading', 'inherit', 'The heading font is the body font.')
  if (isTranslucent(next.menuColor)) set('menuAccent', 'subtle', 'A translucent menu takes the subtle accent.')
  if (withStyleRadius) {
    let radius = styleRadius(next)
    if (radius !== next.radius) set('radius', radius, `The ${next.style} style has no ${next.radius} radius.`)
  }

  return { config: next, adjustments }
}

/** The one check every input passes: known, supported and compatible values, then the rules of reading. */
/** The first value that's unknown or unsupported, in the order of presetFields. */
function checkValues(fields: Fields): PresetFailure | undefined {
  for (let field of presetFields) {
    let value = fields[field]
    if (value === undefined) continue
    let failure = checkValue(field, value)
    if (failure) return failure
  }
  return undefined
}

function validate(fields: Fields): PresetResult {
  let unknown = checkValues(fields)
  if (unknown) return fail(unknown)

  let config = { ...defaultPreset, ...fields } as PresetConfig
  let failure = incompatible('theme', config) ?? incompatible('chartColor', config)
  if (failure) return fail(failure)

  let ruled = applyRules(config, { withStyleRadius: false })
  return { ok: true, config: ruled.config, code: encodePreset(ruled.config), adjustments: ruled.adjustments }
}

/** Reads a code's choices. A version a code takes the chart color its palette used before version b. */
function codeFields(code: string): { fields: Fields } | { failure: PresetResult } {
  let decoded = decodeFields(code)
  if ('failure' in decoded) return decoded

  let fields = decoded.fields
  if (code[0] === 'a' && fields.theme !== undefined) {
    fields.chartColor = legacyChartColors[fields.theme as PresetTheme] ?? fields.theme
    fields.fontHeading = 'inherit'
  }
  return { fields }
}

/**
 * A code's choices as it holds them, before the checks and rules, or
 * undefined when it isn't a code. The editor's shuffle reads upstream's
 * curated codes with it and applies them with updatePreset().
 */
export function decodePresetCode(code: string): Partial<Record<PresetField, string>> | undefined {
  let read = codeFields(code)
  return 'failure' in read ? undefined : read.fields
}

/** Parses a preset code, such as `b0`, or shadcn's earlier `a0`. */
export function parsePresetCode(code: string): PresetResult {
  let read = codeFields(code)
  return 'failure' in read ? read.failure : validate(read.fields)
}

const presetFlag = /^--preset(?:\s+|=)(\S+)$/i

/** Parses pasted text or a command-line value: a code, or `--preset <code>` as shadcn/create's command shows it. */
export function parsePresetText(text: string): PresetResult {
  let input = text.trim()
  if (!input) return fail({ kind: 'empty', message: 'Paste a preset code, such as b0.' })

  return parsePresetCode(presetFlag.exec(input)?.[1] ?? input)
}

/** The URL parameters a preset reads. Every other parameter, such as the canvas or the color mode, is the editor's. */
export const presetParams = ['preset', ...presetFields] as const

/** The default theme where the base gray offers it, or else the base's own gray. */
function defaultThemeFor(baseColor: string | undefined): string {
  let base = baseColorOptions.find((option) => option.value === baseColor)?.value ?? defaultPreset.baseColor
  return themesForBaseColor(base).includes(defaultPreset.theme) ? defaultPreset.theme : base
}

/**
 * Parses shadcn/create's URL state. With `preset`, the code's choices apply,
 * and an explicit `fontHeading` or `chartColor` overrides them, as upstream's
 * share links do. Every other field the URL names must still be a known,
 * supported value, or the URL fails. Without it, each named field applies over the defaults, a
 * missing theme is one the named base gray offers, and a missing chart color follows the theme,
 * so `?baseColor=stone` opens Stone throughout. A theme or chart color the URL names against its
 * base gray still fails. `base` names shadcn's component library, which RemixCN replaces, so it's ignored.
 */
export function parsePresetSearchParams(params: Pick<URLSearchParams, 'get'>): PresetResult {
  let code = params.get('preset')
  let explicit: Fields = {}
  for (let field of presetFields) {
    let value = params.get(field)
    if (value !== null) explicit[field] = value
  }

  if (code === null) {
    let theme = explicit.theme ?? defaultThemeFor(explicit.baseColor)
    return validate({ ...explicit, theme, chartColor: explicit.chartColor ?? theme })
  }

  let read = codeFields(code)
  if ('failure' in read) return read.failure
  let unknown = checkValues(explicit)
  if (unknown) return fail(unknown)

  let overrides: Fields = {}
  if (explicit.fontHeading !== undefined) overrides.fontHeading = explicit.fontHeading
  if (explicit.chartColor !== undefined) overrides.chartColor = explicit.chartColor
  return validate({ ...read.fields, ...overrides })
}

/**
 * The editor's documented fallback for URL state: a URL that doesn't parse
 * changes nothing. It keeps the preset the editor had, or the default on a
 * first visit, and says why.
 */
export function presetFromSearchParams(
  params: Pick<URLSearchParams, 'get'>,
  current: PresetConfig = defaultPreset,
): { config: PresetConfig; code: string; adjustments: PresetAdjustment[]; failure?: PresetFailure } {
  let result = parsePresetSearchParams(params)
  if (result.ok) return { config: result.config, code: result.code, adjustments: result.adjustments }

  return { config: current, code: encodePreset(current), adjustments: [], failure: result.failure }
}

/**
 * Applies a picker's change as shadcn/create does: a new base gray moves a
 * theme or chart color it doesn't offer to its own gray, and the source rules
 * apply. A field the change leaves undefined keeps its current value, as an
 * omitted one does. A value outside the catalog fails and changes nothing.
 */
export function updatePreset(current: PresetConfig, changes: Partial<Record<PresetField, string>>): PresetResult {
  let unknown = checkValues(changes)
  if (unknown) return fail(unknown)

  let given = Object.fromEntries(Object.entries(changes).filter(([, value]) => value !== undefined))
  let config = { ...current, ...given } as PresetConfig
  let adjustments: PresetAdjustment[] = []
  for (let field of ['theme', 'chartColor'] as const) {
    if (!incompatible(field, config)) continue
    adjustments.push({
      field,
      from: config[field],
      to: config.baseColor,
      reason: `Base color ${config.baseColor} doesn't offer ${config[field]}.`,
    })
    config = { ...config, [field]: config.baseColor }
  }

  let ruled = applyRules(config, { withStyleRadius: true })
  return {
    ok: true,
    config: ruled.config,
    code: encodePreset(ruled.config),
    adjustments: [...adjustments, ...ruled.adjustments],
  }
}
