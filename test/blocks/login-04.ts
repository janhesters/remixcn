// Login 04's parameters and own cases, which test/login-blocks.test.e2e.ts runs.
import * as assert from 'remix/assert'

import type { BlockCase, FormKit, LoginBlockTests } from '../block-tests.ts'
import { assertPairedCovers } from '../paired-covers.ts'
import { assertPairedFields } from '../paired-forms.ts'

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
    ...[true, false].map((javaScript): BlockCase<FormKit> => ({
      title: `gives each of two Login 04 covers in one document its own gradients and clip ${javaScript ? 'once hydrated' : 'without JavaScript'}`,
      async run(t, { open }) {
        let { page } = await open(t, '/login-04/pair', { width: 1000, javaScript })
        await assertPairedCovers(page, {
          references: 5,
          stops: 16,
          gray: { light: 'rgb(201, 201, 201)', dark: 'rgb(40, 40, 40)' },
        })
      },
    })),
    ...[true, false].map((javaScript): BlockCase<FormKit> => ({
      title: `keeps the labels of each of two Login 04 forms in one document with its own fields ${javaScript ? 'once hydrated' : 'without JavaScript'}`,
      async run(t, { open }) {
        let { page } = await open(t, '/login-04/pair', { width: 1000, javaScript })
        await assertPairedFields(page, [
          { label: 'Email', name: 'email' },
          { label: 'Password', name: 'password' },
        ])
      },
    })),
  ],
} satisfies LoginBlockTests
