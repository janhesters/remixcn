import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { createCalendarExamples } from './fixtures/calendar/server.tsx'

// The fixture's today is Friday 2026-10-30, so "In 2 days" is Sunday 2026-11-01.
async function open(t: TestContext) {
  let examples = await createCalendarExamples()
  t.after(() => void examples.close())
  let page = await t.serve(await createTestServer(examples.fetch))
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  let scope = page.locator('[data-example="date-picker-natural-language"]')
  return {
    page,
    scope,
    input: scope.getByRole('textbox', { name: 'Schedule Date' }),
    description: scope.locator('[data-slot="field-description"]'),
    content: '[data-example="date-picker-natural-language"] [data-slot="popover-content"]',
  }
}

describe('natural language date picker', () => {
  it('read typed words, keep the last day for words it can not read, and pick from the keyboard', async (t) => {
    let { page, input, description, content } = await open(t)
    assert.equal(await input.inputValue(), 'In 2 days')
    assert.equal(await description.textContent(), 'Your post will be published on November 01, 2026.')
    assert.equal(await input.getAttribute('aria-describedby'), await description.getAttribute('id'))

    await input.fill('next friday')
    assert.equal(await description.textContent(), 'Your post will be published on November 06, 2026.')
    await input.fill('next fortnight')
    assert.equal(await description.textContent(), 'Your post will be published on November 06, 2026.')

    await input.press('ArrowDown')
    await page.waitForFunction(() => document.activeElement?.getAttribute('data-day') === '2026-11-06')
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('Enter')
    await page.waitForFunction((selector) => !document.querySelector(selector)?.matches(':popover-open'), content)
    assert.equal(await input.inputValue(), 'November 07, 2026')
    assert.equal(await description.textContent(), 'Your post will be published on November 07, 2026.')
    await page.waitForFunction(
      () => document.activeElement === document.querySelector('[data-example="date-picker-natural-language"] input'),
    )
  })

  it('open the calendar from its button on the day the field names, and write the picked day back in words', async (t) => {
    let { page, scope, input, description, content } = await open(t)
    await input.fill('December 24')
    await scope.getByRole('button', { name: 'Select date', exact: true }).click()
    await page.waitForFunction(() => document.activeElement?.getAttribute('data-day') === '2026-12-24')
    await page.locator(`${content} [data-day="2026-12-31"]:not([data-outside]) > button`).click()
    await page.waitForFunction((selector) => !document.querySelector(selector)?.matches(':popover-open'), content)
    assert.equal(await input.inputValue(), 'December 31, 2026')
    assert.equal(await description.textContent(), 'Your post will be published on December 31, 2026.')
  })
})
