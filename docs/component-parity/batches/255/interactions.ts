// Batch #255's scripted steps for what the shared capture can't drive: Code
// Block's wrap toggle, copy, Show more and tabs, Markdown's fence while
// Replay streams it and once it closes, and the faded edges of long lines
// scrolled to their middle and end, Trace's Replay, its
// Reasoning and Tool examples, which start as a lone Send message button,
// and its Dialog and Sheet, and Questionnaire's Next, Skip and Dialog. Each
// modal opens, and closes with Escape or Cancel, so the records show where
// focus returns. It runs the same steps on the
// shadcn Base UI reference and on RemixCN, in headless Chromium, in light
// and dark at 1280×800 and 390×844, records what each site reads after each
// step and pairs the screenshots of the changed states. It reaches external
// sites, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/255/interactions.ts --out <dir>
//   [--only code-block|trace|questionnaire] [--remixcn <origin> --ref <commit>]
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

type Side = 'shadcn' | 'remixcn'
type Theme = 'light' | 'dark'
const sides: Side[] = ['shadcn', 'remixcn']
const themes: Theme[] = ['light', 'dark']
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const

interface Action {
  /** A key the page gets, such as Escape, instead of a click. */
  key?: string
  /** A button in the open dialog by its accessible name, such as Cancel. */
  dialogButton?: string
  /** A button or tab by its accessible name, or a CSS selector inside the preview. */
  name?: string
  role?: 'button' | 'tab'
  selector?: string
  /** How long the step's own timers run before the state is read, such as a scripted reply. */
  waitMs?: number
  /**
   * A CSS selector inside the preview to wait for instead, such as a disabled
   * copy button while a reply streams. The record keeps how long after the
   * step's first action it matched.
   */
  waitFor?: string
  /**
   * How far along its reading direction to scroll the preview's first element
   * that scrolls sideways, from 0 at its start to 1 at its end, such as long
   * code lines. Where nothing scrolls, it does nothing, and the record says so.
   * Its screenshot lets animations run, so a scroll-driven fade shows.
   */
  scroll?: number
}

interface Step {
  component: 'code-block' | 'trace' | 'questionnaire'
  example: string
  /** The reference's heading, or none for its lead preview. */
  heading?: string
  /** RemixCN's example. */
  remixcn: string
  state: string
  actions: Action[]
  /** The step leaves a modal dialog open, so the window is the screenshot. */
  dialog?: boolean
}

// Markdown's fence while it streams: its block shows three lines or more, and its copy button waits.
const fenceStreaming =
  '[data-slot="code-block"]:has([data-slot="code-block-copy-button"]:disabled) [data-slot="code-block-line"] ~ [data-slot="code-block-line"] ~ [data-slot="code-block-line"]'

const steps: Step[] = [
  {
    component: 'code-block',
    example: 'actions',
    heading: 'actions',
    remixcn: 'CodeBlockWithActions',
    state: 'wrap-toggled',
    actions: [{ role: 'button', name: 'Wrap lines' }],
  },
  {
    component: 'code-block',
    example: 'actions',
    heading: 'actions',
    remixcn: 'CodeBlockWithActions',
    state: 'copied',
    actions: [{ role: 'button', name: 'Copy', waitMs: 300 }],
  },
  {
    component: 'code-block',
    example: 'show-more',
    heading: 'show-more',
    remixcn: 'CodeBlockShowMore',
    state: 'expanded',
    actions: [{ role: 'button', name: 'Show more' }],
  },
  {
    component: 'code-block',
    example: 'max-height',
    heading: 'max-height',
    remixcn: 'CodeBlockMaxHeight',
    state: 'expanded',
    actions: [{ role: 'button', name: 'Show more' }],
  },
  {
    component: 'code-block',
    example: 'tabs',
    heading: 'tabs',
    remixcn: 'CodeBlockTabs',
    state: 'second-tab',
    actions: [{ selector: '[role="tab"] >> nth=1' }],
  },
  {
    component: 'code-block',
    example: 'markdown',
    heading: 'markdown',
    remixcn: 'CodeBlockMarkdown',
    state: 'fence-streaming',
    actions: [{ role: 'button', name: 'Replay', waitFor: fenceStreaming }],
  },
  {
    component: 'code-block',
    example: 'markdown',
    heading: 'markdown',
    remixcn: 'CodeBlockMarkdown',
    state: 'fence-closed',
    actions: [
      { role: 'button', name: 'Replay', waitFor: fenceStreaming },
      { waitFor: '[data-slot="code-block-copy-button"]:enabled' },
    ],
  },
  ...(['line-numbers', 'rtl'] as const).flatMap((example) =>
    (
      [
        ['scrolled-start', 0],
        ['scrolled-middle', 0.5],
        ['scrolled-end', 1],
      ] as const
    ).map(([state, scroll]) => ({
      component: 'code-block' as const,
      example,
      heading: example,
      remixcn: example === 'rtl' ? 'CodeBlockRtl' : 'CodeBlockLineNumbers',
      state,
      actions: [{ scroll }],
    })),
  ),
  {
    component: 'trace',
    example: 'lead',
    remixcn: 'TraceDemo',
    state: 'replayed',
    actions: [{ role: 'button', name: 'Replay', waitMs: 9000 }],
  },
  {
    component: 'trace',
    example: 'reasoning',
    heading: 'reasoning',
    remixcn: 'TraceThinking',
    state: 'sent',
    actions: [{ role: 'button', name: 'Send message', waitMs: 9000 }],
  },
  {
    component: 'trace',
    example: 'tool',
    heading: 'tool',
    remixcn: 'TraceToolCalls',
    state: 'sent',
    actions: [{ role: 'button', name: 'Send message', waitMs: 9000 }],
  },
  {
    component: 'trace',
    example: 'dialog',
    heading: 'dialog',
    remixcn: 'TraceDialog',
    state: 'open',
    actions: [{ selector: '[data-slot="dialog-trigger"]', waitMs: 600 }],
    dialog: true,
  },
  {
    component: 'trace',
    example: 'dialog',
    heading: 'dialog',
    remixcn: 'TraceDialog',
    state: 'closed-escape',
    actions: [{ selector: '[data-slot="dialog-trigger"]', waitMs: 600 }, { key: 'Escape' }],
  },
  {
    component: 'trace',
    example: 'sheet',
    heading: 'sheet',
    remixcn: 'TraceSheet',
    state: 'open',
    actions: [{ selector: '[data-slot="sheet-trigger"]', waitMs: 600 }],
    dialog: true,
  },
  {
    component: 'trace',
    example: 'sheet',
    heading: 'sheet',
    remixcn: 'TraceSheet',
    state: 'closed-escape',
    actions: [{ selector: '[data-slot="sheet-trigger"]', waitMs: 600 }, { key: 'Escape' }],
  },
  {
    component: 'questionnaire',
    example: 'lead',
    remixcn: 'QuestionnaireDemo',
    state: 'next-item',
    actions: [{ selector: '[data-slot="questionnaire-choice"] >> nth=0' }, { role: 'button', name: 'Next' }],
  },
  {
    component: 'questionnaire',
    example: 'explicit-skip',
    heading: 'explicit-skip',
    remixcn: 'QuestionnaireSkipExample',
    state: 'skipped',
    // Skip shows from the second question, which is optional.
    actions: [
      { selector: '[data-slot="questionnaire-choice"] >> nth=0' },
      { role: 'button', name: 'Next' },
      { role: 'button', name: 'Skip' },
    ],
  },
  {
    component: 'questionnaire',
    example: 'dialog',
    heading: 'dialog',
    remixcn: 'QuestionnaireDialog',
    state: 'open',
    actions: [{ role: 'button', name: 'Open clarification', waitMs: 400 }],
    dialog: true,
  },
  {
    component: 'questionnaire',
    example: 'dialog',
    heading: 'dialog',
    remixcn: 'QuestionnaireDialog',
    state: 'closed-escape',
    actions: [{ role: 'button', name: 'Open clarification', waitMs: 400 }, { key: 'Escape' }],
  },
  {
    component: 'questionnaire',
    example: 'dialog',
    heading: 'dialog',
    remixcn: 'QuestionnaireDialog',
    state: 'closed-cancel',
    actions: [{ role: 'button', name: 'Open clarification', waitMs: 400 }, { dialogButton: 'Cancel' }],
  },
]

const paths: Record<Step['component'], Record<Side, string>> = {
  'code-block': { shadcn: '/docs/components/base/code-block', remixcn: '/docs/components/code-block/' },
  trace: { shadcn: '/docs/components/base/trace', remixcn: '/docs/components/trace/' },
  questionnaire: { shadcn: '/docs/components/base/questionnaire', remixcn: '/docs/components/questionnaire/' },
}

/** Marks the step's preview, the first `.preview` after the reference's heading, or RemixCN's example. */
async function locate(page: Page, side: Side, step: Step) {
  let found = await page.evaluate(
    ({ side, heading, remixcn }) => {
      let preview: Element | undefined
      if (side === 'remixcn') {
        preview = document.querySelector(`[data-docs-example="${remixcn}"] [data-docs-preview]`) ?? undefined
      } else {
        let anchor = heading ? document.getElementById(heading) : null
        if (heading && !anchor) return false
        preview = [...document.querySelectorAll('.preview')].find(
          (element) => !anchor || anchor.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING,
        )
      }
      document.querySelector('[data-parity-step]')?.removeAttribute('data-parity-step')
      preview?.setAttribute('data-parity-step', '')
      return Boolean(preview)
    },
    { side, heading: step.heading, remixcn: step.remixcn },
  )
  return found ? page.locator('[data-parity-step]') : null
}

/** What the preview reads now: its parts, the controls' states, the focused element and an open dialog. */
async function read(preview: Locator) {
  return preview.evaluate((element) => {
    let text = (node: Element | null) => (node?.textContent ?? '').trim().replace(/\s+/g, ' ')
    let describe = (node: Element) =>
      `${node.getAttribute('role') ?? node.tagName.toLowerCase()} "${(node.getAttribute('aria-label') ?? text(node)).slice(0, 40)}"`
    let dialog = [...document.querySelectorAll('[role="dialog"], dialog[open]')].find((node) => node.checkVisibility())
    let scope = dialog ?? element
    let focused = document.activeElement && document.activeElement !== document.body ? document.activeElement : null
    let content = scope.querySelector('[data-slot="code-block-content"]')
    let scroller = [...scope.querySelectorAll('*')].find(
      (node) => node.scrollWidth > node.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(node).overflowX),
    )
    let masked: Element | null = scroller ?? null
    while (masked && masked !== scope && getComputedStyle(masked).maskImage === 'none') masked = masked.parentElement
    return {
      slots: [...new Set([...scope.querySelectorAll('[data-slot]')].map((node) => node.getAttribute('data-slot')))]
        .filter((slot) => slot !== null)
        .sort(),
      controls: [...scope.querySelectorAll('button, [role="tab"]')]
        .map((node) =>
          [
            describe(node),
            ...['aria-expanded', 'aria-pressed', 'aria-selected', 'aria-disabled']
              .filter((name) => node.hasAttribute(name))
              .map((name) => `${name}=${node.getAttribute(name)}`),
            ...((node as HTMLButtonElement).disabled ? ['disabled'] : []),
          ].join(' '),
        )
        .slice(0, 20),
      focused: focused ? describe(focused) : 'none',
      focusInside: focused ? scope.contains(focused) || element.contains(focused) : false,
      dialog: dialog
        ? {
            name:
              dialog.getAttribute('aria-label') ??
              text(document.getElementById(dialog.getAttribute('aria-labelledby') ?? '')),
            description: text(document.getElementById(dialog.getAttribute('aria-describedby') ?? '')),
          }
        : null,
      progress: text(scope.querySelector('[data-slot="questionnaire-progress"]')),
      title: text(scope.querySelector('[data-slot="questionnaire-title"], [data-slot="code-block-title"]')).slice(
        0,
        60,
      ),
      status: [...scope.querySelectorAll('[role="status"], [aria-live]')].map(text).filter(Boolean).slice(0, 4),
      content: content
        ? {
            height: Math.round(content.getBoundingClientRect().height),
            whiteSpace: getComputedStyle(content).whiteSpace,
            overflowY: getComputedStyle(content).overflowY,
          }
        : null,
      sideways: scroller
        ? {
            scrolled: Math.abs(Math.round(scroller.scrollLeft)),
            max: scroller.scrollWidth - scroller.clientWidth,
            direction: getComputedStyle(scroller).direction,
            mask: masked ? getComputedStyle(masked).maskImage.slice(0, 200) : 'none',
          }
        : null,
      text: text(scope).slice(0, 160),
    }
  })
}

async function act(
  page: Page,
  preview: Locator,
  action: Action,
  waits: Array<{ waitFor: string; afterMs: number }>,
  start: number,
) {
  if (action.scroll !== undefined) {
    await preview.scrollIntoViewIfNeeded()
    await preview.evaluate((element, fraction) => {
      let scroller = [...element.querySelectorAll('*')].find(
        (node) => node.scrollWidth > node.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(node).overflowX),
      )
      if (!scroller) return
      let distance = fraction * (scroller.scrollWidth - scroller.clientWidth)
      scroller.scrollLeft = getComputedStyle(scroller).direction === 'rtl' ? -distance : distance
    }, action.scroll)
    await page.waitForTimeout(action.waitMs ?? 600)
    return
  }
  if (action.waitFor && !action.name && !action.selector) {
    await preview.locator(action.waitFor).first().waitFor({ timeout: 20_000 })
    waits.push({ waitFor: action.waitFor, afterMs: Math.round(performance.now() - start) })
    return
  }
  if (action.key) {
    await page.keyboard.press(action.key)
    await page.waitForTimeout(action.waitMs ?? 600)
    return
  }
  if (action.dialogButton) {
    let dialog = page.locator('[role="dialog"], dialog[open]').filter({ visible: true }).first()
    await dialog.getByRole('button', { name: action.dialogButton, exact: true }).click()
    await page.waitForTimeout(action.waitMs ?? 600)
    return
  }
  let target = action.selector
    ? preview.locator(action.selector)
    : preview.getByRole(action.role ?? 'button', { name: action.name, exact: true }).first()
  await target.scrollIntoViewIfNeeded()
  await target.click()
  if (action.waitFor) {
    await preview.locator(action.waitFor).first().waitFor({ timeout: 20_000 })
    waits.push({ waitFor: action.waitFor, afterMs: Math.round(performance.now() - start) })
  } else await page.waitForTimeout(action.waitMs ?? 600)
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
      else context.fillText('Missing', 12, head + 64)
      if (right) context.drawImage(right, width(left) + gap, head)
      else context.fillText('Missing', width(left) + gap + 12, head + 64)
      return canvas.toDataURL('image/webp', 0.82)
    },
    { caption, images },
  )
  await page.close()
  return Buffer.from(data.split(',')[1]!, 'base64')
}

async function run() {
  let { values } = parseArgs({
    options: {
      out: { type: 'string' },
      only: { type: 'string' },
      remixcn: { type: 'string', default: 'https://remixcn.com' },
      ref: { type: 'string' },
      shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    },
  })
  if (!values.out) throw new Error('Name the output folder with --out')
  let browser = await chromium.launch()
  let origins: Record<Side, string> = { shadcn: values.shadcn!, remixcn: values.remixcn! }
  let chosen = steps.filter((step) => !values.only || step.component === values.only)
  let components = [...new Set(chosen.map((step) => step.component))]
  for (let component of components) {
    let out = resolve(values.out, component)
    mkdirSync(join(out, 'interaction-pairs'), { recursive: true })
    let records: Record<string, unknown>[] = []
    for (let viewport of viewports) {
      for (let theme of themes) {
        let combo = `${viewport.name}-${theme}`
        for (let step of chosen.filter((candidate) => candidate.component === component)) {
          let shots: Partial<Record<Side, Buffer>> = {}
          let record: Record<string, unknown> = { example: step.example, state: step.state, combo }
          for (let side of sides) {
            let context = await browser.newContext({
              viewport: { width: viewport.width, height: viewport.height },
              colorScheme: theme,
              reducedMotion: 'no-preference',
              deviceScaleFactor: 1,
            })
            await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: origins[side] })
            let page = await context.newPage()
            await page.goto(new URL(paths[component][side], origins[side]).href, { waitUntil: 'networkidle' })
            await page.evaluate(() => document.fonts.ready)
            await page.waitForFunction(() => !document.querySelector('[data-docs-preview][inert]'))
            let preview = await locate(page, side, step)
            if (!preview) {
              record[side] = { missing: 'its preview is missing on the page' }
              await context.close()
              continue
            }
            let before = await read(preview)
            try {
              let waits: Array<{ waitFor: string; afterMs: number }> = []
              let start = performance.now()
              for (let action of step.actions) await act(page, preview, action, waits, start)
              let after = await read(preview)
              record[side] = waits.length > 0 ? { before, after, waits } : { before, after }
              // A scroll-driven fade is an animation, which a disabled screenshot cancels.
              const animations = step.actions.some((action) => action.scroll !== undefined) ? 'allow' : 'disabled'
              shots[side] = step.dialog
                ? await page.screenshot({ animations })
                : await preview.screenshot({ animations })
            } catch (error) {
              record[side] = { before, failed: String(error).split('\n')[0] }
            }
            await context.close()
          }
          let file = `interaction-pairs/${step.example}-${combo}-${step.state}.webp`
          writeFileSync(
            join(out, file),
            await pair(
              browser,
              `${component} · ${step.example} · ${step.state} · ${theme} · ${viewport.width}×${viewport.height}`,
              shots,
            ),
          )
          record.pair = file
          records.push(record)
          console.log(`${component} ${step.example} ${step.state} ${combo} done`)
        }
      }
    }
    writeFileSync(
      join(out, 'interactions.json'),
      `${JSON.stringify(
        {
          inputs: {
            capturedAt: new Date().toISOString(),
            browser: `Chromium ${browser.version()}, headless, Playwright 1.64.1`,
            urls: Object.fromEntries(sides.map((side) => [side, new URL(paths[component][side], origins[side]).href])),
            remixcnBuild: values.ref ?? 'the deployed site',
          },
          steps: records,
        },
        null,
        1,
      )}\n`,
    )
  }
  await browser.close()
}

await run()
