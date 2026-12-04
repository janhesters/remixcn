// Login 04's parameters and own cases, which test/login-blocks.test.e2e.ts runs.
import * as assert from 'remix/assert'

import type { LoginBlockTests } from '../block-tests.ts'

export default {
  params: { providers: ['Login with Apple', 'Login with Google', 'Login with Meta'], password: true },
  cases: [
    {
      title: 'shows the cover of Login 04 from 48rem, and hides it from assistive technology',
      async run(t, { open }) {
        let { page } = await open(t, '/login-04', { width: 1000 })
        let cover = page.locator('[aria-hidden="true"]:has(svg)').last()
        assert.ok(await cover.isVisible())
        await page.setViewportSize({ width: 700, height: 720 })
        await cover.waitFor({ state: 'hidden' })
      },
    },
  ],
} satisfies LoginBlockTests
