import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { afterAll, beforeAll, describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { pages } from '../apps/docs/app/pages.ts'
import { href, repository } from '../apps/docs/app/site.ts'
import { readExample } from '../apps/docs/app/source.ts'
import { buildSite } from '../apps/docs/build.ts'
import { createStaticSite } from '../apps/docs/preview.ts'
import { findAccessibilityViolations } from './accessibility.ts'
import { suppressValidationMessages } from './validation.ts'

// Every test reads the static build, served as GitHub Pages serves it, so a
// module the build left out or named wrong fails here as it would there.
let site = ''

beforeAll(
  async () => {
    site = mkdtempSync(join(tmpdir(), 'remixcn-site-'))
    await buildSite(site)
  },
  { timeout: 60_000 },
)

afterAll(() => rmSync(site, { recursive: true, force: true }))

type Clipboard = 'resolve' | 'reject'

interface OpenOptions {
  width?: number
  javaScript?: boolean
  clipboard?: Clipboard
  colorScheme?: 'light' | 'dark'
  reducedMotion?: 'reduce' | 'no-preference'
  /** A glob of the scripts that never load. The page then isn't waited on to hydrate. */
  block?: string
}

async function open(
  t: TestContext,
  path: string,
  {
    width = 1280,
    javaScript = true,
    clipboard = 'resolve',
    colorScheme = 'light',
    reducedMotion = 'reduce',
    block,
  }: OpenOptions = {},
) {
  let server = await createTestServer(createStaticSite(site))
  let page = await t.serve(server)
  if (!javaScript) {
    let context = await page.context().browser()!.newContext({ javaScriptEnabled: false, baseURL: server.baseUrl })
    t.after(() => context.close())
    page = await context.newPage()
  }
  await page.setViewportSize({ width, height: 800 })
  await page.emulateMedia({ colorScheme, reducedMotion })

  if (block) await page.route(block, (route) => route.abort())

  // Requests that fail and errors the page throws, apart from a 404 page itself.
  let problems: string[] = []
  page.on('response', (response) => {
    if (response.status() >= 400 && response.request().resourceType() !== 'document') {
      problems.push(`${response.status()} ${response.url()}`)
    }
  })
  page.on('pageerror', (error) => problems.push(error.message))

  await page.addInitScript((answer) => {
    let writes: string[] = []
    Object.assign(window, { clipboardWrites: writes })
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        async writeText(text: string) {
          writes.push(text)
          if (answer === 'reject') throw new DOMException('Write permission denied.', 'NotAllowedError')
        },
      },
    })
  }, clipboard)

  // Every request to leave the site, such as an example's form or link going to its app's route.
  let departures: string[] = []
  page.on('request', (request) => {
    let { pathname } = new URL(request.url())
    if (!pathname.startsWith(href())) departures.push(`${request.method()} ${pathname}`)
  })

  await page.goto(path)
  if (javaScript && !block) await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  return { page, problems, departures }
}

type Page = Awaited<ReturnType<typeof open>>['page']

/** The page's own heading, which comes before any heading an example renders, as Typography's do. */
function heading(page: Page) {
  return page.getByRole('heading', { level: 1 }).first()
}

function example(page: Page, name: string) {
  return page.locator(`[data-docs-example="${name}"]`)
}

function exampleStatus(page: Page, name: string) {
  return example(page, name).locator('[data-docs-example-status]')
}

async function waitForText(locator: ReturnType<Page['locator']>, text: string | RegExp) {
  await locator.filter({ hasText: text }).first().waitFor()
}

const button = href('docs/components/button/')
const home = href()

/**
 * Waits until the search dialog shows and its enabled field took focus on its
 * own, where typed keys go. The dialog focuses the field on its first frame,
 * which comes late on a busy machine; a key pressed before it lands on the
 * list, and the dialog then leaves focus where the user put it.
 */
async function searchReady(page: Page) {
  let search = page.getByRole('dialog', { name: 'Search the docs' })
  await search.waitFor()
  let field = await search.getByRole('combobox').elementHandle()
  await page.waitForFunction(
    (input) => input instanceof HTMLInputElement && !input.disabled && input === document.activeElement,
    field,
    { timeout: 5_000 },
  )
  return search
}

describe('the static site', () => {
  for (let page of pages) {
    let url = href(page.path)

    it(`loads ${url} directly, with every module it asks for`, async (t) => {
      let opened = await open(t, url)

      assert.equal(await heading(opened.page).textContent(), page.title)
      assert.deepEqual(opened.problems, [])
      if (page.path !== '') {
        let current = opened.page.locator('#docs-navigation [aria-current="page"]')
        assert.equal(await current.getAttribute('href'), url)
      }
    })
  }

  it('redirects a page without its slash, and shows the not-found page with the chrome for a missing one', async (t) => {
    let { page, problems } = await open(t, '/remixcn/docs/components/button')
    assert.equal(new URL(page.url()).pathname, button)

    await page.goto('/remixcn/docs/missing/')
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    assert.equal(await heading(page).textContent(), 'Page not found')
    await page.getByRole('button', { name: /Search the docs/ }).waitFor()
    assert.deepEqual(problems, [])
  })

  it('opens a page from the navigation, and its examples run there', async (t) => {
    let { page, problems } = await open(t, href('docs/'), { clipboard: 'resolve' })

    await page.locator('#docs-navigation').getByRole('link', { name: 'Button', exact: true }).click()
    await waitForText(heading(page), 'Button')
    assert.equal(new URL(page.url()).pathname, button)
    assert.equal(await page.locator('#docs-navigation [aria-current="page"]').getAttribute('href'), button)

    let copy = example(page, 'ButtonForm').getByRole('button', { name: 'Copy the ButtonForm source' })
    await copy.click()
    await waitForText(example(page, 'ButtonForm').getByRole('status'), 'Copied the ButtonForm source')
    await example(page, 'ButtonForm').getByRole('button', { name: 'Send reminder' }).click()
    await waitForText(exampleStatus(page, 'ButtonForm'), 'intent=send')
    assert.equal(new URL(page.url()).pathname, button)
    assert.deepEqual(problems, [])
  })

  it('keeps the examples running when the page opens itself in place again', async (t) => {
    let { page, departures } = await open(t, button)

    await page.locator('#docs-navigation').getByRole('link', { name: 'Button', exact: true }).click()
    await page.waitForURL((url) => url.pathname === button)
    await example(page, 'ButtonForm').getByRole('button', { name: 'Send reminder' }).click()
    await waitForText(exampleStatus(page, 'ButtonForm'), 'intent=send')
    await example(page, 'ButtonAsLink').getByRole('link', { name: 'View invoices' }).click()
    await waitForText(exampleStatus(page, 'ButtonAsLink'), 'It goes to #invoices.')
    assert.equal(new URL(page.url()).pathname, button)
    assert.deepEqual(departures, [])
  })
})

/**
 * Clicks the middle of an element with the real mouse, as a reader would,
 * whatever covers it or keeps it from events. It clicks where the element
 * rests: a typed space scrolls the page, and Firefox scrolls smoothly, so a
 * place read during that scroll would click whatever passes there next.
 */
async function clickWithMouse(page: Page, locator: ReturnType<Page['locator']>) {
  let { x, y } = await restingCenter(page, locator)
  await page.mouse.click(x, y)
}

/**
 * Where the middle of an element rests in the window. Each read follows a
 * scroll into view, which waits until the element holds still for two
 * animation frames, and brings it back when a scroll carried it out of the
 * window. A smooth scroll can pause for a frame or two on its way, so the
 * middle counts as resting once it stays in one place inside the window for
 * 150ms. Fails when it doesn't within five seconds, which bound the scrolls
 * and reads too, since a page without JavaScript has no action timeout.
 */
async function restingCenter(page: Page, locator: ReturnType<Page['locator']>, { rest = 150, timeout = 5_000 } = {}) {
  let deadline = Date.now() + timeout
  let { width, height } = page.viewportSize()!
  let places: string[] = []
  let resting: { x: number; y: number; since: number } | undefined

  let left = () => Math.max(1, deadline - Date.now())

  while (Date.now() < deadline) {
    let box: Awaited<ReturnType<typeof locator.boundingBox>>
    try {
      await locator.scrollIntoViewIfNeeded({ timeout: left() })
      box = await locator.boundingBox({ timeout: left() })
    } catch (error) {
      if (error instanceof Error && error.name === 'TimeoutError') break
      throw error
    }
    let now = Date.now()
    if (now >= deadline) break
    assert.ok(box, 'the element shows')
    let x = box.x + box.width / 2
    let y = box.y + box.height / 2
    places.push(`(${Math.round(x)}, ${Math.round(y)})`)

    let inWindow = x >= 0 && x < width && y >= 0 && y < height
    if (!inWindow) resting = undefined
    else if (resting?.x !== x || resting.y !== y) resting = { x, y, since: now }
    else if (now - resting.since >= rest) return { x, y }
  }

  assert.fail(
    `${locator} didn't come to rest in the window within ${timeout}ms; its middle was last at ${places.slice(-5).join(', then ') || 'no place'}`,
  )
}

/**
 * Clicks an example's submit button and link with the mouse, then opens
 * another page from the navigation. A form or link that got through would
 * have left the site before that page opened.
 */
async function assertExamplesStayStill(page: Page, departures: string[]) {
  let form = example(page, 'ButtonForm')
  await clickWithMouse(page, form.getByRole('button', { name: 'Send reminder' }))
  await clickWithMouse(page, form.getByRole('button', { name: 'Save draft' }))
  await clickWithMouse(page, example(page, 'ButtonAsLink').getByRole('link', { name: 'View invoices' }))

  await page.locator('#docs-navigation').getByRole('link', { name: 'CLI' }).click()
  await waitForText(heading(page), 'CLI')
  assert.equal(new URL(page.url()).pathname, href('docs/cli/'))
  assert.deepEqual(departures, [])
}

describe('keyboard', () => {
  it('starts with skip links to the content and the navigation', async (t) => {
    let { page } = await open(t, button)

    await page.keyboard.press('Tab')
    let skip = page.getByRole('link', { name: 'Skip to content' })
    assert.ok(await skip.evaluate((link) => link === document.activeElement))
    assert.ok(((await skip.boundingBox())?.width ?? 0) > 50, 'the focused skip link shows')
    await page.keyboard.press('Enter')
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'main-content')

    await page.getByRole('link', { name: 'Skip to navigation' }).focus()
    await page.keyboard.press('Enter')
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'docs-navigation')
  })

  it('opens the search with Ctrl+K, finds a page as you type, and opens it with Enter', async (t) => {
    let { page } = await open(t, href('docs/'))

    await page.keyboard.press('Control+k')
    let search = await searchReady(page)
    await page.keyboard.type('butt')
    await waitForText(search.getByRole('option', { selected: true }), 'Button')
    await page.keyboard.press('Enter')

    await waitForText(heading(page), 'Button')
    assert.equal(new URL(page.url()).pathname, button)
    assert.equal(await search.isVisible(), false)
  })

  it('leaves Ctrl+K to an example and a text field, and keeps the sidebar on Ctrl+B', async (t) => {
    let { page } = await open(t, button)

    await example(page, 'ButtonForm').getByLabel('Billing email').focus()
    await page.keyboard.press('Control+k')
    assert.equal(await page.getByRole('dialog', { name: 'Search the docs' }).isVisible(), false)

    await example(page, 'ButtonForm').getByRole('button').first().focus()
    await page.keyboard.press('Control+k')
    await page.keyboard.press('Control+b')
    assert.equal(await page.getByRole('dialog', { name: 'Search the docs' }).isVisible(), false)
    assert.ok(await page.locator('#docs-navigation').isVisible())
  })

  it('says when the search finds nothing, and closes with Escape back on its button', async (t) => {
    let { page } = await open(t, button)

    let trigger = page.getByRole('button', { name: /Search the docs/ })
    await trigger.click()
    let search = await searchReady(page)
    await page.keyboard.type('zzzz')
    await waitForText(search.getByRole('status'), 'No page matches.')
    await page.keyboard.press('Escape')

    await search.waitFor({ state: 'hidden' })
    assert.ok(await trigger.evaluate((element) => element === document.activeElement))
  })
})

/** The scheme the page renders in: the color light-dark() picks on it. */
function scheme(page: Page) {
  return page.evaluate(() => {
    let probe = document.createElement('span')
    probe.style.color = 'light-dark(rgb(0, 0, 1), rgb(0, 0, 2))'
    document.body.append(probe)
    let color = getComputedStyle(probe).color
    probe.remove()
    return color === 'rgb(0, 0, 1)' ? 'light' : 'dark'
  })
}

function themeButton(page: Page, next: 'light' | 'dark') {
  return page.locator('[data-docs-header]').getByRole('button', { name: `Switch to ${next} theme` })
}

describe('the theme', () => {
  it('follows the device on a first visit, flips with the header button, and keeps the pick across pages and visits', async (t) => {
    let { page } = await open(t, button, { colorScheme: 'dark' })

    assert.equal(await scheme(page), 'dark')
    assert.equal(await page.getAttribute('html', 'data-theme'), null)

    await themeButton(page, 'light').click()
    assert.equal(await scheme(page), 'light')
    await themeButton(page, 'dark').waitFor()

    await page.locator('#docs-navigation').getByRole('link', { name: 'CLI' }).click()
    await waitForText(heading(page), 'CLI')
    assert.equal(await page.getAttribute('html', 'data-theme'), 'light')
    await themeButton(page, 'dark').waitFor()

    await page.reload()
    assert.equal(await page.getAttribute('html', 'data-theme'), 'light')
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await themeButton(page, 'dark').click()
    assert.equal(await page.getAttribute('html', 'data-theme'), 'dark')
    assert.equal(await scheme(page), 'dark')
  })

  it('keeps a saved System choice on the device, and flips from what the device shows now', async (t) => {
    let { page } = await open(t, button, { colorScheme: 'light' })
    await page.evaluate(() => localStorage.setItem('remixcn-theme', 'system'))
    await page.reload()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })

    assert.equal(await page.getAttribute('html', 'data-theme'), null)
    await themeButton(page, 'dark').waitFor()
    await page.emulateMedia({ colorScheme: 'dark' })
    assert.equal(await scheme(page), 'dark')
    await themeButton(page, 'light').click()
    assert.equal(await scheme(page), 'light')
    assert.equal(await page.evaluate(() => localStorage.getItem('remixcn-theme')), 'light')
  })
})

/** Whether the element's box lies inside the window and inside the box of `within`, if given. */
function inView(locator: ReturnType<Page['locator']>, within?: string) {
  return locator.evaluate((element, container) => {
    let box = element.getBoundingClientRect()
    let bounds = container
      ? document.querySelector(container)!.getBoundingClientRect()
      : { top: 0, bottom: window.innerHeight }
    return (
      box.height > 0 && box.top >= Math.max(bounds.top, 0) && box.bottom <= Math.min(bounds.bottom, window.innerHeight)
    )
  }, within)
}

async function headerBottom(page: Page) {
  let box = await page.locator('[data-docs-header]').boundingBox()
  return box!.y + box!.height
}

describe('the header and the sidebar', () => {
  for (let path of ['docs/', 'docs/installation/', 'docs/components/dialog/']) {
    for (let width of [1280, 390]) {
      it(`keep ${href(path)} navigable at ${width}px while it scrolls`, async (t) => {
        let { page } = await open(t, href(path), { width })
        let current = page.locator('#docs-navigation [aria-current="page"]')
        if (width === 1280) {
          await page.waitForFunction(
            () => {
              let link = document.querySelector('#docs-navigation [aria-current="page"]')
              let box = link?.getBoundingClientRect()
              let sidebar = document.querySelector('[data-docs-sidebar-content]')!.getBoundingClientRect()
              return box && box.top >= sidebar.top && box.bottom <= sidebar.bottom && box.bottom <= window.innerHeight
            },
            undefined,
            { timeout: 5_000 },
          )
        }
        assert.equal(await page.evaluate(() => window.scrollY), 0, 'the sidebar scrolls, not the page')

        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight / 2))
        assert.ok((await page.evaluate(() => window.scrollY)) > 500)
        let header = await page.locator('[data-docs-header]').boundingBox()
        assert.equal(header!.y, 0)
        if (width === 1280) {
          assert.ok(await inView(current, '[data-docs-sidebar-content]'), 'the current page stays in view')
          assert.ok(await page.getByRole('navigation', { name: 'Main' }).isVisible())
        } else {
          assert.ok(await page.getByRole('button', { name: 'Menu' }).isVisible())
        }
      })
    }
  }

  it('land anchor links and skip links below the header', async (t) => {
    let { page } = await open(t, href('docs/components/dialog/'))

    await page.locator('[data-docs-toc]').getByRole('link', { name: 'API reference' }).click()
    await page.waitForURL((url) => url.hash === '#api-reference')
    let target = await page.locator('#api-reference').boundingBox()
    assert.ok(target!.y >= (await headerBottom(page)), `the heading starts at ${target!.y}px, below the header`)
    assert.ok(target!.y < 200)

    await page.getByRole('link', { name: 'Skip to content' }).focus()
    await page.keyboard.press('Enter')
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'main-content')
    assert.ok((await page.locator('#main-content').boundingBox())!.y >= (await headerBottom(page)))

    await page.getByRole('link', { name: 'Skip to navigation' }).focus()
    await page.keyboard.press('Enter')
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'docs-navigation')
    assert.ok((await page.locator('[data-docs-sidebar]').boundingBox())!.y >= (await headerBottom(page)))
  })
})

describe('the narrow layout', () => {
  it('opens the Menu from the keyboard over the page, marks the current page, and closes it back on its button', async (t) => {
    let { page, problems } = await open(t, button, { width: 390 })

    let trigger = page.getByRole('button', { name: 'Menu' })
    assert.equal(await page.locator('#docs-navigation').isVisible(), false)
    await trigger.focus()
    await page.keyboard.press('Enter')
    let menu = page.getByRole('dialog', { name: 'Menu' })
    await menu.waitFor()
    assert.equal(await trigger.getAttribute('aria-expanded'), 'true')
    assert.deepEqual(
      await menu
        .locator('[aria-current="page"]')
        .evaluateAll((links) => links.map((link) => link.getAttribute('href'))),
      [button],
    )
    assert.ok(await menu.evaluate((element) => element.contains(document.activeElement)), 'focus moves into the Menu')
    let [header, box] = [await page.locator('[data-docs-header]').boundingBox(), await menu.boundingBox()]
    assert.deepEqual(
      [box?.x, box?.y, box?.width, box?.height],
      [0, header!.y + header!.height, 390, 800 - (header!.y + header!.height)],
    )

    await page.keyboard.press('Escape')
    await menu.waitFor({ state: 'hidden' })
    assert.ok(await isFocused(trigger))
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false')

    await page.keyboard.press('Space')
    await menu.waitFor()
    await page.keyboard.press('Shift+Tab')
    // Firefox makes a scrolling box a tab stop of its own, so the Menu, which
    // scrolls at this size, may sit between its first link and its button.
    if (await isFocused(menu)) await page.keyboard.press('Shift+Tab')
    assert.ok(await isFocused(trigger))
    await page.keyboard.press('Enter')
    await menu.waitFor({ state: 'hidden' })
    assert.ok(await isFocused(trigger))

    await trigger.click()
    await menu.getByRole('link', { name: 'Registry' }).click()
    await waitForText(heading(page), 'Registry')
    await menu.waitFor({ state: 'hidden' })
    assert.deepEqual(problems, [])
  })

  it('reaches the same pages from the Menu as from the header and the sidebar of a wide screen', async (t) => {
    let { page } = await open(t, button)
    let visibleLinks = (selector: string) =>
      page
        .locator(selector)
        .evaluateAll((links) =>
          links.filter((link) => link.checkVisibility()).map((link) => link.getAttribute('href')!),
        )
    let wide = new Set([
      ...(await visibleLinks('[data-docs-main-nav] a')),
      ...(await visibleLinks('#docs-navigation a')),
    ])

    await page.setViewportSize({ width: 390, height: 800 })
    assert.deepEqual(await visibleLinks('[data-docs-main-nav] a, #docs-navigation a'), [])
    await page.getByRole('button', { name: 'Menu' }).click()
    let narrow = new Set(await visibleLinks('#docs-menu a'))

    assert.ok(wide.size > 50)
    assert.deepEqual([...narrow].sort(), [...wide].sort())
  })

  it('closes the Menu for the search that Ctrl+K opens over it, so the search takes typing', async (t) => {
    let { page, problems } = await open(t, href('docs/components/dialog/'), { width: 390 })

    let trigger = page.getByRole('button', { name: 'Menu' })
    await trigger.focus()
    await page.keyboard.press('Enter')
    let menu = page.getByRole('dialog', { name: 'Menu' })
    await menu.waitFor()

    await page.keyboard.press('Control+k')
    let search = await searchReady(page)
    await menu.waitFor({ state: 'hidden' })
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
    await page.keyboard.type('registry')
    await waitForText(search.getByRole('option', { selected: true }), 'Registry')
    await page.keyboard.press('Enter')

    await waitForText(heading(page), 'Registry')
    assert.equal(await search.isVisible(), false)
    assert.equal(await menu.isVisible(), false)
    assert.deepEqual(problems, [])
  })

  it('returns focus to the Menu button when Escape closes the search that Ctrl+K opened over the Menu', async (t) => {
    let { page, problems } = await open(t, href('docs/components/dialog/'), { width: 390 })

    let trigger = page.getByRole('button', { name: 'Menu' })
    await trigger.focus()
    await page.keyboard.press('Enter')
    let menu = page.getByRole('dialog', { name: 'Menu' })
    await menu.waitFor()
    await page.waitForFunction(() => document.querySelector('#docs-menu')?.contains(document.activeElement), null, {
      timeout: 5_000,
    })

    for (let shortcut of ['Control+k', 'Meta+k']) {
      await page.keyboard.press(shortcut)
      let search = await searchReady(page)
      await page.keyboard.press('Escape')
      await search.waitFor({ state: 'hidden' })
      await page.waitForFunction(() => document.activeElement?.matches('[data-docs-menu-trigger]'), null, {
        timeout: 5_000,
      })
      assert.equal(await trigger.getAttribute('aria-expanded'), 'false')

      await page.keyboard.press('Enter')
      await menu.waitFor()
      await page.waitForFunction(() => document.querySelector('#docs-menu')?.contains(document.activeElement), null, {
        timeout: 5_000,
      })
    }
    assert.deepEqual(problems, [])
  })

  for (let path of ['docs/', 'docs/installation/', 'docs/components/dialog/']) {
    it(`starts ${href(path)} with its title and text at 390px, without an outline, breadcrumbs or search above`, async (t) => {
      let { page } = await open(t, href(path), { width: 390 })

      for (let hidden of ['[data-docs-toc]', '[data-slot="breadcrumb"]', '[data-docs-search-trigger]']) {
        assert.equal(await page.locator(hidden).isVisible(), false, `${hidden} hides`)
      }
      let title = await heading(page).boundingBox()
      let firstSection = await page.locator('[data-docs-content] h2').first().boundingBox()
      assert.ok(title!.y < 120, `the title starts at ${title!.y}px`)
      assert.ok(firstSection!.y < 400, `the first section starts at ${firstSection!.y}px`)

      await page.keyboard.press('Control+k')
      await searchReady(page)
    })
  }

  for (let page of pages) {
    let url = href(page.path)

    it(`reflows ${url} to 320px without scrolling sideways, also with text at 200%`, async (t) => {
      let opened = await open(t, url, { width: 320 })

      for (let fontSize of ['', '32px']) {
        await opened.page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)
        let width = await opened.page.evaluate(() => document.documentElement.scrollWidth)
        assert.equal(width, 320, `${url} at ${fontSize || 'the default size'}`)
      }
    })
  }
})

describe('the examples', () => {
  it('keep their forms and links on the page and never touch each other', async (t) => {
    let { page } = await open(t, button)
    let path = new URL(page.url()).href

    await example(page, 'ButtonLoading').getByRole('button', { name: 'Save template' }).click()
    await waitForText(example(page, 'ButtonLoading').getByRole('status').first(), 'Template saved.')

    let form = example(page, 'ButtonForm')
    let email = form.getByLabel('Billing email')
    await email.fill('ops@acme.example')
    await form.getByRole('button', { name: 'Send reminder' }).click()
    await waitForText(exampleStatus(page, 'ButtonForm'), 'email=ops@acme.example, intent=send')
    assert.equal(page.url(), path)

    await form.getByRole('button', { name: 'Reset' }).click()
    assert.equal(await email.inputValue(), 'billing@acme.example')
    assert.match((await example(page, 'ButtonLoading').textContent()) ?? '', /Template saved\./)

    await example(page, 'ButtonAsLink').getByRole('link', { name: 'View invoices' }).click()
    await waitForText(exampleStatus(page, 'ButtonAsLink'), 'It goes to #invoices.')
    assert.equal(page.url(), path)
  })

  it('show their source as text, exactly as the copy button copies it', async (t) => {
    let { page } = await open(t, button)
    let code = readExample('registry/examples/button-example.tsx', 'ButtonForm')

    let source = example(page, 'ButtonForm').locator('[data-docs-source] pre')
    assert.equal(await source.evaluate((pre) => pre.textContent), code)
    assert.equal(await page.locator('form').count(), 1, 'the <form> in the source stays text')

    await example(page, 'ButtonForm').getByRole('button', { name: 'Copy the ButtonForm source' }).click()
    await waitForText(example(page, 'ButtonForm').getByRole('status'), 'Copied the ButtonForm source')
    assert.deepEqual(await page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites), [
      code,
    ])
  })

  it('say when the browser refuses a copy', async (t) => {
    let { page } = await open(t, button, { clipboard: 'reject' })

    await page.getByRole('button', { name: 'Copy the install command' }).click()
    await waitForText(page.getByRole('status'), "Couldn't copy the install command")
  })
})

describe('without JavaScript', () => {
  for (let width of [1280, 390]) {
    it(`shows the navigation at ${width}px and opens pages through it`, async (t) => {
      let { page } = await open(t, button, { width, javaScript: false })

      assert.equal(await page.getByRole('button', { name: /Search the docs/ }).isVisible(), false)
      assert.equal(await page.locator('[data-docs-theme-toggle]').isVisible(), false)
      assert.equal(await page.getByText('npx remixcn add button').first().isVisible(), true)

      if (width === 390) {
        await page.getByRole('button', { name: 'Menu' }).click()
        await page.locator('#docs-menu').getByRole('link', { name: 'CLI' }).click()
      } else {
        await page.locator('#docs-navigation').getByRole('link', { name: 'CLI' }).click()
      }
      await waitForText(heading(page), 'CLI')
      assert.equal(new URL(page.url()).pathname, href('docs/cli/'))
    })
  }

  it('keeps the examples still and says they run with JavaScript, while their source shows', async (t) => {
    let { page, departures } = await open(t, button, { javaScript: false })

    let form = example(page, 'ButtonForm')
    assert.ok(await form.getByText('This example runs with JavaScript.').isVisible())
    assert.ok(await form.locator('[data-docs-source] pre').isVisible())
    await assertExamplesStayStill(page, departures)
  })
})

describe('with the example guard blocked', () => {
  it('keeps the examples still and says so once the guard is late', async (t) => {
    let { page, departures } = await open(t, button, { block: '**/example-guard.tsx.js' })

    await example(page, 'ButtonForm').getByText('This example runs with JavaScript.').waitFor({ timeout: 10_000 })
    await assertExamplesStayStill(page, departures)
  })
})

describe('the component pages', () => {
  const componentPages = pages.filter((page) => page.reference)
  const guides = pages.filter((page) => !page.reference && page.path !== '')

  it('fit 320px without scrolling sideways, every component page and guide', { timeout: 300_000 }, async (t) => {
    let { page } = await open(t, button, { width: 320 })
    for (let docsPage of [...guides, ...componentPages]) {
      await page.goto(href(docsPage.path))
      await page.locator('html[data-ready]').waitFor({ state: 'attached' })
      let overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      assert.equal(overflow, 0, `${docsPage.title} scrolls sideways by ${overflow}px`)
    }
  })

  it('run an example in its non-default state: the controlled switch says when it turns off', async (t) => {
    let { page } = await open(t, href('docs/components/switch/'))
    let controlled = example(page, 'SwitchControlled')

    await waitForText(controlled.getByRole('status'), 'Automatic payment is on.')
    await controlled.getByRole('switch', { name: 'Pay invoices automatically' }).click()
    await waitForText(controlled.getByRole('status'), 'Automatic payment is off.')
  })

  it('find a component by the name of one of its parts', async (t) => {
    let { page } = await open(t, href('docs/'))

    await page.keyboard.press('Control+k')
    let search = await searchReady(page)
    await page.keyboard.type('MenubarSubTrigger')
    await waitForText(search.getByRole('option', { selected: true }), 'Menubar')
    await page.keyboard.press('Enter')

    await waitForText(heading(page), 'Menubar')
    assert.equal(new URL(page.url()).pathname, href('docs/components/menubar/'))
  })

  it('link a part another component passes on to the page that documents it', async (t) => {
    let { page } = await open(t, href('docs/components/menubar/'))

    await page
      .getByRole('region', { name: 'Menubar parts from Dropdown Menu' })
      .getByRole('link', { name: 'DropdownMenuSubTrigger' })
      .click()
    await waitForText(heading(page), 'Dropdown Menu')
    assert.equal(new URL(page.url()).hash, '#api-dropdownmenusubtrigger')
    assert.ok(await page.locator('#api-dropdownmenusubtrigger').isVisible())
  })

  it('link the manual installation, which shows the configuration the CLI writes', async (t) => {
    let { page } = await open(t, href('docs/components/select/'))

    await page.getByRole('link', { name: 'manual installation' }).click()
    await waitForText(heading(page), 'Installation')
    assert.equal(new URL(page.url()).hash, '#manual')
    let configuration = page.locator('#components-json').locator('..')
    await waitForText(configuration, 'https://janhesters.github.io/remixcn/r/{name}.json')
    await waitForText(configuration, '"#remixcn/ui/*": "./app/ui/public/components/ui/*"')
  })

  it('read without JavaScript: install, usage, API, keys and credits show, and the examples stay still', async (t) => {
    let { page, departures } = await open(t, href('docs/components/select/'), { javaScript: false })

    for (let name of ['Installation', 'Usage', 'API reference', 'Keyboard and focus', 'Forms', 'Source and credits'])
      assert.ok(await page.getByRole('heading', { level: 2, name }).isVisible(), name)
    assert.ok(await page.getByRole('heading', { level: 3, name: 'SelectTrigger' }).isVisible())
    assert.ok(await page.getByText('npx remixcn add select field').first().isVisible())

    let examples = pages.find((candidate) => candidate.reference?.name === 'select')!.reference!.examples
    assert.equal(await page.getByText('This example runs with JavaScript.').count(), examples.length)
    let form = example(page, 'SelectForm')
    await clickWithMouse(page, form.getByRole('button', { name: 'Save', exact: true }))
    assert.deepEqual(departures, [])
  })
})

describe('accessibility', () => {
  for (let [label, options] of [
    ['wide and light', { width: 1280, colorScheme: 'light' }],
    ['wide and dark', { width: 1280, colorScheme: 'dark' }],
    ['narrow and dark', { width: 390, colorScheme: 'dark' }],
  ] as const) {
    it(`finds no WCAG 2.2 A or AA violations on the Button page, ${label}`, async (t) => {
      let { page } = await open(t, button, options)
      assert.deepEqual(await findAccessibilityViolations(page), [])
    })
  }

  for (let [path, options] of [
    ['docs/components/select/', { width: 1280, colorScheme: 'light' }],
    ['docs/components/combobox/', { width: 1280, colorScheme: 'dark' }],
    ['docs/components/menubar/', { width: 1280, colorScheme: 'light' }],
    ['docs/components/input-otp/', { width: 390, colorScheme: 'dark' }],
    ['docs/components/typography/', { width: 390, colorScheme: 'light' }],
    ['docs/installation/', { width: 1280, colorScheme: 'dark' }],
    ['docs/remix-components/', { width: 390, colorScheme: 'light' }],
  ] as const) {
    it(`finds none on ${path} at ${options.width}px, ${options.colorScheme}`, async (t) => {
      let { page } = await open(t, href(path), options)
      assert.deepEqual(await findAccessibilityViolations(page), [])
    })
  }

  it('finds none with the narrow menu and the search open', async (t) => {
    let { page } = await open(t, button, { width: 390 })

    await page.getByRole('button', { name: 'Menu' }).click()
    await page.getByRole('dialog', { name: 'Menu' }).waitFor()
    assert.deepEqual(await findAccessibilityViolations(page), [])
    await page.keyboard.press('Escape')
    await page.setViewportSize({ width: 768, height: 800 })

    await page.getByRole('button', { name: /Search the docs/ }).click()
    await page.getByRole('dialog', { name: 'Search the docs' }).waitFor()
    assert.deepEqual(await findAccessibilityViolations(page), [])
  })
})

function region(page: Page, name: string) {
  return page.getByRole('region', { name, exact: true })
}

function isFocused(locator: ReturnType<Page['locator']>) {
  return locator.evaluate((element) => element === document.activeElement)
}

/** Sends the invite form with made-up details, and waits for what it says it would send. */
async function sendInvite(page: Page) {
  let invite = region(page, 'Invite a teammate')
  await invite.getByLabel('Name', { exact: true }).fill('Ada Lovelace')
  await invite.getByLabel('Email', { exact: true }).fill('ada@northwind.example')
  await invite.getByRole('button', { name: 'Send invite' }).click()
  await waitForText(invite.getByRole('status'), 'Ada Lovelace would get an invite at ada@northwind.example.')
}

/** The transition durations, in seconds, of every element in the showcase. */
function showcaseTransitions(page: Page) {
  return page.locator('[data-docs-showcase]').evaluate((root) =>
    [root, ...root.querySelectorAll('*')].flatMap((element) =>
      getComputedStyle(element)
        .transitionDuration.split(',')
        .map((duration) => Number.parseFloat(duration)),
    ),
  )
}

/**
 * Types into the invite form, sends it and presses a toggle, all with the
 * real mouse and keyboard, as a reader would. A showcase that took any of it
 * would hold the text, press the toggle, or send the form to the page's URL.
 */
async function assertShowcaseStill(page: Page) {
  let invite = region(page, 'Invite a teammate')
  let italic = region(page, 'Format a note').getByRole('button', { name: 'Italic' })
  let before = page.url()

  for (let [label, value] of [
    ['Name', 'Ada Lovelace'],
    ['Email', 'ada@northwind.example'],
  ]) {
    await clickWithMouse(page, invite.getByLabel(label!, { exact: true }))
    await page.keyboard.type(value!)
    assert.equal(await invite.getByLabel(label!, { exact: true }).inputValue(), '')
  }
  await clickWithMouse(page, invite.getByRole('button', { name: 'Send invite' }))
  await clickWithMouse(page, italic)
  assert.equal(await italic.getAttribute('aria-pressed'), 'false')
  assert.equal(page.url(), before)
}

describe('the home page', () => {
  it('leads with the phrase and opens the components, the docs and GitHub from its links', async (t) => {
    let { page, problems } = await open(t, home)

    assert.equal(await heading(page).textContent(), 'shadcn components for Remix V3')
    let nav = page.getByRole('navigation', { name: 'Main' })
    assert.equal(
      await page.locator('[data-docs-header]').getByRole('link', { name: 'GitHub' }).getAttribute('href'),
      repository,
    )

    await page.locator('main').getByRole('link', { name: 'Browse components' }).click()
    await waitForText(heading(page), 'Components')
    assert.equal(new URL(page.url()).pathname, href('docs/components/'))

    await nav.getByRole('link', { name: 'Docs', exact: true }).click()
    await waitForText(heading(page), 'Introduction')
    await nav.getByRole('link', { name: 'Components', exact: true }).click()
    await waitForText(heading(page), 'Components')
    assert.equal(new URL(page.url()).pathname, href('docs/components/'))

    await page.locator('#docs-navigation').getByRole('link', { name: 'Introduction' }).click()
    await waitForText(heading(page), 'Introduction')
    await nav.getByRole('link', { name: 'Home' }).click()
    await waitForText(heading(page), 'shadcn components for Remix V3')
    await page.locator('main').getByRole('link', { name: 'Read the docs' }).click()
    await waitForText(heading(page), 'Introduction')
    assert.equal(new URL(page.url()).pathname, href('docs/'))
    assert.deepEqual(problems, [])
  })

  it('starts the content with its links and the copy button, each with a visible focus ring', async (t) => {
    let { page } = await open(t, home)

    await page.keyboard.press('Tab')
    await page.keyboard.press('Enter')
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'main-content')
    for (let name of ['Browse components', 'Read the docs', 'Copy the setup commands']) {
      await page.keyboard.press('Tab')
      let focused = page.locator(':focus')
      assert.equal((await focused.getAttribute('aria-label')) ?? (await focused.textContent())?.trim(), name)
      assert.ok(
        await focused.evaluate((element) => {
          let style = getComputedStyle(element)
          return element.matches(':focus-visible') && style.outlineStyle !== 'none' && style.outlineWidth === '2px'
        }),
        `${name} shows its focus ring`,
      )
    }
  })

  it('copies the setup commands', async (t) => {
    let { page } = await open(t, home)

    await page.getByRole('button', { name: 'Copy the setup commands' }).click()
    await waitForText(page.getByRole('status'), 'Copied the setup commands')
    assert.deepEqual(await page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites), [
      'npx remixcn init\nnpx remixcn add button',
    ])
  })

  it('says when the browser refuses to copy the setup commands', async (t) => {
    let { page } = await open(t, home, { clipboard: 'reject' })

    await page.getByRole('button', { name: 'Copy the setup commands' }).click()
    await waitForText(page.getByRole('status'), "Couldn't copy the setup commands")
  })

  it('checks the invite form natively, says what it would send, and stays on the page', async (t) => {
    let { page, departures } = await open(t, home)
    let failed = await suppressValidationMessages(page)
    let invite = region(page, 'Invite a teammate')
    let status = invite.getByRole('status')
    let name = invite.getByLabel('Name', { exact: true })
    let email = invite.getByLabel('Email', { exact: true })

    await invite.getByRole('button', { name: 'Send invite' }).click()
    assert.deepEqual(await failed(), ['name', 'email'])
    await name.fill('Ada Lovelace')
    await email.fill('not an email')
    await invite.getByRole('button', { name: 'Send invite' }).click()
    assert.deepEqual(await failed(), ['name', 'email', 'email'])
    assert.equal(await status.textContent(), '')

    await email.fill('ada@northwind.example')
    await invite.getByLabel('Make them an admin').check()
    await email.press('Enter')
    await waitForText(
      status,
      'Ada Lovelace would get an invite at ada@northwind.example, as an admin. Nothing was sent.',
    )
    assert.equal(page.url(), new URL(home, page.url()).href)

    await invite.getByRole('button', { name: 'Clear' }).click()
    assert.equal(await name.inputValue(), '')
    assert.equal(await invite.getByLabel('Make them an admin').isChecked(), false)
    await waitForText(invite.locator('[data-docs-showcase-status]:empty'), '')
    assert.deepEqual(departures, [])
  })

  it('switches the notification tabs with the keyboard, and each tab keeps its own choices', async (t) => {
    let { page } = await open(t, home)
    let card = region(page, 'Notifications')
    let summary = card.locator('[data-docs-showcase-summary]')
    let email = card.getByRole('tab', { name: 'Email' })
    let mobile = card.getByRole('tab', { name: 'Mobile' })

    await email.scrollIntoViewIfNeeded()
    await email.focus()
    await page.keyboard.press('ArrowRight')
    assert.ok(await isFocused(mobile))
    assert.equal(await mobile.getAttribute('aria-selected'), 'false')
    await page.keyboard.press('Enter')
    let panel = card.getByRole('tabpanel', { name: 'Mobile' })
    await panel.waitFor()
    assert.equal(await mobile.getAttribute('aria-selected'), 'true')

    await page.keyboard.press('Tab')
    assert.ok(await isFocused(panel.getByLabel('Someone mentions me')))
    await page.keyboard.press('Tab')
    await page.keyboard.press('Space')
    assert.ok(await panel.getByLabel('A teammate joins').isChecked())
    await waitForText(summary, 'On: 2 by email, 2 on mobile.')

    await email.click()
    let emailPanel = card.getByRole('tabpanel', { name: 'Email' })
    await emailPanel.waitFor()
    assert.deepEqual(
      await Promise.all(
        ['Someone mentions me', 'A teammate joins', 'The weekly summary is ready'].map((label) =>
          emailPanel.getByLabel(label).isChecked(),
        ),
      ),
      [true, false, true],
    )
  })

  it('formats the note with toggles from the mouse and the keyboard, and leaves browser shortcuts alone', async (t) => {
    let { page } = await open(t, home)
    let card = region(page, 'Format a note')
    let note = card.locator('[data-docs-showcase-note]')
    let bold = card.getByRole('button', { name: 'Bold' })
    let italic = card.getByRole('button', { name: 'Italic' })

    assert.equal(await bold.getAttribute('aria-pressed'), 'true')
    assert.equal(await note.evaluate((element) => getComputedStyle(element).fontWeight), '700')
    await bold.click()
    assert.equal(await bold.getAttribute('aria-pressed'), 'false')
    assert.equal(await note.evaluate((element) => getComputedStyle(element).fontWeight), '400')

    await italic.focus()
    await page.keyboard.press('Space')
    assert.equal(await italic.getAttribute('aria-pressed'), 'true')
    assert.equal(await note.evaluate((element) => getComputedStyle(element).fontStyle), 'italic')

    let sidebar = page.locator('#docs-navigation')
    assert.ok(await sidebar.isVisible())
    // Read after each press has gone everywhere, so a handler that stops it still shows a prevented default.
    await page.evaluate(() => {
      let presses: KeyboardEvent[] = []
      Object.assign(window, { shortcutPresses: presses })
      window.addEventListener(
        'keydown',
        (event) => {
          if ((event.ctrlKey || event.metaKey) && !['Control', 'Meta'].includes(event.key)) presses.push(event)
        },
        { capture: true },
      )
    })
    await bold.focus()
    for (let key of ['Control+b', 'Control+k', 'Control+i', 'Control+u', 'Meta+b', 'Meta+k']) {
      await page.keyboard.press(key)
    }
    assert.deepEqual(
      await page.evaluate(() =>
        (window as unknown as { shortcutPresses: KeyboardEvent[] }).shortcutPresses.map(
          (event) => `${event.metaKey ? 'Meta' : 'Control'}+${event.key}:${event.defaultPrevented}`,
        ),
      ),
      ['Control+b:false', 'Control+k:false', 'Control+i:false', 'Control+u:false', 'Meta+b:false', 'Meta+k:false'],
    )
    assert.ok(await sidebar.isVisible())
    assert.equal(await page.getByRole('dialog', { name: 'Search the docs' }).isVisible(), false)
    assert.equal(await bold.getAttribute('aria-pressed'), 'false')
    assert.equal(await italic.getAttribute('aria-pressed'), 'true')
  })

  it('keeps the showcase running when a page opens in place, the home page itself too', async (t) => {
    let { page, departures } = await open(t, home)
    let brand = page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Home' })

    await brand.click()
    await page.waitForURL((url) => url.pathname === home)
    await sendInvite(page)
    assert.equal(await page.locator('[data-docs-showcase-canvas]').getAttribute('inert'), null)

    await page.locator('#docs-navigation').getByRole('link', { name: 'CLI' }).click()
    await waitForText(heading(page), 'CLI')
    await brand.click()
    await waitForText(heading(page), 'shadcn components for Remix V3')
    await sendInvite(page)
    assert.deepEqual(departures, [])
  })

  for (let reducedMotion of ['reduce', 'no-preference'] as const) {
    it(`animates the showcase only without a request for less motion (${reducedMotion})`, async (t) => {
      let { page } = await open(t, home, { reducedMotion })

      await region(page, 'Notifications').getByRole('tab', { name: 'Mobile' }).click()
      await region(page, 'Format a note').getByRole('button', { name: 'Italic' }).click()
      let longest = Math.max(...(await showcaseTransitions(page)))
      if (reducedMotion === 'reduce') assert.equal(longest, 0)
      else assert.ok(longest > 0, 'the controls animate when motion is welcome')
    })
  }

  it('follows the device, then the theme the reader switches to', async (t) => {
    let { page } = await open(t, home, { colorScheme: 'dark' })
    let card = region(page, 'Invite a teammate')
    let colors = () =>
      card.evaluate((element) => {
        let style = getComputedStyle(element)
        return `${style.backgroundColor} ${style.color}`
      })

    let dark = await colors()
    await themeButton(page, 'light').click()
    let light = await colors()
    assert.notEqual(light, dark)
    await themeButton(page, 'dark').click()
    assert.equal(await colors(), dark)
  })

  it('keeps the Menu, GitHub and the theme in the narrow header, home, the docs and the components in the Menu', async (t) => {
    let { page } = await open(t, home, { width: 390 })
    let header = page.locator('[data-docs-header]')

    assert.ok(await header.getByRole('link', { name: 'GitHub' }).isVisible())
    assert.ok(await themeButton(page, 'dark').isVisible())
    assert.equal(await page.getByRole('navigation', { name: 'Main' }).isVisible(), false)
    assert.ok(await page.locator('main').getByRole('link', { name: 'Browse components' }).isVisible())
    assert.ok(await page.locator('main').getByRole('link', { name: 'Read the docs' }).isVisible())

    await header.getByRole('button', { name: 'Menu' }).click()
    let menu = page.getByRole('dialog', { name: 'Menu' })
    let first = await menu.getByRole('link').evaluateAll((links) => links.slice(0, 3).map((link) => link.textContent))
    assert.deepEqual(first, ['Home', 'Docs', 'Components'])
    await menu.getByRole('link', { name: 'Components' }).first().click()
    await waitForText(heading(page), 'Components')
  })

  for (let width of [1280, 390]) {
    it(`reads and links without JavaScript at ${width}px, and keeps the showcase still with a note`, async (t) => {
      let { page, departures } = await open(t, home, { width, javaScript: false })

      assert.equal(await heading(page).textContent(), 'shadcn components for Remix V3')
      assert.ok(await page.getByText('npx remixcn add button').first().isVisible())
      assert.ok(await page.getByText('The showcase runs with JavaScript.').isVisible())

      await assertShowcaseStill(page)

      await page.locator('main').getByRole('link', { name: 'Browse components' }).click()
      await waitForText(heading(page), 'Components')
      assert.equal(new URL(page.url()).pathname, href('docs/components/'))
      assert.equal(new URL(page.url()).search, '')
      assert.deepEqual(departures, [])
    })
  }

  it('keeps the showcase still and says so once its script is late', async (t) => {
    let { page, departures } = await open(t, home, { block: '**/showcase.tsx.js' })

    await page.getByText('The showcase runs with JavaScript.').waitFor({ timeout: 10_000 })
    await assertShowcaseStill(page)
    assert.deepEqual(departures, [])
  })

  for (let [label, options] of [
    ['wide and light', { width: 1280, colorScheme: 'light' }],
    ['wide and dark', { width: 1280, colorScheme: 'dark' }],
    ['narrow and dark', { width: 390, colorScheme: 'dark' }],
  ] as const) {
    it(`finds no WCAG 2.2 A or AA violations, ${label}`, async (t) => {
      let { page } = await open(t, home, options)
      assert.deepEqual(await findAccessibilityViolations(page), [])
    })
  }

  it('finds none after the showcase was used', async (t) => {
    let { page } = await open(t, home, { colorScheme: 'dark' })

    await sendInvite(page)
    await region(page, 'Notifications').getByRole('tab', { name: 'Mobile' }).click()
    await region(page, 'Format a note').getByRole('button', { name: 'Italic' }).click()
    assert.deepEqual(await findAccessibilityViolations(page), [])
  })
})
