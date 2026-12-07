// What the Create editor's Get Code dialog shows and copies, apart from any
// DOM: the shell steps that set up a new Remix 3 app with a preset or apply
// one to an existing app with shadcn's CLI, and the theme CSS of a preset.
// Everything comes from the committed preset, resolved as the preview frame
// resolves it: the icon library's @remixcn registry item, the font files and
// licenses the registry serves under presets/fonts/, and the stylesheets of
// the preset's theme and fonts. The theme and the fonts get a stylesheet each,
// so applying one part leaves the other as the app has it. Adapted from
// shadcn/ui's create page (MIT, Copyright (c) 2023 shadcn) at the commit
// SOURCES.md pins: components/project-form.tsx.
import type { PresetConfig } from '../../../../packages/cli/src/preset.ts'
import { encodePreset } from '../../../../packages/cli/src/preset.ts'
import type { PresetFontFace } from '../../../../packages/cli/src/preset-fonts.ts'
import { presetFontFace, presetFontFaceRules } from '../../../../packages/cli/src/preset-fonts.ts'
import type { ApplyMode } from '../../../../packages/cli/src/preset-theme.ts'
import { presetStyleSheet, resolvePreset } from '../../../../packages/cli/src/preset-theme.ts'

export type { ApplyMode }

/** The dialog's tabs, in upstream's order. */
export const getCodeTabs = [
  { value: 'new-project', title: 'New Project' },
  { value: 'existing-project', title: 'Existing Project' },
  { value: 'theme', title: 'Theme Tokens' },
] as const
export type GetCodeTab = (typeof getCodeTabs)[number]['value']

/** The parts of a preset the existing-project steps apply, with upstream's titles, and descriptions of what they change. */
export const applyModes: readonly { value: ApplyMode; title: string; description: string }[] = [
  {
    value: 'full',
    title: 'Full preset',
    description: 'Everything from the preset: theme, fonts, and icons. Components stay as they are.',
  },
  {
    value: 'theme',
    title: 'Theme only',
    description: 'Theme tokens only, like colors, radii, and shadows. Fonts, icons and components stay as they are.',
  },
  {
    value: 'font',
    title: 'Fonts only',
    description: 'Only preset fonts for body and headings. Theme, icons and components stay as they are.',
  },
]

/** The package managers a new app comes in, the site's install tabs' order, and how each runs a package and installs an app. */
export const packageManagers = [
  { id: 'npm', label: 'npm', run: 'npx', install: 'npm install' },
  { id: 'pnpm', label: 'pnpm', run: 'pnpm dlx', install: 'pnpm install' },
  { id: 'yarn', label: 'yarn', run: 'yarn dlx', install: 'yarn install' },
  { id: 'bun', label: 'bun', run: 'bunx', install: 'bun install' },
] as const
export type PackageManager = (typeof packageManagers)[number]['id']

/**
 * What the steps need from the server, which knows the installation guide's
 * setup: the Remix version RemixCN is tested with, the lib directory the
 * default aliases install helpers in, the registry's URL, the commands that
 * set up a new app's root for shadcn's CLI, and how a command starts it.
 */
export interface GetCodeSetup {
  /** The Remix version a new app starts with, such as 3.4.0. */
  remixVersion: string
  /** The lib directory of the default aliases, such as app/ui/public/lib. */
  lib: string
  /** Where the registry serves its items and presets/, such as https://remixcn.com/r/. */
  registry: string
  /** The commands that write components.json, the #remixcn/ imports and the tsconfig.json change in a new app. */
  setup: string[]
  /** The package of shadcn's CLI a runner starts, such as `shadcn@latest`. */
  shadcn: string
  /** The installation guide's URL, which shows the setup an existing app needs. */
  guide: string
}

/** How an existing app's steps start shadcn's CLI, the same in every package manager. */
const shadcnIn = (setup: GetCodeSetup, run = 'npx') => `${run} ${setup.shadcn}`

/**
 * Steps joined into one list that stops at the first failure. A shell reads
 * the whole list, heredocs too, before it runs a step, so a pasted list
 * leaves nothing in the terminal for a prompt, such as shadcn's question
 * before it replaces a file, to read as its answer.
 */
export const joinSteps = (steps: readonly string[]) =>
  steps
    .map((step, index) => {
      if (index === steps.length - 1) return step
      let end = step.indexOf('\n')
      return end === -1 ? `${step} &&` : `${step.slice(0, end)} &&${step.slice(end)}`
    })
    .join('\n')

/** The name of the folder the new-project steps create. */
export const newAppName = 'my-app'

/** A command as a package manager runs it. */
export interface PackageCommand {
  id: PackageManager
  label: string
  code: string
}

/** The stylesheets the steps write in the lib directory: the preset's theme, and its fonts. */
export const presetStyleSheets = { theme: 'preset-theme.css', font: 'preset-fonts.css' } as const

/** Where the font files and their @font-face rules land, below the lib directory. */
const fontsFolder = 'remixcn/presets'

/** The registry item that draws a preset's icon library, such as icons-tabler. */
export const iconsItemOf = (config: PresetConfig) => `icons-${config.iconLibrary}`

/** The faces a preset loads: the body's, and the heading's unless it takes the body's. */
function presetFaces(config: PresetConfig): PresetFontFace[] {
  let body = presetFontFace(config.font)
  if (config.fontHeading === 'inherit' || config.fontHeading === config.font) return [body]
  return [body, presetFontFace(config.fontHeading)]
}

/** A preset file's path below the registry folder, such as presets/fonts/inter/LICENSE. */
const servedPath = (file: string) => file.replace(/^registry\//, '')

/** Each font file and license a preset needs: where the registry serves it, and where it lands in the app. */
export function presetFontDownloads(setup: GetCodeSetup, config: PresetConfig): Array<{ url: string; path: string }> {
  let files = [...new Set(presetFaces(config).flatMap((face) => [face.file, face.notice]))]
  return files.map((file) => ({
    url: new URL(servedPath(file), setup.registry).href,
    path: `${setup.lib}/remixcn/${servedPath(file)}`,
  }))
}

/** The @font-face rules of a preset's faces, each loading its file from beside the stylesheet. */
export function fontFacesCss(config: PresetConfig): string {
  let header = [
    '/*',
    ' * The fonts of a RemixCN preset, from the files beside this stylesheet.',
    ' * ../../preset-fonts.css imports it. Each font keeps its license beside its file.',
    ' */',
  ].join('\n')
  let rules = presetFontFaceRules((face) => `./${servedPath(face.file).slice('presets/'.length)}`, presetFaces(config))
  return `${header}\n${rules}\n`
}

const sheetHeader = (code: string, part: string) =>
  ['/*', ` * The ${part} of RemixCN preset ${code}.`, ' * Link it right after theme.css.', ' */'].join('\n')

/** preset-theme.css: the preset's colors, radius and menu, as the preview frame applies them. */
export function presetThemeCss(config: PresetConfig): string {
  return `${sheetHeader(encodePreset(config), 'theme')}\n${presetStyleSheet(resolvePreset(config), ['theme'])}`
}

/** preset-fonts.css: the preset's font stacks, with the @font-face rules of their files. */
export function presetFontsCss(config: PresetConfig): string {
  let rules = presetStyleSheet(resolvePreset(config), ['font'])
  return `${sheetHeader(encodePreset(config), 'fonts')}\n@import './${fontsFolder}/fonts.css';\n\n${rules}`
}

/** A heredoc that writes `content` byte for byte, from the line after `command`. */
const heredoc = (command: string, content: string) =>
  `${command}\n${content.endsWith('\n') ? content : `${content}\n`}EOF`

/** A shell command that writes `content` to `path` byte for byte, through a quoted heredoc. */
const writeFile = (path: string, content: string) => heredoc(`cat > ${path} <<'EOF'`, content)

/**
 * The shell function the existing-app steps place each preset file with:
 * `remixcn_place <temporary file> <path>`. Each step writes the preset's file
 * to a temporary file of its own, which `mktemp` makes outside the app, and
 * the function copies it to its path. A file the app has with the same bytes
 * stays as it is. One with other content stays until the reader answers y;
 * any other answer, or no input at all, keeps it. Copying into the file keeps
 * its permissions, and the function removes only the temporary file.
 */
export const placeFunction =
  'remixcn_place() { if cmp -s "$1" "$2"; then rm -f "$1"; return 0; fi; if [ -e "$2" ]; then ' +
  'printf \'%s differs from the preset. Replace it? [y/N] \' "$2"; ' +
  'read -r remixcn_answer || { remixcn_answer=; echo; }; ' +
  'case "$remixcn_answer" in [Yy]*) ;; *) rm -f "$1"; echo "Kept $2"; return 0 ;; esac; fi; ' +
  'mkdir -p "$(dirname "$2")" && cat "$1" > "$2" && rm -f "$1"; }'

/** How a step puts a file in place: straight there in a new app, or through `remixcn_place` in an existing one. */
type Placing = 'write' | 'ask'

/** Makes the temporary file a step writes the preset's file to. */
const temporary = 'remixcn_tmp=$(mktemp)'

/**
 * Downloads a preset file. In an existing app, a failed download removes its
 * temporary file and stops the list with curl's own status, before
 * `remixcn_place` touches the app.
 */
const download = (placing: Placing, { url, path }: { url: string; path: string }) =>
  placing === 'write'
    ? `curl --create-dirs -fsSLo ${path} ${url}`
    : `${temporary} && { curl -fsSLo "$remixcn_tmp" ${url} || ` +
      `{ remixcn_status=$?; rm -f "$remixcn_tmp"; (exit "$remixcn_status"); }; } && ` +
      `remixcn_place "$remixcn_tmp" ${path}`

const place = (placing: Placing, path: string, content: string) =>
  placing === 'write'
    ? writeFile(path, content)
    : heredoc(`${temporary} && cat > "$remixcn_tmp" <<'EOF' && remixcn_place "$remixcn_tmp" ${path}`, content)

/** The steps that add the preset's icons, which replace icons.tsx, the file every component draws its icons from. */
const iconSteps = (setup: GetCodeSetup, config: PresetConfig) => [
  `${shadcnIn(setup)} add @remixcn/${iconsItemOf(config)}`,
]

const fontSteps = (setup: GetCodeSetup, config: PresetConfig, placing: Placing) => [
  ...presetFontDownloads(setup, config).map((file) => download(placing, file)),
  place(placing, `${setup.lib}/${fontsFolder}/fonts.css`, fontFacesCss(config)),
  place(placing, `${setup.lib}/${presetStyleSheets.font}`, presetFontsCss(config)),
]

const themeSteps = (setup: GetCodeSetup, config: PresetConfig, placing: Placing) => [
  place(placing, `${setup.lib}/${presetStyleSheets.theme}`, presetThemeCss(config)),
]

/**
 * The steps that apply a preset, or a part of it, to an app set up for
 * shadcn's CLI. They run the same in every package manager. shadcn asks
 * before it replaces icons.tsx, and `remixcn_place` before it replaces a
 * preset file the app has with other content, so nothing the app owns
 * changes without the reader's answer.
 */
export function applySteps(setup: GetCodeSetup, config: PresetConfig): Record<ApplyMode, string> {
  return {
    full: joinSteps([
      placeFunction,
      ...iconSteps(setup, config),
      ...fontSteps(setup, config, 'ask'),
      ...themeSteps(setup, config, 'ask'),
    ]),
    theme: joinSteps([placeFunction, ...themeSteps(setup, config, 'ask')]),
    font: joinSteps([placeFunction, ...fontSteps(setup, config, 'ask')]),
  }
}

/** The steps that set up an app `remix new` just made: the installation guide's setup for shadcn's CLI, the theme, and the whole preset. */
export function newAppSteps(setup: GetCodeSetup, config: PresetConfig, run = 'npx'): string[] {
  return [
    ...setup.setup,
    // The icons come first: shadcn asks before it installs a style, such as the theme, it was named first.
    `${shadcnIn(setup, run)} add @remixcn/${iconsItemOf(config)} @remixcn/theme`,
    ...fontSteps(setup, config, 'write'),
    ...themeSteps(setup, config, 'write'),
  ]
}

/** The steps that start a new Remix 3 app with a preset, for each package manager: Remix's own `remix new`, the app's install, then the app's steps. */
export function newProjectSteps(setup: GetCodeSetup, config: PresetConfig): PackageCommand[] {
  return packageManagers.map(({ id, label, run, install }) => ({
    id,
    label,
    code: joinSteps([
      `${run} remix@${setup.remixVersion} new ${newAppName}`,
      `cd ${newAppName}`,
      install,
      ...newAppSteps(setup, config, run),
    ]),
  }))
}

/** The stylesheets a mode writes, which the app links right after theme.css. */
export function linkedStyleSheets(mode: ApplyMode): string[] {
  if (mode === 'theme') return [presetStyleSheets.theme]
  if (mode === 'font') return [presetStyleSheets.font]
  return [presetStyleSheets.theme, presetStyleSheets.font]
}

const hrefName = (sheet: string) =>
  `${sheet.replace(/\.css$/, '').replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase())}Href`

/**
 * How the app links the stylesheets: their URLs from the asset server in
 * app/assets.ts, as a `remix new` app names it, and a link for each right
 * after the theme's in the document's head. A new app links the theme too.
 * With the fonts, the asset server serves their files, which their
 * stylesheet's @font-face rules load.
 */
export function linkSnippet(setup: GetCodeSetup, sheets: string[], withTheme = false): string {
  let all = withTheme ? ['theme.css', ...sheets] : sheets
  let fonts = sheets.includes(presetStyleSheets.font)
    ? [
        '// app/assets.ts, in the options of createAssetServer, so it serves the font files',
        "files: { extensions: ['.woff2'] },",
        '',
      ]
    : []
  return [
    ...fonts,
    '// app/assets.ts',
    ...all.map((sheet) => `export const ${hrefName(sheet)} = await assets.getHref('${setup.lib}/${sheet}')`),
    '',
    withTheme
      ? '// app/actions/document.tsx, first in <head>'
      : "// app/actions/document.tsx, right after the theme's link",
    ...all.map((sheet) => `<link rel="stylesheet" href={${hrefName(sheet)}} />`),
  ].join('\n')
}

/** The theme CSS of a preset: the stylesheet the preview frame applies for it, its theme and fonts. */
export const themeCss = (config: PresetConfig) => presetStyleSheet(resolvePreset(config))

/** Everything the dialog shows for a preset. */
export interface GetCodeOutput {
  code: string
  newProject: PackageCommand[]
  apply: Record<ApplyMode, string>
  theme: string
  /** The icons item a full preset adds, which replaces the app's icons.tsx. */
  icons: string
}

export function getCodeOutput(setup: GetCodeSetup, config: PresetConfig): GetCodeOutput {
  return {
    code: encodePreset(config),
    newProject: newProjectSteps(setup, config),
    apply: applySteps(setup, config),
    theme: themeCss(config),
    icons: iconsItemOf(config),
  }
}
