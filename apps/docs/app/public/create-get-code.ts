// What the Create editor's Get Code dialog shows and copies, apart from any
// DOM: the commands that set up a new Remix 3 app or apply a preset to an
// existing one, and the theme CSS of a preset. Everything comes from the
// committed preset's code, through the installer's own commands and the
// stylesheet the preview frame applies and the installer writes, so the
// dialog copies what the visitor sees and what remixcn installs. Adapted from shadcn/ui's create
// page (MIT, Copyright (c) 2023 shadcn) at the commit SOURCES.md pins:
// components/project-form.tsx.
import type { PresetConfig } from '../../../../packages/cli/src/preset.ts'
import { encodePreset } from '../../../../packages/cli/src/preset.ts'
import type { ApplyMode } from '../../../../packages/cli/src/preset-theme.ts'
import { presetCommands, presetStyleSheet, resolvePreset } from '../../../../packages/cli/src/preset-theme.ts'

export type { ApplyMode }

/** The dialog's tabs, in upstream's order. */
export const getCodeTabs = [
  { value: 'new-project', title: 'New Project' },
  { value: 'existing-project', title: 'Existing Project' },
  { value: 'theme', title: 'Theme Tokens' },
] as const
export type GetCodeTab = (typeof getCodeTabs)[number]['value']

/** The parts of a preset the existing-project command applies, with upstream's titles, and descriptions of what remixcn changes. */
export const applyModes: readonly { value: ApplyMode; title: string; description: string }[] = [
  {
    value: 'full',
    title: 'Full preset',
    description: 'Everything from the preset: theme, fonts, and icons. Components stay as they are.',
  },
  {
    value: 'theme',
    title: 'Theme only',
    description: 'Theme tokens only, like colors, radii, and shadows. Components stay as they are.',
  },
  {
    value: 'font',
    title: 'Fonts only',
    description: 'Only preset fonts for body and headings. Components stay as they are.',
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
 * How the commands reach Remix and remixcn, which the server knows: the
 * Remix version remixcn supports, the setup that makes the remixcn
 * executable runnable before it's on npm, and how a command starts it.
 */
export interface GetCodeSetup {
  /** The Remix version a new app starts with, such as 3.3.0. */
  remixVersion: string
  /** The commands to run once before the others, such as a clone of the repository. */
  cli: string
  /** How a command starts remixcn, such as `node "$REMIXCN"`. */
  run: string
}

/** The name of the folder the new-project command creates. */
export const newAppName = 'my-app'

/** A command as a package manager runs it. */
export interface PackageCommand {
  id: PackageManager
  label: string
  code: string
}

/**
 * The command that sets up a new Remix 3 app with a preset, for each
 * package manager: Remix's own `remix new`, the app's install, then
 * remixcn's setup with the preset's code.
 */
export function newProjectCommands(setup: GetCodeSetup, code: string): PackageCommand[] {
  let init = `${setup.run} ${presetCommands(code).init}`
  return packageManagers.map(({ id, label, run, install }) => ({
    id,
    label,
    code: [`${run} remix@${setup.remixVersion} new ${newAppName}`, `cd ${newAppName}`, install, init].join(' && '),
  }))
}

/** The commands that apply a preset, or a part of it, to an existing app. They run the same in every package manager. */
export function applyCommands(setup: GetCodeSetup, code: string): Record<ApplyMode, string> {
  let { apply } = presetCommands(code)
  return {
    full: `${setup.run} ${apply.full}`,
    theme: `${setup.run} ${apply.theme}`,
    font: `${setup.run} ${apply.font}`,
  }
}

/** The theme CSS of a preset: the stylesheet the preview frame applies for it, which remixcn installs as `preset.css`. */
export const themeCss = (config: PresetConfig) => presetStyleSheet(resolvePreset(config))

/** Everything the dialog shows for a preset. */
export interface GetCodeOutput {
  code: string
  newProject: PackageCommand[]
  apply: Record<ApplyMode, string>
  theme: string
}

export function getCodeOutput(setup: GetCodeSetup, config: PresetConfig): GetCodeOutput {
  let code = encodePreset(config)
  return {
    code,
    newProject: newProjectCommands(setup, code),
    apply: applyCommands(setup, code),
    theme: themeCss(config),
  }
}
