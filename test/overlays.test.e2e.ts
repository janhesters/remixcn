import * as assert from 'remix/assert'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createHold } from './held-entry.ts'
import { createOverlayExamples } from './fixtures/overlays/server.tsx'
import { reportMetric } from './metrics.ts'
import { phase, probe } from './phases.ts'
import { serveExamples } from './serve-examples.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#655).
const it = probe('overlays')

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
  let { page, newPage } = await serveExamples(t, 'overlay', createOverlayExamples)
  await page.emulateMedia({ colorScheme, reducedMotion })
  await page.goto('/')
  phase(t, 'open: navigated')
  if (hydrate) {
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    phase(t, 'open: hydrated')
  }
  return { page, newPage }
}

type Page = Awaited<ReturnType<typeof open>>['page']

type Locator = ReturnType<Page['locator']>

function example(page: Page, name: string) {
  return page.locator(`[data-example="${name}"]`)
}

/**
 * The selector of the popup a trigger opens. Once its client entry runs, a popup renders through a portal into the
 * body (#824), so the trigger names it: a popover by its aria-controls, a tooltip by its aria-describedby, and the
 * fixture's hover cards, whose triggers don't point at them, by the data-card their content carries, named after
 * their example.
 */
async function popupOf(trigger: Locator): Promise<string> {
  let selector = await trigger.evaluate(popupSelector)
  assert.ok(selector, 'the trigger names no popup')
  return selector
}

/** The selector of the popup of the example's first trigger of that part. */
async function popup(page: Page, name: string, part: 'popover' | 'hover-card' | 'tooltip'): Promise<string> {
  let selector = await example(page, name).evaluate((root, part) => {
    if (part === 'hover-card') {
      let name = root.getAttribute('data-example')
      return document.querySelector(`[data-card="${name}"]`) ? `[data-card="${name}"]` : null
    }
    let triggers = [...root.querySelectorAll('[aria-controls], [aria-describedby]')]
    let selectors = triggers.map((trigger) => {
      let ids = (trigger.getAttribute(part === 'popover' ? 'aria-controls' : 'aria-describedby') ?? '').split(' ')
      let id = ids.find((id) => document.getElementById(id)?.matches(`[data-slot="${part}-content"]`))
      return id ? `[id="${id}"]` : null
    })
    return selectors.find(Boolean) ?? null
  }, part)
  assert.ok(selector, `${name} has no ${part}`)
  return selector
}

/**
 * Ends the popup's motion where it lands. Beside a CSS anchor, WebKit starts a transition again from the last frame it
 * drew unless the style is read once it ended.
 */
function finishMotion(popup: Locator) {
  return popup.evaluate((element) => {
    for (let animation of element.getAnimations()) animation.finish()
    element.getBoundingClientRect()
  })
}

function popupSelector(element: Element) {
  let ids = [element.getAttribute('aria-controls'), element.getAttribute('aria-describedby')].join(' ').split(' ')
  let id = ids.find((id) =>
    document.getElementById(id)?.matches('[data-slot="popover-content"], [data-slot="tooltip-content"]'),
  )
  if (id) return `[id="${id}"]`
  // A hover card's trigger names no card, and may take another role's slot, such as a link styled by button().
  let card = element.closest('[data-example]')?.getAttribute('data-example')
  return card && document.querySelector(`[data-card="${card}"]`) ? `[data-card="${card}"]` : null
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

/** Waits for the popup's fade in to end, then lengthens the fade out, so each read lands inside it on a slow runner too. A reversed transition shortens, so one that turns back early would end at once. */
async function slowFadeOut(page: Page, selector: string) {
  await page
    .locator(selector)
    .evaluate((element) => Promise.all(element.getAnimations().map((animation) => animation.finished)))
  await page.evaluate(() => document.documentElement.style.setProperty('--duration-fast', '1.5s'))
}

/** Times the popup's next close on the page's own clock: from its closed marker to its hiding, so test round trips don't count. */
async function timeClose(page: Page, selector: string) {
  await page.evaluate((selector) => {
    let element = document.querySelector(selector)!
    let close: { closedAt?: number; hiddenAt?: number } = {}
    let closes = ((window as any).closes ??= {}) as Record<string, typeof close>
    closes[selector] = close
    new MutationObserver((_, observer) => {
      if (!element.hasAttribute('data-closed')) return
      close.closedAt ??= performance.now()
      observer.disconnect()
    }).observe(element, { attributes: true, attributeFilter: ['data-closed'] })
    element.addEventListener('beforetoggle', function hidden(event) {
      if ((event as ToggleEvent).newState !== 'closed') return
      close.hiddenAt ??= performance.now()
      element.removeEventListener('beforetoggle', hidden)
    })
  }, selector)
}

/** Waits for the close `timeClose` watches to hide the popup, and gives the milliseconds it showed after it closed. */
async function closeTime(page: Page, selector: string) {
  let handle = await page.waitForFunction((selector) => {
    let close = (window as any).closes[selector] as { closedAt?: number; hiddenAt?: number }
    // Wrapped, since an instant hide may measure 0ms on a coarse clock, which waitForFunction reads as not yet.
    return close.closedAt !== undefined && close.hiddenAt !== undefined && [close.hiddenAt - close.closedAt]
  }, selector)
  let [shown] = (await handle.jsonValue()) as [number]
  return shown
}

/** Opens the examples on a phone-sized touch screen. */
async function openTouch(newPage: Awaited<ReturnType<typeof open>>['newPage']) {
  let touch = await newPage('touch', { hasTouch: true, viewport: { width: 390, height: 844 } })
  await touch.emulateMedia({ reducedMotion: 'reduce' })
  await touch.goto('/')
  await touch.locator('html[data-ready]').waitFor({ state: 'attached' })
  return touch
}

/** Lets the mouse events a browser sends after a tap arrive. WebKit may send none, so there's no event to wait for. */
const afterTap = (page: Page) => page.waitForTimeout(300)

/** Opens a popover with a tap, its example at the top of the window, so the popover opens below and covers no heading. */
async function openByTap(page: Page, trigger: Locator, content: string) {
  await trigger.evaluate((element) => element.closest('[data-example]')!.scrollIntoView({ block: 'start' }))
  await trigger.tap()
  await waitOpen(page, content)
  await waitFocusIn(page, content)
  await afterTap(page)
}

/** Taps the middle of an element with a real touch, whatever the popup's shield makes of it. */
async function tapMiddle(page: Page, target: Locator) {
  let { x, y, width, height } = (await target.boundingBox())!
  await page.touchscreen.tap(x + width / 2, y + height / 2)
  await afterTap(page)
}

/**
 * Taps the start of the example's heading, or the page's edge beside it, neither of which is a control. WebKit sends
 * the mouse events after a tap only for an element that listens for a click, as the clickable heading does.
 */
async function tapPlain(page: Page, name: string, spot: 'heading' | 'clickable heading' | 'edge') {
  let heading = example(page, name).locator('h3')
  if (spot === 'clickable heading') await heading.evaluate((element) => element.addEventListener('click', () => {}))
  let { x, y, height } = (await heading.boundingBox())!
  await page.touchscreen.tap(spot === 'edge' ? 3 : x + 5, y + height / 2)
  await afterTap(page)
}

function hasFocus(control: Locator) {
  return control.evaluate((element) => element === document.activeElement)
}

/** Records each change the popover asks for, with its reason, for `changes()`. */
async function countChanges(page: Page, content: string) {
  await page.locator(content).evaluate((element) => {
    let seen: string[] = ((window as any).popoverChanges = [])
    element.addEventListener('remixcn:popover-open-change', (event) => {
      let { open, reason } = event as Event & { open: boolean; reason: string }
      seen.push(`${open ? 'open' : 'close'}: ${reason}`)
    })
  })
}

/** The changes since the last call. */
function changes(page: Page): Promise<string[]> {
  return page.evaluate(() => (window as any).popoverChanges.splice(0))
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
        let content = await popup(page, name, part)
        assert.equal(await isOpen(page, content), true, `${name} is closed`)
        assert.equal(await page.locator(content).getAttribute('data-side'), side)
      }
      let trigger = await box(page, '[data-example="open-popover"] [aria-haspopup="dialog"]')
      let content = await box(page, await popup(page, 'open-popover', 'popover'))
      assert.equal(content.top, trigger.bottom + 4)
      assert.equal(await open_.getByRole('button', { name: 'Reminder schedule' }).getAttribute('aria-expanded'), 'true')

      assert.deepEqual(await findAccessibilityViolations(page), [], colorScheme)
    }
  })

  it('close a hover card that starts open once the pointer leaves its link, and a tooltip that does on a press of its trigger', async (t) => {
    let { page } = await open(t)
    let card = await popup(page, 'open-hover-card', 'hover-card')
    let tooltip = await popup(page, 'open-tooltip', 'tooltip')
    assert.equal(await isOpen(page, card), true)
    assert.equal(await isOpen(page, tooltip), true)

    await example(page, 'open-hover-card').getByRole('link', { name: 'Acme Labs' }).hover()
    assert.equal(await isOpen(page, card), true, 'hovering its link keeps it open')
    await page.mouse.move(1, 1)
    await waitOpen(page, card, false)

    await example(page, 'open-tooltip').getByRole('button', { name: 'Archive' }).click()
    await waitOpen(page, tooltip, false)
  })

  it("round a popover with Nova's 10px, and keep an app's --radius-md from before R-1228", async (t) => {
    let { page } = await open(t)
    let content = page.locator(await popup(page, 'open-popover', 'popover'))
    let corner = () => content.evaluate((element) => getComputedStyle(element).borderTopLeftRadius)

    assert.equal(await corner(), '10px')
    // An app sets its tokens on the root: the popover renders in the body, outside the example (#824).
    await page.evaluate(() => document.documentElement.style.setProperty('--radius-md', '25px'))
    assert.equal(await corner(), '25px')
  })

  it('open a popover from the keyboard with focus inside, keep what you typed, and return focus on Escape', async (t) => {
    let { page } = await open(t)
    let form = example(page, 'popover-form')
    let trigger = form.getByRole('button', { name: 'Open Popover' })

    await tabInto(page, 'popover-form')
    assert.equal(await focused(page), 'Open Popover')
    await page.keyboard.press('Enter')
    let dialog = page.getByRole('dialog', { name: 'Dimensions' })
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
    let content = await popup(page, 'popover-basic', 'popover')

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
    await page
      .locator(await popup(page, 'popover-controlled', 'popover'))
      .getByRole('button', { name: 'Close' })
      .click()
    await waitOpen(page, await popup(page, 'popover-controlled', 'popover'), false)
    await waitFocused(page, 'Overdue invoices')
    assert.equal(await focused(page), 'Overdue invoices')
  })

  it('close a popover when Shift+Tab leaves through its trigger', async (t) => {
    let { page } = await open(t)
    let content = await popup(page, 'popover-form', 'popover')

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
    let outer = await popup(page, 'popover-nested', 'popover')

    await nested.getByRole('button', { name: 'Filters' }).click()
    await page.getByRole('button', { name: 'Customer' }).click()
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
    let content = await popup(page, 'popover-hover', 'popover')
    let trigger = hover.getByRole('button', { name: 'Acme Labs' })

    // The heading's click closes the popups open on load, which could cover the trigger.
    await hover.locator('h3').click()
    await trigger.hover()
    await waitOpen(page, content)
    let from = await box(page, '[data-example="popover-hover"] [aria-haspopup="dialog"]')
    assert.notEqual(await focused(page), 'View invoices')

    // Down out of the trigger, across the gap, to the link in the popover.
    let shown = await box(page, content)
    await page.mouse.move(Math.round((from.left + from.right) / 2), shown.top + 2, { steps: 4 })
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
    let content = await popup(page, 'hover-card-link', 'hover-card')
    let link = basic.getByRole('link', { name: '@acme-labs' })
    let trigger = await box(page, '[data-example="hover-card-link"] a[href="#acme-labs"]')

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
    let content = await popup(page, 'hover-card-link', 'hover-card')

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
    let content = await popup(page, 'tooltip-basic', 'tooltip')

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

  it('keep a tooltip that keyboard focus opened closed after Escape while the mouse rests on it, until hover or focus returns', async (t) => {
    // Motion on, so the tooltip's exit plays before the checks that it stays closed.
    let { page } = await open(t, { reducedMotion: 'no-preference' })
    let trigger = example(page, 'tooltip-basic').getByRole('button', { name: 'Hover' })
    let content = await popup(page, 'tooltip-basic', 'tooltip')
    let center = async (selector: string) => {
      let { left, top, right, bottom } = await box(page, selector)
      return { x: (left + right) / 2, y: (top + bottom) / 2 }
    }

    // The mouse rests on the trigger, then on the tooltip, when Escape closes it.
    for (let rest of ['trigger', 'tooltip'] as const) {
      await page.mouse.move(5, 5)
      await tabInto(page, 'tooltip-basic')
      await waitOpen(page, content)
      assert.equal(await focused(page), 'Hover')
      let on = await center(rest === 'trigger' ? '[data-example="tooltip-basic"] button' : content)
      await page.mouse.move(on.x, on.y, { steps: 4 })
      await page.locator(`${content}[data-open]`).waitFor()

      await page.keyboard.press('Escape')
      await waitOpen(page, content, false)
      // The tooltip has no delay, and its exit has ended: a reopen would show by now.
      await page.mouse.move(on.x + 2, on.y + 1, { steps: 2 })
      await page.waitForTimeout(300)
      assert.equal(await isOpen(page, content), false, `the mouse resting on the ${rest} opens it again`)
      assert.equal(await focused(page), 'Hover')

      // The mouse leaves while focus stays: still closed.
      await page.mouse.move(5, 5, { steps: 4 })
      await page.waitForTimeout(300)
      assert.equal(await isOpen(page, content), false, `the mouse leaving the ${rest} opens it again`)
      assert.equal(await focused(page), 'Hover')
    }

    // A new hover opens it, and leaving closes it.
    await trigger.hover()
    await waitOpen(page, content)
    await page.mouse.move(5, 5)
    await waitOpen(page, content, false)

    // Focus leaving and coming back opens it.
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Tab')
    assert.equal(await focused(page), 'Hover')
    await waitOpen(page, content)
  })

  it('open a tooltip that Escape closed on the first hover of a mouse that was away from it', async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference' })
    let trigger = example(page, 'tooltip-basic').getByRole('button', { name: 'Hover' })
    let content = await popup(page, 'tooltip-basic', 'tooltip')

    await tabInto(page, 'tooltip-basic')
    await waitOpen(page, content)
    // The mouse rests away from the trigger and the tooltip.
    await page.mouse.move(5, 5)
    await page.keyboard.press('Escape')
    await waitOpen(page, content, false)
    assert.equal(await focused(page), 'Hover')

    // One move, so the first move the page sees after Escape is the one that enters the trigger.
    let { x, y, width, height } = (await trigger.boundingBox())!
    await page.mouse.move(x + width / 2, y + height / 2)
    await waitOpen(page, content)
    assert.equal(await focused(page), 'Hover')
  })

  it('keep a tooltip that covers its trigger closed after Escape while the mouse stays still on it', async (t) => {
    let { page } = await serveExamples(t, 'overlay', createOverlayExamples)
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await page.goto('/overlapping')
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    let content = await popup(page, 'tooltip-overlapping', 'tooltip')
    let trigger = '[data-example="tooltip-overlapping"] button'

    await page.mouse.move(5, 5)
    await tabInto(page, 'tooltip-overlapping')
    await waitOpen(page, content)
    let { left, top, right, bottom } = await box(page, trigger)
    let on = { x: (left + right) / 2, y: (top + bottom) / 2 }
    // The tooltip covers the trigger's center, where the mouse comes to rest.
    assert.equal(
      await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.closest('[role="tooltip"]') !== null, on),
      true,
    )
    await page.mouse.move(on.x, on.y, { steps: 4 })

    // The exit uncovers the trigger under the still mouse, and the browser says the mouse entered it.
    await page.locator(content).evaluate((element) => {
      let changes: string[] = ((window as any).tooltipChanges = [])
      element.addEventListener('remixcn:tooltip-open-change', (event: any) =>
        changes.push(`${event.reason}: ${event.open}`),
      )
    })
    await page.keyboard.press('Escape')
    await page.waitForTimeout(500)
    assert.deepEqual(await page.evaluate(() => (window as any).tooltipChanges), ['escape-key: false'])
    assert.equal(await isOpen(page, content), false, 'the still mouse opens it again')
    assert.equal(await focused(page), 'Hover')

    // Moving on the trigger is the same hover.
    await page.mouse.move(on.x + 2, on.y + 1, { steps: 2 })
    await page.waitForTimeout(300)
    assert.equal(await isOpen(page, content), false, 'moving on the trigger opens it again')

    // Leaving and coming back is a new hover.
    await page.mouse.move(5, 5, { steps: 4 })
    await page.mouse.move(on.x, on.y, { steps: 4 })
    await waitOpen(page, content)
  })

  it('follow real mouse moves only on the axes each tooltip tracks, and open at the trigger from the keyboard', async (t) => {
    let { page } = await open(t)
    let tracking = example(page, 'tooltip-track-cursor')
    // Two frames: the render after the last move, then the placement it schedules.
    let frames = () =>
      page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))))

    async function follow(label: string) {
      let trigger = tracking.getByRole('button', { name: label })
      let content = `${await popupOf(trigger)}:popover-open`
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
    let content = `${await popupOf(tracking.getByRole('button', { name: 'Across' }))}:popover-open`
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

  it('show the tooltip of a disabled button that keeps focus, from keyboard focus and from hover, and keep it when pressed', async (t) => {
    let { page } = await open(t)
    let disabled = example(page, 'tooltip-disabled')
    let content = await popup(page, 'tooltip-disabled', 'tooltip')
    await tabInto(page, 'tooltip-disabled')

    assert.equal(await focused(page), 'Disabled')
    await page.locator(`${content}[data-open]`).waitFor()

    // The heading's click moves focus away and closes it, and the pointer opens it again.
    await disabled.locator('h3').click()
    await waitOpen(page, content, false)
    let trigger = disabled.getByRole('button', { name: 'Disabled' })
    await trigger.hover()
    await page.locator(`${content}[data-open]`).waitFor()

    // The press runs nothing on the disabled trigger, so the tooltip that says why stays.
    await page.mouse.down()
    await page.mouse.up()
    assert.equal(await isOpen(page, content), true)
    assert.equal(await trigger.getAttribute('aria-disabled'), 'true')
  })

  it('open the next tooltip of a toolbar at once', async (t) => {
    let { page } = await open(t)
    let toolbar = example(page, 'tooltip-toolbar')
    let archive = toolbar.getByRole('button', { name: 'Archive' })
    let send = toolbar.getByRole('button', { name: 'Send' })
    let contents = [page.locator(await popupOf(archive)), page.locator(await popupOf(send))]

    await archive.hover()
    await contents[0]!.and(page.locator('[data-open]')).waitFor()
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
      await contents[1]!.elementHandle(),
    )
    await send.hover()
    await contents[1]!.and(page.locator('[data-open]')).waitFor()
    assert.equal(await contents[1]!.evaluate((element) => element.matches(':popover-open')), true)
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
    assert.equal(await contents[0]!.evaluate((element) => element.matches(':popover-open')), false)
  })

  it('follow a link on the first tap, opening no hover card or tooltip on touch', async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    let touch = await newPage('touch', { hasTouch: true })
    await touch.goto('/')
    await touch.locator('html[data-ready]').waitFor({ state: 'attached' })

    await example(touch, 'hover-card-link').getByRole('link', { name: '@acme-labs' }).tap()
    assert.equal(new URL(touch.url()).hash, '#acme-labs')
    assert.equal(await isOpen(touch, await popup(touch, 'hover-card-link', 'hover-card')), false)

    await example(touch, 'tooltip-link').getByRole('link', { name: 'Payment terms' }).tap()
    assert.equal(new URL(touch.url()).hash, '#payment-terms')
    assert.equal(await isOpen(touch, await popup(touch, 'tooltip-link', 'tooltip')), false)
  })

  it('give focus back to the popover’s trigger after a tap outside, and Tab goes on from there', async (t) => {
    let { newPage } = await open(t)
    let touch = await openTouch(newPage)

    // The first popover takes focus itself, and the second gives it to its Close button.
    for (let { name, trigger, next } of [
      { name: 'popover-basic', trigger: 'Open Popover', next: 'Start' },
      { name: 'popover-controlled', trigger: 'Overdue invoices', next: 'Show overdue' },
    ]) {
      let content = await popup(touch, name, 'popover')
      let control = example(touch, name).getByRole('button', { name: trigger })
      await countChanges(touch, content)
      for (let spot of ['heading', 'edge', 'clickable heading'] as const) {
        await openByTap(touch, control, content)
        await tapPlain(touch, name, spot)
        assert.deepEqual(await changes(touch), ['open: trigger-press', 'close: outside-press'], `${name}, ${spot}`)
        assert.ok(await hasFocus(control), `${name}, ${spot}: focus on “${await focused(touch)}”`)
        await touch.keyboard.press('Tab')
        assert.equal(await focused(touch), next, `${name}, ${spot}`)
      }
    }
  })

  it('keep focus on the field tapped outside a popover, and on the popover a tap opens again', async (t) => {
    let { newPage } = await open(t)
    let touch = await openTouch(newPage)
    let content = await popup(touch, 'popover-basic', 'popover')
    let control = example(touch, 'popover-basic').getByRole('button', { name: 'Open Popover' })
    await example(touch, 'popover-basic').evaluate((root) => {
      let field = document.createElement('input')
      field.setAttribute('aria-label', 'Note')
      let again = document.createElement('p')
      again.textContent = 'Open it again'
      again.addEventListener('click', () => root.querySelector('button')!.click())
      root.prepend(field, again)
    })

    await openByTap(touch, control, content)
    await tapMiddle(touch, touch.getByLabel('Note'))
    assert.equal(await isOpen(touch, content), false)
    assert.equal(await focused(touch), 'Note')

    await openByTap(touch, control, content)
    await tapMiddle(touch, touch.getByText('Open it again'))
    assert.equal(await isOpen(touch, content), true)
    assert.equal(await hasFocus(control), false)
  })

  it('give focus back to the outer trigger after a tap outside nested popovers, and to a modal one’s', async (t) => {
    let { newPage } = await open(t)
    let touch = await openTouch(newPage)
    let outer = await popup(touch, 'popover-nested', 'popover')
    let filters = example(touch, 'popover-nested').getByRole('button', { name: 'Filters' })

    await openByTap(touch, filters, outer)
    await touch.getByRole('button', { name: 'Customer' }).tap()
    let customer = touch.getByRole('dialog', { name: 'Customer' })
    await customer.waitFor()
    // A tap on the outer popover's own text closes only the inner one.
    await tapMiddle(touch, touch.locator(outer).locator('[data-slot="popover-title"]').first())
    assert.equal(await customer.isVisible(), false)
    assert.equal(await isOpen(touch, outer), true)

    await touch.getByRole('button', { name: 'Customer' }).tap()
    await customer.waitFor()
    await tapPlain(touch, 'popover-nested', 'clickable heading')
    assert.equal(await customer.isVisible(), false)
    assert.equal(await isOpen(touch, outer), false)
    assert.ok(await hasFocus(filters), `focus on “${await focused(touch)}”`)

    let modal = await popup(touch, 'popover-modal', 'popover')
    let voids = example(touch, 'popover-modal').getByRole('button', { name: 'Void invoice' })
    await openByTap(touch, voids, modal)
    await tapPlain(touch, 'popover-modal', 'clickable heading')
    assert.equal(await isOpen(touch, modal), false)
    assert.ok(await hasFocus(voids), `focus on “${await focused(touch)}”`)
  })

  it('leave a popover and its focus alone when a touch outside scrolls or is canceled', async (t) => {
    let { newPage } = await open(t)
    let touch = await openTouch(newPage)
    // Only Chromium takes a moving touch through Playwright; layer.test.browser.tsx cancels one in every engine.
    if (touch.context().browser()?.browserType().name() !== 'chromium') return
    let content = await popup(touch, 'popover-form', 'popover')
    let control = example(touch, 'popover-form').getByRole('button', { name: 'Open Popover' })
    let cdp = await touch.context().newCDPSession(touch)
    let send = (type: 'touchStart' | 'touchMove' | 'touchEnd' | 'touchCancel', y?: number) =>
      cdp.send('Input.dispatchTouchEvent', { type, touchPoints: y === undefined ? [] : [{ x: 5, y }] })

    await openByTap(touch, control, content)
    await waitFocusIn(touch, content)
    // Downward, so the trigger at the top of the window stays in view.
    let before = await touch.evaluate(() => scrollY)
    await send('touchStart', 600)
    for (let y = 620; y <= 700; y += 20) await send('touchMove', y)
    await send('touchEnd')
    await touch.waitForFunction((before) => scrollY < before, before)
    await afterTap(touch)
    assert.equal(await isOpen(touch, content), true)
    assert.ok(await touch.locator(content).evaluate((element) => element.contains(document.activeElement)))

    await send('touchStart', 700)
    await send('touchCancel')
    await afterTap(touch)
    assert.equal(await isOpen(touch, content), true)
    assert.ok(await touch.locator(content).evaluate((element) => element.contains(document.activeElement)))
  })

  it('open a popover natively without JavaScript, and from the server outside a client entry', async (t) => {
    let { page, newPage } = await open(t)
    // A page without JavaScript never answers the watchdog's checks.
    let static_ = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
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
    let { page } = await serveExamples(t, 'overlay', createOverlayExamples)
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
    let trigger = await box(page, '[data-example="popover-basic"] [aria-haspopup="dialog"]')
    let popup = await box(page, content)
    if ((await page.locator(content).getAttribute('data-side')) === 'top') assert.equal(popup.bottom, trigger.top - 4)
    else assert.equal(popup.top, trigger.bottom + 4)
  })

  it('keep the field a reader edited in a popover the browser opened, with its value and selection, once the script runs', async (t) => {
    let { page } = await serveExamples(t, 'overlay', createOverlayExamples)
    let release!: () => void
    let released = new Promise<void>((resolve) => (release = resolve))
    await page.route(
      (url) => /\.(ts|tsx|js)$/.test(url.pathname),
      async (route) => {
        await released
        await route.continue()
      },
    )
    await page.goto('/', { waitUntil: 'commit' })

    let form = example(page, 'popover-form')
    let content = '[data-example="popover-form"] [data-slot="popover-content"]'
    await form.getByRole('button', { name: 'Open Popover' }).click()
    assert.equal(await isOpen(page, content), true)
    let height = page.locator(content).getByRole('textbox', { name: 'Height' })
    await height.fill('37px')
    await height.evaluate((field: HTMLInputElement) => field.setSelectionRange(1, 2))
    let node = await height.evaluateHandle((field) => field)

    release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await page.locator(`${content}[data-open][data-side]`).waitFor({ state: 'attached' })
    // The focus scope's first frame has passed.
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))

    assert.equal(await isOpen(page, content), true)
    assert.equal(
      await node.evaluate((field) => field === document.activeElement && field.isConnected),
      true,
      `focus is on ${await focused(page)}`,
    )
    assert.deepEqual(
      await node.evaluate((field: HTMLInputElement) => [field.value, field.selectionStart, field.selectionEnd]),
      ['37px', 1, 2],
    )
    await page.keyboard.type('9')
    assert.equal(await node.evaluate((field: HTMLInputElement) => field.value), '39px')
  })

  it("move a popover whose dropdown keeps the browser's default choice, and keep one whose choice changed before the script ran", async (t) => {
    let hold = createHold(t, { record: (step) => phase(t, step) })
    let { page } = await serveExamples(t, 'overlay', createOverlayExamples)
    await hold.attach(page, (url) => /\.(ts|tsx|js)$/.test(url.pathname))
    await page.goto('/dropdown', { waitUntil: 'commit' })

    let untouched = example(page, 'dropdown-untouched')
    let changed = example(page, 'dropdown-changed')
    // No option is marked selected: the browser starts on the first enabled one, after the disabled prompt and group.
    assert.equal(await untouched.locator('select').inputValue(), 'eur')
    let changedContent = '[data-example="dropdown-changed"] [data-slot="popover-content"]'
    await changed.getByRole('button', { name: 'Currency' }).click()
    assert.equal(await isOpen(page, changedContent), true)
    let select = page.locator(changedContent).getByRole('combobox', { name: 'Currency' })
    await select.selectOption('usd')
    let node = await select.evaluateHandle((field) => field)
    await page.keyboard.press('Escape')
    assert.equal(await isOpen(page, changedContent), false)
    await page.locator('h1').click()
    phase(t, 'changed before the script')

    hold.release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    let untouchedTrigger = untouched.getByRole('button', { name: 'Currency' })
    let untouchedContent = await popupOf(untouchedTrigger)
    await page.waitForFunction(
      (selector) => document.querySelector(selector)?.parentElement === document.body,
      untouchedContent,
    )
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))

    assert.equal(await page.locator(changedContent).count(), 1, 'the changed popover stays in its example')
    assert.deepEqual(await node.evaluate((field: HTMLSelectElement) => [field.isConnected, field.value]), [true, 'usd'])

    await changed.getByRole('button', { name: 'Currency' }).click()
    await page.locator(`${changedContent}[data-open][data-side]`).waitFor()
    assert.equal(await page.locator(changedContent).getByRole('combobox', { name: 'Currency' }).inputValue(), 'usd')
    await page.keyboard.press('Escape')

    await untouchedTrigger.click()
    await page.locator(`${untouchedContent}[data-open][data-side]`).waitFor()
    assert.equal(await page.locator(untouchedContent).getByRole('combobox', { name: 'Currency' }).inputValue(), 'eur')
  })

  it('fit an open popover into 320px with text at 200%, without scrolling sideways', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 640 })
    await page.evaluate(() => (document.documentElement.style.fontSize = '32px'))

    await example(page, 'popover-form').getByRole('button', { name: 'Open Popover' }).click()
    let content = await popup(page, 'popover-form', 'popover')
    await page.locator(`${content}[data-open]`).waitFor()
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    let { left, right, bottom } = await box(page, content)

    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320)
    assert.ok(left >= 5 && right <= 315, `${left} to ${right}`)
    assert.ok(bottom <= 635, `ends at ${bottom}`)
    // What doesn't fit scrolls inside it.
    assert.ok(await page.locator(content).evaluate((element) => element.scrollHeight >= element.clientHeight))
  })

  it('move in and out without reduced motion, and show at once with it', async (t) => {
    for (let [reducedMotion, duration] of [
      ['reduce', '0s'],
      ['no-preference', '0.1s'],
    ] as const) {
      let { page } = await open(t, { reducedMotion })
      let durations = await page.locator(await popup(page, 'open-popover', 'popover')).evaluate((element) => {
        let style = getComputedStyle(element)
        return [style.transitionDuration, style.animationDuration]
      })
      assert.deepEqual(durations, [duration, duration], reducedMotion)
    }
  })

  it('grow and slide out of their trigger, and land where they are placed, also when the page moves on the way', async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference' })
    let trigger = example(page, 'popover-form').getByRole('button', { name: 'Open Popover' })
    let content = await popup(page, 'popover-form', 'popover')
    // Long enough to read it on the way on a slow runner.
    await page.evaluate(() => document.documentElement.style.setProperty('--duration-fast', '30s'))
    await trigger.click()
    await page.locator(`${content}[data-open]`).waitFor()
    let read = () =>
      page.locator(content).evaluate((element: HTMLElement) => {
        let box = element.getBoundingClientRect()
        return { width: box.width, own: element.offsetWidth, top: box.top, side: element.dataset.side }
      })
    let moving = await read()
    assert.ok(moving.width < moving.own * 0.97, `${moving.width} of ${moving.own}`)

    // The placement runs again on the way, as while the page scrolls, and measures it where it lands.
    let scrolled = await page.evaluate(() => {
      scrollBy(0, 10)
      return new Promise<number>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve(scrollY))),
      )
    })
    assert.ok(scrolled >= 10)
    await finishMotion(page.locator(content))
    let landed = await read()
    let anchor = (await trigger.boundingBox())!
    assert.equal(landed.side, 'bottom')
    assert.equal(Math.round(landed.width), landed.own)
    assert.ok(Math.abs(landed.top - (anchor.y + anchor.height + 4)) <= 1, `${landed.top} below ${anchor.y}`)
  })

  it('open below the trigger at full width on a phone, where neither side of it has room', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 640 })
    let trigger = example(page, 'hover-card-sides').getByRole('button').first()
    await trigger.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    await trigger.hover()
    let card = page.locator('[data-slot="hover-card-content"][data-open]:popover-open').last()
    await card.waitFor()
    let anchor = (await trigger.boundingBox())!
    let shown = (await card.boundingBox())!
    assert.equal(await card.getAttribute('data-side'), 'bottom')
    assert.equal(Math.round(shown.width), 256)
    assert.ok(Math.abs(shown.y - (anchor.y + anchor.height + 4)) <= 1)
    assert.ok(shown.x >= 5 && shown.x + shown.width <= 315)
    // The pointer still reaches it, and it stays open there.
    await page.mouse.move(shown.x + shown.width / 2, shown.y + shown.height / 2, { steps: 5 })
    await page.waitForTimeout(400)
    assert.equal(await card.isVisible(), true)
  })

  it("end a toolbar tooltip's fade when the next one of its group opens, and fade an ordinary close", async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference' })
    let toolbar = example(page, 'tooltip-toolbar')
    let archive = toolbar.getByRole('button', { name: 'Archive' })
    let send = toolbar.getByRole('button', { name: 'Send' })
    let first = await popupOf(archive)
    let second = await popupOf(send)
    let settled = (selector: string) =>
      page
        .locator(selector)
        .evaluate((element) => Promise.all(element.getAnimations().map((animation) => animation.finished)))

    // Straight from one trigger to the next: the next opens at once, and the one before hides without its 1.5s fade.
    await archive.hover()
    await page.locator(`${first}[data-open]`).waitFor()
    await slowFadeOut(page, first)
    await timeClose(page, first)
    await send.hover()
    await page.locator(`${second}[data-open]`).waitFor()
    let switched = await closeTime(page, first)
    assert.ok(switched < 750, `the previous tooltip showed ${switched}ms after its group moved on`)

    // Leaving the toolbar is an ordinary close: it fades out of reach.
    await settled(second)
    await timeClose(page, second)
    await toolbar.locator('h3').hover()
    await page.locator(`${second}[data-closed][inert]`).waitFor()
    assert.equal(await isOpen(page, second), true, 'fading')
    let faded = await closeTime(page, second)
    assert.ok(faded >= 1000, `an ordinary close showed only ${faded}ms`)

    // From the keyboard, Escape fades the tooltip and leaves focus on its trigger, and Tab ends that fade.
    await tabInto(page, 'tooltip-toolbar')
    await waitFocused(page, 'Archive')
    await page.locator(`${first}[data-open]`).waitFor()
    await settled(first)
    await timeClose(page, first)
    await page.keyboard.press('Escape')
    await page.locator(`${first}[data-closed][inert]`).waitFor()
    assert.equal(await isOpen(page, first), true, 'Escape fades it')
    assert.equal(await focused(page), 'Archive')
    await page.keyboard.press('Tab')
    await waitFocused(page, 'Send')
    await page.locator(`${second}[data-open]`).waitFor()
    let tabbed = await closeTime(page, first)
    assert.ok(tabbed < 750, `the faded tooltip showed ${tabbed}ms after Tab opened the next`)
  })

  it('fade a popover out of reach, keep it on a reopen, and leave focus on the field pressed during the fade', async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference' })
    let form = example(page, 'popover-form')
    let trigger = form.getByRole('button', { name: 'Open Popover' })
    let content = await popup(page, 'popover-form', 'popover')
    let fading = () =>
      page.locator(content).evaluate((element) => {
        let { left, top, width, height } = element.getBoundingClientRect()
        let hit = document.elementFromPoint(left + width / 2, top + height / 2)
        return {
          shown: element.matches(':popover-open'),
          closed: element.hasAttribute('data-closed'),
          inert: element.hasAttribute('inert'),
          hit: element.contains(hit),
        }
      })

    await trigger.click()
    await page.getByRole('dialog', { name: 'Dimensions' }).getByLabel('Width').waitFor()
    await waitFocusIn(page, content)
    await slowFadeOut(page, content)
    await page.keyboard.press('Escape')
    let state = await fading()
    assert.deepEqual(state, { shown: true, closed: true, inert: true, hit: false }, JSON.stringify(state))
    await waitFocused(page, 'Open Popover')

    // Scrolling the trigger away during the fade neither moves nor hides it.
    let placed = () =>
      page.locator(content).evaluate((element) => ({
        shown: element.matches(':popover-open'),
        top: (element as HTMLElement).offsetTop,
        visibility: getComputedStyle(element).visibility,
      }))
    let before = await placed()
    let scrolled = await page.evaluate(() => scrollY)
    await page.mouse.wheel(0, 2000)
    await page.waitForFunction((from) => scrollY > from, scrolled)
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    let during = await placed()
    assert.deepEqual(during, { ...before, shown: true }, JSON.stringify({ before, during }))
    await waitOpen(page, content, false)

    // Opening again during the fade keeps it, and the old fade hides nothing.
    await trigger.click()
    await page.locator(`${content}[data-open]:not([inert])`).waitFor()
    await waitFocusIn(page, content)
    await slowFadeOut(page, content)
    await page.keyboard.press('Escape')
    await trigger.click()
    await page.locator(`${content}[data-open]:not([inert])`).waitFor()
    await page.waitForTimeout(1700)
    assert.equal(await isOpen(page, content), true)

    // A press on a field outside closes it; focus stays on that field through the fade.
    let outside = page.locator('[data-outside-field]')
    await page.evaluate(() => {
      let field = document.createElement('input')
      field.setAttribute('aria-label', 'Note')
      field.setAttribute('data-outside-field', '')
      document.body.prepend(field)
    })
    await outside.click()
    assert.equal((await fading()).inert, true)
    await waitOpen(page, content, false)
    assert.equal(await focused(page), 'Note')
  })

  it('draw their edges in the system text color in forced colors', async (t) => {
    let { page } = await open(t)
    await page.emulateMedia({ forcedColors: 'active' })
    let selectors = {
      popover: await popup(page, 'open-popover', 'popover'),
      card: await popup(page, 'open-hover-card', 'hover-card'),
      tooltip: await popup(page, 'open-tooltip', 'tooltip'),
    }
    let styles = await page.evaluate((selectors) => {
      // The engine's own CanvasText, which a visible edge in forced colors uses.
      let probe = document.createElement('div')
      probe.style.color = 'CanvasText'
      document.body.append(probe)
      let canvasText = getComputedStyle(probe).color
      probe.remove()
      let popover = document.querySelector(selectors.popover)!
      let card = document.querySelector(selectors.card)!
      let tooltip = document.querySelector(selectors.tooltip)!
      return {
        forced: matchMedia('(forced-colors: active)').matches,
        canvasText,
        popover: [getComputedStyle(popover).borderTopStyle, getComputedStyle(popover).borderTopColor],
        card: [getComputedStyle(card).borderTopStyle, getComputedStyle(card).borderTopColor],
        tooltip: [getComputedStyle(tooltip).outlineStyle, getComputedStyle(tooltip).outlineColor],
      }
    }, selectors)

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
    let trigger = await box(page, '[data-example="rtl-popover"] [aria-haspopup="dialog"]')
    let content = await box(page, await popup(page, 'rtl-popover', 'popover'))
    assert.equal(content.right, trigger.right)

    let sides = example(page, 'rtl-tooltip-sides')
    await sides.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    let start = sides.getByRole('button', { name: 'بداية السطر' })
    await start.hover()
    let tooltip = page.locator(`${await popupOf(start)}[data-open]`)
    await tooltip.waitFor()
    assert.equal(await tooltip.getAttribute('data-side'), 'right')
  })
})
