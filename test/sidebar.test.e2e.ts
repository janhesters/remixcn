import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createSidebarExamples } from './fixtures/sidebar/server.tsx'

interface OpenOptions {
  /** `'off'` turns JavaScript off; `'never'` keeps it on but no script ever loads. */
  javaScript?: 'on' | 'off' | 'never'
  width?: number
  colorScheme?: 'light' | 'dark'
  reducedMotion?: 'reduce' | 'no-preference'
}

/**
 * Opens a page and waits until it hydrated. Firefox fires load only after the entry's top-level `await app.ready()`,
 * so waiting for load there would time hydration against the 10s navigation limit, and Chromium against the 5s action
 * limit. The navigation waits for the document, and hydration gets its own limit.
 */
async function visit(page: import('playwright').Page, path: string) {
  await page.goto(path, { waitUntil: 'domcontentloaded' })
  await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
}

// Pages open with reduced motion, so the sidebar moves at once and every read sees the final style.
async function open(
  t: TestContext,
  path: string,
  { javaScript = 'on', width = 1280, colorScheme = 'light', reducedMotion = 'reduce' }: OpenOptions = {},
) {
  let examples = await createSidebarExamples()
  t.after(() => void examples.close())

  let server = await createTestServer(examples.fetch)
  let page = await t.serve(server)
  if (javaScript === 'off') {
    let context = await page.context().browser()!.newContext({ javaScriptEnabled: false, baseURL: server.baseUrl })
    t.after(() => context.close())
    page = await context.newPage()
  }
  let errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  if (javaScript === 'never') {
    await page.route('**/assets/**', (route) =>
      route.request().resourceType() === 'script' ? route.abort() : route.continue(),
    )
  }
  await page.setViewportSize({ width, height: 720 })
  await page.emulateMedia({ colorScheme, reducedMotion })
  if (javaScript === 'on') await visit(page, path)
  else await page.goto(path)
  t.after(() => assert.deepEqual(errors, []))
  return { page, server }
}

type Page = Awaited<ReturnType<typeof open>>['page']

const sidebar = '[data-slot="sidebar"]'
const sheet = 'dialog[data-slot="sidebar"]'

function state(page: Page) {
  return page.locator(sidebar).first().getAttribute('data-state')
}

function waitState(page: Page, value: 'expanded' | 'collapsed') {
  return page.waitForFunction(
    ([selector, value]) => document.querySelector(selector!)?.getAttribute('data-state') === value,
    [sidebar, value],
    { timeout: 5000 },
  )
}

/** Waits until the element with this accessible text, or this selector, has focus. */
function waitFocused(page: Page, name: string) {
  return page.waitForFunction(
    (name) => {
      let active = document.activeElement
      if (!active || active === document.body) return false
      return active.matches(name) || active.textContent?.trim() === name || active.getAttribute('aria-label') === name
    },
    name,
    { timeout: 5000 },
  )
}

/** Whether the element shows on screen, inside the window. */
function onScreen(page: Page, selector: string) {
  return page
    .locator(selector)
    .first()
    .evaluate((element) => {
      let box = element.getBoundingClientRect()
      return (
        element.checkVisibility({ visibilityProperty: true }) && box.width > 0 && box.right > 0 && box.left < innerWidth
      )
    })
}

function box(page: Page, selector: string) {
  return page
    .locator(selector)
    .first()
    .evaluate((element) => {
      let { left, right, top, bottom } = element.getBoundingClientRect()
      return { left: Math.round(left), right: Math.round(right), top: Math.round(top), bottom: Math.round(bottom) }
    })
}

/** The sidebar_state cookies the browser holds for the page. */
async function stored(page: Page) {
  return (await page.context().cookies()).filter((cookie) => cookie.name === 'sidebar_state')
}

function scrollWidth(page: Page) {
  return page.evaluate(() => document.documentElement.scrollWidth)
}

describe('Sidebar examples', () => {
  it('keep their navigation without JavaScript at 320px, above the page, with the current page marked', async (t) => {
    let { page } = await open(t, '/docs', { javaScript: 'off', width: 320 })

    assert.ok(await onScreen(page, '[data-slot="sidebar-container"]'))
    assert.ok(!(await onScreen(page, '[data-sidebar="trigger"]')), 'the trigger shows, but nothing runs it')
    let nav = await box(page, '[data-slot="sidebar-container"]')
    let main = await box(page, 'main')
    assert.ok(nav.bottom <= main.top, 'the sidebar sits above the page')
    assert.equal(await scrollWidth(page), 320)

    await page.getByRole('link', { name: 'Caching' }).click()
    await page.waitForURL(/page=caching/)
    assert.equal(await page.locator('h1').textContent(), 'Caching')
    assert.equal(await page.getByRole('link', { name: 'Caching' }).getAttribute('aria-current'), 'page')
  })

  it('show a sidebar collapsed off canvas expanded without JavaScript, where nothing could open it', async (t) => {
    let { page } = await open(t, '/docs?open=false', { javaScript: 'off' })

    assert.equal(await state(page), 'collapsed')
    assert.ok(await onScreen(page, '[data-slot="sidebar-inner"]'))
    assert.ok(await page.getByRole('link', { name: 'Routing' }).isVisible())
  })

  it('show the parts above the page two seconds after a script that never loads, on a narrow screen', async (t) => {
    let { page } = await open(t, '/icons', { javaScript: 'never', width: 390 })

    assert.ok(!(await onScreen(page, '[data-slot="sidebar-inner"]')), 'the parts show before the fallback')
    assert.ok(await page.getByRole('heading', { name: 'Inbox' }).isVisible())
    await page.waitForFunction(
      () => document.querySelector('[data-slot="sidebar-inner"]')?.checkVisibility({ visibilityProperty: true }),
      undefined,
      { timeout: 4000 },
    )
    assert.ok(await page.getByRole('link', { name: 'Invoices' }).isVisible())
    assert.equal(await scrollWidth(page), 390)
  })

  it('toggle on a wide screen with the trigger, the rail and Ctrl+B, and keep Tab out of a sidebar off the screen', async (t) => {
    let { page } = await open(t, '/docs')
    let trigger = page.locator('[data-sidebar="trigger"]')

    assert.equal(await trigger.getAttribute('aria-expanded'), 'true')
    await trigger.click()
    await waitState(page, 'collapsed')
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
    assert.ok(!(await onScreen(page, '[data-slot="sidebar-inner"]')))

    // Tab from the trigger reaches the page, never the links off the screen.
    await trigger.focus()
    for (let step = 0; step < 3; step++) {
      await page.keyboard.press('Tab')
      assert.ok(
        await page.evaluate(() => !document.activeElement?.closest('[data-slot="sidebar"]')),
        `Tab ${step + 1} reached the hidden sidebar`,
      )
    }

    await page.keyboard.press('ControlOrMeta+b')
    await waitState(page, 'expanded')
    await page.locator('[data-slot="sidebar-rail"]').click()
    await waitState(page, 'collapsed')
    // The rail stays on the screen's edge, so a click there opens the sidebar again.
    assert.ok(await onScreen(page, '[data-slot="sidebar-rail"]'))
    await page.locator('[data-slot="sidebar-rail"]').click()
    await waitState(page, 'expanded')
  })

  it('move focus from a link of a sidebar that slides away to the trigger', async (t) => {
    let { page } = await open(t, '/docs')

    await page.getByRole('link', { name: 'Routing' }).focus()
    await page.keyboard.press('ControlOrMeta+b')
    await waitState(page, 'collapsed')
    await waitFocused(page, 'Toggle Sidebar')
  })

  it('collapse to icons whose labels show in tooltips on hover and keyboard focus', async (t) => {
    let { page } = await open(t, '/icons')

    await page.keyboard.press('ControlOrMeta+b')
    await waitState(page, 'collapsed')
    let rail = await box(page, '[data-slot="sidebar-container"]')
    assert.ok(rail.right - rail.left <= 49, `the icon column is ${rail.right - rail.left}px wide`)
    assert.ok(!(await page.locator('[data-slot="sidebar-menu-badge"]').isVisible()))
    assert.ok(!(await page.locator('[data-slot="sidebar-group-action"]').isVisible()))

    await page.getByRole('link', { name: 'Invoices' }).hover()
    let tip = page.locator('[data-slot="tooltip-content"]:popover-open')
    await tip.waitFor()
    assert.equal(await tip.textContent(), 'Invoices')
    let row = await box(page, '[data-slot="sidebar-menu-button"][href="?page=invoices"]')
    assert.ok((await box(page, '[data-slot="tooltip-content"]:popover-open')).left >= row.right)

    await page.mouse.move(700, 600)
    await page.getByRole('link', { name: 'Customers' }).focus()
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Tab')
    await page.waitForFunction(
      () => document.querySelector('[data-slot="tooltip-content"]:popover-open')?.textContent === 'Customers',
      undefined,
      { timeout: 5000 },
    )

    await page.keyboard.press('ControlOrMeta+b')
    await waitState(page, 'expanded')
    await page.getByRole('link', { name: 'Reports' }).hover()
    await page.waitForTimeout(300)
    assert.equal(await page.locator('[data-slot="tooltip-content"]:popover-open').count(), 0)
  })

  it('add and remove menu items, with focus on the row that takes the removed one’s place', async (t) => {
    let { page } = await open(t, '/icons')

    await page.getByRole('button', { name: 'Add project' }).click()
    await page.getByRole('link', { name: 'Project 4' }).waitFor()
    await page.getByRole('status').filter({ hasText: 'Added Project 4.' }).waitFor({ state: 'attached' })

    await page.getByRole('link', { name: 'Borealis' }).hover()
    assert.ok(await page.getByRole('button', { name: 'Remove Borealis' }).isVisible())
    await page.getByRole('button', { name: 'Remove Borealis' }).click()
    await page.getByRole('link', { name: 'Borealis' }).waitFor({ state: 'detached' })
    await waitFocused(page, 'Cygnus')

    for (let name of ['Atlas', 'Cygnus', 'Project 4']) {
      await page.getByRole('link', { name }).focus()
      await page.keyboard.press('Tab')
      await page.getByRole('button', { name: `Remove ${name}` }).press('Enter')
      await page.getByRole('link', { name }).waitFor({ state: 'detached' })
    }
    await waitFocused(page, 'Add project')
  })

  it('name each added project anew after any mix of additions and removals', async (t) => {
    let { page } = await open(t, '/icons')
    let add = () => page.getByRole('button', { name: 'Add project' }).click({ timeout: 5000 })
    let remove = (name: string) =>
      page.getByRole('button', { name: `Remove ${name}`, exact: true }).dispatchEvent('click', {}, { timeout: 5000 })
    let projects = () =>
      page.locator('[aria-labelledby="northwind-projects"] [data-slot="sidebar-menu-button"]').allTextContents()

    await add()
    await add()
    await remove('Atlas')
    await add()
    await remove('Borealis')
    await remove('Cygnus')
    await add()

    await page.getByRole('status').filter({ hasText: 'Added Project 7.' }).waitFor({ state: 'attached', timeout: 5000 })
    assert.deepEqual(await projects(), ['Project 4', 'Project 5', 'Project 6', 'Project 7'])
  })

  it('open a modal sheet on a narrow screen that keeps Tab inside, and Escape returns focus to the trigger', async (t) => {
    let { page } = await open(t, '/docs', { width: 390 })
    let trigger = page.getByRole('button', { name: 'Toggle Sidebar' })

    assert.equal(await page.locator('[data-slot="sidebar-container"]').count(), 0)
    assert.equal(await trigger.getAttribute('aria-haspopup'), 'dialog')
    await trigger.click()
    await page.locator(`${sheet}[open]`).waitFor()
    assert.ok(await page.locator(sheet).evaluate((dialog) => dialog.matches(':modal')))
    assert.equal(await page.getByRole('dialog', { name: 'Sidebar' }).count(), 1)
    await page.waitForFunction((selector) => document.querySelector(selector)?.contains(document.activeElement), sheet)

    await page.keyboard.press('Shift+Tab')
    assert.ok(
      await page.evaluate((selector) => document.querySelector(selector)?.contains(document.activeElement), sheet),
    )
    let box = await page.locator(sheet).boundingBox()
    assert.ok(box && box.width <= 288 && box.x === 0, `the sheet is ${box?.width}px wide at ${box?.x}`)

    await page.keyboard.press('Escape')
    await page.locator(`${sheet}:not([open])`).waitFor({ state: 'attached' })
    await waitFocused(page, 'Toggle Sidebar')
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
  })

  for (let { path, side } of [
    { path: '/docs', side: 'left' },
    { path: '/floating', side: 'right' },
  ] as const) {
    it(`close the ${side} sheet with a press around its inner edge, but leave the rows inside their presses`, async (t) => {
      let { page } = await open(t, path, { width: 718 })
      let trigger = page.locator('[data-sidebar="trigger"]')
      let edge = async () => {
        await trigger.click()
        await page.locator(`${sheet}[open]`).waitFor()
        let found = await box(page, sheet)
        return side === 'left' ? found.right : found.left
      }
      // How far inside the sheet each press lands. The rail reaches 9px in, up to the border's 1px and half its width.
      let inward = side === 'left' ? -1 : 1
      for (let inside of [-4, 1, 8]) {
        let x = (await edge()) + inward * inside
        assert.equal(
          await page.evaluate((x) => document.elementFromPoint(x, 300)?.getAttribute('aria-label'), x),
          'Toggle Sidebar',
          `${inside}px inside`,
        )
        await page.mouse.click(x, 300)
        await page.locator(`${sheet}:not([open])`).waitFor({ state: 'attached' })
      }
      let row = (await edge()) + inward * 10
      assert.ok(
        await page.evaluate((x) => !document.elementFromPoint(x, 300)?.closest('[data-sidebar="rail"]'), row),
        'the rail ends 9px inside',
      )
      assert.equal(await page.locator(`${sheet} [data-sidebar="rail"]`).getAttribute('tabindex'), '-1')
    })
  }

  it('leave the rail out below 40rem, where the page has too little room beside the sheet', async (t) => {
    let { page } = await open(t, '/docs', { width: 390 })
    await page.locator('[data-sidebar="trigger"]').click()
    await page.locator(`${sheet}[open]`).waitFor()
    assert.equal(await page.locator('[data-sidebar="rail"]').isVisible(), false)
  })

  it('leave no gap between two rows that a press could miss', async (t) => {
    let { page } = await open(t, '/docs')
    let rows = await page.locator('[data-sidebar="menu"]').evaluateAll((menus) =>
      menus
        .map((menu) => [...menu.querySelectorAll(':scope > li')].map((item) => item.getBoundingClientRect()))
        .find((items) => items.length > 1)!
        .slice(0, 2)
        .map(({ top, bottom, left }) => ({ top, bottom, left })),
    )
    assert.equal(rows[1]!.top, rows[0]!.bottom)
    for (let y of [rows[0]!.bottom - 0.5, rows[1]!.top + 0.5]) {
      let hit = await page.evaluate(
        ([x, y]) => !!document.elementFromPoint(x!, y!)?.closest('a, button, summary'),
        [rows[0]!.left + 20, y],
      )
      assert.ok(hit, `a press at ${y}px reaches a row`)
    }
  })

  it("set a submenu 15px in with its links 10px past its line, mirrored in right-to-left text, as shadcn's", async (t) => {
    let { page } = await open(t, '/demo')
    let inset = () =>
      page
        .locator('[data-sidebar="menu-sub"]')
        .first()
        .evaluate((list) => {
          let rtl = getComputedStyle(list).direction === 'rtl'
          let item = list.closest('[data-sidebar="menu-item"]')!.getBoundingClientRect()
          let sub = list.getBoundingClientRect()
          let link = list.querySelector('a')!.getBoundingClientRect()
          return rtl ? [item.right - sub.right, sub.right - link.right] : [sub.left - item.left, link.left - sub.left]
        })
    assert.deepEqual(await inset(), [15, 10])
    await visit(page, '/demo?dir=rtl')
    assert.deepEqual(await inset(), [15, 10])
  })

  it("show ⌘1 to ⌘3 beside the demo's teams, and say which team is picked", async (t) => {
    let { page } = await open(t, '/demo')
    await page.getByRole('button', { name: /Acme Inc/ }).click()
    let teams = page.getByRole('menuitemradio')
    await teams.first().waitFor()
    let read = () =>
      teams.evaluateAll((items) => items.map((item) => [item.textContent?.trim(), item.getAttribute('aria-checked')]))
    assert.deepEqual(await read(), [
      ['Acme Inc⌘1', 'true'],
      ['Acme Corp.⌘2', 'false'],
      ['Evil Corp.⌘3', 'false'],
    ])
    await teams.nth(1).click()
    await page.getByRole('button', { name: /Acme Corp\./ }).click()
    assert.deepEqual(
      (await read()).map(([, checked]) => checked),
      ['false', 'true', 'false'],
    )
  })

  it('close the sheet as a link in it navigates in place, and mark the new page', async (t) => {
    let { page } = await open(t, '/docs', { width: 390 })

    await page.getByRole('button', { name: 'Toggle Sidebar' }).click()
    await page.locator(`${sheet}[open]`).waitFor()
    await page.getByRole('link', { name: 'Caching' }).click()

    await page.getByRole('heading', { name: 'Caching' }).waitFor()
    await page.locator(`${sheet}:not([open])`).waitFor({ state: 'attached' })
    assert.ok(await page.evaluate(() => !document.querySelector('[inert]')))
    await page.locator('[data-sidebar="trigger"]').click()
    await page.locator(`${sheet}[open]`).waitFor()
    assert.equal(await page.getByRole('link', { name: 'Caching' }).getAttribute('aria-current'), 'page')
  })

  it("fetch a page's link ahead on hover, as its data-rmx-prefetch asks, without leaving the page", async (t) => {
    let { page } = await open(t, '/icons')
    let link = page.getByRole('link', { name: 'Customers' })
    assert.equal(await link.getAttribute('data-rmx-prefetch'), 'intent')

    let fetched = page.waitForRequest((request) => new URL(request.url()).search === '?page=customers', {
      timeout: 5000,
    })
    await link.hover()
    await fetched
    assert.equal(new URL(page.url()).search, '')

    await link.click()
    await page.waitForURL('**/icons?page=customers')
    await page.locator('[data-sidebar="menu-button"][aria-current="page"]', { hasText: 'Customers' }).waitFor()
  })

  it('move between the column and the sheet as the window resizes, keeping focus on the trigger', async (t) => {
    let { page } = await open(t, '/icons')

    await page.getByRole('link', { name: 'Reports' }).focus()
    await page.evaluate((selector) => {
      let added: Element[] = []
      Reflect.set(window, 'addedSheets', added)
      new MutationObserver((records) => {
        for (let record of records) {
          for (let node of record.addedNodes) {
            if (node instanceof Element)
              added.push(...(node.matches(selector) ? [node] : node.querySelectorAll(selector)))
          }
        }
      }).observe(document.body, { childList: true, subtree: true })
    }, sheet)
    await page.setViewportSize({ width: 390, height: 720 })
    await page.locator(sheet).waitFor({ state: 'attached' })
    await waitFocused(page, 'Toggle Sidebar')
    // The sheet mounts once, where it renders, rather than in place and then again in its destination.
    assert.deepEqual(
      await page.evaluate((selector) => {
        let added = Reflect.get(window, 'addedSheets') as Element[]
        return [added.length, added[0] === document.querySelector(selector), added[0]?.isConnected]
      }, sheet),
      [1, true, true],
    )

    await page.keyboard.press('Enter')
    await page.locator(`${sheet}[open]`).waitFor()
    await page.setViewportSize({ width: 1280, height: 720 })
    await page.locator(sheet).waitFor({ state: 'detached' })
    await waitFocused(page, 'Toggle Sidebar')
    assert.equal(await state(page), 'expanded')
    assert.ok(
      await page.evaluate(
        () => !document.querySelector('[inert]') && getComputedStyle(document.body).overflow !== 'hidden',
      ),
    )
  })

  it('sit on their side in either direction, with the page beside them', async (t) => {
    let { page } = await open(t, '/floating')
    let right = await box(page, '[data-slot="sidebar-container"]')
    let main = await box(page, 'main')
    assert.equal(right.right, 1280)
    assert.ok(main.right <= right.left, 'the page runs under a right sidebar')
    // The panel in the trigger's icon sits on the right too.
    assert.match(
      await page
        .locator('[data-sidebar="trigger"]')
        .evaluate((trigger) => getComputedStyle(trigger, '::before').transform),
      /matrix\(-1/,
    )

    await visit(page, '/docs?dir=rtl')
    let left = await box(page, '[data-slot="sidebar-container"]')
    let rtlMain = await box(page, 'main')
    assert.equal(left.left, 0)
    assert.ok(rtlMain.left >= left.right, 'the page runs under a left sidebar in right-to-left text')
    assert.equal(
      await page
        .locator('[data-slot="sidebar-menu-button"]')
        .nth(1)
        .evaluate((row) => getComputedStyle(row).textAlign),
      'start',
    )
  })

  it('give the inset variant a rounded page beside the sidebar', async (t) => {
    let { page } = await open(t, '/inset')
    let main = page.locator('main')

    assert.equal(await main.evaluate((element) => getComputedStyle(element).marginLeft), '0px')
    assert.notEqual(await main.evaluate((element) => getComputedStyle(element).borderTopLeftRadius), '0px')
    await page.keyboard.press('ControlOrMeta+b')
    await waitState(page, 'collapsed')
    assert.equal(await main.evaluate((element) => getComputedStyle(element).marginLeft), '8px')
  })

  it('follow a controlled state, with the shortcut off', async (t) => {
    let { page } = await open(t, '/controlled')
    let status = page.getByRole('status')

    await page.keyboard.press('ControlOrMeta+b')
    await page.waitForTimeout(200)
    assert.equal(await state(page), 'expanded')
    assert.equal(
      await page
        .locator('[data-slot="sidebar-container"]')
        .evaluate((element) => element.getBoundingClientRect().width),
      320,
    )

    await page.getByLabel('Show sidebar').click()
    await waitState(page, 'collapsed')
    assert.match((await status.textContent()) ?? '', /collapsed, changed by switch/)
    await page.locator('[data-sidebar="trigger"]').click()
    await waitState(page, 'expanded')
    assert.match((await status.textContent()) ?? '', /expanded, changed by trigger-press/)
    assert.ok(await page.getByLabel('Show sidebar').isChecked())
  })

  it("remember the wide state across reloads in shadcn's sidebar_state cookie, for seven days on the whole site", async (t) => {
    let { page } = await open(t, '/docs')
    let trigger = page.locator('[data-sidebar="trigger"]')

    assert.deepEqual(await stored(page), [])
    await trigger.click()
    await waitState(page, 'collapsed')
    let [cookie] = await stored(page)
    assert.equal(cookie?.value, 'false')
    assert.equal(cookie?.path, '/')
    let lifetime = cookie!.expires - Date.now() / 1000
    assert.ok(Math.abs(lifetime - 604_800) < 60, `the cookie lasts ${lifetime}s`)

    await visit(page, '/docs')
    await waitState(page, 'collapsed')
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
    assert.ok(!(await onScreen(page, '[data-slot="sidebar-inner"]')), 'the collapsed sidebar shows')

    await trigger.click()
    await waitState(page, 'expanded')
    assert.equal((await stored(page))[0]?.value, 'true')
    await visit(page, '/docs?open=false')
    await waitState(page, 'expanded')
    assert.equal(await trigger.getAttribute('aria-expanded'), 'true')
    assert.ok(await onScreen(page, '[data-slot="sidebar-inner"]'))
  })

  it("show a restored state at once, without sliding from the server's", async (t) => {
    let { page, server } = await open(t, '/docs', { reducedMotion: 'no-preference' })
    await page.context().addCookies([{ name: 'sidebar_state', value: 'false', url: server.baseUrl }])
    await page.goto('/docs', { waitUntil: 'domcontentloaded' })

    let restored = await page.waitForFunction(
      (selector) => {
        let root = document.querySelector(selector)
        if (root?.getAttribute('data-state') !== 'collapsed') return false
        let container = root.querySelector('[data-slot="sidebar-container"]')!
        return {
          offScreen: container.getBoundingClientRect().right <= 0,
          sliding: document
            .getAnimations()
            .filter((animation) => animation instanceof CSSTransition)
            .map((animation) => (animation as CSSTransition).transitionProperty),
        }
      },
      sidebar,
      { timeout: 30_000, polling: 'raf' },
    )
    let seen = await restored.jsonValue()
    assert.deepEqual(seen, { offScreen: true, sliding: [] }, JSON.stringify(seen))
    await page.locator('[data-slot="sidebar-wrapper"]:not([data-restoring])').waitFor({ state: 'attached' })
    assert.deepEqual(
      await page.evaluate(
        () => document.getAnimations().filter((animation) => animation instanceof CSSTransition).length,
      ),
      0,
      'a part slid once the restore ended',
    )
  })

  it('start from defaultOpen without a valid cookie, and keep toggling when the browser blocks cookies', async (t) => {
    let { page, server } = await open(t, '/docs?open=false')
    await waitState(page, 'collapsed')

    await page.context().addCookies([{ name: 'sidebar_state', value: 'maybe', url: server.baseUrl }])
    await visit(page, '/docs')
    assert.equal(await state(page), 'expanded')
    await visit(page, '/docs?open=false')
    assert.equal(await state(page), 'collapsed')
    assert.equal((await stored(page))[0]?.value, 'maybe', 'starting wrote the cookie')

    await page.context().clearCookies()
    await page.addInitScript(() => {
      let blocked = () => {
        throw new DOMException('Cookies are blocked', 'SecurityError')
      }
      Object.defineProperty(document, 'cookie', { configurable: true, get: blocked, set: blocked })
    })
    await visit(page, '/docs')
    let trigger = page.locator('[data-sidebar="trigger"]')
    await trigger.click()
    await waitState(page, 'collapsed')
    await page.keyboard.press('ControlOrMeta+b')
    await waitState(page, 'expanded')
    await trigger.click()
    await waitState(page, 'collapsed')
    await visit(page, '/docs')
    assert.equal(await state(page), 'expanded')
    assert.deepEqual(await stored(page), [])
  })

  it('save a controlled state only when a request takes effect, never a change the page makes itself', async (t) => {
    let { page, server } = await open(t, '/controlled')

    await page.getByLabel('Show sidebar').click()
    await waitState(page, 'collapsed')
    assert.deepEqual(await stored(page), [], 'the page’s own switch saved the state')

    await page.locator('[data-sidebar="trigger"]').click()
    await waitState(page, 'expanded')
    assert.equal((await stored(page))[0]?.value, 'true')

    // The caller's open stays authoritative over a cookie that says otherwise.
    await page.context().addCookies([{ name: 'sidebar_state', value: 'false', url: server.baseUrl }])
    await visit(page, '/controlled')
    // The trigger says aria-expanded once the provider runs, after it read the cookie.
    await page.locator('[data-sidebar="trigger"][aria-expanded="true"]').waitFor({ state: 'attached' })
    assert.equal(await state(page), 'expanded')
  })

  it('close the sheet on a reload, and leave the wide state as it was saved', async (t) => {
    let { page, server } = await open(t, '/docs', { width: 390 })
    await page.context().addCookies([{ name: 'sidebar_state', value: 'false', url: server.baseUrl }])
    await visit(page, '/docs')

    await page.locator('[data-sidebar="trigger"]').click()
    await page.locator(`${sheet}[open]`).waitFor()
    await page.keyboard.press('Escape')
    await page.locator(`${sheet}:not([open])`).waitFor({ state: 'attached' })
    await page.locator('[data-sidebar="trigger"]').click()
    await page.locator(`${sheet}[open]`).waitFor()

    await visit(page, '/docs')
    await page.locator(sheet).waitFor({ state: 'attached' })
    assert.ok(!(await page.locator(sheet).evaluate((dialog: HTMLDialogElement) => dialog.open)), 'the sheet reopened')
    assert.equal(await page.locator('[data-sidebar="trigger"]').getAttribute('aria-expanded'), 'false')
    assert.equal((await stored(page))[0]?.value, 'false')

    await page.setViewportSize({ width: 1280, height: 720 })
    await waitState(page, 'collapsed')
  })

  for (let width of [1280, 320]) {
    it(`keep the navigation reachable without JavaScript at ${width}px when a collapsed state is saved`, async (t) => {
      let { page, server } = await open(t, '/docs', { javaScript: 'off', width })
      await page.context().addCookies([{ name: 'sidebar_state', value: 'false', url: server.baseUrl }])

      // A server that renders each request passes the cookie on as defaultOpen, as ?open=false does here.
      for (let path of ['/docs', '/docs?open=false']) {
        await page.goto(path)
        assert.ok(await onScreen(page, '[data-slot="sidebar-inner"]'), `${path}: the links hide`)
        assert.ok(await page.getByRole('link', { name: 'Routing' }).isVisible(), path)
        assert.equal(await scrollWidth(page), width, path)
      }
      await page.getByRole('link', { name: 'Caching' }).click()
      await page.waitForURL(/page=caching/)
      assert.equal(await page.locator('h1').textContent(), 'Caching')
    })
  }

  it('animate only without reduced motion, and draw the current row and focus in forced colors', async (t) => {
    let { page } = await open(t, '/docs', { reducedMotion: 'no-preference' })
    let container = page.locator('[data-slot="sidebar-container"]')

    assert.equal(await container.evaluate((element) => getComputedStyle(element).transitionDuration), '0.2s')
    await page.emulateMedia({ reducedMotion: 'reduce' })
    assert.equal(await container.evaluate((element) => getComputedStyle(element).transitionDuration), '0s')

    await page.emulateMedia({ forcedColors: 'active' })
    let current = page.locator('[aria-current="page"]')
    assert.equal(await current.evaluate((element) => getComputedStyle(element).outlineStyle), 'solid')
    await page.getByRole('link', { name: 'Routing' }).focus()
    await page.keyboard.press('Tab')
    await page.keyboard.press('Shift+Tab')
    assert.equal(await page.evaluate(() => getComputedStyle(document.activeElement!).outlineWidth), '2px')
  })

  for (let path of ['/demo', '/docs', '/icons', '/floating', '/inset', '/controlled', '/settings']) {
    it(`reflow ${path} to a 320px wide window without scrolling sideways, also with text at 200%`, async (t) => {
      let { page } = await open(t, path, { width: 320 })

      for (let fontSize of ['', '32px']) {
        await page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)
        let trigger = page.locator('[data-sidebar="trigger"]')
        if ((await trigger.count()) > 0) {
          await trigger.click()
          await page.locator(`${sheet}[open]`).waitFor()
          let sheetWidth = await page.locator(sheet).evaluate((dialog) => dialog.scrollWidth - dialog.clientWidth)
          assert.equal(sheetWidth, 0, `${path} at ${fontSize || 'the default size'}: the sheet scrolls sideways`)
          await page.keyboard.press('Escape')
          await page.locator(`${sheet}:not([open])`).waitFor({ state: 'attached' })
        }
        let { width, overflowing } = await page.evaluate(() => ({
          width: document.documentElement.scrollWidth,
          overflowing: [...document.body.querySelectorAll('*')]
            .filter((element) => element.getBoundingClientRect().right > innerWidth)
            .map((element) => `${element.localName}: ${element.textContent?.trim().slice(0, 40)}`)
            .at(-1),
        }))
        assert.equal(width, 320, `${path}, root font size ${fontSize || 'default'}: ${width}px, ${overflowing}`)
      }
    })
  }

  for (let colorScheme of ['light', 'dark'] as const) {
    it(`pass axe-core's WCAG 2.2 A and AA rules in the ${colorScheme} theme, expanded, collapsed and as a sheet`, async (t) => {
      let { page } = await open(t, '/icons', { colorScheme })
      let check = async (label: string) => {
        let violations = await findAccessibilityViolations(page)
        assert.deepEqual(violations, [], `${label}: ${violations.join('\n')}`)
      }

      for (let path of ['/demo', '/docs', '/floating', '/inset', '/controlled', '/settings']) {
        await visit(page, path)
        await check(path)
      }
      await visit(page, '/icons')
      await check('expanded')
      await page.keyboard.press('ControlOrMeta+b')
      await waitState(page, 'collapsed')
      await page.getByRole('link', { name: 'Invoices' }).hover()
      await page.locator('[data-slot="tooltip-content"]:popover-open').waitFor()
      await check('collapsed to icons with a tooltip')

      await page.setViewportSize({ width: 390, height: 720 })
      await page.locator(sheet).waitFor({ state: 'attached' })
      await page.locator('[data-sidebar="trigger"]').click()
      await page.locator(`${sheet}[open]`).waitFor()
      await check('the sheet')
    })
  }

  it("pass axe-core's rules before the scripts run", async (t) => {
    let { page } = await open(t, '/docs')
    let held = await page
      .context()
      .browser()!
      .newContext({ baseURL: new URL(page.url()).origin })
    t.after(() => held.close())
    let before = await held.newPage()
    await before.route('**/assets/**', (route) =>
      route.request().resourceType() === 'stylesheet' ? route.continue() : route.abort(),
    )
    await before.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
    for (let path of ['/docs', '/icons?open=false']) {
      await before.goto(path)
      assert.deepEqual(await findAccessibilityViolations(before), [], path)
    }
  })
})
