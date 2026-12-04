// Compares the home page's examples gallery on shadcn/ui and RemixCN in
// headless Chromium (#434). For each site, in light and dark at 1280×800,
// 1440×900, where every column both sites share shows, and 390×844, it
// records the gallery's cards with their column, order, box and visibility,
// the gallery's panel, columns and fades, each card's computed styles,
// rendered structure, accessibility tree and controls, the Tab order through the gallery with
// each stop's focus ring and whether the fade covers it, and what a pointer
// gets at a control under the fade. It writes side-by-side WebP pairs of the
// gallery's first screen, the whole gallery, the screen above the footer and,
// at 1440, each card. At 1920 and 2300, where shadcn's fifth column and rails
// start, it records the cards and the first screen only. Then, at 1440 in
// light, it presses every control of each card both sites show, by pointer
// and by keyboard, each in a fresh state, and records what changed: the
// card's text, its controls' states, a dialog, menu or listbox that opened,
// where focus went, the URL, the requests the page sent, and the animations
// and transitions that ran; Escape closes what opened, and focus is recorded
// again. A text field gets made-up text instead. A control a press shows,
// such as Undo, is pressed next, and Payout Threshold's currency is chosen
// before Save Threshold. On the public sites, it names the build each served
// and the Pages run behind RemixCN's, with main's head at the start and end.
// It reaches external sites, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/434/homepage.ts --out <dir> [--remixcn <origin> --ref <build>] [--repo owner/name] [--skip-interactions] [--skip-screens] [--cards id,id]
// It writes homepage.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Page } from 'playwright'

import { installHelpers, writePair } from '../../capture.ts'

type Side = 'shadcn' | 'remixcn'
type Theme = 'light' | 'dark'

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com/' },
    remixcn: { type: 'string', default: 'https://remixcn.com/' },
    ref: { type: 'string', default: 'the deployed site' },
    repo: { type: 'string', default: 'janhesters/remixcn' },
    out: { type: 'string' },
    'skip-interactions': { type: 'boolean', default: false },
    'skip-screens': { type: 'boolean', default: false },
    cards: { type: 'string' },
  },
})
if (!values.out) throw new Error('Name the folder with --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides: Side[] = ['shadcn', 'remixcn']
const urls: Record<Side, string> = { shadcn: values.shadcn!, remixcn: values.remixcn! }
/** Whether RemixCN is the public site, whose build the Pages workflow's runs name. */
const publicRemixcn = new URL(urls.remixcn).origin === 'https://remixcn.com'
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'wide', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
  { name: 'xwide', width: 1920, height: 1080 },
  { name: 'rails', width: 2300, height: 1080 },
] as const
/** The widths that only show where the fifth column and the rails start: their inventory and first screen. */
const extraWidths = new Set(['xwide', 'rails'])
const themes: Theme[] = ['light', 'dark']

/** Where each site keeps its gallery's parts. */
const selectors: Record<Side, { gallery: string; mobile?: string; grid: string; top: string; bottom: string }> = {
  shadcn: {
    gallery: '[data-slot="demo"]',
    mobile: 'main section[class*="md:hidden"]',
    grid: '[data-slot="demo"] > div.grid',
    top: '[data-slot="demo"] > div.top-0',
    bottom: '[data-slot="demo"] > div.bottom-0',
  },
  remixcn: {
    gallery: '[data-docs-showcase]',
    grid: '[data-docs-showcase-canvas]',
    top: '[data-docs-showcase-fade="top"]',
    bottom: '[data-docs-showcase-fade="bottom"]',
  },
}

/** Each reference card's id, by its title or first line. */
const cardIds: [RegExp, string][] = [
  [/^Button\b/, 'ui-elements'],
  [/^Planning$/, 'sidebar-planning'],
  [/^Support$/, 'sidebar-support'],
  [/^Overview$/, 'sidebar-overview'],
  [/^Account$/, 'sidebar-account'],
  [/^Savings Targets/, 'savings-targets'],
  [/^Contribution History/, 'contribution-history'],
  [/^\$[\d,.]+$/, 'claimable-balance'],
  [/^Q2 Dividend Income/, 'dividend-income'],
  [/^Set a new milestone/, 'new-milestone'],
  [/^Payout Threshold/, 'payout-threshold'],
  [/^Account Access/, 'account-access'],
  [/^Scan to /, 'qr-connect'],
  [/^New Chat/, 'chat'],
  [/^Home$/, 'payments'],
  [/^Distribute Track/, 'distribute-track'],
  [/^Analytics/, 'analytics'],
  [/^Notifications/, 'notifications'],
  [/^Power Usage/, 'power-usage'],
]

const cardProperties = [
  'width',
  'height',
  'border-radius',
  'padding',
  'gap',
  'background-color',
  'border-top',
  'box-shadow',
  'color',
  'font-family',
]
const titleProperties = ['font-size', 'font-weight', 'line-height', 'color', 'letter-spacing']
const panelProperties = ['padding', 'gap', 'background-color', 'height', 'overflow']
const fadeProperties = ['height', 'background-image', 'pointer-events', 'z-index', 'display']
const ringProperties = ['outline', 'outline-offset', 'box-shadow']

/** Runs in the page: the gallery's cards, each with its id, column, order, box, styles and tree. */
function readCards({
  grid,
  ids,
  card,
  title,
}: {
  grid: string
  ids: [string, string][]
  card: string[]
  title: string[]
}) {
  let helpers = window.__parity
  let root = document.querySelector(grid)
  if (!root) return []
  let columns = [...root.children].filter((column) => column.checkVisibility())
  let all = [...root.querySelectorAll('[data-slot="card"]')].filter(
    (element) => !element.parentElement?.closest('[data-slot="card"]') && !element.closest('[aria-hidden="true"]'),
  )
  return all.map((element) => {
    let heading = element.querySelector('[data-slot="card-title"]')
    let firstLine = ((element as HTMLElement).innerText ?? '').trim().split('\n')[0]?.trim() ?? ''
    let name = heading?.textContent?.trim() || firstLine
    let id = ids.find(([pattern]) => new RegExp(pattern).test(name) || new RegExp(pattern).test(firstLine))?.[1]
    let shown = element.checkVisibility()
    let box = element.getBoundingClientRect()
    let column = columns.findIndex((candidate) => candidate.contains(element))
    let cards =
      column >= 0
        ? [...columns[column].querySelectorAll('[data-slot="card"]')].filter(
            (c) => c.checkVisibility() && !c.parentElement?.closest('[data-slot="card"]'),
          )
        : []
    let controls = [
      ...element.querySelectorAll(
        'button, a[href], input, select, textarea, [role="button"], [role="combobox"], [role="checkbox"], [role="radio"], [role="switch"], [role="slider"], [role="tab"], [tabindex]:not([tabindex="-1"])',
      ),
    ].filter((control) => control.checkVisibility())
    return {
      id: id ?? `unmatched: ${name.slice(0, 40)}`,
      name: name.slice(0, 60),
      shown,
      column: shown && column >= 0 ? column + 1 : null,
      order: shown ? cards.indexOf(element) + 1 : null,
      box: shown ? [box.x, box.y + scrollY, box.width, box.height].map(Math.round) : null,
      styles: shown ? helpers.styles(element, card) : null,
      title: shown && heading ? helpers.styles(heading, title) : null,
      controls: controls.map((control) => helpers.label(control)),
    }
  })
}

/**
 * Runs in the page: a card's rendered structure, one line per element, indented
 * by depth: its tag, part slot, role, ARIA and state attributes, as the parity
 * capture's outline keeps them, without its depth limit, in name order, so
 * only what differs shows. Ids that ARIA and labels point at read <id>, an
 * icon reads by its Lucide name, a native checkbox or radio adds its checked
 * state, and an element that doesn't show says so.
 */
function cardOutline(selector: string) {
  let root = document.querySelector(selector)
  if (!root) return []
  let kept =
    /^(role|aria-.+|data-slot|data-orientation|data-open|data-closed|data-panel-open|data-popup-open|data-disabled|data-state|data-checked|data-unchecked|data-pressed|data-selected|data-highlighted|data-invalid|data-hidden|data-variant|data-size|hidden|disabled|readonly|required|dir|type|tabindex|href|inert|for|name|open)$/
  let lines: string[] = []
  let walk = (element: Element, depth: number) => {
    let attributes = [...element.attributes]
      .filter((attribute) => kept.test(attribute.name))
      .map((attribute) => {
        let value = /^(aria-(controls|labelledby|describedby|activedescendant|owns)|for)$/.test(attribute.name)
          ? '<id>'
          : attribute.value
        return value === '' ? attribute.name : `${attribute.name}=${value}`
      })
    let tag = element.tagName.toLowerCase()
    if (element instanceof HTMLInputElement && /^(checkbox|radio)$/.test(element.type))
      attributes.push(`checked=${element.checked}`)
    if (tag === 'svg') {
      let icon = [...element.classList].find((name) => name.startsWith('lucide-')) ?? 'drawn'
      attributes.push(`icon=${icon}`)
    }
    attributes.sort()
    if (!element.checkVisibility() && tag !== 'input') attributes.push('(not shown)')
    lines.push(`${'  '.repeat(depth)}${tag}${attributes.length ? ` ${attributes.join(' ')}` : ''}`)
    if (tag === 'svg') return
    for (let child of element.children) walk(child, depth + 1)
  }
  walk(root, 0)
  return lines
}

async function readGallery(page: Page, side: Side) {
  let s = selectors[side]
  return page.evaluate(
    ({ s, panel, fade }) => {
      let helpers = window.__parity
      let gallery = document.querySelector(s.gallery)
      let mobile = s.mobile ? document.querySelector(s.mobile) : null
      let footer = document.querySelector('footer')
      let bottom = document.querySelector(s.bottom)
      let top = document.querySelector(s.top)
      let grid = document.querySelector(s.grid)
      let box = (element: Element | null) => {
        if (!element || !element.checkVisibility()) return null
        let rect = element.getBoundingClientRect()
        return [rect.x, rect.y + scrollY, rect.width, rect.height].map(Math.round)
      }
      let image = mobile?.querySelector('img:not([class*="dark:block"])') ?? null
      let columns = grid ? [...grid.children].map((column) => (column.checkVisibility() ? box(column) : null)) : []
      let footerTop = footer ? Math.round(footer.getBoundingClientRect().y + scrollY) : null
      let bottomBox = box(bottom)
      return {
        gallery: box(gallery),
        panel: gallery?.checkVisibility() ? helpers.styles(gallery, panel) : null,
        mobileImage: mobile?.checkVisibility()
          ? { box: box(mobile), alt: image?.getAttribute('alt') ?? null, width: image?.getAttribute('width') }
          : null,
        columns,
        gridTemplate: grid?.checkVisibility() ? getComputedStyle(grid).gridTemplateColumns : null,
        top: { box: box(top), styles: top ? helpers.styles(top, fade) : null },
        bottom: { box: bottomBox, styles: bottom ? helpers.styles(bottom, fade) : null },
        footerTop,
        fadeEndsOnFooter: bottomBox && footerTop !== null ? bottomBox[1] + bottomBox[3] - footerTop : null,
        rails: gallery
          ? [...gallery.querySelectorAll('[aria-hidden="true"] [data-slot="card"]')].filter((card) =>
              card.checkVisibility(),
            ).length
          : 0,
        documentHeight: document.documentElement.scrollHeight,
        horizontalOverflow: document.documentElement.scrollWidth - innerWidth,
      }
    },
    { s, panel: panelProperties, fade: fadeProperties },
  )
}

/** Tabs from the top of the gallery until focus leaves it, and records each stop and whether a pointer at its middle reaches it. */
async function focusWalk(page: Page, side: Side) {
  let s = selectors[side]
  await page.evaluate((gallery) => {
    let start = document.createElement('button')
    start.setAttribute('data-parity-start', '')
    start.textContent = 'start'
    start.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0'
    let root = document.querySelector(gallery)
    root?.parentElement?.insertBefore(start, root)
    start.focus()
  }, s.gallery)
  let stops: { card: string; label: string; ring: string; underFade: boolean; reachable: boolean; inView: boolean }[] =
    []
  for (let step = 0; step < 250; step++) {
    await page.keyboard.press('Tab')
    // shadcn's rings grow in with a box-shadow transition, so the ring is read once the focused element's transitions end.
    await page.evaluate(async () => {
      let active = document.activeElement
      let group = active?.closest('[data-slot="input-group"]')
      let running = [...(active?.getAnimations() ?? []), ...(group?.getAnimations() ?? [])].map(
        (animation) => animation.finished,
      )
      await Promise.race([Promise.allSettled(running), new Promise((done) => setTimeout(done, 1000))])
    })
    let stop = await page.evaluate(
      ({ s, ring, ids }) => {
        let helpers = window.__parity
        let active = document.activeElement
        let gallery = document.querySelector(s.gallery)
        if (!active || !gallery?.contains(active)) return null
        let card = active.closest('[data-slot="card"]')
        while (card?.parentElement?.closest('[data-slot="card"]'))
          card = card.parentElement.closest('[data-slot="card"]')
        let heading = card?.querySelector('[data-slot="card-title"]')?.textContent?.trim()
        let line = ((card as HTMLElement | null)?.innerText ?? '').trim().split('\n')[0] ?? ''
        let name = heading || line
        let id =
          ids.find(([pattern]) => new RegExp(pattern).test(name) || new RegExp(pattern).test(line))?.[1] ?? 'none'
        let rect = active.getBoundingClientRect()
        let x = rect.x + rect.width / 2
        let y = rect.y + rect.height / 2
        let inView = y >= 0 && y <= innerHeight && x >= 0 && x <= innerWidth
        let hit = inView ? document.elementFromPoint(x, y) : null
        let bottom = document.querySelector(s.bottom)?.getBoundingClientRect()
        let underFade = !!bottom && bottom.height > 0 && y >= bottom.y && y <= bottom.bottom
        // A ring an input group draws around its focused control counts as the control's.
        let drawnOn = (element: Element) => {
          let styles = helpers.styles(element, ring)
          let layers = (styles['box-shadow'] ?? 'none')
            .split(/,(?![^(]*\))/)
            .map((layer) => layer.trim())
            .filter(
              (layer) => layer !== 'none' && !/rgba\([^)]*, 0\)/.test(layer) && !layer.endsWith(' 0px 0px 0px 0px'),
            )
          let outline = styles.outline !== 'none' && !styles.outline.endsWith(' 0px') ? `outline ${styles.outline}` : ''
          return [outline, ...layers.map((layer) => `shadow ${layer}`)].filter(Boolean).join('; ')
        }
        let group = active.closest('[data-slot="input-group"]')
        let drawn = drawnOn(active) || (group ? drawnOn(group) && `on its group: ${drawnOn(group)}` : '')
        return {
          card: id,
          label: helpers.label(active),
          ring: drawn || 'none',
          underFade,
          inView,
          reachable: !!hit && (hit === active || active.contains(hit)),
        }
      },
      { s, ring: ringProperties, ids: cardIds.map(([pattern, id]) => [pattern.source, id] as [string, string]) },
    )
    if (!stop) break
    stops.push(stop)
  }
  return stops
}

/** Scrolls the gallery's last screen into view and asks what a pointer reaches at each control under the fade. */
async function underFade(page: Page, side: Side) {
  let s = selectors[side]
  return page.evaluate(
    ({ s }) => {
      let helpers = window.__parity
      let bottom = document.querySelector(s.bottom)
      let gallery = document.querySelector(s.gallery)
      if (!bottom?.checkVisibility() || !gallery) return null
      let rect = bottom.getBoundingClientRect()
      scrollTo(0, rect.bottom + scrollY - innerHeight)
      rect = bottom.getBoundingClientRect()
      let controls = [
        ...gallery.querySelectorAll('button, a[href], input, select, textarea, [role="combobox"]'),
      ].filter((control) => {
        if (!control.checkVisibility()) return false
        let box = control.getBoundingClientRect()
        let y = box.y + box.height / 2
        return y >= rect.y && y <= rect.bottom && box.x >= 0 && box.right <= innerWidth
      })
      return {
        scrollY: Math.round(scrollY),
        controls: controls.slice(0, 12).map((control) => {
          let box = control.getBoundingClientRect()
          let hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)
          return {
            control: helpers.label(control),
            depth: Math.round(box.y + box.height / 2 - rect.y),
            reaches:
              hit === control || control.contains(hit) ? 'control' : hit === bottom ? 'fade' : helpers.label(hit),
          }
        }),
      }
    },
    { s },
  )
}

/** Each page load's build: shadcn's deployment id, and RemixCN's Last-Modified, which GitHub Pages sets to its deployment's time. */
const served: Record<Side, string[]> = { shadcn: [], remixcn: [] }

interface PagesRun {
  id: number
  url: string
  sha: string
  event: string
  status: string
  conclusion: string | null
  started: string
  updated: string
}

async function githubGet(path: string) {
  let response = await fetch(`https://api.github.com/repos/${values.repo}/${path}`, {
    headers: { accept: 'application/vnd.github+json', 'user-agent': 'remixcn-parity-capture' },
  })
  if (!response.ok) throw new Error(`GitHub answered ${response.status} for ${path}`)
  return response.json()
}

/**
 * The commits main holds past the served build, and the files they change
 * that the site is built from: apps/docs, the registry and the CLI's source,
 * which the guides read. None means the lag can't change what the site shows.
 */
async function sinceServed(served: string, main: string) {
  let compare = await githubGet(`compare/${served}...${main}`)
  let files = (compare.files as { filename: string }[]).map(({ filename }) => filename)
  return {
    commits: compare.ahead_by as number,
    files: files.length,
    siteFiles: files.filter((file) => /^(apps\/docs|registry|packages\/cli\/src)\//.test(file)),
  }
}

/** Reads main's head and the Pages workflow's latest runs on main from GitHub's public API. */
async function githubState() {
  let [main, runs] = await Promise.all([
    githubGet('commits/main'),
    githubGet('actions/workflows/pages.yml/runs?branch=main&per_page=10'),
  ])
  return {
    at: new Date().toISOString(),
    main: main.sha as string,
    pages: (
      runs.workflow_runs as {
        id: number
        html_url: string
        head_sha: string
        event: string
        status: string
        conclusion: string | null
        run_started_at: string
        updated_at: string
      }[]
    ).map((run): PagesRun => ({
      id: run.id,
      url: run.html_url,
      sha: run.head_sha,
      event: run.event,
      status: run.status,
      conclusion: run.conclusion,
      started: run.run_started_at,
      updated: run.updated_at,
    })),
  }
}

/**
 * Names the Pages run that deployed the build RemixCN served: the latest
 * successful run on main that started before the served Last-Modified time,
 * and whether main had moved past it when the capture started and ended.
 */
function remixcnBuild(
  start: Awaited<ReturnType<typeof githubState>>,
  end: Awaited<ReturnType<typeof githubState>>,
  lastModified: string[],
) {
  let times = lastModified.map((value) => Date.parse(value)).filter((time) => !Number.isNaN(time))
  let runs = [...new Map([...end.pages, ...start.pages].map((run) => [run.id, run])).values()].sort(
    (a, b) => Date.parse(b.started) - Date.parse(a.started),
  )
  let deployedBy = (time: number) =>
    runs.find((run) => run.conclusion === 'success' && Date.parse(run.started) <= time) ?? null
  let deployed = [...new Set(times.map((time) => deployedBy(time)))]
  let run = deployed.length === 1 ? deployed[0] : null
  let unfinished = (state: typeof start) =>
    state.pages.filter((entry) => entry.status !== 'completed').map(({ id, sha, status }) => ({ id, sha, status }))
  return {
    lastModified,
    pagesRun: run,
    runsServed: deployed.map((entry) => entry?.id ?? null),
    mainAtStart: { at: start.at, sha: start.main },
    mainAtEnd: { at: end.at, sha: end.main },
    pagesUnfinished: { atStart: unfinished(start), atEnd: unfinished(end) },
    deployedCommit:
      run?.event === 'workflow_dispatch'
        ? "the commit the run's input names, which its summary records: a run started by hand runs on main's head, its sha above"
        : "the run's sha: a push's run deploys the commit it ran on",
    lag: !run
      ? 'unknown: the served Last-Modified times map to no single successful Pages run'
      : run.sha === start.main && run.sha === end.main
        ? "none: the served build is main at the capture's start and end"
        : `main moved past the served build ${run.sha.slice(0, 7)}: ${start.main.slice(0, 7)} at the start, ${end.main.slice(0, 7)} at the end`,
  }
}

async function open(
  browser: Browser,
  side: Side,
  width: number,
  height: number,
  theme: Theme,
  motion: 'reduce' | 'no-preference',
) {
  let context = await browser.newContext({
    viewport: { width, height },
    colorScheme: theme,
    reducedMotion: motion,
    deviceScaleFactor: 1,
  })
  await context.addInitScript(installHelpers)
  await context.addInitScript(() => {
    let record = (event: Event) => {
      let list = ((window as unknown as { __motion: string[] }).__motion ??= [])
      let target = event.target as Element
      list.push(`${event.type} ${target.getAttribute?.('data-slot') ?? target.tagName?.toLowerCase()}`)
    }
    for (let type of ['animationstart', 'transitionrun']) document.addEventListener(type, record, true)
  })
  let page = await context.newPage()
  let requests: string[] = []
  page.on('request', (request) => {
    // Next.js prefetches its routes' payloads (_rsc) on its own, so they don't count as a request a press sent.
    if (request.url().includes('_rsc=')) return
    if (request.method() !== 'GET' || request.resourceType() === 'fetch' || request.resourceType() === 'xhr')
      requests.push(`${request.method()} ${request.resourceType()} ${request.url().slice(0, 120)}`)
  })
  let response = await page.goto(urls[side], { waitUntil: 'networkidle' })
  let html = side === 'shadcn' ? ((await response?.text()) ?? '') : ''
  let build = html.match(/data-dpl-id="([^"]+)"/)?.[1] ?? response?.headers()['last-modified'] ?? 'unknown'
  if (!served[side].includes(build)) served[side].push(build)
  await page.evaluate(() => document.fonts.ready)
  if (side === 'remixcn')
    await page
      .waitForFunction(
        () => !document.querySelector('[data-docs-showcase] [inert], [data-docs-showcase][inert]'),
        null,
        {
          timeout: 10_000,
        },
      )
      .catch(() => {})
  await page.waitForTimeout(800)
  return { context, page, response, requests }
}

/**
 * Runs in the page: the controls of a card, keyed by role and accessible name,
 * in DOM order, each marked with data-parity-control. A native input and a
 * Base UI span with the same role key alike, and Base UI's hidden inputs are
 * left out.
 */
function controlKeys(cardSelector: string) {
  let card = document.querySelector(cardSelector)
  if (!card) return []
  // Marking again, as after a press shows a control, starts from no marks, so a hidden control keeps none.
  for (let marked of card.querySelectorAll('[data-parity-control]')) marked.removeAttribute('data-parity-control')
  let visibleText = (element: Element): string =>
    [...element.childNodes]
      .map((node) => {
        if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? ''
        if (!(node instanceof Element) || node.getAttribute('aria-hidden') === 'true' || !node.checkVisibility())
          return ''
        return visibleText(node)
      })
      .join('')
  let implicit = (control: Element) => {
    let type = (control as HTMLInputElement).type
    if (control.tagName === 'A') return 'link'
    if (control.tagName === 'SELECT') return 'combobox'
    if (control.tagName === 'TEXTAREA') return 'textbox'
    if (control.tagName === 'INPUT')
      return type === 'checkbox' || type === 'radio' ? type : type === 'range' ? 'slider' : 'textbox'
    return 'button'
  }
  let controls = [
    ...card.querySelectorAll(
      'button, a[href], input:not([type="hidden"]), select, textarea, [role="combobox"], [role="checkbox"], [role="radio"], [role="switch"], [role="slider"], [role="tab"]',
    ),
  ].filter(
    (control) =>
      control.checkVisibility() &&
      !control.closest('[aria-hidden="true"]') &&
      !control.parentElement?.closest('[role="radio"], [role="checkbox"], [role="switch"]'),
  )
  return controls.map((control, index) => {
    control.setAttribute('data-parity-control', String(index))
    let role = control.getAttribute('role') ?? implicit(control)
    let labelledBy = control
      .getAttribute('aria-labelledby')
      ?.split(' ')
      .map((id) => document.getElementById(id)?.textContent ?? '')
      .join(' ')
    let label = control.id ? document.querySelector(`label[for="${control.id}"]`) : null
    let formControl = /^(INPUT|SELECT|TEXTAREA)$/.test(control.tagName)
    let name =
      control.getAttribute('aria-label') ||
      labelledBy ||
      (formControl ? (label?.textContent ?? control.closest('label')?.textContent ?? '') : '') ||
      (formControl ? (control.getAttribute('placeholder') ?? control.getAttribute('name') ?? '') : visibleText(control))
    return { index, key: `"${name.trim().replace(/\s+/g, ' ').slice(0, 40)}"`, role }
  })
}

/**
 * Marks the card of each id with data-parity-card, so a locator finds it
 * again, and its cell with data-parity-cell: the outermost box around the card
 * that holds no other card, so it also holds what a press shows beside the
 * card, such as RemixCN's line with Undo once a card is dismissed.
 */
async function markCards(page: Page, side: Side) {
  await page.evaluate(
    ({ grid, ids }) => {
      let root = document.querySelector(grid)
      if (!root) return
      for (let element of root.querySelectorAll('[data-slot="card"]')) {
        if (element.parentElement?.closest('[data-slot="card"]') || element.closest('[aria-hidden="true"]')) continue
        let heading = element.querySelector('[data-slot="card-title"]')?.textContent?.trim()
        let line = ((element as HTMLElement).innerText ?? '').trim().split('\n')[0]?.trim() ?? ''
        let id = ids.find(
          ([pattern]) => new RegExp(pattern).test(heading || line) || new RegExp(pattern).test(line),
        )?.[1]
        if (id) element.setAttribute('data-parity-card', id)
      }
      for (let card of root.querySelectorAll('[data-parity-card]')) {
        let cell = card
        let parent = cell.parentElement
        while (
          parent &&
          parent !== root &&
          parent.parentElement !== root &&
          parent.querySelectorAll('[data-parity-card]').length === 1
        ) {
          cell = parent
          parent = cell.parentElement
        }
        cell.setAttribute('data-parity-cell', card.getAttribute('data-parity-card')!)
      }
    },
    { grid: selectors[side].grid, ids: cardIds.map(([pattern, id]) => [pattern.source, id] as [string, string]) },
  )
}

const cell = (card: string) => `[data-parity-cell="${card}"]`

interface Step {
  key: string
  role: string
  mode: 'pointer' | 'keyboard'
  /** The control whose press showed this one, such as Dismiss for Undo, or the choice a scripted sequence made first. */
  after?: string
  result: {
    reached?: string
    textChange: string[]
    stateChange?: string[]
    popup: string | null
    focus: string
    url: string | null
    requests: string[]
    motion: number
    escape?: { popupGone: boolean; focus: string }
    value?: string
    /** How a scripted choice was made, when it isn't a plain press. */
    method?: string
    /** Why the press's screenshot wasn't kept, when it changed something. */
    shot?: string
    /** Why the press itself has no result. */
    error?: string
  }
}

/** Takes the cell's picture once it settles, or, when the cell has no box to take, the card's or the window's, and says which. */
async function shoot(page: Page, card: string) {
  for (let [selector, what] of [
    [cell(card), null],
    [`[data-parity-card="${card}"]`, "the cell has no box, so the card's"],
  ] as const) {
    let shot = await page
      .locator(selector)
      .screenshot({ timeout: 5000 })
      .catch(() => null)
    if (shot) return { shot, note: what }
  }
  return { shot: await page.screenshot(), note: 'neither the cell nor the card shows, so the window' }
}

/**
 * Runs an action on a card's cell and records what changed: the cell's text,
 * its controls' states, a popup that opened, focus, the URL, the requests the
 * page sent and the motion that ran. Escape closes a popup that stays open.
 */
async function observe(
  page: Page,
  requests: string[],
  card: string,
  act: () => Promise<Partial<Step['result']>>,
  keepShot: boolean,
) {
  let selector = cell(card)
  let state = () =>
    page.evaluate((selector) => {
      let element = document.querySelector(selector) as HTMLElement | null
      let shown = [
        ...document.querySelectorAll('[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]'),
      ].filter((popup) => popup.checkVisibility())
      let popups = shown.map(
        (popup) =>
          `${popup.getAttribute('role')} "${(popup.getAttribute('aria-label') ?? (popup as HTMLElement).innerText ?? '').trim().replace(/\s+/g, ' ').slice(0, 50)}"`,
      )
      // A popup the card holds, such as a native dialog, counts as the popup, not as the card's text.
      let popupLines = new Set(
        shown.flatMap((popup) => (popup as HTMLElement).innerText.split('\n').map((line) => line.trim())),
      )
      let states = [...(element?.querySelectorAll('[data-parity-control]') ?? [])].map((control) => {
        let input = control as HTMLInputElement
        let state = [
          control.getAttribute('aria-checked') ??
            (/^(checkbox|radio)$/.test(input.type) ? String(input.checked) : null),
          control.getAttribute('aria-pressed'),
          control.getAttribute('aria-expanded'),
          control.getAttribute('aria-current'),
        ]
        return `${control.getAttribute('data-parity-control')}:${state.join(',')}`
      })
      return {
        text: (element?.innerText ?? '')
          .split('\n')
          .map((line) => line.trim())
          .filter((line) => line && !popupLines.has(line)),
        popups,
        states,
        url: location.href,
        focus: window.__parity.label(document.activeElement),
      }
    }, selector)
  let before = await state()
  await page.evaluate(() => ((window as unknown as { __motion: string[] }).__motion = []))
  let sent = requests.length
  let result: Step['result'] = { textChange: [], popup: null, focus: '', url: null, requests: [], motion: 0 }
  Object.assign(result, await act())
  await page.waitForTimeout(600)
  let after = await state()
  result.textChange = [
    ...after.text.filter((line) => !before.text.includes(line)).map((line) => `+ ${line.slice(0, 60)}`),
    ...before.text.filter((line) => !after.text.includes(line)).map((line) => `- ${line.slice(0, 60)}`),
  ].slice(0, 8)
  result.popup = after.popups.find((popup) => !before.popups.includes(popup)) ?? null
  let labels = await page.evaluate(
    (selector) =>
      Object.fromEntries(
        [...document.querySelectorAll(`${selector} [data-parity-control]`)].map((control) => [
          control.getAttribute('data-parity-control'),
          window.__parity.label(control),
        ]),
      ),
    selector,
  )
  result.stateChange = after.states
    .filter((state) => !before.states.includes(state))
    .map((state) => {
      let [control, values] = state.split(':')
      let previous = before.states.find((entry) => entry.startsWith(`${control}:`))?.split(':')[1] ?? ''
      return `${labels[control] ?? control} ${previous} → ${values}`
    })
  result.focus = after.focus
  result.url = after.url !== before.url ? after.url : null
  result.requests = requests.slice(sent)
  result.motion = await page.evaluate(() => (window as unknown as { __motion: string[] }).__motion.length)
  let shot: Buffer | undefined
  if (keepShot && result.popup) shot = await page.screenshot()
  else if (keepShot && result.textChange.length) {
    // A card that streams, such as the chat, settles before its screenshot.
    await page.waitForTimeout(1500)
    let taken = await shoot(page, card)
    shot = taken.shot
    if (taken.note) result.shot = taken.note
  }
  if (result.popup) {
    await page.keyboard.press('Escape')
    await page.waitForTimeout(500)
    let closed = await state()
    result.escape = { popupGone: !closed.popups.includes(result.popup), focus: closed.focus }
  }
  return { result, shot }
}

/** Presses one control of a card's cell by pointer or keyboard, or types into it, and records what changed. */
async function press(page: Page, requests: string[], card: string, index: number, mode: 'pointer' | 'keyboard') {
  let selector = cell(card)
  let control = page.locator(`${selector} [data-parity-control="${index}"]`)
  return observe(
    page,
    requests,
    card,
    async () => {
      let kind = await control.evaluate((element) => ({
        tag: element.tagName,
        type: (element as HTMLInputElement).type ?? '',
        role: element.getAttribute('role') ?? '',
      }))
      let textual =
        (kind.tag === 'INPUT' && !/^(checkbox|radio|range|button|submit|reset)$/.test(kind.type)) ||
        kind.tag === 'TEXTAREA'
      let partial: Partial<Step['result']> = {}
      await control.scrollIntoViewIfNeeded()
      if (mode === 'pointer') {
        let box = await control.boundingBox()
        if (!box) return { reached: 'no box' }
        let x = box.x + box.width / 2
        let y = box.y + box.height / 2
        partial.reached = await page.evaluate(
          ({ x, y, selector }) => {
            let hit = document.elementFromPoint(x, y)
            let card = document.querySelector(selector)
            return hit && card?.contains(hit) ? 'card' : window.__parity.label(hit)
          },
          { x, y, selector },
        )
        await page.mouse.move(x, y)
        await page.mouse.click(x, y)
      } else {
        await control.focus()
        if (!textual)
          await page.keyboard.press(
            /^(checkbox|switch|radio)$/.test(kind.role) || /^(checkbox|radio)$/.test(kind.type) ? ' ' : 'Enter',
          )
      }
      if (textual) {
        await page.keyboard.type('Sample 42')
        partial.value = await control.inputValue().catch(() => '')
      }
      return partial
    },
    mode === 'pointer',
  )
}

/**
 * Chooses an option of a card's currency control, by pointer or keyboard.
 * Base UI's Select opens a listbox in the page, whose option takes the click
 * or Enter. A native select draws its list outside the page, where neither a
 * pointer nor Playwright reaches, so its pointer choice is scripted with
 * selectOption, and its keyboard choice uses the arrow keys on the closed
 * select, as Chromium lets them.
 */
async function choose(page: Page, requests: string[], card: string, option: RegExp, mode: 'pointer' | 'keyboard') {
  let control = page.locator(`${cell(card)} select, ${cell(card)} [role="combobox"]`).first()
  return observe(
    page,
    requests,
    card,
    async () => {
      await control.scrollIntoViewIfNeeded()
      let native = await control.evaluate((element) => element.tagName === 'SELECT')
      let shown = () =>
        control.evaluate((element) =>
          element instanceof HTMLSelectElement
            ? (element.selectedOptions[0]?.text ?? '')
            : ((element as HTMLElement).innerText ?? '').trim(),
        )
      if (native && mode === 'pointer') {
        let label = await control.evaluate(
          (element, source) =>
            [...(element as HTMLSelectElement).options].find((entry) => new RegExp(source).test(entry.text))?.text ??
            '',
          option.source,
        )
        await control.selectOption({ label })
        return {
          value: await shown(),
          method: "selectOption, since the browser draws a native select's list outside the page",
        }
      }
      if (native) {
        await control.focus()
        for (let step = 0; step < 6 && !option.test(await shown()); step++) await page.keyboard.press('ArrowDown')
        return { value: await shown(), method: 'ArrowDown on the closed select' }
      }
      if (mode === 'pointer') {
        await control.click()
        await page.waitForTimeout(400)
        await page.getByRole('option', { name: option }).first().click()
        await page.waitForTimeout(400)
        return { value: await shown(), method: 'a click on the trigger, then on the option' }
      }
      await control.focus()
      await page.keyboard.press('Enter')
      await page.waitForTimeout(400)
      for (
        let step = 0;
        step < 8 &&
        !option.test(
          await page.evaluate(() => (document.activeElement as HTMLElement | null)?.innerText?.trim() ?? ''),
        );
        step++
      )
        await page.keyboard.press('ArrowDown')
      await page.keyboard.press('Enter')
      await page.waitForTimeout(400)
      return { value: await shown(), method: 'Enter on the trigger, ArrowDown to the option, then Enter' }
    },
    false,
  )
}

/** The choices the capture scripts before pressing a control, as a reader would: a currency, then Save Threshold. */
const sequences: { card: string; choice: string; option: RegExp; next: string }[] = [
  { card: 'payout-threshold', choice: 'choose EUR', option: /^EUR/, next: '"Save Threshold"' },
]

function failed(error: Error): Step['result'] {
  return {
    textChange: [],
    popup: null,
    focus: 'not captured',
    url: null,
    requests: [],
    motion: 0,
    error: error.message.split('\n')[0].slice(0, 120),
  }
}

async function interactions(browser: Browser, shared: string[]) {
  let steps: Record<string, { shadcn: Step[]; remixcn: Step[]; unmatched: Record<Side, string[]> }> = {}
  let shots: Record<string, Partial<Record<Side, Buffer>>> = {}
  let visitAt = async (side: Side, card: string) => {
    let visit = await open(browser, side, 1440, 900, 'light', 'no-preference')
    visit.page.setDefaultTimeout(10_000)
    await markCards(visit.page, side)
    let keys = await visit.page.evaluate(controlKeys, cell(card))
    return { ...visit, keys }
  }
  for (let card of shared) {
    let keys: Record<Side, { index: number; key: string; role: string }[]> = { shadcn: [], remixcn: [] }
    for (let side of sides) {
      let visit = await visitAt(side, card)
      keys[side] = visit.keys
      await visit.context.close()
    }
    let shadcnKeys = new Set(keys.shadcn.map(({ key }) => key))
    let remixcnKeys = new Set(keys.remixcn.map(({ key }) => key))
    let entry = (steps[card] = {
      shadcn: [] as Step[],
      remixcn: [] as Step[],
      unmatched: {
        shadcn: keys.shadcn.filter(({ key }) => !remixcnKeys.has(key)).map(({ key }) => key),
        remixcn: keys.remixcn.filter(({ key }) => !shadcnKeys.has(key)).map(({ key }) => key),
      },
    })
    let keep = (side: Side, key: string, shot?: Buffer) => {
      let shotKey = `${card}--${key.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`
      if (shot) shots[shotKey] = { ...shots[shotKey], [side]: shot }
    }
    for (let side of sides) {
      let visit: Awaited<ReturnType<typeof visitAt>> | null = null
      for (let { key, role } of keys[side]) {
        for (let mode of ['pointer', 'keyboard'] as const) {
          visit ??= await visitAt(side, card)
          let target = visit.keys.find((entry) => entry.key === key)
          let changed = true
          try {
            if (!target) throw new Error(`no control named ${key} on a fresh page`)
            let { result, shot } = await press(visit.page, visit.requests, card, target.index, mode)
            entry[side].push({ key, role, mode, result })
            if (shadcnKeys.has(key) && remixcnKeys.has(key)) keep(side, key, shot)
            changed = !!(
              result.popup ||
              result.textChange.length ||
              result.stateChange?.length ||
              result.url ||
              result.value
            )
            // A control the press showed, such as Undo, is pressed next, the same way.
            if (changed && !result.url) {
              let before = new Set(visit.keys.map((entry) => entry.key))
              let now = await visit.page.evaluate(controlKeys, cell(card))
              for (let shownKey of now.filter((entry) => !before.has(entry.key)).map((entry) => entry.key)) {
                let fresh = (await visit.page.evaluate(controlKeys, cell(card))).find((entry) => entry.key === shownKey)
                if (!fresh) continue
                let next = await press(visit.page, visit.requests, card, fresh.index, mode).catch((error: Error) => ({
                  result: failed(error),
                  shot: undefined,
                }))
                entry[side].push({ key: fresh.key, role: fresh.role, mode, after: key, result: next.result })
                keep(side, `${fresh.key} after ${key}`, next.shot)
              }
            }
          } catch (error) {
            entry[side].push({ key, role, mode, result: failed(error as Error) })
          }
          // Any change, or an error that may have left one, starts the next press from a fresh page.
          if (changed) {
            await visit.context.close()
            visit = null
          }
        }
      }
      if (visit) await visit.context.close()
      for (let sequence of sequences.filter((entry) => entry.card === card))
        for (let mode of ['pointer', 'keyboard'] as const) {
          let fresh = await visitAt(side, card)
          try {
            let chosen = await choose(fresh.page, fresh.requests, card, sequence.option, mode)
            entry[side].push({ key: sequence.choice, role: 'combobox', mode, result: chosen.result })
            let marked = await fresh.page.evaluate(controlKeys, cell(card))
            let then = marked.find((entry) => entry.key === sequence.next)
            if (!then) throw new Error(`no control named ${sequence.next} after the choice`)
            let { result, shot } = await press(fresh.page, fresh.requests, card, then.index, mode)
            entry[side].push({ key: sequence.next, role: then.role, mode, after: sequence.choice, result })
            keep(side, `${sequence.next} after ${sequence.choice}`, shot)
          } catch (error) {
            entry[side].push({
              key: sequence.next,
              role: 'button',
              mode,
              after: sequence.choice,
              result: failed(error as Error),
            })
          } finally {
            await fresh.context.close()
          }
        }
    }
  }
  return { steps, shots }
}

async function run() {
  let browser = await chromium.launch()
  let capture: Record<string, unknown> = {}
  let inputs = {
    capturedAt: new Date().toISOString(),
    browser: `Chromium ${browser.version()}, headless`,
    urls,
    served,
    remixcnRef: values.ref,
    remixcnBuild: null as unknown,
    viewports: viewports.map(({ name, width, height }) => `${name} ${width}×${height}`),
    themes,
    motion: 'reduced motion for the screens, inventory, styles and focus walk; full motion for the interactions',
    theme: "each site's own default, which follows the browser's color scheme, in a fresh context without storage",
  }
  let github = (label: string) =>
    publicRemixcn
      ? githubState().catch((error: Error) => {
          console.error(`GitHub state at the ${label}: ${error.message}`)
          return null
        })
      : null
  let start = await github('start')
  try {
    let present = new Set<string>()
    // --skip-screens reads only the 1440 light inventory the interactions need.
    let screens = !values['skip-screens']
    for (let viewport of viewports.filter(({ name }) => screens || name === 'wide')) {
      for (let theme of themes.filter((theme) => screens || theme === 'light')) {
        let combo = `${viewport.name}-${theme}`
        let shots: Record<string, Partial<Record<Side, Buffer>>> = {}
        let results: Partial<Record<Side, unknown>> = {}
        for (let side of sides) {
          let { context, page } = await open(browser, side, viewport.width, viewport.height, theme, 'reduce')
          try {
            let gallery = await readGallery(page, side)
            let cards = await page.evaluate(readCards, {
              grid: selectors[side].grid,
              ids: cardIds.map(([pattern, id]) => [pattern.source, id] as [string, string]),
              card: cardProperties,
              title: titleProperties,
            })
            await markCards(page, side)
            let trees: Record<string, string> = {}
            let structure: Record<string, string[]> = {}
            for (let card of cards.filter(({ shown }) => shown)) {
              present.add(card.id)
              if (!extraWidths.has(viewport.name))
                structure[card.id] = await page.evaluate(cardOutline, `[data-parity-card="${card.id}"]`)
              if (viewport.name === 'wide')
                trees[card.id] = await page
                  .locator(`[data-parity-card="${card.id}"]`)
                  .ariaSnapshot()
                  .catch(() => 'unavailable')
            }
            shots.top = { ...shots.top, [side]: await page.screenshot() }
            if (extraWidths.has(viewport.name)) {
              results[side] = { gallery, cards, trees, structure, focus: [], underFade: null }
              continue
            }
            let galleryElement = page.locator(
              selectors[side].mobile && viewport.name === 'mobile' ? selectors[side].mobile! : selectors[side].gallery,
            )
            if (await galleryElement.isVisible())
              shots.gallery = { ...shots.gallery, [side]: await galleryElement.screenshot() }
            if (viewport.name === 'wide')
              for (let card of cards.filter(({ shown }) => shown)) {
                let shot = await page
                  .locator(`[data-parity-card="${card.id}"]`)
                  .screenshot()
                  .catch(() => null)
                if (shot) shots[`card-${card.id}`] = { ...shots[`card-${card.id}`], [side]: shot }
              }
            let walk = gallery.gallery ? await focusWalk(page, side) : []
            let fade = await underFade(page, side)
            await page.evaluate(() => {
              let footer = document.querySelector('footer')
              if (footer) scrollTo(0, footer.getBoundingClientRect().y + scrollY - innerHeight + 40)
            })
            await page.waitForTimeout(300)
            shots.footer = { ...shots.footer, [side]: await page.screenshot() }
            results[side] = { gallery, cards, trees, structure, focus: walk, underFade: fade }
          } finally {
            await context.close()
          }
        }
        capture[combo] = results
        for (let [state, pair] of Object.entries(screens ? shots : {})) {
          let file = `pairs/${state}-${combo}.webp`
          await writePair(
            browser,
            out,
            file,
            `Home gallery · ${state} · ${theme} · ${viewport.width}×${viewport.height}`,
            pair,
            {
              shadcn: ['Not shown at this size'],
              remixcn: ['Not shown at this size'],
            },
          )
        }
      }
    }
    let wide = capture['wide-light'] as Record<Side, { cards: { id: string; shown: boolean }[] }>
    let shared = wide.shadcn.cards
      .filter((card) => card.shown && wide.remixcn.cards.some((other) => other.id === card.id && other.shown))
      .map((card) => card.id)
      .filter((id) => !values.cards || values.cards.split(',').includes(id))
    let interacted = values['skip-interactions'] ? null : await interactions(browser, shared)
    for (let [state, pair] of Object.entries(interacted?.shots ?? {}))
      if (pair.shadcn && pair.remixcn)
        await writePair(
          browser,
          out,
          `pairs/pressed-${state}-wide-light.webp`,
          `Home gallery · ${state} pressed · light · 1440×900`,
          pair,
          {},
        )
    let end = await github('end')
    inputs.remixcnBuild =
      start && end
        ? await (async () => {
            let build = remixcnBuild(start, end, served.remixcn)
            let since =
              build.pagesRun && build.pagesRun.sha !== end.main
                ? await sinceServed(build.pagesRun.sha, end.main).catch((error: Error) => error.message)
                : null
            return { ...build, sinceServed: since }
          })()
        : publicRemixcn
          ? "unknown: GitHub's API didn't answer"
          : `${values.ref}, served from ${urls.remixcn}`
    let result = { inputs, combos: capture, interactions: interacted?.steps ?? null }
    writeFileSync(join(out, 'homepage.json'), `${JSON.stringify(result, null, 2)}\n`)
    writeFileSync(join(out, 'summary.md'), summarize(result))
  } finally {
    await browser.close()
  }
}

interface Card {
  id: string
  name: string
  shown: boolean
  column: number | null
  order: number | null
  box: number[] | null
  styles: Record<string, string> | null
  title: Record<string, string> | null
  controls: string[]
}
interface SideResult {
  gallery: Awaited<ReturnType<typeof readGallery>>
  cards: Card[]
  trees: Record<string, string>
  structure: Record<string, string[]>
  focus: Awaited<ReturnType<typeof focusWalk>>
  underFade: Awaited<ReturnType<typeof underFade>>
}

function summarize(result: {
  inputs: Record<string, unknown>
  combos: Record<string, unknown>
  interactions: Record<string, { shadcn: Step[]; remixcn: Step[]; unmatched: Record<Side, string[]> }> | null
}) {
  let lines = ['# Home gallery capture', '', '```json', JSON.stringify(result.inputs, null, 2), '```', '']
  for (let [combo, value] of Object.entries(result.combos)) {
    let sidesResult = value as Record<Side, SideResult>
    lines.push(`## ${combo}`, '')
    lines.push(
      '| Card | shadcn column, order, size | RemixCN column, order, size | Style differences |',
      '| --- | --- | --- | --- |',
    )
    let ids = [...new Set([...sidesResult.shadcn.cards, ...sidesResult.remixcn.cards].map(({ id }) => id))]
    for (let id of ids) {
      let place = (card?: Card) =>
        !card ? 'none' : card.shown ? `${card.column}, ${card.order}, ${card.box![2]}×${card.box![3]}` : 'hidden'
      let left = sidesResult.shadcn.cards.find((card) => card.id === id)
      let right = sidesResult.remixcn.cards.find((card) => card.id === id)
      let differences =
        left?.styles && right?.styles
          ? [
              ...Object.keys(left.styles)
                .filter((key) => !['width', 'height'].includes(key) && left.styles![key] !== right.styles![key])
                .map((key) => `${key}: ${left.styles![key]} / ${right.styles![key]}`),
              ...Object.keys(left.title ?? {})
                .filter((key) => left.title?.[key] !== right.title?.[key])
                .map((key) => `title ${key}: ${left.title?.[key]} / ${right.title?.[key] ?? 'none'}`),
            ].join('; ')
          : ''
      lines.push(`| ${id} | ${place(left)} | ${place(right)} | ${differences.replaceAll('|', '\\|') || '-'} |`)
    }
    for (let side of sides) {
      let { gallery, focus, underFade } = sidesResult[side]
      lines.push(
        '',
        `**${side}:** gallery ${gallery.gallery?.join(', ') ?? 'not shown'}, columns ${gallery.gridTemplate ?? 'n/a'}, bottom fade ${gallery.bottom.box?.[3] ?? 'none'}px (ends ${gallery.fadeEndsOnFooter ?? 'n/a'}px from the footer's top, pointer-events ${gallery.bottom.styles?.['pointer-events'] ?? 'n/a'}), top wash ${gallery.top.box ? `${gallery.top.box[3]}px` : 'hidden'}, ${gallery.rails} skeleton cards in the rails, sideways overflow ${gallery.horizontalOverflow}px${gallery.mobileImage ? `, a ${gallery.mobileImage.box?.[2]}px image "${gallery.mobileImage.alt}" instead of cards` : ''}.`,
        `Tab stops ${focus.length}; under the fade ${focus.filter((stop) => stop.underFade).length}, of which a pointer reaches ${focus.filter((stop) => stop.underFade && stop.reachable).length}; without a ring ${focus.filter((stop) => stop.ring === 'none').length}.`,
        `Controls under the fade at the gallery's end: ${underFade?.controls.map((control) => `${control.control} → ${control.reaches}`).join(', ') || 'none'}.`,
      )
    }
    lines.push('')
  }
  let wideLight = result.combos['wide-light'] as Record<Side, SideResult> | undefined
  if (wideLight) {
    lines.push(
      '## Rendered structure',
      '',
      "Each shared card's elements at 1440×900 in light, from `cardOutline`: its tags, part slots, roles, ARIA and state attributes. Lines only shadcn renders start with `-`, lines only RemixCN renders with `+`; the full outlines are in `homepage.json` under each size's `structure`.",
      '',
    )
    let shared = Object.keys(wideLight.shadcn.structure).filter((id) => wideLight.remixcn.structure[id])
    for (let id of shared) {
      let left = wideLight.shadcn.structure[id]
      let right = wideLight.remixcn.structure[id]
      let changes = diffLines(left, right)
      lines.push(
        `### ${id}`,
        '',
        `shadcn ${left.length} elements, RemixCN ${right.length}; ${left.length - changes.filter((line) => line.startsWith('-')).length} lines alike.`,
        '',
      )
      if (changes.length)
        lines.push(
          '```diff',
          ...changes.slice(0, 80),
          ...(changes.length > 80 ? [`… ${changes.length - 80} more changed lines in homepage.json`] : []),
          '```',
          '',
        )
      let elsewhere = Object.entries(result.combos)
        .filter(([combo]) => combo !== 'wide-light')
        .flatMap(([combo, value]) =>
          sides.flatMap((side) => {
            let other = (value as Record<Side, SideResult>)[side].structure?.[id]
            let base = wideLight[side].structure[id]
            return other && other.join('\n') !== base.join('\n')
              ? [`${side} at ${combo}: ${diffLines(base, other).length} lines differ from 1440 light`]
              : []
          }),
        )
      lines.push(
        elsewhere.length
          ? `At other sizes and in dark: ${elsewhere.join('; ')}.`
          : 'At the other sizes and in dark that show it, each site renders the same structure.',
        '',
      )
    }
  }
  if (result.interactions) {
    lines.push(
      '## Interactions, 1440×900 light',
      '',
      'A row with "after" was pressed, or chosen, on the same page right after that control, by the same mode. "Not captured" names why a press has no result.',
      '',
    )
    for (let [card, entry] of Object.entries(result.interactions)) {
      lines.push(`### ${card}`, '', '| Control | Mode | shadcn | RemixCN |', '| --- | --- | --- | --- |')
      let describe = (step?: Step) =>
        !step
          ? 'none'
          : step.result.error
            ? `${step.role}; not captured: ${step.result.error}`
            : [
                step.role,
                step.result.method ? `by ${step.result.method}` : '',
                step.result.reached && step.result.reached !== 'card' ? `pointer reaches ${step.result.reached}` : '',
                step.result.popup
                  ? `opens ${step.result.popup} (${step.result.motion} animations and transitions)`
                  : '',
                step.result.escape
                  ? `Escape ${step.result.escape.popupGone ? 'closes' : 'leaves it'}, focus ${step.result.escape.focus}`
                  : '',
                step.result.stateChange?.length ? `state ${step.result.stateChange.join(', ')}` : '',
                step.result.textChange.length ? step.result.textChange.join(' ') : '',
                step.result.value !== undefined ? `value "${step.result.value}"` : '',
                step.result.url ? `URL ${step.result.url}` : '',
                step.result.requests.length ? `sent ${step.result.requests.join(', ')}` : '',
                `focus ${step.result.focus}`,
                step.result.shot ? `screenshot: ${step.result.shot}` : '',
              ]
                .filter(Boolean)
                .join('; ')
                .replaceAll('|', '\\|')
      let rows = [
        ...new Map(
          [...entry.shadcn, ...entry.remixcn].map((step) => [`${step.key} ${step.after ?? ''}`, step]),
        ).values(),
      ]
      for (let { key, after } of rows)
        for (let mode of ['pointer', 'keyboard'] as const) {
          let find = (list: Step[]) =>
            list.find((step) => step.key === key && step.after === after && step.mode === mode)
          let left = find(entry.shadcn)
          let right = find(entry.remixcn)
          if (!left && !right) continue
          lines.push(
            `| ${`${key}${after ? ` after ${after}` : ''}`.replaceAll('|', '\\|')} | ${mode} | ${describe(left)} | ${describe(right)} |`,
          )
        }
      lines.push('')
    }
  }
  while (lines.at(-1) === '') lines.pop()
  return `${lines.join('\n')}\n`
}

/** The lines only a renders, with -, and only b renders, with +, in order, by their longest common sequence. */
function diffLines(a: string[], b: string[]) {
  let table = Array.from({ length: a.length + 1 }, () => Array.from({ length: b.length + 1 }, () => 0))
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      table[i][j] = a[i] === b[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1])
  let out: string[] = []
  let i = 0
  let j = 0
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      i++
      j++
    } else if (j >= b.length || (i < a.length && table[i + 1][j] >= table[i][j + 1])) out.push(`- ${a[i++]}`)
    else out.push(`+ ${b[j++]}`)
  }
  return out
}

await run()
