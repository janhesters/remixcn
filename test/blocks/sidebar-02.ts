// Sidebar 02's parameters and own cases, which test/blocks.test.e2e.ts runs.
import type { Locator } from 'playwright'
import * as assert from 'remix/assert'

import { findAccessibilityViolations } from '../accessibility.ts'
import type { SidebarBlockTests } from '../block-tests.ts'

export default {
  params: { trigger: true },
  cases: [
    {
      title: "opens and closes Sidebar 02's five sections by pointer and keyboard, its chevron turned down while open",
      async run(t, { open, isFocused }) {
        let page = await open(t, '/sidebar-02')
        // A plain text field, as shadcn's, so typing shows no native clear button beside the text.
        assert.ok(await page.getByRole('textbox', { name: 'Search' }).isVisible())
        let sections = page.locator('[data-slot="sidebar-content"] button[aria-expanded]')
        assert.deepEqual(await sections.allTextContents(), [
          'Getting Started',
          'Build Your Application',
          'API Reference',
          'Architecture',
          'Community',
        ])
        let section = (name: string) => sections.filter({ hasText: name })
        let chevron = (name: string) =>
          section(name).evaluate((button) => getComputedStyle(button.querySelector('svg')!).rotate)
        for (let name of ['Getting Started', 'Community']) {
          assert.equal(await section(name).getAttribute('aria-expanded'), 'true', name)
          assert.equal(await chevron(name), '90deg', name)
        }

        await section('Getting Started').click()
        await page.getByRole('link', { name: 'Installation' }).waitFor({ state: 'hidden' })
        assert.equal(await section('Getting Started').getAttribute('aria-expanded'), 'false')
        assert.equal(await chevron('Getting Started'), 'none')

        await section('Community').focus()
        await page.keyboard.press('Enter')
        await page.getByRole('link', { name: 'Contribution Guide' }).waitFor({ state: 'hidden' })
        await page.keyboard.press('Space')
        let guide = page.getByRole('link', { name: 'Contribution Guide' })
        await guide.waitFor()
        await page.keyboard.press('Tab')
        assert.ok(await isFocused(guide))
      },
    },
    {
      title:
        "turns Sidebar 02's section chevron over 150ms, eased at both ends, as it closes and opens in both text directions, and at once with reduced motion",
      async run(t, { open }) {
        for (let [dir, down] of [
          ['ltr', '90deg'],
          ['rtl', '-90deg'],
        ]) {
          let page = await open(t, `/sidebar-02?dir=${dir}`)
          await page.emulateMedia({ reducedMotion: 'no-preference' })
          let section = page.getByRole('button', { name: 'Getting Started' })
          let chevron = section.locator('svg')
          // Each turn that starts, as the browser runs it.
          await chevron.evaluate((svg) => {
            svg.addEventListener('transitionrun', (event) => {
              let { transitionDuration, transitionTimingFunction } = getComputedStyle(svg)
              let turn = `${(event as TransitionEvent).propertyName} ${transitionDuration} ${transitionTimingFunction}`
              svg.setAttribute('data-turns', [svg.getAttribute('data-turns'), turn].filter(Boolean).join('; '))
            })
          })
          let toggle = async (expanded: boolean) => {
            await section.press('Enter')
            await page.waitForFunction(
              ([svg, rotate]) => getComputedStyle(svg as Element).rotate === rotate,
              [await chevron.elementHandle(), expanded ? down : 'none'] as const,
              { timeout: 5000 },
            )
            assert.equal(await section.getAttribute('aria-expanded'), String(expanded), dir)
          }

          let turn = 'rotate 0.15s cubic-bezier(0.4, 0, 0.2, 1)'
          await toggle(false)
          assert.equal(await chevron.getAttribute('data-turns'), turn, `${dir}, closing`)
          await toggle(true)
          assert.equal(await chevron.getAttribute('data-turns'), `${turn}; ${turn}`, `${dir}, opening`)

          await page.emulateMedia({ reducedMotion: 'reduce' })
          await toggle(false)
          await toggle(true)
          assert.equal(await chevron.getAttribute('data-turns'), `${turn}; ${turn}`, `${dir}, reduced motion`)
        }
      },
    },
    {
      title: "keeps Sidebar 02's search field 32px tall in the phone drawer, where its text grows to 16px",
      async run(t, { open, trigger }) {
        let page = await open(t, '/sidebar-02', { width: 390 })
        await trigger(page).click()
        let drawer = page.getByRole('dialog')
        await drawer.waitFor()
        let field = drawer.getByRole('textbox', { name: 'Search' })
        let measured = await field.evaluate((input) => ({
          height: input.getBoundingClientRect().height,
          fontSize: getComputedStyle(input).fontSize,
        }))
        assert.equal(measured.fontSize, '16px')
        assert.ok(Math.abs(measured.height - 32) <= 0.5, `the field is ${measured.height}px tall`)

        // Typing keeps the field's height and shows the text.
        await field.fill('Routing')
        assert.equal(await field.inputValue(), 'Routing')
        let height = await field.evaluate((input) => input.getBoundingClientRect().height)
        assert.ok(Math.abs(height - 32) <= 0.5, `the field is ${height}px tall with text`)
      },
    },
    {
      title:
        "chooses Sidebar 02's version by pointer and keyboard, names it on the switcher and gives focus back to it",
      async run(t, { open, waitForFocus }) {
        let page = await open(t, '/sidebar-02')
        let menu = page.getByRole('menu')
        let versions = menu.getByRole('group', { name: 'Version' }).getByRole('menuitemradio')

        await page.getByRole('button', { name: 'Documentation v1.0.1' }).click()
        await menu.waitFor()
        assert.deepEqual(await checked(versions), ['true', 'false', 'false'])
        assert.deepEqual(await findAccessibilityViolations(page), [])
        await versions.nth(2).click()
        await menu.waitFor({ state: 'hidden' })
        let beta = page.getByRole('button', { name: 'Documentation v2.0.0-beta1' })
        await waitForFocus(beta)

        // From the keyboard: End and Home reach the last and first versions, and Space chooses one.
        await page.keyboard.press('Enter')
        await menu.waitFor()
        assert.deepEqual(await checked(versions), ['false', 'false', 'true'])
        await waitForFocus(versions.nth(0))
        await page.keyboard.press('End')
        await waitForFocus(versions.nth(2))
        await page.keyboard.press('Home')
        await waitForFocus(versions.nth(0))
        await page.keyboard.press('Space')
        await menu.waitFor({ state: 'hidden' })
        await waitForFocus(page.getByRole('button', { name: 'Documentation v1.0.1' }))
      },
    },
    {
      title: "renders Sidebar 02's open sections, chosen version and its menu without JavaScript",
      async run(t, { open }) {
        let page = await open(t, '/sidebar-02', { javaScript: false })
        // Every section starts open, so its pages show before any script runs.
        let sections = page.locator('[data-slot="sidebar-content"] button[aria-expanded]')
        assert.deepEqual(
          await sections.evaluateAll((buttons) => buttons.map((button) => button.getAttribute('aria-expanded'))),
          ['true', 'true', 'true', 'true', 'true'],
        )
        assert.ok(await page.getByRole('link', { name: 'Contribution Guide' }).isVisible())

        let switcher = page.getByRole('button', { name: 'Documentation v1.0.1' })
        await switcher.click()
        let versions = page.getByRole('menu').getByRole('menuitemradio')
        await versions.first().waitFor()
        assert.deepEqual(await versions.allTextContents(), ['v1.0.1', 'v1.1.0-alpha', 'v2.0.0-beta1'])
        assert.deepEqual(await checked(versions), ['true', 'false', 'false'])
      },
    },
  ],
} satisfies SidebarBlockTests

/** Each radio item's aria-checked, in order. */
function checked(items: Locator) {
  return items.evaluateAll((elements) => elements.map((element) => element.getAttribute('aria-checked')))
}
