// Signup 02's parameters and own cases, which test/signup-blocks.test.e2e.ts runs.
import * as assert from 'remix/assert'

import type { BlockCase, FormKit, SignupBlockTests } from '../block-tests.ts'
import { assertPairedCovers, readCover } from '../paired-covers.ts'
import { assertPairedFields } from '../paired-forms.ts'

export default {
  params: { fields: ['name', 'email', 'password', 'confirmation'], providers: ['Sign up with GitHub'] },
  cases: [
    {
      title: 'shows the cover of Signup 02 from 64rem, and hides it from assistive technology',
      async run(t, { open }) {
        let { page } = await open(t, '/signup-02')
        let cover = page.locator('[aria-hidden="true"]:has(svg)').last()
        assert.ok(await cover.isVisible())
        await page.setViewportSize({ width: 1000, height: 720 })
        await cover.waitFor({ state: 'hidden' })
      },
    },
    {
      title: "fills Signup 02's cover with shadcn's placeholder, dimmed in the nearest dark theme",
      async run(t, { open }) {
        let { page } = await open(t, '/signup-02')
        let cover = page.locator('[aria-hidden="true"]:has(svg)').last()
        let picture = cover.locator('svg')
        let [coverBox, pictureBox] = await Promise.all([cover.boundingBox(), picture.boundingBox()])
        assert.deepEqual(pictureBox, coverBox)

        // shadcn's dark:brightness-[0.2] paints #eaeaea as #2f2f2f.
        let base = () =>
          picture
            .locator('rect')
            .first()
            .evaluate((rect) => getComputedStyle(rect).fill)
        let setTheme = (selector: string, theme: string | null) =>
          page.evaluate(
            ([selector, value]) => {
              let element = document.querySelector(selector!)!
              if (value) element.setAttribute('data-theme', value)
              else element.removeAttribute('data-theme')
            },
            [selector, theme],
          )
        let light = 'rgb(234, 234, 234)'
        let dimmed = 'rgb(47, 47, 47)'
        assert.equal(await base(), light)
        await setTheme('html', 'dark')
        assert.equal(await base(), dimmed)
        await setTheme('body', 'light')
        assert.equal(await base(), light)
        await setTheme('body', null)
        await setTheme('html', null)
        await page.emulateMedia({ colorScheme: 'dark' })
        assert.equal(await base(), dimmed)
      },
    },
    ...[true, false].map((javaScript): BlockCase<FormKit> => ({
      title: `gives each of two Signup 02 covers in one document its own gradients and clip, painted as the block alone ${javaScript ? 'once hydrated' : 'without JavaScript'}`,
      async run(t, { open }) {
        let { page } = await open(t, '/signup-02/pair', { javaScript })
        let paired = await assertPairedCovers(page, {
          references: 5,
          stops: 16,
          gray: { light: 'rgb(201, 201, 201)', dark: 'rgb(40, 40, 40)' },
        })
        for (let { theme, paint } of paired) {
          await page.goto(`/signup-02?theme=${theme}`, { waitUntil: javaScript ? 'domcontentloaded' : 'load' })
          if (javaScript) await page.locator('html[data-ready]').waitFor({ state: 'attached' })
          assert.deepEqual(paint, (await readCover(page)).paint, `the paired ${theme} cover paints as the block alone`)
        }
      },
    })),
    ...[true, false].map((javaScript): BlockCase<FormKit> => ({
      title: `keeps the labels and help text of each of two Signup 02 forms in one document with its own fields ${javaScript ? 'once hydrated' : 'without JavaScript'}`,
      async run(t, { open }) {
        let { page } = await open(t, '/signup-02/pair', { javaScript })
        await assertPairedFields(page, [
          { label: 'Full Name', name: 'name' },
          {
            label: 'Email',
            name: 'email',
            help: ["We'll use this to contact you. We will not share your email with anyone else."],
          },
          { label: 'Password', name: 'password', help: ['Must be at least 8 characters long.'] },
          { label: 'Confirm Password', name: 'confirm-password', help: ['Please confirm your password.'] },
        ])
      },
    })),
  ],
} satisfies SignupBlockTests
