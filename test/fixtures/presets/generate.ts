// Writes shadcn.json from the pinned commit of a shadcn/ui clone, by running
// upstream's own preset encoder and theme builder. It reads each file from
// that commit's Git tree, so the checked-out branch and edits in the working
// files change nothing.
// Usage: node test/fixtures/presets/generate.ts <shadcn/ui clone>
//
// The commit holds packages/registry/src/preset/preset.ts,
// packages/registry/src/icons/libraries.ts, apps/v4/registry/{themes,base-colors,
// config,styles}.ts(x), apps/v4/lib/font-definitions.ts and
// apps/v4/app/(app)/(create)/{lib/fonts.ts,components/menu-picker.tsx}.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const commit = 'c1ead5c92572ce6e95dc7bb3221feaf2b3aa59a7'
const clone = process.argv[2]
if (!clone) throw new Error('Pass the path of a shadcn/ui clone.')

let git = (...args: string[]) =>
  execFileSync('git', ['-C', clone, ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
try {
  git('cat-file', '-e', `${commit}^{commit}`)
} catch {
  throw new Error(`The clone doesn't have ${commit}. Fetch it first.`)
}

let read = (path: string) => git('show', `${commit}:${path}`)
let scratch = mkdtempSync(join(tmpdir(), 'remixcn-presets-'))

/** Copies an upstream module without its imports, so Node can run it alone. */
function copy(name: string, text: string, prefix = '') {
  let file = join(scratch, name)
  writeFileSync(file, prefix + text.replace(/^import[\s\S]*?from\s+"[^"]+"\n/gm, ''))
  return pathToFileURL(file).href
}

/** The text of a top-level declaration, from its first line to the next top-level one. */
function declaration(text: string, start: string) {
  let from = text.indexOf(start)
  if (from === -1) throw new Error(`${start} is missing`)
  let rest = text.slice(from + start.length)
  let end = rest.search(/\n(export |const |function |type )/)
  return start + (end === -1 ? rest : rest.slice(0, end)) + '\n'
}

try {
  let preset = await import(copy('preset.ts', read('packages/registry/src/preset/preset.ts')))
  let { iconLibraries } = await import(copy('icons.ts', read('packages/registry/src/icons/libraries.ts')))
  let { THEMES } = await import(copy('themes.ts', read('apps/v4/registry/themes.ts')))
  let { FONT_DEFINITIONS } = await import(copy('font-definitions.ts', read('apps/v4/lib/font-definitions.ts')))

  let config = read('apps/v4/registry/config.ts')
  let builder = await import(
    copy(
      'config.ts',
      [
        read('apps/v4/registry/base-colors.ts').replace(/^import.*\n/m, ''),
        'const DEFAULT_RADIUS_VALUE = "0.625rem"',
        declaration(config, 'export const MENU_ACCENTS'),
        declaration(config, 'export const MENU_COLORS'),
        declaration(config, 'export const RADII'),
        declaration(config, 'export function getThemesForBaseColor'),
        declaration(config, 'export function getTheme('),
        declaration(config, 'export function getBaseColor'),
        declaration(config, 'export function buildRegistryTheme'),
        declaration(config, 'export function buildThemeForPreset'),
      ].join('\n'),
      'import { THEMES } from "./themes.ts"\nconst registryItemSchema = { parse: (item) => item }\n',
    )
  )

  let createFonts = read('apps/v4/app/(app)/(create)/lib/fonts.ts')
  let fontOrder = [...createFonts.matchAll(/createFontOption\("([^"]+)"\)/g)].map((match) => match[1])
  let styles = [
    ...read('apps/v4/registry/styles.tsx').matchAll(/name: "([^"]+)",\s+title: "([^"]+)",\s+description: "([^"]+)"/g),
  ].map(([, value, label, description]) => ({ value, label, description }))
  let menuOptions = [
    ...read('apps/v4/app/(app)/(create)/components/menu-picker.tsx').matchAll(
      /\{ value: "([^"]+)", label: "([^"]+)" \}/g,
    ),
  ].map(([, value, label]) => ({ value, label }))

  let option = (theme: { name: string; title: string }) => ({ value: theme.name, label: theme.title })
  let fontDefinition = (name: string) => FONT_DEFINITIONS.find((font: { name: string }) => font.name === name)

  let pickers = {
    style: styles,
    baseColor: builder.BASE_COLORS.map(option),
    theme: THEMES.map(option),
    themesForBaseColor: Object.fromEntries(
      builder.BASE_COLORS.map((base: { name: string }) => [
        base.name,
        builder.getThemesForBaseColor(base.name).map((theme: { name: string }) => theme.name),
      ]),
    ),
    font: fontOrder.map((name) => {
      let font = fontDefinition(name)
      return {
        value: font.name,
        label: font.title,
        type: font.type,
        family: font.family,
        variable: font.registryVariable,
      }
    }),
    iconLibrary: Object.values(iconLibraries).map((library: any) => ({ value: library.name, label: library.title })),
    radius: builder.RADII.map((radius: any) => ({ value: radius.name, label: radius.label, size: radius.value })),
    menuColor: menuOptions,
    menuAccent: builder.MENU_ACCENTS.map((accent: any) => ({ value: accent.value, label: accent.label })),
  }

  let defaults = read('packages/shadcn/src/preset/defaults.ts')
  let { DEFAULT_PRESETS } = await import(copy('defaults.ts', defaults.replace(/\} satisfies[\s\S]*$/, '}\n')))

  let codes = {
    styles: preset.PRESET_STYLES,
    baseColors: preset.PRESET_BASE_COLORS,
    themes: preset.PRESET_THEMES,
    chartColors: preset.PRESET_CHART_COLORS,
    iconLibraries: preset.PRESET_ICON_LIBRARIES,
    fonts: preset.PRESET_FONTS,
    fontHeadings: preset.PRESET_FONT_HEADINGS,
    radii: preset.PRESET_RADII,
    menuAccents: preset.PRESET_MENU_ACCENTS,
    menuColors: preset.PRESET_MENU_COLORS,
    v1ChartColors: preset.V1_CHART_COLOR_MAP,
    defaults: preset.DEFAULT_PRESET_CONFIG,
  }

  let configs = [
    ...Object.values(DEFAULT_PRESETS).map(
      ({ title: _title, description: _description, rtl: _rtl, ...config }: any) => config,
    ),
    {
      style: 'lyra',
      baseColor: 'zinc',
      theme: 'blue',
      chartColor: 'emerald',
      iconLibrary: 'tabler',
      font: 'jetbrains-mono',
      fontHeading: 'playfair-display',
      radius: 'large',
      menuAccent: 'bold',
      menuColor: 'inverted',
    },
    { ...preset.DEFAULT_PRESET_CONFIG, menuColor: 'default-translucent', menuAccent: 'subtle', radius: 'small' },
    { ...preset.DEFAULT_PRESET_CONFIG, menuColor: 'inverted-translucent', theme: 'rose', chartColor: 'teal' },
    { ...preset.DEFAULT_PRESET_CONFIG, style: 'mira', baseColor: 'mist', theme: 'mist', chartColor: 'violet' },
    { ...preset.DEFAULT_PRESET_CONFIG, style: 'luma', iconLibrary: 'remixicon', font: 'geist-mono' },
    { ...preset.DEFAULT_PRESET_CONFIG, style: 'rhea', fontHeading: 'instrument-serif', radius: 'medium' },
  ]
  let encoded = configs.map((config) => ({ config, code: preset.encodePreset(config) }))
  // Version a packs theme at bit 22, base color at 28 and style at 34.
  let legacyCodes = ['a0', 'a1', 'a2Lz', 'aZZZZ', `a${preset.toBase62(2 ** 22 + 2 ** 28)}`]
  legacyCodes.push(`a${preset.toBase62(7 * 2 ** 22 + 7 * 2 ** 28 + 3 * 2 ** 34)}`)
  let legacy = legacyCodes.map((code) => ({ code, config: preset.decodePreset(code) }))

  let palette = (baseColor: string, theme: string, chartColor = theme, menuAccent = 'subtle', radius = 'default') => {
    let built = builder.buildThemeForPreset({ baseColor, theme, chartColor, menuAccent, radius })
    return {
      config: { baseColor, theme, chartColor, menuAccent, radius },
      light: built.cssVars.light,
      dark: built.cssVars.dark,
    }
  }
  let bases = builder.BASE_COLORS.map((base: { name: string }) => base.name)
  let colored = THEMES.map((theme: { name: string }) => theme.name).filter((name: string) => !bases.includes(name))
  let themes = [
    ...bases.map((base: string) => palette(base, base)),
    ...colored.map((theme: string) => palette('neutral', theme)),
    palette('taupe', 'amber'),
    palette('olive', 'blue'),
    palette('mauve', 'violet'),
    palette('neutral', 'blue', 'emerald'),
    palette('neutral', 'neutral', 'rose'),
    palette('stone', 'stone', 'violet'),
    palette('mauve', 'red', 'mauve'),
    palette('zinc', 'yellow', 'cyan'),
    palette('neutral', 'neutral', 'neutral', 'bold'),
    palette('taupe', 'rose', 'taupe', 'bold'),
    palette('mist', 'mist', 'lime', 'bold'),
    ...builder.RADII.map((radius: { name: string }) => palette('neutral', 'neutral', 'neutral', 'subtle', radius.name)),
  ]

  let line = (value: unknown) => JSON.stringify(value)
  let list = (items: unknown[]) => `[\n    ${items.map(line).join(',\n    ')}\n  ]`
  let fixture = [
    '{',
    `  "source": ${line(`https://github.com/shadcn-ui/ui/tree/${commit}`)},`,
    `  "generatedBy": "test/fixtures/presets/generate.ts",`,
    `  "codes": ${line(codes)},`,
    `  "pickers": {\n${Object.entries(pickers)
      .map(([key, value]) => `    ${line(key)}: ${line(value)}`)
      .join(',\n')}\n  },`,
    `  "presets": ${line(DEFAULT_PRESETS)},`,
    `  "encoded": ${list(encoded)},`,
    `  "legacy": ${list(legacy)},`,
    `  "themes": ${list(themes)}`,
    '}',
    '',
  ].join('\n')

  writeFileSync(new URL('./shadcn.json', import.meta.url), fixture)
} finally {
  rmSync(scratch, { recursive: true, force: true })
}
