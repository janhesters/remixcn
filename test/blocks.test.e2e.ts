// Drives the Sidebar blocks on the fixture's pages, as an app would serve
// them: every block on wide and narrow windows in both themes, the narrow
// sheet and the focus it gives back, collapsing with the trigger and the
// keyboard shortcut, nested menus and dropdown menus from the keyboard, each
// block's own interactions, and the server's HTML without JavaScript.
import type { BrowserContext } from 'playwright'
import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { afterAll, describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { blocks as catalogBlocks } from './fixtures/blocks/page.tsx'
import { createBlockExamples } from './fixtures/blocks/server.tsx'

interface OpenOptions {
  javaScript?: boolean
  width?: number
}

/**
 * The file's one fixture server, made on its first use. Its asset server
 * compiles each block's modules once, so the file's tests don't each compile
 * all 16 blocks again, which cost about a quarter of the file's time.
 */
let shared: ReturnType<typeof createBlockExamples> | undefined

/**
 * Opens the fixture at a block and waits until it hydrated. The navigation
 * waits for the document only, and hydration gets its own limit, as in
 * test/sidebar.test.e2e.ts.
 */
async function open(t: TestContext, path: string, { javaScript = true, width = 1280 }: OpenOptions = {}) {
  let examples = await (shared ??= createBlockExamples())

  let server = await createTestServer(examples.fetch)
  // Cleanups run in the order they're registered, and the server's close waits for every request a context still
  // holds, so close the context first. In CI, a test without JavaScript stalled in that close (#93, #198).
  let context: BrowserContext | undefined
  t.after(() => context?.close())
  let page = await t.serve(server)
  if (!javaScript) {
    context = await page.context().browser()!.newContext({ javaScriptEnabled: false, baseURL: server.baseUrl })
    page = await context.newPage()
  }
  let errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.setViewportSize({ width, height: 720 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await visit(page, path, javaScript)
  t.after(() => assert.deepEqual(errors, []))
  return page
}

type Page = Awaited<ReturnType<typeof open>>

async function visit(page: Page, path: string, javaScript = true) {
  await page.goto(path, { waitUntil: 'domcontentloaded' })
  if (javaScript) await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
}

const sidebar = '[data-slot="sidebar"]'

/** The trigger the page shows, in its header or its inset. */
function trigger(page: Page) {
  return page.locator('[data-slot="sidebar-trigger"]:visible').first()
}

/** The collapsible sidebar's state: the first sidebar that has one. */
function state(page: Page) {
  return page.locator(`${sidebar}[data-state]`).first().getAttribute('data-state')
}

async function isFocused(locator: ReturnType<Page['locator']>) {
  return locator.evaluate((element) => element === document.activeElement)
}

async function waitForFocus(locator: ReturnType<Page['locator']>) {
  await locator.evaluate(
    (element) =>
      new Promise<void>((resolve, reject) => {
        let started = performance.now()
        let check = () => {
          if (element === document.activeElement) resolve()
          else if (performance.now() - started > 5_000) reject(new Error('It never took focus'))
          else requestAnimationFrame(check)
        }
        check()
      }),
  )
}

const blocks = catalogBlocks.filter((block) => block.category === 'sidebar')

// Sidebar 13 is a sidebar inside a dialog, which no trigger opens.
const triggered = blocks.filter((block) => block.name !== 'sidebar-13')

describe('the Sidebar blocks', () => {
  afterAll(async () => {
    await (await shared)?.close()
  })

  // One test per block, so each stays well within the runner's 60-second limit on a slow machine. The theme
  // is only data-theme on <html>, as the fixture's ?theme= sets it, so each width loads once and flips it.
  for (let block of blocks) {
    it(`renders ${block.title} at 1280px and 390px in both themes, without an error or an accessibility violation`, async (t) => {
      let page = await open(t, `/${block.name}`)
      let found: string[] = []
      for (let width of [1280, 390]) {
        if (width !== 1280) {
          await page.setViewportSize({ width, height: 720 })
          await visit(page, `/${block.name}`)
        }
        let shown = await page.locator(`${sidebar}:visible`).count()
        // Narrow, every sidebar waits behind its trigger, apart from Sidebar 13's, which its dialog hides.
        if (width === 1280) assert.ok(shown > 0, `${block.name} shows a sidebar at ${width}px`)
        else assert.equal(shown, 0, `${block.name} hides its sidebar at ${width}px`)
        for (let theme of ['light', 'dark']) {
          await page.evaluate((value) => document.documentElement.setAttribute('data-theme', value), theme)
          for (let violation of await findAccessibilityViolations(page)) found.push(`${width}px ${theme}: ${violation}`)
        }
      }
      assert.deepEqual(found, [])
    })
  }

  it('opens every sidebar as a sheet on a narrow window, and gives focus back to its trigger when Escape closes it', async (t) => {
    let page = await open(t, `/${triggered[0]!.name}`, { width: 390 })
    for (let block of triggered) {
      await visit(page, `/${block.name}`)
      let button = trigger(page)
      await button.click()
      let sheet = page.getByRole('dialog')
      await sheet.waitFor()
      assert.equal(await sheet.getAttribute('data-slot'), 'sidebar', `${block.name} shows its sidebar in the sheet`)
      await page.keyboard.press('Escape')
      await sheet.waitFor({ state: 'hidden' })
      await waitForFocus(button)
    }
  })

  it('collapses and expands every sidebar with its trigger and Ctrl+B on a wide window', async (t) => {
    let page = await open(t, `/${triggered[0]!.name}`)
    for (let block of triggered) {
      await visit(page, `/${block.name}`)
      assert.equal(await state(page), 'expanded', block.name)
      await trigger(page).focus()
      await page.keyboard.press('Enter')
      await page.locator(`${sidebar}[data-state="collapsed"]`).first().waitFor({ state: 'attached' })
      await page.keyboard.press('ControlOrMeta+b')
      await page.locator(`${sidebar}[data-state="expanded"]`).first().waitFor({ state: 'attached' })
    }
  })

  it('lists the pages of Sidebar 03 under their sections, marks the current one, and reaches them in order from the keyboard', async (t) => {
    let page = await open(t, '/sidebar-03')
    let nav = page.getByRole('navigation', { name: 'Documentation' })
    let sections = nav.locator(':scope > ul > li > a')
    assert.deepEqual(await sections.allTextContents(), [
      'Getting Started',
      'Build Your Application',
      'API Reference',
      'Architecture',
      'Community',
    ])
    let build = nav.locator(':scope > ul > li').nth(1).getByRole('link')
    assert.equal(await build.count(), 13)
    let current = nav.getByRole('link', { name: 'Data Fetching' })
    assert.equal(await current.getAttribute('aria-current'), 'page')
    assert.equal(await nav.locator('[aria-current]').count(), 1)

    // Firefox also stops on the sidebar's scrolling content, which isn't a link, so only the links' order counts.
    await page.getByRole('link', { name: /^Documentation/ }).focus()
    let stops: string[] = []
    for (let index = 0; index < 8 && stops.at(-1) !== 'Data Fetching'; index++) {
      await page.keyboard.press('Tab')
      let stop = await page.evaluate(() => {
        let focused = document.activeElement
        return focused?.closest('a') ? focused.textContent : null
      })
      if (stop) stops.push(stop.trim())
    }
    assert.deepEqual(stops, [
      'Getting Started',
      'Installation',
      'Project Structure',
      'Build Your Application',
      'Routing',
      'Data Fetching',
    ])
    await waitForFocus(current)

    let inset = await page.getByRole('main').boundingBox()
    let toggle = await trigger(page).boundingBox()
    let here = await page.getByRole('main').getByRole('link', { name: 'Data Fetching' }).boundingBox()
    assert.ok(inset && toggle && here)
    assert.equal(toggle.x - inset.x, 12)
    assert.ok(
      Math.abs(toggle.y + toggle.height / 2 - (here.y + here.height / 2)) < 1,
      'the trigger and the breadcrumb share a row',
    )

    await page.setViewportSize({ width: 390, height: 720 })
    await page.getByRole('main').getByRole('link', { name: 'Build Your Application' }).waitFor({ state: 'hidden' })
    assert.ok(await page.getByRole('main').getByRole('link', { name: 'Data Fetching' }).isVisible())
  })

  it('collapses Sidebar 07 to its icons, whose names show as tooltips', async (t) => {
    let page = await open(t, '/sidebar-07')
    await page.getByRole('main').getByRole('button', { name: 'Toggle Sidebar' }).click()
    let collapsed = page.locator(`${sidebar}[data-state="collapsed"][data-collapsible="icon"]`)
    await collapsed.waitFor({ state: 'attached' })
    assert.ok(await collapsed.locator('summary', { hasText: 'Playground' }).isVisible())
    let box = await collapsed.locator('[data-slot="sidebar-container"]').boundingBox()
    assert.ok(box && box.width < 80, `the icon column is ${box?.width}px wide`)
  })

  // A block renders SidebarProvider with no props, as an app that installed it does, so this checks that the
  // registry's provider remembers the state itself, not only the docs examples (#435).
  it("remembers Sidebar 07's wide state across reloads in the sidebar_state cookie, as an installed app would", async (t) => {
    let page = await open(t, '/sidebar-07')
    let button = page.getByRole('main').getByRole('button', { name: 'Toggle Sidebar' })
    let saved = async () =>
      (await page.context().cookies()).filter((cookie) => cookie.name === 'sidebar_state').map((cookie) => cookie.value)

    assert.deepEqual(await saved(), [])
    await button.click()
    await page.locator(`${sidebar}[data-state="collapsed"]`).waitFor({ state: 'attached' })
    assert.deepEqual(await saved(), ['false'])

    await visit(page, '/sidebar-07')
    await page.locator(`${sidebar}[data-state="collapsed"][data-collapsible="icon"]`).waitFor({ state: 'attached' })
    assert.equal(await button.getAttribute('aria-expanded'), 'false')
    await button.click()
    await page.locator(`${sidebar}[data-state="expanded"]`).waitFor({ state: 'attached' })
    assert.deepEqual(await saved(), ['true'])

    await visit(page, '/sidebar-07')
    assert.equal(await state(page), 'expanded')
    assert.equal(await button.getAttribute('aria-expanded'), 'true')
  })

  it('opens nested menus from the keyboard, in Sidebar 07, 08 and the file tree of Sidebar 11', async (t) => {
    let page = await open(t, '/sidebar-07')
    let models = page.locator('summary', { hasText: 'Models' })
    await models.focus()
    await page.keyboard.press('Enter')
    let genesis = page.getByRole('link', { name: 'Genesis' })
    await genesis.waitFor()
    await page.keyboard.press('Tab')
    assert.ok(await isFocused(genesis))
    await models.focus()
    await page.keyboard.press('Enter')
    await genesis.waitFor({ state: 'hidden' })

    await visit(page, '/sidebar-08')
    let toggle = page.locator('summary', { hasText: 'Models pages' })
    await toggle.focus()
    await page.keyboard.press('Space')
    await page.getByRole('link', { name: 'Genesis' }).waitFor()

    await visit(page, '/sidebar-11')
    let lib = page.getByRole('button', { name: 'lib', exact: true })
    await lib.focus()
    await page.keyboard.press('Enter')
    await page.getByRole('button', { name: 'util.ts' }).waitFor()
  })

  it("opens and closes Sidebar 02's five sections by pointer and keyboard, its chevron turned down while open", async (t) => {
    let page = await open(t, '/sidebar-02')
    // A plain text field, as shadcn's, so typing shows no native clear button beside the text.
    assert.ok(await page.getByRole('textbox', { name: 'Search' }).isVisible())
    let sections = page.locator('[data-slot="sidebar-content"] button[aria-expanded]')
    assert.deepEqual(await sections.allTextContents(), [
      'Getting Started',
      'Build Your Application',
      'API Reference',
      'Architecture',
      'Community',
    ])
    let section = (name: string) => sections.filter({ hasText: name })
    let chevron = (name: string) =>
      section(name).evaluate((button) => getComputedStyle(button.querySelector('svg')!).rotate)
    for (let name of ['Getting Started', 'Community']) {
      assert.equal(await section(name).getAttribute('aria-expanded'), 'true', name)
      assert.equal(await chevron(name), '90deg', name)
    }

    await section('Getting Started').click()
    await page.getByRole('link', { name: 'Installation' }).waitFor({ state: 'hidden' })
    assert.equal(await section('Getting Started').getAttribute('aria-expanded'), 'false')
    assert.equal(await chevron('Getting Started'), 'none')

    await section('Community').focus()
    await page.keyboard.press('Enter')
    await page.getByRole('link', { name: 'Contribution Guide' }).waitFor({ state: 'hidden' })
    await page.keyboard.press('Space')
    let guide = page.getByRole('link', { name: 'Contribution Guide' })
    await guide.waitFor()
    await page.keyboard.press('Tab')
    assert.ok(await isFocused(guide))
  })

  it("opens and closes Sidebar 11's folders by pointer and keyboard, with shadcn's tree and file buttons", async (t) => {
    let page = await open(t, '/sidebar-11')
    let files = page.getByRole('list', { name: 'Files' })
    let folder = (name: string) => files.getByRole('button', { name, exact: true })
    // The first row of each item in the folder's open panel.
    let children = (name: string) =>
      folder(name).evaluate((button) =>
        [...button.nextElementSibling!.querySelectorAll(':scope > ul > li')].map((item) =>
          item.querySelector('button')!.textContent!.trim(),
        ),
      )
    let chevron = (name: string) =>
      folder(name).evaluate((button) => getComputedStyle(button.querySelector('svg')!).rotate)
    // As shadcn's, a folder is a button that says whether it's open, and components and ui start open.
    assert.equal(await folder('components').getAttribute('aria-expanded'), 'true')
    assert.equal(await folder('ui').getAttribute('aria-expanded'), 'true')
    assert.equal(await chevron('components'), '90deg')
    assert.equal(await folder('app').getAttribute('aria-expanded'), 'false')
    assert.equal(await chevron('app'), 'none')
    // A file is a button, and the open file says it's the current one.
    let button = files.getByRole('button', { name: 'button.tsx' })
    assert.equal(await button.getAttribute('aria-current'), 'true')
    assert.equal(await files.getByRole('link').count(), 0)

    // shadcn's tree holds only api in app, and api holds hello, page.tsx, layout.tsx and blog.
    await folder('app').click()
    await folder('api').click()
    assert.deepEqual(await children('app'), ['api'])
    assert.deepEqual(await children('api'), ['hello', 'page.tsx', 'layout.tsx', 'blog'])

    await folder('components').click()
    await button.waitFor({ state: 'hidden' })
    assert.equal(await folder('components').getAttribute('aria-expanded'), 'false')
    assert.ok(await isFocused(folder('components')))

    let lib = folder('lib')
    await lib.focus()
    await page.keyboard.press('Enter')
    let util = files.getByRole('button', { name: 'util.ts' })
    await util.waitFor()
    assert.equal(await chevron('lib'), '90deg')
    await page.keyboard.press('Space')
    await util.waitFor({ state: 'hidden' })
    assert.ok(await isFocused(lib))
  })

  it("keeps Sidebar 08's two-line rows and account menu as shadcn's block has them", async (t) => {
    let page = await open(t, '/sidebar-08')
    let height = async (locator: ReturnType<Page['locator']>) => {
      let found = await locator.boundingBox()
      assert.ok(found, `${locator} has a box`)
      return found.height
    }
    let user = page.getByRole('button', { name: 'AM Alex Morgan alex@example.com' })
    assert.equal(await height(page.getByRole('link', { name: 'Acme Inc Enterprise' }).getByText('Enterprise')), 16)
    assert.equal(await height(user.getByText('alex@example.com')), 16)

    await user.click()
    let menu = page.getByRole('menu')
    await menu.waitFor()
    let label = menu.locator('[data-slot="dropdown-menu-label"]')
    assert.equal(await label.evaluate((node) => getComputedStyle(node).fontSize), '14px')
    assert.equal(await height(label), 45.5, "the label is as tall as shadcn's")
    await page.keyboard.press('Escape')
    await menu.waitFor({ state: 'hidden' })

    await page.setViewportSize({ width: 390, height: 720 })
    await visit(page, '/sidebar-08')
    await trigger(page).click()
    await page.getByRole('dialog').waitFor()
    let row = page.getByRole('dialog').getByRole('button', { name: 'AM Alex Morgan alex@example.com' })
    await row.click()
    await menu.waitFor()
    let [rowBox, menuBox] = await Promise.all([row.boundingBox(), menu.boundingBox()])
    assert.ok(rowBox && menuBox)
    assert.equal(Math.round(menuBox.width), Math.round(rowBox.width), 'in the drawer, the menu is as wide as its row')
  })

  it('moves through a dropdown menu with the arrow keys, and gives focus back to its trigger', async (t) => {
    let page = await open(t, '/sidebar-07')
    let teams = page.getByRole('button', { name: 'Acme Inc Enterprise' })
    await teams.focus()
    await page.keyboard.press('Enter')
    let menu = page.getByRole('menu')
    await menu.waitFor()
    await page.keyboard.press('ArrowDown')
    let focused = () => page.evaluate(() => document.activeElement?.textContent?.trim() ?? '')
    let first = await focused()
    await page.keyboard.press('ArrowDown')
    assert.notEqual(await focused(), first)
    await page.keyboard.press('Escape')
    await menu.waitFor({ state: 'hidden' })
    await waitForFocus(teams)

    let user = page.getByRole('button', { name: 'AM Alex Morgan alex@example.com' })
    await user.click()
    await page.getByRole('menuitem', { name: 'Log out' }).waitFor()
    await page.keyboard.press('Escape')
    await waitForFocus(user)
  })

  it('switches the mail folder of Sidebar 09 from its icon column, and filters the unread mail', async (t) => {
    let page = await open(t, '/sidebar-09')
    let drafts = page.getByRole('button', { name: 'Drafts' })
    await drafts.click()
    await page.getByRole('heading', { level: 2, name: 'Drafts' }).waitFor()
    assert.equal(await drafts.getAttribute('aria-current'), 'true')

    await page.getByRole('button', { name: 'Inbox' }).click()
    let inbox = page.getByRole('region', { name: 'Inbox' }).getByRole('link')
    await inbox.first().waitFor()
    let all = await inbox.count()
    await page.getByRole('switch', { name: 'Unreads' }).click()
    await page.waitForFunction((count) => document.querySelectorAll('[role="region"] a').length < count, all)
    assert.ok((await inbox.count()) > 0)
  })

  it('opens the page actions of Sidebar 10 in a popover, and gives focus back to its button', async (t) => {
    let page = await open(t, '/sidebar-10')
    let actions = page.getByRole('button', { name: 'Page actions' })
    await actions.click()
    let popover = page.getByLabel('Page actions').and(page.locator(':popover-open'))
    await popover.waitFor()
    assert.ok(await popover.getByRole('button', { name: 'Copy Link' }).isVisible())
    await page.keyboard.press('Escape')
    await popover.waitFor({ state: 'hidden' })
    await waitForFocus(actions)
  })

  it('shows the settings of Sidebar 13 in a dialog, with its sidebar only on a wide window', async (t) => {
    let page = await open(t, '/sidebar-13')
    let dialog = page.getByRole('dialog', { name: 'Settings' })
    await dialog.waitFor()
    // As in shadcn's block, each section is a link to # and Messages & media stays the current one.
    let sections = dialog.getByRole('list', { name: 'Settings' }).getByRole('link')
    assert.equal(await sections.count(), 12)
    assert.equal(await dialog.getByRole('link', { name: 'Appearance' }).getAttribute('href'), '#')
    assert.deepEqual(await dialog.locator('[aria-current="page"]').allInnerTexts(), [
      'Messages & media',
      'Messages & media',
    ])

    // The dialog is shadcn's 500px tall, and its sidebar reaches the bottom edge.
    let box = await dialog.boundingBox()
    let column = await dialog.locator(sidebar).boundingBox()
    assert.ok(box && column)
    assert.equal(box.height, 500)
    assert.ok(column.y + column.height >= box.y + box.height - 1, `the sidebar ends at ${column.y + column.height}px`)

    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden' })
    let opener = page.getByRole('button', { name: 'Open Dialog' })
    await waitForFocus(opener)
    await opener.click()
    await dialog.waitFor()

    // Narrow, only the settings show, still 480px tall at the dialog's top.
    await page.setViewportSize({ width: 390, height: 720 })
    await page.waitForFunction(() => {
      let nav = document.querySelector('dialog [data-slot="sidebar"]')
      return nav && getComputedStyle(nav).display === 'none'
    })
    let main = await dialog.locator('main').boundingBox()
    let narrowBox = await dialog.boundingBox()
    assert.ok(main && narrowBox)
    assert.equal(main.height, 480)
    assert.equal(main.y, narrowBox.y + 1)
  })

  it('puts the sidebar of Sidebar 14 on the right, and of Sidebar 15 on both sides from 64rem', async (t) => {
    let page = await open(t, '/sidebar-14')
    let box = await page.locator(`${sidebar} [data-slot="sidebar-container"]`).boundingBox()
    assert.ok(box && box.x > 640, `the sidebar starts at ${box?.x}px`)

    await visit(page, '/sidebar-15')
    assert.equal(await page.locator(`${sidebar}:visible`).count(), 2)
    await page.setViewportSize({ width: 900, height: 720 })
    await page.waitForFunction(
      (selector) => [...document.querySelectorAll(selector)].filter((node) => node.checkVisibility()).length === 1,
      sidebar,
    )
  })

  it('keeps the sidebar of Sidebar 16 below its header, which stays at the top while the page scrolls', async (t) => {
    let page = await open(t, '/sidebar-16')
    let header = await page.locator('header').first().boundingBox()
    let column = await page.locator(`${sidebar} [data-slot="sidebar-container"]`).boundingBox()
    assert.ok(header && column)
    assert.ok(column.y >= header.y + header.height - 1, `the sidebar starts at ${column.y}px, under ${header.height}px`)

    // Narrow, the sidebar moves into its sheet, which can reset the scroll, so the page scrolls once it settled.
    await page.setViewportSize({ width: 390, height: 720 })
    await page.locator(`${sidebar}[data-mobile="true"]`).waitFor({ state: 'attached' })
    await page.locator(`${sidebar} [data-slot="sidebar-container"]`).waitFor({ state: 'detached' })
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    await page.evaluate(() => window.scrollTo(0, 400))
    await page.waitForFunction(() => window.scrollY >= 400)
    assert.equal((await page.locator('header').first().boundingBox())?.y, 0)
  })

  it("keeps Sidebar 16's header controls, two-line rows and account menu as shadcn's block has them", async (t) => {
    let page = await open(t, '/sidebar-16')
    let box = async (locator: ReturnType<Page['locator']>) => {
      let found = await locator.boundingBox()
      assert.ok(found, `${locator} has a box`)
      return found
    }
    let header = page.locator('header').first()
    let headerTrigger = header.getByRole('button', { name: 'Toggle Sidebar' })
    let toggle = await box(headerTrigger)
    assert.deepEqual([toggle.width, toggle.height], [32, 32], "the header's trigger is Base's 32px icon button")
    assert.deepEqual(
      await headerTrigger.locator('svg > *').evaluateAll((nodes) => nodes.map((node) => node.outerHTML)),
      ['<rect width="18" height="18" x="3" y="3" rx="2"></rect>', '<path d="M9 3v18"></path>'],
      "the header's trigger draws Lucide 0.474.0's PanelLeft, as shadcn's block does",
    )
    assert.ok(await header.getByRole('textbox', { name: 'Search' }).isVisible(), 'the search is a plain text field')
    let playground = page.getByRole('link', { name: 'Playground', exact: true })
    assert.equal(
      await playground.evaluate((node) => getComputedStyle(node).paddingInlineEnd),
      '32px',
      "a section's row leaves room for its toggle",
    )

    let user = page.getByRole('button', { name: 'AM Alex Morgan alex@example.com' })
    assert.equal(
      (await box(page.getByRole('link', { name: 'Acme Inc Enterprise' }).getByText('Enterprise'))).height,
      16,
    )
    assert.equal((await box(user.getByText('alex@example.com'))).height, 16)

    await user.click()
    let menu = page.getByRole('menu')
    await menu.waitFor()
    let label = menu.locator('[data-slot="dropdown-menu-label"]')
    assert.equal(await label.evaluate((node) => getComputedStyle(node).fontSize), '14px')
    assert.equal((await box(label)).height, 45.5, "the label is as tall as shadcn's")
    assert.equal(
      Math.round((await box(menu)).width),
      Math.round((await box(user)).width),
      'the menu is as wide as its row',
    )
    await page.keyboard.press('Escape')
    await menu.waitFor({ state: 'hidden' })

    await page.setViewportSize({ width: 390, height: 720 })
    await visit(page, '/sidebar-16')
    await trigger(page).click()
    await page.getByRole('dialog').waitFor()
    let row = page.getByRole('dialog').getByRole('button', { name: 'AM Alex Morgan alex@example.com' })
    await row.click()
    await menu.waitFor()
    assert.equal(
      Math.round((await box(menu)).width),
      Math.round((await box(row)).width),
      'in the drawer, the menu is as wide as its row',
    )
  })

  it('keeps the newsletter of Sidebar 06 on the page, and sends nothing before its script runs or without it', async (t) => {
    let page = await open(t, '/sidebar-06')
    let posts: string[] = []
    page.on('request', (request) => {
      if (request.method() !== 'GET') posts.push(`${request.method()} ${request.url()}`)
    })
    await page.getByRole('textbox', { name: 'Email' }).fill('reader@example.com')
    await page.getByRole('button', { name: 'Subscribe' }).click()
    await page.getByRole('status').getByText("Thanks! We'd send the news to reader@example.com.").waitFor()

    let still = await open(t, '/sidebar-06', { javaScript: false })
    still.on('request', (request) => {
      if (request.method() !== 'GET') posts.push(`${request.method()} ${request.url()}`)
    })
    let subscribe = still.getByRole('button', { name: 'Subscribe' })
    assert.ok(await subscribe.isDisabled(), 'the button waits for the script')
    let email = still.getByRole('textbox', { name: 'Email' })
    await email.fill('reader@example.com')
    await email.press('Enter')
    await subscribe.click({ force: true })
    // A submission would have started its request by now; the next visit shows none came before it.
    await visit(still, '/sidebar-07', false)
    assert.deepEqual(posts, [])
  })

  it('shows the sidebar and opens nested menus without JavaScript', async (t) => {
    let page = await open(t, '/sidebar-07', { javaScript: false })
    assert.ok(await page.locator(sidebar).first().isVisible())
    await page.locator('summary', { hasText: 'Models' }).click()
    assert.ok(await page.getByRole('link', { name: 'Genesis' }).isVisible())
  })
})
