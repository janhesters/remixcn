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
  ],
} satisfies SidebarBlockTests
