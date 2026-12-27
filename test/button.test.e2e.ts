import type { Locator } from 'playwright'
import * as assert from 'remix/assert'
import { describe } from 'remix/test'

import { buttonVariantNames } from '../registry/ui/button.tsx'
import { contrastRatio } from '../scripts/color.ts'
import { emulateContrast, findAccessibilityViolations } from './accessibility.ts'
import { open } from './button.ts'
import { assertCleanupsEnd, cleanupTimeout } from './cleanup-fixture.ts'
import { createHold } from './held-entry.ts'
import { probe } from './phases.ts'
import { suppressValidationMessages } from './validation.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#259).
const it = probe('button')

type Page = Awaited<ReturnType<typeof open>>['page']

function example(page: Page, title: string) {
  return page.locator(`[data-example="${title}"]`).first()
}

function computed(page: Page, selector: string, property: string) {
  return page
    .locator(selector)
    .first()
    .evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property)
}

/** Reads what the echo page says the server received. */
async function received(page: Page) {
  await page.locator('[data-echo="request"]').waitFor()
  let request = await page.locator('[data-echo="request"]').innerText()
  let fields = await page
    .locator('[data-echo="fields"] > div')
    .evaluateAll((rows) =>
      rows.map((row) => `${row.querySelector('dt')?.textContent}=${row.querySelector('dd')?.textContent}`),
    )
  return { request, fields }
}

/** Paints each button's background and text on a canvas, as the browser composites them, and returns sRGB bytes. */
function paintColors(page: Page, selector: string) {
  return page.locator(selector).evaluateAll((elements) => {
    let canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1
    let context = canvas.getContext('2d', { willReadFrequently: true })!
    let paint = (color: string) => {
      // A canvas that can't parse a color keeps its previous fill, so fail instead of measuring that.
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

describe('Button examples', () => {
  it('hydrate their client entries: an action button runs without submitting its form', async (t) => {
    let { page } = await open(t)
    let form = example(page, 'Form')

    await form.getByRole('button', { name: 'Preview' }).click()
    await form.getByRole('status').getByText('Preview opened once. Nothing was sent.').waitFor()
    await form.getByRole('button', { name: 'Preview' }).press('Enter')
    await form.getByRole('status').getByText('Preview opened 2 times. Nothing was sent.').waitFor()
    await form.getByRole('button', { name: 'Preview' }).press(' ')

    await form.getByRole('status').getByText('Preview opened 3 times. Nothing was sent.').waitFor()
    assert.equal(new URL(page.url()).pathname, '/')
  })

  it('submit their name and value with Enter, Space or a click', async (t) => {
    let { page } = await open(t)

    await example(page, 'Form').getByRole('button', { name: 'Send reminder' }).press('Enter')
    assert.deepEqual(await received(page), {
      request: 'POST /echo',
      fields: ['email=billing@acme.example', 'intent=send'],
    })

    // A fresh load, since the soft navigation replaced <html> and its data-ready marker.
    await page.goto('/')
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await example(page, 'Form').getByRole('button', { name: 'Schedule' }).press(' ')
    assert.deepEqual((await received(page)).fields, ['email=billing@acme.example', 'intent=schedule'])
  })

  it('keep the submitter overrides: Save draft posts elsewhere and skips validation', async (t) => {
    let { page } = await open(t)
    let form = example(page, 'Form')
    let email = form.getByLabel('Billing email')
    // WebKit's own message would starve the Save draft click of frames (see validation.ts).
    let invalidControls = await suppressValidationMessages(page)
    await email.fill('not an email')
    await email.blur()

    await form.getByRole('button', { name: 'Send reminder' }).click()
    assert.deepEqual(await invalidControls(), ['email'])
    assert.equal(await email.evaluate((input: HTMLInputElement) => input.validity.valid), false)
    // No message: the browser leaves focus where it was instead of moving it to the field.
    assert.equal(await email.evaluate((input) => input === document.activeElement), false)
    assert.equal(new URL(page.url()).pathname, '/')

    await form.getByRole('button', { name: 'Save draft' }).click()
    assert.deepEqual(await received(page), { request: 'POST /echo/draft', fields: ['email=not an email'] })
  })

  it('reset the form with a reset button', async (t) => {
    let { page } = await open(t)
    let form = example(page, 'Form')
    await form.getByLabel('Billing email').fill('accounts@acme.example')

    await form.getByRole('button', { name: 'Reset' }).click()

    assert.equal(await form.getByLabel('Billing email').inputValue(), 'billing@acme.example')
  })

  it('work as plain HTML without JavaScript, and stay natively disabled where they keep focus once hydrated', async (t) => {
    let { newContext } = await open(t, { hydrate: false })
    let static_ = await (await newContext({ javaScriptEnabled: false })).newPage()
    await static_.goto('/')

    let fewer = static_.getByRole('button', { name: 'Fewer invoices' })
    assert.equal(await fewer.isDisabled(), true)
    assert.equal(await fewer.getAttribute('aria-disabled'), null)

    await example(static_, 'Form').getByRole('button', { name: 'Schedule' }).click()
    assert.deepEqual((await received(static_)).fields, ['email=billing@acme.example', 'intent=schedule'])
  })

  it('stay natively disabled until a late entry module hydrates them, then keep focus with aria-disabled', async (t) => {
    let { newContext } = await open(t, { hydrate: false })
    let page = await (await newContext()).newPage()
    let hold = createHold(t)
    await hold.attach(page, /entry\.ts/)
    // A module script holds DOMContentLoaded, so wait for the server's HTML instead.
    await page.goto('/', { waitUntil: 'commit' })
    let fewer = page.getByRole('button', { name: 'Fewer invoices' })
    await fewer.waitFor()

    assert.equal(await fewer.isDisabled(), true, 'the server HTML')
    assert.equal(await fewer.getAttribute('aria-disabled'), null, 'the server HTML')
    assert.equal(await fewer.getAttribute('type'), 'button', 'the server HTML')

    hold.release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await page.waitForFunction(
      () => document.querySelector('[aria-label="Fewer invoices"]')?.getAttribute('aria-disabled') === 'true',
    )
    assert.equal(await fewer.evaluate((element: HTMLButtonElement) => element.disabled), false, 'once it hydrates')

    await fewer.focus()
    await page.keyboard.press('Enter')
    assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Fewer invoices')
    let stepper = fewer.locator('xpath=..')
    assert.equal(await stepper.locator('output').textContent(), '1', 'a disabled press changes nothing')
  })

  it('pass axe-core in both themes, with focusable disabled and loading buttons', async (t) => {
    let { page } = await open(t)
    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme })
      assert.deepEqual(await findAccessibilityViolations(page), [], colorScheme)
    }
  })

  it('stay natively disabled when the page renders them outside a client entry, also after hydration', async (t) => {
    let { page } = await open(t)
    let serverOnly = example(page, 'Server only')
    let submitted = await serverOnly.locator('form').evaluateHandle((form) => {
      let intents: string[] = []
      form.addEventListener('submit', (event) => {
        event.preventDefault()
        intents.push(String(new FormData(form as HTMLFormElement, (event as SubmitEvent).submitter).get('intent')))
      })
      return intents
    })

    for (let name of ['Pay', 'Wait']) {
      let button = serverOnly.getByRole('button', { name })
      assert.equal(await button.evaluate((element: HTMLButtonElement) => element.disabled), true, name)
      let box = (await button.boundingBox())!
      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
    }
    await serverOnly.getByRole('button', { name: 'Hold' }).click()

    assert.deepEqual(await submitted.jsonValue(), ['hold'])
    assert.equal(await serverOnly.getByRole('button', { name: 'Pay' }).getAttribute('aria-disabled'), 'true')
  })

  it('keep focus while loading, cancel repeated clicks, and announce when done', async (t) => {
    let { page } = await open(t, { clock: true })
    let loading = example(page, 'Loading')
    let button = loading.getByRole('button', { name: 'Save template' })

    // Keyboard focus, so the ring shows in every engine: focus, then Tab away and back.
    await button.focus()
    await page.keyboard.press('Tab')
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Enter')
    let saving = loading.getByRole('button', { name: 'Saving template…' })
    await saving.waitFor()
    await saving.click()

    // Playwright counts aria-disabled as disabled, so read the native property.
    assert.equal(await saving.getAttribute('aria-disabled'), 'true')
    assert.equal(await saving.evaluate((element: HTMLButtonElement) => element.disabled), false)
    assert.equal(await saving.evaluate((element) => element === document.activeElement), true)

    // The dimmed button still draws a focus ring at 3:1 or more against the page, in both schemes.
    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme })
      let ring = await saving.evaluate((element) => {
        let canvas = document.createElement('canvas')
        canvas.width = canvas.height = 1
        let context = canvas.getContext('2d', { willReadFrequently: true })!
        let style = getComputedStyle(element)
        context.fillStyle = getComputedStyle(document.documentElement).backgroundColor
        context.fillRect(0, 0, 1, 1)
        let background = [...context.getImageData(0, 0, 1, 1).data]
        context.globalAlpha = Number(style.opacity)
        context.fillStyle = style.outlineColor
        context.fillRect(0, 0, 1, 1)
        let ring = [...context.getImageData(0, 0, 1, 1).data]
        return { background, ring, opacity: style.opacity, style: style.outlineStyle }
      })
      let ratio = contrastRatio(toRgba(ring.ring), toRgba(ring.background))
      assert.deepEqual([ring.style, ring.opacity], ['solid', '0.5'])
      assert.ok(ratio >= 3, `${colorScheme}: ${ratio.toFixed(2)}`)
    }

    await page.clock.runFor(2000)
    await loading.getByRole('status').getByText('Template saved.').waitFor()
    assert.equal(await button.getAttribute('aria-disabled'), null)
    assert.equal(await button.evaluate((element) => element === document.activeElement), true)
  })

  it("keep a real press on a focusable disabled button from the caller's mixins, and run them once it's enabled", async (t) => {
    let { page } = await open(t)
    let guard = example(page, 'Press guard')
    let send = guard.getByRole('button', { name: 'Send' })
    let press = async (button: typeof send) => {
      let box = (await button.boundingBox())!
      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
    }

    await send.focus()
    await press(send)

    assert.equal(await send.getAttribute('aria-disabled'), 'true')
    assert.equal(await send.evaluate((element) => element === document.activeElement), true)

    // The enabled button's mixins log its press, after anything the disabled one's would have logged.
    await press(guard.getByRole('button', { name: 'Unlock' }))
    await guard.getByRole('button', { name: 'Lock' }).waitFor()
    assert.equal(
      await guard.locator('[data-presses]').textContent(),
      'Unlock pointerdown, Unlock mousedown, Unlock click',
    )
    assert.equal(new URL(page.url()).pathname, '/')

    await press(send)

    assert.deepEqual(await received(page), {
      request: 'POST /echo',
      fields: ['reference=INV-1024', 'intent=send'],
    })
  })

  it('keep a focusable disabled default submitter from Enter, Space and implicit submission, but leave Tab and Escape to it', async (t) => {
    let { page } = await open(t)
    let guard = example(page, 'Press guard')
    let reference = guard.getByRole('textbox', { name: 'Reference' })
    let submitters = await guard.locator('form').evaluateHandle((form) => {
      let submitters: string[] = []
      form.addEventListener('submit', (event) => {
        event.preventDefault()
        submitters.push((event as SubmitEvent).submitter?.textContent?.trim() ?? '')
      })
      return submitters
    })
    let focused = () => page.evaluate(() => document.activeElement?.textContent?.trim() ?? '')

    await reference.focus()
    await page.keyboard.press('Enter')
    await page.keyboard.press('Tab')
    assert.equal(await focused(), 'Send')
    await page.keyboard.press('Enter')
    await page.keyboard.press('Space')
    await page.keyboard.press('Escape')
    assert.equal(await focused(), 'Send')
    await page.keyboard.press('Tab')
    assert.equal(await focused(), 'Unlock')
    assert.deepEqual(await submitters.jsonValue(), [])

    await page.keyboard.press('Enter')
    await guard.getByRole('button', { name: 'Lock' }).waitFor()
    await reference.focus()
    await page.keyboard.press('Enter')

    assert.deepEqual(await submitters.jsonValue(), ['Send'])
    assert.equal(
      await guard.locator('[data-presses]').textContent(),
      'Send Enter, Send  , Send Escape, Send Tab, Unlock Enter, Unlock click, Send click',
    )
  })

  it('navigate natively when they are links, with a click or Enter', async (t) => {
    let { page } = await open(t)
    let links = example(page, 'As links')

    await links.getByRole('link', { name: 'View invoices' }).click()
    assert.equal(new URL(page.url()).hash, '#invoices')

    await links.getByRole('link', { name: 'Reminders' }).press('Enter')
    assert.equal(new URL(page.url()).hash, '#reminders')
    assert.equal(await links.getByRole('button').count(), 0)
  })

  it('name every icon-only button, and hide the icons themselves', async (t) => {
    let { page } = await open(t)

    for (let name of ['Add a line item', 'Delete invoice INV-0042', 'Continue to payment', 'Copy link', 'Zoom in']) {
      assert.ok((await page.getByRole('button', { name, exact: true }).count()) > 0, name)
    }
    let unnamed = await page.locator('button, a[href]').evaluateAll((elements) =>
      elements
        .filter((element) => !element.getAttribute('aria-label') && !element.getAttribute('aria-labelledby'))
        .filter((element) => (element as HTMLElement).innerText.trim() === '')
        .map((element) => element.outerHTML),
    )
    assert.deepEqual(unnamed, [])
    assert.deepEqual(await page.locator('[data-slot="button"] svg:not([aria-hidden="true"])').count(), 0)
  })

  it('apply caller overrides: a css() mix, a token, and a rule in @layer app', async (t) => {
    let { page } = await open(t)
    let overrides = example(page, 'Overrides')
    let send = await computed(page, '[data-example="Variants and sizes"] [data-variant="default"]', 'background-color')

    assert.equal(
      await overrides.locator('[data-override="mix"]').evaluate((e) => getComputedStyle(e).borderTopLeftRadius),
      '999px',
    )
    assert.notEqual(
      await overrides
        .locator('[data-override="token"] [data-slot="button"]')
        .first()
        .evaluate((e) => getComputedStyle(e).backgroundColor),
      send,
    )
    assert.equal(
      await overrides.locator('[data-override="app"]').evaluate((e) => getComputedStyle(e).borderTopLeftRadius),
      '0px',
    )
  })

  it("round with the theme: --radius on the root scales every corner, and an app's --radius-md still reaches the buttons", async (t) => {
    let { page } = await open(t)
    let variants = example(page, 'Variants and sizes')
    let corners = () =>
      Promise.all(
        ['default', 'sm', 'xs'].map((size) =>
          variants
            .locator(`[data-variant="default"][data-size="${size}"]`)
            .first()
            .evaluate((element) => getComputedStyle(element).borderTopLeftRadius),
        ),
      )

    assert.deepEqual(await corners(), ['10px', '8px', '8px'])

    // Before R-1228 every button read --radius-md, and the small ones capped it at 10px and 8px.
    await variants.evaluate((element) => element.style.setProperty('--radius-md', '25px'))
    assert.deepEqual(await corners(), ['25px', '10px', '8px'])
    await variants.evaluate((element) => element.style.removeProperty('--radius-md'))

    await page.evaluate(() => document.documentElement.style.setProperty('--radius-md', '3px'))
    assert.deepEqual(await corners(), ['3px', '3px', '3px'])
    await page.evaluate(() => document.documentElement.style.removeProperty('--radius-md'))

    // An app's 8px equals the theme's --radius-md, so the buttons keep their stock corners (C-3755).
    await page.evaluate(() => document.documentElement.style.setProperty('--radius-md', '8px'))
    assert.deepEqual(await corners(), ['10px', '8px', '8px'])
    await page.evaluate(() => document.documentElement.style.removeProperty('--radius-md'))

    await variants.evaluate((element) => element.style.setProperty('--radius-md', '8px'))
    assert.deepEqual(await corners(), ['10px', '8px', '8px'])
    await variants.evaluate((element) => element.style.removeProperty('--radius-md'))

    await page.evaluate(() => document.documentElement.style.setProperty('--radius', '1rem'))
    assert.deepEqual(await corners(), ['16px', '12px', '10px'])

    await variants.evaluate((element) => element.style.setProperty('--radius-lg', '25px'))
    assert.equal((await corners())[0], '25px')
  })
})

describe('Button Group examples', () => {
  it('add no tab stop: Tab moves from button to button', async (t) => {
    let { page } = await open(t)
    let basic = example(page, 'Basic')
    await basic.getByRole('button', { name: 'Archive' }).focus()

    let order = ['Archive']
    for (let step = 0; step < 2; step++) {
      await page.keyboard.press('Tab')
      order.push(await page.evaluate(() => document.activeElement?.textContent ?? ''))
    }

    assert.deepEqual(order, ['Archive', 'Report', 'Snooze'])
    assert.equal(await basic.getByRole('group', { name: 'Invoice actions' }).getAttribute('tabindex'), null)
    // The focused part draws its ring above its neighbors.
    assert.deepEqual(
      await page.evaluate(() => {
        let style = getComputedStyle(document.activeElement!)
        return [document.activeElement!.matches(':focus-visible'), style.position, style.zIndex]
      }),
      [true, 'relative', '1'],
    )
  })

  it("write the caller's roles, names and separators into the server's HTML without JavaScript", async (t) => {
    let { newContext } = await open(t, { hydrate: false })
    let static_ = await (await newContext({ javaScriptEnabled: false })).newPage()
    await static_.goto('/')

    let basic = example(static_, 'Basic').getByRole('group', { name: 'Invoice actions' })
    assert.equal(await basic.getAttribute('data-orientation'), 'horizontal')
    assert.equal(await basic.evaluate((group) => getComputedStyle(group).display), 'flex')

    // A nav with buttonGroup() keeps its landmark, and its links stay links.
    let pages = example(static_, 'Pagination').getByRole('navigation', { name: 'Invoice pages' })
    assert.equal(await pages.getAttribute('role'), null)
    assert.equal(await pages.getAttribute('data-slot'), 'button-group')
    assert.equal(await pages.getByRole('link').count(), 7)

    let split = example(static_, 'Split').getByRole('separator')
    assert.deepEqual(
      await split.evaluate((hr) => [
        hr.tagName,
        hr.getAttribute('aria-orientation'),
        getComputedStyle(hr).borderLeftWidth,
      ]),
      ['HR', 'vertical', '1px'],
    )
    let column = example(static_, 'Vertical').getByRole('group', { name: 'Reminder actions' })
    assert.equal(await column.getAttribute('data-orientation'), 'vertical')
    assert.deepEqual(
      await column
        .getByRole('separator')
        .evaluate((hr) => [hr.getAttribute('aria-orientation'), getComputedStyle(hr).borderTopWidth]),
      ['horizontal', '1px'],
    )
  })

  it('submit grouped inputs and steppers with the form around them, each instance with its own value', async (t) => {
    let { page } = await open(t)
    let stepper = example(page, 'Stepper')

    let more = stepper.getByRole('button', { name: 'More invoices' })
    await more.click()
    await more.press('Enter')
    await stepper.getByRole('group', { name: 'invoices' }).getByText('3').waitFor()

    // The maximum disables More, which keeps focus instead of dropping it.
    assert.equal(await more.getAttribute('aria-disabled'), 'true')
    assert.equal(await more.evaluate((element) => element === document.activeElement), true)

    await stepper.getByRole('button', { name: 'Fewer reminders' }).click()
    await stepper.getByRole('group', { name: 'reminders' }).getByText('1').waitFor()
    await stepper.getByRole('button', { name: 'Order' }).click()
    assert.deepEqual((await received(page)).fields, ['invoices=3', 'reminders=1'])

    await page.goto('/')
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await example(page, 'With input').getByRole('searchbox', { name: 'Search invoices' }).fill('INV-0042')
    await example(page, 'With input').getByRole('searchbox', { name: 'Search invoices' }).press('Enter')
    assert.deepEqual(await received(page), { request: 'GET /echo', fields: ['q=INV-0042'] })
  })

  it('join their parts with the theme: one shared border and rounded outer corners', async (t) => {
    let { page } = await open(t)
    let [first, middle, last] = await example(page, 'Basic')
      .getByRole('button')
      .evaluateAll((buttons) =>
        buttons.map((button) => {
          let style = getComputedStyle(button)
          return [style.borderTopLeftRadius, style.borderTopRightRadius, style.borderLeftWidth].join(' ')
        }),
      )

    assert.equal(first, '10px 0px 1px')
    assert.equal(middle, '0px 0px 0px')
    assert.equal(last, '0px 10px 0px')
    assert.equal(await computed(page, '[data-example="Split"] [role="separator"]', 'border-left-style'), 'solid')
  })

  it('mirror joins, padding and onward arrows in right-to-left text', async (t) => {
    let { page } = await open(t)
    let rtl = page.locator('[dir="rtl"]')
    let first = rtl.locator('[data-slot="button-group"] [data-slot="button"]').first()

    assert.deepEqual(
      await first.evaluate((button) => [
        getComputedStyle(button).borderTopRightRadius,
        getComputedStyle(button).borderTopLeftRadius,
      ]),
      ['10px', '0px'],
    )
    assert.equal(
      await rtl
        .getByRole('button', { name: 'Continue' })
        .locator('svg')
        .evaluate((svg) => getComputedStyle(svg).transform),
      'matrix(-1, 0, 0, 1, 0, 0)',
    )
    let next = rtl.getByRole('link', { name: 'Next' })
    assert.deepEqual(
      await next.evaluate((link) => [getComputedStyle(link).paddingRight, getComputedStyle(link).paddingLeft]),
      ['10px', '6px'],
    )
  })
})

describe('Button and Button Group styles', () => {
  it('keep text at 4.5:1 or more in every variant, at rest and on hover, in both themes with more contrast', async (t) => {
    let { page } = await open(t)
    await emulateContrast(page, 'more')
    let failures: string[] = []

    for (let theme of ['light', 'dark']) {
      let selector = `[data-theme="${theme}"] [data-slot="button"]:not(:disabled):not([aria-invalid])`
      let measure = async (state: string) => {
        for (let { label, background, text } of await paintColors(page, selector)) {
          let ratio = contrastRatio(toRgba(text), toRgba(background))
          if (ratio < 4.5) failures.push(`${theme} ${state} ${label}: ${ratio.toFixed(2)}`)
        }
      }

      await measure('rest')
      for (let button of await page.locator(selector).all()) {
        await button.hover()
        let [{ label, background, text }] = await paintColors(page, `${selector}:hover`)
        let ratio = contrastRatio(toRgba(text), toRgba(background))
        if (ratio < 4.5) failures.push(`${theme} hover ${label}: ${ratio.toFixed(2)}`)
      }
    }

    assert.deepEqual(failures, [], failures.join('\n'))
  })

  it('take their hover look under the mouse, and leave none behind after a tap', async (t) => {
    let { page: desktop, newContext } = await open(t)
    let phone = await (await newContext({ hasTouch: true, reducedMotion: 'reduce' })).newPage()
    await phone.goto('/')
    await phone.locator('html[data-ready]').waitFor({ state: 'attached' })
    let look = (button: Locator) =>
      button.evaluate((element) => {
        let { backgroundColor, color, textDecorationLine } = getComputedStyle(element)
        return { backgroundColor, color, textDecorationLine }
      })

    for (let theme of ['light', 'dark']) {
      for (let variant of buttonVariantNames) {
        let find = (page: Page) =>
          page
            .locator(
              `[data-theme="${theme}"] button[data-variant="${variant}"]:enabled:not([aria-invalid], [aria-expanded])`,
            )
            .first()
        let rest = await look(find(desktop))
        await find(desktop).hover()
        assert.notDeepEqual(await look(find(desktop)), rest, `${theme} ${variant} under the mouse`)

        // Only Chromium's emulated touch screen reports that nothing hovers.
        if (desktop.context().browser()!.browserType().name() !== 'chromium') continue
        await find(phone).tap()
        // Chromium hovers a tapped button again once its layout moves, which takes a moment. The mouse makes that certain.
        await find(phone).hover()
        await phone.locator('button:hover').waitFor()
        assert.deepEqual(await look(find(phone)), rest, `${theme} ${variant} after a tap`)
      }
    }
  })

  it('follow data-theme for the colors that differ by scheme', async (t) => {
    let { page } = await open(t)
    let outline = (theme: string) =>
      computed(page, `[data-theme="${theme}"] [data-variant="outline"]`, 'border-top-color')

    // Engines round oklch() differently, so compare with each panel's own token.
    let token = (theme: string, name: string) =>
      page
        .locator(`[data-theme="${theme}"]`)
        .first()
        .evaluate((panel, token) => {
          let probe = panel.appendChild(document.createElement('span'))
          probe.style.color = `var(--${token})`
          let color = getComputedStyle(probe).color
          probe.remove()
          return color
        }, name)

    assert.equal(await outline('light'), await token('light', 'border'))
    assert.equal(await outline('dark'), await token('dark', 'input'))
    assert.notEqual(await outline('light'), await outline('dark'))
  })

  it('show a focus ring, also in forced colors, and gray out an aria-disabled button there', async (t) => {
    let { page } = await open(t)
    let send = example(page, 'Form').getByRole('button', { name: 'Send reminder' })

    await send.focus()
    await page.keyboard.press('Tab')
    await page.keyboard.press('Shift+Tab')
    assert.deepEqual(await send.evaluate((e) => [getComputedStyle(e).outlineStyle, getComputedStyle(e).outlineWidth]), [
      'solid',
      '2px',
    ])

    await page.emulateMedia({ forcedColors: 'active' })
    assert.deepEqual(await send.evaluate((e) => [getComputedStyle(e).outlineStyle, getComputedStyle(e).outlineWidth]), [
      'solid',
      '2px',
    ])
    assert.equal(await send.evaluate((e) => getComputedStyle(e).borderTopStyle), 'solid')

    let fewer = example(page, 'Stepper').getByRole('button', { name: 'Fewer invoices' })
    let grayText = await page.evaluate(() => {
      let probe = document.createElement('span')
      probe.style.color = 'GrayText'
      document.body.append(probe)
      let color = getComputedStyle(probe).color
      probe.remove()
      return color
    })
    assert.equal(await fewer.getAttribute('aria-disabled'), 'true')
    // Only where the engine emulates forced colors; WebKit doesn't.
    if (await page.evaluate(() => matchMedia('(forced-colors: active)').matches)) {
      assert.equal(await fewer.evaluate((e) => getComputedStyle(e).color), grayText)
    }
  })

  it('turn transitions and the loading spinner off for reduced motion', async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference', clock: true })
    let loading = example(page, 'Loading')
    await loading.getByRole('button', { name: 'Save template' }).click()
    let spinner = loading.locator('[data-icon="inline-start"]').first()
    let button = loading.getByRole('button')

    assert.equal(await button.evaluate((e) => getComputedStyle(e).transitionDuration), '0.15s')
    assert.equal(await spinner.evaluate((e) => getComputedStyle(e).animationName), 'remixcn-button-spin')

    await page.emulateMedia({ reducedMotion: 'reduce' })
    assert.equal(await button.evaluate((e) => getComputedStyle(e).transitionDuration), '0s')
    assert.equal(await spinner.evaluate((e) => getComputedStyle(e).animationName), 'none')
  })

  it('reflow to a 320px wide viewport without scrolling sideways, also with text at 200%', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 640 })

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

describe('Button test cleanup', () => {
  it(
    "closes the contexts a test opens before its server, so a request they hold can't keep the file from reporting",
    cleanupTimeout,
    (t) => assertCleanupsEnd(t, 'test/fixtures/button-cleanup', 'held-request.test.e2e.ts'),
  )
})
