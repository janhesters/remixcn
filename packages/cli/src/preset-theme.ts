// Resolves a preset to what a RemixCN app shows: its style, icon library and
// fonts, and its light and dark tokens. The tokens start as shadcn's, from the
// base gray, theme, chart color, menu accent and radius, as upstream's
// buildRegistryTheme() merges them, and then keep RemixCN's contrast contract.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) at the commit
// SOURCES.md pins: apps/v4/registry/config.ts and the create page's provider.
// Browser-safe: it imports only its own modules.
import { formatOklch, oklchToRgba, paintedContrast, readOklch } from './color.ts'
import type { Oklch, Rgba } from './color.ts'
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

/** A rule of RemixCN's contrast contract (registry/lib/theme.test.ts): one token against the surfaces it sits on. */
interface ContrastRule {
  token: string
  against: string[]
  minimum: number
}

const text = (token: string, ...against: string[]): ContrastRule => ({ token, against, minimum: 4.5 })
const boundary = (token: string, ...against: string[]): ContrastRule => ({ token, against, minimum: 3 })

// WCAG 2.2 AA: 4.5:1 for text (1.4.3), 3:1 for focus rings, control borders
// and the primary fill (1.4.11). A surface comes before the text on it.
export const contrastRules: readonly ContrastRule[] = [
  text('foreground', 'background'),
  text('card-foreground', 'card'),
  text('popover-foreground', 'popover'),
  boundary('primary', 'background'),
  text('primary-foreground', 'primary'),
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

/** A token RemixCN changed from shadcn's value to meet a contrast rule, or to keep a bold accent on the primary color. */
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

/**
 * The nearest color that meets the rule, as the token will be written: a
 * translucent token first grows more opaque, a percent at a time, then the
 * lightness moves the least distance up or down, a thousandth at a time. Hue
 * and chroma stay.
 */
function nearestPassing(color: Oklch, surfaces: Rgba[], minimum: number): Oklch | undefined {
  let written = (candidate: Oklch) => readOklch(formatOklch(candidate))

  for (let percent = Math.round(color.alpha * 100) + 1; percent < 100; percent++) {
    let candidate = written({ ...color, alpha: percent / 100 })
    if (passes(candidate, surfaces, minimum)) return candidate
  }

  let start = Math.round(color.l * 1000)
  for (let distance = 0; distance <= 1000; distance++) {
    for (let l of [start - distance, start + distance]) {
      if (l < 0 || l > 1000) continue
      let candidate = written({ ...color, l: l / 1000, alpha: 1 })
      if (passes(candidate, surfaces, minimum)) return candidate
    }
  }
  return undefined
}

function keepContrast(tokens: Tokens, scheme: Scheme, bold: boolean): TokenAdjustment[] {
  let adjustments: TokenAdjustment[] = []
  let change = (token: string, to: string, reason: string) => {
    adjustments.push({ scheme, token, from: tokens[token], to, reason })
    tokens[token] = to
  }

  for (let rule of contrastRules) {
    if (bold && rule.token === 'accent-foreground') {
      for (let [token, source] of [
        ['accent', 'primary'],
        ['accent-foreground', 'primary-foreground'],
      ]) {
        if (tokens[token] !== tokens[source]) change(token, tokens[source], `A bold accent is the ${source} color.`)
      }
    }

    let surfaces = rule.against.map((token) => oklchToRgba(readOklch(tokens[token])))
    let color = readOklch(tokens[rule.token])
    if (passes(color, surfaces, rule.minimum)) continue

    let fixed = nearestPassing(color, surfaces, rule.minimum)
    if (!fixed) throw new Error(`No ${scheme} --${rule.token} reaches ${rule.minimum}:1 on ${rule.against.join(', ')}.`)
    change(rule.token, formatOklch(fixed), `${rule.minimum}:1 on --${rule.against.join(', --')}`)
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
  /** Every color that differs from shadcn's, and why. */
  adjustments: TokenAdjustment[]
}

function option<Option extends { value: string }>(options: readonly Option[], value: string): Option {
  let found = options.find((candidate) => candidate.value === value)
  if (!found) throw new Error(`"${value}" isn't a choice.`)
  return found
}

/** Resolves a valid preset, such as a parse result's config, to its style, fonts, icons and tokens. */
export function resolvePreset(config: PresetConfig): ResolvedPreset {
  let radius = styleRadius(config)
  let { light, dark } = shadcnTokens({ ...config, radius })
  let { radius: size, ...lightColors } = light
  let bold = config.menuAccent === 'bold'
  let adjustments = [...keepContrast(lightColors, 'light', bold), ...keepContrast(dark, 'dark', bold)]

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
    adjustments,
  }
}
