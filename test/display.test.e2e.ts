import * as assert from 'remix/assert'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import { contrastRatio } from '../scripts/color.ts'
import { emulateContrast, findAccessibilityViolations } from './accessibility.ts'
import { paintColors, toRgba } from './paint.ts'
import { createDisplayExamples } from './fixtures/display/server.tsx'
import { probe } from './phases.ts'
import { serveExamples } from './serve-examples.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#655).
const it = probe('display')

// Pages open with reduced motion, so transitions take 0s and animations stay
// still. The motion test opts back in.
async function open(
  t: TestContext,
  { reducedMotion = 'reduce' as 'reduce' | 'no-preference', clock = false, hydrate = true } = {},
) {
  let { page, server, newPage } = await serveExamples(t, 'display', createDisplayExamples)
  await page.emulateMedia({ colorScheme: 'light', reducedMotion })
  if (clock) await page.clock.install()
  await page.goto('/')
  if (hydrate) await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  return { page, server, newPage }
}

type Page = Awaited<ReturnType<typeof open>>['page']
type Locator = ReturnType<Page['locator']>

function example(page: Page, id: string) {
  return page.locator(`[data-example="${id}"]`).first()
}

/** How far a breadcrumb separator's drawn chevron turns: -90deg points right and 90deg left. */
function chevronTurns(page: Page, selector: string) {
  return page
    .locator(`${selector} [data-slot="breadcrumb-separator"]`)
    .evaluateAll((separators) => separators.map((separator) => getComputedStyle(separator, '::after').rotate))
}

function computed(page: Page, selector: string, property: string) {
  return page
    .locator(selector)
    .first()
    .evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property)
}

/** Reads one avatar: whether its image shows, and its fallback's text when it shows. */
function avatarState(page: Page, selector: string) {
  return page
    .locator(selector)
    .first()
    .evaluate((root) => {
      let shows = (element: Element | null) =>
        !!element && getComputedStyle(element).display !== 'none' && getComputedStyle(element).visibility !== 'hidden'
      let image = root.querySelector('img')
      let fallback = root.querySelector('[data-slot="avatar-fallback"]')
      return {
        image: !image ? 'none' : shows(image) ? 'shown' : 'hidden',
        fallback: shows(fallback) ? fallback!.textContent : null,
      }
    })
}

describe('Display and feedback examples', () => {
  it('pass axe-core WCAG 2.2 A and AA checks, in both color schemes', async (t) => {
    let { page } = await open(t)

    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme })
      let violations = await findAccessibilityViolations(page)
      assert.deepEqual(violations, [], `${colorScheme}:\n${violations.join('\n')}`)
    }
  })

  it('give alerts the live role of their urgency, and announce a status that stays rendered', async (t) => {
    let { page } = await open(t)

    assert.equal(await example(page, 'alert-basic').locator('[role="alert"], [role="status"]').count(), 0)
    assert.equal(await example(page, 'alert-destructive').getByRole('alert').count(), 1)

    let live = example(page, 'alert-live')
    let status = live.getByRole('status')
    let region = await status.elementHandle()
    assert.equal(await status.innerText(), 'Draft\nNo changes saved yet.')

    await live.getByRole('button', { name: 'Save draft' }).click()
    await status.getByText('Draft saved once.').waitFor()
    await live.getByRole('button', { name: 'Save draft' }).press('Enter')
    await status.getByText('Draft saved 2 times.').waitFor()

    // The same region, so screen readers announce the change.
    assert.equal(await region!.evaluate((element) => element.isConnected), true)
  })

  it("render the alert and empty mixins on the page's own elements, with and without JavaScript", async (t) => {
    let { page, newPage } = await open(t)
    // A page without JavaScript never answers the watchdog's checks.
    let static_ = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await static_.goto('/')

    for (let [label, current] of [
      ['hydrated', page],
      ['without JavaScript', static_],
    ] as const) {
      let alert = example(current, 'alert-hosts').getByRole('alert')
      let title = alert.getByRole('heading', { level: 5, name: 'Payment failed' })
      let description = alert.getByText('The card ending in 4242 was declined.')
      let read = await alert.evaluate((element) => {
        let destructive = document.querySelector('[data-example="alert-destructive"] [role="alert"]')!
        return {
          slot: element.dataset.slot,
          variant: element.dataset.variant,
          display: getComputedStyle(element).display,
          sameColorAsDestructive: getComputedStyle(element).color === getComputedStyle(destructive).color,
        }
      })
      assert.deepEqual(
        read,
        { slot: 'alert', variant: 'destructive', display: 'grid', sameColorAsDestructive: true },
        label,
      )
      assert.equal(await title.getAttribute('data-slot'), 'alert-title', label)
      assert.equal(await title.evaluate((element) => getComputedStyle(element).marginBlockStart), '0px', label)
      assert.equal(await description.evaluate((element) => element.tagName), 'P', label)
      assert.equal(await description.evaluate((element) => getComputedStyle(element).marginBlockEnd), '0px', label)

      let empty = example(current, 'empty-hosts').locator('[data-slot="empty"]')
      let heading = empty.getByRole('heading', { level: 3, name: 'No invoices' })
      assert.equal(await heading.getAttribute('data-slot'), 'empty-title', label)
      assert.equal(await empty.evaluate((element) => getComputedStyle(element).display), 'flex', label)
      let media = await empty.locator('[data-slot="empty-icon"]').evaluate((element) => ({
        variant: element.getAttribute('data-variant'),
        width: element.getBoundingClientRect().width,
      }))
      assert.deepEqual(media, { variant: 'icon', width: 32 }, label)
    }
  })

  it('swap a failed avatar image for its fallback, and follow a changed image', async (t) => {
    let { page } = await open(t)
    let picker = example(page, 'avatar-picker')
    let avatar = '[data-example="avatar-picker"] [data-slot="avatar"]'

    await picker.getByText('Photo: loaded.').waitFor()
    assert.deepEqual(await avatarState(page, avatar), { image: 'shown', fallback: null })
    // A loaded image takes over the name from the fallback.
    await picker.getByRole('img', { name: 'Clara Nilsson' }).waitFor()

    await picker.getByRole('button', { name: 'Use a broken link' }).click()
    await picker.getByText('Photo: error.').waitFor()
    assert.deepEqual(await avatarState(page, avatar), { image: 'hidden', fallback: 'CN' })

    await picker.getByRole('button', { name: 'Remove photo' }).press('Enter')
    await picker.getByText('No photo.').waitFor()
    assert.deepEqual(await avatarState(page, avatar), { image: 'none', fallback: 'CN' })

    await picker.getByRole('button', { name: 'Use photo' }).press(' ')
    await picker.getByText('Photo: loaded.').waitFor()
    assert.deepEqual(await avatarState(page, avatar), { image: 'shown', fallback: null })

    assert.deepEqual(await avatarState(page, '[data-example-avatar="broken"]'), { image: 'hidden', fallback: 'CN' })
  })

  it('show each avatar as plain HTML with one name: a photo over its fallback, and the fallback when the image fails', async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    // A page without JavaScript never answers the watchdog's checks.
    let static_ = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await static_.goto('/')
    let avatar = (name: string) => static_.locator(`[data-example-avatar="${name}"]`)
    let painted = async (name: string) => {
      await avatar(name).scrollIntoViewIfNeeded()
      return avatar(name).evaluate((root) => {
        let box = root.getBoundingClientRect()
        let image = root.querySelector('img')
        let top = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)
        return {
          loaded: image ? image.complete && image.naturalWidth > 0 : null,
          top: top?.getAttribute('data-slot') ?? null,
          alt: image ? getComputedStyle(image).color : null,
        }
      })
    }

    // No script reads the images, so the browser paints each one over its fallback, and the fallback names the avatar.
    assert.deepEqual(await painted('delayed'), { loaded: true, top: 'avatar-image', alt: 'rgba(0, 0, 0, 0)' })
    // Its fallback waits out its delay before it shows, and names the avatar then.
    await avatar('delayed').locator('[data-slot="avatar-fallback"]').waitFor({ state: 'visible' })
    assert.equal(await avatar('delayed').ariaSnapshot(), '- text: ER')

    // A failed image draws its alt text transparent, so the fallback under it shows and names the avatar.
    assert.deepEqual(await painted('broken'), { loaded: false, top: 'avatar-image', alt: 'rgba(0, 0, 0, 0)' })
    assert.deepEqual(await avatarState(static_, '[data-example-avatar="broken"]'), { image: 'shown', fallback: 'CN' })
    assert.equal(await avatar('broken').locator('[data-slot="avatar-fallback"]').isVisible(), true)
    assert.equal(await avatar('broken').ariaSnapshot(), '- text: CN')
    assert.equal(await avatar('broken').getAttribute('data-image-status'), null)

    assert.deepEqual(await avatarState(static_, '[data-example-avatar="none"]'), { image: 'none', fallback: 'LR' })
    let box = await avatar('broken').boundingBox()
    assert.deepEqual([box?.width, box?.height], [32, 32])
  })

  it("style badges and keys from the server's HTML without JavaScript, with link badges that stay links", async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    // A page without JavaScript never answers the watchdog's checks.
    let static_ = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await static_.emulateMedia({ colorScheme: 'light' })
    await static_.goto('/')

    let variants = await example(static_, 'badge-variants')
      .locator('[data-slot="badge"]')
      .evaluateAll((badges) =>
        badges.map((badge) => [
          badge.tagName,
          badge.getAttribute('data-variant'),
          getComputedStyle(badge).borderRadius,
        ]),
      )
    assert.deepEqual(
      variants.map(([tag, variant]) => `${tag} ${variant}`),
      ['SPAN default', 'SPAN secondary', 'SPAN destructive', 'SPAN outline', 'SPAN ghost'],
    )
    assert.ok(
      variants.every(([, , radius]) => radius === '999px'),
      `every badge is a pill: ${JSON.stringify(variants)}`,
    )
    let link = example(static_, 'badge-links').getByRole('link', { name: 'Open Link' })
    assert.equal(await link.getAttribute('data-slot'), 'badge')
    await link.press('Enter')
    assert.equal(new URL(static_.url()).hash, '#link')

    let combination = example(static_, 'kbd-icons').locator('[data-slot="kbd-group"]')
    assert.deepEqual(
      await combination.locator('kbd').evaluateAll((keys) => keys.map((key) => key.getAttribute('data-slot'))),
      ['kbd', 'kbd'],
    )
    assert.equal(await combination.evaluate((group) => getComputedStyle(group).columnGap), '4px')
    let key = example(static_, 'kbd-basic').locator('[data-slot="kbd"]').first()
    assert.equal(await key.evaluate((element) => element.tagName), 'KBD')
    assert.equal(await key.evaluate((element) => getComputedStyle(element).pointerEvents), 'none')
  })

  it('show collapsed breadcrumb levels from a named button, and move focus to the first one', async (t) => {
    let { page } = await open(t)
    let trail = example(page, 'breadcrumb-collapsed').getByRole('navigation', { name: 'breadcrumb' })

    assert.deepEqual(await trail.locator('a[href]').allInnerTexts(), ['Home', 'Components'])
    await trail.getByRole('button', { name: 'Show 1 hidden level' }).press('Enter')

    await trail.getByRole('link', { name: 'Docs' }).waitFor()
    assert.deepEqual(await trail.locator('a[href]').allInnerTexts(), ['Home', 'Docs', 'Components'])
    // The current page is a disabled link, as in shadcn.
    assert.equal(await trail.getByRole('link', { name: 'Breadcrumb' }).getAttribute('aria-disabled'), 'true')
    assert.equal(
      await trail.getByRole('link', { name: 'Docs' }).evaluate((link) => link === document.activeElement),
      true,
    )
  })

  it('keep a collapsed breadcrumb as tall as its text, around a 24px button that takes a press at its edges', async (t) => {
    let { page } = await open(t)
    let trail = example(page, 'breadcrumb-collapsed').getByRole('navigation', { name: 'breadcrumb' })
    let dots = trail.getByRole('button', { name: 'Show 1 hidden level' })

    assert.equal(Math.round((await trail.locator('ol').boundingBox())!.height), 20)
    let target = (await dots.boundingBox())!
    assert.deepEqual([Math.round(target.width), Math.round(target.height)], [24, 24])

    await dots.click({ position: { x: 12, y: 1 } })
    await trail.getByRole('link', { name: 'Docs' }).waitFor()
    assert.equal(Math.round((await trail.locator('ol').boundingBox())!.height), 20)
  })

  it('mark breadcrumbs up as a navigation landmark with an ordered list and native links', async (t) => {
    let { page } = await open(t)
    let trail = example(page, 'breadcrumb-basic').getByRole('navigation', { name: 'breadcrumb' })

    assert.equal(await trail.locator('ol > li').count(), 5)
    assert.equal(await trail.locator('[aria-current="page"]').innerText(), 'Breadcrumb')
    assert.equal(await trail.locator('[data-slot="breadcrumb-separator"][aria-hidden="true"]').count(), 2)

    await trail.getByRole('link', { name: 'Components' }).press('Enter')
    assert.equal(new URL(page.url()).hash, '#components')
    await trail.getByRole('link', { name: 'Home' }).click()
    assert.equal(new URL(page.url()).hash, '#home')
  })

  it('submit a card form with a button in the footer', async (t) => {
    let { page } = await open(t)
    let card = example(page, 'card-form').getByRole('region', { name: 'Send a reminder' })

    await card.getByRole('heading', { level: 3, name: 'Send a reminder' }).waitFor()
    await card.getByRole('button', { name: 'Send reminder' }).click()

    await page.locator('[data-echo="fields"]').waitFor()
    assert.deepEqual(
      await page
        .locator('[data-echo="fields"] > div')
        .evaluateAll((rows) =>
          rows.map((row) => `${row.querySelector('dt')?.textContent}=${row.querySelector('dd')?.textContent}`),
        ),
      ['email=billing@acme.example', 'intent=remind'],
    )
  })

  it('switch the direction of a subtree, while a nested subtree keeps its own', async (t) => {
    let { page } = await open(t)
    let nested = example(page, 'direction-nested')
    assert.deepEqual(
      await nested
        .locator('[dir]')
        .evaluateAll((hosts) => hosts.map((host) => `${host.getAttribute('dir')} ${host.getAttribute('lang')}`)),
      ['rtl ar', 'ltr en'],
    )

    let toggle = example(page, 'direction-switch')
    let switched = '[data-example="direction-switch"]'
    assert.deepEqual(await chevronTurns(page, switched), ['-90deg', '-90deg'])
    let title = toggle.locator('[data-slot="card-title"]')
    assert.equal(await title.innerText(), 'Invoice INV-0042')

    await toggle.getByRole('button', { name: 'Right to left' }).click()

    await toggle.locator('[dir="rtl"][lang="ar"]').waitFor()
    assert.deepEqual(await chevronTurns(page, switched), ['90deg', '90deg'])
    assert.equal(await title.innerText(), 'الفاتورة INV-0042')
    assert.equal(await toggle.getByRole('button', { name: 'Right to left' }).getAttribute('aria-pressed'), 'true')
    await toggle.getByRole('status').filter({ hasText: 'directionOf() reads rtl' }).waitFor()
  })

  it("lay out the direction examples from the server's dir and lang, without JavaScript", async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    // A page without JavaScript never answers the watchdog's checks.
    let static_ = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await static_.goto('/')

    let nested = example(static_, 'direction-nested')
    let read = await nested
      .locator('[data-slot="card-title"]')
      .evaluateAll((titles) =>
        titles.map((title) => `${getComputedStyle(title).direction} ${title.closest('[lang]')?.getAttribute('lang')}`),
      )
    assert.deepEqual(read, ['rtl ar', 'ltr en'])
    assert.deepEqual(await chevronTurns(static_, '[data-example="direction-nested"]'), [
      '90deg',
      '90deg',
      '-90deg',
      '-90deg',
    ])
    let toggle = example(static_, 'direction-switch')
    assert.equal(await toggle.locator('[dir]').getAttribute('dir'), 'ltr')
    assert.equal(await toggle.locator('[data-slot="card-title"]').innerText(), 'Invoice INV-0042')
  })

  it("give the caller's own card and ratio box their roles and shape, with and without JavaScript", async (t) => {
    let { page, newPage } = await open(t)
    // A page without JavaScript never answers the watchdog's checks.
    let static_ = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await static_.goto('/')

    for (let [name, current] of [
      ['hydrated', page],
      ['without JavaScript', static_],
    ] as const) {
      let mixins = example(current, 'card-mixins')
      let title = mixins.getByRole('heading', { level: 4, name: 'Revenue' })
      assert.equal(await title.getAttribute('data-slot'), 'card-title', name)
      assert.deepEqual(
        await mixins.locator('[data-slot]').evaluateAll((parts) => parts.map((part) => part.getAttribute('data-slot'))),
        ['card', 'card-header', 'card-title', 'card-content'],
        name,
      )
      assert.equal(await title.evaluate((element) => getComputedStyle(element).marginTop), '0px', name)

      let box = example(current, 'aspect-ratio-mixin').locator('[data-slot="aspect-ratio"]')
      let [width, height] = await box.evaluate((element) => {
        let rect = element.getBoundingClientRect()
        return [rect.width, rect.height]
      })
      assert.ok(width > 0, name)
      assert.ok(Math.abs(height - (width * 9) / 16) < 1, `${name}: ${width} by ${height}`)
      let image = await box.locator('img').evaluate((element) => element.getBoundingClientRect().height)
      assert.ok(Math.abs(image - height) < 1, `${name}: the image fills the box`)
    }
  })

  it('make an item group a list of list items, with links that are whole rows', async (t) => {
    let { page } = await open(t)
    let group = example(page, 'item-links').getByRole('list', { name: 'Customers' })

    assert.equal(await group.getByRole('listitem').count(), 3)
    let globex = group.getByRole('link', { name: /Globex/ })
    await globex.press('Enter')
    assert.equal(new URL(page.url()).hash, '#globex')

    let acme = group.getByRole('link', { name: /Acme Labs/ })
    let box = (await acme.boundingBox())!
    await acme.click({ position: { x: box.width - 3, y: box.height / 2 } })
    assert.notEqual(new URL(page.url()).hash, '#globex', 'a press on the padding follows the row too')
  })

  it("give a focused item link the ring's color on its border, as shadcn's have", async (t) => {
    let { page } = await open(t)
    let link = example(page, 'item-links').getByRole('link', { name: /Acme Labs/ })
    let colors = () =>
      link.evaluate((row) => [getComputedStyle(row).borderTopColor, getComputedStyle(row).outlineColor])

    await link.focus()
    await page.keyboard.press('Tab')
    let [rest] = await colors()
    await page.keyboard.press('Shift+Tab')
    let [border, ring] = await colors()

    assert.equal(border, ring)
    assert.notEqual(border, rest)
  })

  it("render the server's item rows and separator lines with their roles and looks, without JavaScript", async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    // A page without JavaScript never answers the watchdog's checks.
    let static_ = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await static_.goto('/')

    let group = example(static_, 'item-links').getByRole('list', { name: 'Customers' })
    assert.equal(await group.getByRole('listitem').count(), 3)
    assert.equal(await group.getByRole('link').count(), 3)
    assert.equal(await group.getByRole('separator').count(), 0)
    let lines = group.locator('[data-slot="item-separator"]')
    assert.deepEqual(await lines.evaluateAll((all) => all.map((line) => line.getAttribute('aria-hidden'))), [
      'true',
      'true',
    ])
    let row = group.getByRole('link', { name: /Acme Labs/ })
    assert.equal(await row.getAttribute('data-slot'), 'item')
    assert.equal(await row.evaluate((link) => getComputedStyle(link).display), 'flex')

    let across = example(static_, 'separator-horizontal').locator('hr[data-slot="separator"]')
    assert.equal(await across.getAttribute('role'), null)
    assert.equal(await across.evaluate((line) => getComputedStyle(line).borderTopWidth), '1px')
    let down = example(static_, 'separator-vertical').getByRole('separator')
    assert.equal(await down.count(), 2)
    assert.equal(await down.first().getAttribute('aria-orientation'), 'vertical')
    assert.ok((await down.first().evaluate((line) => line.getBoundingClientRect().height)) > 0)
  })

  it('follow a controlled value from the keyboard and a pointer, and show indeterminate progress', async (t) => {
    let { page } = await open(t)
    let controlled = example(page, 'progress-controlled')
    let bar = controlled.getByRole('progressbar', { name: 'Monthly goal' })
    let range = controlled.getByRole('slider', { name: 'Set the progress' })

    await range.focus()
    for (let step = 0; step < 5; step++) await page.keyboard.press('ArrowRight')
    assert.equal(await bar.getAttribute('aria-valuenow'), '55')
    assert.equal(await bar.getAttribute('aria-valuetext'), '55%')

    await page.keyboard.press('End')
    assert.equal(await bar.getAttribute('aria-valuenow'), '100')
    assert.equal(await bar.getAttribute('data-complete'), '')

    let box = (await range.boundingBox())!
    await page.mouse.click(box.x + 2, box.y + box.height / 2)
    assert.equal(await bar.getAttribute('aria-valuenow'), '0')
    assert.equal(await bar.evaluate((e) => (e as HTMLElement).style.getPropertyValue('--progress-value')), '0%')

    // The bar follows a drag while the mouse is still down.
    await page.mouse.move(box.x + 6, box.y + box.height / 2)
    await page.mouse.down()
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 4 })
    assert.equal(await bar.getAttribute('aria-valuenow'), '50')
    await page.mouse.up()

    // One slider sets the bar, so the next Tab leaves the example.
    assert.equal(await controlled.getByRole('slider').count(), 1)
    assert.equal(await range.evaluate((input) => input === document.activeElement), true)
    await page.keyboard.press('Tab')
    assert.equal(await controlled.evaluate((element) => element.contains(document.activeElement)), false)

    let waiting = example(page, 'progress-indeterminate').getByRole('progressbar', { name: 'Preparing the export' })
    assert.equal(await waiting.getAttribute('aria-valuenow'), null)
    assert.equal(await waiting.getAttribute('aria-valuetext'), 'indeterminate progress')
  })

  it("render each progress bar's role, name, value and fill from the server's HTML, without JavaScript", async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    // A page without JavaScript never answers the watchdog's checks.
    let static_ = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await static_.goto('/')

    let read = (bar: Locator) =>
      bar.evaluate((element) => {
        let fill = element.querySelector('[data-slot="progress-indicator"]')!
        return {
          now: element.getAttribute('aria-valuenow'),
          text: element.getAttribute('aria-valuetext'),
          share: (element as HTMLElement).style.getPropertyValue('--progress-value'),
          fill: (fill.getBoundingClientRect().width / element.getBoundingClientRect().width) * 100,
        }
      })

    let labeled = example(static_, 'progress-label').getByRole('progressbar', { name: 'Upload progress' })
    let steps = example(static_, 'progress-formatted').getByRole('progressbar', { name: 'Onboarding' })
    let paid = example(static_, 'progress-formatted').getByRole('progressbar', { name: 'Paid of €2,000.00' })
    let waiting = example(static_, 'progress-indeterminate').getByRole('progressbar', { name: 'Preparing the export' })
    for (let [bar, now, text, share] of [
      [labeled, '56', '56%', '56%'],
      [steps, '3', 'Step 3 of 4', '75%'],
      [paid, '1250', '€1,250.00', '62.5%'],
    ] as const) {
      let state = await read(bar)
      assert.deepEqual([state.now, state.text, state.share], [now, text, share])
      assert.ok(Math.abs(state.fill - Number.parseFloat(share)) < 1, `${text} fills ${state.fill}%`)
    }
    let idle = await read(waiting)
    assert.deepEqual([idle.now, idle.text, idle.share], [null, 'indeterminate progress', ''])
    assert.equal(await example(static_, 'progress-values').getByRole('progressbar').count(), 5)
  })

  it('mark a reloading region busy and say what loads, then show the content again', async (t) => {
    let { page } = await open(t, { clock: true })
    let reload = example(page, 'skeleton-reload')
    let region = reload.locator('[aria-busy]')
    let status = reload.getByRole('status')
    assert.equal(await region.getAttribute('aria-busy'), 'false')
    assert.equal(await status.innerText(), '')

    await reload.getByRole('button', { name: 'Reload' }).click()

    assert.equal(await region.getAttribute('aria-busy'), 'true')
    assert.equal(await status.innerText(), 'Loading the account owner')
    assert.ok((await region.locator('[data-slot="skeleton"][aria-hidden="true"]').count()) > 0)
    // The button keeps focus while it waits.
    assert.equal(
      await reload.getByRole('button', { name: 'Reload' }).evaluate((b) => b === document.activeElement),
      true,
    )

    await page.clock.runFor(1500)
    await reload.getByText('Grace Hopper').waitFor()
    assert.equal(await region.getAttribute('aria-busy'), 'false')
    assert.equal(await status.innerText(), 'Account owner loaded')
  })

  it("hide every skeleton shape from assistive technology and pulse it from the server's HTML, without JavaScript", async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    // A page without JavaScript never answers the watchdog's checks.
    let static_ = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await static_.emulateMedia({ reducedMotion: 'no-preference' })
    await static_.goto('/')

    let shapes = await static_.locator('#skeleton [data-slot="skeleton"]').evaluateAll((elements) =>
      elements.map((element) => {
        let box = element.getBoundingClientRect()
        return {
          hidden: element.closest('[aria-hidden="true"]') !== null,
          animation: getComputedStyle(element).animationName,
          drawn: box.width > 0 && box.height > 0,
        }
      }),
    )

    assert.ok(shapes.length > 20, `only ${shapes.length} shapes`)
    assert.deepEqual(
      shapes.filter((shape) => !shape.hidden || shape.animation !== 'remixcn-skeleton-pulse' || !shape.drawn),
      [],
    )
  })

  it('keep every loading status outside its busy region, so assistive technology may announce it at once', async (t) => {
    let { page } = await open(t)
    let statuses = page.locator('#skeleton [role="status"]')

    assert.equal(await statuses.count(), 6)
    assert.deepEqual(
      await statuses.evaluateAll((elements) => elements.filter((element) => element.closest('[aria-busy]')).length),
      0,
    )
    assert.deepEqual(
      await page
        .locator('#skeleton [aria-busy="true"]')
        .evaluateAll((regions) => regions.map((region) => region.previousElementSibling?.getAttribute('role'))),
      ['status', 'status', 'status', 'status', 'status'],
    )
  })

  it('name every spinner that stands alone, and hide the ones next to text that says the same', async (t) => {
    let { page } = await open(t)

    assert.ok((await page.getByRole('status', { name: 'Loading payments' }).count()) > 0)
    let unnamed = await page
      .locator('[data-slot="spinner"]:not([aria-hidden="true"])')
      .evaluateAll((spinners) => spinners.filter((s) => !s.getAttribute('aria-label')).length)
    assert.equal(unnamed, 0)
    assert.equal(await page.locator('[data-slot="button"] [data-slot="spinner"]:not([aria-hidden="true"])').count(), 0)
  })
})

describe('Display and feedback styles', () => {
  it('keep text at 4.5:1 or more on its own background, in both themes with more contrast', async (t) => {
    let { page } = await open(t)
    await emulateContrast(page, 'more')
    let parts = [
      'badge',
      'kbd',
      'alert-title',
      'alert-description',
      'avatar-fallback',
      'avatar-group-count',
      'item-title',
      'item-description',
      'empty-title',
      'empty-description',
      'card-description',
      'breadcrumb-link',
      'breadcrumb-page',
    ]
    // Progress's label and value are the example's own text beside the bar.
    let texts = ['[data-example="progress-label"] span', '[data-example="progress-formatted"] span']
    let failures: string[] = []

    for (let theme of ['light', 'dark']) {
      let selector = [
        ...parts.map((part) => `[data-theme="${theme}"] [data-slot="${part}"]:not([aria-invalid])`),
        ...texts.map((text) => `[data-theme="${theme}"] ${text}`),
      ].join(', ')
      for (let { label, background, text } of await paintColors(page, selector)) {
        let ratio = contrastRatio(toRgba(text), toRgba(background))
        if (ratio < 4.5) failures.push(`${theme} ${label}: ${ratio.toFixed(2)}`)
      }
    }

    assert.deepEqual(failures, [], failures.join('\n'))
  })

  it('show a focus ring on links that look like badges, items and breadcrumbs, also in forced colors', async (t) => {
    let { page } = await open(t)
    let links = [
      example(page, 'badge-links').getByRole('link', { name: 'Open Link' }),
      example(page, 'item-links').getByRole('link', { name: /Acme Labs/ }),
      example(page, 'breadcrumb-basic').getByRole('link', { name: 'Components' }),
    ]

    for (let forcedColors of ['none', 'active'] as const) {
      await page.emulateMedia({ forcedColors })
      for (let link of links) {
        await link.focus()
        await page.keyboard.press('Tab')
        await page.keyboard.press('Shift+Tab')
        assert.deepEqual(
          await link.evaluate((e) => [getComputedStyle(e).outlineStyle, getComputedStyle(e).outlineWidth]),
          ['solid', '2px'],
          `${await link.innerText()} in forced colors ${forcedColors}`,
        )
      }
    }
  })

  it("mix a card's edge with the page behind it, not with the card's own fill", async (t) => {
    let { page } = await open(t)
    let card = page.locator('[data-example="card-form"] [data-slot="card"]')
    await card.evaluate((element) => {
      element.parentElement!.style.background = 'rgb(255, 0, 0)'
      element.style.setProperty('--card', 'rgb(0, 0, 255)')
      element.style.setProperty('--foreground', 'rgb(0, 0, 0)')
    })
    let png = (await card.screenshot({ animations: 'disabled' })).toString('base64')
    let pixels = await page.evaluate(async (data) => {
      let image = new Image()
      image.src = `data:image/png;base64,${data}`
      await image.decode()
      let canvas = Object.assign(document.createElement('canvas'), { width: image.width, height: image.height })
      let context = canvas.getContext('2d')!
      context.drawImage(image, 0, 0)
      let { data: bytes } = context.getImageData(0, Math.floor(image.height / 2), 6, 1)
      return Array.from({ length: 6 }, (_, x) => ({ red: bytes[4 * x], blue: bytes[4 * x + 2] }))
    }, png)

    // Black at a tenth over red. Over the card's blue it would have no red.
    assert.ok(
      pixels.some(({ red, blue }) => red > 200 && red < 245 && blue < 20),
      JSON.stringify(pixels),
    )
    assert.ok(pixels.at(-1)!.blue > 240, 'the card keeps its fill inside the edge')
  })

  it('keep cards, progress fills, separators, keys and placeholders visible in forced colors', async (t) => {
    let { page } = await open(t)
    await page.emulateMedia({ forcedColors: 'active' })
    // Only where the engine emulates forced colors. WebKit matches the media
    // query without forcing colors, so there it checks the colors the
    // components draw themselves.
    if (!(await page.evaluate(() => matchMedia('(forced-colors: active)').matches))) return

    let fill = await computed(
      page,
      '[data-example="progress-label"] [data-slot="progress-indicator"]',
      'background-color',
    )
    let canvas = await page.evaluate(() => {
      let probe = document.body.appendChild(document.createElement('span'))
      probe.style.color = 'Canvas'
      let color = getComputedStyle(probe).color
      probe.remove()
      return color
    })
    assert.notEqual(fill, canvas)
    assert.equal(
      await computed(page, '[data-example="progress-label"] [data-slot="progress"]', 'border-top-style'),
      'solid',
    )

    for (let [selector, property] of [
      ['[data-example="separator-horizontal"] [data-slot="separator"]', 'border-top'],
      ['[data-example="kbd-basic"] [data-slot="kbd"]', 'border-top'],
      ['[data-example="skeleton-text"] [data-slot="skeleton"]', 'border-top'],
      ['[data-example="card-form"] [data-slot="card"]', 'border-top'],
    ]) {
      let [style, color] = await page
        .locator(selector)
        .first()
        .evaluate(
          (e, side) => [
            getComputedStyle(e).getPropertyValue(`${side}-style`),
            getComputedStyle(e).getPropertyValue(`${side}-color`),
          ],
          property,
        )
      assert.equal(style, 'solid', selector)
      assert.notEqual(color, canvas, selector)
      assert.notEqual(color, 'rgba(0, 0, 0, 0)', selector)
    }
  })

  it('animate spinners, skeletons and indeterminate progress only without reduced motion', async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference' })
    let animated = {
      spinner: '[data-example="spinner-sizes"] [data-slot="spinner"]',
      skeleton: '[data-example="skeleton-text"] [data-slot="skeleton"]',
      progress: '[data-example="progress-indeterminate"] [data-slot="progress-indicator"]',
    }
    let names = async () => ({
      spinner: await computed(page, animated.spinner, 'animation-name'),
      skeleton: await computed(page, animated.skeleton, 'animation-name'),
      progress: await computed(page, animated.progress, 'animation-name'),
    })

    assert.deepEqual(await names(), {
      spinner: 'remixcn-spinner-spin',
      skeleton: 'remixcn-skeleton-pulse',
      progress: 'remixcn-progress-indeterminate',
    })
    assert.equal(
      await computed(page, '[data-example="progress-label"] [data-slot="progress-indicator"]', 'transition-duration'),
      '0.15s',
    )

    await page.emulateMedia({ reducedMotion: 'reduce' })
    assert.deepEqual(await names(), { spinner: 'none', skeleton: 'none', progress: 'none' })
    assert.equal(
      await computed(page, '[data-example="progress-label"] [data-slot="progress-indicator"]', 'transition-duration'),
      '0s',
    )
  })

  it('mirror chevrons, corners and fills in right-to-left text', async (t) => {
    let { page } = await open(t)
    let rtl = (id: string) => `[data-example="${id}"]`

    assert.equal((await chevronTurns(page, rtl('rtl-breadcrumb')))[0], '90deg')
    let alert = (await page
      .locator(`${rtl('rtl-alert')} [data-slot="alert"]`)
      .first()
      .boundingBox())!
    let action = (await page
      .locator(`${rtl('rtl-alert')} [data-slot="alert-action"]`)
      .first()
      .boundingBox())!
    assert.ok(
      action.x - alert.x < alert.x + alert.width - (action.x + action.width),
      'the action sits at the inline end, on the left',
    )

    let avatar = (await page
      .locator(`${rtl('rtl-avatar')} [data-slot="avatar"]`)
      .first()
      .boundingBox())!
    let badge = (await page
      .locator(`${rtl('rtl-avatar')} [data-slot="avatar-badge"]`)
      .first()
      .boundingBox())!
    assert.ok(badge.x < avatar.x + avatar.width / 2, 'the badge sits in the bottom left corner')

    let track = (await page
      .locator(`${rtl('rtl-progress')} [data-slot="progress"]`)
      .first()
      .boundingBox())!
    let fill = (await page
      .locator(`${rtl('rtl-progress')} [data-slot="progress-indicator"]`)
      .first()
      .boundingBox())!
    assert.equal(Math.round(track.x + track.width), Math.round(fill.x + fill.width))
  })

  it('keep the Typography lead 24px below the title wherever the text styles example renders', async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    // A page without JavaScript never answers the watchdog's checks.
    let static_ = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await static_.emulateMedia({ colorScheme: 'light' })

    for (let order of ['alone', 'after-text', 'before-text']) {
      await static_.goto(`/typography?order=${order}`)
      let styles = await static_.locator('[data-typography="article"] article').evaluate((article) => {
        let style = (element: Element | null) => getComputedStyle(element!)
        let lead = style(article.querySelector('h1 + p'))
        return {
          leadMargin: lead.marginBlockStart,
          leadSize: lead.fontSize,
          leadColor: lead.color,
          mutedColor: (() => {
            let probe = article.appendChild(document.createElement('span'))
            probe.style.color = 'var(--muted-foreground)'
            let color = getComputedStyle(probe).color
            probe.remove()
            return color
          })(),
          paragraphMargin: style(article.querySelector('h2 + p')).marginBlockStart,
        }
      })
      let { leadColor, mutedColor, ...sizes } = styles

      assert.deepEqual(
        sizes,
        { leadMargin: '24px', leadSize: '20px', paragraphMargin: '24px' },
        `${order}: ${JSON.stringify(sizes)}`,
      )
      assert.equal(leadColor, mutedColor, `${order}: the lead isn't muted`)
      if (order !== 'alone') {
        let first = static_.locator('[data-typography="text"] p').first()
        assert.equal(await first.evaluate((p) => getComputedStyle(p).marginBlockStart), '0px', order)
      }
    }
  })

  it("style the Typography examples' native elements from their scope without JavaScript, readable in both schemes", async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    // A page without JavaScript never answers the watchdog's checks.
    let static_ = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await static_.goto('/')

    for (let colorScheme of ['light', 'dark'] as const) {
      await static_.emulateMedia({ colorScheme })
      let found = await static_.locator('#typography').evaluate((section) => {
        let scopes = [...section.querySelectorAll('[data-slot="typography"]')]
        let probe = scopes[0]!.appendChild(document.createElement('span'))
        probe.style.color = 'var(--muted-foreground)'
        let muted = getComputedStyle(probe).color
        probe.remove()
        let color = (selector: string) => getComputedStyle(section.querySelector(selector)!).color
        return {
          scopes: scopes.map((scope) => scope.localName),
          classed: scopes.flatMap((scope) =>
            [...scope.querySelectorAll('[class]')].map((element) => element.localName),
          ),
          headings: [...section.querySelectorAll('article :is(h1, h2, h3, h4)')].map((heading) => heading.localName),
          levels: [
            ...section.querySelectorAll('[data-example="typography-headings"] [data-slot="typography"] > *'),
          ].map((heading) => `${heading.localName} ${getComputedStyle(heading).fontSize}`),
          lead: color('[data-variant="lead"]') === muted,
          muted: color('[data-variant="muted"]') === muted,
          inlineCode: getComputedStyle(section.querySelector('[data-example="typography-text"] code')!).fontWeight,
        }
      })

      assert.deepEqual(found.scopes, ['article', 'div', 'div'], colorScheme)
      assert.deepEqual(found.classed, [], `${colorScheme}: an element inside a scope takes a style of its own`)
      assert.deepEqual(found.headings, ['h1', 'h2', 'h3', 'h3', 'h3'], colorScheme)
      assert.deepEqual(found.levels, ['h1 36px', 'h2 30px', 'h3 24px', 'h4 20px'], colorScheme)
      assert.ok(found.lead, `${colorScheme}: the lead isn't muted`)
      assert.ok(found.muted, `${colorScheme}: the muted text isn't muted`)
      assert.equal(found.inlineCode, '600', colorScheme)
    }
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
            // A table may scroll inside its own region; WCAG's reflow rule allows that.
            .filter((element) => !element.closest('[role="region"][tabindex]'))
            .filter((element) => element.getBoundingClientRect().right > innerWidth)
            .map(
              (element) =>
                `${element.localName}.${element.getAttribute('data-slot')}: ${element.textContent?.trim().slice(0, 40)}`,
            )
            .at(-1),
        }))
        assert.equal(width, 320, `${colorScheme}, root font size ${fontSize || 'default'}: ${width}px, ${overflowing}`)
      }
    }
  })
})
