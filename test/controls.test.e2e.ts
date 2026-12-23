import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { contrastRatio } from '../scripts/color.ts'
import { findAccessibilityViolations, withMoreContrast } from './accessibility.ts'
import { createControls } from './fixtures/controls/server.tsx'
import { createHold } from './held-entry.ts'
import type { Hold } from './held-entry.ts'
import { assertNamedByLegend } from './legend.ts'
import { toRgba } from './paint.ts'
import { suppressValidationMessages } from './validation.ts'

interface OpenOptions {
  // Without JavaScript the page stays as the server rendered it.
  javaScript?: boolean
  reducedMotion?: 'reduce' | 'no-preference'
  // Holds the entry module, so the page stays as the server rendered it until the test releases it.
  hold?: Hold
}

// Pages open with reduced motion, so transitions take 0s and every read sees
// the final style. The motion test opts back in.
async function open(t: TestContext, { javaScript = true, reducedMotion = 'reduce', hold }: OpenOptions = {}) {
  let controls = await createControls()
  t.after(() => void controls.close())

  let page = await t.serve(await createTestServer(controls.fetch))
  let errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  if (!javaScript)
    await page.route('**/*', (route) =>
      route.request().resourceType() === 'script' ? route.abort() : route.continue(),
    )

  if (hold) await hold.attach(page, '**/entry.ts*')

  await page.emulateMedia({ colorScheme: 'light', reducedMotion })
  // A held entry module also holds the load event, so such a page is read once it commits.
  await page.goto('/', { waitUntil: hold ? 'commit' : 'load' })
  if (javaScript && !hold) await page.locator('html[data-hydrated]').waitFor({ state: 'attached' })
  return Object.assign(page, { errors })
}

type Page = Awaited<ReturnType<typeof open>>

function example(page: Page, title: string) {
  return page.locator(`[data-example="${title}"]`).first()
}

function section(page: Page, id: string) {
  return page.locator(`section[aria-labelledby="${id}"]`)
}

function computed(locator: ReturnType<Page['locator']>, property: string) {
  return locator.first().evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property)
}

// Where a control sits in the window, once it's scrolled away from the edges.
async function placeOf(locator: ReturnType<Page['locator']>) {
  await locator.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  let box = await locator.boundingBox()
  assert.ok(box)
  return box
}

// A control's own ::after, where a checkbox draws its check or minus, a radio its dot and a switch its thumb.
function drawn(locator: ReturnType<Page['locator']>, property: string) {
  return locator
    .first()
    .evaluate((element, name) => getComputedStyle(element, '::after').getPropertyValue(name), property)
}

// A system color as this engine computes it, read from a probe the page paints with it.
function systemColor(page: Page, color: string) {
  return page.evaluate((name) => {
    let probe = document.createElement('span')
    probe.style.color = name
    document.body.append(probe)
    let value = getComputedStyle(probe).color
    probe.remove()
    return value
  }, color)
}

// What a checked radio paints, from its screenshot decoded on a canvas: the
// middle of its dot, and its fill on the same row between the ring and the dot.
async function paintedRadio(page: Page, radio: ReturnType<Page['locator']>) {
  let png = (await radio.screenshot({ animations: 'disabled' })).toString('base64')
  return page.evaluate(async (data) => {
    let image = new Image()
    image.src = `data:image/png;base64,${data}`
    await image.decode()
    let canvas = document.createElement('canvas')
    canvas.width = image.width
    canvas.height = image.height
    let context = canvas.getContext('2d', { willReadFrequently: true })!
    context.drawImage(image, 0, 0)
    let row = Math.floor(image.height / 2)
    let pixel = (x: number) => [...context.getImageData(x, row, 1, 1).data]
    return { dot: pixel(Math.floor(image.width / 2)), fill: pixel(Math.floor(image.width / 8)) }
  }, png)
}

// Forced colors keep the checked radio's dot clear of its fill: the fill is
// the canvas, and the dot and the ring the text color, in every engine.
async function assertForcedCheckedRadio(page: Page, radio: ReturnType<Page['locator']>, label: string) {
  assert.equal(await computed(radio, 'background-color'), await systemColor(page, 'Canvas'), label)
  let text = await systemColor(page, 'CanvasText')
  assert.equal(await computed(radio, 'border-top-color'), text, label)
  assert.equal(await drawn(radio, 'border-top-color'), text, label)
  let { dot, fill } = await paintedRadio(page, radio)
  let ratio = contrastRatio(toRgba(dot), toRgba(fill))
  assert.ok(ratio >= 4.5, `${label}: the dot paints ${dot} on ${fill}, ${ratio.toFixed(2)}:1`)
}

// The states assistive technology reads, from the accessibility tree.
async function states(page: Page) {
  let checkbox = section(page, 'checkbox')
  let switches = section(page, 'switch')
  let density = page.getByRole('radiogroup', { name: 'Density' })
  let toggles = section(page, 'toggle')
  let groups = section(page, 'toggle-group')

  return {
    terms: await checkbox.getByRole('checkbox', { name: 'Accept terms and conditions' }).first().isChecked(),
    described: await example(page, 'With description').getByRole('checkbox').isChecked(),
    invalid: await example(page, 'Invalid').getByRole('checkbox').getAttribute('aria-invalid'),
    disabled: await example(page, 'Disabled').getByRole('checkbox').isDisabled(),
    rows: await checkbox
      .getByRole('checkbox', { name: /^Select / })
      .evaluateAll((inputs) => inputs.map((input) => (input as HTMLInputElement).checked)),
    comfortable: await density.getByRole('radio', { name: 'Comfortable' }).isChecked(),
    bluetooth: await switches.getByRole('switch', { name: 'Bluetooth' }).isChecked(),
    airplane: await switches.getByRole('switch', { name: 'Airplane mode' }).isChecked(),
    bold: await toggles.getByRole('button', { name: 'Bold', exact: true }).first().getAttribute('aria-pressed'),
    italic: await toggles.getByRole('button', { name: 'Italic', exact: true }).first().getAttribute('aria-pressed'),
    calls: await groups
      .getByRole('group', { name: 'Calls' })
      .getByRole('button')
      .evaluateAll((buttons) => buttons.map((button) => button.getAttribute('aria-pressed'))),
  }
}

const serverStates = {
  terms: false,
  described: true,
  invalid: 'true',
  disabled: true,
  rows: [false, true, false, true, false],
  comfortable: true,
  bluetooth: true,
  airplane: false,
  bold: 'true',
  italic: 'false',
  calls: ['true', 'false'],
}

describe('controls', () => {
  it('names every control and gives it the right state before the browser runs any script', async (t) => {
    let page = await open(t, { javaScript: false })

    assert.deepEqual(await states(page), serverStates)
    assert.equal(await page.locator('html[data-hydrated]').count(), 0)

    // Every toggle group item stays in the tab order until the script runs.
    let tabIndexes = await page
      .locator('[data-slot="toggle-group-item"]')
      .evaluateAll((items) => items.map((item) => (item as HTMLElement).tabIndex))
    assert.ok(tabIndexes.every((index) => index === 0))

    // The mixins write each caller-written button's type and state on the server.
    let hosts = await page
      .locator('[data-slot="toggle"], [data-slot="toggle-group-item"]')
      .evaluateAll((buttons) =>
        buttons.map((button) => [
          button.getAttribute('type'),
          button.getAttribute('aria-pressed'),
          button.getAttribute('data-state'),
        ]),
      )
    assert.ok(hosts.length > 0)
    for (let [type, pressed, state] of hosts) {
      assert.equal(type, 'button')
      assert.ok(pressed === 'true' || pressed === 'false')
      assert.equal(state, pressed === 'true' ? 'on' : 'off')
    }
    let groups = await page
      .locator('[data-slot="toggle-group"]')
      .evaluateAll((roots) => roots.map((root) => root.getAttribute('role')))
    assert.ok(groups.length > 0 && groups.every((role) => role === 'group'))
  })

  it('keeps those states once hydrated, without hydration errors, and adds the mixed state', async (t) => {
    let page = await open(t)

    assert.deepEqual(await states(page), serverStates)
    assert.deepEqual(page.errors, [])
    assert.match(await page.getByRole('table').ariaSnapshot(), /checkbox "Select all" \[checked=mixed\]/)
  })

  it("passes axe's WCAG 2.2 A and AA rules before and after the browser runs the page", async (t) => {
    let server = await open(t, { javaScript: false })
    assert.deepEqual(await findAccessibilityViolations(server), [])

    let hydrated = await open(t)
    assert.deepEqual(await findAccessibilityViolations(hydrated), [])
  })

  it('checks boxes and switches from their labels and with Space', async (t) => {
    let page = await open(t)
    let terms = example(page, 'Basic').getByRole('checkbox', { name: 'Accept terms and conditions' })
    let airplane = page.getByRole('switch', { name: 'Airplane mode' })

    await example(page, 'Basic').getByText('Accept terms and conditions').click()
    assert.equal(await terms.isChecked(), true)
    await terms.press('Space')
    assert.equal(await terms.isChecked(), false)

    await page.getByText('Airplane mode').click()
    assert.equal(await airplane.isChecked(), true)
    await airplane.press('Space')
    assert.equal(await airplane.isChecked(), false)

    // A disabled box ignores its label. Playwright waits for a label's control
    // to be enabled, so the click is forced.
    await example(page, 'Disabled').getByText('Enable notifications').click({ force: true })
    assert.equal(await example(page, 'Disabled').getByRole('checkbox').isChecked(), false)
  })

  // shadcn's areas reach 11px past each side and 7px past the top and bottom.
  it('takes a press beside each box, radio and switch, also without JavaScript, and none further away', async (t) => {
    for (let javaScript of [true, false]) {
      let page = await open(t, { javaScript })
      let radios = page.getByRole('radiogroup', { name: 'Spacing' })
      let controls = [
        page.getByRole('table').getByRole('checkbox', { name: 'Select Priya Patel' }),
        example(page, 'Basic').getByRole('checkbox'),
        page.getByRole('switch', { name: 'Airplane mode' }),
        page.getByRole('switch', { name: 'Small', exact: true }),
        radios.getByRole('radio', { name: 'Compact' }),
      ]
      for (let control of controls) {
        let { x, y, width, height } = await placeOf(control)
        let [middle, center] = [x + width / 2, y + height / 2]
        let isRadio = (await control.getAttribute('type')) === 'radio'
        let near = [
          [middle, y - 6],
          [middle, y + height + 6],
          // A table cell cuts the start of the area, in shadcn's table too.
          [x - 6, center],
          [x + width + 6, center],
        ] as const
        for (let [left, top] of near) {
          if (isRadio) await radios.getByRole('radio', { name: 'Default' }).press('Space')
          let before = await control.isChecked()
          await page.mouse.click(left, top)
          assert.equal(
            await control.isChecked(),
            !before,
            `${await control.getAttribute('id')} at ${left - x}, ${top - y}`,
          )
        }
        let before = await control.isChecked()
        await page.mouse.click(middle, y - 10)
        assert.equal(await control.isChecked(), before, `${await control.getAttribute('id')}, 10px above`)
      }

      let disabled = example(page, 'Disabled').getByRole('checkbox')
      let { x, y } = await placeOf(disabled)
      await page.mouse.click(x - 6, y - 5)
      assert.equal(await disabled.isChecked(), false)
    }
  })

  it('gives each half of the gap between two radios to the nearer one, for a press and a tap, also without JavaScript', async (t) => {
    for (let how of ['press', 'tap', 'press without JavaScript']) {
      let page = await open(t, { javaScript: !how.endsWith('JavaScript') })
      let touch = how === 'tap'
      if (touch) {
        let context = await page
          .context()
          .browser()!
          .newContext({ hasTouch: true, viewport: { width: 390, height: 844 } })
        t.after(() => context.close())
        let url = page.url()
        page = Object.assign(await context.newPage(), { errors: page.errors })
        await page.goto(url)
        await page.locator('html[data-hydrated]').waitFor({ state: 'attached' })
      }
      // Where the browser delivers a press, which Firefox rounds to a pixel nearby.
      let landed = await page.evaluateHandle(() => {
        let last = { y: 0 }
        addEventListener('pointerdown', (event) => (last.y = event.clientY), true)
        return last
      })
      // A row of a plain label, and a field's taller row.
      for (let name of ['Density', 'Subscription Plan']) {
        let radios = page.getByRole('radiogroup', { name, exact: true }).getByRole('radio')
        let upper = await placeOf(radios.nth(0))
        let lower = (await radios.nth(1).boundingBox())!
        let x = upper.x + upper.width / 2
        let top = upper.y + upper.height
        let middle = (top + lower.y) / 2
        for (let y = top + 0.5; y < lower.y; y++) {
          let at = `${name}, ${how} ${y - top}px under the upper radio`
          let owners = await radios.evaluateAll(
            (all, [x, y]) => all.filter((radio) => document.elementsFromPoint(x!, y!).includes(radio)).length,
            [x, y],
          )
          // The pixel the middle runs through may go either way.
          let inMiddle = (y: number) => Math.abs(y - middle) < 0.5
          if (!inMiddle(y)) assert.equal(owners, 1, at)
          assert.ok(owners <= 1, at)

          await radios.nth(2).check()
          await (touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
          let pressed = await landed.evaluate((last) => last.y)
          if (!inMiddle(pressed)) assert.equal(await radios.nth(pressed < middle ? 0 : 1).isChecked(), true, at)
        }
      }
    }
  })

  // The page runs no script, so this is also how it works without JavaScript.
  it('gives each half of the gap between bare controls to the nearer one, in a column and side by side, for a press and a tap', async (t) => {
    let first = await open(t)
    let url = new URL('/compact', first.url()).href
    let context = await first
      .context()
      .browser()!
      .newContext({ hasTouch: true, viewport: { width: 390, height: 844 } })
    t.after(() => context.close())

    for (let touch of [false, true]) {
      let page = touch ? await context.newPage() : first
      await page.goto(url)
      // Where the browser delivers a press, which Firefox rounds to a pixel nearby, and the control it clicks.
      let landed = await page.evaluateHandle(() => {
        let last = { x: 0, y: 0, clicked: -1 }
        addEventListener('pointerdown', (event) => Object.assign(last, { x: event.clientX, y: event.clientY }), true)
        addEventListener('click', (event) => {
          let controls = (event.target as Element).closest('[data-compact]')?.querySelectorAll('input')
          last.clicked = controls ? [...controls].indexOf(event.target as HTMLInputElement) : -1
        })
        return last
      })

      for (let [name, axis, count] of [
        ['radio column', 'y', 4],
        ['row', 'x', 4],
        ['right-to-left row', 'x', 4],
        ['checkbox column', 'y', 2],
      ] as const) {
        let controls = page.locator(`[data-compact="${name}"] input`)
        assert.equal(await controls.count(), count)
        await placeOf(controls.first())
        let places = await controls.evaluateAll((all) =>
          all.map((control) => {
            let { left, right, top, bottom } = control.getBoundingClientRect()
            return { x: [left, right], y: [top, bottom] } as Record<'x' | 'y', [number, number]>
          }),
        )
        let across: 'x' | 'y' = axis === 'x' ? 'y' : 'x'
        let point = (index: number, along: number): [number, number] => {
          let [start, end] = places[index]![across]
          let middle = (start + end) / 2
          return axis === 'x' ? [along, middle] : [middle, along]
        }
        let owners = (at: [number, number]) =>
          controls.evaluateAll(
            (all, [x, y]) =>
              all.flatMap((control, index) => (document.elementsFromPoint(x!, y!).includes(control) ? [index] : [])),
            at,
          )

        // The outer sides keep their whole reach: 11px beside a control, 7px above and below it.
        let order = [...places.keys()].sort((a, b) => places[a]![axis][0] - places[b]![axis][0])
        let reach = axis === 'x' ? 10.5 : 6.5
        let [head, tail] = [order[0]!, order.at(-1)!]
        assert.deepEqual(await owners(point(head, places[head]![axis][0] - reach)), [head], `${name}, before`)
        assert.deepEqual(await owners(point(tail, places[tail]![axis][1] + reach)), [tail], `${name}, after`)
        for (let index of order) {
          let [start, end] = places[index]![across]
          let side = axis === 'x' ? 6.5 : 10.5
          for (let edge of [start - side, end + side]) {
            let along = (places[index]![axis][0] + places[index]![axis][1]) / 2
            let at: [number, number] = axis === 'x' ? [along, edge] : [edge, along]
            assert.deepEqual(await owners(at), [index], `${name}, beside control ${index}`)
          }
        }

        for (let [position, near] of order.slice(0, -1).entries()) {
          let far = order[position + 1]!
          let start = places[near]![axis][1]
          let end = places[far]![axis][0]
          let middle = (start + end) / 2
          // The pixel the middle runs through may go either way.
          let inMiddle = (along: number) => Math.abs(along - middle) < 0.5
          for (let along = start + 0.5; along < end; along++) {
            let at = `${name}, ${touch ? 'tap' : 'press'} ${along - start}px from control ${near} toward ${far}`
            let owned = await owners(point(near, along))
            assert.ok(owned.length <= 1, `${at}: ${owned}`)
            if (!inMiddle(along)) assert.deepEqual(owned, [along < middle ? near : far], at)

            let [x, y] = point(near, along)
            await (touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
            let press = await landed.evaluate((last) => ({ ...last }))
            if (!inMiddle(press[axis])) assert.equal(press.clicked, press[axis] < middle ? near : far, at)
          }
        }
      }
    }
  })

  it('moves the selection of a radio group with the arrow keys and selects with Space', async (t) => {
    let page = await open(t)
    let group = page.getByRole('radiogroup', { name: 'Density' })
    let checked = () =>
      group
        .getByRole('radio')
        .evaluateAll((radios) =>
          radios
            .filter((radio) => (radio as HTMLInputElement).checked)
            .map((radio) => (radio as HTMLInputElement).value),
        )

    let focused = () => page.evaluate(() => (document.activeElement as HTMLInputElement).value)

    await group.getByRole('radio', { name: 'Comfortable' }).focus()
    await page.keyboard.press('ArrowDown')
    assert.deepEqual([await checked(), await focused()], [['compact'], 'compact'])
    await page.keyboard.press('ArrowUp')
    await page.keyboard.press('ArrowUp')
    assert.deepEqual([await checked(), await focused()], [['default'], 'default'])

    // At the ends the arrows follow the engine's own radios: Chromium and
    // Firefox wrap around, WebKit stays put. Either way one radio stays
    // selected and focused.
    let wraps = page.context().browser()?.browserType().name() !== 'webkit'
    await page.keyboard.press('ArrowUp')
    let end = wraps ? 'compact' : 'default'
    assert.deepEqual([await checked(), await focused()], [[end], end])

    // Tab leaves the group at once: it holds one tab stop.
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(() => (document.activeElement as HTMLInputElement).name), 'density-described')

    // Space selects the focused radio.
    let notify = page.getByRole('radio', { name: 'SMS only' })
    await notify.focus()
    await page.keyboard.press('Space')
    assert.equal(await notify.isChecked(), true)
  })

  it("names the fieldset examples' radio groups from their visible legends", async (t) => {
    let page = await open(t)
    let radioGroups = section(page, 'radio-group')
    let plan = radioGroups
      .locator('[data-example="With fieldset"]')
      .getByRole('radiogroup', { name: 'Subscription Plan' })
    let notify = radioGroups
      .locator('[data-example="Invalid"]')
      .getByRole('radiogroup', { name: 'Notification Preferences' })

    assert.equal(await plan.count(), 1)
    assert.equal(await notify.count(), 1)
    await assertNamedByLegend(plan, 'Yearly and lifetime plans offer significant savings.')
    await assertNamedByLegend(
      notify,
      "Choose how you want to receive notifications. Email can't reach you yet. Confirm your address or choose SMS.",
    )
    assert.equal(await notify.getAttribute('aria-required'), 'true')
    assert.deepEqual(
      await notify
        .getByRole('radio')
        .evaluateAll((radios) =>
          radios.map((radio) => [radio.getAttribute('aria-invalid'), (radio as HTMLInputElement).checked]),
        ),
      [
        ['true', true],
        ['true', false],
        ['true', false],
      ],
    )

    await plan.getByRole('radio', { name: 'Monthly ($9.99/month)' }).focus()
    await page.keyboard.press('ArrowDown')
    assert.equal(await plan.getByRole('radio', { name: 'Yearly ($99.99/year)' }).isChecked(), true)
  })

  it("moves a toggle group's tab stop off an item a style sheet hides, so Tab still enters the group", async (t) => {
    let page = await open(t)
    // An app's own rule hides the pressed Bold item from outside the group.
    await page.addStyleTag({ content: '.no-bold [aria-label="Text formatting"] [value="bold"] { visibility: hidden }' })
    await page.evaluate(() => document.body.classList.add('no-bold'))

    await section(page, 'toggle-group').getByRole('heading', { name: 'Multiple' }).click()
    await page.keyboard.press('Tab')

    assert.equal(await page.evaluate(() => (document.activeElement as HTMLButtonElement).value), 'italic')
  })

  it('presses toggles with Space and Enter, and moves through a toggle group with the arrow keys', async (t) => {
    let page = await open(t)
    let italic = section(page, 'toggle').getByRole('button', { name: 'Italic', exact: true }).first()

    await italic.press('Space')
    assert.equal(await italic.getAttribute('aria-pressed'), 'true')
    await italic.press('Enter')
    assert.equal(await italic.getAttribute('aria-pressed'), 'false')

    let group = section(page, 'toggle-group').getByRole('group', { name: 'Text formatting' })
    let focused = () => page.evaluate(() => (document.activeElement as HTMLButtonElement).value)
    await section(page, 'toggle-group').getByRole('heading', { name: 'Multiple' }).click()
    await page.keyboard.press('Tab')
    assert.equal(await focused(), 'bold')
    await page.keyboard.press('ArrowRight')
    assert.equal(await focused(), 'italic')
    await page.keyboard.press('Space')
    await page.keyboard.press('End')
    assert.equal(await focused(), 'underline')
    await page.keyboard.press('ArrowRight')
    assert.equal(await focused(), 'bold')

    let pressed = await group
      .getByRole('button')
      .evaluateAll((buttons) => buttons.map((button) => button.getAttribute('aria-pressed')))
    assert.deepEqual(pressed, ['true', 'true', 'false'])

    // Tab leaves the group in one step, and Shift+Tab comes back to the last item used.
    await page.keyboard.press('Tab')
    assert.equal(
      await page.evaluate(() =>
        document.activeElement?.closest('[data-slot="toggle-group"]')?.getAttribute('aria-label'),
      ),
      'Calls',
    )
    await page.keyboard.press('Shift+Tab')
    assert.equal(await focused(), 'bold')
  })

  it('selects all rows from a mixed box, clears them, and turns mixed again', async (t) => {
    let page = await open(t)
    let table = page.getByRole('table')
    let selectAll = table.getByRole('checkbox', { name: 'Select all' })
    let rows = () =>
      table
        .getByRole('checkbox', { name: /^Select (?!all)/ })
        .evaluateAll((inputs) => inputs.filter((input) => (input as HTMLInputElement).checked).length)

    await selectAll.click()
    assert.match(await table.ariaSnapshot(), /checkbox "Select all" \[checked\]/)
    assert.equal(await rows(), 4)

    await selectAll.click()
    assert.equal(await selectAll.isChecked(), false)
    assert.equal(await rows(), 0)

    await table.getByRole('checkbox', { name: 'Select Priya Patel' }).click()
    assert.match(await table.ariaSnapshot(), /checkbox "Select all" \[checked=mixed\]/)
    assert.notEqual(await drawn(selectAll, 'content'), 'none')
    assert.match(
      `${await drawn(selectAll, 'mask-image')} ${await drawn(selectAll, '-webkit-mask-image')}`,
      /M5(%20| )12h14/,
    )
  })

  it('follows each controlled example', async (t) => {
    let page = await open(t)

    await page.getByRole('radio', { name: 'Yearly, two months free' }).click()
    assert.equal(await example(page, 'Controlled').first().getByRole('status').innerText(), 'Billing: yearly')

    await page.getByRole('switch', { name: 'Pay invoices automatically' }).click()
    assert.equal(await section(page, 'switch').getByRole('status').innerText(), 'Automatic payment is off.')

    let filter = page.getByRole('group', { name: 'Invoice status' })
    await filter.getByRole('button', { name: 'Open' }).click()
    assert.equal(await example(page, 'Filter').getByRole('status').innerText(), 'Showing 2 of 4 invoices')
    await filter.getByRole('button', { name: 'Open' }).click()
    assert.equal(await filter.getByRole('button', { name: 'All' }).getAttribute('aria-pressed'), 'true')

    await page.getByRole('button', { name: 'Underline' }).nth(1).click()
    assert.equal(await example(page, 'Formatting').getByRole('status').innerText(), 'Formatting: bold, underline')
  })

  it('submits the native values, but no toggle, and blocks submission until required fields are set', async (t) => {
    let page = await open(t)
    let form = section(page, 'native-form')

    await form.getByText('SMS').click()
    await form.getByText('Pro').click()
    await form.getByRole('switch', { name: 'Pay automatically' }).click()
    await form.getByRole('button', { name: 'Italic' }).click()
    assert.equal(new URL(page.url()).pathname, '/')

    // WebKit's own message would starve the next click of frames (see validation.ts).
    let invalidControls = await suppressValidationMessages(page)
    await form.getByRole('button', { name: 'Save' }).click()
    assert.equal(new URL(page.url()).pathname, '/')
    assert.deepEqual(await invalidControls(), ['terms'])
    assert.equal(
      await form
        .getByRole('checkbox', { name: 'I accept the terms' })
        .evaluate((input) => (input as HTMLInputElement).validity.valueMissing),
      true,
    )

    await form.getByText('I accept the terms').click()
    await form.getByRole('button', { name: 'Save' }).click()
    await page.getByRole('heading', { name: 'Submitted values' }).waitFor()

    let submitted = await page.getByRole('list', { name: 'Submitted values' }).getByRole('listitem').allInnerTexts()
    assert.deepEqual(submitted, ['reminders=email', 'reminders=sms', 'plan=pro', 'autopay=yes', 'terms=accepted'])
  })

  it('resets native controls to their defaults', async (t) => {
    let page = await open(t)
    let form = section(page, 'native-form')
    let values = () =>
      form
        .locator('form')
        .evaluate((element) => [...new FormData(element as HTMLFormElement)].map((pair) => pair.join('=')))

    await form.getByText('Email').click()
    await form.getByText('Pro').click()
    await form.getByRole('switch', { name: 'Pay automatically' }).click()
    assert.deepEqual(await values(), ['plan=pro', 'autopay=yes'])

    await form.getByRole('button', { name: 'Reset' }).click()
    assert.deepEqual(await values(), ['reminders=email', 'plan=free'])
  })

  it("fills checked controls with each theme's primary color", async (t) => {
    let page = await open(t)
    let box = example(page, 'With description').getByRole('checkbox')
    let radio = page.getByRole('radiogroup', { name: 'Density' }).getByRole('radio', { name: 'Comfortable' })
    let track = page.getByRole('switch', { name: 'Bluetooth' })

    // Engines write oklch() colors differently, so compare with the engine's
    // own --primary: the native form's Save button is filled with it.
    let save = page.getByRole('button', { name: 'Save' })
    let primaries: string[] = []

    for (let scheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme: scheme })
      let primary = await computed(save, 'background-color')
      primaries.push(primary)
      assert.equal(await computed(box, 'background-color'), primary, scheme)
      assert.equal(await computed(radio, 'background-color'), primary, scheme)
      assert.equal(await computed(track, 'background-color'), primary, scheme)
    }
    assert.notEqual(primaries[0], primaries[1])
  })

  it('shows the focus ring on every control, also in forced colors', async (t) => {
    let page = await open(t)
    let controls = [
      section(page, 'checkbox').getByRole('checkbox', { name: 'Accept terms and conditions' }).first(),
      page.getByRole('radiogroup', { name: 'Density' }).getByRole('radio', { name: 'Comfortable' }),
      page.getByRole('switch', { name: 'Bluetooth' }),
      section(page, 'toggle').getByRole('button', { name: 'Bold', exact: true }).first(),
    ]

    for (let forcedColors of ['none', 'active'] as const) {
      await page.emulateMedia({ forcedColors })
      for (let control of controls) {
        // Reach each control with the keyboard, so every engine treats the focus as visible.
        await control.focus()
        await page.keyboard.press('Tab')
        await page.keyboard.press('Shift+Tab')
        let ring = await control.evaluate((element) => {
          let style = getComputedStyle(element)
          return [style.outlineStyle, style.outlineWidth, element.matches(':focus-visible')]
        })
        assert.deepEqual(
          ring,
          ['solid', '2px', true],
          `${(await control.getAttribute('aria-label')) ?? 'control'}, forced colors ${forcedColors}`,
        )
      }
    }
  })

  it('hands boxes to the system in forced colors, draws radios in the text color, and keeps switches and pressed toggles visible', async (t) => {
    let page = await open(t)
    await page.emulateMedia({ forcedColors: 'active' })

    // The system draws the box and its check, so the box draws none of its own.
    let box = example(page, 'With description').getByRole('checkbox')
    assert.equal(await computed(box, 'appearance'), 'auto')
    assert.equal(await drawn(box, 'content'), 'none')
    let density = page.getByRole('radiogroup', { name: 'Density' })
    for (let scheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme: scheme, forcedColors: 'active' })
      let text = await systemColor(page, 'CanvasText')
      for (let name of ['Comfortable', 'Default']) {
        let radio = density.getByRole('radio', { name })
        assert.equal(await computed(radio, 'appearance'), 'none', `${name}, ${scheme}`)
        assert.equal(await computed(radio, 'border-top-style'), 'solid', `${name}, ${scheme}`)
        assert.equal(await computed(radio, 'border-top-color'), text, `${name}, ${scheme}`)
      }
      await assertForcedCheckedRadio(page, density.getByRole('radio', { name: 'Comfortable' }), scheme)
    }
    await page.emulateMedia({ colorScheme: 'light', forcedColors: 'active' })

    // Forced colors paint backgrounds with the canvas, so the thumb is a disc of borders in the text color.
    let track = page.getByRole('switch', { name: 'Bluetooth' })
    assert.equal(await computed(track, 'border-top-style'), 'solid')
    assert.notEqual(await computed(track, 'border-top-color'), 'rgba(0, 0, 0, 0)')
    assert.equal(await drawn(track, 'border-top-style'), 'solid')
    assert.equal(await drawn(track, 'border-top-width'), '8px')
    let off = page.getByRole('switch', { name: 'Airplane mode' })
    assert.notEqual(await computed(track, 'border-top-color'), await computed(off, 'border-top-color'))

    // Forced colors draw a backplate behind text, so a pressed toggle keeps its
    // text colors and shows its state with a thick highlight border instead.
    let pressed = section(page, 'toggle').getByRole('button', { name: 'Bold', exact: true }).first()
    let released = section(page, 'toggle').getByRole('button', { name: 'Italic', exact: true }).first()
    assert.equal(await computed(pressed, 'border-bottom-width'), '3px')
    assert.equal(await computed(released, 'border-bottom-width'), '1px')
    assert.equal(await computed(pressed, 'color'), await computed(released, 'color'))
  })

  it("draws toggles and group items at shadcn's Nova sizes", async (t) => {
    let page = await open(t)
    let height = (button: ReturnType<Page['locator']>) =>
      button.evaluate((element) => element.getBoundingClientRect().height)

    let sizes = section(page, 'toggle').locator('[data-example="Sizes"]')
    for (let [name, expected] of [
      ['Toggle small', 28],
      ['Toggle default', 32],
      ['Toggle large', 36],
    ] as const) {
      assert.equal(await height(sizes.getByRole('button', { name })), expected, name)
    }
    let groups = section(page, 'toggle-group').locator('[data-example="Sizes"]')
    for (let [name, expected] of [
      ['Position, sm size', 28],
      ['Position, default size', 32],
    ] as const) {
      assert.equal(await height(groups.getByRole('group', { name }).getByRole('button').first()), expected, name)
    }

    // An icon toggle is 16px of icon and 10px on each side, with the border inside, in either variant.
    for (let [id, title] of [
      ['toggle', 'Basic'],
      ['toggle', 'Formatting'],
      ['toggle-group', 'Multiple'],
      ['toggle-group', 'Outline icons'],
    ] as const) {
      let button = section(page, id).locator(`[data-example="${title}"]`).getByRole('button').first()
      let { width } = (await button.boundingBox())!
      let outline = (await button.getAttribute('data-variant')) === 'outline'
      assert.equal(Math.round(width), outline ? 38 : 36, `${id}, ${title}`)
    }
  })

  it('marks a pressed toggle by its fill alone, and by a bar too for readers who ask for more contrast', async (t) => {
    let page = await open(t)
    let toggles = section(page, 'toggle').locator('[data-example="Basic"]')
    let items = section(page, 'toggle-group').locator('[data-example="Joined"]')
    for (let [pressed, released] of [
      [toggles.getByRole('button', { name: 'Bold' }), toggles.getByRole('button', { name: 'Italic' })],
      [
        items.getByRole('button', { name: 'Align to the start' }),
        items.getByRole('button', { name: 'Align to the center' }),
      ],
    ] as const) {
      assert.notEqual(await computed(pressed, 'background-color'), await computed(released, 'background-color'))
      assert.equal(await computed(pressed, 'box-shadow'), 'none')
      assert.equal(await computed(released, 'box-shadow'), 'none')
      await withMoreContrast(page, async () => {
        assert.match(await computed(pressed, 'box-shadow'), /0px -2px 0px 0px inset/)
        assert.equal(await computed(released, 'box-shadow'), 'none')
      })
    }
  })

  it('shows which radio is checked in forced colors, without JavaScript', async (t) => {
    let page = await open(t, { javaScript: false })
    await page.emulateMedia({ forcedColors: 'active' })
    let density = page.getByRole('radiogroup', { name: 'Density' })
    let checked = density.getByRole('radio', { name: 'Comfortable' })
    let unchecked = density.getByRole('radio', { name: 'Default' })

    // The ring and the dot, a disc drawn with a border, take the system's text
    // color, which forced colors keep, in either color scheme.
    for (let scheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme: scheme, forcedColors: 'active' })
      let text = await systemColor(page, 'CanvasText')
      assert.equal(await drawn(unchecked, 'content'), 'none', scheme)
      assert.equal(await drawn(checked, 'border-top-width'), '4px', scheme)
      assert.equal(await drawn(checked, 'border-top-color'), text, scheme)
      assert.equal(await computed(checked, 'border-top-color'), text, scheme)
      assert.equal(await computed(unchecked, 'border-top-color'), text, scheme)
      await assertForcedCheckedRadio(page, checked, scheme)
    }
  })

  it('animates the switch thumb only without reduced motion', async (t) => {
    let page = await open(t, { reducedMotion: 'no-preference' })
    let track = example(page, 'With label').getByRole('switch')

    assert.equal(await drawn(track, 'transition-duration'), '0.15s')
    await page.emulateMedia({ reducedMotion: 'reduce' })
    assert.equal(await drawn(track, 'transition-duration'), '0s')
  })

  it('follows the text direction: thumbs, joined corners and arrow keys mirror', async (t) => {
    let page = await open(t)
    let rtl = page.locator('[data-rtl]')

    // A checked switch in right-to-left text has its thumb at the left end.
    let left = parseFloat(await drawn(rtl.getByRole('switch').first(), 'left'))
    assert.ok(left < 3, `thumb ${left}px from the track's left edge`)

    let first = rtl.locator('[data-slot="toggle-group-item"]').first()
    assert.equal(await computed(first, 'border-top-right-radius'), '10px')
    assert.equal(await computed(first, 'border-top-left-radius'), '0px')

    await first.focus()
    await page.keyboard.press('ArrowLeft')
    assert.equal(await page.evaluate(() => (document.activeElement as HTMLButtonElement).value), 'center')
  })

  it('reflows to a 320px wide viewport without scrolling sideways, also with text at 200%', async (t) => {
    let page = await open(t)
    await page.setViewportSize({ width: 320, height: 640 })

    for (let fontSize of ['', '32px']) {
      for (let colorScheme of ['light', 'dark'] as const) {
        await page.emulateMedia({ colorScheme })
        await page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)

        let width = await page.evaluate(() => document.documentElement.scrollWidth)
        assert.equal(width, 320, `${colorScheme}, root font size ${fontSize || 'default'}`)
      }
    }
  })
  it('keeps read-only boxes and switches as they are through the pointer, their labels and Space, and lets Tab reach them', async (t) => {
    let page = await open(t)
    let invoice = example(page, 'In a client entry')
    let paid = invoice.getByRole('checkbox', { name: 'Paid' })
    let reminders = invoice.getByRole('switch', { name: 'Send reminders' })
    let archived = invoice.getByRole('checkbox', { name: 'Archived, outside the form' })
    let focusedId = () => page.evaluate(() => document.activeElement?.id)

    for (let [control, label] of [
      [paid, 'Paid'],
      [reminders, 'Send reminders'],
      [archived, 'Archived, outside the form'],
    ] as const) {
      let before = await control.isChecked()
      await control.click()
      await invoice.getByText(label, { exact: true }).click()
      await control.press('Space')
      assert.equal(await control.isChecked(), before, label)
      assert.equal(await control.getAttribute('aria-readonly'), 'true', label)
    }
    assert.equal(await invoice.locator('[data-changes]').innerText(), 'Change events: 0')

    await paid.focus()
    await page.keyboard.press('Tab')
    assert.equal(await focusedId(), 'locked-reminders')
    assert.equal(await reminders.evaluate((input) => input.matches(':focus-visible')), true)
  })

  it('moves focus through a read-only radio group with the arrow keys, but keeps its selection', async (t) => {
    let page = await open(t)
    let invoice = example(page, 'In a client entry')
    let group = invoice.getByRole('radiogroup', { name: 'Billing period' })
    let checked = () =>
      group
        .getByRole('radio')
        .evaluateAll((radios) =>
          radios
            .filter((radio) => (radio as HTMLInputElement).checked)
            .map((radio) => (radio as HTMLInputElement).value),
        )
    let focused = () => page.evaluate(() => (document.activeElement as HTMLInputElement).value)

    assert.equal(await group.getAttribute('aria-readonly'), 'true')
    await group.getByRole('radio', { name: 'Quarterly' }).focus()
    await page.keyboard.press('ArrowDown')
    assert.deepEqual([await checked(), await focused()], [['quarterly'], 'yearly'])
    await page.keyboard.press('ArrowDown')
    assert.deepEqual([await checked(), await focused()], [['quarterly'], 'monthly'])
    await page.keyboard.press('ArrowLeft')
    assert.deepEqual([await checked(), await focused()], [['quarterly'], 'yearly'])
    await page.keyboard.press('Space')
    assert.deepEqual(await checked(), ['quarterly'], 'Space on Yearly')
    await invoice.getByText('Monthly', { exact: true }).click()
    assert.deepEqual(await checked(), ['quarterly'], "Monthly's label")
    await group.getByRole('radio', { name: 'Monthly' }).click()
    assert.deepEqual(await checked(), ['quarterly'], 'a press on Monthly')
    assert.equal(await invoice.locator('[data-changes]').innerText(), 'Change events: 0')
  })

  it("keeps a read-only radio group's selection when the page stops its radios' clicks and keys from bubbling", async (t) => {
    let page = await open(t)
    let invoice = example(page, 'In a client entry')
    let group = invoice.getByRole('radiogroup', { name: 'Billing period' })
    let checked = () =>
      group
        .getByRole('radio')
        .evaluateAll((radios) =>
          radios
            .filter((radio) => (radio as HTMLInputElement).checked)
            .map((radio) => (radio as HTMLInputElement).value),
        )
    let focused = () => page.evaluate(() => (document.activeElement as HTMLInputElement).value)

    await group.getByRole('radio').evaluateAll((radios) => {
      for (let radio of radios) {
        for (let type of ['click', 'keydown']) radio.addEventListener(type, (event) => event.stopPropagation())
      }
    })
    await group.getByRole('radio', { name: 'Monthly' }).click()
    assert.deepEqual(await checked(), ['quarterly'], 'a press on Monthly')
    await invoice.getByText('Yearly', { exact: true }).click()
    assert.deepEqual(await checked(), ['quarterly'], "Yearly's label")
    // Space on a radio other than the selected one, which it would select.
    await group.getByRole('radio', { name: 'Yearly' }).focus()
    await page.keyboard.press('Space')
    assert.deepEqual([await checked(), await focused()], [['quarterly'], 'yearly'], 'Space on Yearly')
    await page.keyboard.press('ArrowDown')
    assert.deepEqual([await checked(), await focused()], [['quarterly'], 'monthly'])
    await page.keyboard.press('ArrowUp')
    assert.deepEqual([await checked(), await focused()], [['quarterly'], 'yearly'])
    assert.equal(await invoice.locator('[data-changes]').innerText(), 'Change events: 0')
  })

  it('submits read-only values through the hidden inputs beside them, also from outside the form, changes them once allowed, and resets', async (t) => {
    let page = await open(t)
    let invoice = example(page, 'In a client entry')
    let values = () =>
      invoice
        .locator('form')
        .evaluate((element) => [...new FormData(element as HTMLFormElement)].map((pair) => pair.join('=')))
    let autopay = invoice.getByRole('switch', { name: 'Pay automatically' })

    assert.deepEqual(await values(), ['paid=yes', 'period=quarterly', 'archived=yes'])

    // The page still changes a controlled read-only switch.
    await autopay.click()
    assert.equal(await autopay.isChecked(), true)
    await invoice.getByRole('button', { name: 'Switch autopay from the app' }).click()
    assert.equal(await autopay.isChecked(), false)

    let allow = invoice.getByRole('button', { name: 'Allow changes' })
    await allow.click()
    await invoice.getByRole('switch', { name: 'Send reminders' }).press('Space')
    await invoice.getByText('Yearly', { exact: true }).click()
    await invoice.getByText('Paid', { exact: true }).click()
    assert.equal(await invoice.getByRole('radiogroup').getAttribute('aria-readonly'), null)
    assert.equal(await invoice.getByRole('checkbox', { name: 'Paid' }).getAttribute('aria-readonly'), null)
    assert.equal(await invoice.locator('[data-changes]').innerText(), 'Change events: 3')
    assert.deepEqual(await values(), ['reminders=yes', 'period=yearly', 'archived=yes'])

    await allow.click()
    await invoice.getByText('Monthly', { exact: true }).click()
    await invoice.getByRole('switch', { name: 'Send reminders' }).click()
    assert.deepEqual(await values(), ['reminders=yes', 'period=yearly', 'archived=yes'])

    // A reset while locked puts the boxes back, and the hidden inputs submit what they show.
    await invoice.getByRole('button', { name: 'Reset' }).click()
    let shown = () =>
      Promise.all(
        [
          invoice.getByRole('checkbox', { name: 'Paid' }),
          invoice.getByRole('switch', { name: 'Send reminders' }),
          invoice.getByRole('checkbox', { name: 'Archived, outside the form' }),
        ].map((control) => control.isChecked()),
      )
    assert.deepEqual(await shown(), [true, false, true])
    assert.deepEqual(await values(), ['paid=yes', 'period=quarterly', 'archived=yes'])

    await invoice.getByRole('button', { name: 'Send' }).click()
    await page.getByRole('heading', { name: 'Submitted values' }).waitFor()
    let submitted = await page.getByRole('list', { name: 'Submitted values' }).getByRole('listitem').allInnerTexts()
    assert.deepEqual(submitted, ['paid=yes', 'period=quarterly', 'archived=yes'])
  })

  it('serves read-only boxes and switches disabled until the entry runs, with their values in hidden inputs, keeps the radios read-only, then enables the boxes and switches read-only', async (t) => {
    let hold = createHold(t)
    let page = await open(t, { hold })
    let invoice = example(page, 'In a client entry')
    let paid = invoice.getByRole('checkbox', { name: 'Paid' })
    let reminders = invoice.getByRole('switch', { name: 'Send reminders' })
    let values = () =>
      invoice
        .locator('form')
        .evaluate((element) => [...new FormData(element as HTMLFormElement)].map((pair) => pair.join('=')))
    let focused = () => page.evaluate(() => `${document.activeElement?.localName}#${document.activeElement?.id}`)

    let quarterly = invoice.getByRole('radio', { name: 'Quarterly' })
    let monthly = invoice.getByRole('radio', { name: 'Monthly' })
    await invoice.locator('input#locked-paid').waitFor()
    // The box and the switch stay disabled until the script runs, so their labels change nothing.
    await invoice.getByText('Paid', { exact: true }).click({ force: true })
    await invoice.getByText('Send reminders', { exact: true }).click({ force: true })
    // The radios that aren't checked stay disabled until the script runs, so
    // neither a label nor the arrow keys can select one. The click skips
    // Playwright's wait for an enabled control, as a person's would.
    await invoice.getByText('Monthly', { exact: true }).click({ force: true })
    await quarterly.focus()
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowUp')
    for (let [control, checked] of [
      [paid, true],
      [reminders, false],
    ] as const) {
      assert.equal(await control.isChecked(), checked)
      assert.equal(await control.isDisabled(), true)
      assert.equal(await control.getAttribute('aria-readonly'), 'true')
    }
    // The radio group is the caller's own element with native radios, which says it's read-only from the server on.
    assert.equal(await invoice.getByRole('radiogroup').getAttribute('aria-readonly'), 'true')
    assert.equal(await quarterly.isChecked(), true)
    assert.equal(await monthly.isDisabled(), true)
    assert.deepEqual(await values(), ['paid=yes', 'period=quarterly', 'archived=yes'])

    await quarterly.focus()
    hold.release()
    await page.locator('html[data-hydrated]').waitFor({ state: 'attached' })
    await page.waitForFunction(() => document.activeElement?.matches('input#locked-quarterly'))
    assert.equal(await invoice.locator('input:disabled').count(), 0)
    assert.equal(await quarterly.isChecked(), true)
    assert.deepEqual(await values(), ['paid=yes', 'period=quarterly', 'archived=yes'])

    // Once the script runs, the group keeps the selection and the arrow keys move focus only.
    await page.keyboard.press('ArrowDown')
    assert.equal(await focused(), 'input#locked-yearly')
    await invoice.getByText('Monthly', { exact: true }).click()
    assert.equal(await quarterly.isChecked(), true)
    assert.deepEqual(await values(), ['paid=yes', 'period=quarterly', 'archived=yes'])

    // The box and the switch take presses and Tab now, and stay read-only.
    for (let control of [paid, reminders]) {
      assert.equal(await control.isDisabled(), false)
      assert.equal(await control.getAttribute('aria-readonly'), 'true')
    }
    await paid.click()
    assert.equal(await paid.isChecked(), true)
    assert.deepEqual(await values(), ['paid=yes', 'period=quarterly', 'archived=yes'])

    await paid.focus()
    await page.keyboard.press('Tab')
    assert.equal(await focused(), 'input#locked-reminders')
    assert.deepEqual(page.errors, [])
  })

  for (let javaScript of [true, false]) {
    it(`keeps read-only boxes and switches without a client entry disabled and its radios read-only, ${javaScript ? 'with' : 'without'} JavaScript, lets Tab reach a disabled plan's other options, and submits the hidden inputs and radios`, async (t) => {
      let page = await open(t, { javaScript })
      let locked = example(page, 'Without a client entry')
      let paid = locked.getByRole('checkbox', { name: 'Paid' })
      let reminders = locked.getByRole('switch', { name: 'Send reminders' })
      let yearly = locked.getByRole('radio', { name: 'Yearly' })
      let focused = () => page.evaluate(() => document.activeElement?.id || document.activeElement?.textContent)

      await locked.getByText('Paid', { exact: true }).click({ force: true })
      await locked.getByText('Send reminders', { exact: true }).click({ force: true })
      // A read-only radio that isn't checked stays disabled without its script,
      // so neither its label nor the arrow keys select it. The click skips
      // Playwright's wait for an enabled control, as a person's would.
      await locked.getByText('Monthly', { exact: true }).click({ force: true })
      await yearly.focus()
      await page.keyboard.press('ArrowUp')
      await page.keyboard.press('ArrowDown')
      assert.equal(await focused(), 'server-yearly')
      assert.equal(await paid.isChecked(), true)
      assert.equal(await reminders.isChecked(), false)
      assert.equal(await yearly.isChecked(), true)
      assert.equal(await locked.getByRole('radio', { name: 'Monthly' }).isDisabled(), true)
      for (let control of [
        paid,
        reminders,
        page.getByRole('switch', { name: 'Pay automatically, outside the form' }),
      ]) {
        assert.equal(await control.isDisabled(), true)
        assert.equal(await control.getAttribute('aria-readonly'), 'true')
        assert.equal(await computed(control, 'opacity'), '1')
      }

      // The checked plan is disabled, so Basic and Pro are the caller's buttons
      // with the radio role: each keeps its name and Tab stop, and no click,
      // label, Space, Enter or arrow key changes the plan.
      let legacy = locked.getByRole('radio', { name: 'Legacy, retired' })
      for (let name of ['Basic', 'Pro']) {
        let option = locked.getByRole('radio', { name })
        await locked.getByText(name, { exact: true }).click()
        await option.click()
        for (let key of ['Space', 'Enter', 'ArrowDown', 'ArrowUp']) await option.press(key)
        assert.equal(await option.getAttribute('aria-checked'), 'false')
      }
      assert.equal(await legacy.isChecked(), true)
      assert.equal(await legacy.isDisabled(), true)

      // The disabled boxes and switches take no Tab stop. The checked radio
      // holds the period's one, and each plan button takes one of its own.
      let forward = ['server-yearly', 'server-basic', 'server-pro', 'Send']
      await yearly.focus()
      let order = [await focused()]
      for (let step = 1; step < forward.length; step += 1) {
        await page.keyboard.press('Tab')
        order.push(await focused())
      }
      assert.deepEqual(order, forward)
      let backward = [await focused()]
      for (let step = 1; step < forward.length; step += 1) {
        await page.keyboard.press('Shift+Tab')
        backward.push(await focused())
      }
      assert.deepEqual(backward, forward.toReversed())

      await locked.getByRole('button', { name: 'Send' }).click()
      await page.getByRole('heading', { name: 'Submitted values' }).waitFor()
      let submitted = await page.getByRole('list', { name: 'Submitted values' }).getByRole('listitem').allInnerTexts()
      assert.deepEqual(submitted, ['paid=confirmed', 'period=yearly', 'autopay=scheduled'])
      // Without JavaScript the page only logs the scripts it couldn't load.
      if (javaScript) assert.deepEqual(page.errors, [])
    })
  }
})
