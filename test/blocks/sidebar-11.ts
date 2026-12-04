// Sidebar 11's parameters and own cases, which test/blocks.test.e2e.ts runs.
import * as assert from 'remix/assert'

import type { SidebarBlockTests } from '../block-tests.ts'

export default {
  params: { trigger: true },
  cases: [
    {
      title: "opens and closes Sidebar 11's folders by pointer and keyboard, with shadcn's tree and file buttons",
      async run(t, { open, isFocused }) {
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
      },
    },
  ],
} satisfies SidebarBlockTests
