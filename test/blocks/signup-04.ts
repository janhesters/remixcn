// Signup 04's parameters and own cases, which test/signup-blocks.test.e2e.ts runs.
import * as assert from 'remix/assert'

import type { BlockCase, FormKit, SignupBlockTests } from '../block-tests.ts'
import { assertPairedFields } from '../paired-forms.ts'

export default {
  params: {
    fields: ['email', 'password', 'confirmation'],
    providers: ['Sign up with Apple', 'Sign up with Google', 'Sign up with Meta'],
  },
  cases: [
    {
      title:
        'shows the cover of Signup 04 from 48rem, hides it from assistive technology, and dims it in the nearest dark theme',
      async run(t, { open }) {
        let { page } = await open(t, '/signup-04', { width: 1000 })
        let image = page.locator('img')
        assert.equal(await image.getAttribute('alt'), '')
        assert.ok(await image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth === 1200))
        assert.ok(await image.isVisible())

        // Grayed and dimmed in the dark theme, as upstream, by the nearest theme: the system's, the page's or a section's.
        let layers = () =>
          image.evaluate((img) => {
            let cover = img.parentElement!
            return [
              getComputedStyle(cover, '::before').backgroundColor,
              getComputedStyle(cover, '::after').backgroundColor,
            ]
          })
        let setThemes = (root: string | null, section: string | null) =>
          page.evaluate(
            ([html, body]) => {
              for (let [element, value] of [
                [document.documentElement, html],
                [document.body, body],
              ] as const) {
                if (value) element.setAttribute('data-theme', value)
                else element.removeAttribute('data-theme')
              }
            },
            [root, section],
          )
        let plain = ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0)']
        let dimmed = ['rgb(0, 0, 0)', 'rgb(51, 51, 51)']
        assert.deepEqual(await layers(), plain)
        await setThemes('dark', null)
        assert.deepEqual(await layers(), dimmed)
        await setThemes('dark', 'light')
        assert.deepEqual(await layers(), plain)
        await setThemes('light', 'dark')
        assert.deepEqual(await layers(), dimmed)
        await setThemes(null, null)
        await page.emulateMedia({ colorScheme: 'dark' })
        assert.deepEqual(await layers(), dimmed)
        await setThemes('light', null)
        assert.deepEqual(await layers(), plain)
        await setThemes(null, null)
        await page.emulateMedia({ colorScheme: 'light' })

        await page.setViewportSize({ width: 700, height: 720 })
        await image.waitFor({ state: 'hidden' })
      },
    },
    {
      title: 'keeps each of two Signup 04 covers in one document its own picture, dimmed by its own theme',
      async run(t, { open }) {
        let { page } = await open(t, '/signup-04/pair', { width: 1000 })
        await page
          .locator('[data-pair] img')
          .evaluateAll((images) => Promise.all(images.map((img) => (img as HTMLImageElement).decode())))
        let covers = await page.locator('[data-pair]').evaluateAll((sections) =>
          sections.map((section) => {
            let img = section.querySelector('img')!
            let cover = img.parentElement!
            return {
              theme: section.getAttribute('data-pair'),
              drawn: img.complete && img.naturalWidth === 1200,
              layers: [
                getComputedStyle(cover, '::before').backgroundColor,
                getComputedStyle(cover, '::after').backgroundColor,
              ],
            }
          }),
        )
        // The picture is an image of its own document, so its gradient and clip ids can't meet another cover's.
        assert.deepEqual(covers, [
          { theme: 'light', drawn: true, layers: ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0)'] },
          { theme: 'dark', drawn: true, layers: ['rgb(0, 0, 0)', 'rgb(51, 51, 51)'] },
        ])
      },
    },
    ...[true, false].map((javaScript): BlockCase<FormKit> => ({
      title: `keeps the labels and help text of each of two Signup 04 forms in one document with its own fields ${javaScript ? 'once hydrated' : 'without JavaScript'}`,
      async run(t, { open }) {
        let { page } = await open(t, '/signup-04/pair', { width: 1000, javaScript })
        let passwordHelp = ['Must be at least 8 characters long.']
        await assertPairedFields(page, [
          {
            label: 'Email',
            name: 'email',
            help: ["We'll use this to contact you. We will not share your email with anyone else."],
          },
          { label: 'Password', name: 'password', help: passwordHelp },
          { label: 'Confirm Password', name: 'confirm-password', help: passwordHelp, sharesHelpWith: 'password' },
        ])
      },
    })),
  ],
} satisfies SignupBlockTests
