// The local font files of Create's presets (C-3685): each font picker choice's
// Latin face, unmodified from the pinned Fontsource release that shadcn/ui's
// font definitions name, with its license, and the stacks that fall back to
// the system's fonts while a face loads or lacks a glyph. Create and explicit
// preset installs load them; every other RemixCN page and install uses the
// system stacks of theme.css.
// Browser-safe: it imports only its own modules.
import { presetFontFaces } from './preset-font-faces.ts'
import { fontOptions } from './preset.ts'
import type { PresetFont } from './preset.ts'

/** A font's one face: what its @font-face rule says, and where its file and license come from. */
export interface PresetFontFace {
  font: PresetFont
  /** The family name, without quotes, such as `Inter Variable`. */
  family: string
  style: string
  /** One weight, or a variable font's range, such as `100 900`. */
  weight: string
  unicodeRange: string
  format: string
  /** The WOFF2 file, from the repository root. */
  file: string
  package: string
  version: string
  license: string
  /** The copyright notice the font file itself carries, its name table's copyright record. */
  attribution: string
  /** The release's license text, from the repository root. */
  notice: string
}

export { presetFontFaces }

/** The system stacks a face falls back to: theme.css's sans and mono stacks, and a serif stack in the same form. */
export const systemFontStacks = {
  sans: 'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  serif: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
} as const

/** A font's face. */
export function presetFontFace(font: PresetFont): PresetFontFace {
  let face = presetFontFaces.find((candidate) => candidate.font === font)
  if (!face) throw new Error(`No face is mapped for the ${font} font.`)
  return face
}

/** A font's family, then the system stack of its type, such as `'Inter Variable', ui-sans-serif, …`. */
export function presetFontStack(font: PresetFont): string {
  let option = fontOptions.find(({ value }) => value === font)
  if (!option) throw new Error(`"${font}" isn't a font choice.`)
  return `'${presetFontFace(font).family}', ${systemFontStacks[option.type]}`
}

/** An @font-face rule for each face, by default every face in the font pickers' order, with each file's URL from urlOf. */
export function presetFontFaceRules(
  urlOf: (face: PresetFontFace) => string,
  faces: readonly PresetFontFace[] = presetFontFaces,
): string {
  return faces
    .map((face) =>
      [
        `/* ${face.family}: ${face.package}@${face.version}, ${face.license}. ${face.attribution} */`,
        '@font-face {',
        `  font-family: "${face.family}";`,
        `  font-style: ${face.style};`,
        '  font-display: swap;',
        `  font-weight: ${face.weight};`,
        `  src: url("${urlOf(face)}") format("${face.format}");`,
        `  unicode-range: ${face.unicodeRange};`,
        '}',
      ].join('\n'),
    )
    .join('\n\n')
}
