// Sidebar 09's parameters and own cases, which test/blocks.test.e2e.ts runs.
import * as assert from 'remix/assert'

import type { SidebarBlockTests } from '../block-tests.ts'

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
      async run(t, { open }) {
        let page = await open(t, '/sidebar-09')
        await page.emulateMedia({ reducedMotion: 'no-preference' })
        let folders = page.getByRole('list', { name: 'Folders' })
        let resting = await folders.evaluate((list) => list.getBoundingClientRect().left)
        let account = page.getByRole('button', { name: 'AM Alex Morgan alex@example.com' })
        await account.focus()
        await page.keyboard.press('Control+b')
        await page.waitForFunction(() => document.querySelector('[data-state="collapsed"]'))
        await page.waitForTimeout(400)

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
        assert.deepEqual([...new Set(moved)], [resting], 'the folder icons stay where they rest')
      },
    },
  ],
} satisfies SidebarBlockTests
