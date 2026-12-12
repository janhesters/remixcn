import * as assert from 'remix/assert'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createHold } from './held-entry.ts'
import type { Hold } from './held-entry.ts'
import { createDisclosureMixins } from './fixtures/disclosure-mixins/server.tsx'
import { phase, probe } from './phases.ts'
import { serveExamples } from './serve-examples.ts'

// Each test records its phases, so one that fails or never finishes says where it was.
const it = probe('disclosure-mixins')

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
  let { page, newPage } = await serveExamples(t, 'disclosure mixins', createDisclosureMixins)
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

/** Each card's trigger and panel as the accessibility tree and the DOM show them. */
function states(page: Page) {
  return page.locator('[data-card]').evaluateAll((cards) =>
    cards.map((card) => {
      let button = card.querySelector('button')!
      let panel = card.querySelector('[data-open], [data-closed]') as HTMLElement
      return {
        card: card.getAttribute('data-card'),
        name: button.textContent?.trim(),
        type: button.getAttribute('type'),
        expanded: button.getAttribute('aria-expanded'),
        controls: button.getAttribute('aria-controls'),
        trigger: button.id,
        panel: panel.id,
        hidden: panel.getAttribute('hidden'),
        shown: panel.firstElementChild!.checkVisibility(),
      }
    }),
  )
}

const serverStates = [
  {
    card: 'shipping',
    name: 'Shipping',
    type: 'button',
    expanded: 'false',
    controls: null,
    trigger: 'shipping-trigger',
    panel: 'shipping-panel',
    hidden: '',
    shown: false,
  },
  {
    card: 'returns',
    name: 'Returns',
    type: 'button',
    expanded: 'true',
    controls: 'returns-panel',
    trigger: 'returns-trigger',
    panel: 'returns-panel',
    hidden: null,
    shown: true,
  },
  {
    card: 'customs',
    name: 'Customs',
    type: 'button',
    expanded: 'false',
    controls: null,
    trigger: 'customs-trigger',
    panel: 'customs-panel',
    hidden: 'until-found',
    shown: false,
  },
]

function supportsFindInHidden(page: Page) {
  return page.evaluate(() => 'onbeforematch' in HTMLElement.prototype)
}

describe('disclosure mixins', () => {
  it('renders closed and open disclosures, with their names, in the server HTML without JavaScript', async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    // A page without JavaScript never answers the watchdog's checks.
    let page = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await page.goto('/')

    assert.deepEqual(await states(page), serverStates)
    for (let [name, expanded] of [
      ['Shipping', false],
      ['Returns', true],
      ['Customs', false],
    ] as const) {
      assert.equal(await page.getByRole('button', { name, exact: true, expanded }).count(), 1, name)
    }
    assert.equal(await page.getByText('Returns are free for 30 days.').isVisible(), true)
    assert.equal(await page.getByText('Express delivery takes two days.').isVisible(), false)
  })

  it('keeps the server states once it hydrates, and passes axe-core', async (t) => {
    let { page } = await open(t)

    assert.deepEqual(await states(page), serverStates)
    assert.deepEqual(await findAccessibilityViolations(page), [])

    await page.getByRole('button', { name: 'Shipping', exact: true }).click()
    assert.deepEqual(await findAccessibilityViolations(page), [], 'with Shipping open too')
  })

  it('opens and closes from the keyboard, and links the open button to its panel', async (t) => {
    let { page } = await open(t)
    let shipping = page.getByRole('button', { name: 'Shipping', exact: true })

    await shipping.focus()
    await page.keyboard.press('Enter')
    assert.equal(await shipping.getAttribute('aria-expanded'), 'true')
    let controls = await shipping.getAttribute('aria-controls')
    assert.equal(await page.locator(`#${controls}`).isVisible(), true)
    assert.equal(await page.getByText('Express delivery takes two days.').isVisible(), true)

    await page.keyboard.press('Tab')
    assert.equal(
      await page.evaluate(() => document.activeElement?.textContent),
      'Copy the shipping note',
      'Tab reaches the open panel',
    )
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Space')
    assert.equal(await shipping.getAttribute('aria-expanded'), 'false')
    assert.equal(await shipping.getAttribute('aria-controls'), null)
    assert.equal(await page.locator('#shipping-panel').isVisible(), false)
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'shipping-trigger')
  })

  it('grows and shrinks a panel through its measured height, and leaves no motion state behind', async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference' })
    let panel = page.locator('#shipping-panel')
    let settled = async () => {
      await page.locator('#shipping-panel:not([data-animating])').waitFor({ state: 'attached' })
      return panel.evaluate((node) => ({
        height: node.getBoundingClientRect().height,
        content: node.scrollHeight,
        measured: node.style.getPropertyValue('--collapsible-panel-height'),
        motion: ['data-starting-style', 'data-ending-style', 'data-animating'].filter((name) =>
          node.hasAttribute(name),
        ),
        hidden: node.getAttribute('hidden'),
      }))
    }

    await page.getByRole('button', { name: 'Shipping', exact: true }).click()
    let opened = await settled()
    assert.ok(opened.content > 0)
    assert.deepEqual(opened, {
      height: opened.content,
      content: opened.content,
      measured: '',
      motion: [],
      hidden: null,
    })

    await page.getByRole('button', { name: 'Shipping', exact: true }).click()
    await page.locator('#shipping-panel[hidden]').waitFor({ state: 'attached' })
    let closed = await settled()
    assert.deepEqual([closed.measured, closed.motion, closed.hidden], ['', [], ''])
  })

  it('opens a hidden-until-found panel when find in page reaches its text, where the browser supports it', async (t) => {
    let { page } = await open(t)
    let supported = await supportsFindInHidden(page)
    phase(t, `hidden="until-found" ${supported ? 'supported' : 'not supported'}`)

    // A text directive searches the page as find in page does.
    await page.evaluate(() => {
      location.hash = ':~:text=Customs%20fees'
    })
    let customs = page.getByRole('button', { name: 'Customs', exact: true })

    if (supported) {
      await page.locator('#customs-trigger[aria-expanded="true"]').waitFor({ state: 'attached' })
      assert.equal(await customs.getAttribute('aria-controls'), 'customs-panel')
      assert.equal(await page.locator('#customs-panel').getAttribute('hidden'), null)
      assert.equal(await page.getByText('Customs fees are included in the price.').isVisible(), true)
    } else {
      assert.equal(await customs.getAttribute('aria-expanded'), 'false')
      assert.equal(await page.locator('#customs-panel').isVisible(), false)
    }
  })

  it('keeps a panel open that find in page revealed before its entry module ran', async (t) => {
    let hold = createHold(t, { record: (step) => phase(t, step) })
    let { page } = await open(t, { hold, path: '/#:~:text=Customs%20fees' })
    let supported = await supportsFindInHidden(page)
    let engine = page.context().browser()?.browserType().name()
    phase(t, `hidden="until-found" ${supported ? 'supported' : 'not supported'} in ${engine}`)
    let panel = page.locator('#customs-panel')
    await panel.waitFor({ state: 'attached' })

    // Firefox searches as soon as the page parsed. Chromium waits for the
    // load event, which the held module holds, so it finds the text only
    // once the panel hydrated, as the find test above checks.
    if (engine === 'firefox') {
      await page.locator('#customs-panel:not([hidden])').waitFor({ state: 'attached' })
      phase(t, 'revealed before hydration')
    }
    hold.release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })

    let customs = page.getByRole('button', { name: 'Customs', exact: true })
    if (supported) {
      await page.locator('#customs-trigger[aria-expanded="true"]').waitFor({ state: 'attached' })
      assert.equal(await customs.getAttribute('aria-controls'), 'customs-panel')
      assert.equal(await panel.getAttribute('hidden'), null)
      assert.equal(await page.getByText('Customs fees are included in the price.').isVisible(), true)
      // It stays open, and closes and opens from its trigger as before.
      await customs.click()
      assert.equal(await customs.getAttribute('aria-expanded'), 'false')
      await page.locator('#customs-panel[hidden="until-found"]').waitFor({ state: 'attached' })
    } else {
      assert.equal(await customs.getAttribute('aria-expanded'), 'false')
      assert.equal(await panel.isVisible(), false)
    }
  })
})
