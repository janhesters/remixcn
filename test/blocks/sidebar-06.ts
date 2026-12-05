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
    {
      title: "places Sidebar 06's section menus as shadcn's do, and keeps its newsletter as compact as shadcn's",
      async run(t, { open, trigger, waitForFocus }) {
        let page = await open(t, '/sidebar-06')
        let section = page.getByRole('button', { name: 'Build Your Application' })
        await section.focus()
        await page.keyboard.press('Enter')
        let menu = page.getByRole('menu', { name: 'Build Your Application' })
        await menu.waitFor()
        let [button, list] = [await section.boundingBox(), await menu.boundingBox()]
        assert.ok(button && list)
        // Beside the sidebar, its top level with the section's (shadcn's side "right", align "start").
        assert.ok(list.x >= button.x + button.width - 1, `the menu starts at ${list.x}px`)
        assert.ok(Math.abs(list.y - button.y) <= 1, `the menu's top is ${list.y}px, the section's ${button.y}px`)
        assert.ok(Math.abs(list.width - 224) <= 0.5, `the menu is ${list.width}px wide`)
        await page.keyboard.press('Escape')
        await menu.waitFor({ state: 'hidden' })
        await waitForFocus(section)

        // In the narrow sheet, below the section and aligned to its end (side "bottom", align "end").
        await page.setViewportSize({ width: 390, height: 844 })
        await trigger(page).click()
        await page.getByRole('dialog').waitFor()
        await section.click()
        await menu.waitFor()
        ;[button, list] = [await section.boundingBox(), await menu.boundingBox()]
        assert.ok(button && list)
        assert.ok(list.y >= button.y + button.height - 1, `the menu's top is ${list.y}px`)
        assert.ok(
          Math.abs(list.x + list.width - (button.x + button.width)) <= 1,
          'the menu ends where the section ends',
        )
        await page.keyboard.press('Escape')
        await menu.waitFor({ state: 'hidden' })

        // shadcn's field stays 32px tall where its text grows to 16px, and nothing waits below Subscribe.
        let field = await page.getByRole('textbox', { name: 'Email' }).boundingBox()
        let subscribe = await page.getByRole('button', { name: 'Subscribe' }).boundingBox()
        let content = await page.locator('[data-slot="sidebar-footer"] [data-slot="card-content"]').boundingBox()
        assert.ok(field && subscribe && content)
        assert.ok(Math.abs(field.height - 32) <= 0.5, `the field is ${field.height}px tall`)
        let below = content.y + content.height - (subscribe.y + subscribe.height)
        assert.ok(Math.abs(below) <= 0.5, `${below}px wait below Subscribe`)
      },
    },
  ],
} satisfies SidebarBlockTests
