import * as assert from 'remix/assert'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createAgentWorkExamples } from './fixtures/agent-work/server.tsx'
import { createHold } from './held-entry.ts'
import type { Hold } from './held-entry.ts'
import { phase, probe } from './phases.ts'
import { serveExamples } from './serve-examples.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#655).
const it = probe('agent-work')

// Pages open with reduced motion, so panels move in 0s and running titles
// don't shimmer. With a hold, the entry module waits for the test's release,
// so the page stays as the server rendered it until then.
async function open(t: TestContext, { hold }: { hold?: Hold } = {}) {
  let { page, server, newPage } = await serveExamples(t, 'agent work', createAgentWorkExamples)
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  if (hold) await hold.attach(page, '**/entry.ts*')
  // A held entry module also holds the load event, so such a page is read once it commits.
  await page.goto('/', { waitUntil: hold ? 'commit' : 'domcontentloaded' })
  if (!hold) await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
  return { page, server, newPage }
}

type Page = Awaited<ReturnType<typeof open>>['page']

function example(page: Page, title: string) {
  return page.locator(`[data-example="${title}"]`).first()
}

/** The states the server renders, which hydration must keep. */
function states(page: Page) {
  return page
    .locator(
      '[data-slot="trace-line"], [data-slot="trace-trigger"], [data-slot="trace-content"], [data-task-status], [data-todo-status], [data-slot="subagent-trigger"], [data-slot="subagent-content"], [data-subagent-status]',
    )
    .evaluateAll((nodes) =>
      nodes.map((node) =>
        [
          node.getAttribute('data-slot'),
          node.getAttribute('data-status'),
          node.getAttribute('data-subagent-status'),
          node.getAttribute('aria-expanded'),
          node.getAttribute('hidden'),
          node.textContent?.trim().slice(0, 24),
        ].join(' '),
      ),
    )
}

/** Records every text the example's live region shows from now on. */
async function recordAnnouncements(page: Page, title: string) {
  await example(page, title)
    .locator('[data-slot="trace-announcer"]')
    .first()
    .evaluate((node, key) => {
      let seen: string[] = []
      ;(window as unknown as Record<string, string[]>)[key] = seen
      new MutationObserver(() => seen.push(node.textContent?.trim() ?? '')).observe(node, {
        childList: true,
        characterData: true,
        subtree: true,
      })
    }, title)
  return () => page.evaluate((key) => (window as unknown as Record<string, string[]>)[key], title)
}

describe('Task, Queue and Subagent examples', () => {
  it('name each task, todo and run by its title and status, in words', async (t) => {
    let { page } = await open(t)
    let tasks = example(page, 'Task states')

    for (let name of [
      'Found the project files',
      'Failed to update the page metadata (failed)',
      'Optimizing the Open Graph image Cancelled',
      'Running the metadata tests (in progress)',
    ]) {
      await tasks.getByRole('button', { name, exact: true }).waitFor()
    }
    let queue = example(page, 'Queue descriptions')
    await queue.getByRole('button', { name: '3 to do', exact: true }).waitFor()
    await queue
      .getByRole('button', { name: 'Fix the focus ring on the select trigger (in progress)', exact: true })
      .waitFor()
    let runs = example(page, 'Subagent states')
    for (let name of [
      'Ran the research agent 48s',
      'Ran the history agent 12s',
      'Failed to run the benchmark agent 3s (failed)',
      'Running the docs agent Cancelled',
    ]) {
      await runs.getByRole('button', { name, exact: true }).waitFor()
    }
    assert.equal(
      await page
        .locator('[data-slot="trace-icon"]')
        .evaluateAll((icons) => icons.every((icon) => icon.getAttribute('aria-hidden') === 'true')),
      true,
    )
  })

  it("follow a step's link to the file it read on the same page, keeping the task open", async (t) => {
    let { page, server } = await open(t)
    let tasks = example(page, 'Task states')
    let found = tasks.getByRole('button', { name: 'Found the project files', exact: true })
    await found.click()
    assert.equal(await found.getAttribute('aria-expanded'), 'true')
    // A reload would drop this mark and close the task again.
    await page.evaluate(() => Object.assign(window, { stayed: true }))

    for (let [name, id, file] of [
      ['Read app/layout.tsx', 'app-layout', 'app/layout.tsx'],
      ['Read app/page.tsx', 'app-page', 'app/page.tsx'],
    ]) {
      let link = tasks.getByRole('link', { name, exact: true })
      await link.focus()
      await page.keyboard.press('Enter')
      await page.waitForURL(`${server.baseUrl}/#${id}`, { timeout: 5_000 })
      let target = page.locator(':target')
      assert.equal(await target.getAttribute('id'), id)
      assert.equal(await page.locator(`[data-example="${file}"]`).locator(`#${id}`).count(), 1)
      let { top, bottom } = await target.evaluate((node) => node.getBoundingClientRect().toJSON())
      // Within a pixel, since the page scrolls by fractions.
      let height = await page.evaluate(() => innerHeight)
      assert.ok(top > -1 && bottom < height + 1, `${file} scrolled into view: ${top} to ${bottom} of ${height}`)
    }
    assert.equal(await page.evaluate(() => (window as unknown as { stayed?: boolean }).stayed), true)
    assert.equal(await found.getAttribute('aria-expanded'), 'true')
  })

  it('open and close tasks, todos and runs with Enter, Space and Tab, keeping steps out of the tab order', async (t) => {
    let { page } = await open(t)
    let tasks = example(page, 'Task states')
    let found = tasks.getByRole('button', { name: 'Found the project files', exact: true })

    await found.focus()
    await page.keyboard.press('Enter')
    assert.equal(await found.getAttribute('aria-expanded'), 'true')
    // The steps are text, and the two links read their files.
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), 'Read app/layout.tsx')
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press(' ')
    assert.equal(await found.getAttribute('aria-expanded'), 'false')
    await page.keyboard.press('Tab')
    assert.equal(
      await page.evaluate(() => document.activeElement?.textContent?.trim()),
      'Failed to update the page metadata (failed)',
    )

    let completed = example(page, 'Queue descriptions').getByRole('button', { name: '2 completed' })
    await completed.focus()
    await page.keyboard.press('Enter')
    assert.equal(await completed.getAttribute('aria-expanded'), 'true')
    let guide = example(page, 'Queue descriptions').getByRole('button', { name: 'Write the migration guide' })
    await page.keyboard.press('Tab')
    assert.equal(await guide.evaluate((node) => node === document.activeElement), true)
    await page.keyboard.press('Enter')
    await example(page, 'Queue descriptions')
      .getByText('Cover the renamed props and the new data attributes.')
      .waitFor()

    let research = example(page, 'Subagent states').getByRole('button', { name: /^Ran the research agent/ })
    await research.focus()
    await page.keyboard.press('Enter')
    assert.equal(await research.getAttribute('aria-expanded'), 'false')
  })

  it('open and close the right-to-left tasks with Enter once the page hydrates', async (t) => {
    let { page } = await open(t)
    let tasks = example(page, 'مهام')
    let found = tasks.getByRole('button', { name: 'تم العثور على ملفات المشروع', exact: true })
    let step = tasks.getByText('تمت قراءة app/page.tsx')
    assert.equal(await found.getAttribute('aria-expanded'), 'false')
    assert.equal(await step.isVisible(), false)

    await found.focus()
    await page.keyboard.press('Enter')
    assert.equal(await found.getAttribute('aria-expanded'), 'true')
    await step.waitFor()
    await page.keyboard.press('Enter')
    assert.equal(await found.getAttribute('aria-expanded'), 'false')
  })

  it('play the task demo, keep a task the reader opened open, and cancel the running step on Stop', async (t) => {
    let { page } = await open(t)
    let demo = example(page, 'Task demo')
    // A new run renders a new list, with its own live region.
    await demo.getByRole('button', { name: 'Run again' }).click()
    let seen = await recordAnnouncements(page, 'Task demo')
    let finding = demo.getByRole('button', { name: /^Finding the project files/ })
    await finding.waitFor()
    assert.equal(await finding.getAttribute('aria-expanded'), 'true')

    let found = demo.getByRole('button', { name: 'Found the project files', exact: true })
    await found.waitFor({ timeout: 10_000 })
    assert.equal(await found.getAttribute('aria-expanded'), 'false')
    await found.click()

    let updating = demo.getByRole('button', { name: /^Updating the page metadata/ })
    await updating.waitFor({ timeout: 5_000 })
    await demo.getByRole('button', { name: 'Stop' }).click()

    await demo.getByRole('button', { name: 'Updating the page metadata Cancelled', exact: true }).waitFor()
    // It stopped running, so it closes, with its cancelled step kept inside.
    let cancelled = demo.getByRole('button', { name: 'Updating the page metadata Cancelled', exact: true })
    assert.equal(await cancelled.getAttribute('aria-expanded'), 'false')
    assert.equal(await demo.locator('[data-step-status="cancelled"]').textContent(), 'Editing app/layout.tsx Cancelled')
    assert.equal(await found.getAttribute('aria-expanded'), 'true')
    await demo.getByRole('button', { name: 'Run again' }).focus()
    let announced = await seen()
    assert.ok(
      announced.some((message) => message.includes('Found the project files')),
      announced.join(' | '),
    )
    assert.ok(
      announced.some((message) => message.includes('Updating the page metadata Cancelled')),
      announced.join(' | '),
    )

    // A new run starts over, and runs to the end.
    await demo.getByRole('button', { name: 'Run again' }).click()
    assert.equal(await demo.getByRole('button', { name: /^Updat/ }).count(), 0)
    await demo.getByRole('button', { name: 'Updated the page metadata', exact: true }).waitFor({ timeout: 15_000 })
    await demo.getByRole('button', { name: 'Run again' }).waitFor()
  })

  it('move each todo of the queue demo to the completed section, and leave the one in progress on Stop', async (t) => {
    let { page } = await open(t)
    let demo = example(page, 'Queue demo')

    await demo.getByRole('button', { name: 'Run again' }).click()
    await demo.getByRole('button', { name: '4 to do', exact: true }).waitFor()
    await demo.getByText('Add a dark variant to the theme tokens (in progress)').waitFor()
    await demo.getByRole('button', { name: '1 completed', exact: true }).waitFor({ timeout: 5_000 })
    await demo.getByRole('button', { name: 'Stop' }).click()

    await demo.getByRole('button', { name: '3 to do', exact: true }).waitFor()
    // The rows, not the live region, which may still read the last change.
    assert.equal(await demo.locator('[data-queue-section]').getByText('(in progress)').count(), 0)
    assert.equal(
      await demo
        .locator('[data-queue-section="completed"]')
        .getByText('Add a dark variant to the theme tokens')
        .count(),
      1,
    )
  })

  it('stream the subagent demo call by call, then its report, and cancel the run on Stop', async (t) => {
    let { page } = await open(t)
    let demo = example(page, 'Subagent demo')
    let seen = await recordAnnouncements(page, 'Subagent demo')

    await demo.getByRole('button', { name: 'Run again' }).click()
    await demo.getByRole('button', { name: 'Running the research agent (in progress)', exact: true }).waitFor()
    await demo
      .locator('[data-slot="trace-line"]')
      .filter({ hasText: 'Running grep -rn cacheKey scripts (in progress)' })
      .waitFor()
    await demo.getByRole('button', { name: 'Ran grep -rn cacheKey scripts', exact: true }).waitFor({ timeout: 5_000 })
    await demo.getByRole('button', { name: 'Stop' }).focus()
    // The call becomes a row once its output arrives, and still says it's done.
    let announced = await seen()
    assert.ok(
      announced.some((message) => message.split('. ').includes('Ran grep -rn cacheKey scripts')),
      announced.join(' | '),
    )
    await demo.getByRole('button', { name: 'Stop' }).click()
    await demo.getByRole('button', { name: 'Running the research agent Cancelled', exact: true }).waitFor()

    await demo.getByRole('button', { name: 'Run again' }).click()
    await demo.getByText('The cache is keyed on the commit SHA, so every deploy misses it').waitFor({ timeout: 10_000 })
    let call = demo.getByRole('button', { name: 'Ran ls public/images | wc -l', exact: true })
    await call.click()
    await demo.locator('[data-slot="code-block"]').getByText('1240').waitFor()
  })

  it('render the first state on the server, keep it through hydration, and do nothing without JavaScript', async (t) => {
    let hold = createHold(t, { record: (step) => phase(t, step) })
    let { page, server, newPage } = await open(t, { hold })
    // The parser has read the whole page once it leaves "loading", before the held module could run.
    await page.waitForFunction(() => document.readyState !== 'loading')
    let before = await states(page)
    assert.equal(await page.locator('html[data-ready]').count(), 0, 'the first sample reads the server HTML')
    assert.ok(before.length > 0, 'the server renders rows')
    hold.release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
    assert.deepEqual(await states(page), before)

    // A page without JavaScript never answers the watchdog's checks.
    let staticPage = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await staticPage.goto('/')
    let running = staticPage
      .locator('[data-example="Task states"]')
      .getByRole('button', { name: /^Running the metadata/ })
    assert.equal(await running.getAttribute('aria-expanded'), 'true')
    assert.equal(await running.getAttribute('type'), 'button')
    await staticPage.locator('[data-example="Task states"]').getByText('Running the end-to-end tests').waitFor()
    await running.click()
    assert.equal(await running.getAttribute('aria-expanded'), 'true')
    assert.equal(staticPage.url(), `${server.baseUrl}/`)
    await staticPage
      .locator('[data-example="Server only"]')
      .getByRole('button', { name: 'Read the build log (failed)', exact: true })
      .waitFor()
    await staticPage
      .locator('[data-example="Server only"]')
      .getByRole('button', { name: 'Researcher (failed)', exact: true })
      .waitFor()

    // A closed task's steps and a closed section's todos are in the server's page, hidden.
    for (let hidden of [
      staticPage.locator('[data-example="Task states"]').getByText('Read app/layout.tsx'),
      staticPage.locator('[data-example="Queue descriptions"]').getByText('Add a changeset'),
    ]) {
      assert.equal(await hidden.count(), 1)
      assert.equal(await hidden.isVisible(), false)
    }

    // Open runs read in full, and a closed call's output stays in the page, hidden.
    let runs = staticPage.locator('[data-example="Subagent states"]')
    await runs.getByText('The cache key changed to the commit SHA three weeks ago.').waitFor()
    let call = runs.getByRole('button', { name: /^Ran sed/ })
    assert.equal(await call.getAttribute('aria-expanded'), 'false')
    let output = runs.getByText('const cacheKey = process.env.COMMIT_SHA')
    assert.equal(await output.count(), 1)
    assert.equal(await output.isVisible(), false)
  })

  it('show the patterns the page renders outside a client entry in their first state, and leave them put', async (t) => {
    let { page } = await open(t)
    let serverOnly = example(page, 'Server only')
    let building = serverOnly.getByRole('button', { name: /^Building the site/ })

    assert.equal(await building.getAttribute('aria-expanded'), 'true')
    await building.click()
    assert.equal(await building.getAttribute('aria-expanded'), 'true')
    await serverOnly.getByText('Add the sitemap (in progress)').waitFor()
    // A trigger that holds only its title ends its name with its status.
    await serverOnly.getByRole('button', { name: 'Read the build log (failed)', exact: true }).waitFor()
    await serverOnly.getByRole('button', { name: 'Researcher (failed)', exact: true }).waitFor()
  })

  it("pass axe's WCAG 2.2 A and AA rules in both color schemes, with rows open", async (t) => {
    let { page } = await open(t)
    await example(page, 'Task states').getByRole('button', { name: 'Found the project files' }).click()
    await example(page, 'Queue descriptions')
      .getByRole('button', { name: /^Fix the focus ring/ })
      .click()
    await example(page, 'Subagent states')
      .getByRole('button', { name: /^Failed to run pnpm bench/ })
      .click()

    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme })
      assert.deepEqual(await findAccessibilityViolations(page), [], colorScheme)
    }
  })

  it('reflow to a 320px wide viewport without scrolling sideways, also with text at 200%', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 640 })
    await example(page, 'Subagent states')
      .getByRole('button', { name: /^Ran sed/ })
      .click()

    for (let fontSize of ['', '32px']) {
      await page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)
      let { width, overflowing } = await page.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        overflowing: [...document.body.querySelectorAll('*')]
          .filter((element) => element.getBoundingClientRect().right > innerWidth)
          .map((element) => `${element.localName}: ${element.textContent?.trim().slice(0, 40)}`)
          .at(-1),
      }))
      assert.equal(width, 320, `root font size ${fontSize || 'default'}: ${width}px, ${overflowing}`)
    }
  })
})
