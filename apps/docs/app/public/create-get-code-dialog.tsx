// The Create editor's Get Code dialog, after shadcn/create's project form at
// the commit SOURCES.md pins (MIT, Copyright (c) 2023 shadcn):
// components/project-form.tsx. Three tabs show what the committed preset
// installs: New Project's steps for each package manager, Existing Project's
// steps for the full preset, its theme or its fonts, both with shadcn's CLI
// and the registry's files, and Theme Tokens' CSS. A preview that a picker shows while the pointer rests on a
// choice never reaches it. Each copy says in a status whether it worked, and
// when the browser refuses it, selects the text so the keyboard copies it.
// Built from RemixCN's Dialog, Tabs, Radio Group, Field and Button.
import { css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import type { PresetConfig } from '../../../../packages/cli/src/preset.ts'
import { CheckIcon, CopyIcon, XIcon } from '../../../../registry/lib/icons.tsx'
import { visuallyHidden } from '../../../../registry/lib/styles.ts'
import { button } from '../../../../registry/ui/button.tsx'
import { dialog, onDialogChange } from '../../../../registry/ui/dialog.tsx'
import { field } from '../../../../registry/ui/field.tsx'
import { radio, radioGroup } from '../../../../registry/ui/radio-group.tsx'
import { onTabsChange, tabs } from '../../../../registry/ui/tabs.tsx'
import {
  applyModes,
  getCodeOutput,
  getCodeTabs,
  linkedStyleSheets,
  linkSnippet,
  packageManagers,
  presetStyleSheets,
} from './create-get-code.ts'
import type { ApplyMode, GetCodeSetup, GetCodeTab, PackageManager } from './create-get-code.ts'

export interface GetCodeDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** The committed preset, never one a picker only previews. */
  config: PresetConfig
  setup: GetCodeSetup
  /** Where focus returns when the dialog closes: the header's Get Code button. */
  returnFocus: () => HTMLElement | null
}

/** What a copy copied: a project's steps, the links to its stylesheets, or the theme. */
type CopyTarget = 'new-project' | 'new-project-links' | 'existing-project' | 'existing-project-links' | 'theme'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const isMac = () => /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent)

const styles = {
  content: css({
    '--get-code-inset': space(6),
    '@media (width < 40rem)': { '--get-code-inset': space(4) },
    padding: 0,
    gap: 0,
    '&[open]': { gap: 0 },
    '& > [data-corner]': { insetBlockStart: space(4) },
  }),
  header: css({
    paddingInline: 'var(--get-code-inset)',
    paddingBlock: space(5),
    borderBlockEnd: '1px solid var(--border)',
  }),
  hidden: css(visuallyHidden),
  tabs: css({ gap: 0 }),
  tabList: css({
    marginInline: 'var(--get-code-inset)',
    marginBlockStart: space(4),
    maxWidth: 'calc(100% - 2 * var(--get-code-inset))',
    flexWrap: 'wrap',
    height: 'auto',
  }),
  panel: css({
    display: 'grid',
    gap: space(4),
    minWidth: 0,
    padding: 'var(--get-code-inset)',
    paddingBlockStart: space(4),
  }),
  setup: css({ display: 'grid', gap: space(2), minWidth: 0 }),
  pane: css({
    minWidth: 0,
    overflow: 'hidden',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-xl)',
  }),
  paneHead: css({
    display: 'flex',
    alignItems: 'center',
    gap: space(2),
    minHeight: space(10),
    paddingInlineStart: space(1),
    paddingInlineEnd: space(1.5),
    borderBlockEnd: '1px solid var(--border)',
  }),
  paneTitle: css({
    minWidth: 0,
    paddingInlineStart: space(2),
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    fontFamily: 'var(--font-mono)',
    color: 'var(--muted-foreground)',
  }),
  paneCopy: css({ marginInlineStart: 'auto', flex: 'none' }),
  managers: css({ backgroundColor: 'transparent', fontFamily: 'var(--font-mono)' }),
  code: css({
    margin: 0,
    padding: space(3),
    overflow: 'auto',
    backgroundColor: 'var(--muted)',
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--text-sm)',
    lineHeight: 1.5,
    whiteSpace: 'pre',
    '&[data-wrap]': { whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' },
    '&[data-tall]': { maxHeight: '45svh' },
  }),
  copy: css({ width: '100%' }),
  status: css({
    margin: 0,
    fontSize: 'var(--text-xs)',
    lineHeight: 'var(--text-xs--line-height)',
    color: 'var(--muted-foreground)',
    overflowWrap: 'anywhere',
    '&[data-kind="error"]': { color: 'var(--destructive)' },
    '&:empty': { ...visuallyHidden },
  }),
}

/**
 * The apply modes as choice cards, as Field's example draws them. The group
 * holds its own value, as Radio Group's controlled example does, and tells
 * the dialog. The panel mounts it again with the current mode.
 */
function ApplyModes(handle: Handle<{ initial: ApplyMode; onChange: (mode: ApplyMode) => void }>) {
  let value = handle.props.initial
  return () => (
    <div
      role="radiogroup"
      aria-label="Apply"
      mix={[
        radioGroup({ value }),
        on('change', (event) => {
          // A radio's change means it was chosen. Its checked state reads the group's value again by now.
          let target = event.target
          if (!(target instanceof HTMLInputElement)) return
          let next = applyModes.find((option) => option.value === target.value)?.value
          if (!next) return
          value = next
          void handle.update()
          handle.props.onChange(next)
        }),
      ]}
    >
      {applyModes.map((option) => {
        let id = `get-code-apply-${option.value}`
        return (
          <label key={option.value} for={id} mix={field.label()}>
            <div mix={field({ orientation: 'horizontal' })}>
              <input
                type="radio"
                name="get-code-apply"
                value={option.value}
                id={id}
                checked={option.value === value}
                aria-labelledby={`${id}-title`}
                aria-describedby={`${id}-hint`}
                mix={radio()}
              />
              <div mix={field.content()}>
                <div id={`${id}-title`} mix={field.title()}>
                  {option.title}
                </div>
                <p id={`${id}-hint`} mix={field.description()}>
                  {option.description}
                </p>
              </div>
            </div>
          </label>
        )
      })}
    </div>
  )
}

export function GetCodeDialog(handle: Handle<GetCodeDialogProps>) {
  let tab: GetCodeTab = 'new-project'
  let manager: PackageManager = 'npm'
  let mode: ApplyMode = 'full'
  let copied: CopyTarget | undefined
  let copiedTimer: ReturnType<typeof setTimeout> | undefined
  let notice: { kind: 'info' | 'error'; text: string } | undefined
  let panes = new Map<string, HTMLElement>()
  /** Counts every change of what the dialog shows, so a copy that ends after one reports nothing. */
  let shown = 0
  /** The preset the dialog showed last. Back or Forward can change it while the dialog stays open. */
  let shownCode: string | undefined

  handle.signal.addEventListener('abort', () => clearTimeout(copiedTimer))

  let clearCopy = () => {
    shown += 1
    clearTimeout(copiedTimer)
    copiedTimer = undefined
    copied = undefined
    notice = undefined
  }

  let paneKey = (target: CopyTarget, variant?: string) => (variant === undefined ? target : `${target}:${variant}`)

  /** Selects the copied text, so a refused clipboard leaves the keyboard's copy to the visitor. */
  let selectPane = (target: CopyTarget) => {
    let pane = panes.get(target === 'new-project' ? paneKey(target, manager) : target)
    let selection = pane?.ownerDocument.getSelection()
    if (!pane || !selection) return
    let range = pane.ownerDocument.createRange()
    range.selectNodeContents(pane)
    selection.removeAllRanges()
    selection.addRange(range)
  }

  let copy = async (target: CopyTarget, text: string, what: string) => {
    clearCopy()
    let started = shown
    // A tab, package manager, mode, preset or another copy since the click shows other text: the result isn't its.
    let stale = () => handle.signal.aborted || shown !== started
    // Clears the last status first, so the same one twice is announced twice.
    await handle.update()
    if (stale()) return
    try {
      if (!navigator.clipboard) throw new Error('No clipboard')
      await navigator.clipboard.writeText(text)
    } catch {
      if (stale()) return
      selectPane(target)
      notice = {
        kind: 'error',
        text: `The browser didn't let the page copy ${what}. It's selected: press ${isMac() ? '⌘C' : 'Ctrl+C'} to copy it.`,
      }
      void handle.update()
      return
    }
    if (stale()) return
    copied = target
    notice = { kind: 'info', text: `Copied ${what} to the clipboard.` }
    copiedTimer = setTimeout(() => {
      copied = undefined
      void handle.update()
    }, 2000)
    void handle.update()
  }

  let keepPane = (target: CopyTarget, variant?: string) =>
    ref<HTMLElement>((node, signal) => {
      let key = paneKey(target, variant)
      panes.set(key, node)
      signal.addEventListener('abort', () => {
        if (panes.get(key) === node) panes.delete(key)
      })
    })

  let change = (next: () => void) => {
    next()
    clearCopy()
    void handle.update()
  }

  function CopyIconButton(iconHandle: Handle<{ target: CopyTarget; label: string; onCopy: () => void }>) {
    return () => (
      <button
        aria-label={iconHandle.props.label}
        data-get-code-copy-icon={iconHandle.props.target}
        mix={[button({ variant: 'ghost', size: 'icon-sm' }), styles.paneCopy, on('click', iconHandle.props.onCopy)]}
      >
        {copied === iconHandle.props.target ? <CheckIcon /> : <CopyIcon />}
      </button>
    )
  }

  return () => {
    let { open, onOpenChange, config, setup, returnFocus } = handle.props
    let output = getCodeOutput(setup, config)
    // Another preset shows other commands: what the earlier one copied, or still copies, isn't theirs.
    if (shownCode !== undefined && shownCode !== output.code) clearCopy()
    shownCode = output.code
    let current = output.newProject.find((command) => command.id === manager) ?? output.newProject[0]!
    let applied = output.apply[mode]
    let modeTitle = applyModes.find((option) => option.value === mode)!.title
    let newLinks = linkSnippet(setup, linkedStyleSheets('full'), true)
    let appliedLinks = linkSnippet(setup, linkedStyleSheets(mode))
    let written = linkedStyleSheets(mode).map((sheet) => `${setup.lib}/${sheet}`)
    let what: Record<CopyTarget, string> = {
      'new-project': `the ${current.label} commands`,
      'new-project-links': 'the stylesheet links',
      'existing-project': `the ${modeTitle.toLowerCase()} commands`,
      'existing-project-links': 'the stylesheet links',
      theme: 'the theme CSS',
    }
    let copyNewProject = () => void copy('new-project', current.code, what['new-project'])
    let copyNewLinks = () => void copy('new-project-links', newLinks, what['new-project-links'])
    let copyApply = () => void copy('existing-project', applied, what['existing-project'])
    let copyAppliedLinks = () => void copy('existing-project-links', appliedLinks, what['existing-project-links'])
    let copyTheme = () => void copy('theme', output.theme, what.theme)
    let copyLabel = (target: CopyTarget, label: string) => (copied === target ? 'Copied' : label)

    let linksPane = (target: 'new-project-links' | 'existing-project-links', code: string, onCopy: () => void) => (
      <div mix={styles.pane}>
        <div mix={styles.paneHead}>
          <span mix={styles.paneTitle}>TSX</span>
          <CopyIconButton target={target} label="Copy the stylesheet links" onCopy={onCopy} />
        </div>
        <pre
          mix={[styles.code, keepPane(target)]}
          tabIndex={0}
          aria-label="Stylesheet links"
          data-get-code-links={target}
          data-wrap=""
        >
          {code}
        </pre>
      </div>
    )

    let iconsNote = (
      <p data-get-code-icons="" mix={field.description()}>
        @remixcn/{output.icons} draws every component's icons in the preset's library: it replaces icons.tsx. A later
        add of a component asks before it replaces icons.tsx with RemixCN's default icons: answer no to keep the
        preset's.
      </p>
    )

    let status = (
      <p role="status" data-get-code-status="" data-kind={notice?.kind} mix={styles.status}>
        {notice?.text}
      </p>
    )

    return (
      <dialog.Context open={open}>
        <dialog
          data-get-code=""
          data-preset={output.code}
          mix={[
            dialog.content({ finalFocus: returnFocus }),
            styles.content,
            onDialogChange((event) => {
              if (!event.open) clearCopy()
              onOpenChange(event.open)
            }),
          ]}
        >
          <div mix={[dialog.header(), styles.header]}>
            <h2 mix={dialog.title()}>Get Code</h2>
            <p mix={dialog.description()}>
              Start an app with preset {output.code}, apply it to your app, or copy its theme.
            </p>
          </div>
          <tabs.Context value={tab}>
            <div
              mix={[
                tabs.root(),
                styles.tabs,
                onTabsChange((event) => {
                  let next = getCodeTabs.find((option) => option.value === event.value)?.value
                  if (event.defaultPrevented || !next) return
                  change(() => (tab = next))
                }),
              ]}
            >
              <div aria-label="Project type" mix={[tabs.list(), styles.tabList]}>
                {getCodeTabs.map((option) => (
                  <button key={option.value} mix={tabs.tab({ value: option.value })}>
                    {option.title}
                  </button>
                ))}
              </div>

              <div
                tabindex={-1}
                data-get-code-panel="new-project"
                mix={[tabs.panel({ value: 'new-project' }), styles.panel]}
              >
                <p mix={field.description()}>
                  Run these in the folder you keep your projects in. They start a Remix 3 app, set it up for shadcn's
                  CLI as the <a href={setup.guide}>installation guide</a> shows, add the theme and the preset's icons,
                  and write its fonts and theme.
                </p>
                <tabs.Context value={current.id}>
                  <div
                    mix={[
                      tabs.root(),
                      styles.pane,
                      onTabsChange((event) => {
                        event.stopPropagation()
                        let next = packageManagers.find((option) => option.id === event.value)?.id
                        if (event.defaultPrevented || !next) return
                        change(() => (manager = next))
                      }),
                    ]}
                  >
                    <div mix={styles.paneHead}>
                      <div aria-label="Package manager" mix={[tabs.list({ variant: 'line' }), styles.managers]}>
                        {output.newProject.map((command) => (
                          <button key={command.id} mix={tabs.tab({ value: command.id })}>
                            {command.label}
                          </button>
                        ))}
                      </div>
                      <CopyIconButton
                        target="new-project"
                        label={`Copy the ${current.label} commands`}
                        onCopy={copyNewProject}
                      />
                    </div>
                    {output.newProject.map((command) => (
                      <div key={command.id} tabindex={-1} mix={tabs.panel({ value: command.id })}>
                        <pre
                          mix={[styles.code, keepPane('new-project', command.id)]}
                          tabIndex={0}
                          aria-label={`${command.label} commands`}
                          data-get-code-command="new-project"
                          data-wrap=""
                          data-tall=""
                        >
                          {command.code}
                        </pre>
                      </div>
                    ))}
                  </div>
                </tabs.Context>
                <button data-get-code-copy="new-project" mix={[button(), styles.copy, on('click', copyNewProject)]}>
                  {copyLabel('new-project', 'Copy Commands')}
                </button>
                <p mix={field.description()}>Then link the stylesheets in the app's document, the theme's first:</p>
                {linksPane('new-project-links', newLinks, copyNewLinks)}
                {iconsNote}
                {status}
              </div>

              <div
                tabindex={-1}
                data-get-code-panel="existing-project"
                mix={[tabs.panel({ value: 'existing-project' }), styles.panel]}
              >
                <fieldset mix={field.set()}>
                  <legend mix={field.legend({ variant: 'label' })}>Apply Preset</legend>
                  <p mix={field.description()}>Pick which parts of the preset to apply.</p>
                  <ApplyModes initial={mode} onChange={(next) => change(() => (mode = next))} />
                </fieldset>
                <p mix={field.description()}>
                  Run these in the root of an app set up for shadcn's CLI as the{' '}
                  <a href={setup.guide}>installation guide</a> shows. They write {written.join(' and ')}
                  {mode === 'theme' ? '' : ', with the font files and their licenses under remixcn/presets/'}.
                </p>
                <p data-get-code-keep="" mix={field.description()}>
                  When your app already has one of these files with other content, they ask before replacing it: answer
                  y to take the preset's, or anything else to keep yours.
                </p>
                {mode === 'theme' ? null : (
                  <p data-get-code-fonts="" mix={field.description()}>
                    Once you take its fonts.css, your app loads this preset's faces, also one an earlier preset
                    installed. A face the preset drops stops loading, and its file stays under remixcn/presets/ until
                    you delete it.
                  </p>
                )}
                {mode === 'full' ? (
                  <p data-get-code-replace="" mix={field.description()}>
                    Your app has its own icons.tsx, so shadcn asks whether to overwrite {output.icons}.tsx, the preset's
                    drawing of it: answer y to take the preset's icons, or n to keep yours.
                  </p>
                ) : null}
                <div mix={styles.pane}>
                  <div mix={styles.paneHead}>
                    <span mix={styles.paneTitle}>Terminal</span>
                    <CopyIconButton
                      target="existing-project"
                      label={`Copy the ${modeTitle.toLowerCase()} commands`}
                      onCopy={copyApply}
                    />
                  </div>
                  <pre
                    mix={[styles.code, keepPane('existing-project')]}
                    tabIndex={0}
                    aria-label={`${modeTitle} commands`}
                    data-get-code-command="existing-project"
                    data-wrap=""
                    data-tall=""
                  >
                    {applied}
                  </pre>
                </div>
                <button data-get-code-copy="existing-project" mix={[button(), styles.copy, on('click', copyApply)]}>
                  {copyLabel('existing-project', 'Copy Commands')}
                </button>
                <p mix={field.description()}>Then link what they wrote right after the theme's stylesheet:</p>
                {linksPane('existing-project-links', appliedLinks, copyAppliedLinks)}
                {mode === 'full' ? iconsNote : null}
                {status}
              </div>

              <div tabindex={-1} data-get-code-panel="theme" mix={[tabs.panel({ value: 'theme' }), styles.panel]}>
                <fieldset mix={field.set()}>
                  <legend mix={field.legend({ variant: 'label' })}>Theme Tokens</legend>
                  <p mix={field.description()}>
                    Copy the CSS variables for this preset into a stylesheet your app links last: after theme.css, and
                    after {presetStyleSheets.theme} and {presetStyleSheets.font} when Get Code wrote them, since the
                    last one wins. They name the preset's fonts in --font-sans and --font-heading but load no font file:
                    where your app doesn't load those faces, as Existing Project's Fonts only commands do, text falls
                    back to the system's fonts unless the device has the font installed.
                  </p>
                </fieldset>
                <div mix={styles.pane}>
                  <div mix={styles.paneHead}>
                    <span mix={styles.paneTitle}>CSS</span>
                    <CopyIconButton target="theme" label="Copy the theme CSS" onCopy={copyTheme} />
                  </div>
                  <pre
                    mix={[styles.code, keepPane('theme')]}
                    tabIndex={0}
                    aria-label="Theme CSS"
                    data-get-code-theme=""
                    data-tall=""
                  >
                    {output.theme}
                  </pre>
                </div>
                <button data-get-code-copy="theme" mix={[button(), styles.copy, on('click', copyTheme)]}>
                  {copyLabel('theme', 'Copy Theme')}
                </button>
                {status}
              </div>
            </div>
          </tabs.Context>
          <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), dialog.close({ corner: true })]}>
            <XIcon />
            <span mix={styles.hidden}>Close</span>
          </button>
        </dialog>
      </dialog.Context>
    )
  }
}
