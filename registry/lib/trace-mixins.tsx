// RemixCN Trace mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { createAnnouncer, spokenText } from '#remixcn/lib/announce.tsx'
import {
  disabledState,
  indicator,
  mergeStyles,
  moreContrast,
  shimmer,
  transition,
  visuallyHidden,
} from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'

export const traceStatuses = ['running', 'error', 'pending'] as const

export type TraceStatus = (typeof traceStatuses)[number]

/** The hidden words after the title of a line with a status, for `trace.status()`. */
export const traceStatusLabels: Record<TraceStatus, string> = {
  running: 'in progress',
  error: 'failed',
  pending: 'not started',
}

export interface TraceOptions {
  /**
   * Reads each status change of the lines inside through a polite live
   * region, lines that change together as one message. Off by default. A
   * nested list follows its parent's unless it sets its own.
   */
  announce?: boolean
  /** The state of the work a row reports, for its lines that set none. Changes are announced. */
  status?: TraceStatus
}

export interface TraceLineOptions {
  /** The state of the work the line reports. Leave it out for work that is done. */
  status?: TraceStatus
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const line = '[data-slot="trace-line"]'
const traceSlot = '[data-slot="trace"]'

// A row's line directly inside it or inside its trigger or link.
function rowLine<R extends string, O extends string>(row: R, own: O) {
  return `${row} > ${own}, ${row} > * > ${own}` as const
}

/** A line with this status, its own or, when it sets none, its row's. */
function lineWith<S extends TraceStatus>(status: S) {
  const row = `${traceSlot}[data-status="${status}"]` as const
  return `${line}[data-status="${status}"], ${rowLine(row, `${line}:not([data-status])` as const)}` as const
}

const rowTrigger = ':scope > [data-slot="trace-trigger"], :scope > a[href], :scope > button'
const errorRow = `:where(${traceSlot}[data-status="error"])` as const
const errorLine = `&[data-status="error"], ${rowLine(errorRow, '&:not([data-status])')}` as const
/** A trigger with this status of its own, which holds its icon and title without a line. */
function triggerWith<S extends TraceStatus>(status: S) {
  return `[data-slot="trace-trigger"][data-status="${status}"]` as const
}

const pendingPart = `:where(${lineWith('pending')}, ${triggerWith('pending')}) &` as const
const runningTitle = `:where(${lineWith('running')}, ${triggerWith('running')}) &` as const
const errorTrigger =
  `&[data-slot][data-status="error"], &:has(> ${line}[data-status="error"]), ${errorRow} > &:not([data-status], :has(> ${line}[data-status]))` as const

const statusChange = 'remixcn:trace-status'

const traceRule = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(2),
  width: '100%',
  minWidth: 0,
  // A link or a trigger, such as a dialog's, that wraps a line becomes a row
  // of text that fits its line. :where() keeps these rules weaker than the
  // element's own, so a caller's look wins.
  [`& > :where(:has(> ${line}))`]: {
    display: 'flex',
    width: 'fit-content',
    maxWidth: '100%',
    minWidth: 0,
    borderRadius: 'var(--radius-md)',
    color: 'inherit',
    textAlign: 'start',
    textDecoration: 'none',
  },
  [`& > :where(button:has(> ${line}))`]: {
    margin: 0,
    padding: 0,
    border: 0,
    backgroundColor: 'transparent',
    font: 'inherit',
    cursor: 'pointer',
  },
})

/**
 * Reads `words` through the nearest list around `element` that announces,
 * such as for a line that replaced another. Without one, nothing is read.
 */
export function announceTrace(element: Element, words: string) {
  if (words) element.dispatchEvent(new CustomEvent(statusChange, { bubbles: true, detail: words }))
}

/** The live region a list that announces writes into, made in the browser, since only the browser changes a status. */
function makeRegion(document: Document) {
  let region = document.createElement('span')
  region.setAttribute('data-slot', 'trace-announcer')
  region.setAttribute('role', 'status')
  region.setAttribute('aria-live', 'polite')
  region.setAttribute('aria-atomic', 'true')
  Object.assign(region.style, visuallyHidden)
  return region
}

const listMixin = createMixin<HTMLElement, [options: TraceOptions]>((handle) => {
  let announcer = createAnnouncer({ signal: handle.signal })
  let announcing: boolean | undefined
  let host: HTMLElement | undefined
  let region: { node: HTMLElement; controller: AbortController } | undefined
  let pending: string[] = []
  let rendered = false
  let shown: TraceStatus | undefined

  // Lines that change in one render are read together.
  function queue(message: string) {
    if (pending.length === 0) {
      queueMicrotask(() => {
        let phrases = pending
        pending = []
        announcer.announce(phrases)
      })
    }
    pending.push(message)
  }

  function onStatusChange(event: Event) {
    // A list that sets its own announce keeps its lines' changes from the lists around it.
    if (announcing === undefined) return
    event.stopPropagation()
    if (announcing) queue((event as CustomEvent<string>).detail)
  }

  function syncRegion() {
    if (region && (!announcing || !host)) {
      region.controller.abort()
      region.node.remove()
      region = undefined
    }
    if (!region && announcing && host) {
      let node = makeRegion(host.ownerDocument)
      let controller = new AbortController()
      host.append(node)
      announcer.attach(node, controller.signal)
      region = { node, controller }
    } else if (region && announcing && host && region.node.parentNode !== host) {
      // Clearing a list's JSX children can reset host.textContent, detaching the live region.
      host.append(region.node)
    }
  }

  handle.addEventListener('insert', (event) => {
    host = event.node
    host.addEventListener(statusChange, onStatusChange)
    syncRegion()
  })

  handle.addEventListener('remove', () => {
    host?.removeEventListener(statusChange, onStatusChange)
    host = undefined
    syncRegion()
  })

  return (options) => {
    if (!rendered) {
      rendered = true
      shown = options.status
    } else if (options.status !== shown) {
      let status = (shown = options.status)
      handle.queueTask((node) => {
        // The row's line, or a trigger or link with its own text.
        let said = node.querySelector(rowLine(':scope', line)) ?? node.querySelector(rowTrigger)
        if (!said) return
        let words = said.querySelector('[data-slot="trace-status"]') ? '' : traceStatusWords(status)
        announceTrace(node, spokenText(said) + words)
      })
    }
    if (options.announce !== announcing) {
      announcing = options.announce
      if (host) handle.queueTask(syncRegion)
    } else if (announcing && host) {
      handle.queueTask(syncRegion)
    }
    return <handle.element data-status={options.status} mix={[traceRule, attrs({ 'data-slot': 'trace' })]} />
  }
})

/**
 * A list of lines or rows, or one row, on the element you render, such as a
 * `<div>`. It adds no role. With `announce`, it adds a polite live region in
 * the browser.
 */
function look(options: TraceOptions = {}): MixInput<HTMLElement> {
  return listMixin(options)
}

const lineRule = css(
  mergeStyles(
    {
      display: 'flex',
      // A description and a trailing icon move under a long title instead of squeezing it.
      flexWrap: 'wrap',
      alignItems: 'flex-start',
      columnGap: space(2),
      width: 'fit-content',
      maxWidth: '100%',
      minWidth: 0,
      color: 'var(--muted-foreground)',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--text-sm--line-height)',
      ':where(a[href], button:enabled) &': { cursor: 'pointer' },
      '@media (hover: hover)': {
        ':where(a[href]:hover, button:enabled:hover) &': { color: 'var(--foreground)' },
      },
      // Stronger than the hover rule, so a failed line stays red.
      [errorLine]: {
        color: 'var(--destructive)',
      },
    },
    transition('color'),
  ),
)

const lineMixin = createMixin<HTMLElement, [options: TraceLineOptions]>((handle) => {
  let rendered = false
  // The last status, so a change is announced once, and the first render never is.
  let shown: TraceStatus | undefined

  return ({ status }) => {
    if (!rendered) {
      rendered = true
      shown = status
    } else if (status !== shown) {
      shown = status
      handle.queueTask((node) => announceTrace(node, spokenText(node)))
    }

    return <handle.element data-status={status} mix={[lineRule, attrs({ 'data-slot': 'trace-line' })]} />
  }
})

/**
 * One line on the element you render, such as a `<span>`: icons, a title and
 * maybe a description. It's text, not a tab stop. A status colors it; say it
 * in words too, with `trace.status()`.
 */
function traceLine(options: TraceLineOptions = {}): MixInput<HTMLElement> {
  return lineMixin(options)
}

/** A line's status words, such as " (failed)". `label` replaces the default words, and '' gives none. */
export function traceStatusWords(status?: TraceStatus, label?: string): string {
  if (!status) return ''
  let words = label ?? traceStatusLabels[status]
  return words ? ` (${words})` : ''
}

const hiddenRule = css(visuallyHidden)

/** Visually hides the element you render after a line's title, for `traceStatusWords()`. */
function status(): MixInput<HTMLElement> {
  return [hiddenRule, attrs({ 'data-slot': 'trace-status' })]
}

// A step that hasn't started dims its icons, title and description, as
// shadcn's line does. For readers who ask for more contrast, the words don't dim.
const pendingLook: Styles = { opacity: 0.6 }
const pendingWords: Styles = {
  [pendingPart]: mergeStyles(pendingLook, moreContrast({ opacity: 1 })),
}

const iconRule = css({
  display: 'inline-flex',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  width: '1rem',
  // One line high, so the icon sits on the first line of a title that wraps.
  height: '1lh',
  '& :where(svg)': { width: '1rem', height: '1rem', pointerEvents: 'none' },
  // An indicator after the title sits closer to it.
  [`[data-slot="trace-title"] ~ &`]: { marginInlineStart: space(-1) },
  [pendingPart]: pendingLook,
})

/** A line's icon on the element you render, hidden from assistive technology. */
function icon(): MixInput<HTMLElement> {
  return [iconRule, attrs({ 'data-slot': 'trace-icon', 'aria-hidden': 'true' })]
}

// The icons are 1rem wide. The leading one sits a gap away, the trailing one
// a gap less a step.
const leadingIcon = `(1rem + ${space(2)})`
const trailingIcon = `(1rem + ${space(1)})`
const iconSlot = '[data-slot="trace-icon"]'

const titleRule = css(
  mergeStyles(
    {
      minWidth: 0,
      maxWidth: '100%',
      overflowWrap: 'break-word',
      // A long title keeps the room the icons beside it leave, and wraps there.
      [`${iconSlot} ~ &`]: { maxWidth: `calc(100% - ${leadingIcon})` },
      [`&:has(~ ${iconSlot})`]: { maxWidth: `calc(100% - ${trailingIcon})` },
      [`${iconSlot} ~ &:has(~ ${iconSlot})`]: { maxWidth: `calc(100% - ${leadingIcon} - ${trailingIcon})` },
    },
    pendingWords,
    // Still for reduced motion, and plain text in forced colors.
    shimmer(runningTitle),
  ),
)

/** A line's title on the element you render, such as "Edited trace.tsx". It wraps, and shimmers while the line runs. */
function title(): MixInput<HTMLElement> {
  return [titleRule, attrs({ 'data-slot': 'trace-title' })]
}

const descriptionRule = css({
  minWidth: 0,
  // Lighter than the line, as shadcn's, and as dark as it for readers who ask for more contrast.
  color: 'color-mix(in oklab, var(--muted-foreground) 70%, transparent)',
  ...moreContrast({ color: 'var(--muted-foreground)' }),
  fontVariantNumeric: 'tabular-nums',
  overflowWrap: 'anywhere',
  ...pendingWords,
})

/** Text after a line's title on the element you render, such as a count or a duration. */
function description(): MixInput<HTMLElement> {
  return [descriptionRule, attrs({ 'data-slot': 'trace-description' })]
}

const chevronSize = '1rem'
// Forced colors draw the chevron with the borders of a smaller box, which keeps the same middle.
const forcedChevronSize = `(${chevronSize} * 0.45)`

// The chevron, in ::after, sits on the title's first line.
const triggerRule = css(
  mergeStyles(
    {
      display: 'flex',
      alignItems: 'flex-start',
      gap: space(1),
      width: 'fit-content',
      maxWidth: '100%',
      minWidth: 0,
      margin: 0,
      paddingBlock: 0,
      paddingInlineStart: 0,
      paddingInlineEnd: `calc(${chevronSize} + ${space(1)})`,
      border: 0,
      borderRadius: 'var(--radius-md)',
      backgroundColor: 'transparent',
      color: 'var(--muted-foreground)',
      font: 'inherit',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--text-sm--line-height)',
      textAlign: 'start',
      cursor: 'pointer',
      '@media (hover: hover)': { '&:enabled:hover': { color: 'var(--foreground)' } },
      [errorTrigger]: { color: 'var(--destructive)' },
      // An icon directly inside sits a line's gap from the title.
      [`&:has(> ${iconSlot})`]: { columnGap: space(2) },
    },
    transition('color'),
    disabledState,
    indicator('chevron', { size: chevronSize, points: 'inline-end', place: { inlineEnd: '0px' } }),
    {
      '&::after': {
        insetBlockStart: `calc((1lh - ${chevronSize}) / 2)`,
        insetBlockEnd: 'auto',
        marginBlock: 0,
        transitionProperty: 'rotate',
        transitionDuration: 'var(--duration-normal)',
        transitionTimingFunction: 'var(--ease-out)',
      },
      '&[aria-expanded="true"]::after, &[aria-expanded="true"]:dir(rtl)::after': { rotate: '0deg' },
      '@media (forced-colors: active)': {
        '&::after': {
          insetBlockStart: `calc((1lh - ${forcedChevronSize}) / 2)`,
          insetInlineEnd: `calc((${chevronSize} - ${forcedChevronSize}) / 2)`,
        },
        '&[aria-expanded="true"]::after, &[aria-expanded="true"]:dir(rtl)::after': {
          rotate: '45deg',
          translate: `0 calc(${chevronSize} * -0.1)`,
        },
      },
    },
  ),
)

const triggerStatus = createMixin<HTMLButtonElement, [status: TraceStatus | undefined]>((handle) => {
  let rendered = false
  let shown: TraceStatus | undefined

  return (status) => {
    if (!rendered) {
      rendered = true
      shown = status
    } else if (status !== shown) {
      shown = status
      handle.queueTask((node) => announceTrace(node, spokenText(node)))
    }

    // Without a status of its own, a trigger keeps the one its caller gives it, as Tool's does.
    return status === undefined ? handle.element : <handle.element data-status={status} />
  }
})

/**
 * A row's trigger on your `<button>`, beside `collapsible.trigger()`, with a
 * chevron that turns down while open. It holds a line, or a line's icon,
 * title and status directly, with `status` for the state of the work, which
 * colors it, shimmers its title and is announced when it changes.
 */
function trigger({ status }: TraceLineOptions = {}): MixInput<HTMLButtonElement> {
  return [triggerRule, attrs({ 'data-slot': 'trace-trigger' }), triggerStatus(status)]
}

// The panel grows and shrinks, and its margins close with its height.
const contentRule = css({
  minWidth: 0,
  transitionProperty: 'height, margin-block',
  transitionDuration: 'var(--duration-normal)',
  transitionTimingFunction: 'var(--ease-out)',
  marginBlockStart: space(2),
  marginBlockEnd: space(1),
  // The line runs under the middle of the trigger's first icon.
  marginInlineStart: `calc(${space(2)} - 1px)`,
  paddingInlineStart: space(4),
  paddingInlineEnd: space(1),
  borderInlineStart: '1px solid var(--border)',
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 1.625,
  overflowWrap: 'break-word',
  '&[hidden], &[data-starting-style], &[data-ending-style]': { marginBlock: 0 },
  // In a row with trace(), its gap stands in for the top margin.
  [`:where(${traceSlot}) > &`]: { marginBlockStart: 0 },
  [`:where(${traceSlot}) > &:is([hidden], [data-starting-style], [data-ending-style])`]: {
    marginBlockStart: `calc(${space(2)} * -1)`,
  },
})

/** A row's detail beside `collapsible.panel()`, which it moves with the motion tokens: a line down its start edge, and margins that close with it. */
function content(): MixInput<HTMLElement> {
  return [contentRule, attrs({ 'data-slot': 'trace-content' })]
}

/**
 * Trace's roles on the elements you render. A row that expands is a
 * `collapsible.Context` around an element with its trigger and detail.
 */
export const trace = Object.assign(look, {
  line: traceLine,
  status,
  icon,
  title,
  description,
  trigger,
  content,
})
