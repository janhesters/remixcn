// The Blocks section on the static build, as GitHub Pages serves it: the
// header's way in, the category pages, each block's preview page opened
// directly, the frame's widths and theme, the add command's copy button, and
// the pages without JavaScript. test/site.ts holds the build and the helpers.
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { allBlocks, blockCategories } from '../apps/docs/app/blocks.ts'
import { href } from '../apps/docs/app/site.ts'
import { heading, home, open, themeButton, useSiteBuild, waitForText } from './site.ts'
import type { Page } from './site.ts'

useSiteBuild()

const sidebar = href('blocks/sidebar/')
const login = href('blocks/login/')
const signup = href('blocks/signup/')
const dashboard = href('blocks/dashboard/')
const sidebarBlocks = blockCategories.find((category) => category.name === 'sidebar')!.blocks

function block(page: Page, name: string) {
  return page.locator(`[data-docs-block="${name}"]`)
}

/**
 * The block's frame, in the window, once its page hydrated, loaded and ran two
 * animation frame callbacks. A click waits for its target to hold still for two
 * of the frame's animation frames within the 5s action timeout, and in WebKit on
 * a busy CI runner the first click into the frame ran out of it
 * (https://github.com/janhesters/remixcn/actions/runs/46868940047/job/143417835745).
 * The frame shares the page's main thread there, so a click on the page's own
 * links while the Dashboard's frame hydrated ran out of it too, after WebKit got
 * the click (https://github.com/janhesters/remixcn/actions/runs/47114054141/job/144280374999).
 * Scrolling the frame into view waits for it to hold still the same way, and in
 * a busier WebKit shard the first scroll ran out of the 5s action timeout before
 * the frame loaded (https://github.com/janhesters/remixcn/actions/runs/47175069143/job/144498909220).
 * So the scrolls, the frame's load and two of its own animation frames come
 * first, with their own limits, and a frame that never draws fails here, saying so. The count rises
 * inside requestAnimationFrame callbacks, and the wait polls on a timer, since a
 * predicate that is true at once returns before any frame draws
 * (https://github.com/janhesters/remixcn/pull/209#pullrequestreview-6150135084).
 */
async function frameOf(page: Page, name: string) {
  let element = block(page, name).locator('iframe')
  await element.scrollIntoViewIfNeeded({ timeout: 30_000 })
  let frame = element.contentFrame()
  await frame.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
  let document = await (await element.elementHandle())!.contentFrame()
  assert.ok(document, `${name}'s frame has a document`)
  await document.waitForLoadState('load')
  await element.scrollIntoViewIfNeeded({ timeout: 30_000 })
  await document.evaluate(() => {
    let drawn = window as unknown as { framesDrawn: number }
    drawn.framesDrawn = 0
    requestAnimationFrame(() => {
      drawn.framesDrawn++
      requestAnimationFrame(() => drawn.framesDrawn++)
    })
  })
  await document.waitForFunction(() => (window as unknown as { framesDrawn: number }).framesDrawn >= 2, undefined, {
    polling: 50,
    timeout: 30_000,
  })
  return { element, frame }
}

describe('the Blocks section', () => {
  it('opens from the header on the featured Dashboard collection, which links each category', async (t) => {
    let { page, problems } = await open(t, home)

    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Blocks' }).click()
    await waitForText(heading(page), 'Blocks')
    assert.equal(new URL(page.url()).pathname, href('blocks/'))
    let categories = page.getByRole('navigation', { name: 'Block categories' })
    assert.equal(await categories.getByRole('link', { name: 'Dashboard' }).getAttribute('aria-current'), 'page')
    let names = await page
      .locator('[data-docs-block]')
      .evaluateAll((all) => all.map((node) => node.getAttribute('data-docs-block')))
    assert.deepEqual(names, ['dashboard-01'])
    assert.deepEqual(await categories.getByRole('link').allInnerTexts(), ['Sidebar', 'Login', 'Signup', 'Dashboard'])
    await frameOf(page, 'dashboard-01')

    await categories.getByRole('link', { name: 'Sidebar' }).click()
    await waitForText(heading(page), 'Sidebar blocks')
    assert.equal(new URL(page.url()).pathname, sidebar)
    assert.equal(await categories.getByRole('link', { name: 'Sidebar' }).getAttribute('aria-current'), 'page')
    for (let entry of sidebarBlocks) {
      assert.equal(await page.getByRole('heading', { level: 2, name: entry.title, exact: true }).count(), 1)
    }

    await page.getByRole('navigation', { name: 'Block categories' }).getByRole('link', { name: 'Login' }).click()
    await waitForText(heading(page), 'Login blocks')
    assert.equal(new URL(page.url()).pathname, login)
    let loginBlocks = blockCategories.find((category) => category.name === 'login')!.blocks
    assert.deepEqual(
      await page
        .locator('[data-docs-block]')
        .evaluateAll((all) => all.map((node) => node.getAttribute('data-docs-block'))),
      loginBlocks.map((entry) => entry.name),
    )

    await page.getByRole('navigation', { name: 'Block categories' }).getByRole('link', { name: 'Signup' }).click()
    await waitForText(heading(page), 'Signup blocks')
    assert.equal(new URL(page.url()).pathname, signup)
    let signupBlocks = blockCategories.find((category) => category.name === 'signup')!.blocks
    assert.deepEqual(
      await page
        .locator('[data-docs-block]')
        .evaluateAll((all) => all.map((node) => node.getAttribute('data-docs-block'))),
      signupBlocks.map((entry) => entry.name),
    )

    await page.getByRole('navigation', { name: 'Block categories' }).getByRole('link', { name: 'Dashboard' }).click()
    await waitForText(heading(page), 'Dashboard blocks')
    assert.equal(new URL(page.url()).pathname, dashboard)
    assert.equal(await page.getByRole('heading', { level: 2, name: 'Dashboard 01', exact: true }).count(), 1)
    assert.deepEqual(problems, [])
  })

  it('serves every block on its own preview page, from a direct link, without a failed request or error', async (t) => {
    let { page, problems } = await open(t, allBlocks[0]!.preview)
    for (let entry of allBlocks) {
      await page.goto(entry.preview)
      await page.locator('html[data-ready]').waitFor({ state: 'attached' })
      assert.equal(await page.title(), `${entry.title} block preview - RemixCN`)
      let form = entry.category === 'login' || entry.category === 'signup'
      let shows = form ? page.getByRole('textbox', { name: 'Email' }) : page.locator('[data-slot="sidebar"]')
      assert.ok(await shows.first().isVisible(), `${entry.name} shows its ${form ? 'form' : 'sidebar'}`)
    }
    assert.deepEqual(problems, [])
  })

  it("runs a block in its frame, at a phone's width as on a phone, and copies its add command", async (t) => {
    let { page, problems } = await open(t, sidebar)
    let { element, frame } = await frameOf(page, 'sidebar-07')

    // Wide, the frame shows the sidebar beside the page, and its trigger collapses it to icons.
    let rail = frame.locator('[data-slot="sidebar"][data-state]').first()
    assert.equal(await rail.getAttribute('data-state'), 'expanded')
    await frame.getByRole('main').getByRole('button', { name: 'Toggle Sidebar' }).click()
    await frame.locator('[data-slot="sidebar"][data-state="collapsed"]').first().waitFor({ state: 'attached' })

    let widths = page.getByRole('group', { name: 'Preview width of Sidebar 07' })
    await widths.getByRole('button', { name: 'Phone' }).click()
    assert.equal(await widths.getByRole('button', { name: 'Phone' }).getAttribute('aria-pressed'), 'true')
    await page.waitForFunction((frame) => frame!.getBoundingClientRect().width <= 384, await element.elementHandle())

    // At a phone's width, the trigger opens the sidebar as a sheet, and Escape gives focus back to it.
    let trigger = frame.getByRole('main').getByRole('button', { name: 'Toggle Sidebar' })
    await trigger.click()
    let sheet = frame.getByRole('dialog')
    await sheet.waitFor()
    await sheet.press('Escape')
    await sheet.waitFor({ state: 'hidden' })
    await page.waitForFunction(
      (frame) =>
        (frame as HTMLIFrameElement).contentDocument?.activeElement?.getAttribute('data-slot') === 'sidebar-trigger',
      await element.elementHandle(),
    )

    await block(page, 'sidebar-07').getByRole('button', { name: 'Copy the sidebar-07 add command' }).click()
    assert.deepEqual(await page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites), [
      'npx shadcn@latest add @remixcn/sidebar-07',
    ])
    assert.deepEqual(problems, [])
  })

  it('runs a login in its frame from the keyboard, sending nothing, and shows how to give it your routes', async (t) => {
    let { page, problems } = await open(t, login)
    let posts: string[] = []
    page.on('request', (request) => {
      if (request.method() !== 'GET') posts.push(`${request.method()} ${request.url()}`)
    })
    let routes = page.getByRole('region', { name: 'Your routes' })
    assert.match(await routes.innerText(), /<LoginPage action="\/login" forgotPasswordHref="\/forgot-password"/)
    assert.match(await routes.innerText(), /router\.post\('\/login'/)

    let { frame } = await frameOf(page, 'login-03')
    await frame.getByRole('textbox', { name: 'Email' }).fill('reader@example.com')
    await frame.getByLabel('Password', { exact: true }).fill('a secret')
    await frame.getByLabel('Password', { exact: true }).press('Enter')
    await frame
      .getByRole('status')
      .getByText('Demo: nothing was sent. Your app would sign in reader@example.com here.')
      .waitFor()
    await frame.getByRole('button', { name: 'Login with Google' }).click()
    await frame.getByRole('status').getByText('Your app would continue with Google here.').waitFor()

    await block(page, 'login-03').getByRole('button', { name: 'Copy the login-03 add command' }).click()
    assert.deepEqual(await page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites), [
      'npx shadcn@latest add @remixcn/login-03',
    ])
    assert.deepEqual(posts, [])
    assert.deepEqual(problems, [])
  })

  it('runs a signup in its frame from the keyboard, sending nothing, and shows how to give it your routes', async (t) => {
    let { page, problems } = await open(t, signup)
    let posts: string[] = []
    page.on('request', (request) => {
      if (request.method() !== 'GET') posts.push(`${request.method()} ${request.url()}`)
    })
    let routes = page.getByRole('region', { name: 'Your routes' })
    assert.match(await routes.innerText(), /<SignupPage action="\/signup" signInHref="\/login" \/>/)
    assert.match(await routes.innerText(), /router\.post\('\/signup'/)

    let { frame } = await frameOf(page, 'signup-04')
    await frame.getByRole('textbox', { name: 'Email' }).fill('reader@example.com')
    await frame.getByLabel('Password', { exact: true }).fill('a long secret')
    await frame.getByLabel('Confirm Password', { exact: true }).fill('a long secret')
    await frame.getByLabel('Confirm Password', { exact: true }).press('Enter')
    await frame
      .getByRole('status')
      .getByText('Demo: nothing was sent. Your app would create an account for reader@example.com here.')
      .waitFor()
    await frame.getByRole('button', { name: 'Sign up with Meta' }).click()
    await frame.getByRole('status').getByText('Your app would continue with Meta here.').waitFor()

    await block(page, 'signup-04').getByRole('button', { name: 'Copy the signup-04 add command' }).click()
    assert.deepEqual(await page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites), [
      'npx shadcn@latest add @remixcn/signup-04',
    ])
    assert.deepEqual(posts, [])
    assert.deepEqual(problems, [])
  })

  it('runs the dashboard in its frame: its chart, its table and a row reordered from the keyboard', async (t) => {
    let { page, problems } = await open(t, dashboard)
    let posts: string[] = []
    page.on('request', (request) => {
      if (request.method() !== 'GET') posts.push(`${request.method()} ${request.url()}`)
    })
    let { frame } = await frameOf(page, 'dashboard-01')
    // The frame's chart card is narrower than 48rem, so it picks its range with a select.
    let card = frame.locator('[data-slot="chart-area-interactive"]')
    await card.getByRole('combobox', { name: 'Time range' }).click()
    await frame.getByRole('option', { name: 'Last 7 days' }).click()
    await card.locator('[data-slot="chart-table"] tbody tr:nth-child(9)').waitFor({ state: 'detached' })
    assert.equal(await card.locator('[data-slot="chart-table"] tbody tr').count(), 8)

    let table = frame.getByRole('table', { name: 'Document sections' })
    await table.getByRole('checkbox', { name: 'Select Cover page' }).check()
    await frame.getByText('1 of 68 row(s) selected.').waitFor()
    await table.getByRole('button', { name: 'Reorder Cover page' }).press('Space')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Space')
    await frame.getByRole('status').getByText('Dropped Cover page in row 2 of 10.').waitFor({ state: 'attached' })
    assert.deepEqual((await table.locator('tbody th[scope="row"]').allInnerTexts()).slice(0, 2), [
      'Table of contents',
      'Cover page',
    ])

    await block(page, 'dashboard-01').getByRole('button', { name: 'Copy the dashboard-01 add command' }).click()
    assert.deepEqual(await page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites), [
      'npx shadcn@latest add @remixcn/dashboard-01',
    ])
    assert.deepEqual(posts, [])
    assert.deepEqual(problems, [])
  })

  it("follows the site's theme in each frame", async (t) => {
    let { page } = await open(t, sidebar)
    let { frame } = await frameOf(page, 'sidebar-01')
    let background = () => frame.getByRole('main').evaluate((main) => getComputedStyle(main).backgroundColor)
    let light = await background()

    await themeButton(page, 'dark').click()
    await frame.locator('html[data-theme="dark"]').waitFor({ state: 'attached' })
    assert.notEqual(await background(), light)
  })

  it('shows each block with its add command and source without JavaScript', async (t) => {
    let { page } = await open(t, sidebar, { javaScript: false, width: 390 })
    let entry = block(page, 'sidebar-10')

    assert.ok(await entry.locator('iframe').isVisible())
    assert.ok(await entry.getByText('npx shadcn@latest add @remixcn/sidebar-10').isVisible())
    assert.equal(await page.getByRole('group', { name: 'Preview width of Sidebar 10' }).isVisible(), false)
    await entry.getByText(/^Source: \d+ files$/).click()
    assert.ok(await entry.getByText('app/ui/public/components/blocks/sidebar-10/nav-actions.tsx').isVisible())
    assert.ok(await entry.getByRole('link', { name: 'Open Sidebar 10 on its own page' }).isVisible())
  })
})
