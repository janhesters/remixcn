import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'
import type { BrowserContext } from 'playwright'

import { findAccessibilityViolations } from './accessibility.ts'
import { createThinkingExamples } from './fixtures/thinking/server.tsx'
import { createHold } from './held-entry.ts'
import type { Hold } from './held-entry.ts'

// Pages open with reduced motion, so panels move in 0s and running titles
// don't shimmer. With a hold, the entry module waits for the test's release,
// so the page stays as the server rendered it until then.
async function open(t: TestContext, { hold }: { hold?: Hold } = {}) {
  let examples = await createThinkingExamples()
  t.after(() => void examples.close())

  let server = await createTestServer(examples.fetch)
  // The runner runs cleanups in the order they were added, and t.serve() adds the
  // close of its page and server. So the contexts a test opens beside that page
  // close first: a connection one keeps open would hold the server's close (#93).
  let contexts: BrowserContext[] = []
  t.after(() => Promise.all(contexts.map((context) => context.close())))
  let page = await t.serve(server)
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  if (hold) await hold.attach(page, '**/entry.ts*')
  // A held entry module also holds the load event, so such a page is read once it commits.
  await page.goto('/', { waitUntil: hold ? 'commit' : 'load' })
  if (!hold) await page.locator('html[data-ready]').waitFor({ state: 'attached' })

  async function withoutJavaScript() {
    let context = await page.context().browser()!.newContext({ javaScriptEnabled: false, baseURL: server.baseUrl })
    contexts.push(context)
    let staticPage = await context.newPage()
    await staticPage.goto('/')
    return staticPage
  }

  return { page, server, withoutJavaScript }
}

type Page = Awaited<ReturnType<typeof open>>['page']

function example(page: Page, title: string) {
  return page.locator(`[data-example="${title}"]`).first()
}

function focusedText(page: Page) {
  return page.evaluate(() => document.activeElement?.textContent?.replace(/\s+/g, ' ').trim())
}

/** Each row's status, each line's spoken text and each trigger's state, as the server renders them and hydration must keep them. */
function states(page: Page) {
  return page
    .locator('[data-slot="trace"][data-status], [data-slot="trace-line"], [aria-expanded]')
    .evaluateAll((nodes) =>
      nodes.map((node) =>
        [
          node.getAttribute('data-status'),
          node.getAttribute('aria-expanded'),
          node.textContent?.replace(/\s+/g, ' ').trim().slice(0, 40),
        ].join(' '),
      ),
    )
}

describe('Chain of Thought, Reasoning and Plan examples', () => {
  it('render each named state: finished open, collapsed closed, in progress open, and empty as a plain line', async (t) => {
    let { page } = await open(t)
    let expanded = (title: string, name: string | RegExp) =>
      example(page, title).getByRole('button', { name, exact: true }).first().getAttribute('aria-expanded')

    assert.equal(await expanded('Chain of thought: finished', 'Researched in 5 steps'), 'true')
    assert.equal(await expanded('Chain of thought: collapsed', 'Researched in 5 steps'), 'false')
    assert.equal(await expanded('Chain of thought: in progress', 'Researching (in progress)'), 'true')
    assert.equal(await expanded('Chain of thought: failed', 'Researched in 2 steps, 1 failed (failed)'), 'true')
    assert.equal(await expanded('Reasoning: finished', 'Thought 12s'), 'true')
    assert.equal(await expanded('Reasoning: collapsed', 'Thought 12s'), 'false')
    assert.equal(await expanded('Reasoning: in progress', 'Thinking (in progress)'), 'true')
    assert.equal(await expanded('Plan: in progress', 'Plan: migrate to Base UI 2 of 4 done (in progress)'), 'true')
    assert.equal(await expanded('Plan: finished', 'Plan: migrate to Base UI 4 of 4 done'), 'true')
    assert.equal(await expanded('Plan: collapsed', 'Plan: migrate to Base UI 4 of 4 done'), 'false')

    // Before anything arrives, there's nothing to open: a line that says it runs, and no button.
    for (let [title, text] of [
      ['Chain of thought: empty', 'Researching (in progress)'],
      ['Reasoning: empty', 'Thinking (in progress)'],
      ['Plan: empty', 'Planning (in progress)'],
    ]) {
      let empty = example(page, title)
      assert.equal(await empty.getByRole('button').count(), 0, title)
      assert.equal(
        await empty.locator('[data-slot="trace-line"]').evaluate((line) => line.textContent?.replace(/\s+/g, ' ')),
        text,
      )
    }

    // A plan's steps say where they stand; a check, a dot or a circle alone wouldn't.
    assert.deepEqual(
      await example(page, 'Plan: in progress')
        .locator('[data-plan-step]')
        .evaluateAll((steps) => steps.map((step) => step.textContent?.replace(/\s+/g, ' ').trim())),
      [
        'Install @base-ui/react',
        'Replace the Radix imports',
        'Rename asChild to render (in progress)',
        'Run the type checker (not started)',
      ],
    )
    assert.equal(
      await page
        .locator('[data-slot="trace-icon"]')
        .evaluateAll((icons) => icons.every((icon) => icon.getAttribute('aria-hidden') === 'true')),
      true,
    )
  })

  it('open and close the summary and its steps with Enter, Space and the pointer, and keep the steps open inside a closed summary', async (t) => {
    let { page } = await open(t)
    let finished = example(page, 'Chain of thought: finished')
    let summary = finished.getByRole('button', { name: 'Researched in 5 steps', exact: true })
    let search = finished.getByRole('button', { name: 'Searched the web for image cache key', exact: true })

    await search.focus()
    await page.keyboard.press('Enter')
    assert.equal(await search.getAttribute('aria-expanded'), 'true')
    await finished.getByText('docs.example.com').waitFor()

    // Tab moves from the step to the link step, past the badges, which aren't tab stops.
    await page.keyboard.press('Tab')
    assert.equal(await focusedText(page), 'Read the image optimization docs')
    assert.equal(
      await page.evaluate(() => document.activeElement?.getAttribute('href')),
      'https://nextjs.org/docs/app/api-reference/components/image',
    )

    await summary.focus()
    await page.keyboard.press(' ')
    assert.equal(await summary.getAttribute('aria-expanded'), 'false')
    await summary.click()
    assert.equal(await summary.getAttribute('aria-expanded'), 'true')
    assert.equal(await search.getAttribute('aria-expanded'), 'true')
    await finished.getByText('docs.example.com').waitFor()

    // Opening a step leaves the summary as it was.
    let chart = finished.getByRole('button', { name: 'Charted the last five deploys', exact: true })
    await chart.click()
    await finished.getByRole('img', { name: 'Deploy time per phase' }).waitFor()
    await finished.getByText('Image optimization takes most of each deploy.').waitFor()
    assert.equal(await summary.getAttribute('aria-expanded'), 'true')

    let failed = example(page, 'Chain of thought: failed')
    await failed.getByRole('button', { name: 'Failed to search the web for image cache key (failed)' }).click()
    await failed.getByText('Search timed out after 30s').waitFor()
  })

  it("follow the finished summary's link step to the docs it read", async (t) => {
    let { page } = await open(t)
    // The docs are the real Image reference upstream links. The test answers for
    // the site, so it runs offline and doesn't depend on that site's uptime.
    await page
      .context()
      .route('https://nextjs.org/**', (route) =>
        route.fulfill({ contentType: 'text/html', body: '<title>Image component reference</title>' }),
      )
    let link = example(page, 'Chain of thought: finished').getByRole('link', {
      name: 'Read the image optimization docs',
      exact: true,
    })

    await link.focus()
    await page.keyboard.press('Enter')
    await page.waitForURL('https://nextjs.org/docs/app/api-reference/components/image', { timeout: 5_000 })
    assert.equal(await page.title(), 'Image component reference')
  })

  it("stream reasoning open while it runs and closed once it's done, and keep the reader's choice", async (t) => {
    let { page } = await open(t)
    let demo = example(page, 'Reasoning: demo')

    // Left alone, it follows the stream.
    await demo.getByRole('button', { name: 'Run', exact: true }).click()
    let thinking = demo.getByRole('button', { name: 'Thinking (in progress)', exact: true })
    await thinking.waitFor()
    assert.equal(await thinking.getAttribute('aria-expanded'), 'true')
    let thought = demo.getByRole('button', { name: 'Thought 5s', exact: true })
    await thought.waitFor({ timeout: 15_000 })
    assert.equal(await thought.getAttribute('aria-expanded'), 'false')
    await demo.getByText('Image optimization is the bottleneck.', { exact: false }).waitFor()

    // Closed by the reader while it streams, it stays closed as text arrives and when it ends.
    await demo.getByRole('button', { name: 'Run again' }).click()
    await thinking.click()
    assert.equal(await thinking.getAttribute('aria-expanded'), 'false')
    await demo.locator('[data-slot="reasoning-content"]').waitFor({ state: 'hidden' })
    await thought.waitFor({ timeout: 15_000 })
    assert.equal(await thought.getAttribute('aria-expanded'), 'false')

    // Opened by the reader once it's done, it stays open.
    await thought.click()
    assert.equal(await thought.getAttribute('aria-expanded'), 'true')
    await demo.getByText('I should check what the cache key is built from.').waitFor()

    // A new run follows the stream again.
    await demo.getByRole('button', { name: 'Run again' }).click()
    await thinking.waitFor()
    assert.equal(await thinking.getAttribute('aria-expanded'), 'true')
  })

  it('open the chain of thought while its steps run, close it with the answer, and keep it closed once the reader closes it', async (t) => {
    let { page } = await open(t)
    let demo = example(page, 'Chain of thought: demo')

    await demo.getByRole('button', { name: 'Run', exact: true }).click()
    let running = demo.getByRole('button', { name: 'Researching (in progress)', exact: true })
    await running.waitFor()
    assert.equal(await running.getAttribute('aria-expanded'), 'true')
    await demo.getByRole('button', { name: 'Read the build log for dpl_8Kx2', exact: true }).waitFor()
    let done = demo.getByRole('button', { name: 'Researched in 3 steps', exact: true })
    await done.waitFor({ timeout: 15_000 })
    assert.equal(await done.getAttribute('aria-expanded'), 'false')

    await demo.getByRole('button', { name: 'Run again' }).click()
    await running.click()
    assert.equal(await running.getAttribute('aria-expanded'), 'false')
    await demo.locator('[data-slot="trace-title"]', { hasText: 'Searching the web' }).waitFor({ state: 'attached' })
    assert.equal(await running.getAttribute('aria-expanded'), 'false')
    await done.waitFor({ timeout: 15_000 })
    assert.equal(await done.getAttribute('aria-expanded'), 'false')
    assert.equal(await demo.getByRole('button', { name: /^Searched the code for cacheKey/ }).isVisible(), false)
  })

  it("count a streamed plan's steps up while it stays as open or closed as the reader left it", async (t) => {
    let { page } = await open(t)
    let demo = example(page, 'Plan: demo')

    await demo.getByRole('button', { name: 'Run', exact: true }).click()
    await demo.getByText('Planning').waitFor()
    let plan = demo.getByRole('button', { name: /^Plan: migrate to Base UI \d of 4 done \(in progress\)$/ })
    await plan.waitFor()
    assert.equal(await plan.getAttribute('aria-expanded'), 'true')

    await plan.click()
    assert.equal(await plan.getAttribute('aria-expanded'), 'false')
    await demo
      .getByRole('button', { name: 'Plan: migrate to Base UI 2 of 4 done (in progress)' })
      .waitFor({ timeout: 10_000 })
    assert.equal(await plan.getAttribute('aria-expanded'), 'false')

    let done = demo.getByRole('button', { name: 'Plan: migrate to Base UI 4 of 4 done', exact: true })
    await done.waitFor({ timeout: 15_000 })
    await demo.getByText('Migrated Dialog and Alert Dialog.', { exact: false }).waitFor({ timeout: 5_000 })
    assert.equal(await done.getAttribute('aria-expanded'), 'false')
    await done.click()
    assert.equal(await demo.locator('[data-plan-step="done"]').count(), 4)

    // A replay clears the steps for a moment; the plan stays as the reader left it.
    await done.click()
    await demo.getByRole('button', { name: 'Run again', exact: true }).click()
    await demo.getByText('Planning').waitFor()
    await plan.waitFor()
    assert.equal(await plan.getAttribute('aria-expanded'), 'false')
  })

  it("keep a plan's action outside its trigger, and run it", async (t) => {
    let { page } = await open(t)
    let plan = example(page, 'Plan: with actions')
    let trigger = plan.getByRole('button', { name: /^Plan: migrate to Base UI/ })
    let approve = plan.getByRole('button', { name: 'Approve', exact: true })

    assert.equal(await trigger.locator('button').count(), 0)
    await approve.focus()
    await page.keyboard.press('Enter')
    await plan.getByText('The agent starts with the first step.').waitFor()
    assert.equal(
      await page.evaluate(() => {
        let focused = document.activeElement
        return focused?.localName === 'button' ? focused.textContent : focused?.localName
      }),
      'Approved',
    )
    assert.equal(await trigger.getAttribute('aria-expanded'), 'true')
    await trigger.click()
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
    await plan.getByRole('button', { name: 'Approved', exact: true }).waitFor()
  })

  it('render the first state on the server, keep it through hydration, and change nothing without JavaScript', async (t) => {
    let hold = createHold(t)
    let { page, server, withoutJavaScript } = await open(t, { hold })
    // The parser has read the whole page once it leaves "loading", before the held module could run.
    await page.waitForFunction(() => document.readyState !== 'loading')
    let before = await states(page)
    assert.equal(await page.locator('html[data-ready]').count(), 0, 'the first sample reads the server HTML')
    assert.ok(before.length > 0, 'the server renders lines')
    hold.release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    assert.deepEqual(await states(page), before)

    let staticPage = await withoutJavaScript()
    assert.deepEqual(await states(staticPage), before)
    let summary = staticPage
      .locator('[data-example="Chain of thought: collapsed"]')
      .getByRole('button', { name: 'Researched in 5 steps' })
    assert.equal(await summary.getAttribute('type'), 'button')
    await summary.click()
    assert.equal(await summary.getAttribute('aria-expanded'), 'false')
    assert.equal(staticPage.url(), `${server.baseUrl}/`)
    // The closed summary's steps are in the page, hidden, and an open one's link step works.
    let closed = staticPage.locator('[data-example="Chain of thought: collapsed"] ol')
    assert.equal(await closed.locator('> li').count(), 5)
    assert.equal(await closed.isVisible(), false)
    assert.equal(
      await staticPage
        .locator('[data-example="Chain of thought: finished"]')
        .getByRole('link', { name: 'Read the image optimization docs', exact: true })
        .getAttribute('href'),
      'https://nextjs.org/docs/app/api-reference/components/image',
    )
    // A closed reasoning row's text is in the page, hidden, so it reads before hydration.
    let closedText = staticPage.locator('[data-example="Reasoning: collapsed"] [data-slot="reasoning-content"]')
    assert.match((await closedText.textContent()) ?? '', /Image optimization takes 3m 50s\./)
    assert.equal(await closedText.isVisible(), false)

    // A closed plan's steps are in the server's page, hidden.
    let closedSteps = staticPage.locator('[data-example="Plan: collapsed"] [data-plan-step]')
    assert.equal(await closedSteps.count(), 4)
    assert.equal(await closedSteps.first().isVisible(), false)

    // Rendered outside any client entry, the parts show their first state and stay put.
    let serverOnly = page.locator('[data-example="Server only"]')
    let reasoning = serverOnly.getByRole('button', { name: 'Thought 4s', exact: true })
    assert.equal(await reasoning.getAttribute('aria-expanded'), 'false')
    await reasoning.click()
    assert.equal(await reasoning.getAttribute('aria-expanded'), 'false')
    assert.equal(
      await serverOnly
        .getByRole('button', { name: 'Plan: key the image cache 1 of 2 done', exact: true })
        .getAttribute('aria-expanded'),
      'true',
    )
  })

  it("pass axe's WCAG 2.2 A and AA rules in both color schemes, with rows open and the demos run", async (t) => {
    let { page } = await open(t)
    await example(page, 'Chain of thought: finished')
      .getByRole('button', { name: 'Searched the web for image cache key' })
      .click()
    await example(page, 'Chain of thought: finished')
      .getByRole('button', { name: 'Charted the last five deploys' })
      .click()
    // One demo at a time: a demo that streams above moves the Run buttons below it,
    // so a click could land where the button was and leave its demo unrun (#171).
    for (let [title, answer] of [
      ['Chain of thought: demo', 'Key it on the image directory instead.'],
      ['Reasoning: demo', 'Image optimization is the bottleneck.'],
      ['Plan: demo', 'Migrated Dialog and Alert Dialog.'],
    ]) {
      await example(page, title).getByRole('button', { name: 'Run', exact: true }).click()
      await example(page, title).getByText(answer, { exact: false }).waitFor({ timeout: 15_000 })
    }

    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme })
      assert.deepEqual(await findAccessibilityViolations(page), [], colorScheme)
    }
  })

  it('mirror the chevrons and start lines on the right in right-to-left text', async (t) => {
    let { page } = await open(t)
    let rtl = page.locator('[dir="rtl"]')
    let line = rtl.locator('[data-slot="trace-line"]').first()
    let icon = line.locator('[data-slot="trace-icon"]').first()
    let title = line.locator('[data-slot="trace-title"]').first()

    let [iconBox, titleBox] = await Promise.all([icon.boundingBox(), title.boundingBox()])
    assert.ok(iconBox!.x > titleBox!.x, 'the icon sits to the right of the title')
    let link = rtl.locator('li > a [data-slot="trace-icon"]').last()
    assert.equal(await link.evaluate((element) => getComputedStyle(element).transform), 'matrix(-1, 0, 0, 1, 0, 0)')
  })

  it('reflow to a 320px wide viewport without scrolling sideways, also with text at 200%', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 640 })
    await example(page, 'Chain of thought: finished')
      .getByRole('button', { name: 'Searched the web for image cache key' })
      .click()
    await example(page, 'Chain of thought: finished')
      .getByRole('button', { name: 'Charted the last five deploys' })
      .click()

    for (let fontSize of ['', '32px']) {
      for (let colorScheme of ['light', 'dark'] as const) {
        await page.emulateMedia({ colorScheme })
        await page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)

        let { width, overflowing } = await page.evaluate(() => ({
          width: document.documentElement.scrollWidth,
          overflowing: [...document.body.querySelectorAll('*')]
            .filter((element) => element.getBoundingClientRect().right > innerWidth)
            .map((element) => `${element.localName}: ${element.textContent?.trim().slice(0, 40)}`)
            .at(-1),
        }))
        assert.equal(width, 320, `${colorScheme}, root font size ${fontSize || 'default'}: ${width}px, ${overflowing}`)
        // An action beside the plan moves under it instead of squeezing the title to a letter per line.
        let [withAction, plain] = await Promise.all(
          ['Plan: with actions', 'Plan: in progress'].map((name) =>
            example(page, name)
              .locator('[data-slot="trace-title"]')
              .first()
              .evaluate((element) => {
                let broken: string[] = []
                let walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
                for (let node = walker.nextNode(); node; node = walker.nextNode()) {
                  for (let match of node.textContent!.matchAll(/\S+/g)) {
                    let [first, last] = [match.index, match.index + match[0].length - 1].map((offset) => {
                      let range = document.createRange()
                      range.setStart(node, offset)
                      range.setEnd(node, offset + 1)
                      return range.getBoundingClientRect()
                    })
                    if (Math.abs(first!.bottom - last!.bottom) > 1) broken.push(match[0])
                  }
                }
                return { width: element.getBoundingClientRect().width, broken }
              }),
          ),
        )
        assert.ok(
          withAction!.width >= plain!.width - 1 || withAction!.broken.length === 0,
          `${colorScheme}, root font size ${fontSize || 'default'}: the title is ${withAction!.width}px wide, ${plain!.width}px without an action, and breaks ${JSON.stringify(withAction!.broken)}`,
        )
      }
    }
  })
})
