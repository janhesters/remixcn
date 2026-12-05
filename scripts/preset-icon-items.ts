// Writes registry/lib/icons-<library>.tsx for each preset icon library
// (C-3684): RemixCN's Icon and every icon registry/lib/icons.tsx exports, each
// drawn with the library's glyph for its role from preset-icons.ts. A preset
// install puts the library's file where icons.tsx goes, so every component
// draws that library without a change to its source.
// It also writes packages/cli/src/preset-icon-files.ts, each file's SHA-256.
// Usage: bun scripts/preset-icon-items.ts. scripts/preset-assets.ts runs it too.
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as prettier from 'prettier'

import { iconLibraryOptions } from '../packages/cli/src/preset.ts'
import type { PresetIconLibrary } from '../packages/cli/src/preset.ts'
import { presetComponentIcons, presetIconLibraries, presetIconRoles } from '../packages/cli/src/preset-icons.ts'
import type { PresetIconNode } from '../packages/cli/src/preset-icons.ts'
import { presetIconGlyphs } from '../packages/cli/src/preset-icon-glyphs.ts'

const root = fileURLToPath(new URL('..', import.meta.url))

export type IconGlyphs = Readonly<Record<PresetIconLibrary, Readonly<Record<string, readonly PresetIconNode[]>>>>

/** The catalog title of a library's icons, such as `Icons (Tabler Icons)`. */
export function presetIconsTitle(library: PresetIconLibrary): string {
  return `Icons (${iconLibraryOptions.find(({ value }) => value === library)!.label})`
}

/** The registry file of a library's icons. */
export const presetIconsFile = (library: PresetIconLibrary) => `registry/lib/icons-${library}.tsx`

function attributes(values: Readonly<Record<string, string>>, where: string): string {
  return Object.entries(values)
    .map(([name, value]) => {
      if (!/^[a-z][a-z0-9-]*$/.test(name) || /["&{}<>]/.test(value))
        throw new Error(`${where} has an attribute JSX can't carry as written: ${name}="${value}"`)
      return ` ${name}="${value}"`
    })
    .join('')
}

/** The Icon part of icons.tsx: its props and the wrapper, as the default icons ship them. */
function iconWrapper(iconsSource: string): string {
  let start = iconsSource.indexOf('export interface IconProps')
  let wrapper = iconsSource.indexOf('export function Icon(')
  let end = iconsSource.indexOf('\nexport function ', wrapper + 1)
  if (start === -1 || wrapper === -1 || end === -1) throw new Error('registry/lib/icons.tsx has no IconProps and Icon')
  return iconsSource.slice(start, end).trimEnd()
}

/** The exports icons.tsx draws, in its order. */
export function iconExports(iconsSource: string): string[] {
  return [...iconsSource.matchAll(/^export function (\w+Icon)\(/gm)].map((match) => match[1]!)
}

/** A library's icons.tsx, unformatted. */
export function presetIconsSource(library: PresetIconLibrary, iconsSource: string, glyphs: IconGlyphs): string {
  let source = presetIconLibraries[library]
  let label = iconLibraryOptions.find(({ value }) => value === library)!.label
  let roles: Readonly<Record<string, keyof typeof presetIconRoles>> = presetComponentIcons
  let exports = iconExports(iconsSource)
  let unmapped = exports.filter((name) => !Object.hasOwn(roles, name))
  if (unmapped.length > 0) throw new Error(`presetComponentIcons maps no role for ${unmapped.join(', ')}`)

  let icons = exports.map((name) => {
    let glyph = presetIconRoles[roles[name]!][library]
    let nodes = Object.hasOwn(glyphs[library], glyph) ? glyphs[library][glyph] : undefined
    if (!nodes) throw new Error(`${library} has no drawing named ${glyph} for ${name}`)
    let elements = nodes.map(([tag, values]) => `<${tag}${attributes(values, `${library}'s ${glyph}`)} />`).join('\n')
    let group = attributes(source.group, `${library}'s group`)
    let drawing = group ? `<g${group}>\n${elements}\n</g>` : elements
    return [
      `export function ${name}(handle: Handle<IconProps>) {`,
      '  return () => (',
      `    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>`,
      drawing,
      '    </Icon>',
      '  )',
      '}',
    ].join('\n')
  })

  return [
    `// RemixCN ${presetIconsTitle(library)}: https://remixcn.com/`,
    '// Copyright (c) 2026 Jan Hesters. MIT License.',
    `// Icon drawings from ${label}: ${source.package} ${source.version} (${source.license}).`,
    '// scripts/preset-icon-items.ts writes this file from registry/lib/icons.tsx and the drawings',
    '// in packages/cli/src/preset-icon-glyphs.ts.',
    '// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md',
    "import type { Handle, RemixNode } from 'remix/component'",
    '',
    `// The icons of RemixCN's components, drawn from ${label} for a preset that`,
    '// names it. A preset install puts this file where icons.tsx goes, with the',
    "// same exports and Icon, so every component draws the preset's icons.",
    '',
    iconWrapper(iconsSource),
    '',
    ...icons.flatMap((icon) => [icon, '']),
  ].join('\n')
}

/**
 * Every library's icons.tsx, formatted as the workspace formats it, and the
 * module that pins their hashes, by their paths from the repository root.
 */
export async function presetIconItems(
  glyphs: IconGlyphs = presetIconGlyphs,
  iconsSource = readFileSync(join(root, 'registry/lib/icons.tsx'), 'utf8'),
): Promise<Map<string, string>> {
  let options = await prettier.resolveConfig(join(root, 'registry/lib/icons.tsx'))
  let files = new Map<string, string>()
  for (let { value } of iconLibraryOptions) {
    let path = presetIconsFile(value)
    files.set(
      path,
      await prettier.format(presetIconsSource(value, iconsSource, glyphs), { ...options, filepath: join(root, path) }),
    )
  }
  let hashes = Object.fromEntries(
    iconLibraryOptions.map(({ value }) => [
      value,
      `sha256-${createHash('sha256')
        .update(files.get(presetIconsFile(value))!)
        .digest('base64')}`,
    ]),
  )
  files.set(
    presetIconFilesModule,
    await prettier.format(
      [
        "// The SHA-256 of each icon library's icons.tsx, registry/lib/icons-<library>.tsx.",
        '// scripts/preset-icon-items.ts writes it with those files.',
        "// Don't edit it by hand: change the script and run it again.",
        "// The installer takes a preset's icons only when they match.",
        "import type { PresetIconLibrary } from './preset.ts'",
        '',
        `export const presetIconFiles: Readonly<Record<PresetIconLibrary, string>> = ${JSON.stringify(hashes)}`,
        '',
      ].join('\n'),
      { ...options, filepath: join(root, presetIconFilesModule) },
    ),
  )
  return files
}

/** The module that pins each library's icons.tsx, by its path from the repository root. */
export const presetIconFilesModule = 'packages/cli/src/preset-icon-files.ts'

if (import.meta.main) {
  for (let [path, content] of await presetIconItems()) writeFileSync(join(root, path), content)
  process.stdout.write(`✓ Wrote the icons of ${iconLibraryOptions.length} icon libraries.\n`)
}
