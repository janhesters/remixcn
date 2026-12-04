// Sidebar 06's parameters and own cases, which test/blocks.test.e2e.ts runs.
import * as assert from 'remix/assert'

import type { SidebarBlockTests } from '../block-tests.ts'

export default {
  params: { trigger: true },
  cases: [
    {
      title: 'keeps the newsletter of Sidebar 06 on the page, and sends nothing before its script runs or without it',
      async run(t, { open, visit }) {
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
      },
    },
  ],
} satisfies SidebarBlockTests
