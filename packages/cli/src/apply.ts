// remixcn apply: brings an app remixcn set up to a preset, as one change that
// a failure undoes. Every style installs the same components, so the whole
// preset changes the app's settings, preset.css and fonts, and puts the
// preset's icon library where icons.tsx goes; --only theme or font changes
// just those settings and keeps the app's icons as they are.
import { existsSync, readFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

import { commit, readSetUpProject } from './add.ts'
import type { Change, Context, FileResult, WriteOptions } from './add.ts'
import { placeFiles } from './install.ts'
import { fontStyleSheet } from './preset-files.ts'
import {
  checkPresetIcons,
  fontStyleSheetPath,
  mergePreset,
  presetField,
  presetFile,
  presetFileChanges,
  presetIconLibrary,
  presetReplacements,
  presetStyleSheetFile,
  readPresetInput,
  writtenPresetStyleSheetFiles,
  storedPreset,
} from './preset-install.ts'
import type { StoredPreset } from './preset-install.ts'
import type { PresetPart } from './preset-theme.ts'
import { defaultNamespace, readComponentsConfig, registriesOf, remixVersion } from './project.ts'
import { iconsItem } from './registry.ts'
import { resolveItems } from './resolve.ts'

export interface ApplyOptions extends WriteOptions {
  preset: string
  /** --only: the parts to take from the preset. Undefined takes all of it. */
  only?: PresetPart[]
}

export interface ApplyResult {
  dryRun: boolean
  /** The preset the app keeps now: its code and the parts it took. */
  preset: { code: string; parts: PresetPart[] }
  /** The preset's stylesheet, relative to the app. */
  stylesheet: string
  /** The items installed again for the preset's icon library. */
  items: string[]
  files: FileResult[]
}

/** Whether the app's icons come from another library than the one `next` names. */
function switchesIcons(kept: StoredPreset | undefined, next: StoredPreset) {
  return presetIconLibrary(next) !== undefined && presetIconLibrary(kept) !== presetIconLibrary(next)
}

function readText(path: string) {
  return existsSync(path) ? readFileSync(path, 'utf8') : undefined
}

export async function apply(options: ApplyOptions, context: Context): Promise<ApplyResult> {
  let chosen = readPresetInput(options.preset)
  let { project, config, directories } = readSetUpProject(options.root)
  let configFile = readComponentsConfig(project.root)
  let indent = /^[ \t]+(?=")/m.exec(configFile?.text ?? '')?.[0] ?? '  '

  let kept = storedPreset(config)
  let next = mergePreset(kept, chosen.config, options.only)
  let nextConfig = { ...config, preset: presetField(next) }
  // The registries follow the preset the app takes now, so a {style} URL fills in the incoming style.
  let registries = () => registriesOf(nextConfig)
  // Fonts change only when the command takes them; Theme only keeps the app's font files as they are.
  let takesFonts = options.only === undefined || options.only.includes('font')

  // preset.css is remixcn's to replace while it holds what remixcn wrote for the kept preset; an edited one is a conflict.
  let stylesheet = join(directories.lib, presetFile)
  let current = readText(stylesheet)
  let content = presetStyleSheetFile(next)
  let written =
    current === undefined ||
    current === content ||
    (kept !== undefined && writtenPresetStyleSheetFiles(kept).includes(current))
  // fonts.css is remixcn's to replace the same way: an edited one still asks first.
  let fonts = join(directories.lib, fontStyleSheetPath)
  let fontsWritten = takesFonts && kept?.parts.includes('font') && readText(fonts) === fontStyleSheet(kept.config)

  let changes: Change[] = [
    {
      path: join(project.root, 'components.json'),
      content: `${JSON.stringify(nextConfig, null, indent)}\n`,
      merge: true,
    },
    { path: stylesheet, content, merge: !!written },
    ...(takesFonts
      ? (
          await presetFileChanges(next, {
            lib: directories.lib,
            registries: registries(),
            fetchBytes: context.fetchBytes,
          })
        ).map((change) => (change.path === fonts && fontsWritten ? { ...change, merge: true } : change))
      : []),
  ]

  // The app's icons move to the preset's library only where it has RemixCN's icons.tsx.
  let items: string[] = []
  if (switchesIcons(kept, next) && existsSync(join(directories.lib, `${iconsItem}.tsx`))) {
    let resolved = await resolveItems([`${defaultNamespace}/${iconsItem}`], {
      registries: registries(),
      cwd: context.cwd,
      fetchJson: context.fetchJson,
      remix: remixVersion(project),
      replace: presetReplacements(next),
    })
    checkPresetIcons(resolved.items, next)
    items = resolved.items.map((item) => item.name)
    changes.push(...placeFiles(resolved.items, { root: project.root, directories, requested: resolved.requested }))
  }

  return {
    dryRun: options.dryRun,
    preset: presetField(next),
    stylesheet: relative(project.root, stylesheet).split(sep).join('/'),
    items,
    files: await commit(changes, options, context),
  }
}
