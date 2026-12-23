// The installation controls, as Base UI's docs show theirs: tabs that switch
// between installing with a command and copying the files by hand, Tabs from
// the registry. Their panels hide by CSS while scripting runs, not with the
// hidden attribute, so without scripting every panel shows, one after the
// other, and the tabs hide. So do
// the method tabs two seconds after the page shows while they still don't run. Those
// rules sit in docs.css, in the app layer, which beats the components' own.
import { clientEntry, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { onTabsChange, tabs } from '../../../../registry/ui/tabs.tsx'

import { revealType } from './reveal.ts'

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
 * The ids of the method tabs and their panels, from the tabs' own id: each
 * tab's, as Tabs derives it, and its panel's, which the tab names in
 * aria-controls and which no heading or link uses.
 */
export function methodIds(id: string) {
  let key = (value: string) => encodeURIComponent(value)
  return {
    tab: (value: string) => `${id}-tab-${key(value)}`,
    panel: (value: string) => `${id}-panel-${key(value)}`,
  }
}

/**
 * The tabs that pick an installation method. Its panels are the page's own
 * content beside it, which `[data-docs-install]` shows by the selected tab,
 * so their source panes hydrate on their own. A link to a panel's id, such
 * as `#manual`, selects its tab.
 */
/**
 * The panel a reader used while every panel showed before the tabs ran: the
 * one that holds focus, or else one past the first with a file open.
 */
function readerPanel(tabs: HTMLElement, first: string) {
  let panels = [
    ...(tabs.closest('[data-docs-install]')?.querySelectorAll<HTMLElement>(':scope > [data-docs-install-panel]') ?? []),
  ]
  let active = document.activeElement
  let focused = panels.find((panel) => active !== null && panel.contains(active))
  let opened = panels.find((panel) => panel.dataset.docsInstallPanel !== first && panel.querySelector('details[open]'))
  return (focused ?? opened)?.dataset.docsInstallPanel
}

export const MethodTabs = clientEntry(import.meta.url, function MethodTabs(handle: Handle<MethodTabsProps>) {
  let selected = handle.props.methods[0]!.value
  // Until the tabs run, the panels show as they do without scripting, once two seconds pass.
  let ready = false

  let change = onTabsChange((event) => {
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
    // A reader who used the panels before the tabs ran, by focusing in one or
    // opening a file, keeps that panel, so nothing they opened hides or loses focus.
    let used = readerPanel(node, handle.props.methods[0]!.value)
    if (used) selected = used
    ready = true
    void handle.update()
    if (!used) follow()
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
    let ids = methodIds(id)
    return (
      <tabs.Context id={id} value={selected}>
        <div data-docs-install-tabs="" data-docs-ready={ready ? '' : undefined} mix={[tabs.root(), change, followHash]}>
          <div aria-label={label} mix={tabs.list({ variant: 'line', activateOnFocus: true })}>
            {methods.map((method) => (
              <button
                key={method.value}
                value={method.value}
                aria-controls={ids.panel(method.value)}
                mix={tabs.tab({ value: method.value })}
              >
                {method.title}
              </button>
            ))}
          </div>
        </div>
      </tabs.Context>
    )
  }
})
