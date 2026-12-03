// Runs the same scripted steps on the shadcn Base UI reference and on RemixCN
// for the examples of #254 that do something: Attachment, Bubble, Marker,
// Message and Message Scroller. capture.ts measures each example at rest and
// opens panels in place; these examples open dialogs, popovers, tooltips,
// menus, hover cards, toasts and tabs, or move a transcript. For each step it
// records where focus is, what is open, what a link opened, the toasts, the
// statuses, where each transcript sits and how a new row comes in, frame by
// frame, and photographs the changed state
// on both sites, in light and dark at 1280×800 and 390×844. It reaches
// external sites, so no check lane runs it.
//
// Usage: node docs/component-parity/steps-254.ts <component> [--only <case id prefix>] [--out <dir>] [--remixcn <origin> --ref <build>]
import { mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, BrowserContext, Locator, Page } from 'playwright'

type Side = 'shadcn' | 'remixcn'
const sides: Side[] = ['shadcn', 'remixcn']

/** An element inside the example's preview, or on the page: the first that matches the selector and the name. */
interface Target {
  css: string
  /** Its aria-label or its text, exactly. */
  name?: string
  page?: true
}

type Action =
  | { do: 'click' | 'focus' | 'hover'; target: Target | Record<Side, Target> }
  | { do: 'press'; key: string; target?: Target | Record<Side, Target> }
  | { do: 'leave' }

interface Step {
  label: string
  actions: Action[]
  /** How long the step settles before it's observed, in milliseconds. */
  wait?: number
  /** Samples the first transcript row the step adds, every frame for its first 900 ms. */
  entrance?: true
}

interface Case {
  id: string
  title: string
  /** The heading the reference's preview follows, or '' for its lead preview. */
  shadcnHeading: string
  remixcnExample: string
  steps: Step[]
}

const button = (name: string): Target => ({ css: 'button, [role="button"], a[href]', name })
const viewport: Target = { css: '[data-slot="message-scroller-viewport"]' }

const cases: Record<string, { shadcnPath: string; remixcnPath: string; cases: Case[] }> = {
  attachment: {
    shadcnPath: '/docs/components/base/attachment',
    remixcnPath: '/docs/components/attachment/',
    cases: [
      {
        id: 'image',
        title: 'Image',
        shadcnHeading: 'image',
        remixcnExample: 'AttachmentImages',
        steps: [
          {
            label: 'Enter on Open workspace.png',
            actions: [
              { do: 'focus', target: button('Open workspace.png') },
              { do: 'press', key: 'Enter' },
            ],
          },
          { label: 'Escape', actions: [{ do: 'press', key: 'Escape' }] },
        ],
      },
      {
        id: 'group',
        title: 'Group',
        shadcnHeading: 'group',
        remixcnExample: 'AttachmentScrollableGroup',
        steps: [
          {
            label: 'Enter on Remove workspace.png',
            actions: [
              { do: 'focus', target: button('Remove workspace.png') },
              { do: 'press', key: 'Enter' },
            ],
          },
        ],
      },
      {
        id: 'trigger',
        title: 'Trigger',
        shadcnHeading: 'trigger',
        remixcnExample: 'AttachmentTriggers',
        steps: [
          {
            label: 'Enter on Preview research-summary.pdf',
            actions: [
              { do: 'focus', target: button('Preview research-summary.pdf') },
              { do: 'press', key: 'Enter' },
            ],
          },
          { label: 'Escape', actions: [{ do: 'press', key: 'Escape' }] },
        ],
      },
    ],
  },
  bubble: {
    shadcnPath: '/docs/components/base/bubble',
    remixcnPath: '/docs/components/bubble/',
    cases: [
      {
        id: 'links-and-buttons',
        title: 'Links and Buttons',
        shadcnHeading: 'links-and-buttons',
        remixcnExample: 'BubbleLinksAndButtons',
        steps: [
          { label: 'Click I forgot my password', actions: [{ do: 'click', target: button('I forgot my password') }] },
        ],
      },
      {
        id: 'reactions',
        title: 'Reactions',
        shadcnHeading: 'reactions',
        remixcnExample: 'BubbleWithReactions',
        steps: [{ label: 'Click Yes, run it', actions: [{ do: 'click', target: button('Yes, run it') }] }],
      },
      {
        id: 'show-more',
        title: 'Show More / Collapsible',
        shadcnHeading: 'show-more--collapsible',
        remixcnExample: 'BubbleShowMore',
        steps: [
          {
            label: 'Enter on Show more',
            actions: [
              { do: 'focus', target: button('Show more') },
              { do: 'press', key: 'Enter' },
            ],
          },
        ],
      },
      {
        id: 'tooltip',
        title: 'Tooltip',
        shadcnHeading: 'tooltip',
        remixcnExample: 'BubbleTooltip',
        steps: [
          { label: 'Hover the bubble button', actions: [{ do: 'hover', target: { css: 'button' } }], wait: 1200 },
          { label: 'Move the pointer away', actions: [{ do: 'leave' }], wait: 1200 },
          { label: 'Focus the bubble button', actions: [{ do: 'focus', target: { css: 'button' } }], wait: 1200 },
          { label: 'Escape', actions: [{ do: 'press', key: 'Escape' }] },
        ],
      },
      {
        id: 'popover',
        title: 'Popover',
        shadcnHeading: 'popover',
        remixcnExample: 'BubblePopover',
        steps: [
          {
            label: 'Enter on Show error details',
            actions: [
              { do: 'focus', target: button('Show error details') },
              { do: 'press', key: 'Enter' },
            ],
          },
          { label: 'Escape', actions: [{ do: 'press', key: 'Escape' }] },
        ],
      },
    ],
  },
  marker: {
    shadcnPath: '/docs/components/base/marker',
    remixcnPath: '/docs/components/marker/',
    cases: [
      {
        id: 'links-and-buttons',
        title: 'Links and Buttons',
        shadcnHeading: 'links-and-buttons',
        remixcnExample: 'MarkerLinksAndButtons',
        steps: [
          {
            label: 'Enter on View the pull request',
            actions: [
              { do: 'focus', target: button('View the pull request') },
              { do: 'press', key: 'Enter' },
            ],
          },
          {
            label: 'Enter on Revert this change',
            actions: [
              { do: 'focus', target: button('Revert this change') },
              { do: 'press', key: 'Enter' },
            ],
          },
        ],
      },
    ],
  },
  message: {
    shadcnPath: '/docs/components/base/message',
    remixcnPath: '/docs/components/message/',
    cases: [
      {
        id: 'actions',
        title: 'Actions',
        shadcnHeading: 'actions',
        remixcnExample: 'MessageActions',
        steps: [
          { label: 'Click Copy', actions: [{ do: 'click', target: button('Copy') }] },
          { label: 'Click Like', actions: [{ do: 'click', target: button('Like') }] },
        ],
      },
      {
        id: 'attachment',
        title: 'Attachment',
        shadcnHeading: 'attachment',
        remixcnExample: 'MessageAttachment',
        steps: [{ label: 'Click Download', actions: [{ do: 'click', target: button('Download') }] }],
      },
    ],
  },
  'message-scroller': {
    shadcnPath: '/docs/components/base/message-scroller',
    remixcnPath: '/docs/components/message-scroller/',
    cases: [
      {
        id: 'lead',
        title: 'Lead preview',
        shadcnHeading: '',
        remixcnExample: 'MessageScrollerDemo',
        steps: [{ label: 'Click Send, wait 8s', actions: [{ do: 'click', target: button('Send') }], wait: 8000 }],
      },
      {
        id: 'anchoring',
        title: 'Anchoring Turns',
        shadcnHeading: 'anchoring-turns',
        remixcnExample: 'MessageScrollerAnchoring',
        steps: [
          {
            label: 'Click Send Message, wait 6s',
            actions: [{ do: 'click', target: button('Send Message') }],
            wait: 6000,
          },
          {
            label: 'Anchor assistant messages, Send Message, wait 6s',
            actions: [
              { do: 'click', target: button('Anchor assistant messages') },
              { do: 'click', target: button('Send Message') },
            ],
            wait: 6000,
          },
        ],
      },
      {
        id: 'group-chat',
        title: 'Group Chat',
        shadcnHeading: 'group-chat',
        remixcnExample: 'MessageScrollerGroupChat',
        steps: [
          { label: 'Click Add Rocky, wait 3s', actions: [{ do: 'click', target: button('Add Rocky') }], wait: 3000 },
        ],
      },
      {
        id: 'previous-context',
        title: 'Keeping Context Visible',
        shadcnHeading: 'keeping-context-visible',
        remixcnExample: 'MessageScrollerPreviousContext',
        steps: [
          {
            label: 'Peek slider to its end, click Send, wait 3s',
            actions: [
              { do: 'focus', target: { css: 'input[type="range"], [role="slider"]' } },
              { do: 'press', key: 'End' },
              { do: 'click', target: button('Send') },
            ],
            wait: 3000,
          },
        ],
      },
      {
        id: 'streaming',
        title: 'Following the Live Edge',
        shadcnHeading: 'following-the-live-edge',
        remixcnExample: 'MessageScrollerStreaming',
        steps: [
          { label: 'Click Send, wait 2.5s', actions: [{ do: 'click', target: button('Send') }], wait: 2500 },
          { label: 'Wait 6s more', actions: [], wait: 6000 },
        ],
      },
      {
        id: 'opening-position',
        title: 'Opening Saved Threads',
        shadcnHeading: 'opening-saved-threads',
        remixcnExample: 'MessageScrollerOpeningPosition',
        steps: [
          { label: 'Click the start tab', actions: [{ do: 'click', target: { css: '[role="tab"]', name: 'start' } }] },
          { label: 'Click the end tab', actions: [{ do: 'click', target: { css: '[role="tab"]', name: 'end' } }] },
        ],
      },
      {
        id: 'load-history',
        title: 'Loading Earlier Messages',
        shadcnHeading: 'loading-earlier-messages',
        remixcnExample: 'MessageScrollerLoadHistory',
        steps: [
          {
            label: 'Click Load History, wait 2s',
            actions: [{ do: 'click', target: button('Load History') }],
            wait: 2000,
          },
        ],
      },
      ...['Fade', 'Slide Up', 'Slide Side', 'Pop', 'Spring Bounce', 'Blur Fade', 'Scale Fade'].map((preset): Case => ({
        id: `animation-${preset.toLowerCase().replace(' ', '-')}`,
        title: `Animating New Messages: ${preset}`,
        shadcnHeading: 'animating-new-messages',
        remixcnExample: 'MessageScrollerAnimation',
        steps: [
          {
            label: `Choose ${preset}, click Send Message, sample the new row`,
            actions: [
              ...(preset === 'Fade'
                ? []
                : [
                    { do: 'click', target: { css: '[aria-label="Animation preset"]' } } as const,
                    { do: 'click', target: { css: '[role="option"]', name: preset, page: true } } as const,
                  ]),
              { do: 'click', target: button('Send Message') },
            ],
            entrance: true,
            wait: 1000,
          },
        ],
      })),
      {
        id: 'commands',
        title: 'Jumping to Messages',
        shadcnHeading: 'jumping-to-messages',
        remixcnExample: 'MessageScrollerCommands',
        steps: [
          { label: 'Click Jump to...', actions: [{ do: 'click', target: button('Jump to...') }] },
          {
            label: 'Choose the experiment question',
            actions: [
              {
                do: 'click',
                target: { css: '[role="menuitem"]', name: 'Can you turn that into an experiment?', page: true },
              },
            ],
            wait: 1500,
          },
        ],
      },
      {
        id: 'visibility',
        title: "Tracking the Reader's Position",
        shadcnHeading: 'tracking-the-readers-position',
        remixcnExample: 'MessageScrollerVisibility',
        steps: [
          {
            label: 'Hover Open transcript outline',
            actions: [{ do: 'hover', target: button('Open transcript outline') }],
            wait: 1200,
          },
          {
            label: 'Click What actions are open?',
            actions: [{ do: 'click', target: { css: 'button', name: 'What actions are open?', page: true } }],
            wait: 1500,
          },
        ],
      },
      {
        id: 'scrollable',
        title: 'Reading Scroll State',
        shadcnHeading: 'reading-scroll-state',
        remixcnExample: 'MessageScrollerScrollable',
        steps: [
          {
            label: 'End on the transcript',
            actions: [
              { do: 'focus', target: viewport },
              { do: 'press', key: 'End' },
            ],
            wait: 1500,
          },
        ],
      },
    ],
  },
}

const sizes = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
]
const themes = ['light', 'dark'] as const

interface Outcome {
  focus: string
  open: string[]
  toasts: string[]
  statuses: string[]
  target?: Record<string, string>
  hash: string
  tabs: string[]
  transcripts: { top: string; offset: number; atEnd: boolean; rows: number }[]
  entrance?: Entrance
}

/** How the first row a step added came in: its first frame, its extremes, and when it settled. */
interface Entrance {
  moves: string[]
  first: { opacity: number; x: number; y: number; scale: number; blur: number }
  settledMs: number
  frames: number
}

/** Starts sampling the first transcript row added to the preview from now on, every frame. */
async function watchEntrance(preview: Locator) {
  await preview.evaluate((root) => {
    let state = { samples: [] as { t: number; opacity: number; x: number; y: number; scale: number; blur: number }[] }
    ;(window as unknown as { __entrance: typeof state }).__entrance = state
    let known = new Set(root.querySelectorAll('[data-slot="message-scroller-item"]'))
    let length = (value: string) => Number.parseFloat(value) || 0
    let read = (item: Element) => {
      let style = getComputedStyle(item)
      let matrix = new DOMMatrixReadOnly(style.transform === 'none' ? undefined : style.transform)
      let [tx = '0', ty = '0'] = style.translate === 'none' ? [] : style.translate.split(' ')
      let scale = style.scale === 'none' ? 1 : length(style.scale.split(' ')[0]!)
      let blur = /blur\(([\d.]+)px\)/.exec(style.filter)?.[1]
      return {
        opacity: Number(style.opacity),
        x: matrix.e + length(tx),
        y: matrix.f + length(ty),
        scale: Math.hypot(matrix.a, matrix.b) * scale,
        blur: blur ? Number(blur) : 0,
      }
    }
    let observer = new MutationObserver(() => {
      let item = [...root.querySelectorAll('[data-slot="message-scroller-item"]')].find(
        (element) => !known.has(element),
      )
      if (!item) return
      observer.disconnect()
      let start = performance.now()
      state.samples.push({ t: 0, ...read(item) })
      let frame = () => {
        let t = performance.now() - start
        state.samples.push({ t: Math.round(t), ...read(item) })
        if (t < 900) requestAnimationFrame(frame)
      }
      requestAnimationFrame(frame)
    })
    observer.observe(root, { childList: true, subtree: true })
  })
}

async function readEntrance(page: Page): Promise<Entrance | undefined> {
  let samples = await page.evaluate(
    () =>
      (
        window as unknown as {
          __entrance?: { samples: { t: number; opacity: number; x: number; y: number; scale: number; blur: number }[] }
        }
      ).__entrance?.samples ?? [],
  )
  if (!samples.length) return undefined
  let still = (sample: (typeof samples)[number]) =>
    sample.opacity >= 0.99 &&
    Math.abs(sample.x) < 0.5 &&
    Math.abs(sample.y) < 0.5 &&
    Math.abs(sample.scale - 1) < 0.005 &&
    sample.blur < 0.1
  let lastMoving = samples.findLastIndex((sample) => !still(sample))
  let first = samples[0]!
  let moves = [
    samples.some((sample) => sample.opacity < 0.95) && 'opacity',
    samples.some((sample) => Math.abs(sample.x) >= 1) && 'x',
    samples.some((sample) => Math.abs(sample.y) >= 1) && 'y',
    samples.some((sample) => Math.abs(sample.scale - 1) >= 0.005) && 'scale',
    samples.some((sample) => sample.blur >= 0.2) && 'blur',
  ].filter((move): move is string => Boolean(move))
  let round = (value: number, digits = 2) => Number(value.toFixed(digits))
  return {
    moves,
    first: {
      opacity: round(first.opacity),
      x: round(first.x, 1),
      y: round(first.y, 1),
      scale: round(first.scale, 3),
      blur: round(first.blur, 1),
    },
    settledMs: lastMoving === -1 ? 0 : (samples[lastMoving + 1]?.t ?? Infinity),
    frames: samples.length,
  }
}

/** Marks the first element that matches the target, so a locator finds it. */
async function mark(page: Page, preview: Locator, target: Target) {
  let attribute = 'data-steps-target'
  await page.evaluate((attribute) => document.querySelector(`[${attribute}]`)?.removeAttribute(attribute), attribute)
  let scope = target.page ? page.locator('body') : preview
  let found = await scope.evaluate(
    (root, { css, name, attribute }) => {
      let visible = (element: Element) => element.getClientRects().length > 0
      let matches = [...root.querySelectorAll(css)].filter((element) => {
        if (!visible(element)) return false
        if (name === undefined) return true
        let label = element.getAttribute('aria-label') ?? (element.textContent ?? '').replace(/\s+/g, ' ').trim()
        return label === name
      })
      matches[0]?.setAttribute(attribute, '')
      return matches.length > 0
    },
    { css: target.css, name: target.name, attribute },
  )
  return found ? page.locator(`[${attribute}]`) : null
}

async function observe(page: Page, preview: Locator): Promise<Outcome> {
  return preview.evaluate((root) => {
    let visible = (element: Element) => {
      let box = element.getBoundingClientRect()
      return box.width > 0 && box.height > 0 && getComputedStyle(element).visibility !== 'hidden'
    }
    let text = (element: Element | null) => (element?.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 120)
    let name = (element: Element) => {
      let labelledBy = element.getAttribute('aria-labelledby')
      let label = labelledBy ? text(document.getElementById(labelledBy.split(' ')[0]!)) : ''
      return element.getAttribute('aria-label') ?? (label || text(element))
    }
    let describe = (element: Element | null) => {
      if (!element || element === document.body) return 'the page'
      let role = element.getAttribute('role') ?? element.tagName.toLowerCase()
      let inside = root.contains(element) ? '' : ' (outside the example)'
      return `${role} "${name(element).slice(0, 50)}"${inside}`
    }
    let layers = [
      ...document.querySelectorAll(
        'dialog[open], [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [role="tooltip"], [data-slot="popover-content"], [data-slot="hover-card-content"], [data-slot="tooltip-content"]',
      ),
    ]
      .filter(visible)
      .filter((element) => !element.closest('[data-sonner-toast], [data-slot="toast"]'))
      .filter((element, index, all) => !all.some((other, at) => at !== index && other.contains(element)))
      .map(
        (element) =>
          `${element.getAttribute('role') ?? element.getAttribute('data-slot') ?? element.tagName.toLowerCase()} "${name(element).slice(0, 50)}"`,
      )
    let toasts = [...document.querySelectorAll('[data-sonner-toast], [data-slot="toast"]')].filter(visible).map(text)
    let statuses = [...root.querySelectorAll('[role="status"]')].map(text).filter(Boolean)
    let marked = document.querySelector('[data-steps-target]')
    let target = marked
      ? Object.fromEntries(
          ['aria-expanded', 'aria-pressed', 'aria-checked', 'aria-selected', 'aria-label']
            .map((attribute) => [attribute, marked!.getAttribute(attribute)])
            .filter(([, value]) => value !== null) as [string, string][],
        )
      : undefined
    let tabs = [...root.querySelectorAll('[role="tab"][aria-selected="true"]')].map(text)
    let transcripts = [...root.querySelectorAll('[data-slot="message-scroller-viewport"]')].map((element) => {
      let view = element.getBoundingClientRect()
      let rows = [...element.querySelectorAll('[data-slot="message-scroller-item"]')]
      let top = rows.find((row) => row.getBoundingClientRect().bottom > view.top + 1)
      return {
        top: text(top ?? null).slice(0, 40),
        offset: top ? Math.round(top.getBoundingClientRect().top - view.top) : 0,
        atEnd: Math.abs(element.scrollHeight - element.clientHeight - element.scrollTop) <= 2,
        rows: rows.length,
      }
    })
    return {
      focus: describe(document.activeElement),
      open: layers,
      toasts,
      statuses,
      target,
      hash: location.hash,
      tabs,
      transcripts,
    }
  })
}

/** The page area of the preview and of everything open beside it, with a margin. */
async function clipOf(page: Page, preview: Locator) {
  return preview.evaluate((root) => {
    let boxes = [
      root,
      ...document.querySelectorAll(
        'dialog[open], [role="menu"], [role="tooltip"], [data-slot="popover-content"], [data-slot="hover-card-content"], [data-slot="tooltip-content"], [data-sonner-toast], [data-slot="toast"]',
      ),
    ]
      .map((element) => element.getBoundingClientRect())
      .filter((box) => box.width > 0 && box.height > 0)
    let margin = 12
    let left = Math.max(0, Math.min(...boxes.map((box) => box.left)) - margin)
    let top = Math.max(0, Math.min(...boxes.map((box) => box.top)) - margin)
    let right = Math.min(window.innerWidth, Math.max(...boxes.map((box) => box.right)) + margin)
    let bottom = Math.min(window.innerHeight, Math.max(...boxes.map((box) => box.bottom)) + margin)
    return { x: left, y: top, width: right - left, height: bottom - top }
  })
}

async function pair(browser: Browser, caption: string, shots: Partial<Record<Side, Buffer>>) {
  let page = await browser.newPage({ deviceScaleFactor: 1 })
  let images = Object.fromEntries(
    sides.map((side) => [side, shots[side] ? `data:image/png;base64,${shots[side]!.toString('base64')}` : null]),
  )
  let data = await page.evaluate(
    async ({ caption, images }) => {
      let load = (source: string | null) =>
        source
          ? new Promise<HTMLImageElement>((done) => {
              let image = new Image()
              image.onload = () => done(image)
              image.src = source
            })
          : null
      let [left, right] = await Promise.all([load(images.shadcn), load(images.remixcn)])
      let gap = 16
      let head = 52
      let width = (image: HTMLImageElement | null) => image?.width ?? 320
      let canvas = document.createElement('canvas')
      canvas.width = width(left) + gap + width(right)
      canvas.height = head + Math.max(left?.height ?? 120, right?.height ?? 120)
      let context = canvas.getContext('2d')!
      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 15px sans-serif'
      context.fillText(caption, 4, 18)
      context.font = '13px sans-serif'
      context.fillText('shadcn Base UI', 4, 42)
      context.fillText('RemixCN', width(left) + gap + 4, 42)
      if (left) context.drawImage(left, 0, head)
      if (right) context.drawImage(right, width(left) + gap, head)
      return canvas.toDataURL('image/webp', 0.82)
    },
    { caption, images },
  )
  await page.close()
  return Buffer.from(data.split(',')[1]!, 'base64')
}

/** The outcome without the pixel offsets fonts move, to tell same from different. */
function comparable(outcome: Outcome) {
  return JSON.stringify({
    ...outcome,
    transcripts: outcome.transcripts.map(({ top, atEnd }) => ({ top, atEnd })),
    entrance: outcome.entrance?.moves,
  })
}

function prose(outcome: Outcome & { opened?: string }) {
  let parts = [`focus on ${outcome.focus}`]
  if (outcome.open.length) parts.push(`open: ${outcome.open.join(', ')}`)
  if (outcome.opened) parts.push(`opened a tab at ${outcome.opened}`)
  if (outcome.hash) parts.push(`URL fragment ${outcome.hash}`)
  if (outcome.toasts.length) parts.push(`toast: ${outcome.toasts.join(' / ')}`)
  if (outcome.statuses.length) parts.push(`status: ${outcome.statuses.join(' / ')}`)
  if (outcome.target && Object.keys(outcome.target).length)
    parts.push(
      Object.entries(outcome.target)
        .map(([key, value]) => `${key}=${value}`)
        .join(' '),
    )
  if (outcome.tabs.length) parts.push(`selected tab: ${outcome.tabs.join(', ')}`)
  for (let transcript of outcome.transcripts)
    parts.push(
      `transcript: ${transcript.rows} rows, "${transcript.top}" at ${transcript.offset}px${transcript.atEnd ? ', at the end' : ''}`,
    )
  if (outcome.entrance) {
    let { moves, first, settledMs } = outcome.entrance
    parts.push(
      moves.length
        ? `new row animates ${moves.join(', ')}: first frame opacity ${first.opacity}, x ${first.x}px, y ${first.y}px, scale ${first.scale}, blur ${first.blur}px; still after ${settledMs} ms`
        : 'new row appears without animation',
    )
  }
  return parts.join('; ').replaceAll('|', '\\|')
}

async function run() {
  let { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      only: { type: 'string' },
      out: { type: 'string' },
      remixcn: { type: 'string' },
      ref: { type: 'string' },
    },
  })
  let component = positionals[0]
  let config = component ? cases[component] : undefined
  if (!component || !config) throw new Error(`Usage: steps-254.ts <${Object.keys(cases).join('|')}>`)
  let origins: Record<Side, string> = {
    shadcn: 'https://ui.shadcn.com',
    remixcn: values.remixcn ?? 'https://remixcn.com',
  }
  let urls: Record<Side, string> = {
    shadcn: new URL(config.shadcnPath, origins.shadcn).href,
    remixcn: new URL(config.remixcnPath, origins.remixcn).href,
  }
  let out = resolve(values.out ?? join(tmpdir(), `parity-steps-${component}`))
  mkdirSync(join(out, 'steps'), { recursive: true })

  let browser = await chromium.launch()
  let version = browser.version()
  let results: {
    id: string
    title: string
    combo: string
    step: string
    pair: string
    same: boolean
    outcome: Record<Side, (Outcome & { opened?: string }) | { missing: string }>
  }[] = []
  let builds: Partial<Record<Side, string>> = {}

  try {
    for (let size of sizes) {
      for (let theme of themes) {
        let combo = `${size.name}-${theme}`
        for (let spec of config.cases.filter((spec) => spec.id.startsWith(values.only ?? ''))) {
          let shots: Record<string, Partial<Record<Side, Buffer>>> = {}
          let outcomes: Record<
            string,
            Partial<Record<Side, (Outcome & { opened?: string }) | { missing: string }>>
          > = {}
          for (let side of sides) {
            let context: BrowserContext = await browser.newContext({
              viewport: { width: size.width, height: size.height },
              colorScheme: theme,
              reducedMotion: 'no-preference',
              deviceScaleFactor: 1,
            })
            await context.grantPermissions(['clipboard-read', 'clipboard-write'], {
              origin: new URL(urls[side]).origin,
            })
            let page = await context.newPage()
            let opened: string | undefined
            context.on('page', (other) => {
              opened = other.url()
              void other
                .waitForLoadState('domcontentloaded')
                .then(() => (opened = other.url()))
                .catch(() => {})
            })
            let response = await page.goto(urls[side], { waitUntil: 'networkidle' })
            if (!builds[side]) {
              let html = (await response?.text()) ?? ''
              builds[side] = html.match(/data-dpl-id="([^"]+)"/)?.[1] ?? values.ref ?? 'unknown'
            }
            await page.evaluate(() => document.fonts.ready)
            await page
              .waitForFunction(
                () => !document.querySelector('[data-docs-preview][inert], [data-docs-canvas][inert]'),
                null,
                {
                  timeout: 15_000,
                },
              )
              .catch(() => {})
            let found = await page.evaluate(
              ({ side, heading, example }) => {
                let preview: Element | undefined
                if (side === 'remixcn') {
                  preview = document.querySelector(`[data-docs-example="${example}"] [data-docs-preview]`) ?? undefined
                } else {
                  let anchor = heading ? document.getElementById(heading) : null
                  if (heading && !anchor) return false
                  preview = [...document.querySelectorAll('.preview')].find(
                    (element) => !anchor || anchor.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING,
                  )
                }
                preview?.setAttribute('data-steps-preview', '')
                return Boolean(preview)
              },
              { side, heading: spec.shadcnHeading, example: spec.remixcnExample },
            )
            if (!found) {
              for (let step of spec.steps) (outcomes[step.label] ??= {})[side] = { missing: 'its preview is missing' }
              await context.close()
              continue
            }
            let preview = page.locator('[data-steps-preview]')
            await preview.evaluate((element) => element.scrollIntoView({ block: 'center' }))
            await page.waitForTimeout(300)

            for (let step of spec.steps) {
              let failed: string | undefined
              if (step.entrance) await watchEntrance(preview)
              for (let action of step.actions) {
                let target =
                  'target' in action && action.target
                    ? 'css' in action.target
                      ? action.target
                      : action.target[side]
                    : undefined
                let element = target ? await mark(page, preview, target) : null
                if (target && !element) {
                  failed = `no ${target.name ?? target.css}`
                  break
                }
                if (action.do === 'click') await element!.click({ timeout: 5000 })
                else if (action.do === 'focus') await element!.focus()
                else if (action.do === 'hover') await element!.hover({ timeout: 5000 })
                else if (action.do === 'press') await page.keyboard.press(action.key)
                else if (action.do === 'leave') await page.mouse.move(0, 0)
                await page.waitForTimeout(150)
              }
              await page.waitForTimeout(step.wait ?? 700)
              let outcome = failed
                ? { missing: failed }
                : {
                    ...(await observe(page, preview)),
                    ...(opened ? { opened } : {}),
                    ...(step.entrance ? { entrance: await readEntrance(page) } : {}),
                  }
              ;(outcomes[step.label] ??= {})[side] = outcome
              let clip = await clipOf(page, preview)
              ;(shots[step.label] ??= {})[side] = await page.screenshot({ clip, animations: 'allow' })
              opened = undefined
            }
            await context.close()
          }

          for (let [index, step] of spec.steps.entries()) {
            let file = `steps/${spec.id}-${index + 1}-${combo}.webp`
            let caption = `${component} · ${spec.title} · ${step.label} · ${theme} · ${size.width}×${size.height}`
            writeFileSync(join(out, file), await pair(browser, caption, shots[step.label] ?? {}))
            let outcome = outcomes[step.label] as Record<Side, (Outcome & { opened?: string }) | { missing: string }>
            let same =
              !('missing' in outcome.shadcn) &&
              !('missing' in outcome.remixcn) &&
              comparable(outcome.shadcn) === comparable(outcome.remixcn)
            results.push({ id: spec.id, title: spec.title, combo, step: step.label, pair: file, same, outcome })
          }
          process.stdout.write(`${combo} ${spec.id} done\n`)
        }
      }
    }
  } finally {
    await browser.close()
  }

  let inputs = {
    captured: new Date().toISOString(),
    browser: `Chromium ${version}, headless`,
    urls,
    builds,
    sizes,
    themes,
    motion: 'no-preference',
  }
  writeFileSync(join(out, 'steps.json'), `${JSON.stringify({ component, inputs, results }, null, 2)}\n`)

  let lines = [
    `# ${component}: scripted steps`,
    '',
    `Captured ${inputs.captured} with ${inputs.browser}, by \`node docs/component-parity/steps-254.ts ${component}\`. [steps.json](steps.json) holds every outcome.`,
    '',
    `- shadcn: ${urls.shadcn}, deployment \`${builds.shadcn}\``,
    `- RemixCN: ${urls.remixcn}, ${builds.remixcn}`,
    '',
    "Each example runs on a fresh page in both sites, its steps in order. Outcomes are read once the step settles, at 1280×800 in the light theme; the pairs show every size and theme. \"Same\" compares focus, what is open, toasts, statuses, the target's state, the URL fragment, the selected tab, each transcript's first visible row and whether it sits at its end, and which properties a new row animates. Pixel offsets and an entrance's first frame and timing are listed but not compared.",
    '',
    '| Example | Step | Same | shadcn | RemixCN | Pairs |',
    '| --- | --- | --- | --- | --- | --- |',
  ]
  let describe = (outcome: (Outcome & { opened?: string }) | { missing: string }) =>
    'missing' in outcome ? outcome.missing : prose(outcome)
  for (let result of results.filter((result) => result.combo === 'desktop-light')) {
    let pairs = results
      .filter((other) => other.id === result.id && other.step === result.step)
      .map((other) => `[${other.combo}](${other.pair})`)
      .join(', ')
    lines.push(
      `| ${result.title} | ${result.step} | ${result.same ? 'yes' : 'no'} | ${describe(result.outcome.shadcn)} | ${describe(result.outcome.remixcn)} | ${pairs} |`,
    )
  }
  writeFileSync(join(out, 'steps.md'), `${lines.join('\n')}\n`)
  process.stdout.write(`Wrote ${out}\n`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await run()
