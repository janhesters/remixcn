// Sidebar 09's parameters and own cases, which test/blocks.test.e2e.ts runs.
import type { Page } from 'playwright'
import * as assert from 'remix/assert'

import { findAccessibilityViolations } from '../accessibility.ts'
import type { SidebarBlockTests } from '../block-tests.ts'

/**
 * Serves a gallery page that shows Sidebar 09 in a same-origin frame of the
 * given height, scrolls the gallery to 60px, and opens the frame's drawer.
 */
async function openInGallery(page: Page, height: number) {
  await page.route('**/gallery', (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: `<!doctype html><title>Gallery</title><body style="margin: 0"><p style="height: 120px">Blocks</p><iframe title="Sidebar 09" src="/sidebar-09" style="display: block; width: 360px; height: ${height}px; border: 0"></iframe><p style="height: 3000px">More blocks</p></body>`,
    }),
  )
  await page.goto('/gallery')
  let frame = page.frameLocator('iframe')
  await frame.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
  await page.evaluate(() => window.scrollTo(0, 60))
  await frame.getByRole('button', { name: 'Toggle Sidebar' }).click()
  let drawer = frame.getByRole('dialog')
  await drawer.waitFor()
  await page.waitForTimeout(300)
  let box = await page.locator('iframe').boundingBox()
  assert.ok(box)
  let wheel = async (x: number, y: number, deltaY: number, steps = 4) => {
    await page.mouse.move(box.x + x, box.y + y)
    for (let step = 0; step < steps; step++) await page.mouse.wheel(0, deltaY)
    await page.waitForTimeout(500)
  }
  let galleryY = () => page.evaluate(() => window.scrollY)
  return { frame, drawer, wheel, galleryY }
}

export default {
  params: { trigger: true },
  cases: [
    {
      title: 'switches the mail folder of Sidebar 09 from its icon column, and filters the unread mail',
      async run(t, { open }) {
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
      },
    },
    {
      title:
        'marks the mail a click or Enter chooses in Sidebar 09 as the current one, on the page and without an accessibility violation',
      async run(t, { open }) {
        let page = await open(t, '/sidebar-09')
        let mails = page.getByRole('region', { name: 'Inbox' }).getByRole('link')
        let meeting = mails.filter({ hasText: 'Meeting Tomorrow' })
        let update = mails.filter({ hasText: 'Re: Project Update' })
        assert.equal(await meeting.getAttribute('href'), '?mail=meeting-tomorrow')
        assert.equal(await meeting.getAttribute('data-slot'), 'sidebar-menu-button')
        assert.equal(await page.locator('[role="region"] [aria-current]').count(), 0)
        let url = page.url()

        await meeting.click()
        await page.waitForFunction(() => document.querySelector('[role="region"] a[aria-current="page"]'))
        assert.equal(page.url(), url, 'the click keeps the page where it is')
        assert.equal(await meeting.getAttribute('aria-current'), 'page')
        assert.equal(await meeting.getAttribute('data-active'), '')
        assert.equal((await meeting.boundingBox())!.height, 116, 'the current mail keeps its row')

        await update.focus()
        await page.keyboard.press('Enter')
        await page.waitForFunction(() =>
          document.querySelector('[role="region"] a[aria-current="page"]')?.textContent?.includes('Project Update'),
        )
        assert.equal(await meeting.getAttribute('aria-current'), null)
        assert.equal(await page.locator('[role="region"] [aria-current]').count(), 1)
        assert.equal(page.url(), url)

        await page.getByRole('button', { name: 'Drafts' }).click()
        let draft = page.getByRole('region', { name: 'Drafts' }).getByRole('link', { name: /Project Update/ })
        assert.equal(
          await draft.getAttribute('aria-current'),
          'page',
          'the current mail stays current in another folder',
        )

        let found: string[] = []
        for (let theme of ['light', 'dark']) {
          await page.evaluate((value) => document.documentElement.setAttribute('data-theme', value), theme)
          for (let violation of await findAccessibilityViolations(page)) found.push(`${theme}: ${violation}`)
        }
        assert.deepEqual(found, [])
      },
    },
    {
      title: "renders Sidebar 09's mails as links to ?mail=<id> that open without JavaScript",
      async run(t, { open }) {
        let page = await open(t, '/sidebar-09', { javaScript: false })
        let mails = page.getByRole('region', { name: 'Inbox' }).getByRole('link')
        assert.equal(await mails.count(), 10)
        assert.deepEqual(
          await mails.evaluateAll((links) => [
            ...new Set(links.map((link) => `${link.getAttribute('data-slot')} ${link.hasAttribute('aria-current')}`)),
          ]),
          ['sidebar-menu-button false'],
        )
        await mails.filter({ hasText: 'Weekend Plans' }).click()
        await page.waitForURL((url) => url.search === '?mail=weekend-plans')
      },
    },
    {
      title:
        "lays out Sidebar 09 as shadcn's does: its two columns, the messages a collapse clips, and the folders' rows in the sheet",
      async run(t, { open, sidebar, trigger, waitForFocus }) {
        let page = await open(t, '/sidebar-09')
        let columns = `${sidebar} ${sidebar}`
        let mail = page.getByRole('region', { name: 'Inbox' }).getByRole('link').first()
        assert.equal((await page.locator(`${sidebar}[data-state]`).first().boundingBox())!.width, 350)
        assert.deepEqual(
          await page.locator(columns).evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().width)),
          [49, 300],
        )
        assert.equal((await mail.boundingBox())!.height, 116)

        await trigger(page).click()
        await page.waitForFunction(() => document.querySelector('[data-state="collapsed"]'))
        let messages = page.locator(columns).nth(1)
        assert.equal((await messages.boundingBox())!.width, 300)
        assert.equal(await messages.getAttribute('inert'), '')
        await page.getByRole('button', { name: 'AM Alex Morgan alex@example.com' }).focus()
        await page.keyboard.press('Tab')
        await waitForFocus(trigger(page))

        await page.setViewportSize({ width: 390, height: 720 })
        await trigger(page).click()
        let sheet = page.getByRole('dialog')
        await sheet.waitFor()
        let inbox = sheet.getByRole('button', { name: 'Inbox' })
        assert.deepEqual(await inbox.evaluate((node) => [node.clientWidth, node.clientHeight]), [258, 32])
        assert.ok(await sheet.getByText('Acme Inc').isVisible())
        let account = sheet.getByRole('button', { name: 'AM Alex Morgan alex@example.com' })
        assert.ok(await account.getByText('alex@example.com').isVisible())
      },
    },
    {
      title: "keeps Sidebar 09's folder icons in place when Tab comes while the sidebar opens again",
      async run(t, { open, sidebar }) {
        let page = await open(t, '/sidebar-09')
        await page.emulateMedia({ reducedMotion: 'no-preference' })
        let folders = page.getByRole('list', { name: 'Folders' })
        let resting = await folders.evaluate((list) => list.getBoundingClientRect().left)
        let account = page.getByRole('button', { name: 'AM Alex Morgan alex@example.com' })
        let gap = page.locator(`${sidebar}[data-state] > [data-slot="sidebar-gap"]`).first()
        let gapWidth = () => gap.evaluate((node) => node.getBoundingClientRect().width)
        let wide = await gapWidth()
        await account.focus()
        await page.keyboard.press('Control+b')
        await page.waitForFunction(() => document.querySelector('[data-state="collapsed"]'))
        await page.waitForTimeout(400)
        let collapsed = await gapWidth()

        // The page records the sidebar's state and width as the Tab arrives, so the test shows it was still widening.
        await gap.evaluate((node) => {
          let record = (event: KeyboardEvent) => {
            if (event.key !== 'Tab') return
            removeEventListener('keydown', record, true)
            Object.assign(window, {
              atTab: {
                state: node.parentElement!.getAttribute('data-state'),
                width: node.getBoundingClientRect().width,
                transition: node
                  .getAnimations()
                  .some((animation) => animation instanceof CSSTransition && animation.transitionProperty === 'width'),
              },
            })
          }
          addEventListener('keydown', record, true)
        })
        await account.focus()
        await page.keyboard.press('Control+b')
        await page.keyboard.press('Tab')
        let moved = await folders.evaluate(
          (list) =>
            new Promise<number[]>((resolve) => {
              let lefts: number[] = []
              let started = performance.now()
              let sample = () => {
                lefts.push(list.getBoundingClientRect().left)
                if (performance.now() - started < 500) setTimeout(sample, 16)
                else resolve(lefts)
              }
              sample()
            }),
        )
        assert.ok(
          await page.getByRole('switch', { name: 'Unreads' }).evaluate((node) => node === document.activeElement),
          'the Tab reached the messages while the sidebar opened',
        )
        let atTab = await page.evaluate(
          () => (window as { atTab?: { state: string; width: number; transition: boolean } }).atTab,
        )
        assert.ok(atTab, 'the page recorded the Tab')
        let widening = `the sidebar was ${atTab.state}, ${atTab.width}px wide of ${collapsed}px to ${wide}px, ${atTab.transition ? 'with' : 'without'} its width transition`
        assert.equal(atTab.state, 'expanded', `the Tab came once the sidebar opened again: ${widening}`)
        assert.ok(
          atTab.transition && collapsed <= atTab.width && atTab.width < wide,
          `the Tab came while the sidebar widened: ${widening}`,
        )
        assert.deepEqual([...new Set(moved)], [resting], 'the folder icons stay where they rest')
      },
    },
    {
      title:
        "keeps a wheel over Sidebar 09's open drawer, which has nothing to scroll, from moving a gallery around its frame",
      async run(t, { open }) {
        let page = await open(t, '/sidebar-09', { width: 390 })
        let { frame, drawer, wheel, galleryY } = await openInGallery(page, 673)
        // The scroll lock counts even 1px of room as a scroll the drawer takes, so the drawer must have none.
        let room = await drawer.evaluate((dialog) =>
          Math.max(
            0,
            ...[dialog, ...dialog.querySelectorAll('*')]
              .filter((node) => /auto|scroll/.test(getComputedStyle(node).overflowY))
              .map((node) => node.scrollHeight - node.clientHeight),
          ),
        )
        assert.equal(room, 0, `nothing in the drawer has room to scroll at 673px (${room}px)`)

        await wheel(150, 300, 200)
        assert.equal(await galleryY(), 60, 'a wheel down leaves the gallery still')
        await wheel(150, 300, -200)
        assert.equal(await galleryY(), 60, 'a wheel up leaves the gallery still')
        assert.ok(await drawer.isVisible(), 'the drawer stays open')

        await frame.locator('body').press('Escape')
        await drawer.waitFor({ state: 'hidden' })
        await page.waitForTimeout(1000)
        await wheel(150, 300, -200)
        await page.waitForFunction(() => window.scrollY < 60, undefined, { timeout: 5000 })
      },
    },
    {
      title:
        "lets the scrolling list of Sidebar 09's open drawer take a wheel both ways, and the gallery around its frame stays still",
      async run(t, { open }) {
        let page = await open(t, '/sidebar-09', { width: 390 })
        let { drawer, wheel, galleryY } = await openInGallery(page, 240)
        let contents = drawer.locator('[data-slot="sidebar-content"]')
        let scrolling = await contents.evaluateAll((nodes) =>
          nodes.findIndex((node) => node.scrollHeight > node.clientHeight + 1),
        )
        let list = contents.nth(scrolling)
        let scrollTop = () => list.evaluate((node) => node.scrollTop)
        assert.ok(scrolling >= 0, "the drawer's folder list scrolls at 240px")
        let listBox = await list.boundingBox()
        let frameBox = await page.locator('iframe').boundingBox()
        assert.ok(listBox && frameBox)
        let x = listBox.x - frameBox.x + 40
        let y = listBox.y - frameBox.y + Math.min(listBox.height / 2, 60)

        await wheel(x, y, 200, 8)
        let bottom = await scrollTop()
        assert.ok(bottom > 0, 'a wheel down scrolls the list')
        assert.equal(await galleryY(), 60, 'and leaves the gallery still')
        await wheel(x, y, -200, 8)
        assert.ok((await scrollTop()) < bottom, 'a wheel up scrolls the list back')
        assert.equal(await galleryY(), 60, 'and leaves the gallery still')
        await wheel(x, y, -200)
        assert.equal(await scrollTop(), 0)
        assert.equal(await galleryY(), 60, 'a wheel up at its top leaves the gallery still')

        await page.waitForTimeout(1000)
        await page.mouse.move(frameBox.x + x, frameBox.y + y)
        await page.mouse.wheel(100, 80)
        await page.waitForFunction((node) => node!.scrollTop > 0, await list.elementHandle(), { timeout: 5000 })
        assert.equal(await galleryY(), 60, 'a diagonal wheel scrolls the list down and leaves the gallery still')

        let range = await list.evaluate((node) => {
          node.scrollTop = node.scrollHeight - node.clientHeight - 1
          return node.scrollHeight - node.clientHeight
        })
        await page.waitForTimeout(1000)
        await page.mouse.wheel(0, 100)
        await page.waitForFunction(
          ([node, end]) => node!.scrollTop >= end - 0.5,
          [await list.elementHandle(), range] as const,
          { timeout: 5000 },
        )
        assert.equal(await galleryY(), 60, "a wheel down takes the list's last pixel and leaves the gallery still")
      },
    },
  ],
} satisfies SidebarBlockTests
