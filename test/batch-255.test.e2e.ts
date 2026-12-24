import type { Locator } from 'playwright'
import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { createTraceExamples } from './fixtures/trace/server.tsx'

// The Trace examples play their turns on timers. The clock stands still, so
// a step happens only when the test moves it on.
async function openTrace(t: TestContext) {
  let examples = await createTraceExamples()
  t.after(() => void examples.close())

  let server = await createTestServer(examples.fetch)
  let page = await t.serve(server)
  await page.clock.install()
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.goto('/')
  await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  await page.clock.pauseAt(Date.now() + 60_000)
  return page
}

describe('Trace command rows', () => {
  it('open a running command from the keyboard, and keep it open as its result arrives', async (t) => {
    let page = await openTrace(t)
    let calls = page.locator('[data-example="Tool calls"]').first()

    await calls.getByRole('button', { name: 'Send message' }).click()
    await page.clock.runFor(300)
    let running = calls.getByRole('button', { name: 'Running node --version' })
    await running.waitFor()
    assert.equal(await running.getAttribute('aria-expanded'), 'false')

    await running.focus()
    await page.keyboard.press('Enter')
    await page.clock.runFor(50)
    assert.equal(await running.getAttribute('aria-expanded'), 'true')

    await page.clock.runFor(700)
    let done = calls.getByRole('button', { name: 'Ran node --version' })
    await done.waitFor()
    assert.equal(await done.getAttribute('aria-expanded'), 'true')
    assert.ok(await calls.getByText('v24.18.0').isVisible())
  })

  it('keep a command closed when the reader closes it while it runs, though the demo opens it when done', async (t) => {
    let page = await openTrace(t)
    let demo = page.locator('[data-example="Demo"]').first()

    await demo.getByRole('button', { name: 'Replay' }).click()
    let diff = demo.getByRole('button', { name: /^Running git diff/ })
    for (let step = 0; step < 40 && !(await diff.count()); step++) await page.clock.runFor(100)
    await diff.waitFor()

    await diff.focus()
    await page.keyboard.press('Enter')
    await page.clock.runFor(50)
    assert.equal(await diff.getAttribute('aria-expanded'), 'true')
    await page.keyboard.press('Enter')
    await page.clock.runFor(50)
    assert.equal(await diff.getAttribute('aria-expanded'), 'false')

    let ran = demo.getByRole('button', { name: /^Ran git diff/ })
    for (let step = 0; step < 40 && !(await ran.count()); step++) await page.clock.runFor(100)
    assert.equal(await ran.getAttribute('aria-expanded'), 'false')
  })
})

describe('Trace answers', () => {
  /** The space below the steps: down to the answer, or to the end of their message while no answer shows. */
  function spaceBelowSteps(example: Locator) {
    return example.evaluate((element) => {
      let steps = element.querySelector('[data-slot="message-content"] > [data-slot="trace"]')!
      let answer = steps.parentElement!.querySelector(':scope > p')
      let end = steps.getBoundingClientRect().bottom
      let next = answer ? answer.getBoundingClientRect().top : steps.parentElement!.getBoundingClientRect().bottom
      return { answered: answer !== null, space: Math.round((next - end) * 100) / 100 }
    })
  }

  for (let [title, start] of [
    ['Demo', 'Replay'],
    ['Reasoning', 'Send message'],
    ['Tool calls', 'Send message'],
  ] as const) {
    it(`sit 16px below the steps of ${title}, with no empty space before they arrive`, async (t) => {
      let page = await openTrace(t)
      let example = page.locator(`[data-example="${title}"]`).first()
      if (title === 'Demo') assert.deepEqual(await spaceBelowSteps(example), { answered: true, space: 16 })

      await example.getByRole('button', { name: start }).click()
      let waiting = 0
      let read = await spaceBelowSteps(example)
      for (; !read.answered && waiting < 100; waiting++) {
        assert.equal(read.space, 0, `step ${waiting}`)
        await page.clock.runFor(100)
        read = await spaceBelowSteps(example)
      }
      assert.ok(waiting > 5, 'the steps play before the answer')
      assert.deepEqual(read, { answered: true, space: 16 })
    })
  }
})
