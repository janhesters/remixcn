// The Create editor's state, apart from any DOM: the URL that holds a preset
// and the canvas item, the undo and redo history, shuffle with per-setting
// locks, the keyboard shortcuts and their guards, the messages between the
// editor and its preview frame, and the stylesheet that frame applies.
// Adapted from shadcn/ui's create page (MIT, Copyright (c) 2023 shadcn) at
// the commit SOURCES.md pins: hooks/use-history.tsx, hooks/use-random.tsx,
// lib/shuffle-presets.ts, the shortcut hooks and hooks/use-iframe-sync.tsx.
// Every preset goes through the shared parser and rules of preset.ts.
import {
  decodePresetCode,
  defaultPreset,
  encodePreset,
  parsePresetCode,
  presetFields,
  presetFromSearchParams,
  stylePresets,
  updatePreset,
} from '../../../../packages/cli/src/preset.ts'
import type { PresetConfig, PresetField, PresetFailure, PresetMenuColor } from '../../../../packages/cli/src/preset.ts'
import { presetFontStack } from '../../../../packages/cli/src/preset-fonts.ts'
import type { ResolvedPreset } from '../../../../packages/cli/src/preset-theme.ts'

/** The canvas the editor opens without an item in its URL: the style sample. */
export const defaultItem = 'sample'

/** A canvas the editor can show: the style sample, upstream's canvases of cards, a component's or pattern's examples, or a block. */
export interface CreateItem {
  name: string
  title: string
  group: 'Sample' | 'Canvases' | 'Components' | 'AI Elements' | 'Blocks'
  /** The page that renders it alone, which the editor's frame shows. */
  preview: string
}

/** The URL of the editor for a preset and a canvas item. The default item stays out of it. */
export function editorHref(pathname: string, config: PresetConfig, item: string): string {
  let params = new URLSearchParams({ preset: encodePreset(config) })
  if (item !== defaultItem) params.set('item', item)
  return `${pathname}?${params}`
}

export interface EditorUrlState {
  config: PresetConfig
  item: string
  /** Why the URL's preset didn't apply. The preset the editor had stays. */
  failure?: PresetFailure
}

/**
 * Reads the editor's state from its URL's query, such as `?preset=b0`, with
 * the shared parser. A preset that fails keeps `current`, and an item the
 * site has no canvas for opens the default one.
 */
export function readEditorUrl(search: string, items: readonly string[], current: PresetConfig): EditorUrlState {
  let params = new URLSearchParams(search)
  let named = presetFields.some((field) => params.has(field))
  let item = params.get('item') ?? defaultItem
  if (!items.includes(item)) item = defaultItem
  if (!params.has('preset') && !named) return { config: defaultPreset, item }

  let read = presetFromSearchParams(params, current)
  return read.failure ? { config: read.config, item, failure: read.failure } : { config: read.config, item }
}

/** The presets the editor visited, as codes, and the one it shows. */
export interface EditorHistory {
  entries: readonly string[]
  index: number
}

export function startHistory(code: string): EditorHistory {
  return { entries: [code], index: 0 }
}

/** Records a preset the editor now shows. A new one drops the presets after the current one, as upstream's history does. */
export function recordHistory(history: EditorHistory, code: string): EditorHistory {
  if (history.entries[history.index] === code) return history
  let entries = [...history.entries.slice(0, history.index + 1), code]
  return { entries, index: entries.length - 1 }
}

export const canUndo = (history: EditorHistory) => history.index > 0
export const canRedo = (history: EditorHistory) => history.index < history.entries.length - 1

export function undoHistory(history: EditorHistory): EditorHistory {
  return canUndo(history) ? { ...history, index: history.index - 1 } : history
}

export function redoHistory(history: EditorHistory): EditorHistory {
  return canRedo(history) ? { ...history, index: history.index + 1 } : history
}

/** The code the history shows now. */
export const historyCode = (history: EditorHistory) => history.entries[history.index]!

/** Curated preset codes that upstream's shuffle picks from, from https://dialectcn.xyz, as lib/shuffle-presets.ts lists them. */
export const shuffleCodes = [
  'b6sUj34d9',
  'b2tqYzpa88',
  'b1W4tDrk',
  'b1aIuQ2XC',
  'b7jsW1RxJ5',
  'b870VEw0in',
  'b3Zheoix4U',
  'b1x9M2c4aI',
  'b1W7jDEW',
  'b51GFh7y6',
  'b2fms620zo',
  'b1Q5GC',
  'buKEvLs',
  'b5rR41Mtnc',
  'b6tOz2I0x',
  'b2hNTREGRN',
  'bdIJ7Sq',
  'b6TqMNb5Wb',
  'bJIirQ',
  'b4aRK5K0fb',
  'b5HCiD38LI',
  'bdHjvCi',
  'b7QDHijUjj',
  'b4ZVZIPi9h',
  'b1W4bcno',
] as const

/**
 * The curated presets as the editor applies them: each code's choices
 * through the editor's rules, as upstream's shuffle normalizes them. A theme
 * or chart color its base color doesn't offer becomes the base gray, and a
 * code with a value no palette has, such as the gray theme, drops out.
 */
export const shufflePresets: readonly PresetConfig[] = shuffleCodes.flatMap((code) => {
  let fields = decodePresetCode(code)
  let applied = fields ? updatePreset(defaultPreset, fields) : undefined
  return applied?.ok ? [applied.config] : []
})

const grays = new Set<string>(['neutral', 'stone', 'zinc', 'mauve', 'olive', 'mist', 'taupe'])
const isTranslucent = (menuColor: PresetMenuColor) => menuColor.endsWith('-translucent')
const solidMenu = (menuColor: PresetMenuColor) => menuColor.replace('-translucent', '') as PresetMenuColor

/** A shuffle candidate with the locked choices kept, and the unlocked ones moved so the rules keep the locked ones. */
function keepLocks(current: PresetConfig, candidate: PresetConfig, locks: ReadonlySet<PresetField>): PresetConfig {
  let next = { ...candidate }
  for (let field of locks) (next as Record<PresetField, string>)[field] = current[field]
  let locked = (field: PresetField) => locks.has(field)

  // A locked gray theme or chart color comes only with its own base color.
  for (let field of ['theme', 'chartColor'] as const) {
    if (locked(field) && grays.has(next[field]) && !locked('baseColor')) {
      next.baseColor = next[field] as PresetConfig['baseColor']
    }
  }
  // A locked bold accent comes only with a solid menu.
  if (locked('menuAccent') && next.menuAccent === 'bold' && !locked('menuColor') && isTranslucent(next.menuColor)) {
    next.menuColor = solidMenu(next.menuColor)
  }
  // A locked heading font stays its own font, not the body's.
  if (locked('fontHeading') && next.fontHeading !== 'inherit' && !locked('font') && next.font === next.fontHeading) {
    next.font = current.font
  }
  return next
}

const sameConfig = (a: PresetConfig, b: PresetConfig) => presetFields.every((field) => a[field] === b[field])

/**
 * Upstream's shuffle: a curated preset other than the current one, with every
 * locked choice kept. The result passes the editor's rules unchanged, so a
 * lock never gives way to them: a candidate they would change is skipped.
 * Without any such candidate, the current preset stays.
 */
export function shufflePreset(
  current: PresetConfig,
  locks: ReadonlySet<PresetField>,
  random: () => number = Math.random,
  presets: readonly PresetConfig[] = shufflePresets,
): PresetConfig {
  let pool = presets.filter((preset) => !sameConfig(preset, current))
  // Tries the candidates from a random start, so each is as likely to come first.
  let start = Math.floor(random() * pool.length)
  for (let offset = 0; offset < pool.length; offset++) {
    let candidate = keepLocks(current, pool[(start + offset) % pool.length]!, locks)
    let applied = updatePreset(current, candidate)
    if (!applied.ok || !sameConfig(applied.config, candidate) || sameConfig(applied.config, current)) continue
    if ([...locks].every((field) => applied.config[field] === current[field])) return applied.config
  }
  return current
}

/** What Reset goes back to: the current style's own preset, as upstream's reset does. */
export function resetPreset(current: PresetConfig): PresetConfig {
  return stylePresets.find((preset) => preset.config.style === current.style)?.config ?? defaultPreset
}

/** The menu picker's two choices, which make one menu color. */
export type MenuColorChoice = 'default' | 'inverted'
export type MenuSurfaceChoice = 'solid' | 'translucent'

export function menuChoices(menuColor: PresetMenuColor): { color: MenuColorChoice; surface: MenuSurfaceChoice } {
  return {
    color: menuColor.startsWith('inverted') ? 'inverted' : 'default',
    surface: isTranslucent(menuColor) ? 'translucent' : 'solid',
  }
}

export function menuColorOf(color: MenuColorChoice, surface: MenuSurfaceChoice): PresetMenuColor {
  return (surface === 'translucent' ? `${color}-translucent` : color) as PresetMenuColor
}

/** The commands of the editor's menu, its buttons and its keyboard shortcuts. */
export const editorCommands = ['navigate', 'open-preset', 'shuffle', 'toggle-theme', 'undo', 'redo', 'reset'] as const
export type EditorCommand = (typeof editorCommands)[number]

/** A key press, as the shortcuts read it. */
export interface ShortcutKey {
  key: string
  shiftKey: boolean
  ctrlKey: boolean
  metaKey: boolean
  altKey: boolean
}

/**
 * What else is open: nothing, the reset confirmation, the item search, or
 * any other dialog or menu, such as a picker or the site's search.
 */
export type OpenOverlay = 'none' | 'reset' | 'navigate' | 'other'

/** Whether a key press types into something: a text field, a select or an editable region. */
export function isEditableTarget(target: EventTarget | null): boolean {
  if (!target || typeof (target as Element).closest !== 'function') return false
  let element = target as HTMLElement
  if (element.isContentEditable) return true
  return element.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])') !== null
}

/**
 * The command a key press asks for, as upstream binds them: Ctrl or ⌘ with P
 * opens or closes the item search, O opens a preset, R shuffles, D switches
 * light and dark, Ctrl or ⌘ with Z undoes, with Shift or Ctrl+Y redoes, and
 * Shift+R asks to reset, and confirms it while the confirmation shows. A key
 * typed into a field is the field's, and while a dialog or menu is open the
 * keys are its own, apart from those that close the item search or confirm
 * the reset.
 */
export function shortcutCommand(
  event: ShortcutKey,
  editable: boolean,
  overlay: OpenOverlay,
): EditorCommand | undefined {
  let mod = event.ctrlKey || event.metaKey
  let key = event.key.toLowerCase()

  if (mod && !event.altKey && !event.shiftKey && key === 'p') {
    return overlay === 'none' || overlay === 'navigate' ? 'navigate' : undefined
  }
  if (editable) return undefined
  if (overlay === 'reset') {
    return event.key === 'R' && event.shiftKey && !mod && !event.altKey ? 'reset' : undefined
  }
  if (overlay !== 'none') return undefined

  if (mod && !event.altKey) {
    if ((key === 'z' && event.shiftKey) || (key === 'y' && event.ctrlKey && !event.shiftKey)) return 'redo'
    if (key === 'z' && !event.shiftKey) return 'undo'
    return undefined
  }
  if (event.altKey) return undefined
  if (event.key === 'R' && event.shiftKey) return 'reset'
  if (event.key === 'r' && !event.shiftKey) return 'shuffle'
  if (event.key === 'o' && !event.shiftKey) return 'open-preset'
  if (key === 'd') return 'toggle-theme'
  return undefined
}

/** Every message between the editor and its preview frame carries this source, so other messages pass by. */
export const messageSource = 'remixcn-create'

/** The editor tells the frame the preset to show: the chosen one, or a picker's preview of another. */
export interface PresetMessage {
  source: typeof messageSource
  type: 'preset'
  code: string
}

/** The frame tells the editor that it listens, so the editor sends it the preset to show. */
export interface ReadyMessage {
  source: typeof messageSource
  type: 'ready'
}

/** The frame passes a shortcut pressed inside it to the editor. */
export interface CommandMessage {
  source: typeof messageSource
  type: 'command'
  command: EditorCommand
}

export const presetMessage = (config: PresetConfig): PresetMessage => ({
  source: messageSource,
  type: 'preset',
  code: encodePreset(config),
})

export const commandMessage = (command: EditorCommand): CommandMessage => ({
  source: messageSource,
  type: 'command',
  command,
})

export const readyMessage = (): ReadyMessage => ({ source: messageSource, type: 'ready' })

const isRecord = (data: unknown): data is Record<string, unknown> => typeof data === 'object' && data !== null

/** The preset a message to the frame names, read with the shared parser, or undefined for any other message. */
export function readPresetMessage(data: unknown): PresetConfig | undefined {
  if (!isRecord(data) || data.source !== messageSource || data.type !== 'preset') return undefined
  if (typeof data.code !== 'string') return undefined
  let parsed = parsePresetCode(data.code)
  return parsed.ok ? parsed.config : undefined
}

/** What a message from the frame asks of the editor: the preset, or a command. Undefined for any other message. */
export function readFrameMessage(
  data: unknown,
): { type: 'ready' } | { type: 'command'; command: EditorCommand } | undefined {
  if (!isRecord(data) || data.source !== messageSource) return undefined
  if (data.type === 'ready') return { type: 'ready' }
  if (data.type !== 'command') return undefined
  let command = editorCommands.find((name) => name === data.command)
  return command ? { type: 'command', command } : undefined
}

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
 * The preview frame's stylesheet for a resolved preset. Every color is
 * `light-dark(light, dark)`, as the theme writes them, so the frame's scheme
 * picks it. The body font sets `--font-sans`, which the theme's text reads,
 * as upstream's preview does, and `--font-heading` sets the headings in the
 * base layer, under any component's own font. Each names the font's local
 * face, which create-assets.css declares, then the system stack of its type,
 * which shows while the face loads or where it lacks a glyph. An
 * inverted menu takes the dark scheme, and a translucent one lets the page
 * show through, blurred.
 */
export function presetStyleSheet(resolved: ResolvedPreset): string {
  let { light, dark, shared } = resolved.tokens
  let colors = Object.keys(light).map(
    (token) => `  --${token}: light-dark(${light[token]}, ${dark[token] ?? light[token]});`,
  )
  let lines = [
    ...colors,
    ...(shared.radius ? [`  --radius: ${shared.radius};`] : []),
    `  --font-sans: ${presetFontStack(resolved.fonts.body.value)};`,
    `  --font-heading: ${presetFontStack(resolved.fonts.heading.value)};`,
  ]
  let rules = [
    `:root {\n${lines.join('\n')}\n}`,
    `@layer base {\n  :is(h1, h2, h3, h4, h5, h6) {\n    font-family: var(--font-heading);\n  }\n}`,
  ]
  if (resolved.menu.color === 'inverted') rules.push(`${menuSelector} {\n  color-scheme: dark;\n}`)
  if (resolved.menu.surface === 'translucent') {
    rules.push(
      `${menuSelector} {\n  background-color: color-mix(in oklab, var(--popover) 72%, transparent);\n  backdrop-filter: blur(24px) saturate(1.5);\n}`,
    )
  }
  return `${rules.join('\n')}\n`
}
