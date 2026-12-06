// The Create editor's Get Code dialog, after shadcn/create's project form at
// the commit SOURCES.md pins (MIT, Copyright (c) 2023 shadcn):
// components/project-form.tsx. Three tabs show what the committed preset
// installs: New Project's command for each package manager, Existing
// Project's command for the full preset, its theme or its fonts, and Theme
// Tokens' CSS. A preview that a picker shows while the pointer rests on a
// choice never reaches it. Each copy says in a status whether it worked, and
// when the browser refuses it, selects the text so the keyboard copies it.
// Built from RemixCN's Dialog, Tabs, Radio Group, Field and Button.
import { css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import type { PresetConfig } from '../../../../packages/cli/src/preset.ts'
import { CheckIcon, CopyIcon } from '../../../../registry/lib/icons.tsx'
import { visuallyHidden } from '../../../../registry/lib/styles.ts'
import { Button } from '../../../../registry/ui/button.tsx'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../../../registry/ui/dialog.tsx'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from '../../../../registry/ui/field.tsx'
import { RadioGroup, RadioGroupItem } from '../../../../registry/ui/radio-group.tsx'
import { Tabs, TabsContent, TabsList, TabsTrigger, tabsChangeType } from '../../../../registry/ui/tabs.tsx'
import { applyModes, getCodeOutput, getCodeTabs, packageManagers } from './create-get-code.ts'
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

/** What a copy copied: a command or the theme. */
type CopyTarget = 'new-project' | 'existing-project' | 'theme'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const isMac = () => /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent)

const styles = {
  content: css({
    '--get-code-inset': space(6),
    '@media (width < 40rem)': { '--get-code-inset': space(4) },
    padding: 0,
    gap: 0,
    '&[open]': { gap: 0 },
    '& > [data-slot="dialog-close"]': { insetBlockStart: space(4) },
  }),
  header: css({
    paddingInline: 'var(--get-code-inset)',
    paddingBlock: space(5),
    borderBlockEnd: '1px solid var(--border)',
  }),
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
  setupCode: css({ fontSize: 'var(--text-xs)' }),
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
    <RadioGroup
      value={value}
      aria-label="Apply"
      mix={on('change', (event) => {
        // A radio's change means it was chosen. Its checked state reads the group's value again by now.
        let target = event.target
        if (!(target instanceof HTMLInputElement)) return
        let next = applyModes.find((option) => option.value === target.value)?.value
        if (!next) return
        value = next
        void handle.update()
        handle.props.onChange(next)
      })}
    >
      {applyModes.map((option) => {
        let id = `get-code-apply-${option.value}`
        return (
          <FieldLabel key={option.value} for={id}>
            <Field orientation="horizontal">
              <RadioGroupItem
                value={option.value}
                id={id}
                aria-labelledby={`${id}-title`}
                aria-describedby={`${id}-hint`}
              />
              <FieldContent>
                <FieldTitle id={`${id}-title`}>{option.title}</FieldTitle>
                <FieldDescription id={`${id}-hint`}>{option.description}</FieldDescription>
              </FieldContent>
            </Field>
          </FieldLabel>
        )
      })}
    </RadioGroup>
  )
}

export function GetCodeDialog(handle: Handle<GetCodeDialogProps>) {
  let tab: GetCodeTab = 'new-project'
  let manager: PackageManager = 'npm'
  let mode: ApplyMode = 'full'
  let copied: CopyTarget | undefined
  let copiedTimer: ReturnType<typeof setTimeout> | undefined
  let notice: { kind: 'info' | 'error'; text: string } | undefined
  let panes = new Map<CopyTarget, HTMLElement>()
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

  /** Selects the copied text, so a refused clipboard leaves the keyboard's copy to the visitor. */
  let selectPane = (target: CopyTarget) => {
    let pane = panes.get(target)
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

  let keepPane = (target: CopyTarget) =>
    ref<HTMLElement>((node, signal) => {
      panes.set(target, node)
      signal.addEventListener('abort', () => {
        if (panes.get(target) === node) panes.delete(target)
      })
    })

  let change = (next: () => void) => {
    next()
    clearCopy()
    void handle.update()
  }

  function CopyIconButton(iconHandle: Handle<{ target: CopyTarget; label: string; onCopy: () => void }>) {
    return () => (
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={iconHandle.props.label}
        data-get-code-copy-icon={iconHandle.props.target}
        mix={[styles.paneCopy, on('click', iconHandle.props.onCopy)]}
      >
        {copied === iconHandle.props.target ? <CheckIcon /> : <CopyIcon />}
      </Button>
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
    let what: Record<CopyTarget, string> = {
      'new-project': `the ${current.label} command`,
      'existing-project': `the ${modeTitle.toLowerCase()} command`,
      theme: 'the theme CSS',
    }
    let copyNewProject = () => void copy('new-project', current.code, what['new-project'])
    let copyApply = () => void copy('existing-project', applied, what['existing-project'])
    let copyTheme = () => void copy('theme', output.theme, what.theme)
    let copyLabel = (target: CopyTarget, label: string) => (copied === target ? 'Copied' : label)

    let setupNote = (
      <div mix={styles.setup} data-get-code-setup="">
        <FieldDescription>
          remixcn isn't on npm yet. Run this once in the folder you keep your projects in, so the command can start it
          from a clone:
        </FieldDescription>
        <pre mix={[styles.code, styles.pane, styles.setupCode]} tabIndex={0} aria-label="Setup" data-wrap="">
          {setup.cli}
        </pre>
      </div>
    )

    let status = (
      <p role="status" data-get-code-status="" data-kind={notice?.kind} mix={styles.status}>
        {notice?.text}
      </p>
    )

    return (
      <Dialog
        open={open}
        onOpenChange={(next) => {
          if (!next) clearCopy()
          onOpenChange(next)
        }}
      >
        <DialogContent data-get-code="" data-preset={output.code} finalFocus={returnFocus} mix={styles.content}>
          <DialogHeader mix={styles.header}>
            <DialogTitle>Get Code</DialogTitle>
            <DialogDescription>
              Start an app with preset {output.code}, apply it to your app, or copy its theme.
            </DialogDescription>
          </DialogHeader>
          <Tabs
            value={tab}
            mix={[
              styles.tabs,
              on<HTMLDivElement, typeof tabsChangeType>(tabsChangeType, (event) => {
                let next = getCodeTabs.find((option) => option.value === event.value)?.value
                if (event.defaultPrevented || !next) return
                change(() => (tab = next))
              }),
            ]}
          >
            <TabsList aria-label="Project type" mix={styles.tabList}>
              {getCodeTabs.map((option) => (
                <TabsTrigger key={option.value} value={option.value}>
                  {option.title}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="new-project" tabindex={-1} mix={styles.panel} data-get-code-panel="new-project">
              {setupNote}
              <Tabs
                value={current.id}
                mix={[
                  styles.pane,
                  on<HTMLDivElement, typeof tabsChangeType>(tabsChangeType, (event) => {
                    event.stopPropagation()
                    let next = packageManagers.find((option) => option.id === event.value)?.id
                    if (event.defaultPrevented || !next) return
                    change(() => (manager = next))
                  }),
                ]}
              >
                <div mix={styles.paneHead}>
                  <TabsList variant="line" aria-label="Package manager" mix={styles.managers}>
                    {output.newProject.map((command) => (
                      <TabsTrigger key={command.id} value={command.id}>
                        {command.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  <CopyIconButton
                    target="new-project"
                    label={`Copy the ${current.label} command`}
                    onCopy={copyNewProject}
                  />
                </div>
                {output.newProject.map((command) => (
                  <TabsContent key={command.id} value={command.id} tabindex={-1}>
                    <pre
                      mix={[styles.code, keepPane('new-project')]}
                      tabIndex={0}
                      aria-label={`${command.label} command`}
                      data-get-code-command="new-project"
                      data-wrap=""
                    >
                      {command.code}
                    </pre>
                  </TabsContent>
                ))}
              </Tabs>
              <Button data-get-code-copy="new-project" mix={[styles.copy, on('click', copyNewProject)]}>
                {copyLabel('new-project', 'Copy Command')}
              </Button>
              {status}
            </TabsContent>

            <TabsContent
              value="existing-project"
              tabindex={-1}
              mix={styles.panel}
              data-get-code-panel="existing-project"
            >
              <FieldSet>
                <FieldLegend variant="label">Apply Preset</FieldLegend>
                <FieldDescription>Pick which parts of the preset to apply.</FieldDescription>
                <ApplyModes initial={mode} onChange={(next) => change(() => (mode = next))} />
              </FieldSet>
              {setupNote}
              <FieldDescription>Then run this in the folder of an app that remixcn init set up:</FieldDescription>
              <div mix={styles.pane}>
                <div mix={styles.paneHead}>
                  <span mix={styles.paneTitle}>Terminal</span>
                  <CopyIconButton
                    target="existing-project"
                    label={`Copy the ${modeTitle.toLowerCase()} command`}
                    onCopy={copyApply}
                  />
                </div>
                <pre
                  mix={[styles.code, keepPane('existing-project')]}
                  tabIndex={0}
                  aria-label={`${modeTitle} command`}
                  data-get-code-command="existing-project"
                  data-wrap=""
                >
                  {applied}
                </pre>
              </div>
              <Button data-get-code-copy="existing-project" mix={[styles.copy, on('click', copyApply)]}>
                {copyLabel('existing-project', 'Copy Command')}
              </Button>
              {status}
            </TabsContent>

            <TabsContent value="theme" tabindex={-1} mix={styles.panel} data-get-code-panel="theme">
              <FieldSet>
                <FieldLegend variant="label">Theme Tokens</FieldLegend>
                <FieldDescription>
                  Copy the CSS variables for this preset into a stylesheet your app links last: after theme.css, and
                  after preset.css when remixcn installed a preset, since the last one wins.
                </FieldDescription>
              </FieldSet>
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
              <Button data-get-code-copy="theme" mix={[styles.copy, on('click', copyTheme)]}>
                {copyLabel('theme', 'Copy Theme')}
              </Button>
              {status}
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    )
  }
}
