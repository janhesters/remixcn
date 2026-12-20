// The Create editor, after shadcn/create's page at the commit SOURCES.md
// pins: a customizer with a picker for each choice of a preset, and a live
// preview of it in a frame of its own. Pointing at a picker's choice, or
// moving to it with the keys, previews it; choosing it commits it, and
// closing the picker puts the preview back. Each picker has a lock that
// shuffle keeps. The menu and the shortcuts undo, redo, shuffle, reset with a
// confirmation, switch light and dark, open a pasted preset and search the
// canvases. The menu turns the single-key shortcuts off and on for the editor
// and its preview, and the browser keeps that choice apart from the preset
// (WCAG 2.2, 2.1.4). The URL holds the preset and the canvas, so a shared
// link or a reload shows the same, and Back and Forward step through the
// changes.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn): the create page's
// components/customizer.tsx, picker.tsx, each *-picker.tsx, main-menu.tsx,
// copy-preset.tsx, share-button.tsx, open-preset.tsx, reset-button.tsx,
// welcome-dialog.tsx, action-menu.tsx and preview.tsx, built from RemixCN's
// own components.
import { clientEntry, css, on, ref, updateUrl } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import {
  baseColorOptions,
  defaultPreset,
  encodePreset,
  fontOptions,
  iconLibraryOptions,
  menuAccentOptions,
  parsePresetCode,
  parsePresetText,
  radiusOptions,
  styleOptions,
  styleRadius,
  themeOptions,
  themesForBaseColor,
  updatePreset,
} from '../../../../packages/cli/src/preset.ts'
import type { PresetConfig, PresetField } from '../../../../packages/cli/src/preset.ts'
import { palettes } from '../../../../packages/cli/src/preset-palettes.ts'
import { Icon, SearchIcon, XIcon } from '../../../../registry/lib/icons.tsx'
import { pageTheme } from '../../../../registry/lib/theme-keeper.ts'
import { watchMobile } from '../../../../registry/lib/use-mobile.ts'
import { focusRing, mergeStyles, visuallyHidden } from '../../../../registry/lib/styles.ts'
import { alertDialog } from '../../../../registry/ui/alert-dialog.tsx'
import { button } from '../../../../registry/ui/button.tsx'
import { command, onCommandSelect } from '../../../../registry/ui/command.tsx'
import { dialog, onDialogChange } from '../../../../registry/ui/dialog.tsx'
import {
  menu,
  onMenuCheckedChange,
  onMenuOpenChange,
  onMenuValueChange,
} from '../../../../registry/ui/dropdown-menu.tsx'
import { describedBy, field, FieldError } from '../../../../registry/ui/field.tsx'
import { input } from '../../../../registry/ui/input.tsx'
import {
  acceptsFrameCommand,
  canRedo,
  canUndo,
  defaultItem,
  editorHref,
  historyCode,
  isEditableTarget,
  menuChoices,
  menuColorOf,
  presetMessage,
  readCharacterKeys,
  readEditorUrl,
  readFrameMessage,
  recordHistory,
  redoHistory,
  resetPreset,
  shortcutCommand,
  shortcutsMessage,
  shortcutsOff,
  shortcutsStorageKey,
  shufflePreset,
  startHistory,
  undoHistory,
} from './create-state.ts'
import type { CreateItem, EditorCommand, EditorHistory, OpenOverlay } from './create-state.ts'
import { appActionType } from './app-action.ts'
import { GetCodeDialog } from './create-get-code-dialog.tsx'
import type { GetCodeSetup } from './create-get-code.ts'
import { nextScheme, resolveScheme } from './theme-toggle.ts'
import type { Scheme } from './theme-toggle.ts'

export interface CreateEditorProps {
  /** The canvases the item search lists, the style sample first. */
  items: CreateItem[]
  /** How Get Code's commands reach Remix and remixcn. */
  setup: GetCodeSetup
}

/** The header's Get Code button, the editor's one project action (C-3612), which opens Get Code. */
export const getCodeAction = { name: 'get-code', label: 'Get Code' } as const

/** Where the editor remembers that its introduction was closed, as upstream's welcome dialog does. */
export const welcomeStorageKey = 'remixcn-create-welcome'

/** How long the pointer rests on a choice before its preview applies, as upstream's preview override waits. */
const previewDelay = 50

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const textXs = { fontSize: 'var(--text-xs)', lineHeight: 'var(--text-xs--line-height)' }
const textSm = { fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)' }
const narrow = '@media (width < 48rem)'

const styles = {
  editor: css({
    '--create-gap': space(6),
    '--create-customizer': '15rem',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'row-reverse',
    gap: 'var(--create-gap)',
    // The editor fills the window below the header, so the preview shows whole.
    height: 'calc(100svh - var(--docs-header-height, 3.5rem))',
    minHeight: '32rem',
    padding: 'var(--create-gap)',
    paddingBlockStart: 'calc(var(--create-gap) / 2)',
    [narrow]: {
      '--create-gap': space(4),
      flexDirection: 'column',
      height: 'auto',
      minHeight: 0,
    },
  }),
  preview: css({
    position: 'relative',
    display: 'flex',
    flex: '1 1 0',
    minWidth: 0,
    minHeight: 0,
    overflow: 'hidden',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-xl)',
    backgroundColor: 'var(--muted)',
    [narrow]: { flex: 'none', height: 'min(36rem, 70svh)' },
  }),
  frame: css({ display: 'block', flex: '1 1 auto', width: '100%', height: '100%', border: 0 }),
  customizer: css({
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    flex: 'none',
    width: 'var(--create-customizer)',
    maxHeight: '100%',
    minHeight: 0,
    alignSelf: 'flex-start',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-xl)',
    backgroundColor: 'var(--card)',
    color: 'var(--card-foreground)',
    [narrow]: { width: '100%', maxHeight: 'none' },
  }),
  customizerHead: css({
    display: 'flex',
    alignItems: 'center',
    gap: space(2),
    padding: space(3),
    borderBlockEnd: '1px solid var(--border)',
  }),
  heading: css({ ...visuallyHidden }),
  pickers: css({
    display: 'flex',
    flexDirection: 'column',
    gap: space(2),
    minHeight: 0,
    margin: 0,
    padding: space(3),
    overflowY: 'auto',
    listStyle: 'none',
    [narrow]: {
      flexDirection: 'row',
      overflowX: 'auto',
      overflowY: 'visible',
      scrollSnapType: 'x proximity',
      '& > li': { flex: 'none', width: '10rem', scrollSnapAlign: 'start' },
    },
  }),
  separator: css({
    height: '1px',
    marginBlock: space(1),
    backgroundColor: 'var(--border)',
    [narrow]: { display: 'none' },
  }),
  picker: css({ position: 'relative' }),
  trigger: css(
    mergeStyles(
      {
        ...textSm,
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        gap: space(2),
        width: '100%',
        minHeight: space(12),
        margin: 0,
        paddingBlock: space(2),
        paddingInlineStart: space(2.5),
        // Room for the lock and the indicator at the end.
        paddingInlineEnd: space(14),
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        background: 'none',
        color: 'inherit',
        font: 'inherit',
        textAlign: 'start',
        cursor: 'default',
        touchAction: 'manipulation',
        '&:hover:not(:disabled), &[aria-expanded="true"]': { backgroundColor: 'var(--muted)' },
        '&:disabled': { opacity: 0.6 },
      },
      focusRing(),
    ),
  ),
  triggerText: css({ display: 'grid', minWidth: 0, gap: '0.125rem' }),
  triggerLabel: css({ ...textXs, color: 'var(--muted-foreground)' }),
  triggerValue: css({ fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }),
  indicator: css({
    position: 'absolute',
    insetInlineEnd: space(2.5),
    insetBlockStart: '50%',
    translate: '0 -50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '1rem',
    height: '1rem',
    pointerEvents: 'none',
    '& svg': { width: '1rem', height: '1rem' },
  }),
  swatch: css({ borderRadius: '9999px', border: '1px solid var(--border)' }),
  lock: css(
    mergeStyles(
      {
        position: 'absolute',
        insetInlineEnd: space(8),
        insetBlockStart: '50%',
        translate: '0 -50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '1.5rem',
        height: '1.5rem',
        margin: 0,
        padding: 0,
        border: 0,
        borderRadius: 'var(--radius-sm)',
        background: 'none',
        color: 'var(--muted-foreground)',
        cursor: 'pointer',
        '& svg': { width: '0.875rem', height: '0.875rem' },
        '&:hover, &[aria-pressed="true"]': { color: 'var(--foreground)' },
        // A fine pointer finds the lock on hover or focus, as upstream shows it; a touch screen always shows it.
        '@media (hover: hover) and (pointer: fine)': {
          opacity: 0,
          ':where([data-create-picker]:hover, [data-create-picker]:focus-within) &, &[aria-pressed="true"], &:focus-visible':
            { opacity: 1 },
        },
      },
      focusRing(),
    ),
  ),
  menu: css({ minWidth: '13rem', maxHeight: 'min(24rem, var(--available-height, 24rem))' }),
  footer: css({
    display: 'flex',
    flexDirection: 'column',
    gap: space(2),
    padding: space(3),
    borderBlockStart: '1px solid var(--border)',
    '& > button': { width: '100%' },
    [narrow]: { flexDirection: 'row', flexWrap: 'wrap', '& > button': { width: 'auto', flex: '1 1 8rem' } },
  }),
  code: css({ display: 'block', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }),
  status: css({
    ...textXs,
    margin: 0,
    paddingInline: space(3),
    paddingBlockEnd: space(3),
    color: 'var(--muted-foreground)',
    overflowWrap: 'anywhere',
    '&[data-kind="error"]': { color: 'var(--destructive)' },
    '&:empty': { ...visuallyHidden, padding: 0 },
  }),
  menuTrigger: css({ flex: '1 1 auto', justifyContent: 'space-between' }),
  welcomeArt: css({
    display: 'grid',
    placeItems: 'center',
    marginBlockEnd: space(2),
    aspectRatio: '2 / 1',
    borderRadius: 'var(--radius-lg)',
    backgroundColor: 'var(--primary)',
    color: 'var(--primary-foreground)',
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--text-2xl)',
    fontWeight: 700,
  }),
  noScript: css({
    ...textSm,
    margin: 0,
    padding: space(3),
    color: 'var(--muted-foreground)',
    '@media (scripting: enabled)': { display: 'none' },
  }),
}

interface PickerOption {
  value: string
  label: string
  disabled?: boolean
}

/** A radio group of a picker: one field of the preset, or for the menu picker, its color or its surface. */
interface PickerSection {
  name: string
  /** Names the group, such as Color, when the picker holds several. */
  label?: string
  value: string
  /** The choices in parts, with a line between them, each with its own heading if any, such as Sans. */
  parts: Array<{ label?: string; options: PickerOption[] }>
}

interface PickerSpec {
  /** The picker's name, which its data attribute and its lock carry. */
  id: string
  label: string
  /** The field the lock keeps on shuffle. */
  lock: PresetField
  value: (config: PresetConfig) => string
  sections: (config: PresetConfig, scheme: Scheme) => PickerSection[]
  /** The changes choosing `value` in `section` asks for. */
  change: (
    config: PresetConfig,
    section: string,
    value: string,
    solidAccent: PresetConfig['menuAccent'],
  ) => Partial<Record<PresetField, string>>
  indicator?: (config: PresetConfig) => RemixNode
  disabled?: (config: PresetConfig) => boolean
  /** Starts a new group in the customizer, with a line before it. */
  groupStart?: boolean
}

const labelOf = (options: readonly { value: string; label: string }[], value: string) =>
  options.find((option) => option.value === value)?.label ?? value

const grayNames = new Set<string>(baseColorOptions.map(({ value }) => value))

/** A theme or chart color picker's choices: the base color's own gray, then the colors. */
function colorParts(config: PresetConfig): PickerSection['parts'] {
  let offered = new Set<string>(themesForBaseColor(config.baseColor))
  let options = themeOptions.filter(({ value }) => offered.has(value))
  return [
    { options: options.filter(({ value }) => grayNames.has(value)) },
    { options: options.filter(({ value }) => !grayNames.has(value)) },
  ]
}

/** The fonts in their kinds, Sans, Mono and Serif, as upstream's font picker groups them. */
const fontParts: PickerSection['parts'] = (['sans', 'mono', 'serif'] as const).map((type) => ({
  label: `${type[0]!.toUpperCase()}${type.slice(1)}`,
  options: fontOptions.filter((font) => font.type === type),
}))

/** A swatch of a palette as upstream draws it: a gray's muted text, or a color's primary, in the dark scheme. */
function Swatch(handle: Handle<{ palette: string }>) {
  return () => {
    let palette = palettes[handle.props.palette]
    let color = grayNames.has(handle.props.palette) ? palette?.dark['muted-foreground'] : palette?.dark.primary
    return <span mix={[styles.indicator, styles.swatch]} style={{ backgroundColor: color ?? 'transparent' }} />
  }
}

function FontSample(handle: Handle<{ font: string }>) {
  return () => {
    let family = fontOptions.find((font) => font.value === handle.props.font)?.family
    return (
      <span aria-hidden="true" mix={styles.indicator} style={{ fontFamily: family }}>
        Aa
      </span>
    )
  }
}

function RadiusIcon() {
  return () => (
    <span mix={styles.indicator}>
      <Icon>
        <path d="M4 20v-5C4 8.9 8.9 4 15 4h5" />
      </Icon>
    </span>
  )
}

function LockIcon(handle: Handle<{ locked: boolean }>) {
  return () => (
    <Icon>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d={handle.props.locked ? 'M8 11V7a4 4 0 0 1 8 0v4' : 'M8 11V7a4 4 0 0 1 7.75-1.4'} />
    </Icon>
  )
}

function MenuIcon() {
  return () => (
    <Icon>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Icon>
  )
}

const pickers: PickerSpec[] = [
  {
    id: 'style',
    label: 'Style',
    lock: 'style',
    value: (config) => labelOf(styleOptions, config.style),
    sections: (config) => [{ name: 'style', value: config.style, parts: [{ options: [...styleOptions] }] }],
    change: (_config, _section, value) => ({ style: value }),
  },
  {
    id: 'baseColor',
    label: 'Base Color',
    lock: 'baseColor',
    groupStart: true,
    value: (config) => labelOf(baseColorOptions, config.baseColor),
    sections: (config) => [{ name: 'baseColor', value: config.baseColor, parts: [{ options: [...baseColorOptions] }] }],
    change: (_config, _section, value) => ({ baseColor: value }),
    indicator: (config) => <Swatch palette={config.baseColor} />,
  },
  {
    id: 'theme',
    label: 'Theme',
    lock: 'theme',
    value: (config) => labelOf(themeOptions, config.theme),
    sections: (config) => [{ name: 'theme', value: config.theme, parts: colorParts(config) }],
    change: (_config, _section, value) => ({ theme: value }),
    indicator: (config) => <Swatch palette={config.theme} />,
  },
  {
    id: 'chartColor',
    label: 'Chart Color',
    lock: 'chartColor',
    value: (config) => labelOf(themeOptions, config.chartColor),
    sections: (config) => [{ name: 'chartColor', value: config.chartColor, parts: colorParts(config) }],
    change: (_config, _section, value) => ({ chartColor: value }),
    indicator: (config) => <Swatch palette={config.chartColor} />,
  },
  {
    id: 'fontHeading',
    label: 'Heading',
    lock: 'fontHeading',
    groupStart: true,
    value: (config) => labelOf(fontOptions, config.fontHeading === 'inherit' ? config.font : config.fontHeading),
    sections: (config) => [
      {
        name: 'fontHeading',
        value: config.fontHeading,
        parts: [{ options: [{ value: 'inherit', label: labelOf(fontOptions, config.font) }] }, ...fontParts],
      },
    ],
    change: (_config, _section, value) => ({ fontHeading: value }),
    indicator: (config) => <FontSample font={config.fontHeading === 'inherit' ? config.font : config.fontHeading} />,
  },
  {
    id: 'font',
    label: 'Font',
    lock: 'font',
    value: (config) => labelOf(fontOptions, config.font),
    sections: (config) => [{ name: 'font', value: config.font, parts: fontParts }],
    change: (_config, _section, value) => ({ font: value }),
    indicator: (config) => <FontSample font={config.font} />,
  },
  {
    id: 'iconLibrary',
    label: 'Icon Library',
    lock: 'iconLibrary',
    groupStart: true,
    value: (config) => labelOf(iconLibraryOptions, config.iconLibrary),
    sections: (config) => [
      { name: 'iconLibrary', value: config.iconLibrary, parts: [{ options: [...iconLibraryOptions] }] },
    ],
    change: (_config, _section, value) => ({ iconLibrary: value }),
  },
  {
    id: 'radius',
    label: 'Radius',
    lock: 'radius',
    value: (config) => labelOf(radiusOptions, styleRadius(config)),
    sections: (config) => [
      {
        name: 'radius',
        value: styleRadius(config),
        parts: [
          { options: radiusOptions.filter(({ value }) => value === 'default') },
          {
            options: radiusOptions
              .filter(({ value }) => value !== 'default')
              .map((option) => ({ ...option, disabled: config.style === 'rhea' && option.value === 'large' })),
          },
        ],
      },
    ],
    change: (_config, _section, value) => ({ radius: value }),
    indicator: () => <RadiusIcon />,
    // Lyra and Sera have no radius, as upstream's picker shows them.
    disabled: (config) => config.style === 'lyra' || config.style === 'sera',
  },
  {
    id: 'menuColor',
    label: 'Menu',
    lock: 'menuColor',
    groupStart: true,
    value: (config) => {
      let { color, surface } = menuChoices(config.menuColor)
      return `${color === 'inverted' ? 'Inverted' : 'Default'} / ${surface === 'translucent' ? 'Translucent' : 'Solid'}`
    },
    sections: (config, scheme) => {
      let { color, surface } = menuChoices(config.menuColor)
      return [
        {
          name: 'color',
          label: 'Color',
          value: color,
          parts: [
            {
              options: [
                { value: 'default', label: 'Default' },
                // An inverted menu is a dark one, which a dark page already shows, as upstream disables it.
                { value: 'inverted', label: 'Inverted', disabled: scheme === 'dark' },
              ],
            },
          ],
        },
        {
          name: 'surface',
          label: 'Appearance',
          value: surface,
          parts: [
            {
              options: [
                { value: 'solid', label: 'Solid' },
                { value: 'translucent', label: 'Translucent' },
              ],
            },
          ],
        },
      ]
    },
    change: (config, section, value, solidAccent) => {
      let { color, surface } = menuChoices(config.menuColor)
      if (section === 'color') return { menuColor: menuColorOf(value as typeof color, surface) }
      let translucent = value === 'translucent'
      // Back on a solid menu, the accent it had before returns, as upstream's picker keeps it.
      return {
        menuColor: menuColorOf(color, value as typeof surface),
        menuAccent: translucent ? 'subtle' : solidAccent,
      }
    },
  },
  {
    id: 'menuAccent',
    label: 'Menu Accent',
    lock: 'menuAccent',
    value: (config) => labelOf(menuAccentOptions, config.menuAccent),
    sections: (config) => [
      {
        name: 'menuAccent',
        value: config.menuAccent,
        parts: [
          {
            // A translucent menu takes only the subtle accent.
            options: menuAccentOptions.map((option) => ({
              ...option,
              disabled: option.value === 'bold' && menuChoices(config.menuColor).surface === 'translucent',
            })),
          },
        ],
      },
    ],
    change: (_config, _section, value) => ({ menuAccent: value }),
  },
]

type DialogName = 'none' | 'open-preset' | 'reset' | 'navigate' | 'welcome' | 'get-code'

const isApple = () => /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent)

function deviceDark() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export const CreateEditor = clientEntry(import.meta.url, function CreateEditor(handle: Handle<CreateEditorProps>) {
  let config: PresetConfig = defaultPreset
  let item = defaultItem
  let history: EditorHistory = startHistory(encodePreset(defaultPreset))
  let locks = new Set<PresetField>()
  let preview: PresetConfig | undefined
  let previewTimer: ReturnType<typeof setTimeout> | undefined
  let solidAccent: PresetConfig['menuAccent'] = defaultPreset.menuAccent
  let openDialog: DialogName = 'none'
  let presetInput = ''
  let presetError = ''
  let copied = false
  let copiedTimer: ReturnType<typeof setTimeout> | undefined
  let notice: { kind: 'info' | 'error'; text: string } | undefined
  let mobile = false
  let scheme: Scheme = 'light'
  let apple = false
  let running = false
  /** Whether O, R, D and Shift+R run their commands, in the editor and its preview. */
  let characterKeys = true
  let frame: HTMLIFrameElement | null = null
  /** The header button that opened Get Code last, which gets focus back when it closes. */
  let getCodeInvoker: HTMLElement | null = null
  /** The URL the editor wrote last, so its own history entries don't read as Back or Forward. */
  let writtenHref = ''

  let shown = () => preview ?? config
  let itemOf = (name: string) => handle.props.items.find((entry) => entry.name === name) ?? handle.props.items[0]!

  let sendPreset = () => {
    frame?.contentWindow?.postMessage(presetMessage(shown()), window.location.origin)
  }

  let sendShortcuts = () => {
    frame?.contentWindow?.postMessage(shortcutsMessage(characterKeys), window.location.origin)
  }

  let setCharacterKeys = (next: boolean) => {
    characterKeys = next
    try {
      if (next) window.localStorage.removeItem(shortcutsStorageKey)
      else window.localStorage.setItem(shortcutsStorageKey, shortcutsOff)
    } catch {
      // A blocked storage keeps the choice for this visit only.
    }
    sendShortcuts()
    void handle.update()
  }

  let say = (kind: 'info' | 'error', text: string) => {
    // Clears first, so the same message twice is announced twice.
    notice = undefined
    void handle.update().then(() => {
      notice = { kind, text }
      void handle.update()
    })
  }

  let writeUrl = (mode: 'push' | 'replace') => {
    writtenHref = new URL(editorHref(window.location.pathname, config, item), window.location.href).href
    void updateUrl(writtenHref, { history: mode, signal: handle.signal })
  }

  let show = (next: PresetConfig) => {
    config = next
    if (menuChoices(next.menuColor).surface === 'solid') solidAccent = next.menuAccent
    clearPreview()
    sendPreset()
  }

  /**
   * Commits a preset: the frame shows it, the share link holds it in place,
   * and undo can go back to the one before (C-3628).
   */
  let commit = (next: PresetConfig) => {
    if (encodePreset(next) === encodePreset(config)) {
      clearPreview()
      void handle.update()
      return
    }
    show(next)
    history = recordHistory(history, encodePreset(next))
    writeUrl('replace')
    void handle.update()
  }

  /** Undo and redo change only the preset, on the current canvas, and update the share link in place, as upstream's do (C-3628). */
  let travel = (next: EditorHistory) => {
    if (next === history) return
    let parsed = parsePresetCode(historyCode(next))
    if (!parsed.ok) return
    history = next
    show(parsed.config)
    writeUrl('replace')
    void handle.update()
  }

  function clearPreview() {
    if (previewTimer !== undefined) clearTimeout(previewTimer)
    previewTimer = undefined
    if (!preview) return
    preview = undefined
    sendPreset()
  }

  let previewChange = (changes: Partial<Record<PresetField, string>>) => {
    if (previewTimer !== undefined) clearTimeout(previewTimer)
    previewTimer = setTimeout(() => {
      previewTimer = undefined
      let applied = updatePreset(config, changes)
      if (!applied.ok) return
      let same = encodePreset(applied.config) === encodePreset(preview ?? config)
      preview = encodePreset(applied.config) === encodePreset(config) ? undefined : applied.config
      if (!same) sendPreset()
    }, previewDelay)
  }

  let choose = (spec: PickerSpec, section: string, value: string) => {
    let applied = updatePreset(config, spec.change(config, section, value, solidAccent))
    if (applied.ok) commit(applied.config)
  }

  let setItem = (name: string) => {
    let next = itemOf(name).name
    openDialog = 'none'
    if (next === item) {
      void handle.update()
      return
    }
    item = next
    writeUrl('push')
    void handle.update()
  }

  let setDialog = (next: DialogName) => {
    if (openDialog === 'welcome' && next !== 'welcome') {
      try {
        window.localStorage.setItem(welcomeStorageKey, 'true')
      } catch {
        // A blocked storage shows the introduction again next time.
      }
    }
    if (next === 'open-preset' || openDialog === 'open-preset') {
      presetInput = ''
      presetError = ''
    }
    openDialog = next
    void handle.update()
  }

  let toggleTheme = () => {
    let keeper = pageTheme()
    keeper.set(nextScheme(keeper.choice, deviceDark()))
  }

  let copy = async (text: string, done: () => void, failed: string) => {
    try {
      if (!navigator.clipboard) throw new Error('No clipboard')
      await navigator.clipboard.writeText(text)
      done()
    } catch {
      say('error', failed)
    }
  }

  let copyPreset = () => {
    let text = `--preset ${encodePreset(config)}`
    void copy(
      text,
      () => {
        copied = true
        if (copiedTimer !== undefined) clearTimeout(copiedTimer)
        copiedTimer = setTimeout(() => {
          copied = false
          void handle.update()
        }, 2000)
        say('info', `Copied ${text} to the clipboard.`)
      },
      `The clipboard refused the preset. Copy it by hand: ${text}`,
    )
  }

  let share = () => {
    let link = new URL(editorHref(window.location.pathname, config, item), window.location.href).href
    void copy(
      link,
      () => say('info', 'Copied a link to this preset to the clipboard.'),
      `The clipboard refused the link. Copy it from the address bar: ${link}`,
    )
  }

  let openPreset = (event: SubmitEvent) => {
    event.preventDefault()
    let parsed = parsePresetText(presetInput)
    if (!parsed.ok) {
      presetError = parsed.failure.message
      void handle.update()
      return
    }
    setDialog('none')
    commit(parsed.config)
    say('info', `Opened preset ${parsed.code}.`)
  }

  let run = (command: EditorCommand) => {
    switch (command) {
      case 'navigate':
        return setDialog(openDialog === 'navigate' ? 'none' : 'navigate')
      case 'open-preset':
        return setDialog('open-preset')
      case 'shuffle': {
        let next = shufflePreset(config, locks)
        if (encodePreset(next) === encodePreset(config)) say('info', 'Every preset to shuffle to would change a lock.')
        else commit(next)
        return
      }
      case 'toggle-theme':
        return toggleTheme()
      case 'undo':
        return travel(undoHistory(history))
      case 'redo':
        return travel(redoHistory(history))
      case 'reset':
        if (openDialog !== 'reset') return setDialog('reset')
        setDialog('none')
        return commit(resetPreset(config))
    }
  }

  let overlay = (): OpenOverlay => {
    if (openDialog === 'reset') return 'reset'
    if (openDialog === 'navigate') return 'navigate'
    return document.querySelector('dialog[open], [popover]:popover-open') ? 'other' : 'none'
  }

  /** Shows the preset and canvas the URL names, as a reload, Back or Forward leaves it. */
  let readUrl = (record: boolean) => {
    let read = readEditorUrl(
      window.location.search,
      handle.props.items.map((entry) => entry.name),
      config,
    )
    item = read.item
    if (read.failure) {
      say(
        'error',
        `The address names no preset the editor can open, so it kept ${encodePreset(config)}. ${read.failure.message}`,
      )
    }
    if (encodePreset(read.config) !== encodePreset(config)) {
      show(read.config)
      if (record) history = recordHistory(history, encodePreset(read.config))
    }
  }

  let start = ref((_node, signal) => {
    running = true
    apple = isApple()
    readUrl(false)
    history = startHistory(encodePreset(config))
    // The URL always names the preset, as upstream writes it on the first visit.
    if (!new URLSearchParams(window.location.search).has('preset')) writeUrl('replace')
    else writtenHref = window.location.href

    mobile = watchMobile((next) => {
      mobile = next
      void handle.update()
    }, signal)

    let keeper = pageTheme()
    let readScheme = () => {
      scheme = resolveScheme(keeper.choice, deviceDark())
      void handle.update()
    }
    keeper.addEventListener('change', readScheme, { signal })
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', readScheme, { signal })
    scheme = resolveScheme(keeper.choice, deviceDark())

    /**
     * Back and Forward restore a visited canvas with the preset its share
     * link held. Like a preset from any other URL change, it joins the undo
     * history, as upstream's history records every preset its URL shows.
     */
    let onTraverse = () => {
      if (window.location.href === writtenHref || window.location.pathname !== new URL(writtenHref).pathname) return
      writtenHref = window.location.href
      readUrl(true)
      void handle.update()
    }
    window.addEventListener('popstate', onTraverse, { signal })

    // The header's Get Code button is the site's chrome, a client entry beside this one, so it asks through the document.
    document.addEventListener(
      appActionType,
      (event) => {
        if (event.action !== getCodeAction.name || event.defaultPrevented) return
        event.preventDefault()
        getCodeInvoker = event.target instanceof HTMLElement ? event.target : null
        clearPreview()
        setDialog('get-code')
      },
      { signal },
    )
    let navigation = (window as { navigation?: EventTarget }).navigation
    navigation?.addEventListener('currententrychange', onTraverse, { signal })

    document.addEventListener(
      'keydown',
      (event) => {
        if (event.defaultPrevented) return
        let command = shortcutCommand(event, isEditableTarget(event.target), overlay(), characterKeys)
        if (!command) return
        event.preventDefault()
        run(command)
      },
      { signal },
    )

    window.addEventListener(
      'message',
      (event) => {
        if (event.origin !== window.location.origin || !frame || event.source !== frame.contentWindow) return
        let message = readFrameMessage(event.data)
        if (message?.type === 'ready') {
          sendShortcuts()
          sendPreset()
        } else if (message?.type === 'command' && acceptsFrameCommand(message.command, characterKeys)) {
          run(message.command)
        }
      },
      { signal },
    )

    signal.addEventListener('abort', () => {
      if (previewTimer !== undefined) clearTimeout(previewTimer)
      if (copiedTimer !== undefined) clearTimeout(copiedTimer)
    })

    try {
      characterKeys = readCharacterKeys(window.localStorage.getItem(shortcutsStorageKey))
    } catch {
      characterKeys = true
    }
    // A frame that said it was ready before this listener ran never hears back, so it gets both now; one still loading asks again.
    sendShortcuts()
    sendPreset()

    let welcomed = false
    try {
      welcomed = window.localStorage.getItem(welcomeStorageKey) !== null
    } catch {
      welcomed = true
    }
    if (!welcomed) openDialog = 'welcome'
    void handle.update()
  })

  /** Keeps the frame, to address its window. */
  let keepFrame = ref((node, signal) => {
    frame = node as HTMLIFrameElement
    signal.addEventListener('abort', () => {
      if (frame === node) frame = null
    })
  })

  /** A frame that loads again, such as after a reload inside it, gets the setting and the preset again. */
  let reloadFrame = on<HTMLIFrameElement, 'load'>('load', () => {
    sendShortcuts()
    sendPreset()
  })

  let modKey = (key: string) => (apple ? `⌘${key}` : `Ctrl+${key}`)
  /** A single key's hint, shown only while single-key shortcuts are on. */
  let characterKey = (key: string) => (characterKeys ? <span mix={menu.shortcut()}>{key}</span> : null)

  function Picker(pickerHandle: Handle<{ spec: PickerSpec }>) {
    return () => {
      let { spec } = pickerHandle.props
      let locked = locks.has(spec.lock)
      let disabled = spec.disabled?.(config) ?? false
      let sections = spec.sections(config, scheme)
      let value = spec.value(config)
      let lockLabel = `${locked ? 'Unlock' : 'Lock'} ${spec.label}`

      /** Previews a choice under the pointer or the keys; a touch only commits. */
      let previewOption = (section: string, option: PickerOption) => [
        on<HTMLButtonElement, 'pointermove'>('pointermove', (event) => {
          if (event.pointerType === 'touch' || option.disabled) return
          previewChange(spec.change(config, section, option.value, solidAccent))
        }),
        on<HTMLButtonElement, 'focus'>('focus', () => {
          if (option.disabled) return
          previewChange(spec.change(config, section, option.value, solidAccent))
        }),
      ]

      return (
        <div data-create-picker={spec.id} mix={styles.picker}>
          <menu.Context disabled={disabled}>
            <button mix={[styles.trigger, menu.trigger()]}>
              <span mix={styles.triggerText}>
                <span mix={styles.triggerLabel}>{spec.label}</span>
                <span mix={styles.triggerValue} data-create-value="">
                  {value}
                </span>
              </span>
            </button>
            <div
              aria-label={spec.label}
              mix={[
                menu.content({
                  side: mobile ? 'top' : 'inline-end',
                  align: mobile ? 'center' : 'start',
                  sideOffset: mobile ? 8 : 20,
                }),
                styles.menu,
                on('pointerleave', () => clearPreview()),
                onMenuOpenChange((event) => {
                  if (!event.open) clearPreview()
                }),
              ]}
            >
              {sections.map((section, sectionIndex) => (
                <>
                  {sectionIndex > 0 ? <hr mix={menu.separator()} /> : null}
                  <menu.RadioContext value={section.value}>
                    <div
                      key={section.name}
                      data-create-section={section.name}
                      aria-label={section.label ? undefined : spec.label}
                      mix={[
                        menu.radioGroup(),
                        onMenuValueChange((event) => {
                          if (event.defaultPrevented) return
                          choose(spec, section.name, event.value)
                        }),
                      ]}
                    >
                      {section.label ? <div mix={menu.label()}>{section.label}</div> : null}
                      {section.parts.map((part, partIndex) => (
                        <>
                          {partIndex > 0 ? <hr mix={menu.separator()} /> : null}
                          {part.label ? (
                            <div aria-hidden="true" mix={menu.label()}>
                              {part.label}
                            </div>
                          ) : null}
                          {part.options.map((option) => (
                            <button
                              key={option.value}
                              disabled={option.disabled}
                              mix={[
                                menu.radioItem({ value: option.value, closeOnClick: mobile }),
                                ...previewOption(section.name, option),
                              ]}
                            >
                              {option.label}
                            </button>
                          ))}
                        </>
                      ))}
                    </div>
                  </menu.RadioContext>
                </>
              ))}
            </div>
          </menu.Context>
          {spec.indicator?.(config)}
          <button
            type="button"
            aria-pressed={locked ? 'true' : 'false'}
            aria-label={lockLabel}
            title={lockLabel}
            data-create-lock={spec.lock}
            mix={[
              styles.lock,
              on('click', () => {
                if (locks.has(spec.lock)) locks.delete(spec.lock)
                else locks.add(spec.lock)
                void handle.update()
              }),
            ]}
          >
            <LockIcon locked={locked} />
          </button>
        </div>
      )
    }
  }

  function MainMenu() {
    return () => (
      <menu.Context>
        <button aria-label="Editor menu" data-create-menu="" mix={[styles.trigger, styles.menuTrigger, menu.trigger()]}>
          <span>Menu</span>
          <MenuIcon />
        </button>
        <div
          mix={[
            menu.content({ side: mobile ? 'top' : 'inline-end', align: 'start', sideOffset: mobile ? 8 : 20 }),
            styles.menu,
          ]}
        >
          <div mix={menu.group()}>
            <button mix={[menu.item(), on('click', () => run('navigate'))]}>
              Navigate… <span mix={menu.shortcut()}>{modKey('P')}</span>
            </button>
            <button mix={[menu.item(), on('click', () => run('open-preset'))]}>Open Preset… {characterKey('O')}</button>
            <button mix={[menu.item(), on('click', () => run('shuffle'))]}>Shuffle {characterKey('R')}</button>
            <button mix={[menu.item(), on('click', () => run('toggle-theme'))]}>Light/Dark {characterKey('D')}</button>
          </div>
          <hr mix={menu.separator()} />
          <div mix={menu.group()}>
            <button disabled={!canUndo(history)} mix={[menu.item(), on('click', () => run('undo'))]}>
              Undo <span mix={menu.shortcut()}>{modKey('Z')}</span>
            </button>
            <button disabled={!canRedo(history)} mix={[menu.item(), on('click', () => run('redo'))]}>
              Redo <span mix={menu.shortcut()}>{apple ? '⇧⌘Z' : 'Ctrl+Shift+Z'}</span>
            </button>
            <button mix={[menu.item(), on('click', share)]}>Copy Link</button>
          </div>
          <hr mix={menu.separator()} />
          <button mix={[menu.item(), on('click', () => run('reset'))]}>Reset… {characterKey('⇧R')}</button>
          <hr mix={menu.separator()} />
          <button
            data-create-character-keys=""
            mix={[
              menu.checkboxItem({ checked: characterKeys }),
              onMenuCheckedChange((event) => setCharacterKeys(event.checked)),
            ]}
          >
            Single-key shortcuts
          </button>
        </div>
      </menu.Context>
    )
  }

  return () => {
    let current = itemOf(item)
    let code = encodePreset(config)
    let groups = [...new Set(handle.props.items.map((entry) => entry.group))]
    let presetErrorId = 'create-preset-error'

    return (
      <div
        data-create-editor=""
        data-running={running ? '' : undefined}
        data-docs-app-ready={running ? '' : undefined}
        data-preset={code}
        mix={[styles.editor, start]}
      >
        <div data-create-preview="" mix={styles.preview}>
          <iframe
            key={current.name}
            src={current.preview}
            title={`Preview: ${current.title}`}
            data-create-frame={current.name}
            mix={[styles.frame, keepFrame, reloadFrame]}
          />
        </div>
        <section aria-labelledby="create-customizer-title" data-create-customizer="" mix={styles.customizer}>
          <h2 id="create-customizer-title" mix={styles.heading}>
            Customize
          </h2>
          <div mix={styles.customizerHead}>
            <MainMenu />
          </div>
          <p mix={styles.noScript}>The editor runs with JavaScript.</p>
          <ul mix={styles.pickers} data-create-pickers="">
            {pickers.map((spec) => (
              <>
                {spec.groupStart ? <li role="presentation" aria-hidden="true" mix={styles.separator} /> : null}
                <li key={spec.id}>
                  <Picker spec={spec} />
                </li>
              </>
            ))}
          </ul>
          <div mix={styles.footer}>
            <button
              data-create-copy=""
              title={`--preset ${code}`}
              mix={[button({ variant: 'outline' }), on('click', copyPreset)]}
            >
              <span mix={styles.code}>{copied ? 'Copied' : `--preset ${code}`}</span>
            </button>
            <button mix={[button({ variant: 'outline' }), on('click', () => run('open-preset'))]}>
              {mobile ? 'Open' : 'Open Preset'}
            </button>
            <button mix={[button({ variant: 'outline' }), on('click', () => run('shuffle'))]}>Shuffle</button>
            <button mix={[button({ variant: 'outline' }), on('click', share)]}>Share</button>
          </div>
          <p role="status" data-create-status="" data-kind={notice?.kind} mix={styles.status}>
            {notice?.text}
          </p>
        </section>

        <dialog.Context open={openDialog === 'open-preset'}>
          <dialog
            data-create-open-preset=""
            mix={[dialog.content(), onDialogChange((event) => setDialog(event.open ? 'open-preset' : 'none'))]}
          >
            <form noValidate mix={on<HTMLFormElement, 'submit'>('submit', openPreset)}>
              <div mix={dialog.header()}>
                <h2 mix={dialog.title()}>Open Preset</h2>
                <p mix={dialog.description()}>Paste a preset code to load a saved configuration.</p>
              </div>
              <div mix={field({ invalid: Boolean(presetError) })}>
                <label for="create-preset-code" mix={field.label()}>
                  Preset code
                </label>
                <input
                  id="create-preset-code"
                  name="preset"
                  placeholder="b0 or --preset b0"
                  autocapitalize="none"
                  autocomplete="off"
                  spellcheck={false}
                  aria-invalid={presetError ? 'true' : undefined}
                  aria-describedby={describedBy(presetError && presetErrorId)}
                  mix={[
                    input(),
                    on('input', (event) => {
                      presetInput = (event.currentTarget as HTMLInputElement).value
                      if (presetError) {
                        presetError = ''
                        void handle.update()
                      }
                    }),
                  ]}
                />
                <FieldError id={presetErrorId}>{presetError || null}</FieldError>
              </div>
              <div mix={dialog.footer()}>
                <button mix={[button({ variant: 'outline' }), dialog.close()]}>Cancel</button>
                <button type="submit" mix={button()}>
                  Open
                </button>
              </div>
            </form>
            <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), dialog.close({ corner: true })]}>
              <XIcon />
              <span mix={styles.heading}>Close</span>
            </button>
          </dialog>
        </dialog.Context>

        <GetCodeDialog
          open={openDialog === 'get-code'}
          onOpenChange={(open) => setDialog(open ? 'get-code' : 'none')}
          config={config}
          setup={handle.props.setup}
          returnFocus={() => getCodeInvoker}
        />

        <dialog.Context role="alertdialog" open={openDialog === 'reset'}>
          <dialog
            data-create-reset=""
            mix={[
              alertDialog.content({ size: 'sm' }),
              onDialogChange((event) => setDialog(event.open ? 'reset' : 'none')),
            ]}
          >
            <div mix={alertDialog.header()}>
              <h2 mix={dialog.title()}>Reset to defaults?</h2>
              <p mix={dialog.description()}>This will reset all customization options to their default values.</p>
            </div>
            <div mix={alertDialog.footer()}>
              <button autofocus mix={[button({ variant: 'outline' }), dialog.close()]}>
                Cancel
              </button>
              <button mix={[button(), alertDialog.action(), on('click', () => run('reset'))]}>Reset</button>
            </div>
          </dialog>
        </dialog.Context>

        <dialog.Context open={openDialog === 'navigate'}>
          <dialog mix={[command.dialog(), onDialogChange((event) => setDialog(event.open ? 'navigate' : 'none'))]}>
            <h2 mix={[dialog.title(), styles.heading]}>Open a canvas</h2>
            <p mix={[dialog.description(), styles.heading]}>
              Search the style sample, the components' examples and the blocks.
            </p>
            <command.Context loop label="Search canvases">
              <div mix={command.root()}>
                <div mix={command.inputGroup()}>
                  <SearchIcon />
                  <input placeholder="Search" mix={command.input()} />
                </div>
                <div mix={command.list()}>
                  <p mix={command.empty()}>No items found.</p>
                  {groups.map((group) => (
                    <div key={group} mix={command.group({ heading: group })}>
                      {handle.props.items
                        .filter((entry) => entry.group === group)
                        .map((entry) => (
                          <div
                            key={entry.name}
                            mix={[
                              command.item({
                                value: `${entry.group} ${entry.title} ${entry.name}`,
                                keywords: [entry.name],
                                checked: entry.name === item,
                              }),
                              onCommandSelect(() => setItem(entry.name)),
                            ]}
                          >
                            {entry.title}
                          </div>
                        ))}
                    </div>
                  ))}
                </div>
              </div>
            </command.Context>
          </dialog>
        </dialog.Context>

        <dialog.Context open={openDialog === 'welcome'}>
          <dialog
            data-create-welcome=""
            mix={[dialog.content(), onDialogChange((event) => setDialog(event.open ? 'welcome' : 'none'))]}
          >
            <div aria-hidden="true" mix={styles.welcomeArt}>
              RemixCN
            </div>
            <div mix={dialog.header()}>
              <h2 mix={dialog.title()}>Build your own RemixCN</h2>
              <p mix={dialog.description()}>
                Customize everything from the ground up. Pick your style, colors, fonts, radius and menus, and watch the
                preview change.
              </p>
            </div>
            <div mix={dialog.footer()}>
              <button mix={[button({ variant: 'outline' }), dialog.close(), css({ width: '100%' })]}>
                Get Started
              </button>
            </div>
          </dialog>
        </dialog.Context>
      </div>
    )
  }
})
