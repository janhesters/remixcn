import * as assert from 'remix/assert'
import { describe } from 'remix/test'

import { pages } from '../apps/docs/app/pages.ts'
import { href } from '../apps/docs/app/site.ts'
import { button, example, open, useSiteBuild, viewCode, viewCodeToggle, visit } from './site.ts'
import type { Page } from './site.ts'
import { probe } from './phases.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#219).
const it = probe('site-previews')

useSiteBuild()

const dialog = href('docs/components/dialog/')
const accordion = href('docs/components/accordion/')
const collapsible = href('docs/components/collapsible/')
const reasoning = href('docs/ai-elements/reasoning/')
const questionnaire = href('docs/components/questionnaire/')
const chart = href('docs/components/chart/')

/** The ids more than one element on the page has. */
function repeatedIds(page: Page) {
  return page.evaluate(() => {
    let ids = [...document.querySelectorAll('[id]')].map((element) => element.id)
    return [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))]
  })
}

/** The outline's link the spy marks as the part of the page in view. */
async function waitForCurrent(page: Page, hash: string) {
  await page.waitForFunction(
    (expected) => {
      let marked = document.querySelectorAll('[data-docs-toc] a[aria-current="location"]')
      return marked.length === 1 && marked[0]!.getAttribute('href') === expected
    },
    hash,
    { timeout: 5_000 },
  )
}

/**
 * Where a trigger sits on the page and how far the page scrolled. The tests
 * run with reduced motion, so a panel opens and closes without a transition.
 */
async function place(page: Page, trigger: ReturnType<Page['locator']>) {
  let box = (await trigger.boundingBox())!
  let scrollY = await page.evaluate(() => window.scrollY)
  return { x: Math.round(box.x), y: Math.round(box.y + scrollY), width: Math.round(box.width), scrollY }
}

/**
 * Opens a disclosure with `act`, checks that its panel shows and that its
 * trigger and the page stayed where they were, then closes it the same way.
 */
async function toggleInPlace(page: Page, trigger: ReturnType<Page['locator']>, act: () => Promise<void>, how: string) {
  let start = await place(page, trigger)
  await act()
  assert.equal(await trigger.getAttribute('aria-expanded'), 'true')
  let panel = page.locator(`[id="${await trigger.getAttribute('aria-controls')}"]`)
  await panel.waitFor()
  assert.ok((await panel.innerText()).trim().length > 0, `the panel shows its content, opened by ${how}`)
  assert.deepEqual(await place(page, trigger), start, `the trigger and the page stay still, opened by ${how}`)
  await act()
  await panel.waitFor({ state: 'hidden' })
  assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
  assert.deepEqual(await place(page, trigger), start, `the trigger and the page stay still, closed by ${how}`)
}

describe('the lead preview', () => {
  for (let [path, name] of [
    [button, 'ButtonDemo'],
    [dialog, 'DialogWithForm'],
  ] as const) {
    it(`opens ${path} with ${name} running in the first screen, before Installation, and shows it once`, async (t) => {
      let { page, problems } = await open(t, path)
      let lead = page.locator('[data-docs-lead]')

      assert.equal(await lead.getAttribute('data-docs-example'), name)
      assert.equal(await example(page, name).count(), 1)
      assert.ok(
        await lead.evaluate(
          (section) =>
            (section.compareDocumentPosition(document.getElementById('installation')!) &
              Node.DOCUMENT_POSITION_FOLLOWING) !==
            0,
        ),
        'the preview comes before Installation',
      )
      let preview = await lead.locator('[data-docs-preview]').boundingBox()
      assert.ok(preview && preview.y + preview.height < 800, 'the preview shows in the first screen')
      assert.equal(await lead.locator('[data-docs-canvas]').getAttribute('inert'), null)
      assert.deepEqual(await repeatedIds(page), [])
      assert.deepEqual(problems, [])
    })
  }

  it("opens and closes Dialog's preview, keeps focus inside, returns it to the trigger, and leaves the other demos alone", async (t) => {
    let { page, departures } = await open(t, dialog)
    let lead = example(page, 'DialogWithForm')
    let trigger = lead.getByRole('button', { name: 'Open Dialog' })
    let popup = lead.getByRole('dialog')
    let focused = (locator: typeof trigger) => locator.evaluate((element) => element === document.activeElement)
    let focusInside = () =>
      page.waitForFunction(() => document.activeElement?.closest('[data-docs-lead] dialog[open]') != null)

    await trigger.click()
    await popup.waitFor()
    await focusInside()
    for (let step = 0; step < 6; step++) await page.keyboard.press('Tab')
    await focusInside()
    await page.keyboard.press('Escape')
    await popup.waitFor({ state: 'hidden' })
    assert.ok(await focused(trigger), 'Escape returns focus to the trigger')

    await trigger.press('Enter')
    await popup.waitFor()
    await popup.getByRole('button', { name: 'Cancel' }).click()
    await popup.waitFor({ state: 'hidden' })
    assert.ok(await focused(trigger), 'Cancel returns focus to the trigger')

    let controlled = example(page, 'DialogControlled')
    assert.equal(await controlled.getByRole('dialog').count(), 0, 'another demo stays closed')
    assert.deepEqual(await repeatedIds(page), [])
    assert.deepEqual(departures, [])
  })
})

describe('the examples', () => {
  it("reach each example by its earlier link: the lead's at the top, the others under Examples", async (t) => {
    for (let [hash, name] of [
      ['#example-with-form', 'DialogWithForm'],
      ['#example-controlled', 'DialogControlled'],
    ] as const) {
      let { page } = await open(t, `${dialog}${hash}`)
      assert.equal(
        await page.evaluate(() =>
          document.querySelector(':target')?.closest('[data-docs-example]')?.getAttribute('data-docs-example'),
        ),
        name,
      )
      let preview = await example(page, name).locator('[data-docs-preview]').boundingBox()
      assert.ok(preview && preview.y >= 0 && preview.y < 800, `${hash} scrolls its preview into view`)
    }
  })

  for (let name of ['form']) {
    it(`land ${name}'s earlier Examples link on its lead, its only example, also without JavaScript`, async (t) => {
      for (let javaScript of [true, false]) {
        let { page } = await open(t, `${href(`docs/components/${name}/`)}#examples`, { javaScript })
        let target = page.locator(':target')
        assert.equal(await target.getAttribute('data-docs-lead'), '', `${javaScript}`)
        let preview = await target.locator('[data-docs-preview]').boundingBox()
        assert.ok(preview && preview.y >= 0 && preview.y < 800, `#examples scrolls the lead into view (${javaScript})`)
      }
    })
  }

  it('list every example below the lead in the outline, which marks the part the reader scrolled to', async (t) => {
    let { page } = await open(t, dialog)
    let outline = page.getByRole('navigation', { name: 'On this page' })
    let below = pages
      .find((candidate) => candidate.reference?.name === 'dialog')!
      .sections.find((section) => section.id === 'examples')!.subsections!

    let listed = await outline
      .locator('a[href="#examples"] + ul a')
      .evaluateAll((links) => links.map((link) => [link.getAttribute('href'), link.textContent]))
    assert.deepEqual(
      listed,
      below.map((subsection) => [`#${subsection.id}`, subsection.title]),
    )

    await outline.getByRole('link', { name: 'Controlled', exact: true }).click()
    await waitForCurrent(page, '#example-controlled')
    await page.evaluate(() => document.getElementById('api-reference')!.scrollIntoView())
    await waitForCurrent(page, '#api-reference')
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
    await waitForCurrent(page, '#credits')
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForFunction(() => document.querySelector('[data-docs-toc] a[aria-current]') === null)
  })

  it('mark the outline of a page opened in place, and of the pages Back and Forward return to, on the same document', async (t) => {
    let { page, departures } = await open(t, dialog)
    let outline = page.getByRole('navigation', { name: 'On this page' })
    let listed = () => outline.locator('a').evaluateAll((links) => links.map((link) => link.getAttribute('href')))
    let expected = (name: string) =>
      pages
        .find((candidate) => candidate.reference?.name === name)!
        .sections.flatMap((section) => [section, ...(section.subsections ?? [])])
        .map((section) => `#${section.id}`)
    /** How far the page scrolled, and where a heading sits in the window. */
    let position = (id: string) =>
      page.evaluate(
        (heading) => ({
          scrollY: Math.round(window.scrollY),
          top: Math.round(document.getElementById(heading)!.getBoundingClientRect().top),
        }),
        id,
      )
    /**
     * Opens a page in place with `go` and waits until Remix's runtime has
     * finished the navigation: its examples hydrated, which changes the page's
     * height, and its scroll reset or restored, which in WebKit lands after
     * the new page renders. A scroll before that can end elsewhere: WebKit
     * keeps a heading in place while the page grows above it only once it drew
     * a frame there. It never scrolls or resizes, so the outline has only the
     * navigation to follow.
     */
    let navigate = async (go: () => Promise<unknown>, pathname: string) => {
      await page.evaluate(() => {
        let flags = window as unknown as { docsNavigated?: boolean }
        flags.docsNavigated = false
        window.addEventListener(
          'rmx:navigation',
          (event) => void event.finished.then(() => (flags.docsNavigated = true)),
          { capture: true, once: true },
        )
      })
      await go()
      await page.waitForURL((url) => url.pathname === pathname)
      await page.waitForFunction(
        () => (window as unknown as { docsNavigated?: boolean }).docsNavigated === true,
        undefined,
        { timeout: 5_000 },
      )
    }

    await outline.getByRole('link', { name: 'API reference', exact: true }).click()
    await waitForCurrent(page, '#api-reference')
    let dialogLeft = await position('api-reference')

    // Regression: the test scrolled to API reference while the examples above it still hydrated, and the heading
    // ended below the place the outline marks; https://github.com/janhesters/remixcn/issues/1550
    await navigate(
      () => page.locator('#docs-navigation').getByRole('link', { name: 'Accordion', exact: true }).click(),
      accordion,
    )
    assert.deepEqual(await listed(), expected('accordion'))
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForFunction(() => document.querySelector('[data-docs-toc] a[aria-current]') === null, undefined, {
      timeout: 5_000,
    })
    await page.evaluate(() => document.getElementById('api-reference')!.scrollIntoView())
    await waitForCurrent(page, '#api-reference')
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
    await waitForCurrent(page, '#credits')
    let accordionLeft = await position('credits')

    // Regression: Firefox restored Dialog at API reference, and the outline stayed on the example above it
    // until the next scroll; https://github.com/janhesters/remixcn/issues/1461
    await navigate(() => page.goBack(), dialog)
    assert.deepEqual(await listed(), expected('dialog'))
    await waitForCurrent(page, '#api-reference')
    assert.deepEqual(await position('api-reference'), dialogLeft, 'Back restores Dialog where the reader left it')
    await page.evaluate(() => document.getElementById('example-controlled')!.scrollIntoView())
    await waitForCurrent(page, '#example-controlled')

    // Forward restores Accordion at its end, where Credits is the part in view.
    await navigate(() => page.goForward(), accordion)
    assert.deepEqual(await listed(), expected('accordion'))
    await waitForCurrent(page, '#credits')
    assert.deepEqual(await position('credits'), accordionLeft, 'Forward restores Accordion where the reader left it')

    assert.deepEqual(departures, [], 'every page opens in place, on the first document')
  })

  it('keep a long outline inside a short window, where the keyboard and the wheel reach every link and then the article', async (t) => {
    let { page } = await open(t, href('docs/components/button/'), { width: 1280, height: 600 })
    let outline = page.getByRole('navigation', { name: 'On this page' })
    let links = outline.getByRole('link')
    let count = await links.count()
    let scroller = () =>
      outline.evaluate((nav) => ({ top: nav.scrollTop, height: nav.scrollHeight, client: nav.clientHeight }))
    // Each link shows whole in the outline's scrollport and the window, with its 2px focus ring 2px out.
    let shown = (link: ReturnType<Page['locator']>) =>
      link.evaluate((element) => {
        let ring = 4
        let box = element.getBoundingClientRect()
        let nav = element.closest('[data-docs-toc]')!.getBoundingClientRect()
        return (
          box.top - ring >= Math.max(nav.top, 0) - 0.5 &&
          box.bottom + ring <= Math.min(nav.bottom, window.innerHeight) + 0.5 &&
          box.left - ring >= nav.left - 0.5
        )
      })

    let box = (await outline.boundingBox())!
    assert.ok(box.y + box.height <= 600, `the outline ends inside the window, at ${box.y + box.height}`)
    let start = await scroller()
    assert.ok(start.height > start.client, 'Button’s outline is longer than the room it has')

    await links.first().focus()
    for (let index = 0; index < count; index++) {
      if (index > 0) await page.keyboard.press('Tab')
      let link = links.nth(index)
      assert.ok(await link.evaluate((element) => element === document.activeElement), `Tab reaches link ${index}`)
      assert.ok(await shown(link), `link ${index} shows whole while it has focus`)
    }
    assert.equal(await page.evaluate(() => window.scrollY), 0, 'the article stays where it was')
    await page.keyboard.press('Tab')
    assert.ok(
      await page.evaluate(() => document.activeElement?.closest('[data-docs-content]') != null),
      'the next Tab enters the article',
    )

    // The keyboard left the outline at its end, so the wheel starts from both tops once the reset took,
    // or the checks below would pass without it.
    await page.evaluate(() => {
      window.scrollTo(0, 0)
      document.querySelector('[data-docs-toc]')!.scrollTop = 0
    })
    await page.waitForFunction(
      () => window.scrollY === 0 && document.querySelector('[data-docs-toc]')!.scrollTop === 0,
      undefined,
      { timeout: 5_000 },
    )
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    await page.mouse.wheel(0, start.height)
    await page.waitForFunction(
      () => {
        let nav = document.querySelector('[data-docs-toc]')!
        return nav.scrollTop > 0 && nav.scrollTop >= nav.scrollHeight - nav.clientHeight - 1
      },
      undefined,
      { timeout: 5_000 },
    )
    // WebKit's wheel scrolls smoothly, and a frame before it rests the outline reads 1px short of its end,
    // where the last link's ring still crosses the scrollport's edge by under a pixel
    // (https://github.com/janhesters/remixcn/issues/1083). So the last link has 5s to show whole.
    // Its geometry is read for the failure message only.
    let last = links.last()
    let settled = Date.now() + 5_000
    let reached = await shown(last)
    while (!reached && Date.now() < settled) {
      await page.waitForTimeout(50)
      reached = await shown(last)
    }
    if (!reached) {
      assert.fail(
        `the wheel over the outline reaches its last link: ${JSON.stringify(
          await last.evaluate((element) => {
            let nav = element.closest('[data-docs-toc]')!
            let { top, bottom } = element.getBoundingClientRect()
            let edge = nav.getBoundingClientRect().bottom
            return { scrollTop: nav.scrollTop, end: nav.scrollHeight - nav.clientHeight, top, bottom, edge }
          }),
        )}`,
      )
    }

    let article = (await page.locator('[data-docs-content]').boundingBox())!
    let before = await page.evaluate(() => window.scrollY)
    await page.mouse.move(article.x + article.width / 2, 400)
    await page.mouse.wheel(0, 400)
    await page.waitForFunction((from) => window.scrollY > from, before, { timeout: 5_000 })
  })

  it('open and close View Code by keyboard, with numbered, colored source, while the preview keeps working', async (t) => {
    let { page } = await open(t, dialog)
    let lead = example(page, 'DialogWithForm')
    let toggle = viewCodeToggle(page, 'DialogWithForm')
    let source = lead.locator('[data-docs-source]')
    assert.equal(await source.isVisible(), false)

    await toggle.focus()
    await page.keyboard.press('Enter')
    await source.waitFor()
    assert.ok(await toggle.getByText('Hide Code').isVisible())
    assert.equal(await source.locator('pre[data-numbered]').count(), 1)
    assert.ok((await source.locator('[data-tone]').count()) > 20, 'the source is colored')

    await lead.getByRole('button', { name: 'Open Dialog' }).click()
    await lead.getByRole('dialog').waitFor()
    await page.keyboard.press('Escape')
    await lead.getByRole('dialog').waitFor({ state: 'hidden' })

    await toggle.focus()
    await page.keyboard.press('Space')
    await source.waitFor({ state: 'hidden' })
    assert.ok(await toggle.getByText('View Code').isVisible())
  })

  // Regression: Firefox gives edges as 32-bit floats, so it read a gap of 0.000244140625px at 390px. A real gap is a
  // layout step or more, 1/64px or 1/60px; https://github.com/janhesters/remixcn/actions/runs/51332301410/job/158582364400
  for (let width of [1280, 390]) {
    it(`sit in one frame with their numbered code at ${width}px, folded and open`, async (t) => {
      let { page } = await open(t, button, { width })
      let frame = example(page, 'ButtonOutline').locator('[data-docs-frame]')
      let measure = () =>
        frame.evaluate((element) => {
          let box = element.getBoundingClientRect()
          let preview = element.querySelector('[data-docs-preview]')!
          let code = element.querySelector('[data-docs-code]')!.getBoundingClientRect()
          let example = element.querySelector('[data-docs-canvas] button')!.getBoundingClientRect()
          let shown = preview.getBoundingClientRect()
          return {
            radius: getComputedStyle(element).borderRadius,
            padding: getComputedStyle(preview).padding,
            preview: shown.height,
            code: code.height,
            joined: Math.abs(code.top - shown.bottom) < 0.01,
            centered: Math.abs((example.top + example.bottom - shown.top - shown.bottom) / 2) < 1,
            inside: code.left >= box.left && code.right <= box.right && code.bottom <= box.bottom,
          }
        })
      let folded = {
        radius: '18px',
        padding: '40px',
        preview: 288,
        code: 108.5,
        joined: true,
        centered: true,
        inside: true,
      }
      assert.deepEqual(await measure(), folded)

      let numbers = (lines: ReturnType<Page['locator']>) =>
        lines.evaluateAll((all) => all.filter((line) => getComputedStyle(line, '::before').content !== 'none').length)
      assert.equal(await numbers(frame.locator('[data-docs-code-peek] [data-docs-line]')), 3)
      await viewCode(page, 'ButtonOutline')
      let source = frame.locator('[data-docs-source] [data-docs-line]')
      assert.ok((await source.count()) > 0)
      assert.equal(await numbers(source), await source.count(), 'every line has its number')
      assert.equal((await measure()).preview, 288, 'the preview keeps its size while the code shows')
    })
  }

  // Regression: a search that shortened Command's list shrank the lead's menu from 311px to 146px; https://github.com/janhesters/remixcn/issues/1482
  it('keep the command menu its height while a search shortens its list', async (t) => {
    let { page } = await open(t, href('docs/components/command/'))
    let menu = page.locator('[data-docs-lead] [data-slot="command"]')
    let height = () => menu.evaluate((element) => element.getBoundingClientRect().height)
    let atRest = await height()
    await menu.getByRole('combobox').fill('cal')
    await menu.getByRole('option', { name: 'Billing' }).waitFor({ state: 'hidden' })
    assert.equal(await height(), atRest)
  })

  it("scroll long source inside its pane at 390px, so the page doesn't scroll sideways", async (t) => {
    let { page } = await open(t, button, { width: 390 })
    await viewCode(page, 'ButtonForm')
    let pre = example(page, 'ButtonForm').locator('[data-docs-source] pre')

    let { scrollWidth, clientWidth } = await pre.evaluate((element) => ({
      scrollWidth: element.scrollWidth,
      clientWidth: element.clientWidth,
    }))
    assert.ok(scrollWidth > clientWidth, 'a long line runs past the pane')
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390)
  })
})

describe('disclosure examples', () => {
  // Regression: the preview centered its example and sized it to its content, so opening an Accordion panel moved its trigger up to 142px; https://github.com/janhesters/remixcn/issues/231
  for (let width of [1280, 390]) {
    it(`keep an Accordion trigger and the page still at ${width}px while its panel opens and closes, by pointer and keyboard`, async (t) => {
      let { page, problems } = await open(t, accordion, { width })
      for (let name of ['AccordionBasic', 'AccordionWithBorders']) {
        let trigger = example(page, name).locator('[data-slot="accordion-trigger"]').first()
        await trigger.scrollIntoViewIfNeeded()
        // shadcn's examples start with their first item open (#235), so each step starts from it closed.
        if ((await trigger.getAttribute('aria-expanded')) === 'true') {
          await trigger.click()
          await page.locator(`[id="${await trigger.getAttribute('aria-controls')}"]`).waitFor({ state: 'hidden' })
        }
        await toggleInPlace(page, trigger, () => trigger.click(), 'pointer')
        await trigger.focus()
        await toggleInPlace(page, trigger, () => page.keyboard.press('Enter'), 'Enter')
        await toggleInPlace(page, trigger, () => page.keyboard.press('Space'), 'Space')
      }
      assert.deepEqual(problems, [])
    })
  }

  for (let width of [1280, 390]) {
    it(`keep the triggers of Collapsible and an AI Elements pattern still at ${width}px while their panels open and close`, async (t) => {
      let { page, problems } = await open(t, collapsible, { width })
      for (let [path, name] of [
        [collapsible, 'CollapsibleSettings'],
        [collapsible, 'CollapsibleRecoveryKeys'],
        [reasoning, 'ReasoningCollapsed'],
      ] as const) {
        if (new URL(page.url()).pathname !== path) await visit(page, path)
        let trigger = example(page, name).locator('button[aria-expanded]').first()
        await trigger.scrollIntoViewIfNeeded()
        await toggleInPlace(page, trigger, () => trigger.click(), `pointer in ${name}`)
      }
      assert.deepEqual(problems, [])
    })
  }
})

/** The room around an example inside its preview, and the preview's size. */
function room(page: Page, name: string) {
  return example(page, name)
    .locator('[data-docs-preview]')
    .evaluate((preview) => {
      let frame = preview.getBoundingClientRect()
      let shown = preview.querySelector('[data-docs-canvas]')!.firstElementChild!.getBoundingClientRect()
      return {
        width: Math.round(frame.width),
        height: Math.round(frame.height),
        above: Math.round(shown.top - frame.top),
        below: Math.round(frame.bottom - shown.bottom),
        before: Math.round(shown.left - frame.left),
      }
    })
}

describe('placed examples', () => {
  it("keep a questionnaire's buttons at the bottom of a wide preview, and the questionnaire at the top of a phone's", async (t) => {
    let { page } = await open(t, questionnaire)
    for (let name of ['QuestionnaireDemo', 'QuestionnaireSkipExample', 'QuestionnaireDialog']) {
      assert.equal((await room(page, name)).below, 32, `${name} ends at the preview's padding`)
    }
    let demo = example(page, 'QuestionnaireDemo').locator('[data-docs-canvas]')
    let actions = demo.locator('[data-slot="questionnaire-actions"]')
    let place = () =>
      actions.evaluate((row) => {
        let frame = row.closest('[data-docs-preview]')!.getBoundingClientRect()
        return Math.round(frame.bottom - row.getBoundingClientRect().bottom)
      })
    let first = await demo.locator('fieldset:visible').boundingBox()
    let start = await place()
    await demo.getByText('Ask before sensitive or destructive actions.').click()
    await demo.getByRole('button', { name: 'Next' }).click()
    await demo.getByText('Decisions').waitFor()
    let second = await demo.locator('fieldset:visible').boundingBox()
    assert.notEqual(Math.round(second!.height), Math.round(first!.height), 'the questions differ in height')
    assert.equal(await place(), start, 'the buttons stay where they were')

    await page.setViewportSize({ width: 390, height: 844 })
    for (let name of ['QuestionnaireSkipExample', 'QuestionnaireDialog']) {
      assert.equal((await room(page, name)).above, 16, `${name} starts at the preview's padding`)
    }
  })

  it("show Chart's lead card as its whole preview, without a second frame around it", async (t) => {
    let { page } = await open(t, chart)
    for (let width of [1280, 390]) {
      await page.setViewportSize({ width, height: 800 })
      let { above, below, before } = await room(page, 'ChartBarInteractiveExample')
      assert.deepEqual({ above, below, before }, { above: 0, below: 0, before: 0 }, `at ${width}px`)
    }
  })

  it("number each chart's steps in one list, with the chart in its last step", async (t) => {
    let { page } = await open(t, chart)
    let first = example(page, 'ChartStepBars')
    let steps = first.getByRole('list').first().locator('> li')
    assert.deepEqual(await steps.getByRole('heading', { level: 4 }).allTextContents(), [
      'Start by defining your data',
      'Define your chart config',
      'Build your chart',
    ])
    assert.equal(await steps.nth(2).locator('[data-docs-preview]').count(), 1)
    for (let name of ['ChartStepGrid', 'ChartStepAxis', 'ChartStepTooltip', 'ChartStepLegend']) {
      assert.equal(await example(page, name).getByRole('list').first().locator('> li').count(), 2, name)
    }
    // The reference's chart is 509px wide in its step, beside the numbers' line.
    let width = () => first.locator('[data-slot="chart"]').evaluate((element) => element.clientWidth)
    assert.equal(await width(), 509)
    await page.setViewportSize({ width: 390, height: 844 })
    assert.equal(await width(), 260)
  })
})

describe('without JavaScript', () => {
  it('shows every example under its heading, reached from the outline, and opens its source', async (t) => {
    let { page } = await open(t, dialog, { javaScript: false })
    let lead = example(page, 'DialogWithForm')
    for (let part of [
      lead.getByRole('heading', { level: 2, name: 'With form', exact: true }),
      lead.locator(':scope > p').first(),
    ]) {
      let box = await part.boundingBox()
      assert.ok(
        box && box.width > 100 && box.height > 10,
        'the lead shows its heading and description without scripting',
      )
    }
    let below = pages
      .find((candidate) => candidate.reference?.name === 'dialog')!
      .sections.find((section) => section.id === 'examples')!.subsections!
    for (let { title } of below)
      assert.ok(await page.getByRole('heading', { level: 3, name: title, exact: true }).isVisible(), title)

    await page
      .getByRole('navigation', { name: 'On this page' })
      .getByRole('link', { name: 'Controlled', exact: true })
      .click()
    assert.equal(new URL(page.url()).hash, '#example-controlled')
    for (let name of ['DialogControlled', 'DialogWithForm']) {
      let source = example(page, name).locator('[data-docs-source] pre')
      assert.equal(await source.isVisible(), false)
      await viewCodeToggle(page, name).click()
      assert.ok(await source.isVisible(), name)
    }
  })
})
