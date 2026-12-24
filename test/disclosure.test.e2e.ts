import * as assert from 'remix/assert'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import { contrastRatio } from '../scripts/color.ts'
import { findAccessibilityViolations } from './accessibility.ts'
import { createHold } from './held-entry.ts'
import type { Hold } from './held-entry.ts'
import { createDisclosureExamples } from './fixtures/disclosure/server.tsx'
import { phase, probe } from './phases.ts'
import { serveExamples } from './serve-examples.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#613).
const it = probe('disclosure')

// Pages open with reduced motion, so panels move in 0s and every read sees
// the final state. The motion test opts back in.
async function open(
  t: TestContext,
  {
    reducedMotion = 'reduce' as 'reduce' | 'no-preference',
    path = '/',
    hydrate = true,
    hold,
  }: { reducedMotion?: 'reduce' | 'no-preference'; path?: string; hydrate?: boolean; hold?: Hold } = {},
) {
  let { page, newPage } = await serveExamples(t, 'disclosure', createDisclosureExamples)
  if (hold) await hold.attach(page, '**/entry.ts*')
  await page.emulateMedia({ colorScheme: 'light', reducedMotion })
  // A held entry module also holds the load event, so such a page is read once it commits.
  await page.goto(path, { waitUntil: hold ? 'commit' : 'load' })
  phase(t, 'open: navigated')
  if (hydrate && !hold) {
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    phase(t, 'open: hydrated')
  }
  return { page, newPage }
}

type Opened = Awaited<ReturnType<typeof open>>
type Page = Opened['page']

async function withoutJavaScript(newPage: Opened['newPage']) {
  // A page without JavaScript never answers the watchdog's checks.
  let staticPage = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
  await staticPage.goto('/')
  return staticPage
}

function example(page: Page, title: string) {
  return page.locator(`[data-example="${title}"]`).first()
}

function expanded(page: Page, title: string) {
  return example(page, title)
    .locator('[aria-expanded="true"]:visible')
    .evaluateAll((nodes) => nodes.map((node) => node.textContent?.trim()))
}

function focusedText(page: Page) {
  return page.evaluate(() => document.activeElement?.textContent?.trim())
}

/** The states the server renders, which hydration must keep. */
function states(page: Page) {
  return page
    .locator('[aria-expanded], [role="tab"], [data-slot$="-content"]')
    .evaluateAll((nodes) =>
      nodes.map((node) =>
        [
          node.getAttribute('data-slot'),
          node.getAttribute('aria-expanded'),
          node.getAttribute('aria-selected'),
          node.getAttribute('hidden'),
        ].join(' '),
      ),
    )
}

/** Paints an element's text over its backgrounds on a canvas, as the browser composites them, and returns sRGB bytes. */
function paintColors(page: Page, selector: string) {
  return page.locator(selector).evaluateAll((elements) => {
    let canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1
    let context = canvas.getContext('2d', { willReadFrequently: true })!
    let paint = (color: string) => {
      context.fillStyle = '#010203'
      context.fillStyle = color
      if (context.fillStyle === '#010203') throw new Error(`The canvas can't paint ${color}`)
      context.fillRect(0, 0, 1, 1)
    }
    let read = () => [...context.getImageData(0, 0, 1, 1).data]
    let isOpaque = (color: string) => {
      context.clearRect(0, 0, 1, 1)
      paint(color)
      return read()[3] === 255
    }

    return elements.map((element) => {
      let layers: string[] = []
      for (let node: Element | null = element; node; node = node.parentElement) {
        let background = getComputedStyle(node).backgroundColor
        layers.unshift(background)
        if (isOpaque(background)) break
      }
      context.clearRect(0, 0, 1, 1)
      for (let layer of layers) paint(layer)
      let background = read()
      paint(getComputedStyle(element).color)
      return { label: element.textContent?.trim() ?? '', background, text: read() }
    })
  })
}

const toRgba = ([r, g, b]: number[]) => ({ r: r / 255, g: g / 255, b: b / 255, alpha: 1 })

describe('Accordion, Collapsible, Tabs and Pagination examples', () => {
  it('open accordion items with Enter and Space, one at a time, and reach a disabled item with Tab', async (t) => {
    let { page } = await open(t)
    let basic = example(page, 'Basic')

    assert.deepEqual(await expanded(page, 'Basic'), ['How do I reset my password?'])
    await basic.getByRole('button', { name: 'How do I reset my password?' }).focus()
    await page.keyboard.press('Enter')
    assert.deepEqual(await expanded(page, 'Basic'), [])
    await page.keyboard.press('Enter')
    assert.deepEqual(await expanded(page, 'Basic'), ['How do I reset my password?'])
    await basic.getByRole('region', { name: 'How do I reset my password?' }).waitFor()

    await page.keyboard.press('Tab')
    assert.equal(await focusedText(page), 'Can I change my subscription plan?')
    await page.keyboard.press('Shift+Tab')
    assert.equal(await focusedText(page), 'How do I reset my password?')
    await page.keyboard.press('Tab')
    await page.keyboard.press(' ')
    assert.deepEqual(await expanded(page, 'Basic'), ['Can I change my subscription plan?'])
    await page.keyboard.press(' ')
    assert.deepEqual(await expanded(page, 'Basic'), [])

    let disabled = example(page, 'With disabled')
    await disabled.getByRole('button', { name: 'Can I access my account history?' }).focus()
    await page.keyboard.press('Tab')
    assert.equal(await focusedText(page), 'Premium feature information')
    await page.keyboard.press('Enter')
    await page.keyboard.press(' ')
    assert.deepEqual(await expanded(page, 'With disabled'), [], 'it takes focus and stays closed')
    await page.keyboard.press('Tab')
    assert.equal(await focusedText(page), 'How do I update my email address?')
  })

  it('keep the browser keys in a horizontal accordion, and its disabled item closed', async (t) => {
    let { page } = await open(t)
    let horizontal = example(page, 'Horizontal')
    let accordion = horizontal.locator('[data-slot="accordion"]')

    assert.equal(await accordion.getAttribute('data-orientation'), 'horizontal')
    assert.equal(await accordion.evaluate((node) => getComputedStyle(node).flexDirection), 'row')
    assert.deepEqual(await expanded(page, 'Horizontal'), ['Draft'])

    await horizontal.getByRole('button', { name: 'Draft' }).focus()
    for (let key of ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End']) {
      await page.keyboard.press(key)
      assert.equal(await focusedText(page), 'Draft', key)
    }
    assert.deepEqual(await expanded(page, 'Horizontal'), ['Draft'])

    await page.keyboard.press('Tab')
    assert.equal(await focusedText(page), 'Sent')
    await page.keyboard.press('Enter')
    assert.deepEqual(await expanded(page, 'Horizontal'), ['Draft'])
    await page.keyboard.press('Tab')
    assert.equal(await focusedText(page), 'Paid')
    await page.keyboard.press('Enter')
    assert.deepEqual(await expanded(page, 'Horizontal'), ['Paid'])
    await page.keyboard.press(' ')
    assert.deepEqual(await expanded(page, 'Horizontal'), [])

    await horizontal.getByRole('button', { name: 'Draft' }).click()
    assert.deepEqual(await expanded(page, 'Horizontal'), ['Draft'])
    await horizontal.getByRole('button', { name: 'Sent' }).click({ force: true })
    assert.deepEqual(await expanded(page, 'Horizontal'), ['Draft'])
  })

  it('open native details one at a time without JavaScript, with the chevron turned on the open one', async (t) => {
    let { newPage } = await open(t)
    let staticPage = await withoutJavaScript(newPage)
    await staticPage.emulateMedia({ reducedMotion: 'reduce' })
    let details = example(staticPage, 'Details')
    let opened = () =>
      details.locator('details').evaluateAll((nodes) => nodes.map((node) => (node as HTMLDetailsElement).open))
    let turned = () =>
      details
        .locator('summary')
        .evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node, '::after').rotate !== 'none'))

    assert.deepEqual(await opened(), [true, false, false])
    assert.deepEqual(await turned(), [true, false, false])

    await details.getByText('Can I change my subscription plan?').click()
    assert.deepEqual(await opened(), [false, true, false])
    await details.getByText(/upgrade or downgrade your plan/).waitFor()
    await details.locator('summary').nth(2).focus()
    await staticPage.keyboard.press('Enter')
    assert.deepEqual(await opened(), [false, false, true])
    assert.deepEqual(await turned(), [false, false, true])
  })

  it('keep one answer open in the controlled example and say so', async (t) => {
    let { page } = await open(t)
    let controlled = example(page, 'Controlled')

    await controlled.getByRole('button', { name: 'Do customers get reminders?' }).click()
    await controlled.getByRole('status').getByText('Open: due, reminders.').waitFor()
    await controlled.getByRole('button', { name: 'When is an invoice due?' }).click()
    await controlled.getByRole('button', { name: 'Do customers get reminders?' }).click()

    await controlled.getByRole('status').getByText('One answer stays open.').waitFor()
    assert.deepEqual(await expanded(page, 'Controlled'), ['Do customers get reminders?'])
  })

  it('open folders with Enter and Space, inside each other', async (t) => {
    let { page } = await open(t)
    let tree = example(page, 'File tree')

    await tree.getByRole('button', { name: 'components' }).focus()
    await page.keyboard.press('Enter')
    await page.keyboard.press('Tab')
    assert.equal(await focusedText(page), 'ui')
    await page.keyboard.press(' ')
    await tree.getByRole('link', { name: 'dialog.tsx' }).waitFor()
    assert.deepEqual(await expanded(page, 'File tree'), ['components', 'ui'])

    await tree.getByRole('button', { name: 'components' }).click()
    await tree.getByRole('link', { name: 'dialog.tsx' }).waitFor({ state: 'hidden' })
    assert.deepEqual(await expanded(page, 'File tree'), [])
  })

  it('show and hide the controlled settings fields, naming the trigger after its action', async (t) => {
    let { page } = await open(t)
    let settings = example(page, 'Settings')

    await settings.getByRole('button', { name: 'Show the bottom corners' }).click()
    await settings.getByLabel('Bottom right radius').fill('8')
    await settings.getByRole('button', { name: 'Hide the bottom corners' }).click()

    await settings.getByLabel('Bottom right radius').waitFor({ state: 'hidden' })
    await settings.getByRole('button', { name: 'Show the bottom corners' }).click()
    assert.equal(
      await settings.getByLabel('Bottom right radius').inputValue(),
      '8',
      'the closed panel keeps what was typed',
    )
  })

  it('move between tabs with the arrows, select with Enter or Space, and enter the list at the selected tab', async (t) => {
    let { page } = await open(t)
    let tabs = example(page, 'Tabs demo')
    let overview = tabs.getByRole('tab', { name: 'Overview' })

    await overview.focus()
    await page.keyboard.press('ArrowRight')
    assert.equal(await focusedText(page), 'Analytics')
    assert.equal(await overview.getAttribute('aria-selected'), 'true')
    await page.keyboard.press('Enter')
    await tabs.getByRole('tabpanel', { name: 'Analytics' }).waitFor()

    await page.keyboard.press('ArrowRight')
    await page.keyboard.press(' ')
    await tabs.getByRole('tabpanel', { name: 'Reports' }).waitFor()

    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('role')), 'tabpanel')
    await page.keyboard.press('Shift+Tab')
    assert.equal(await focusedText(page), 'Reports')
  })

  it('select tabs as the arrows reach them in automatic mode, and move with every arrow in a vertical list', async (t) => {
    let { page } = await open(t)
    let automatic = example(page, 'Automatic')

    await automatic.getByRole('tab', { name: 'Open' }).focus()
    await page.keyboard.press('ArrowRight')
    await automatic.getByRole('tabpanel', { name: 'Paid' }).waitFor()
    await page.keyboard.press('End')
    await automatic.getByRole('tabpanel', { name: 'Overdue' }).waitFor()

    let vertical = example(page, 'Vertical')
    await vertical.getByRole('tab', { name: 'Account' }).focus()
    for (let [key, reached] of [
      ['ArrowRight', 'Password'],
      ['ArrowDown', 'Notifications'],
      ['ArrowLeft', 'Password'],
      ['ArrowUp', 'Account'],
    ] as const) {
      await page.keyboard.press(key)
      assert.equal(await focusedText(page), reached, key)
    }
  })

  it('reach a disabled tab with the arrows, and never select it by keys or pointer', async (t) => {
    let { page } = await open(t)
    let tabs = example(page, 'Tabs disabled')
    let disabled = tabs.getByRole('tab', { name: 'Disabled' })

    await tabs.getByRole('tab', { name: 'Home' }).focus()
    await page.keyboard.press('ArrowRight')
    assert.equal(await focusedText(page), 'Disabled')
    await page.keyboard.press('Enter')
    await page.keyboard.press(' ')
    let { x, y, width, height } = (await disabled.boundingBox())!
    await page.mouse.click(x + width / 2, y + height / 2)
    assert.equal(await disabled.getAttribute('aria-selected'), 'false')
    assert.equal(await tabs.getByRole('tab', { name: 'Home' }).getAttribute('aria-selected'), 'true')
  })

  it('select a tab with a press on the edge of its list, above or below its label', async (t) => {
    let { page } = await open(t)
    let list = example(page, 'Tabs demo').locator('[role="tablist"]')
    await list.scrollIntoViewIfNeeded()
    let box = (await list.boundingBox())!

    for (let [name, y] of [
      ['Analytics', box.y + 1],
      ['Reports', box.y + box.height - 1],
    ] as const) {
      let tab = example(page, 'Tabs demo').getByRole('tab', { name })
      let { x, width } = (await tab.boundingBox())!
      await page.mouse.click(x + width / 2, y)
      assert.equal(await tab.getAttribute('aria-selected'), 'true', name)
    }
  })

  it('gray out disabled items in forced colors, and ring them in the text color', async (t) => {
    let { page } = await open(t)
    let parts = [
      example(page, 'With disabled').getByRole('button', { name: 'Premium feature information' }),
      example(page, 'Tabs disabled').getByRole('tab', { name: 'Disabled' }),
    ]
    let read = (part: (typeof parts)[number], property: 'color' | 'outlineColor', color: string) =>
      part.evaluate(
        async (element, [property, color]) => {
          await Promise.all(element.getAnimations().map((animation) => animation.finished))
          let probe = document.createElement('span')
          probe.style.color = color
          element.parentElement!.append(probe)
          let expected = getComputedStyle(probe).color
          probe.remove()
          return [getComputedStyle(element)[property], expected]
        },
        [property, color] as const,
      )

    for (let part of parts) {
      await page.keyboard.press('Shift')
      await part.focus()
      let [ring, foreground] = await read(part, 'outlineColor', 'var(--foreground)')
      assert.equal(ring, foreground)
    }

    await page.emulateMedia({ forcedColors: 'active' })
    for (let part of parts) {
      let [color, gray] = await read(part, 'color', 'GrayText')
      assert.equal(color, gray)
    }
  })

  it('keep disabled items natively disabled without JavaScript', async (t) => {
    let { newPage } = await open(t)
    let staticPage = await withoutJavaScript(newPage)
    for (let part of [
      example(staticPage, 'With disabled').getByRole('button', { name: 'Premium feature information' }),
      example(staticPage, 'Tabs disabled').getByRole('tab', { name: 'Disabled' }),
    ]) {
      assert.deepEqual(
        await part.evaluate((node: HTMLButtonElement) => [node.disabled, node.getAttribute('aria-disabled')]),
        [true, null],
      )
    }
  })

  it('swap the arrow keys in right-to-left text', async (t) => {
    let { page } = await open(t)
    let rtl = page.locator('[aria-labelledby="direction"]')

    await rtl.getByRole('tab', { name: 'نظرة عامة' }).focus()
    await page.keyboard.press('ArrowLeft')

    assert.equal(await focusedText(page), 'التحليلات')
  })

  it('render the first state without JavaScript, and keep it when they hydrate', async (t) => {
    let { page, newPage } = await open(t)
    let staticPage = await withoutJavaScript(newPage)

    assert.deepEqual(await states(staticPage), await states(page))
    assert.deepEqual(await expanded(staticPage, 'Rich content'), ['Which plans are there?'])
    await example(staticPage, 'Rich content').getByText('Yearly billing').waitFor()
    await example(staticPage, 'Tabs demo').getByRole('tabpanel', { name: 'Overview' }).waitFor()
    assert.equal(
      await example(staticPage, 'Recovery keys').locator('[data-slot="collapsible-content"]').isHidden(),
      true,
    )
  })

  it('keep Recovery keys open when find in page revealed a key before the page hydrated', async (t) => {
    let hold = createHold(t, { record: (step) => phase(t, step) })
    let { page } = await open(t, { hold, path: '/#:~:text=wild%2Dirish%2Dburrito' })
    let supported = await page.evaluate(() => 'onbeforematch' in HTMLElement.prototype)
    let engine = page.context().browser()?.browserType().name()
    phase(t, `hidden="until-found" ${supported ? 'supported' : 'not supported'} in ${engine}`)
    let panel = page.locator('#recovery-keys-panel')
    await panel.waitFor({ state: 'attached' })

    // Firefox searches as soon as the page parsed. Chromium waits for the
    // load event, which the held module holds, so it finds the key once the
    // page hydrated.
    if (engine === 'firefox') {
      await page.locator('#recovery-keys-panel:not([hidden])').waitFor({ state: 'attached' })
      phase(t, 'revealed before hydration')
    }
    hold.release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })

    let trigger = page.locator('#recovery-keys-trigger')
    if (supported) {
      await page.locator('#recovery-keys-trigger[aria-expanded="true"]').waitFor({ state: 'attached' })
      assert.equal(await trigger.getAttribute('aria-controls'), 'recovery-keys-panel')
      assert.equal(await panel.getAttribute('hidden'), null)
      assert.equal(await page.getByText('wild-irish-burrito').first().isVisible(), true)
      await trigger.click()
      await page.locator('#recovery-keys-panel[hidden="until-found"]').waitFor({ state: 'attached' })
    } else {
      assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
      assert.equal(await panel.isVisible(), false)
    }
  })

  it('keep parts the page renders outside a client entry as the server rendered them', async (t) => {
    let { page } = await open(t)
    let serverOnly = example(page, 'Server only')

    await serverOnly.getByRole('button', { name: 'Which payment methods work?' }).click()
    await serverOnly.getByRole('tab', { name: 'Lines' }).click()

    assert.deepEqual(await expanded(page, 'Server only'), ['What are the payment terms?'])
    assert.equal(await serverOnly.getByRole('tab', { name: 'Summary' }).getAttribute('aria-selected'), 'true')
  })

  it('pair every trigger and tab with its panel through ids, after hydration too', async (t) => {
    let { page } = await open(t)
    await example(page, 'Basic').getByRole('button', { name: 'Can I change my subscription plan?' }).click()
    await example(page, 'Tabs demo').getByRole('tab', { name: 'Analytics' }).click()

    let problems = await page.evaluate(() => {
      let found: string[] = []
      let ids = [...document.querySelectorAll('[id]')].map((node) => node.id)
      for (let id of new Set(ids)) if (ids.filter((other) => other === id).length > 1) found.push(`duplicate id ${id}`)
      for (let node of document.querySelectorAll('[aria-controls], [aria-labelledby]')) {
        for (let name of ['aria-controls', 'aria-labelledby']) {
          for (let id of (node.getAttribute(name) ?? '').split(/\s+/).filter(Boolean)) {
            if (!document.getElementById(id)) found.push(`${name}="${id}" points nowhere`)
          }
        }
      }
      for (let tab of document.querySelectorAll('[role="tab"][aria-controls]')) {
        let panel = document.getElementById(tab.getAttribute('aria-controls')!)
        if (panel?.getAttribute('aria-labelledby') !== tab.id) found.push(`${tab.id} and its panel disagree`)
      }
      return found
    })
    assert.deepEqual(problems, [])
    assert.ok(
      await example(page, 'Tabs demo').getByRole('tab', { name: 'Analytics' }).getAttribute('aria-controls'),
      'the selected tab names its panel once the panel is there',
    )
  })

  it("follow pagination links to the caller's URLs, without JavaScript too", async (t) => {
    let { page, newPage } = await open(t)
    let staticPage = await withoutJavaScript(newPage)

    for (let current of [staticPage, page]) {
      let basic = example(current, 'Pagination basic')
      assert.equal(await basic.getByRole('link', { name: '2' }).getAttribute('aria-current'), 'page')
      await basic.getByRole('link', { name: 'Go to next page' }).click()
      await current.waitForURL((url) => url.search === '?page=3')
      await example(current, 'Pagination basic').locator('[aria-current="page"]', { hasText: '3' }).waitFor()
    }

    let first = example(page, 'First page')
    let previous = first.locator('[data-slot="pagination-link"]').first()
    assert.equal(await previous.getAttribute('href'), null)
    assert.equal(await previous.getAttribute('aria-disabled'), 'true')
    assert.equal(await first.getByRole('link', { name: 'Go to previous page' }).count(), 1)
    await first.getByRole('link', { name: '1' }).focus()
    await page.keyboard.press('Shift+Tab')
    assert.notEqual(await focusedText(page), 'Previous', 'a turned-off link takes no focus')
  })

  it('open the rows-per-page Select with a click and the keys, and close it without a choice', async (t) => {
    let { page } = await open(t)
    let bar = example(page, 'With rows')
    let rows = bar.getByRole('combobox', { name: 'Rows per page' })
    let list = page.getByRole('listbox', { name: 'Rows per page' })
    let shows = async (state: string) => {
      assert.equal(await rows.textContent(), '25', state)
      assert.ok(await rows.evaluate((element) => element === document.activeElement), `${state}: focus on the select`)
    }

    for (let how of ['click', 'Enter', 'Space', 'ArrowDown']) {
      if (how === 'click') await rows.click()
      else await rows.press(how)
      await list.waitFor()
      assert.equal(await list.getByRole('option', { selected: true }).textContent(), '25', how)
      assert.deepEqual(await list.getByRole('option').allTextContents(), ['10', '25', '50', '100'])
      await page.keyboard.press('Escape')
      await list.waitFor({ state: 'hidden' })
      await shows(`Escape after ${how}`)
    }

    await rows.press('ArrowRight')
    assert.equal(await list.isVisible(), false)
    await shows('ArrowRight')

    await rows.click()
    await list.waitFor()
    await page.mouse.click(2, 2)
    await list.waitFor({ state: 'hidden' })
    await shows('a press outside')
  })

  it('send each number of rows per page as ?rows=N, without JavaScript too', async (t) => {
    let { page, newPage } = await open(t)
    let staticPage = await withoutJavaScript(newPage)
    let bar = (current: Page) => example(current, 'With rows')
    let show = (current: Page) => bar(current).getByRole('button', { name: 'Show' }).click()
    let choices = ['10', '25', '50', '100']

    let rows = bar(staticPage).getByLabel('Rows per page')
    assert.equal(await rows.evaluate((element) => element.tagName), 'SELECT')
    assert.equal(await bar(staticPage).getByRole('combobox').count(), 1, 'one control without a script')
    assert.equal(await rows.evaluate((element) => element.getBoundingClientRect().width), 80, "as wide as the Select's")
    for (let value of choices) {
      await rows.selectOption(value)
      await show(staticPage)
      await staticPage.waitForURL((url) => url.search === `?rows=${value}`)
      assert.equal(await rows.inputValue(), value)
    }

    let select = bar(page).getByRole('combobox', { name: 'Rows per page' })
    for (let value of choices) {
      await select.click()
      await page.getByRole('option', { name: value, exact: true }).click()
      await show(page)
      await page.waitForURL((url) => url.search === `?rows=${value}`)
      await select.getByText(value, { exact: true }).waitFor()
    }
    await page.goBack()
    await page.waitForURL((url) => url.search === '?rows=50')
    await select.getByText('50', { exact: true }).waitFor()
  })

  it("page from the first to the last page and back beside the rows, also with the caller's URLs, without JavaScript too", async (t) => {
    let { page, newPage } = await open(t)
    let staticPage = await withoutJavaScript(newPage)
    let cases = [
      { title: 'With rows', start: '/', url: (number: number) => `?page=${number}` },
      { title: 'With rows and its own URLs', start: '/?rows=50', url: (number: number) => `/?rows=50&page=${number}` },
    ]

    for (let current of [staticPage, page]) {
      for (let { title, start, url } of cases) {
        // A link with a page to go to has its URL; one without has none and says it's off.
        let link = (name: string, number: number) => {
          let state = number < 1 || number > 4 ? ':not([href])[aria-disabled="true"]' : `[href="${url(number)}"]`
          return example(current, title).locator(`a[aria-label="${name}"]${state}`)
        }
        let shows = async (number: number) => {
          await link('Go to previous page', number - 1).waitFor()
          await link('Go to next page', number + 1).waitFor()
        }

        await current.goto(new URL(start, current.url()).href)
        await shows(1)
        for (let number of [2, 3, 4]) {
          await link('Go to next page', number).click()
          await shows(number)
        }
        for (let number of [3, 2, 1]) {
          await link('Go to previous page', number).click()
          await shows(number)
        }
        assert.equal(new URL(current.url()).search, url(1).replace('/', ''))
      }
    }
  })

  it('follow link tabs to ?tab= without JavaScript, and keep a link tab whose change a listener cancels', async (t) => {
    let { page, newPage } = await open(t)
    let staticPage = await withoutJavaScript(newPage)
    let shown = (current: Page, text: string) => example(current, 'Links').getByText(text).waitFor()
    let selected = (current: Page) =>
      example(current, 'Links').locator('[role="tab"][aria-selected="true"]').textContent()

    // Without JavaScript the browser follows each link and the server picks the panel, Archived too.
    await shown(staticPage, '12 open invoices.')
    assert.equal(await selected(staticPage), 'Open')
    await example(staticPage, 'Links').getByRole('tab', { name: 'Paid' }).click()
    await staticPage.waitForURL((url) => url.search === '?tab=paid')
    await shown(staticPage, '48 paid invoices.')
    assert.equal(await selected(staticPage), 'Paid')
    assert.equal(await example(staticPage, 'Links').getByText('12 open invoices.').isVisible(), false)
    await example(staticPage, 'Links').getByRole('tab', { name: 'Archived' }).click()
    await staticPage.waitForURL((url) => url.search === '?tab=archived')
    await shown(staticPage, '3 archived invoices.')

    // Once hydrated, Enter follows the link, which Remix's runtime opens in place, so the page stays hydrated.
    await example(page, 'Links').getByRole('tab', { name: 'Paid' }).focus()
    await page.keyboard.press('Enter')
    await page.waitForURL((url) => url.search === '?tab=paid')
    await shown(page, '48 paid invoices.')
    assert.equal(await selected(page), 'Paid')

    // A cancelled change keeps the tab, its panel and the address.
    await example(page, 'Links').getByRole('tab', { name: 'Archived' }).click()
    await example(page, 'Links').getByRole('status').getByText('Archived invoices stay closed in this demo.').waitFor()
    assert.equal(new URL(page.url()).search, '?tab=paid')
    assert.equal(await selected(page), 'Paid')
    assert.equal(await example(page, 'Links').getByText('3 archived invoices.').isVisible(), false)
  })

  it('draw the arrows of Previous and Next from their own CSS, and show only the arrows at a phone width', async (t) => {
    let { page, newPage } = await open(t)
    let staticPage = await withoutJavaScript(newPage)

    for (let current of [page, staticPage]) {
      let arrows = (title: string) =>
        example(current, title)
          .locator('[data-slot="pagination-link"]')
          .evaluateAll((links) =>
            links
              .filter((link) => /Previous|Next|السابق|التالي/.test(link.textContent ?? ''))
              .map((link) => ({
                children: link.childElementCount,
                turn: getComputedStyle(link, '::after').rotate,
                width: link.getBoundingClientRect().width,
                line: getComputedStyle(link).lineHeight,
              })),
          )

      await current.setViewportSize({ width: 1280, height: 720 })
      let wide = await arrows('Pagination basic')
      assert.deepEqual(
        wide.map(({ children, turn }) => [children, turn]),
        [
          [0, '90deg'],
          [0, '-90deg'],
        ],
      )
      // Basic and its Arabic version, right to left: Previous points right and Next left.
      assert.deepEqual(
        (await arrows('صفحات')).map(({ turn }) => turn),
        ['-90deg', '90deg', '-90deg', '90deg'],
      )

      await current.setViewportSize({ width: 375, height: 720 })
      let basic = example(current, 'Pagination basic')
      // shadcn's measures: the arrow's side, the arrow, the other side and the border, 6 + 16 + 10 + 2.
      assert.deepEqual(
        (await arrows('Pagination basic')).map(({ width, line }) => [width, line]),
        [
          [34, '20px'],
          [34, '20px'],
        ],
      )
      assert.deepEqual(
        (await arrows('صفحات')).map(({ line }) => line),
        ['20px', '20px', '20px', '20px'],
      )
      await basic.getByRole('link', { name: 'Go to next page' }).waitFor()
      assert.match(await basic.locator('[data-slot="pagination-ellipsis"]').ariaSnapshot(), /More pages/)
      await current.setViewportSize({ width: 1280, height: 720 })
    }
  })

  it("give Previous and Next the row height of shadcn's icon links at a phone width, with any text size around them", async (t) => {
    let { page, newPage } = await open(t)
    let staticPage = await withoutJavaScript(newPage)

    for (let current of [page, staticPage]) {
      await current.setViewportSize({ width: 390, height: 844 })
      for (let title of ['Pagination basic', 'صفحات']) {
        // shadcn's link shows only its 16px icon there, so the icon's bottom edge is the link's baseline.
        let rows = await example(current, title)
          .locator('[data-slot="pagination-content"]')
          .first()
          .evaluate((list) =>
            ['16px / 24px', '18.9px / 33.075px', '32px / 48px'].map((text) => {
              let [fontSize, lineHeight] = text.split(' / ')
              Object.assign((list as HTMLElement).style, { fontSize, lineHeight })
              let icon = document.createElement('li')
              icon.innerHTML =
                '<a style="display: inline-flex; align-items: center; height: 32px"><svg width="16" height="16" style="flex-shrink: 0"></svg></a>'
              list.append(icon)
              let height = (item: Element) => Math.round(item.getBoundingClientRect().height * 10) / 10
              let expected = height(icon)
              icon.remove()
              return { text, expected, shown: [list.firstElementChild!, list.lastElementChild!].map(height) }
            }),
          )
        for (let { text, expected, shown } of rows) assert.deepEqual(shown, [expected, expected], `${title}, ${text}`)
      }
    }
  })

  it("pass axe's WCAG 2.2 A and AA rules in both color schemes, with panels open", async (t) => {
    let { page } = await open(t)
    await example(page, 'Basic').getByRole('button', { name: 'Can I change my subscription plan?' }).click()
    await example(page, 'File tree').getByRole('button', { name: 'components' }).click()
    await example(page, 'Recovery keys').getByRole('button', { name: 'Recovery keys' }).click()

    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme })
      assert.deepEqual(await findAccessibilityViolations(page), [], colorScheme)
    }
  })

  it('keep tab and trigger text at 4.5:1 or more, selected or not, in both themes', async (t) => {
    let { page } = await open(t)
    let failures: string[] = []

    for (let theme of ['light', 'dark']) {
      let selector = `[data-theme="${theme}"] :is([role="tab"]:not([aria-disabled="true"]), [data-slot="accordion-trigger"]:not([aria-disabled="true"]), [data-slot="pagination-link"]:not([aria-disabled]))`
      for (let { label, background, text } of await paintColors(page, selector)) {
        let ratio = contrastRatio(toRgba(text), toRgba(background))
        if (ratio < 4.5) failures.push(`${theme} ${label}: ${ratio.toFixed(2)}`)
      }
    }

    assert.deepEqual(failures, [], failures.join('\n'))
  })

  it('show a focus ring on triggers, tabs and links, also in forced colors, and mark the selected tab there', async (t) => {
    let { page } = await open(t)
    let ring = (selector: string) =>
      page
        .locator(selector)
        .first()
        .evaluate((e) => [getComputedStyle(e).outlineStyle, getComputedStyle(e).outlineWidth])
    let parts = [
      '[data-example="Basic"] [data-slot="accordion-trigger"]',
      '[data-example="Line"] [role="tab"]',
      '[data-example="Pagination basic"] [data-slot="pagination-link"]',
    ]

    for (let forcedColors of ['none', 'active'] as const) {
      await page.emulateMedia({ forcedColors })
      for (let part of parts) {
        await page.locator(part).first().focus()
        await page.keyboard.press('Tab')
        await page.keyboard.press('Shift+Tab')
        assert.deepEqual(await ring(part), ['solid', '2px'], `${part}, forced colors ${forcedColors}`)
      }
    }

    // Forced colors drop the selected tab's background, so its line shows instead.
    let line = (name: string) =>
      example(page, 'Tabs demo')
        .getByRole('tab', { name })
        .evaluate((e) => getComputedStyle(e, '::after').opacity)
    if (await page.evaluate(() => matchMedia('(forced-colors: active)').matches)) {
      assert.deepEqual([await line('Overview'), await line('Analytics')], ['1', '0'])
    }
  })

  it('skip a closing panel with Tab while it still shrinks', async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference' })
    // A slow transition, so the panel is still on screen when Tab moves on.
    await page.evaluate(() => document.documentElement.style.setProperty('--duration-normal', '3s'))
    let rich = example(page, 'Rich content')

    await rich.getByRole('button', { name: 'Which plans are there?' }).focus()
    await page.keyboard.press('Enter')
    await page.keyboard.press('Tab')

    assert.equal(await rich.locator('[data-slot="accordion-content"][data-ending-style]').count(), 1)
    assert.equal(await focusedText(page), 'Can I change my plan?')
  })

  it('grow and shrink panels with the motion tokens, and not at all for reduced motion', async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference' })
    let basic = example(page, 'Basic')
    // The first item starts open, so the first press closes it.
    let trigger = basic.getByRole('button', { name: 'How do I reset my password?' })
    let panel = basic.locator(`[id="${await trigger.getAttribute('aria-controls')}"]`)

    await trigger.click()
    assert.equal(await panel.getAttribute('data-ending-style'), '')
    await panel.waitFor({ state: 'hidden' })

    await trigger.click()
    assert.equal(await panel.evaluate((e) => getComputedStyle(e).transitionDuration), '0.2s')
    await page.waitForFunction(() => !document.querySelector('[data-example="Basic"] [data-animating]'))

    await page.emulateMedia({ reducedMotion: 'reduce' })
    await trigger.click()
    await panel.waitFor({ state: 'hidden' })
    await trigger.click()
    assert.equal(await panel.evaluate((e) => getComputedStyle(e).transitionDuration), '0s')
  })

  it('show and hide a collapsible panel at once, and turn a folder with the motion tokens', async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference' })
    let basic = example(page, 'Collapsible basic')
    // Reads right after the click, in its own task, before a transition could move on.
    let click = () =>
      basic.getByRole('button', { name: 'Product details' }).evaluate(async (trigger: HTMLElement) => {
        let root = trigger.closest('[data-slot="collapsible"]')!
        let panel = root.querySelector<HTMLElement>('[id$="-panel"]')!
        trigger.click()
        await new Promise((done) => requestAnimationFrame(done))
        await new Promise((done) => requestAnimationFrame(done))
        return {
          moving: root.getAnimations({ subtree: true }).filter((one) => {
            let part = (one.effect as KeyframeEffect).target!
            return part === panel || part.matches('svg')
          }).length,
          hidden: panel.hidden,
          full: panel.offsetHeight === panel.scrollHeight,
        }
      })
    assert.deepEqual(await click(), { moving: 0, hidden: false, full: true })
    assert.deepEqual(await click(), { moving: 0, hidden: true, full: true })

    let folder = example(page, 'File tree').getByRole('button', { name: 'components' }).locator('svg').first()
    let turn = () => folder.evaluate((icon) => getComputedStyle(icon).transitionDuration)
    assert.equal(await turn(), '0.15s')
    await page.emulateMedia({ reducedMotion: 'reduce' })
    assert.equal(await turn(), '0s')
  })

  it('mirror chevrons, page arrows and the vertical line in right-to-left text', async (t) => {
    let { page } = await open(t)
    let rtl = page.locator('[aria-labelledby="direction"]')

    let next = rtl.getByRole('link', { name: 'Go to next page' })
    let arrow = await next.evaluate((link) => {
      let style = getComputedStyle(link, '::after')
      return { left: style.left, rotate: style.rotate }
    })
    assert.deepEqual(arrow, { left: '6px', rotate: '90deg' }, 'the onward arrow sits on the left and points left')

    let chevron = await rtl.getByRole('button', { name: 'Is my data secure?' }).evaluate((trigger) => {
      let style = getComputedStyle(trigger, '::after')
      return { left: style.left, right: parseFloat(style.right) > trigger.clientWidth / 2 }
    })
    assert.deepEqual(chevron, { left: '0px', right: true }, 'the chevron sits on the left')

    let vertical = rtl.locator('[data-orientation="vertical"][role="tab"]').first()
    let side = await vertical.evaluate((e) => {
      let style = getComputedStyle(e, '::after')
      return { left: style.left, borderLeft: style.borderLeftWidth }
    })
    assert.deepEqual(side, { left: '-4px', borderLeft: '2px' })
  })

  it('reflow to a 320px wide viewport without scrolling sideways, also with text at 200%', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 640 })
    await example(page, 'File tree').getByRole('button', { name: 'components' }).click()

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
      }
    }
  })
})
