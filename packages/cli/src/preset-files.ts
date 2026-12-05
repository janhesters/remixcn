// The files a preset install copies besides registry items (C-3685): the
// WOFF2 face and license of each font the preset loads, which the registry
// build serves beside its JSON under presets/fonts/, and the stylesheet of
// @font-face rules that loads them from the app. Each file must match the
// SHA-256 scripts/preset-assets.ts pinned, so a mirror can't swap one.
import { createHash } from 'node:crypto'

import { presetAssetFiles } from './preset-asset-files.ts'
import type { PresetConfig } from './preset.ts'
import { presetFontFace, presetFontFaceRules } from './preset-fonts.ts'
import type { PresetFontFace } from './preset-fonts.ts'

/** Where the registry build serves the preset files, and the folder under the lib directory's remixcn/ they install in. */
export const presetFilesFolder = 'presets'

/** The stylesheet of the preset's @font-face rules, in the lib directory's remixcn/presets/ folder. */
export const fontStyleSheetFile = 'fonts.css'

/** A preset file's path below the registry folder and remixcn/, such as presets/fonts/inter/LICENSE. */
export function presetFilePath(path: string): string {
  if (!Object.hasOwn(presetAssetFiles, path)) throw new Error(`${path} isn't a preset file`)
  return path.slice('registry/'.length)
}

/** The faces a preset loads: the body's, and the heading's unless it takes the body's. */
export function presetFaces(config: PresetConfig): PresetFontFace[] {
  let body = presetFontFace(config.font)
  if (config.fontHeading === 'inherit' || config.fontHeading === config.font) return [body]
  return [body, presetFontFace(config.fontHeading)]
}

/** The repository paths of the files a preset's fonts need: each face's WOFF2 file and its license. */
export function presetFontFiles(config: PresetConfig): string[] {
  return [...new Set(presetFaces(config).flatMap((face) => [face.file, face.notice]))]
}

/** Says why `bytes` aren't the preset file at `path`, or returns undefined when they are. */
export function checkPresetFile(path: string, bytes: Uint8Array): string | undefined {
  let expected = Object.hasOwn(presetAssetFiles, path) ? presetAssetFiles[path] : undefined
  if (expected === undefined) return `${path} isn't a preset file remixcn knows`
  let actual = `sha256-${createHash('sha256').update(bytes).digest('base64')}`
  return actual === expected ? undefined : `${presetFilePath(path)} doesn't match the file RemixCN publishes`
}

/** fonts.css: the @font-face rules of a preset's faces, each loading its file from beside the stylesheet. */
export function fontStyleSheet(config: PresetConfig): string {
  let header = [
    '/*',
    ' * The fonts of the RemixCN preset in ../../preset.css, from the files beside it.',
    ' * remixcn writes this file and the fonts with the preset. Each font keeps its license.',
    ' */',
  ].join('\n')
  let rules = presetFontFaceRules(
    (face) => `./${presetFilePath(face.file).slice(`${presetFilesFolder}/`.length)}`,
    presetFaces(config),
  )
  return `${header}\n${rules}\n`
}
