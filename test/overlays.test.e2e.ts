import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createOverlayExamples } from './fixtures/overlays/server.tsx'
import { reportMetric } from './metrics.ts'

// Pages open with reduced motion, so popups appear without a fade and every
// read sees the final style. The motion test opts back in.
async function open(
  t: TestContext,
  {
    reducedMotion = 'reduce' as 'reduce' | 'no-preference',
    hydrate = true,
    colorScheme = 'light' as 'light' | 'dark',
  } = {},
) {
  let examples = await createOverlayExamples()
  t.after(() => void examples.close())

  let server = await createTestServer(examples.fetch)
  let page = await t.serve(server)
  await page.emulateMedia({ colorScheme, reducedMotion })
  await page.goto('/')
  if (hydrate) await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  return { page, server }
}

type Page = Awaited<ReturnType<typeof open>>['page']

function example(page: Page, name: string) {
  return page.locator(`[data-example="${name}"]`)
}

/** Clicks the example's heading, which closes the popups open on load, then tabs to its first control. */
async function tabInto(page: Page, name: string) {
  await example(page, name).locator('h3').click()
  await page.keyboard.press('Tab')
}

function isOpen(page: Page, selector: string) {
  return page
    .locator(selector)
    .first()
    .evaluate((element) => element.matches(':popover-open'))
}

function box(page: Page, selector: string) {
  return page
    .locator(selector)
    .first()
    .evaluate((element) => {
      let { left, top, right, bottom } = element.getBoundingClientRect()
      return { left: Math.round(left), top: Math.round(top), right: Math.round(right), bottom: Math.round(bottom) }
    })
}

/** Waits for the popup to be shown or hidden, after the render that follows an interaction. */
function waitOpen(page: Page, selector: string, open = true) {
  return page.waitForFunction(
    ([selector, open]) => document.querySelector(selector as string)?.matches(':popover-open') === open,
    [selector, open] as const,
  )
}

/** Waits for focus on, or inside, the element. */
function waitFocusIn(page: Page, selector: string) {
  return page.waitForFunction(
    (selector) => document.querySelector(selector)?.contains(document.activeElement) === true,
    selector,
  )
}

/** Waits until the element named `name` has focus: focus moves a frame after a popover opens, and after it closes. */
async function waitFocused(page: Page, name: string) {
  await page.waitForFunction((name) => {
    let active = document.activeElement
    return (active?.getAttribute('aria-label') ?? active?.textContent?.trim() ?? '') === name
  }, name)
}

function focused(page: Page) {
  return page.evaluate(() => {
    let active = document.activeElement
    return active?.getAttribute('aria-label') ?? active?.textContent?.trim() ?? ''
  })
}

describe('Popover, Hover Card and Tooltip examples', () => {
  it('show one of each open in the top layer beside its trigger, and pass axe in both themes', async (t) => {
    for (let colorScheme of ['light', 'dark'] as const) {
      let { page } = await open(t, { colorScheme })
      let open_ = example(page, 'open-popover')

      for (let [name, part, side] of [
        ['open-popover', 'popover', 'bottom'],
        ['open-hover-card', 'hover-card', 'bottom'],
        ['open-tooltip', 'tooltip', 'top'],
      ] as const) {
        let content = `[data-example="${name}"] [data-slot="${part}-content"]`
        assert.equal(await isOpen(page, content), true, `${name} is closed`)
        assert.equal(await page.locator(content).getAttribute('data-side'), side)
      }
      let trigger = await box(page, '[data-example="open-popover"] [data-slot="popover-trigger"]')
      let content = await box(page, '[data-example="open-popover"] [data-slot="popover-content"]')
      assert.equal(content.top, trigger.bottom + 4)
      assert.equal(await open_.getByRole('button', { name: 'Reminder schedule' }).getAttribute('aria-expanded'), 'true')

      assert.deepEqual(await findAccessibilityViolations(page), [], colorScheme)
    }
  })

  it("round a popover with Nova's 10px, and keep an app's --radius-md from before R-1228", async (t) => {
    let { page } = await open(t)
    let content = page.locator('[data-example="open-popover"] [data-slot="popover-content"]')
    let corner = () => content.evaluate((element) => getComputedStyle(element).borderTopLeftRadius)

    assert.equal(await corner(), '10px')
    await example(page, 'open-popover').evaluate((element) => element.style.setProperty('--radius-md', '25px'))
    assert.equal(await corner(), '25px')
  })

  it('open a popover from the keyboard with focus inside, keep what you typed, and return focus on Escape', async (t) => {
    let { page } = await open(t)
    let form = example(page, 'popover-form')
    let trigger = form.getByRole('button', { name: 'Open Popover' })

    await tabInto(page, 'popover-form')
    assert.equal(await focused(page), 'Open Popover')
    await page.keyboard.press('Enter')
    let dialog = form.getByRole('dialog', { name: 'Dimensions' })
    await dialog.waitFor()
    assert.equal(await trigger.getAttribute('aria-expanded'), 'true')
    // Focus moves to the first field on the frame after the popover shows.
    let width = dialog.getByLabel('Width')
    await page.waitForFunction((field) => document.activeElement === field, await width.elementHandle())
    assert.equal(await width.evaluate((field) => field === document.activeElement), true)
    assert.equal(await width.inputValue(), '100%')

    await page.keyboard.press('ControlOrMeta+A')
    await page.keyboard.type('50%')
    await page.keyboard.press('Tab')
    assert.equal(await dialog.getByLabel('Height').evaluate((field) => field === document.activeElement), true)
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden' })
    await waitFocused(page, 'Open Popover')
    assert.equal(await focused(page), 'Open Popover')
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false')

    await page.keyboard.press('Enter')
    await dialog.waitFor()
    assert.equal(await dialog.getByLabel('Width').inputValue(), '50%')
  })

  it('close a popover on a click outside and on Tab out, and its close button returns focus', async (t) => {
    let { page } = await open(t)
    let basic = example(page, 'popover-basic')
    let trigger = basic.getByRole('button', { name: 'Open Popover' })
    let content = '[data-example="popover-basic"] [data-slot="popover-content"]'

    await trigger.click()
    await waitOpen(page, content)
    await page.locator('h1').click()
    await waitOpen(page, content, false)

    await trigger.click()
    // Focus moves to the popover itself on the next frame, as it holds no control; Tab then leaves it.
    await waitFocusIn(page, content)
    await page.keyboard.press('Tab')
    await waitOpen(page, content, false)
    assert.equal(await page.locator(content).evaluate((element) => element.contains(document.activeElement)), false)

    let controlled = example(page, 'popover-controlled')
    await controlled.getByRole('button', { name: 'Overdue invoices' }).click()
    await controlled.getByRole('button', { name: 'Close' }).click()
    await waitOpen(page, '[data-example="popover-controlled"] [data-slot="popover-content"]', false)
    await waitFocused(page, 'Overdue invoices')
    assert.equal(await focused(page), 'Overdue invoices')
  })

  it('close a popover when Shift+Tab leaves through its trigger', async (t) => {
    let { page } = await open(t)
    let content = '[data-example="popover-form"] [data-slot="popover-content"]'

    await tabInto(page, 'popover-form')
    await page.keyboard.press('Enter')
    await waitFocusIn(page, content)
    await page.keyboard.press('Shift+Tab')
    assert.equal(await focused(page), 'Open Popover')
    assert.equal(await isOpen(page, content), true)

    await page.keyboard.press('Shift+Tab')
    await waitOpen(page, content, false)
    assert.equal(await focused(page), 'End')
  })

  it('keep the outer popover open for a nested one, and Escape closes them one at a time', async (t) => {
    let { page } = await open(t)
    let nested = example(page, 'popover-nested')
    let outer = '[data-example="popover-nested"] [data-slot="popover-content"]'

    await nested.getByRole('button', { name: 'Filters' }).click()
    await nested.getByRole('button', { name: 'Customer' }).click()
    let customer = page.getByRole('dialog', { name: 'Customer' })
    await customer.waitFor()
    await customer.getByRole('button', { name: 'Globex' }).hover()
    assert.equal(await isOpen(page, outer), true)

    await page.keyboard.press('Escape')
    await customer.waitFor({ state: 'hidden' })
    assert.equal(await isOpen(page, outer), true)
    await waitFocused(page, 'Customer')
    assert.equal(await focused(page), 'Customer')

    await page.keyboard.press('Escape')
    await waitOpen(page, outer, false)
    await waitFocused(page, 'Filters')
    assert.equal(await focused(page), 'Filters')
  })

  it('make the page wait behind a modal popover until it closes', async (t) => {
    let { page } = await open(t)
    await example(page, 'popover-modal').getByRole('button', { name: 'Void invoice' }).click()
    await page.getByRole('dialog', { name: 'Void INV-0042?' }).waitFor()
    let waiting = () =>
      page.evaluate(() => [
        getComputedStyle(document.documentElement).overflowY === 'hidden',
        document.querySelector('h1')!.closest('[inert]') !== null,
      ])

    // The page waits from the commit that shows the popover until the one that hides it.
    await page.waitForFunction(() => document.querySelector('h1')!.closest('[inert]') !== null)
    assert.deepEqual(await waiting(), [true, true])

    await page.getByRole('button', { name: 'Keep' }).click()
    await page.waitForFunction(() => document.querySelector('h1')!.closest('[inert]') === null)
    assert.deepEqual(await waiting(), [false, false])
  })

  it('follow the open state a caller controls, and say why it changed', async (t) => {
    let { page } = await open(t)
    let controlled = example(page, 'popover-controlled')
    let status = controlled.getByRole('status')

    await controlled.getByRole('button', { name: 'Show overdue' }).click()
    await page.getByRole('dialog', { name: '3 overdue invoices' }).waitFor()
    assert.equal(await status.innerText(), 'Opened by the other button.')

    await page.keyboard.press('Escape')
    await page.getByRole('dialog', { name: '3 overdue invoices' }).waitFor({ state: 'hidden' })
    assert.equal(await status.innerText(), 'Closed by Escape.')
  })

  it('open a popover under a resting pointer without taking focus, keep it on the way in, and keep it once pressed', async (t) => {
    let { page } = await open(t)
    let hover = example(page, 'popover-hover')
    let content = '[data-example="popover-hover"] [data-slot="popover-content"]'
    let trigger = hover.getByRole('button', { name: 'Acme Labs' })

    // The heading's click closes the popups open on load, which could cover the trigger.
    await hover.locator('h3').click()
    await trigger.hover()
    await waitOpen(page, content)
    let from = await box(page, '[data-example="popover-hover"] [data-slot="popover-trigger"]')
    assert.notEqual(await focused(page), 'View invoices')

    // Down out of the trigger, across the gap, to the link in the popover.
    let popup = await box(page, content)
    await page.mouse.move(Math.round((from.left + from.right) / 2), popup.top + 2, { steps: 4 })
    await page.getByRole('link', { name: 'View invoices' }).hover()
    assert.equal(await isOpen(page, content), true)

    await page.mouse.move(5, 5)
    await waitOpen(page, content, false)

    // A click on a popover hover opened keeps it, with focus inside, and leaving no longer closes it.
    await trigger.hover()
    await waitOpen(page, content)
    await trigger.click()
    await waitFocusIn(page, content)
    await page.mouse.move(5, 5)
    await page.waitForTimeout(300)
    assert.equal(await isOpen(page, content), true)

    await page.keyboard.press('Escape')
    await waitOpen(page, content, false)
    assert.equal(await focused(page), 'Acme Labs')
  })

  it('open a hover card under a resting pointer, keep it while the pointer crosses to its link, and close it after', async (t) => {
    let { page } = await open(t)
    let basic = example(page, 'hover-card-link')
    let content = '[data-example="hover-card-link"] [data-slot="hover-card-content"]'
    let link = basic.getByRole('link', { name: '@acme-labs' })
    let trigger = await box(page, '[data-example="hover-card-link"] [data-slot="hover-card-trigger"]')

    await link.hover()
    await page.locator(`${content}[data-open]`).waitFor()

    // Down out of the link, across the gap, to the link in the card.
    let card = await box(page, content)
    let x = Math.round((trigger.left + trigger.right) / 2)
    await page.mouse.move(x, card.top + 2, { steps: 4 })
    let invoices = page.getByRole('link', { name: 'Open invoices' })
    await invoices.hover()
    assert.equal(await isOpen(page, content), true)
    await invoices.click()
    assert.equal(new URL(page.url()).hash, '#acme-labs-invoices')

    await page.mouse.move(5, 5)
    await page.locator(`${content}[data-closed]`).waitFor({ state: 'attached' })
    assert.equal(await isOpen(page, content), false)
  })

  it('put focus back on the hover card link when Escape closes the card from inside', async (t) => {
    let { page } = await open(t)
    let content = '[data-example="hover-card-link"] [data-slot="hover-card-content"]'

    await tabInto(page, 'hover-card-link')
    assert.equal(await focused(page), '@acme-labs')
    await waitOpen(page, content)
    await page.keyboard.press('Tab')
    assert.equal(await focused(page), 'Open invoices')

    await page.keyboard.press('Escape')
    await waitOpen(page, content, false)
    assert.equal(await focused(page), '@acme-labs')
  })

  it('open a tooltip on hover and keyboard focus, close it on Escape, and describe the trigger', async (t) => {
    let { page } = await open(t)
    let basic = example(page, 'tooltip-basic')
    let trigger = basic.getByRole('button', { name: 'Hover' })
    let content = '[data-example="tooltip-basic"] [data-slot="tooltip-content"]'

    let description = await trigger.evaluate((element) =>
      element
        .getAttribute('aria-describedby')!
        .split(' ')
        .map((id) => document.getElementById(id)?.textContent)
        .join(' '),
    )
    assert.equal(description, 'Add to library')

    await trigger.hover()
    await page.locator(`${content}[data-open]`).waitFor()
    await page.keyboard.press('Escape')
    await waitOpen(page, content, false)

    await page.mouse.move(5, 5)
    await tabInto(page, 'tooltip-basic')
    await page.locator(`${content}[data-open]`).waitFor()
    assert.equal(await page.locator(content).getAttribute('data-side'), 'top')
  })

  it('follow real mouse moves only on the axes each tooltip tracks, and open at the trigger from the keyboard', async (t) => {
    let { page } = await open(t)
    let tracking = example(page, 'tooltip-track-cursor')
    let content = '[data-example="tooltip-track-cursor"] [data-slot="tooltip-content"]:popover-open'
    // Two frames: the render after the last move, then the placement it schedules.
    let frames = () =>
      page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))))

    async function follow(label: string) {
      let trigger = tracking.getByRole('button', { name: label })
      await trigger.scrollIntoViewIfNeeded()
      let area = (await trigger.boundingBox())!
      await page.mouse.move(area.x + 20, area.y + 15)
      await page.locator(content).waitFor()
      await frames()
      let first = await box(page, content)
      await page.mouse.move(area.x + area.width - 20, area.y + area.height - 15, { steps: 5 })
      await frames()
      let second = await box(page, content)
      await page.mouse.move(5, 5)
      await page.locator(content).waitFor({ state: 'detached' })
      return {
        dx: second.left - first.left,
        dy: second.top - first.top,
        across: area.width - 40,
        down: area.height - 30,
      }
    }

    let near = (actual: number, expected: number) => Math.abs(actual - expected) <= 1
    let across = await follow('Across')
    assert.ok(near(across.dx, across.across) && across.dy === 0, JSON.stringify(across))
    let upAndDown = await follow('Up and down')
    assert.ok(upAndDown.dx === 0 && near(upAndDown.dy, upAndDown.down), JSON.stringify(upAndDown))
    let anywhere = await follow('Anywhere')
    assert.ok(near(anywhere.dx, anywhere.across) && near(anywhere.dy, anywhere.down), JSON.stringify(anywhere))

    // Tab reaches the first, which opens centered above its trigger.
    await tabInto(page, 'tooltip-track-cursor')
    await page.locator(content).waitFor()
    await frames()
    let placed = await page.locator(content).evaluate((element) => {
      let rect = element.getBoundingClientRect()
      return { center: rect.left + rect.width / 2, bottom: rect.bottom }
    })
    let area = (await tracking.getByRole('button', { name: 'Across' }).boundingBox())!
    assert.ok(near(placed.center, area.x + area.width / 2), `center ${placed.center}`)
    assert.ok(near(placed.bottom, area.y - 4), `bottom ${placed.bottom}`)
  })

  it('show the tooltip of a disabled button that keeps focus', async (t) => {
    let { page } = await open(t)
    await tabInto(page, 'tooltip-disabled')

    assert.equal(await focused(page), 'Disabled')
    await page.locator('[data-example="tooltip-disabled"] [data-slot="tooltip-content"][data-open]').waitFor()
  })

  it('open the next tooltip of a toolbar at once', async (t) => {
    let { page } = await open(t)
    let toolbar = example(page, 'tooltip-toolbar')
    let contents = toolbar.locator('[data-slot="tooltip-content"]')

    let send = toolbar.getByRole('button', { name: 'Send' })

    await toolbar.getByRole('button', { name: 'Archive' }).hover()
    await contents.nth(0).and(page.locator('[data-open]')).waitFor()
    // The page times the next tooltip on its own clock, from the pointer reaching its trigger to the popover opening,
    // so the round trips to the test, slow on a loaded machine, don't count against it. The window's capture listener
    // sees the pointer arrive before the trigger's own listener opens the tooltip, and `beforetoggle` fires as it
    // opens, while the browser queues `toggle` as a later task that a read may beat (#540).
    await send.evaluate(
      (trigger, content) => {
        let timing: { enteredAt?: number; openedAt?: number } = ((window as any).nextTooltip = {})
        window.addEventListener(
          'pointerenter',
          (event) => {
            if (event.target === trigger) timing.enteredAt ??= performance.now()
          },
          { capture: true },
        )
        content!.addEventListener('beforetoggle', (event: Event) => {
          if ((event as ToggleEvent).newState === 'open') timing.openedAt ??= performance.now()
        })
      },
      await contents.nth(1).elementHandle(),
    )
    await send.hover()
    await contents.nth(1).and(page.locator('[data-open]')).waitFor()
    assert.equal(await contents.nth(1).evaluate((element) => element.matches(':popover-open')), true)
    let { enteredAt, openedAt } = await page.evaluate(
      () => (window as any).nextTooltip as { enteredAt?: number; openedAt?: number },
    )
    assert.ok(Number.isFinite(enteredAt), 'the page saw no pointerenter on Send')
    assert.ok(Number.isFinite(openedAt), "the page saw no beforetoggle opening Send's tooltip")
    // The time depends on the runner's load, so CI reports it beside the provider's 400ms delay, which the first
    // tooltip waited for, instead of failing on it (#543). tooltip.test.browser.tsx checks that the next one skips it.
    reportMetric({
      name: "Toolbar's next tooltip, from pointer arrival to opening",
      budgetMs: 400,
      observedMs: openedAt! - enteredAt!,
      project: page.context().browser()?.browserType().name(),
    })
    assert.equal(await contents.nth(0).evaluate((element) => element.matches(':popover-open')), false)
  })

  it('follow a link on the first tap, opening no hover card or tooltip on touch', async (t) => {
    let { page, server } = await open(t, { hydrate: false })
    let context = await page.context().browser()!.newContext({ hasTouch: true, baseURL: server.baseUrl })
    t.after(() => context.close())
    let touch = await context.newPage()
    await touch.goto('/')
    await touch.locator('html[data-ready]').waitFor({ state: 'attached' })

    await example(touch, 'hover-card-link').getByRole('link', { name: '@acme-labs' }).tap()
    assert.equal(new URL(touch.url()).hash, '#acme-labs')
    assert.equal(await isOpen(touch, '[data-example="hover-card-link"] [data-slot="hover-card-content"]'), false)

    await example(touch, 'tooltip-link').getByRole('link', { name: 'Payment terms' }).tap()
    assert.equal(new URL(touch.url()).hash, '#payment-terms')
    assert.equal(await isOpen(touch, '[data-example="tooltip-link"] [data-slot="tooltip-content"]'), false)
  })

  it('open a popover natively without JavaScript, and from the server outside a client entry', async (t) => {
    let { page, server } = await open(t)
    let context = await page.context().browser()!.newContext({ javaScriptEnabled: false, baseURL: server.baseUrl })
    t.after(() => context.close())
    let static_ = await context.newPage()
    await static_.goto('/')

    for (let current of [static_, page]) {
      let serverOnly = example(current, 'server-popover')
      let content = '[data-example="server-popover"] [data-slot="popover-content"]'
      await serverOnly.getByRole('button', { name: 'Payment terms' }).click()
      assert.equal(await isOpen(current, content), true)
      // The browser centers it in the viewport.
      let { left, right } = await box(current, content)
      let width = await current.evaluate(() => document.documentElement.clientWidth)
      assert.ok(Math.abs(left + right - width) <= 2, `${left} to ${right} in ${width}`)

      await current.getByRole('button', { name: 'Close' }).click()
      assert.equal(await isOpen(current, content), false)
      await serverOnly.getByRole('button', { name: 'Payment terms' }).click()
      await current.keyboard.press('Escape')
      assert.equal(await isOpen(current, content), false)
    }

    let tooltip = example(static_, 'server-tooltip').getByRole('button', { name: 'Archive' })
    let id = await tooltip.getAttribute('aria-describedby')
    assert.equal(await static_.locator(`[id="${id}"]`).textContent(), 'Moves the invoice to the archive')
  })

  it('keep a popover the browser opened before the script ran, now beside its trigger', async (t) => {
    let examples = await createOverlayExamples()
    t.after(() => void examples.close())
    let server = await createTestServer(examples.fetch)
    let page = await t.serve(server)
    let release!: () => void
    let released = new Promise<void>((resolve) => (release = resolve))
    await page.route(
      (url) => /\.(ts|tsx|js)$/.test(url.pathname),
      async (route) => {
        await released
        await route.continue()
      },
    )
    // The module scripts wait, so the page never reaches DOMContentLoaded until they're released.
    await page.goto('/', { waitUntil: 'commit' })

    let basic = example(page, 'popover-basic')
    let content = '[data-example="popover-basic"] [data-slot="popover-content"]'
    await basic.getByRole('button', { name: 'Open Popover' }).click()
    assert.equal(await isOpen(page, content), true)

    release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await page.locator(`${content}[data-open][data-side]`).waitFor({ state: 'attached' })
    assert.equal(await isOpen(page, content), true)
    assert.equal(await basic.getByRole('button', { name: 'Open Popover' }).getAttribute('aria-expanded'), 'true')
    // The trigger may sit at the window's bottom edge, where the popover flips above it.
    let trigger = await box(page, '[data-example="popover-basic"] [data-slot="popover-trigger"]')
    let popup = await box(page, content)
    if ((await page.locator(content).getAttribute('data-side')) === 'top') assert.equal(popup.bottom, trigger.top - 4)
    else assert.equal(popup.top, trigger.bottom + 4)
  })

  it('fit an open popover into 320px with text at 200%, without scrolling sideways', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 640 })
    await page.evaluate(() => (document.documentElement.style.fontSize = '32px'))

    await example(page, 'popover-form').getByRole('button', { name: 'Open Popover' }).click()
    let content = '[data-example="popover-form"] [data-slot="popover-content"]'
    await page.locator(`${content}[data-open]`).waitFor()
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    let { left, right, bottom } = await box(page, content)

    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320)
    assert.ok(left >= 5 && right <= 315, `${left} to ${right}`)
    assert.ok(bottom <= 635, `ends at ${bottom}`)
    // What doesn't fit scrolls inside it.
    assert.ok(await page.locator(content).evaluate((element) => element.scrollHeight >= element.clientHeight))
  })

  it('fade in only without reduced motion', async (t) => {
    for (let [reducedMotion, duration] of [
      ['reduce', '0s'],
      ['no-preference', '0.1s'],
    ] as const) {
      let { page } = await open(t, { reducedMotion })
      let duration_ = await page
        .locator('[data-example="open-popover"] [data-slot="popover-content"]')
        .evaluate((element) => getComputedStyle(element).transitionDuration)
      assert.equal(duration_, duration, reducedMotion)
    }
  })

  it('draw their edges in the system text color in forced colors', async (t) => {
    let { page } = await open(t)
    await page.emulateMedia({ forcedColors: 'active' })
    let styles = await page.evaluate(() => {
      // The engine's own CanvasText, which a visible edge in forced colors uses.
      let probe = document.createElement('div')
      probe.style.color = 'CanvasText'
      document.body.append(probe)
      let canvasText = getComputedStyle(probe).color
      probe.remove()
      let popover = document.querySelector('[data-example="open-popover"] [data-slot="popover-content"]')!
      let card = document.querySelector('[data-example="open-hover-card"] [data-slot="hover-card-content"]')!
      let tooltip = document.querySelector('[data-example="open-tooltip"] [data-slot="tooltip-content"]')!
      return {
        forced: matchMedia('(forced-colors: active)').matches,
        canvasText,
        popover: [getComputedStyle(popover).borderTopStyle, getComputedStyle(popover).borderTopColor],
        card: [getComputedStyle(card).borderTopStyle, getComputedStyle(card).borderTopColor],
        tooltip: [getComputedStyle(tooltip).outlineStyle, getComputedStyle(tooltip).outlineColor],
      }
    })

    assert.equal(styles.forced, true)
    assert.notEqual(styles.canvasText, 'rgba(0, 0, 0, 0)')
    assert.deepEqual(styles.popover, ['solid', styles.canvasText])
    assert.deepEqual(styles.card, ['solid', styles.canvasText])
    assert.deepEqual(styles.tooltip, ['solid', styles.canvasText])
  })

  it('mirror start alignment and inline sides in right-to-left text', async (t) => {
    let { page } = await open(t)
    // A popup hides while its trigger is scrolled out of view.
    await example(page, 'rtl-popover').scrollIntoViewIfNeeded()
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    let trigger = await box(page, '[data-example="rtl-popover"] [data-slot="popover-trigger"]')
    let content = await box(page, '[data-example="rtl-popover"] [data-slot="popover-content"]')
    assert.equal(content.right, trigger.right)

    let sides = example(page, 'rtl-tooltip-sides')
    await sides.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    await sides.getByRole('button', { name: 'بداية السطر' }).hover()
    let tooltip = sides.locator('[data-slot="tooltip-content"][data-open]')
    await tooltip.waitFor()
    assert.equal(await tooltip.getAttribute('data-side'), 'right')
  })
})
