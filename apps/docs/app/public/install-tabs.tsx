// The installation controls, as Base UI's docs show theirs: tabs that switch
// between installing with a command and copying the files by hand, and a
// command block with a tab for each package manager and a button that copies
// the command shown. Both are Tabs from the registry. Their panels hide by
// CSS while scripting runs, not with the hidden attribute, so without
// scripting every panel shows, one after the other, and the tabs hide. Those
// rules sit in docs.css, in the app layer, which beats the components' own.
import { clientEntry, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
} from '../../../../registry/ui/code-block.tsx'
import { Tabs, TabsList, TabsTrigger, tabsChangeType } from '../../../../registry/ui/tabs.tsx'

import { tokenize } from './highlight.ts'
import { revealType } from './reveal.ts'
import { ToneText, toneRule } from './source-pane.tsx'

export interface InstallMethod {
  /** The tab's value, such as `command`. */
  value: string
  /** The tab's label, such as Command. */
  title: string
  /** The id of the panel it shows, which a link to the page may name, such as `manual`. */
  panel: string
}

export interface MethodTabsProps {
  /** The id the tabs derive their own ids from. */
  id: string
  /** The tab list's name, such as Installation method. */
  label: string
  methods: InstallMethod[]
}

/**
 * The tabs that pick an installation method. Its panels are the page's own
 * content beside it, which `[data-docs-install]` shows by the selected tab,
 * so their source panes hydrate on their own. A link to a panel's id, such
 * as `#manual`, selects its tab.
 */
export const MethodTabs = clientEntry(import.meta.url, function MethodTabs(handle: Handle<MethodTabsProps>) {
  let selected = handle.props.methods[0]!.value

  let change = on<HTMLDivElement, typeof tabsChangeType>(tabsChangeType, (event) => {
    if (event.defaultPrevented || event.value === null) return
    selected = event.value
    void handle.update()
  })

  let followHash = ref<HTMLElement>((node, signal) => {
    let methodOf = (panel: string) => handle.props.methods.find((candidate) => candidate.panel === panel)
    let show = (method: InstallMethod) => {
      selected = method.value
      void handle.update().then(() => node.closest('[data-docs-install]')?.scrollIntoView())
    }
    let follow = () => {
      let method = methodOf(window.location.hash.slice(1))
      if (method) show(method)
    }
    follow()
    window.addEventListener('hashchange', follow, { signal })
    // A search result for a panel on this page, also when its fragment is in the URL already.
    document.addEventListener(
      revealType,
      (event) => {
        let target = event.target
        if (!(target instanceof Element) || !node.closest('[data-docs-install]')?.contains(target)) return
        let method = methodOf(target.id)
        if (!method) return
        event.preventDefault()
        show(method)
      },
      { signal },
    )
  })

  return () => {
    let { id, label, methods } = handle.props
    return (
      <Tabs id={id} value={selected} data-docs-install-tabs="" mix={[change, followHash]}>
        <TabsList variant="line" aria-label={label}>
          {methods.map((method) => (
            <TabsTrigger key={method.value} value={method.value}>
              {method.title}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    )
  }
})

export interface CommandTabsProps {
  /** The id the tabs derive their own ids from. */
  id: string
  /** What the commands do, which names each one, such as Install command. */
  title: string
  /** What the copy button copies, for its name, such as "the install command". */
  label: string
  /** The command for each package manager, the first one shown at first. */
  commands: Array<{ id: string; label: string; code: string }>
}

/** A command for each package manager, colored as shell, with a tab for each and a button that copies the one shown. */
export const CommandTabs = clientEntry(import.meta.url, function CommandTabs(handle: Handle<CommandTabsProps>) {
  let selected = handle.props.commands[0]!.id

  let change = on<HTMLDivElement, typeof tabsChangeType>(tabsChangeType, (event) => {
    if (event.defaultPrevented || event.value === null) return
    selected = event.value
    void handle.update()
  })

  return () => {
    let { id, title, label, commands } = handle.props
    let current = commands.find((command) => command.id === selected) ?? commands[0]!

    return (
      <Tabs id={id} value={current.id} data-docs-commands="" mix={change}>
        <CodeBlock data-language="bash">
          <CodeBlockHeader>
            <TabsList variant="line" aria-label="Package manager">
              {commands.map((command) => (
                <TabsTrigger key={command.id} value={command.id}>
                  {command.label}
                </TabsTrigger>
              ))}
            </TabsList>
            <CodeBlockActions>
              <CodeBlockCopyButton
                value={current.code}
                aria-label={`Copy ${label} for ${current.label}`}
                copiedLabel={`Copied ${label} for ${current.label}`}
                failedLabel={`Couldn't copy ${label} for ${current.label}`}
              />
            </CodeBlockActions>
          </CodeBlockHeader>
          {commands.map((command) => (
            <CodeBlockContent
              key={command.id}
              role="tabpanel"
              id={`${id}-panel-${encodeURIComponent(command.id)}`}
              aria-label={`${title} for ${command.label}`}
              data-docs-command=""
              data-label={command.label}
              data-selected={command.id === current.id ? '' : undefined}
              mix={toneRule}
            >
              <ToneText tokens={tokenize(command.code, 'bash')} />
            </CodeBlockContent>
          ))}
        </CodeBlock>
      </Tabs>
    )
  }
})
