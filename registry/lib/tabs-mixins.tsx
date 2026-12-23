// RemixCN Tabs mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn), Base UI (MIT, Copyright (c) 2019 Material-UI SAS) and Remix (MIT, Copyright (c) 2025 Shopify Inc.).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createElement, createMixin, css, on, ref } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'

import { disabledControl } from '#remixcn/lib/aria.ts'
import { rovingFocus } from '#remixcn/lib/composite.ts'
import { createRegistry, defineChangeEvent, registerPart } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, Registry } from '#remixcn/lib/state.ts'
import { disabledState, mergeStyles, transition } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'

export type TabsOrientation = 'horizontal' | 'vertical'
export type TabsListVariant = 'default' | 'line'

/**
 * Why the selected tab changes: `'none'` when the user picks a tab, by
 * pointer or keyboard; `'disabled'` or `'missing'` when tabs that keep their
 * own value move off a tab that became disabled or left the document.
 */
export type TabsChangeReason = 'none' | 'disabled' | 'missing'

/**
 * Proposes another selected tab, on the element with `tabs.root()`, or the
 * list without one, and bubbles. `value` is the next tab's value, or null when
 * no enabled tab is left. `preventDefault()` keeps the current tab when the
 * user picks one. A change Tabs makes itself, `'disabled'` or `'missing'`,
 * goes ahead anyway. It takes the place of shadcn's `onValueChange`.
 */
export const TabsChangeEvent = defineChangeEvent(
  'remixcn:tabs-change',
  (value: string | null, reason: TabsChangeReason = 'none') => ({ value, reason }),
)
export type TabsChangeEvent = ChangeEventOf<typeof TabsChangeEvent>

/** Listens for TabsChangeEvent on the element it's mixed into and inside it. */
export const onTabsChange = TabsChangeEvent.on

export interface TabsContextProps {
  /** The selected tab's value, for tabs you control. null selects none. Render the new value from TabsChangeEvent. */
  value?: string | null
  /** The tab selected at first, for tabs that keep their own value. Without one, the first enabled tab. */
  defaultValue?: string | null
  /** A row of tabs above the panels, or a column beside them (defaults to `'horizontal'`). */
  orientation?: TabsOrientation
  /** The base of the tab and panel ids, the same on the server and in the browser (defaults to a generated id). */
  id?: string
  children?: RemixNode
}

/** What tabs.Context shares with its parts, and with parts you build on it. */
export interface TabsState {
  /** The selected tab's value, or null when none is. */
  readonly value: string | null
  readonly orientation: TabsOrientation
  /** The id of the tab, and of the panel, of a value. */
  readonly ids: { tab(value: string): string; panel(value: string): string }
  /** Whether a panel of this value is in the document, so its tab can name it. */
  hasPanel(value: string): boolean
  /** Asks to select `value` with a TabsChangeEvent. Returns `false` when a listener canceled it. */
  select(value: string): boolean
}

interface TabItem {
  value: string
  disabled: boolean
}

interface TabsInternals extends TabsState {
  readonly tabs: Registry<TabItem>
  readonly panels: Registry<string>
  /** The first enabled tab claims the selection while it renders, before the tabs registered. */
  claim(value: string, disabled: boolean): void
  attach(role: 'root' | 'list', node: HTMLElement, signal: AbortSignal): void
}

const internals = new WeakMap<TabsState, TabsInternals>()

interface ContextReader {
  readonly context: { get(component: any): unknown }
}

/** The state of the nearest tabs.Context. Throws when `part` sits outside one. */
export function getTabsState(handle: ContextReader, part: string): TabsState {
  let state = handle.context.get(TabsContext) as TabsState | undefined
  if (!state) throw new Error(`${part} must sit inside tabs.Context`)
  return state
}

function inside(handle: ContextReader, part: string) {
  return internals.get(getTabsState(handle, part))!
}

/** Holds the selected tab its parts share. It renders no element. */
function TabsContext(handle: Handle<TabsContextProps, TabsState>) {
  // undefined until the first enabled tab decides it.
  let own = handle.props.defaultValue
  let claimed: string | undefined
  let nodes: { root?: HTMLElement; list?: HTMLElement } = {}
  let tabs = createRegistry<TabItem>({ signal: handle.signal })
  let panels = createRegistry<string>({ signal: handle.signal })
  let base = () => handle.props.id ?? handle.id
  let key = (value: string) => encodeURIComponent(value)

  let update = () => {
    if (!handle.signal.aborted) void handle.update()
  }

  let controlled = () => handle.props.value !== undefined

  function target() {
    return nodes.root ?? nodes.list
  }

  // Like Base UI, tabs that keep their own value move to the first enabled
  // tab when the selected one is disabled or removed. Controlled tabs keep theirs.
  function validate() {
    if (controlled() || handle.signal.aborted) return
    let entries = tabs.entries()
    let enabled = entries.find((entry) => !entry.item.disabled)?.item.value ?? null
    if (own === undefined) {
      if (entries.length > 0) own = enabled
      return
    }
    if (own === null) return
    let selected = entries.find((entry) => entry.item.value === own)
    let reason: TabsChangeReason | undefined = !selected ? 'missing' : selected.item.disabled ? 'disabled' : undefined
    if (!reason || enabled === own) return
    // The whole widget is leaving, so nothing is left to tell.
    let announcer = target()
    if (!announcer?.isConnected) return
    own = enabled
    announcer.dispatchEvent(new TabsChangeEvent(enabled, reason))
  }

  // Tabs register one by one as a render commits, so check them once it's done.
  let checking = false
  tabs.subscribe(() => {
    if (checking) return
    checking = true
    queueMicrotask(() => {
      checking = false
      validate()
      update()
    })
  })
  panels.subscribe(update)

  let state: TabsInternals = {
    get value() {
      let value = controlled() ? handle.props.value : own
      if (value !== undefined) return value
      let first = tabs.entries().find((entry) => !entry.item.disabled)
      return first?.item.value ?? claimed ?? null
    },
    get orientation() {
      return handle.props.orientation ?? 'horizontal'
    },
    ids: {
      tab: (value) => `${base()}-tab-${key(value)}`,
      panel: (value) => `${base()}-panel-${key(value)}`,
    },
    hasPanel(value) {
      return panels.entries().some((entry) => entry.item === value)
    },
    select(value) {
      if (value === state.value) return true
      let announcer = target()
      if (announcer && !announcer.dispatchEvent(new TabsChangeEvent(value))) return false
      if (!controlled()) {
        own = value
        update()
      }
      return true
    },
    tabs,
    panels,
    claim(value, disabled) {
      if (claimed === undefined && !disabled) claimed = value
    },
    attach(role, node, signal) {
      nodes[role] = node
      signal.addEventListener('abort', () => {
        if (nodes[role] === node) nodes[role] = undefined
      })
    },
  }

  internals.set(state, state)
  handle.context.set(state)

  return () => {
    // Each render lets the first enabled tab claim the selection again.
    claimed = undefined
    return handle.props.children
  }
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

// A mixin gets its arguments, then the host's props, so a call without options gets only the props.
function optionsAndProps<Options, Props>(args: readonly unknown[]): [Options, Props] {
  return (args.length > 1 ? [args[0] ?? {}, args[1]] : [{}, args[0]]) as [Options, Props]
}

const rootRule = css({
  display: 'flex',
  gap: space(2),
  minWidth: 0,
  '&:where([data-orientation="horizontal"])': { flexDirection: 'column' },
  // Without room beside the tabs, such as on a narrow screen, the panel moves below them.
  '&:where([data-orientation="vertical"])': { flexWrap: 'wrap' },
})

const rootRole = createMixin<HTMLElement>((handle) => () => {
  let state = inside(handle, 'tabs.root()')
  return (
    <handle.element
      data-orientation={state.orientation}
      mix={[attrs({ 'data-slot': 'tabs' }), ref((node, signal) => state.attach('root', node, signal))]}
    />
  )
})

/**
 * Lays out your element around the list and the panels, in a column, or in
 * a row with a vertical list. TabsChangeEvent fires on it.
 */
function root(): MixInput<HTMLElement> {
  return [rootRule, rootRole()]
}

export interface TabsListOptions {
  /** A muted pill, or a line under the selected tab (defaults to `'default'`). */
  variant?: TabsListVariant
  /** Selects a tab as soon as the arrow keys move focus to it. Otherwise Enter or Space selects it (defaults to `false`). */
  activateOnFocus?: boolean
  /** Whether the arrow keys wrap from the last tab to the first (defaults to `true`). */
  loopFocus?: boolean
}

const listRule = css({
  display: 'inline-flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'center',
  width: 'fit-content',
  maxWidth: '100%',
  // Keeps each tab's press area, which sits below the tabs, above the list's background.
  isolation: 'isolate',
  padding: '3px',
  borderRadius: 'var(--radius-lg)',
  color: 'var(--muted-foreground)',
  '&:where([data-orientation="horizontal"])': { minHeight: space(8) },
  // A column keeps its labels whole beside the panel, unless it's wider than the tabs.
  '&:where([data-orientation="vertical"])': {
    flexDirection: 'column',
    flexShrink: 0,
    alignItems: 'stretch',
    height: 'fit-content',
  },
  '&:where([data-variant="default"])': { backgroundColor: 'var(--muted)' },
  '&:where([data-variant="line"])': { gap: space(1), backgroundColor: 'transparent', borderRadius: 0 },
})

const listRole = createMixin<HTMLElement, [options?: TabsListOptions]>((handle) => (...args) => {
  let [options] = optionsAndProps<TabsListOptions, (typeof args)[1]>(args)
  let { variant = 'default', activateOnFocus = false, loopFocus = true } = options
  let state = inside(handle, 'tabs.list()')
  let orientation = state.orientation

  return (
    <handle.element
      role="tablist"
      aria-orientation={orientation}
      data-orientation={orientation}
      data-variant={variant}
      mix={[
        attrs({ 'data-slot': 'tabs-list' }),
        ref((node, signal) => state.attach('list', node, signal)),
        // One tab stop that returns to the selected tab, the arrow keys, Home
        // and End. Before the browser runs it, every tab is in the tab order.
        // A column takes left and right too, as shadcn's does, beside up and down.
        rovingFocus({
          items: '[role="tab"]',
          orientation: orientation === 'vertical' ? 'both' : 'horizontal',
          disabledItemsFocusable: true,
          loop: loopFocus,
          resetOnLeave: true,
          onActiveChange: activateOnFocus
            ? (tab) => {
                let current = inside(handle, 'tabs.list()')
                let item = current.tabs.get(tab)
                if (item && !item.disabled) current.select(item.value)
              }
            : undefined,
        }),
      ]}
    />
  )
})

/**
 * Makes your element the row or column of tabs, one tab stop. Left and right,
 * also up and down in a column, move between the tabs and reach disabled ones
 * too; left and right swap in right-to-left text, and Home and End jump to the
 * ends. Name it with aria-label when no heading says what the tabs are for.
 */
function list(options?: TabsListOptions): MixInput<HTMLElement> {
  return [listRule, listRole(options)]
}

export interface TabsTabOptions {
  /** Identifies the tab and its panel. */
  value: string
}

const selected = '&[aria-selected="true"]'
const onLine = ':where([data-slot="tabs-list"][data-variant="line"]) &[aria-selected="true"]'

const tabBase: Styles = {
  position: 'relative',
  display: 'inline-flex',
  flex: '1 1 auto',
  alignItems: 'center',
  justifyContent: 'center',
  gap: space(1.5),
  minWidth: 0,
  margin: 0,
  paddingBlock: space(0.5),
  paddingInline: space(1.5),
  border: '1px solid transparent',
  borderRadius: 'var(--radius-md)',
  backgroundColor: 'transparent',
  // shadcn's text-foreground/60 in light mode and text-muted-foreground in dark mode.
  color: 'light-dark(color-mix(in oklab, var(--foreground) 60%, transparent), var(--muted-foreground))',
  font: 'inherit',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  fontWeight: 500,
  textAlign: 'center',
  textDecoration: 'none',
  // shadcn keeps labels on one line. A label wraps only when its tab can't fit, so narrow screens don't scroll sideways.
  overflowWrap: 'anywhere',
  cursor: 'default',
  '&:hover:not(:disabled, [aria-disabled="true"])': { color: 'var(--foreground)' },
  '& svg': { flexShrink: 0, pointerEvents: 'none', width: '1rem', height: '1rem' },
  '&:has([data-icon="inline-start"])': { paddingInlineStart: space(1) },
  '&:has([data-icon="inline-end"])': { paddingInlineEnd: space(1) },
  // 25px tall in a 32px row, as in shadcn, whose tabs leave a pixel of the row free.
  '&:where([data-orientation="horizontal"])': { lineHeight: 'calc(var(--text-sm--line-height) * 1em - 1px)' },
  // Takes a press beside the tab too, out to the list's edge, without covering a tab of another row.
  '&::before': { content: '""', position: 'absolute', zIndex: -1 },
  '&[data-orientation="horizontal"]::before': { insetInline: 0, top: '-4px', bottom: '-5px' },
  '&[data-orientation="vertical"]::before': { insetBlock: 0, insetInline: '-4px' },
  '&:where([data-orientation="vertical"])': { width: '100%', justifyContent: 'flex-start', textAlign: 'start' },
  [selected]: {
    color: 'var(--foreground)',
    backgroundColor: 'light-dark(var(--background), color-mix(in oklab, var(--input) 30%, transparent))',
    borderColor: 'light-dark(transparent, var(--input))',
    boxShadow: 'var(--shadow-sm)',
  },
  [onLine]: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
    boxShadow: 'none',
  },
  // The line under, or beside, the selected tab. A border, so forced colors keep it.
  '&::after': {
    content: '""',
    position: 'absolute',
    opacity: 0,
    borderColor: 'var(--foreground)',
    borderStyle: 'solid',
    borderWidth: 0,
    pointerEvents: 'none',
  },
  '&[data-orientation="horizontal"]::after': { insetInline: 0, bottom: '-5px', borderBlockEndWidth: '2px' },
  '&[data-orientation="vertical"]::after': { insetBlock: 0, insetInlineEnd: '-4px', borderInlineEndWidth: '2px' },
  [`${onLine}::after`]: { opacity: 1 },
  // Forced colors drop backgrounds and shadows, so every selected tab shows the line.
  '@media (forced-colors: active)': {
    [`${selected}::after`]: { opacity: 1 },
    // The browser grays out a natively disabled button, but not an aria-disabled one.
    '&[aria-disabled="true"]': { color: 'GrayText' },
  },
  // Half as strong, a disabled tab's ring needs the text color to stay visible.
  '&[aria-disabled="true"]:focus-visible': { outlineColor: 'var(--foreground)' },
}

const tabRule = css(
  mergeStyles(tabBase, transition('color', 'background-color', 'border-color', 'box-shadow'), disabledState),
)

const tabRole = createMixin<HTMLElement, [options: TabsTabOptions]>((handle, type) => {
  let button = type === 'button'

  let press = on<HTMLElement, 'click'>('click', (event) => {
    if (event.defaultPrevented) return
    let state = inside(handle, 'tabs.tab()')
    let item = state.tabs.get(event.currentTarget)
    if (!item) return
    // A link tab that is disabled, or whose change a listener cancelled, doesn't navigate either.
    if (item.disabled || !state.select(item.value)) event.preventDefault()
  })

  // A native button clicks on Space and Enter itself, and a link on Enter, with its modifier keys; any other element gets them here.
  let keys = on<HTMLElement, 'keydown'>('keydown', (event) => {
    if (event.defaultPrevented || (event.key !== 'Enter' && event.key !== ' ')) return
    if (event.key === 'Enter' && event.currentTarget.matches('a[href], area[href]')) return
    event.preventDefault()
    event.currentTarget.click()
  })

  return ({ value }, props) => {
    let state = inside(handle, 'tabs.tab()')
    let disabled = Boolean(props.disabled) || props['aria-disabled'] === true || props['aria-disabled'] === 'true'
    state.claim(value, disabled)
    let isSelected = state.value === value
    let focusable = button || props.tabindex !== undefined || props.tabIndex !== undefined

    return createElement(handle.element, {
      ...(button ? { type: 'button' } : null),
      // Until the browser runs the list's roving focus, every tab is in the tab order.
      ...(focusable ? null : { tabindex: 0 }),
      role: 'tab',
      id: state.ids.tab(value),
      'aria-selected': isSelected ? 'true' : 'false',
      // Names its panel once the panel is in the document, unless you name the panel yourself.
      ...(state.hasPanel(value) ? { 'aria-controls': state.ids.panel(value) } : null),
      'data-active': isSelected ? '' : undefined,
      'data-disabled': disabled ? '' : undefined,
      'data-orientation': state.orientation,
      mix: [
        attrs({ 'data-slot': 'tabs-trigger' }),
        registerPart(state.tabs, { value, disabled }),
        press,
        ...(button ? [] : [keys]),
      ],
    })
  }
})

/**
 * Makes your element one tab: a native button, or any element, such as a
 * link. It selects its panel on click, Enter or Space; a link keeps the
 * browser's Enter, and a cancelled change cancels its navigation too.
 * Disable a button with `disabled`, and another element with
 * aria-disabled="true". The arrow keys still reach a disabled tab, and nothing
 * selects it. A click handler of yours runs first and keeps the
 * current tab with `preventDefault()`.
 */
function tab(options: TabsTabOptions): MixInput<HTMLElement> {
  return [tabRule, tabRole(options), disabledControl({ focusableWhenDisabled: true })]
}

export interface TabsPanelOptions {
  /** The value of the tab that shows this panel. */
  value: string
}

const panelRule = css({
  flex: '1 1 0%',
  minWidth: 0,
  '&:where([data-orientation="vertical"])': { flexBasis: '10rem' },
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})

const panelRole = createMixin<HTMLElement, [options: TabsPanelOptions]>((handle) => {
  let node: HTMLElement | undefined
  let wasSelected = false

  handle.addEventListener('insert', (event) => {
    node = event.node
  })
  handle.addEventListener('remove', () => {
    node = undefined
  })

  return ({ value }, props) => {
    let state = inside(handle, 'tabs.panel()')
    let current = state.value
    let isSelected = current === value

    // When another tab is selected while focus is in this panel, focus moves to that tab.
    let focused = node?.ownerDocument.activeElement ?? null
    if (wasSelected && !isSelected && current !== null && node?.contains(focused)) {
      let root = node.getRootNode() as Document | ShadowRoot
      let next = state.ids.tab(current)
      handle.queueTask(() => root.getElementById?.(next)?.focus())
    }
    wasSelected = isSelected

    let ownTabIndex = props.tabindex !== undefined || props.tabIndex !== undefined

    return createElement(handle.element, {
      role: 'tabpanel',
      id: state.ids.panel(value),
      'aria-labelledby': state.ids.tab(value),
      hidden: isSelected ? undefined : true,
      ...(isSelected && !ownTabIndex ? { tabindex: 0 } : null),
      'data-hidden': isSelected ? undefined : '',
      'data-orientation': state.orientation,
      mix: [attrs({ 'data-slot': 'tabs-content' }), registerPart(state.panels, value)],
    })
  }
})

/**
 * Makes your element the panel of one tab. Every panel is in the document,
 * the server's HTML too, and only the selected one shows; the others are
 * `hidden`. The panel that shows takes focus with `tabindex="0"`, unless you
 * pass your own. When the selected tab changes while focus is in its panel,
 * focus moves to the new tab.
 */
function panel(options: TabsPanelOptions): MixInput<HTMLElement> {
  return [panelRule, panelRole(options)]
}

/** Tabs' Context and role mixins. */
export const tabs = {
  Context: TabsContext,
  root,
  list,
  tab,
  panel,
}
