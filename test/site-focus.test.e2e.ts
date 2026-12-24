// Keyboard focus and the targets of skip and anchor links below the docs
// header, on the static build as GitHub Pages serves it (#1121). At 320px with
// text at 200%, the sticky header wraps to several rows, so the root's scroll
// padding follows its measured height once the browser entry runs, and the
// stylesheet's own padding stands in before that. A press on the page's plain
// content while an example's popup is open leaves the page without focus of its
// own, so the popup gives it back to its control (#1587).
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { href } from '../apps/docs/app/site.ts'
import { example, isFocused, open, useSiteBuild } from './site.ts'
import type { Page } from './site.ts'

useSiteBuild()

const installation = href('docs/installation/')
const steps = 14

interface Geometry {
  /** What has focus or what a link went to, for the failure's message. */
  name: string
  top: number
  bottom: number
  headerBottom: number
  windowHeight: number
  /** The text the failure prints: every measured value, since a retry runs alone and may land elsewhere. */
  measured: string
}

/** Where the focused element's outline, or a link's target, sits against the header and the window. */
function measure(page: Page, selector?: string) {
  return page.evaluate((selector) => {
    let element = (selector ? document.querySelector(selector) : document.activeElement) as HTMLElement
    let style = getComputedStyle(element)
    let box = element.getBoundingClientRect()
    let edge = selector ? 0 : Math.max(0, parseFloat(style.outlineOffset) + parseFloat(style.outlineWidth))
    let header = document.querySelector('[data-docs-header]')!.getBoundingClientRect()
    let root = getComputedStyle(document.documentElement)
    let name = `${element.tagName.toLowerCase()} "${(element.getAttribute('aria-label') ?? element.textContent ?? '').trim().slice(0, 40)}"`
    let top = box.top - edge
    return {
      name,
      top,
      bottom: box.bottom + edge,
      headerBottom: header.bottom,
      windowHeight: window.innerHeight,
      measured: [
        `top ${top.toFixed(2)}`,
        `header bottom ${header.bottom.toFixed(2)}`,
        `scroll padding ${root.scrollPaddingTop}`,
        `root font ${root.fontSize}`,
        `scrollY ${window.scrollY}`,
        `window ${window.innerWidth}x${window.innerHeight}`,
      ].join(', '),
    }
  }, selector)
}

function assertClear(geometry: Geometry, what: string) {
  assert.ok(
    geometry.top >= geometry.headerBottom - 0.5,
    `${what}, ${geometry.name}, starts below the header: ${geometry.measured}`,
  )
  assert.ok(
    geometry.top < geometry.windowHeight,
    `${what}, ${geometry.name}, starts in the window: ${geometry.measured}`,
  )
}

/**
 * Before the script runs, the stylesheet's padding stands in for the header it can't measure, and Firefox leaves
 * a control that shows inside that padding where it is. So without the browser entry, a control or target the
 * keyboard reaches shows in the window below the header, if not always clear of it.
 */
function assertBelowHeader(geometry: Geometry, what: string) {
  assert.ok(
    geometry.bottom > geometry.headerBottom + 0.5 && geometry.top < geometry.windowHeight,
    `${what}, ${geometry.name}, shows below the header: ${geometry.measured}, bottom ${geometry.bottom.toFixed(2)}`,
  )
}

/** The stylesheet's padding, before the script measures the header, keeps at least the header's height. */
async function assertFallbackCoversHeader(page: Page) {
  let padding = await page.evaluate(() => {
    let root = getComputedStyle(document.documentElement)
    let header = document.querySelector('[data-docs-header]')!.getBoundingClientRect()
    return { padding: parseFloat(root.scrollPaddingTop), header: header.height }
  })
  assert.ok(
    padding.padding >= padding.header,
    `scroll padding ${padding.padding}px before the script covers the header, ${padding.header}px`,
  )
}

/**
 * Measures after the browser's own scroll lands. WebKit without JavaScript once measured a focused pane at the
 * previous step's scroll position, so a geometry that misses gets up to a second more before it fails.
 */
async function checkLanded(
  page: Page,
  check: (geometry: Geometry, what: string) => void,
  what: string,
  selector?: string,
) {
  for (let attempt = 0; ; attempt++) {
    let geometry = await measure(page, selector)
    try {
      return check(geometry, what)
    } catch (error) {
      if (attempt === 10) throw error
      await page.waitForTimeout(100)
    }
  }
}

/** Tabs through the page's controls and back, measuring each focused one, then follows an anchor and the skip link. */
async function walk(page: Page, check: (geometry: Geometry, what: string) => void) {
  await page.locator('#main-content').focus()
  let reached = 0
  for (let step = 0; step < steps; step++) {
    await page.keyboard.press('Tab')
    if (!(await page.locator('[data-docs-page] :focus').count())) break
    reached++
    await checkLanded(page, check, `Tab ${step + 1}`)
  }
  assert.ok(reached >= 8, `Tab reaches at least 8 controls of the page, not ${reached}`)
  for (let step = 1; step < reached; step++) {
    await page.keyboard.press('Shift+Tab')
    await checkLanded(page, check, `Shift+Tab ${step}`)
  }

  // The setup cards link sections of the same page.
  let card = page.locator('[data-docs-content] a[href$="#shadcn"]').first()
  await card.focus()
  await page.keyboard.press('Enter')
  await page.waitForURL((url) => url.hash === '#shadcn', { timeout: 5_000 })
  await settled(page)
  await checkLanded(page, check, 'the shadcn CLI card’s target', '#shadcn')

  await page.getByRole('link', { name: 'Skip to content' }).focus()
  await page.keyboard.press('Enter')
  await page.waitForURL((url) => url.hash === '#main-content', { timeout: 5_000 })
  await settled(page)
  await checkLanded(page, check, 'the skip link’s target', '#main-content')
}

/**
 * Lets a scroll the browser starts from focus or a fragment land. The page scrolls without smooth behavior, and
 * timers of the page don't run without JavaScript, so the test waits on its own clock.
 */
function settled(page: Page) {
  return page.waitForTimeout(150)
}

async function textSize(page: Page, size: string) {
  await page.evaluate((size) => (document.documentElement.style.fontSize = size), size)
  await settled(page)
}

describe('Keyboard focus below the docs header', () => {
  for (let { width, height, size } of [
    { width: 320, height: 640, size: '32px' },
    { width: 320, height: 800, size: '32px' },
    { width: 320, height: 640, size: '' },
    { width: 1280, height: 800, size: '' },
  ]) {
    let text = size ? 'text at 200%' : 'the default text size'
    it(
      `keeps focus and link targets clear of the header at ${width} by ${height} with ${text}`,
      { timeout: 60_000 },
      async (t) => {
        let { page, problems } = await open(t, installation, { width, height })
        await textSize(page, size)

        await walk(page, assertClear)

        // The padding follows the header as it renders, with the stylesheet's 1em gap below it.
        let padding = await page.evaluate(() => {
          let root = getComputedStyle(document.documentElement)
          let header = document.querySelector('[data-docs-header]')!.getBoundingClientRect()
          return { padding: parseFloat(root.scrollPaddingTop), expected: header.height + parseFloat(root.fontSize) }
        })
        assert.ok(
          Math.abs(padding.padding - padding.expected) <= 1,
          `scroll padding ${padding.padding}px follows the header and its gap, ${padding.expected}px`,
        )
        assert.deepEqual(problems, [])
      },
    )
  }

  it(
    'keeps focus and link targets clear of the header without JavaScript at the default text size',
    { timeout: 60_000 },
    async (t) => {
      let { page } = await open(t, installation, { width: 320, height: 640, javaScript: false })
      await walk(page, assertClear)
    },
  )

  for (let { height, script } of [
    { height: 640, script: 'without JavaScript' },
    { height: 800, script: 'without JavaScript' },
    { height: 640, script: 'while the browser entry never loads' },
  ] as const) {
    it(
      `keeps focus and link targets below the header ${script} at 320 by ${height} with text at 200%`,
      { timeout: 60_000 },
      async (t) => {
        let { page } = await open(
          t,
          installation,
          script === 'without JavaScript'
            ? { width: 320, height, javaScript: false }
            : { width: 320, height, block: '**/entry.ts*' },
        )
        await textSize(page, '32px')
        await assertFallbackCoversHeader(page)
        await walk(page, assertBelowHeader)
      },
    )
  }
})

/** The examples whose popup a press outside closes, each with the stop Tab reaches after its control. */
const popups = [
  { name: 'select', example: 'SelectBasic', slot: 'select-content', next: 'summary' },
  { name: 'pagination', example: 'PaginationWithRows', slot: 'select-content', next: 'button[type="submit"]' },
  { name: 'popover', example: 'PopoverDemo', slot: 'popover-content', next: 'summary' },
  { name: 'dropdown-menu', example: 'DropdownMenuDemo', slot: 'dropdown-menu-content', next: 'summary' },
  { name: 'menubar', example: 'MenubarDemo', slot: 'menubar-content', next: 'summary' },
] as const

const spots = ['the article’s text', 'the preview around the control', 'the space beside the article'] as const

/** Scrolls the text before an example below the header, and gives a point on each spot, which holds no control. */
function plainPoints(page: Page, name: string) {
  return page.evaluate((name) => {
    let preview = document.querySelector(`[data-docs-example="${name}"] [data-docs-preview]`)!
    let text = [...document.querySelectorAll('main p')].findLast(
      (text) =>
        text.compareDocumentPosition(preview) & Node.DOCUMENT_POSITION_FOLLOWING &&
        !text.closest('[data-docs-preview]') &&
        text.checkVisibility(),
    )!
    window.scrollTo(0, text.getBoundingClientRect().top + window.scrollY - 110)
    let words = text.getBoundingClientRect()
    let box = preview.getBoundingClientRect()
    let points = [
      { x: words.left + 12, y: words.top + 12 },
      { x: box.left + 12, y: box.top + 12 },
      { x: box.right + 14, y: box.top + 12 },
    ]
    return points.map(({ x, y }) => {
      let hit = document.elementFromPoint(x, y)
      let plain = hit?.closest('main') && !hit.closest('a, button, input, summary, [tabindex="0"]')
      return { x, y, hit: plain ? '' : (hit?.outerHTML.slice(0, 80) ?? 'nothing') }
    })
  }, name)
}

/**
 * Waits until a popup gave focus back to its control. Select does so two timer tasks after its list hid, so on a
 * busy machine the test could read focus in between, as WebKit once did in CI (#1587).
 */
async function assertFocusReturns(control: ReturnType<Page['locator']>, what: string) {
  let element = await control.elementHandle()
  try {
    await control.page().waitForFunction((element) => element === document.activeElement, element, { timeout: 5_000 })
  } catch {
    let focused = await control.page().evaluate(() => document.activeElement?.outerHTML.slice(0, 80) ?? 'nothing')
    assert.fail(`focus is on the control ${what}, not on ${focused}`)
  }
}

describe('Keyboard focus after a press outside a popup', () => {
  for (let popup of popups) {
    it(`goes back to the ${popup.name} example’s control, and Tab goes on from there`, async (t) => {
      let { page, problems } = await open(t, href(`docs/components/${popup.name}/`))
      let shown = example(page, popup.example)
      let control = shown
        .locator('[data-docs-preview]')
        .locator(popup.slot === 'select-content' ? '[data-slot="select-trigger"]' : 'button')
        .filter({ visible: true })
        .first()
      let content = page.locator(`[data-slot="${popup.slot}"]:visible`).first()

      for (let [index, spot] of spots.entries()) {
        let point = (await plainPoints(page, popup.example))[index]!
        assert.equal(point.hit, '', `${spot} holds no control`)
        await control.click()
        await content.waitFor()
        await page.mouse.click(point.x, point.y)
        await content.waitFor({ state: 'hidden' })
        await assertFocusReturns(control, `after a press on ${spot}`)

        await page.keyboard.press('Tab')
        assert.ok(await isFocused(shown.locator(popup.next).first()), `Tab goes on after a press on ${spot}`)
      }

      await control.focus()
      await page.keyboard.press('Enter')
      await content.waitFor()
      await page.keyboard.press('Escape')
      await content.waitFor({ state: 'hidden' })
      await assertFocusReturns(control, 'after Escape')

      // A press on another control moves focus there, not back.
      let pane = page.locator('[data-docs-content] pre[tabindex="0"]:visible').first()
      await pane.click()
      assert.ok(await isFocused(pane), 'focus is on the pressed code pane')
      assert.deepEqual(problems, [])
    })
  }

  it('stays on a control pressed while the popover is open', async (t) => {
    let { page } = await open(t, href('docs/components/popover/'))
    let control = example(page, 'PopoverDemo').getByRole('button', { name: 'Open popover' })
    let content = page.locator('[data-slot="popover-content"]:visible').first()
    let copy = page.getByRole('button', { name: 'Copy Page' })

    await control.click()
    await content.waitFor()
    await copy.click()
    await content.waitFor({ state: 'hidden' })
    assert.ok(await isFocused(copy))
  })
})
