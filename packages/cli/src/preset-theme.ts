// Resolves a preset to what a RemixCN app shows: its style, icon library and
// fonts, and its light and dark tokens. The tokens are shadcn's, from the base
// gray, theme, chart color, menu accent and radius, as upstream's
// buildRegistryTheme() merges them. Readers who ask for more contrast get the
// nearest ones that keep RemixCN's contrast contract.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) at the commit
// SOURCES.md pins: apps/v4/registry/config.ts and the create page's provider.
// Browser-safe: it imports only its own modules.
import { formatOklch, oklchToRgba, paintedContrast, readOklch } from './color.ts'
import type { Oklch, Rgba } from './color.ts'
import { presetFontStack } from './preset-fonts.ts'
import { palettes } from './preset-palettes.ts'
import {
  encodePreset,
  fontOptions,
  iconLibraryOptions,
  menuColorOptions,
  radiusOptions,
  styleOptions,
  styleRadius,
} from './preset.ts'
import type { PresetConfig, PresetRadius } from './preset.ts'

export type Scheme = 'light' | 'dark'
export type Tokens = Record<string, string>

const schemes = ['light', 'dark'] as const

/** shadcn's tokens for a preset, as its buildThemeForPreset() writes them: the radius sits with the light ones. */
export interface ShadcnTokens {
  light: Tokens
  dark: Tokens
}

const defaultRadius = '0.625rem'
const chartTokens = ['chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5']

function palette(name: string) {
  let found = Object.hasOwn(palettes, name) ? palettes[name] : undefined
  if (!found) throw new Error(`No palette is named ${name}.`)
  return found
}

/** Merges a preset's palettes as shadcn does: base gray, then theme, then the chart color's charts and the menu accent. */
export function shadcnTokens(
  config: Pick<PresetConfig, 'baseColor' | 'theme' | 'chartColor' | 'menuAccent' | 'radius'>,
): ShadcnTokens {
  let [base, theme, chart] = [palette(config.baseColor), palette(config.theme), palette(config.chartColor)]
  let merge = (scheme: Scheme): Tokens => {
    let tokens: Tokens = { ...base[scheme], ...theme[scheme] }
    for (let token of chartTokens) if (chart[scheme][token]) tokens[token] = chart[scheme][token]
    if (config.menuAccent === 'bold') {
      tokens.accent = tokens.primary
      tokens['accent-foreground'] = tokens['primary-foreground']
    }
    return tokens
  }

  let light = merge('light')
  let size = radiusOptions.find(({ value }) => value === config.radius)?.size
  return { light: { ...light, radius: size ?? light.radius ?? defaultRadius }, dark: merge('dark') }
}

/**
 * A surface a token sits on: a token's own color, or a token's color at an
 * opacity over another, as a filled control's hover paints
 * `color-mix(in oklab, var(--primary) 80%, transparent)` over the page or a
 * card, and a card's footer paints `--muted` at 50% over its card.
 */
export type Surface = string | { token: string; opacity: number; over: string }

/** A rule of RemixCN's contrast contract (registry/lib/theme.test.ts): one token against the surfaces it sits on. */
interface ContrastRule {
  token: string
  against: Surface[]
  minimum: number
  /**
   * The surface token that moves when no color of the token passes, such as
   * the primary fill under its foreground: to the nearest lightness that keeps
   * the rules it already met.
   */
  moves?: string
}

const text = (token: string, ...against: Surface[]): ContrastRule => ({ token, against, minimum: 4.5 })
const boundary = (token: string, ...against: Surface[]): ContrastRule => ({ token, against, minimum: 3 })
const hovered = (token: string, over: string): Surface => ({ token, opacity: 0.8, over })
const cardFooter: Surface = { token: 'muted', opacity: 0.5, over: 'card' }

// WCAG 2.2 AA: 4.5:1 for text (1.4.3), 3:1 for focus rings and control
// borders (1.4.11). The primary color is text too, since Button's and Badge's
// link variants write with it on the page, on cards (#1026) and on card
// footers (#1421), and its foreground stays readable on the translucent fill
// Button, Badge and Bubble hover with. A surface comes before the text on it.
export const contrastRules: readonly ContrastRule[] = [
  text('foreground', 'background'),
  text('card-foreground', 'card'),
  text('popover-foreground', 'popover'),
  text('primary', 'background', 'card', cardFooter),
  {
    ...text('primary-foreground', 'primary', hovered('primary', 'background'), hovered('primary', 'card')),
    moves: 'primary',
  },
  text('secondary-foreground', 'secondary'),
  text('muted-foreground', 'muted', 'background', 'card'),
  text('accent-foreground', 'accent'),
  text('destructive', 'background', 'card', 'muted'),
  boundary('ring', 'background', 'card', 'muted'),
  boundary('input', 'background', 'card', 'muted'),
  text('sidebar-foreground', 'sidebar'),
  boundary('sidebar-ring', 'sidebar'),
  text('sidebar-primary-foreground', 'sidebar-primary'),
  text('sidebar-accent-foreground', 'sidebar-accent'),
]

/** The colors a surface paints, bottom first, each with its opacity. */
export function surfaceLayers(tokens: Tokens, surface: Surface): { color: string; opacity: number }[] {
  if (typeof surface === 'string') return [{ color: tokens[surface], opacity: 1 }]
  return [
    { color: tokens[surface.over], opacity: 1 },
    { color: tokens[surface.token], opacity: surface.opacity },
  ]
}

/** A surface as a rule's reason names it, such as `--primary at 80% on --card`. */
export function surfaceName(surface: Surface) {
  return typeof surface === 'string'
    ? `--${surface}`
    : `--${surface.token} at ${surface.opacity * 100}% on --${surface.over}`
}

/**
 * The colors a surface may paint. A token's own color is one. A translucent
 * layer blends 8-bit colors, and engines round each color and each blended
 * term on its own (Firefox painted a channel of 139 at 80% over 9 as 112, not
 * 113), so a composite is every value rounded down, then every value rounded up.
 */
function paintSurface(tokens: Tokens, surface: Surface): Rgba[] {
  let layers = surfaceLayers(tokens, surface).map(({ color, opacity }) => ({
    rgba: oklchToRgba(readOklch(color)),
    opacity,
  }))
  if (layers.length === 1) return [{ ...layers[0]!.rgba, alpha: 1 }]
  return [Math.floor, Math.ceil].map((round) => {
    let bytes = (value: number) => round(Number(value.toFixed(6)))
    let painted = { r: 0, g: 0, b: 0 }
    for (let [index, { rgba, opacity }] of layers.entries()) {
      let alpha = index === 0 ? 1 : rgba.alpha * opacity
      let mix = (top: number, bottom: number) =>
        Math.min(255, bytes(bytes(top * 255) * alpha) + bytes(bottom * (1 - alpha)))
      painted = { r: mix(rgba.r, painted.r), g: mix(rgba.g, painted.g), b: mix(rgba.b, painted.b) }
    }
    return { r: painted.r / 255, g: painted.g / 255, b: painted.b / 255, alpha: 1 }
  })
}

/** A token more contrast changes from shadcn's value to meet a contrast rule, or to keep a bold accent on the primary color. */
export interface TokenAdjustment {
  scheme: Scheme
  token: string
  from: string
  to: string
  reason: string
}

function passes(color: Oklch, surfaces: Rgba[], minimum: number) {
  let rgba = oklchToRgba(color)
  return surfaces.every((surface) => paintedContrast(rgba, surface) >= minimum)
}

const written = (candidate: Oklch) => readOklch(formatOklch(candidate))

/** Each lightness of a color, as the token will be written, nearest first, a thousandth at a time. Hue and chroma stay. */
function* byLightness(color: Oklch): Generator<Oklch> {
  let start = Math.round(color.l * 1000)
  for (let distance = 0; distance <= 1000; distance++) {
    for (let l of distance === 0 ? [start] : [start - distance, start + distance]) {
      if (l >= 0 && l <= 1000) yield written({ ...color, l: l / 1000, alpha: 1 })
    }
  }
}

/**
 * The nearest color that meets the rule, as the token will be written: a
 * translucent token first grows more opaque, a percent at a time, then the
 * lightness moves the least distance up or down, a thousandth at a time. Hue
 * and chroma stay.
 */
function nearestPassing(color: Oklch, surfaces: Rgba[], minimum: number): Oklch | undefined {
  for (let percent = Math.round(color.alpha * 100) + 1; percent < 100; percent++) {
    let candidate = written({ ...color, alpha: percent / 100 })
    if (passes(candidate, surfaces, minimum)) return candidate
  }
  for (let candidate of byLightness(color)) if (passes(candidate, surfaces, minimum)) return candidate
  return undefined
}

/** A contract with other rules for some tokens, each in its token's place. */
const withRules = (rules: readonly ContrastRule[], ...replaced: ContrastRule[]): readonly ContrastRule[] =>
  rules.map((rule) => replaced.find(({ token }) => token === rule.token) ?? rule)

/** The contract before the primary color had to read on card footers (#1421): preset.css files from then hold its tokens. */
const beforeFooterRules = withRules(contrastRules, text('primary', 'background', 'card'))

/** The contract before the primary color had to read as text at all (#1026). */
const beforeLinkTextRules = withRules(
  beforeFooterRules,
  boundary('primary', 'background'),
  text('primary-foreground', 'primary'),
)

function keepContrast(
  tokens: Tokens,
  scheme: Scheme,
  bold: boolean,
  rules: readonly ContrastRule[],
): TokenAdjustment[] {
  let adjustments: TokenAdjustment[] = []
  let change = (token: string, to: string, reason: string) => {
    adjustments.push({ scheme, token, from: tokens[token], to, reason })
    tokens[token] = to
  }
  let reasonOf = (rule: ContrastRule) => `${rule.minimum}:1 on ${rule.against.map(surfaceName).join(', ')}`
  let surfacesOf = (rule: ContrastRule, on: Tokens = tokens) =>
    rule.against.flatMap((surface) => paintSurface(on, surface))

  for (let [index, rule] of rules.entries()) {
    if (bold && rule.token === 'accent-foreground') {
      for (let [token, source] of [
        ['accent', 'primary'],
        ['accent-foreground', 'primary-foreground'],
      ]) {
        if (tokens[token] !== tokens[source]) change(token, tokens[source], `A bold accent is the ${source} color.`)
      }
    }

    let color = readOklch(tokens[rule.token])
    if (passes(color, surfacesOf(rule), rule.minimum)) continue

    let fixed = nearestPassing(color, surfacesOf(rule), rule.minimum)
    if (!fixed && rule.moves) {
      let moved = rule.moves
      let kept = rules.slice(0, index).filter((earlier) => earlier.token === moved)
      let [darkest, lightest] = [0, 1].map((l) => written({ ...color, l, alpha: 1 }))
      // The token keeps its side, light or dark, where a move allows it, and turns only where none does.
      let sides = color.l >= 0.5 ? [[lightest], [darkest, lightest]] : [[darkest], [darkest, lightest]]
      search: for (let ends of sides) {
        for (let candidate of byLightness(readOklch(tokens[moved]))) {
          let trial = { ...tokens, [moved]: formatOklch(candidate) }
          if (!kept.every((earlier) => passes(candidate, surfacesOf(earlier, trial), earlier.minimum))) continue
          let surfaces = surfacesOf(rule, trial)
          if (!ends.some((end) => passes(end, surfaces, rule.minimum))) continue
          change(moved, formatOklch(candidate), `${reasonOf(rule)} for its --${rule.token}`)
          fixed = nearestPassing(color, surfaces, rule.minimum)
          break search
        }
      }
    }
    if (!fixed) throw new Error(`No ${scheme} --${rule.token} reaches ${reasonOf(rule)}.`)
    change(rule.token, formatOklch(fixed), reasonOf(rule))
  }
  return adjustments
}

export interface ResolvedPreset {
  config: PresetConfig
  code: string
  style: (typeof styleOptions)[number]
  iconLibrary: (typeof iconLibraryOptions)[number]
  menu: (typeof menuColorOptions)[number] & { accent: PresetConfig['menuAccent'] }
  fonts: { body: (typeof fontOptions)[number]; heading: (typeof fontOptions)[number]; headingInherits: boolean }
  /** The radius the style allows, which may differ from the chosen one. */
  radius: PresetRadius
  /**
   * The colors for each scheme, and the tokens both share: the radius, the
   * body font's variable and `font-heading`, as shadcn's base and font items
   * set them.
   */
  tokens: { light: Tokens; dark: Tokens; shared: Tokens }
  /** The colors for each scheme once the reader asks for more contrast, which keep `contrastRules`. */
  contrast: { light: Tokens; dark: Tokens }
  /** Every color `contrast` changes from shadcn's, and why. */
  adjustments: TokenAdjustment[]
}

function option<Option extends { value: string }>(options: readonly Option[], value: string): Option {
  let found = options.find((candidate) => candidate.value === value)
  if (!found) throw new Error(`"${value}" isn't a choice.`)
  return found
}

/** Resolves a valid preset, such as a parse result's config, to its style, fonts, icons and tokens. */
export function resolvePreset(config: PresetConfig): ResolvedPreset {
  return resolveWith(config, contrastRules)
}

function resolveWith(config: PresetConfig, rules: readonly ContrastRule[]): ResolvedPreset {
  let radius = styleRadius(config)
  let { light, dark } = shadcnTokens({ ...config, radius })
  let { radius: size, ...lightColors } = light
  let bold = config.menuAccent === 'bold'
  let contrast = { light: { ...lightColors }, dark: { ...dark } }
  let adjustments = schemes.flatMap((scheme) => keepContrast(contrast[scheme], scheme, bold, rules))

  let body = option(fontOptions, config.font)
  let headingInherits = config.fontHeading === 'inherit' || config.fontHeading === config.font
  let heading = headingInherits ? body : option(fontOptions, config.fontHeading)

  return {
    config,
    code: encodePreset(config),
    style: option(styleOptions, config.style),
    iconLibrary: option(iconLibraryOptions, config.iconLibrary),
    menu: { ...option(menuColorOptions, config.menuColor), accent: config.menuAccent },
    fonts: { body, heading, headingInherits },
    radius,
    tokens: {
      light: lightColors,
      dark,
      shared: {
        radius: size,
        [body.variable.slice(2)]: body.family,
        'font-heading': headingInherits ? `var(${body.variable})` : heading.family,
      },
    },
    contrast,
    adjustments,
  }
}

/**
 * The parts of a preset an install applies: the component family (the style
 * and its icon library), the theme (colors, radius and menu) and the fonts,
 * as shadcn's apply --only splits them.
 */
export const presetParts = ['style', 'theme', 'font'] as const
export type PresetPart = (typeof presetParts)[number]

/** The choices each part carries. */
export const partFields = {
  style: ['style', 'iconLibrary'],
  theme: ['baseColor', 'theme', 'chartColor', 'radius', 'menuColor', 'menuAccent'],
  font: ['font', 'fontHeading'],
} as const satisfies Record<PresetPart, readonly (keyof PresetConfig)[]>

/**
 * The parts whose surface the menu choice paints: every menu and list that
 * opens over the page, as upstream marks them with cn-menu-target.
 */
export const menuSurfaces = [
  'dropdown-menu-content',
  'dropdown-menu-sub-content',
  'context-menu-content',
  'context-menu-sub-content',
  'menubar-content',
  'menubar-sub-content',
  'select-content',
  'combobox-content',
  'navigation-menu-content',
]

const menuSelector = `:is(${menuSurfaces.map((slot) => `[data-slot="${slot}"]`).join(', ')})`

/**
 * The stylesheet of a resolved preset, which the Create preview applies and
 * remixcn installs as preset.css. Every color is `light-dark(light, dark)`,
 * as the theme writes them, so the scheme picks it, and the colors more
 * contrast changes follow in a media query, as in the theme. The tokens sit in the
 * base layer after the theme's, so they replace its values, while an app's
 * own tokens in `@layer app`, as the Theming guide shows them, still win.
 * The body font sets `--font-sans`, which the theme's text reads, as
 * upstream's preview does, and `--font-heading` sets the headings in the
 * base layer, under any component's own font. Each names the font's local face, then the system
 * stack of its type, which shows while the face loads or where it lacks a
 * glyph. An inverted menu takes the dark scheme, and a
 * translucent one lets the page show through, blurred. `parts` limits it to
 * the theme or the fonts; the style part has no CSS of its own.
 */
export function presetStyleSheet(resolved: ResolvedPreset, parts: readonly PresetPart[] = presetParts): string {
  return styleSheet(resolved, parts)
}

/**
 * The stylesheets earlier remixcn versions wrote for the same preset, newest
 * first. Each held the colors of its contrast contract for every reader:
 * today's, the one before the primary color had to read on card footers, and
 * the one before it had to read as text at all. Before the tokens moved into
 * the base layer, they sat in a plain `:root` rule. An install replaces one of
 * them as its own output.
 */
export function earlierPresetStyleSheets(
  resolved: ResolvedPreset,
  parts: readonly PresetPart[] = presetParts,
): string[] {
  let beforeFooter = resolveWith(resolved.config, beforeFooterRules)
  let beforeLinkText = resolveWith(resolved.config, beforeLinkTextRules)
  let current = styleSheet(resolved, parts)
  let sheets = new Set([
    styleSheet(forEveryReader(resolved), parts),
    styleSheet(forEveryReader(beforeFooter), parts),
    styleSheet(forEveryReader(beforeLinkText), parts),
    styleSheet(forEveryReader(beforeLinkText), parts, false),
  ])
  return [...sheets].filter((sheet) => sheet !== current)
}

/** A preset whose colors keep the contrast contract without being asked, as they did before `prefers-contrast` decided. */
const forEveryReader = (resolved: ResolvedPreset): ResolvedPreset => ({
  ...resolved,
  tokens: { ...resolved.tokens, ...resolved.contrast },
})

function styleSheet(resolved: ResolvedPreset, parts: readonly PresetPart[], layered = true): string {
  let theme = parts.includes('theme')
  let font = parts.includes('font')
  let { tokens: defaults, contrast } = resolved
  let { shared } = defaults
  let declare = (token: string, { light, dark }: Record<Scheme, Tokens>) =>
    `--${token}: light-dark(${light[token]}, ${dark[token] ?? light[token]});`
  let names = Object.keys(defaults.light)
  let colors = names.map((token) => declare(token, defaults))
  let stronger = names
    .filter((token) => schemes.some((scheme) => contrast[scheme][token] !== defaults[scheme][token]))
    .map((token) => declare(token, contrast))
  let lines = [
    ...(theme ? colors : []),
    ...(theme && shared.radius ? [`--radius: ${shared.radius};`] : []),
    ...(font
      ? [
          `--font-sans: ${presetFontStack(resolved.fonts.body.value)};`,
          `--font-heading: ${presetFontStack(resolved.fonts.heading.value)};`,
        ]
      : []),
  ]
  let indent = (text: string) => text.replace(/^(?=.)/gm, '  ')
  let root = (declarations: string[]) => `:root {\n${indent(declarations.join('\n'))}\n}`
  let tokens = lines.length > 0 ? [root(lines)] : []
  if (theme && stronger.length > 0) {
    tokens.push(`@media (prefers-contrast: more) {\n${indent(root(stronger))}\n}`)
  }
  let headings = font ? [':is(h1, h2, h3, h4, h5, h6) {\n  font-family: var(--font-heading);\n}'] : []
  let rules = layered
    ? [...tokens, ...headings].length > 0
      ? [`@layer base {\n${indent([...tokens, ...headings].join('\n\n'))}\n}`]
      : []
    : [...tokens, ...headings.map((rule) => `@layer base {\n${indent(rule)}\n}`)]
  if (theme && resolved.menu.color === 'inverted') rules.push(`${menuSelector} {\n  color-scheme: dark;\n}`)
  if (theme && resolved.menu.surface === 'translucent') {
    rules.push(
      `${menuSelector} {\n  background-color: color-mix(in oklab, var(--popover) 72%, transparent);\n  backdrop-filter: blur(24px) saturate(1.5);\n}`,
    )
  }
  return `${rules.join('\n')}\n`
}

/** The modes Get Code offers an existing project: the full preset, or only its theme or fonts. */
export const applyModes = ['full', 'theme', 'font'] as const
export type ApplyMode = (typeof applyModes)[number]

/**
 * The remixcn commands that install a preset, without the package runner
 * that starts them: `init` sets up a Remix 3 app in it, and `apply` brings
 * an app remixcn set up to it, whole or only its theme or fonts.
 */
export function presetCommands(code: string): { init: string; apply: Record<ApplyMode, string> } {
  return {
    init: `init --preset ${code}`,
    apply: {
      full: `apply --preset ${code}`,
      theme: `apply --preset ${code} --only theme`,
      font: `apply --preset ${code} --only font`,
    },
  }
}
