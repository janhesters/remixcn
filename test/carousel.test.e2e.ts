import * as assert from 'remix/assert'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import type { CarouselSelectEvent } from '#remixcn/ui/carousel.tsx'

import { findAccessibilityViolations } from './accessibility.ts'
import { createCarouselExamples } from './fixtures/carousel/server.tsx'
import { probe } from './phases.ts'
import { serveExamples } from './serve-examples.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#655).
const it = probe('carousel')

// Pages open with reduced motion, so the carousel jumps instead of scrolling
// smoothly and every read sees the final position. Tests about motion opt back in.
// A paused clock runs the page's timers only in runFor, however long the steps before it take.
async function open(
  t: TestContext,
  { reducedMotion = 'reduce' as 'reduce' | 'no-preference', clock = false as boolean | 'paused', hydrate = true } = {},
) {
  let { page, server, newPage } = await serveExamples(t, 'carousel', createCarouselExamples)
  let errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(String(error)))
  await page.emulateMedia({ colorScheme: 'light', reducedMotion })
  if (clock) await page.clock.install()
  if (clock === 'paused') await page.clock.pauseAt(Date.now() + 1000)
  await page.goto('/')
  if (hydrate) await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  return { page, server, newPage, errors }
}

type Page = Awaited<ReturnType<typeof open>>['page']

function example(page: Page, title: string) {
  return page.locator(`[data-example="${title}"]`).first()
}

function carouselIn(page: Page, title: string) {
  return example(page, title).locator('[data-slot="carousel"]').first()
}

function engine(page: Page) {
  return page.context().browser()?.browserType().name()
}

/** The index of the first slide of the selected snap. */
async function selected(page: Page, title: string) {
  return carouselIn(page, title)
    .locator(':scope [data-slot="carousel-item"]')
    .evaluateAll((items) => items.findIndex((item) => item.hasAttribute('data-selected')))
}

async function eventually(
  check: () => Promise<boolean>,
  message: string | (() => Promise<string> | string),
  timeout = 5000,
) {
  let start = Date.now()
  while (!(await check())) {
    if (Date.now() - start > timeout) assert.fail(typeof message === 'string' ? message : await message())
    await new Promise((resolve) => setTimeout(resolve, 50))
  }
}

async function waitForSelected(page: Page, title: string, index: number) {
  await eventually(
    async () => (await selected(page, title)) === index,
    async () => `${title}: slide ${index} never got selected, it is ${await selected(page, title)}`,
  )
}

interface Recording {
  selections: [index: number, reason: string][]
  announcements: string[]
  scrollEnds: number[]
  wheels: number[]
  touches: number[]
}

/**
 * Records what a carousel does from now on: the snaps it selects and why,
 * what its live region says, where its scrolls end, and where each wheel
 * and each move of a finger found it. Each scroll end is recorded after the
 * carousel handled it.
 */
function record(carousel: ReturnType<typeof carouselIn>) {
  return carousel.evaluate((root: HTMLElement & { recording?: Recording }) => {
    let viewport = root.querySelector<HTMLElement>('[data-slot="carousel-content"]')!
    let status = root.querySelector('[data-slot="carousel-status"]')!
    let recording: Recording = { selections: [], announcements: [], scrollEnds: [], wheels: [], touches: [] }
    root.recording = recording
    root.addEventListener('remixcn:carousel-select', (event) => {
      let { index, reason } = event as CarouselSelectEvent
      if (event.target === root) recording.selections.push([index, reason])
    })
    new MutationObserver(() => {
      if (status.textContent) recording.announcements.push(status.textContent)
    }).observe(status, { childList: true, characterData: true, subtree: true })
    viewport.addEventListener('scrollend', () => recording.scrollEnds.push(viewport.scrollLeft))
    viewport.addEventListener('wheel', () => recording.wheels.push(viewport.scrollLeft), { passive: true })
    viewport.addEventListener('touchmove', () => recording.touches.push(viewport.scrollLeft), { passive: true })
  })
}

function recorded(carousel: ReturnType<typeof carouselIn>) {
  return carousel.evaluate((root: HTMLElement & { recording?: Recording }) => root.recording!)
}

interface PageRecording {
  scrolls: number[]
  scrollEnds: number[]
}

/**
 * Records where the document scrolls, and where its scrolls end, from now on.
 * A swipe that scrolls the page can fling on after the finger lifts, past the
 * carousel's own scroll end. The document's scrollend comes once it stops.
 */
function recordPage(page: Page) {
  return page.evaluate(() => {
    let recording: PageRecording = { scrolls: [], scrollEnds: [] }
    ;(window as Window & { pageRecording?: PageRecording }).pageRecording = recording
    document.addEventListener('scroll', () => recording.scrolls.push(window.scrollY), { passive: true })
    document.addEventListener('scrollend', () => recording.scrollEnds.push(window.scrollY))
  })
}

function recordedPage(page: Page) {
  return page.evaluate(() => (window as Window & { pageRecording?: PageRecording }).pageRecording!)
}

/** The distance from one snap to the next in an example: a slide and the 1rem gap after it. */
function slideStep(page: Page, title: string) {
  return example(page, title)
    .locator('[data-slot="carousel-item"]')
    .first()
    .evaluate((element) => element.getBoundingClientRect().width + 16)
}

/** A finger's swipe in three moves, as Chromium's input pipeline delivers it. Only Chromium has it. */
async function swipe(page: Page, from: { x: number; y: number }, to: { x: number; y: number }) {
  let session = await page.context().newCDPSession(page)
  let touch = (type: 'touchStart' | 'touchMove', share: number) =>
    session.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: [
        { x: Math.round(from.x + (to.x - from.x) * share), y: Math.round(from.y + (to.y - from.y) * share) },
      ],
    })
  await touch('touchStart', 0)
  for (let move = 1; move <= 3; move++) await touch('touchMove', move / 3)
  await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
}

/**
 * Makes the Autoplay example's next rotation start as the next wheel reaches
 * the page, with the pointer resting on `target` in the carousel. Opened
 * with a paused clock, the page runs no rotation before.
 *
 * WebKit's smooth scroll lasts about 220ms however far it goes, and
 * Playwright's wheel reaches WebKit 50 to over 230ms after a rotation starts,
 * so a wheel sent after the rotation can miss it. Here the rotation's own
 * timer fires from a capturing wheel listener, before the carousel sees the
 * wheel, and the browser routes the wheel as it would. Starting the rotation
 * from its toggle wins over the hover, so it runs with the pointer inside.
 */
async function rotateOnWheel(page: Page, target: ReturnType<Page['locator']>) {
  let autoplay = carouselIn(page, 'Autoplay')
  await page.evaluate(() => {
    let schedule = window.setTimeout
    let rotation: (() => void) | undefined
    window.setTimeout = ((callback: TimerHandler, delay?: number, ...rest: unknown[]) => {
      if (delay === 2000 && typeof callback === 'function') rotation = callback as () => void
      return schedule(callback, delay, ...rest)
    }) as typeof window.setTimeout
    document.addEventListener('wheel', () => rotation?.(), { capture: true, once: true, passive: true })
  })
  await autoplay.getByRole('button', { name: 'Stop slide rotation' }).click()
  await autoplay.getByRole('button', { name: 'Start slide rotation' }).click()
  // WebKit can scroll the page to press a button, so the target is measured after.
  let box = (await target.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  assert.equal(await autoplay.getAttribute('data-autoplay'), 'running')
}

/** The logical scroll position of an example's first scroll container. */
function scrollStart(page: Page, title: string) {
  return example(page, title)
    .locator('[data-slot="carousel-content"]')
    .first()
    .evaluate((element) =>
      getComputedStyle(element).direction === 'rtl' ? -element.scrollLeft : element.scrollLeft || element.scrollTop,
    )
}

/** Focuses the scroll container with the keyboard, so it shows its focus ring. */
async function focusViewport(page: Page, title: string) {
  let viewport = example(page, title).locator('[data-slot="carousel-content"]').first()
  await viewport.focus()
  await page.keyboard.press('Tab')
  await page.keyboard.press('Shift+Tab')
  return viewport
}

/**
 * Presses a carousel button and records each scroll position, and the
 * behavior the carousel asked scrollTo() for, until the scroll has reached
 * the next slide, `step` pixels on, and stayed there for a moment. A busy
 * engine can pause a smooth scroll for longer than any quiet period, so the
 * end is the position, with ten seconds at most.
 */
function pressAndRecord(button: ReturnType<Page['locator']>, step: number) {
  return button.evaluate(async (element: HTMLElement, distance: number) => {
    let viewport = element
      .closest('[data-slot="carousel"]')!
      .querySelector<HTMLElement>('[data-slot="carousel-content"]')!
    let start = viewport.scrollLeft
    let target = start + distance
    let seen: number[] = []
    let behaviors: string[] = []
    let scrollTo = viewport.scrollTo.bind(viewport)
    viewport.scrollTo = ((options: ScrollToOptions) => {
      behaviors.push(options.behavior ?? 'auto')
      scrollTo(options)
    }) as typeof viewport.scrollTo
    let stop = new AbortController()
    let done = new Promise<void>((resolve) => {
      let limit = setTimeout(resolve, 10_000)
      let arrived: ReturnType<typeof setTimeout> | undefined
      viewport.addEventListener(
        'scroll',
        () => {
          seen.push(viewport.scrollLeft)
          clearTimeout(arrived)
          if (Math.abs(viewport.scrollLeft - target) >= 1) return
          arrived = setTimeout(() => {
            clearTimeout(limit)
            resolve()
          }, 300)
        },
        { signal: stop.signal },
      )
    })
    element.click()
    await done
    stop.abort()
    delete (viewport as { scrollTo?: unknown }).scrollTo
    return { start, seen, behaviors }
  }, step)
}

describe('Carousel examples', () => {
  it('hydrate without errors and pass the axe-core WCAG checks before and after, in both themes', async (t) => {
    let { page, server, newPage, errors } = await open(t)

    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme })
      assert.deepEqual(await findAccessibilityViolations(page), [], colorScheme)
    }
    assert.deepEqual(errors, [])
    assert.equal(await page.locator('[data-slot="carousel"]:not([data-ready])').count(), 1, 'only the static one')

    // axe needs JavaScript in the page, so the page's own modules are blocked instead: it never hydrates.
    let unhydrated = await newPage('unhydrated')
    await unhydrated.route(
      (url) => url.pathname.startsWith('/assets/') && !url.pathname.endsWith('.css'),
      (route) => route.abort(),
    )
    await unhydrated.goto(server.baseUrl)
    assert.equal(await unhydrated.locator('[data-slot="carousel"][data-ready]').count(), 0)
    assert.deepEqual(await findAccessibilityViolations(unhydrated), [], 'before hydration')
  })

  it('name the carousel, each slide by its position, and the buttons', async (t) => {
    let { page } = await open(t)
    let basic = carouselIn(page, 'Basic')

    assert.equal(await basic.getAttribute('role'), 'region')
    assert.equal(await basic.getAttribute('aria-roledescription'), 'carousel')
    assert.equal(await basic.getAttribute('aria-label'), 'Numbers')
    assert.deepEqual(
      await basic
        .locator('[data-slot="carousel-item"]')
        .evaluateAll((items) =>
          items.map((item) => [item.getAttribute('role'), item.getAttribute('aria-roledescription'), item.ariaLabel]),
        ),
      [1, 2, 3, 4, 5].map((position) => ['group', 'slide', `${position} of 5`]),
    )
    assert.equal(await basic.getByRole('button', { name: 'Previous slide' }).count(), 1)
    assert.equal(await basic.getByRole('button', { name: 'Next slide' }).count(), 1)
  })

  it('scroll natively without JavaScript, with a scrollbar and disabled buttons', async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    // A page without JavaScript never answers the watchdog's checks.
    let unhydrated = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await unhydrated.goto('/')

    let basic = carouselIn(unhydrated, 'Basic')
    assert.equal(await basic.getByRole('button', { name: 'Next slide' }).isDisabled(), true)
    let viewport = basic.locator('[data-slot="carousel-content"]')
    assert.deepEqual(
      await viewport.evaluate((element) => [
        getComputedStyle(element).overflowX,
        getComputedStyle(element).scrollbarWidth === getComputedStyle(document.body).scrollbarWidth,
      ]),
      ['auto', true],
    )

    // The keyboard scrolls the focused container, and snapping stops at the next slide.
    await viewport.focus()
    await unhydrated.keyboard.press('ArrowRight')
    let width = await viewport.evaluate((element) => element.clientWidth)
    await eventually(
      () => viewport.evaluate((element, slide) => element.scrollLeft > slide / 2, width),
      async () => `never scrolled, scrollLeft ${await viewport.evaluate((element) => element.scrollLeft)}`,
    )
  })

  it('stay native and unhydrated where the page renders them outside a client entry', async (t) => {
    let { page } = await open(t)
    let staticCarousel = carouselIn(page, 'Without JavaScript')

    assert.equal(await staticCarousel.getAttribute('data-ready'), null)
    assert.equal(await staticCarousel.getByRole('button', { name: 'Next slide' }).isDisabled(), true)
  })

  it('move one slide with the buttons and the arrow keys, and announce each change once', async (t) => {
    let { page } = await open(t)
    let api = example(page, 'API')
    let count = api.locator('[data-carousel-count]')
    let status = api.locator('[data-slot="carousel-status"]')

    await api.getByRole('button', { name: 'Next slide' }).click()
    await waitForSelected(page, 'API', 1)
    assert.equal(await count.innerText(), 'Slide 2 of 5')
    await eventually(
      async () => (await status.textContent()) === 'Slide 2 of 5',
      async () => `status: ${await status.textContent()}`,
    )

    await focusViewport(page, 'API')
    await page.keyboard.press('ArrowRight')
    await waitForSelected(page, 'API', 2)
    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('ArrowLeft')
    await waitForSelected(page, 'API', 0)
    assert.equal(await count.innerText(), 'Slide 1 of 5')

    // At the last slide, Next stays focusable and keeps focus.
    let next = api.getByRole('button', { name: 'Next slide' })
    for (let index = 1; index < 5; index++) {
      await next.click()
      await waitForSelected(page, 'API', index)
    }
    assert.equal(await count.innerText(), 'Slide 5 of 5')
    assert.equal(await next.getAttribute('aria-disabled'), 'true')
    await next.focus()
    await next.click({ force: true })
    assert.equal(await next.evaluate((element) => element === document.activeElement), true)
  })

  it('keep two instances apart', async (t) => {
    let { page } = await open(t)
    let light = page.locator('[data-panel="light"]')
    let dark = page.locator('[data-panel="dark"]')

    await light.getByRole('button', { name: 'Next slide' }).first().click()
    await eventually(
      async () => (await light.locator('[data-carousel-count]').innerText()) === 'Slide 2 of 5',
      'the light carousel never moved',
    )
    assert.equal(await dark.locator('[data-carousel-count]').innerText(), 'Slide 1 of 5')
    assert.equal(await example(page, 'API').locator('[data-carousel-count]').innerText(), 'Slide 1 of 5')
  })

  it('leave the arrow keys to a field in a slide, follow Tab into the next slide, and keep links working', async (t) => {
    let { page } = await open(t)
    let invoices = example(page, 'Links and fields')
    let note = invoices.getByRole('textbox', { name: 'Reminder note' }).first()

    await note.click()
    await page.keyboard.press('End')
    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('ArrowLeft')
    await page.keyboard.type('X')
    assert.equal(await note.inputValue(), 'Friendly remindXer')
    await page.keyboard.press('ArrowRight')
    assert.equal(await selected(page, 'Links and fields'), 0)

    // Tab moves on through the link to the next slide's field, which scrolls into view.
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    let second = invoices.getByRole('textbox', { name: 'Reminder note' }).nth(1)
    assert.equal(await second.evaluate((element) => element === document.activeElement), true)
    await waitForSelected(page, 'Links and fields', 1)

    await invoices.getByRole('link', { name: 'Open INV-2042' }).click()
    await eventually(
      async () => page.url().endsWith('#INV-2042'),
      () => `url ${page.url()}`,
    )
  })

  it('drag with a mouse, and keep a click on a link a click', async (t) => {
    let { page } = await open(t)
    let viewport = example(page, 'Basic').locator('[data-slot="carousel-content"]')
    await viewport.scrollIntoViewIfNeeded()
    let box = (await viewport.boundingBox())!
    let y = box.y + box.height / 2

    await page.mouse.move(box.x + box.width - 10, y)
    await page.mouse.down()
    for (let step = 1; step <= 6; step++) await page.mouse.move(box.x + box.width - 10 - step * 20, y)
    assert.equal(await carouselIn(page, 'Basic').getAttribute('data-dragging'), 'true')
    await page.mouse.up()
    await waitForSelected(page, 'Basic', 1)
    await eventually(
      async () => Math.abs((await scrollStart(page, 'Basic')) - (box.width + 16)) < 1,
      async () => `scroll ${await scrollStart(page, 'Basic')}`,
    )
    assert.equal(await carouselIn(page, 'Basic').getAttribute('data-dragging'), null)

    // A drag that starts on a link doesn't follow it; a plain click does.
    let invoices = example(page, 'Links and fields')
    let link = invoices.getByRole('link', { name: 'Open INV-2041' })
    await link.scrollIntoViewIfNeeded()
    let linkBox = (await link.boundingBox())!
    await page.mouse.move(linkBox.x + linkBox.width - 2, linkBox.y + linkBox.height / 2)
    await page.mouse.down()
    for (let step = 1; step <= 6; step++) {
      await page.mouse.move(linkBox.x + linkBox.width - 2 - step * 25, linkBox.y + linkBox.height / 2)
    }
    await page.mouse.up()
    await waitForSelected(page, 'Links and fields', 1)
    assert.equal(page.url().includes('#INV-2041'), false)
    await invoices.getByRole('link', { name: 'Open INV-2042' }).click()
    await eventually(
      async () => page.url().endsWith('#INV-2042'),
      () => `url ${page.url()}`,
    )
  })

  it('scroll by touch or wheel, and select the slide the scroll snaps to', async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference' })
    let viewport = example(page, 'Loop').locator('[data-slot="carousel-content"]')
    await viewport.scrollIntoViewIfNeeded()
    let box = (await viewport.boundingBox())!
    let y = Math.round(box.y + box.height / 2)

    if (engine(page) === 'chromium') {
      // A finger's swipe, as Chromium's input pipeline delivers it.
      let session = await page.context().newCDPSession(page)
      let touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', x: number) =>
        session.send('Input.dispatchTouchEvent', {
          type,
          touchPoints: type === 'touchEnd' ? [] : [{ x: Math.round(x), y }],
        })
      await touch('touchStart', box.x + box.width - 20)
      for (let step = 1; step <= 8; step++) await touch('touchMove', box.x + box.width - 20 - step * 20)
      // The finger rests before it lifts, so moves that reach Chromium close together can't fling
      // the swipe past the next snap (#709). The test asks for 100ms, under Carousel's 150ms settle
      // fallback, but a busy runner can fire the timer later. Then the fallback may select and announce
      // Slide 2 while the finger still rests, before the release. The checks below read only the
      // settled slide and status, so they hold in either order. #722's trace shows the usual order:
      // release, the scroll settles at the second snap, then "Slide 2 of 5".
      // https://github.com/janhesters/remixcn/pull/722#issuecomment-7457809140
      await new Promise((resolve) => setTimeout(resolve, 100))
      await touch('touchEnd', box.x + 20)
    } else {
      // Playwright drives real touch only in Chromium. A sideways wheel scrolls the same way.
      await page.mouse.move(box.x + box.width / 2, y)
      await page.mouse.wheel(box.width * 0.6, 0)
    }

    await waitForSelected(page, 'Loop', 1)
    let status = example(page, 'Loop').locator('[data-slot="carousel-status"]')
    await eventually(
      async () => (await status.textContent()) === 'Slide 2 of 5',
      async () => `status: ${await status.textContent()}`,
    )
  })

  it('loop from the last slide to the first', async (t) => {
    let { page } = await open(t)
    let loop = carouselIn(page, 'Loop')

    assert.equal(await loop.getByRole('button', { name: 'Previous slide' }).getAttribute('aria-disabled'), null)
    await loop.getByRole('button', { name: 'Previous slide' }).click()
    await waitForSelected(page, 'Loop', 4)
    await loop.getByRole('button', { name: 'Next slide' }).click()
    await waitForSelected(page, 'Loop', 0)
  })

  it('take Up and Down in a column, beside Left and Right', async (t) => {
    let { page } = await open(t)

    await focusViewport(page, 'Orientation')
    await page.keyboard.press('ArrowDown')
    await waitForSelected(page, 'Orientation', 1)
    await page.keyboard.press('ArrowUp')
    await waitForSelected(page, 'Orientation', 0)
    await page.keyboard.press('ArrowRight')
    await waitForSelected(page, 'Orientation', 1)
    await page.keyboard.press('ArrowLeft')
    await waitForSelected(page, 'Orientation', 0)

    let next = carouselIn(page, 'Orientation').getByRole('button', { name: 'Next slide' })
    let viewport = example(page, 'Orientation').locator('[data-slot="carousel-content"]')
    let [button, content] = [(await next.boundingBox())!, (await viewport.boundingBox())!]
    assert.ok(button.y > content.y + content.height, 'Next sits below the slides')

    // Each slide and its card are where shadcn's are: 266px show, a slide every 135px, 116px cards.
    let cards = await viewport.evaluate((element) => {
      let top = element.getBoundingClientRect().top
      return [...element.querySelectorAll('[data-slot="card"]')].slice(0, 2).map((card) => {
        let box = card.getBoundingClientRect()
        return [Math.round(box.top - top), box.height]
      })
    })
    assert.equal(Math.round(content.height), 266)
    assert.deepEqual(
      cards.map(([top]) => top),
      [4, 139],
    )
    assert.ok(
      cards.every(([, height]) => Math.abs(height! - 116) <= 2),
      `card heights ${JSON.stringify(cards)}`,
    )

    // A press moves the button down, not sideways.
    await page.mouse.move(button.x + button.width / 2, button.y + button.height / 2)
    await page.mouse.down()
    await eventually(
      async () => {
        let pressed = (await next.boundingBox())!
        return Math.abs(pressed.x - button.x) < 0.01 && Math.abs(pressed.y - button.y - 1) < 0.01
      },
      async () => `pressed at ${JSON.stringify(await next.boundingBox())}, at rest ${JSON.stringify(button)}`,
    )
    await page.mouse.up()
  })

  it('swap the buttons, the keys and the chevrons in right-to-left text', async (t) => {
    let { page } = await open(t)
    let rtl = carouselIn(page, 'من اليمين إلى اليسار')
    let viewport = rtl.locator('[data-slot="carousel-content"]')
    let next = rtl.getByRole('button', { name: 'الشريحة التالية' })
    let previous = rtl.getByRole('button', { name: 'الشريحة السابقة' })

    let [nextBox, previousBox, contentBox] = [
      (await next.boundingBox())!,
      (await previous.boundingBox())!,
      (await viewport.boundingBox())!,
    ]
    assert.ok(nextBox.x < contentBox.x, 'Next sits on the left')
    assert.ok(previousBox.x > contentBox.x + contentBox.width, 'Previous sits on the right')
    assert.equal(
      await next.locator('svg').evaluate((element) => getComputedStyle(element).transform),
      'matrix(-1, 0, 0, 1, 0, 0)',
    )

    await focusViewport(page, 'من اليمين إلى اليسار')
    await page.keyboard.press('ArrowLeft')
    await waitForSelected(page, 'من اليمين إلى اليسار', 1)
    assert.ok((await viewport.evaluate((element) => element.scrollLeft)) < 0)
    assert.equal(await rtl.locator('[data-slot="carousel-item"]').first().getAttribute('aria-label'), '١ من ٥')
  })
})

describe('Carousel autoplay', () => {
  it('rotates on its own, stops after a hover, waits for focus, and starts and stops with the toggle', async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference', clock: true })
    let autoplay = carouselIn(page, 'Autoplay')

    assert.equal(await autoplay.getAttribute('data-autoplay'), 'running')
    await page.clock.runFor(2100)
    await waitForSelected(page, 'Autoplay', 1)
    // Automatic changes aren't announced.
    assert.equal(await autoplay.locator('[data-slot="carousel-status"]').textContent(), '')

    await autoplay.locator('[data-slot="carousel-item"]').nth(1).hover()
    await eventually(async () => (await autoplay.getAttribute('data-autoplay')) === 'paused', 'hover never paused it')
    await page.clock.runFor(5000)
    assert.equal(await selected(page, 'Autoplay'), 1)
    await page.mouse.move(0, 0)
    await eventually(
      async () => (await autoplay.getAttribute('data-autoplay')) === 'stopped',
      'the hover never stopped it',
    )
    await page.clock.runFor(5000)
    assert.equal(await selected(page, 'Autoplay'), 1)

    // Started again with the mouse, it runs on after the mouse leaves.
    await autoplay.getByRole('button', { name: 'Start slide rotation' }).click()
    await page.mouse.move(0, 0)
    assert.equal(await autoplay.getAttribute('data-autoplay'), 'running')

    // Focus holds it only while it's inside.
    let toggle = autoplay.getByRole('button', { name: 'Stop slide rotation' })
    await autoplay.getByRole('button', { name: 'Next slide' }).focus()
    assert.equal(await autoplay.getAttribute('data-autoplay'), 'paused')
    await page.evaluate(() => (document.activeElement as HTMLElement).blur())
    await eventually(
      async () => (await autoplay.getAttribute('data-autoplay')) === 'running',
      'never went on after focus',
    )
    await toggle.focus()
    assert.equal(await autoplay.getAttribute('data-autoplay'), 'paused')
    await page.keyboard.press('Enter')
    assert.equal(await autoplay.getAttribute('data-autoplay'), 'stopped')
    assert.equal(await autoplay.getByRole('button', { name: 'Start slide rotation' }).count(), 1)
    await page.clock.runFor(5000)
    assert.equal(await selected(page, 'Autoplay'), 1)
  })

  it('stays silent when the page runs its timers before the smooth scroll has moved', async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference', clock: 'paused' })
    let autoplay = carouselIn(page, 'Autoplay')
    let step = await slideStep(page, 'Autoplay')
    await record(autoplay)

    // One runFor fires the rotation and, in the same moment, every timer of the
    // second after it. A test whose clock got a second ahead on a busy machine
    // ran them in this order, while the engine's smooth scroll hadn't moved yet.
    await page.clock.runFor(3100)
    await eventually(async () => (await recorded(autoplay)).scrollEnds.length > 0, 'the scroll never ended')

    let { selections, announcements, scrollEnds } = await recorded(autoplay)
    assert.ok(Math.abs((scrollEnds[0] ?? 0) - step) < 1, `the scroll ended at ${scrollEnds[0]}, not ${step}`)
    assert.deepEqual(selections, [[1, 'autoplay']], `selections ${JSON.stringify(selections)}`)
    assert.deepEqual(announcements, [], `announcements ${JSON.stringify(announcements)}`)
  })

  it('announces the slide a wheel takes it to while it scrolls on its own', async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference', clock: 'paused' })
    let autoplay = carouselIn(page, 'Autoplay')
    let viewport = example(page, 'Autoplay').locator('[data-slot="carousel-content"]')
    let step = await slideStep(page, 'Autoplay')
    await viewport.scrollIntoViewIfNeeded()
    let box = (await viewport.boundingBox())!
    await rotateOnWheel(page, viewport)
    await record(autoplay)

    // The rotation starts its smooth scroll to slide 2 as a wheel turns it
    // back. The page's timers then run on, so a wheel that moved nothing settles.
    await page.mouse.wheel(-box.width, 0)
    await page.clock.runFor(500)

    // Engines differ in whether their smooth scroll goes on after a wheel:
    // Chromium's ends on slide 2, Firefox's on slide 1, and WebKit's on either.
    // The carousel announces the slide it rests on, which is the user's now.
    await eventually(
      async () => {
        let index = await selected(page, 'Autoplay')
        return (await recorded(autoplay)).announcements.at(-1) === `Slide ${index + 1} of 5`
      },
      async () => `never announced the selected slide: ${JSON.stringify(await recorded(autoplay))}`,
    )

    let { selections, wheels } = await recorded(autoplay)
    assert.ok((wheels[0] ?? step) < step - 1, `the wheel came at ${wheels[0]}, after the scroll arrived`)
    // Only the rotation's own selection is automatic; the wheel made the rest the user's.
    assert.deepEqual(selections[0], [1, 'autoplay'])
    assert.ok(
      selections.slice(1).every(([, reason]) => reason === 'user'),
      `selections ${JSON.stringify(selections)}`,
    )
  })

  it('stays silent through a swipe that scrolls the page, and one a slide cancels', async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference', clock: 'paused' })
    // Touch input runs through Chromium's DevTools protocol only. The browser
    // tests cover these swipes, and wheels, in every engine.
    if (engine(page) !== 'chromium') return
    let autoplay = carouselIn(page, 'Autoplay')
    let viewport = example(page, 'Autoplay').locator('[data-slot="carousel-content"]')
    let step = await slideStep(page, 'Autoplay')
    let middle = async () => {
      let box = (await viewport.boundingBox())!
      return { x: box.x + box.width / 2, y: box.y + box.height * 0.8 }
    }
    let pageScroll = () => page.evaluate(() => window.scrollY)
    await viewport.scrollIntoViewIfNeeded()
    await record(autoplay)

    // While the first rotation scrolls, a finger moves up and scrolls the page.
    let before = await pageScroll()
    await recordPage(page)
    let { x, y } = await middle()
    await page.clock.runFor(2010)
    await swipe(page, { x, y }, { x, y: y - 60 })
    await eventually(async () => (await recorded(autoplay)).scrollEnds.length > 0, 'the first rotation never ended')
    // The page can fling on after the finger lifts, and the carousel's own
    // scrollend can come in the middle of that fling, so the test waits for
    // the document's. In traces of this case (#97), Chromium sent a touch that
    // landed after the carousel's scrollend but before the document's with
    // cancelable false: it stopped the fling there, and a slide couldn't cancel
    // its moves. A touch after the document's scrollend could be cancelled, so
    // the second swipe starts on a page at rest.
    await eventually(
      async () => (await recordedPage(page)).scrollEnds.some((end) => end > before),
      async () => `the page never stopped scrolling: ${JSON.stringify(await recordedPage(page))}`,
    )
    assert.ok((await pageScroll()) > before, 'the page never scrolled')
    let firstSwipe = (await recorded(autoplay)).touches
    assert.ok((firstSwipe[0] ?? step) < step - 1, `the swipe came at ${firstSwipe[0]}, after the rotation arrived`)

    // While the second one scrolls, a slide cancels a swipe back along the carousel.
    await autoplay.locator('[data-slot="carousel-item"]').evaluateAll((items) => {
      let cancels: boolean[] = ((window as Window & { cancels?: boolean[] }).cancels = [])
      for (let item of items) {
        let cancel = (event: Event) => {
          event.preventDefault()
          cancels.push(event.defaultPrevented)
        }
        item.addEventListener('touchmove', cancel, { passive: false })
      }
    })
    // The first swipe stopped the rotation, so the toggle starts it again.
    assert.equal(await autoplay.getAttribute('data-autoplay'), 'stopped')
    await autoplay.getByRole('button', { name: 'Start slide rotation' }).click()
    before = await pageScroll()
    let settled = (await recordedPage(page)).scrolls.length
    ;({ x, y } = await middle())
    await page.clock.runFor(2010)
    await swipe(page, { x: x - 40, y }, { x: x + 40, y })
    await eventually(async () => (await recorded(autoplay)).scrollEnds.length > 1, 'the second rotation never ended')
    let cancels = await page.evaluate(() => (window as Window & { cancels?: boolean[] }).cancels!)
    assert.ok(
      cancels.length > 0 && cancels.every(Boolean),
      `a slide could not cancel the swipe: ${JSON.stringify(cancels)}`,
    )
    // Every scroll the page records from the start of the swipe stays at its
    // start, so a page that moves and comes back fails too.
    let pageScrolls = (await recordedPage(page)).scrolls.slice(settled)
    let now = await pageScroll()
    assert.ok(
      [...pageScrolls, now].every((scrollY) => scrollY === before),
      `the cancelled swipe scrolled the page from ${before} through ${JSON.stringify(pageScrolls)} to ${now}`,
    )

    let { selections, announcements, scrollEnds, touches } = await recorded(autoplay)
    let cancelled = touches[firstSwipe.length]
    assert.ok((cancelled ?? 2 * step) < 2 * step - 1, `the swipe came at ${cancelled}, after the rotation arrived`)
    assert.ok(Math.abs((scrollEnds.at(-1) ?? 0) - 2 * step) < 1, `the rotation ended at ${scrollEnds.at(-1)}`)
    assert.deepEqual(
      selections,
      [
        [1, 'autoplay'],
        [2, 'autoplay'],
      ],
      `selections ${JSON.stringify(selections)}`,
    )
    assert.deepEqual(announcements, [], `announcements ${JSON.stringify(announcements)}`)
  })

  for (let { name, overflow, width, scrolls } of [
    { name: 'a wheel that scrolls a scroll container in a slide', overflow: 'auto', width: '800px', scrolls: true },
    {
      name: 'a wheel over a contained box in a slide whose content fits',
      overflow: 'auto',
      width: '80px',
      scrolls: false,
    },
    {
      name: 'a wheel over a contained box in a slide that hides its overflow',
      overflow: 'hidden',
      width: '800px',
      scrolls: false,
    },
  ]) {
    it(`stays silent through ${name}`, async (t) => {
      let { page } = await open(t, { reducedMotion: 'no-preference', clock: 'paused' })
      let autoplay = carouselIn(page, 'Autoplay')
      let viewport = example(page, 'Autoplay').locator('[data-slot="carousel-content"]')
      let step = await slideStep(page, 'Autoplay')
      // A strip in the first slide that contains its gestures, such as a code block.
      await autoplay
        .locator('[data-slot="carousel-item"]')
        .first()
        .evaluate(
          (item, { overflow, width }) => {
            let strip = document.createElement('div')
            strip.setAttribute('data-test-strip', '')
            strip.style.cssText = `width: 100%; height: 80px; overflow-x: ${overflow}; overscroll-behavior-x: contain`
            let content = document.createElement('div')
            content.textContent = 'A line'
            content.style.cssText = `width: ${width}; height: 60px`
            strip.append(content)
            item.append(strip)
          },
          { overflow, width },
        )
      let strip = autoplay.locator('[data-test-strip]')
      let stripScroll = () => strip.evaluate((element) => element.scrollLeft)
      await viewport.scrollIntoViewIfNeeded()
      await rotateOnWheel(page, strip)
      await record(autoplay)

      // A wheel over the strip, while the rotation scrolls.
      await page.mouse.wheel(100, 0)
      await eventually(async () => (await recorded(autoplay)).scrollEnds.length > 0, 'the rotation never ended')
      let { wheels } = await recorded(autoplay)
      assert.ok((wheels[0] ?? step) < step - 1, `the wheel came at ${wheels[0]}, after the rotation arrived`)

      // Chromium keeps the wheel in the strip, as the CSS Overscroll spec says,
      // and so does WebKit, except that it sometimes gives it to the running
      // rotation instead. Playwright's Firefox passes it on past a contained
      // box that can't scroll. A wheel given to the carousel moves it on past
      // the rotation's target: the user's change, announced where it rests.
      let { selections, announcements, scrollEnds } = await recorded(autoplay)
      let rest = scrollEnds.at(-1) ?? 0
      let passedOn = engine(page) === 'firefox' ? !scrolls : engine(page) === 'webkit' && rest > step + 1
      if (passedOn) {
        assert.ok(rest > step + 1, `the wheel never moved the carousel past ${step}, it rests at ${rest}`)
        assert.equal(announcements.at(-1), `Slide ${(await selected(page, 'Autoplay')) + 1} of 5`)
        assert.deepEqual(selections[0], [1, 'autoplay'])
        assert.ok(
          selections.slice(1).every(([, reason]) => reason === 'user'),
          `selections ${JSON.stringify(selections)}`,
        )
        return
      }
      // WebKit may scroll the strip after the rotation ended.
      if (scrolls) await eventually(async () => (await stripScroll()) > 0, 'the strip never scrolled')
      else assert.equal(await stripScroll(), 0)
      assert.ok(Math.abs(rest - step) < 1, `the rotation ended at ${rest}`)
      assert.deepEqual(selections, [[1, 'autoplay']], `selections ${JSON.stringify(selections)}`)
      assert.deepEqual(announcements, [], `announcements ${JSON.stringify(announcements)}`)
    })
  }

  it('never runs with reduced motion', async (t) => {
    let { page } = await open(t, { clock: true })
    let autoplay = carouselIn(page, 'Autoplay')

    assert.equal(await autoplay.getAttribute('data-autoplay'), 'paused')
    await page.clock.runFor(10_000)
    assert.equal(await selected(page, 'Autoplay'), 0)

    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await eventually(async () => (await autoplay.getAttribute('data-autoplay')) === 'running', 'never started')
  })
})

describe('Carousel styles', () => {
  it('show a focus ring on the scroll container and the buttons, also in forced colors', async (t) => {
    let { page } = await open(t)
    let viewport = await focusViewport(page, 'Basic')
    let ring = () =>
      viewport.evaluate((element) => [getComputedStyle(element).outlineStyle, getComputedStyle(element).outlineWidth])

    assert.deepEqual(await ring(), ['solid', '2px'])
    await page.emulateMedia({ forcedColors: 'active' })
    assert.deepEqual(await ring(), ['solid', '2px'])
    let next = carouselIn(page, 'Basic').getByRole('button', { name: 'Next slide' })
    assert.equal(await next.evaluate((element) => getComputedStyle(element).borderTopStyle), 'solid')
  })

  it('jump with reduced motion, and scroll smoothly otherwise', async (t) => {
    let { page } = await open(t, { reducedMotion: 'no-preference' })
    let next = carouselIn(page, 'Basic').getByRole('button', { name: 'Next slide' })
    let step =
      (await example(page, 'Basic')
        .locator('[data-slot="carousel-item"]')
        .first()
        .evaluate((element) => element.getBoundingClientRect().width)) + 16

    // The carousel asks for a smooth scroll. How many frames it takes is the engine's business.
    let smooth = await pressAndRecord(next, step)
    let target = smooth.start + step
    assert.deepEqual(smooth.behaviors, ['smooth'])
    assert.ok(Math.abs((smooth.seen.at(-1) ?? 0) - target) < 1, `smooth ends at ${smooth.seen.at(-1)}`)

    // With reduced motion, the next press lands on the following slide at once. WebKit applies
    // the emulated preference at its next rendering step, so wait until the page sees it.
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.waitForFunction(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
    let jump = await pressAndRecord(next, step)
    assert.deepEqual(jump.behaviors, ['instant'])
    assert.ok(jump.seen.length > 0, 'the jump never scrolled')
    assert.ok(
      jump.seen.every((position) => Math.abs(position - (jump.start + step)) < 1),
      `jump: ${jump.start} then ${jump.seen.join(', ')}`,
    )
  })

  it('keep the arrows beside the slides on a phone while the room around them fits both, and move them below otherwise', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 390, height: 844 })
    // The docs' previews leave 2.5rem beside an example: 230px stay at 360px wide, 190px at 320px.
    let layout = async (title: string, room: number, fontSize = '') => {
      await page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)
      let figure = example(page, title)
      await figure.evaluate((element, width) => {
        Object.assign(element.style, { boxSizing: 'content-box', width: `${width}px`, padding: '2.5rem' })
        element.scrollIntoView({ block: 'center' })
      }, room)
      return figure.evaluate((element) => {
        let frame = element.getBoundingClientRect()
        let view = element.querySelector('[data-slot="carousel-content"]')!.getBoundingClientRect()
        let arrows = [...element.querySelectorAll<HTMLElement>('[data-slot="carousel"] > button[data-orientation]')]
        if (arrows.length !== 2) throw new Error(`${arrows.length} arrows`)
        let boxes = arrows.map((arrow) => arrow.getBoundingClientRect())
        // The focus outline is 2px wide, 2px off the button.
        let fits = boxes.every((box) => box.left - 4 >= frame.left && box.right + 4 <= frame.right)
        let beside = boxes.every((box) => box.right <= view.left || box.left >= view.right)
        let below = boxes.every((box) => box.top >= view.bottom)
        // One pixel inside each edge of the round buttons, and their middle.
        let pressable = arrows.every((arrow, index) => {
          let { left, top, width, height } = boxes[index]!
          return [
            [0.5, 0.5],
            [1 / width, 0.5],
            [1 - 1 / width, 0.5],
            [0.5, 1 / height],
            [0.5, 1 - 1 / height],
          ].every(([x, y]) => arrow.contains(document.elementFromPoint(left + x! * width, top + y! * height)))
        })
        return { arrows: beside ? 'beside' : below ? 'below' : 'over', view: view.width, fits, pressable }
      })
    }
    let rtl = 'من اليمين إلى اليسار'

    for (let title of ['Basic', 'Sizes', 'Spacing', 'Loop', rtl]) {
      for (let room of [284, 260, 230, 220])
        assert.deepEqual(
          await layout(title, room),
          { arrows: 'beside', view: 192, fits: true, pressable: true },
          `${title}, ${room}px`,
        )
      assert.deepEqual(
        await layout(title, 190),
        { arrows: 'below', view: 190, fits: true, pressable: true },
        `${title}, 190px`,
      )
    }
    // Their slides are smaller, so the arrows fit beside them in less room.
    for (let title of ['API', 'Autoplay']) {
      for (let room of [260, 230, 190])
        assert.deepEqual(
          await layout(title, room),
          { arrows: 'beside', view: 160, fits: true, pressable: true },
          `${title}, ${room}px`,
        )
      assert.deepEqual(
        await layout(title, 170),
        { arrows: 'below', view: 160, fits: true, pressable: true },
        `${title}, 170px`,
      )
    }
    for (let title of ['Basic', 'API', rtl])
      assert.equal((await layout(title, 260, '32px')).arrows, 'below', `${title}, text at 200%`)
  })

  it('give a column all the room of a phone, up to 20rem, with its arrows and their focus outline inside', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 390, height: 844 })
    let column = example(page, 'Orientation')
    // The docs' previews leave 260px at 390px wide, 190px at 320px, and 142px there with text at 200%.
    let layout = async (room: number, fontSize = '') => {
      await page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)
      return column.evaluate((element, width) => {
        Object.assign(element.style, { boxSizing: 'content-box', width: `${width}px`, padding: '2.5rem' })
        let frame = element.getBoundingClientRect()
        let root = element.querySelector('[data-slot="carousel"]')!
        let view = root.querySelector('[data-slot="carousel-content"]')!.getBoundingClientRect()
        let card = root.querySelector('[data-slot="card"]')!.getBoundingClientRect()
        let [previous, next] = [...root.querySelectorAll(':scope > button')].map((arrow) =>
          arrow.getBoundingClientRect(),
        )
        // The focus outline is 2px wide, 2px off the button.
        let fits = [previous!, next!].every(
          (box) =>
            box.left - 4 >= frame.left &&
            box.right + 4 <= frame.right &&
            box.top - 4 >= frame.top &&
            box.bottom + 4 <= frame.bottom,
        )
        let around = previous!.bottom + 4 <= view.top && next!.top - 4 >= view.bottom
        return { view: view.width, card: card.width, fits, around }
      }, room)
    }

    assert.deepEqual(await layout(260), { view: 260, card: 252, fits: true, around: true }, '260px')
    assert.deepEqual(await layout(190), { view: 190, card: 182, fits: true, around: true }, '190px')
    assert.deepEqual(await layout(142, '32px'), { view: 142, card: 126, fits: true, around: true }, 'text at 200%')
    await page.setViewportSize({ width: 1280, height: 800 })
    assert.deepEqual(await layout(400), { view: 320, card: 312, fits: true, around: true }, '400px')
  })

  it('reflow to a 320px wide viewport without scrolling sideways, also with text at 200%', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 640 })

    for (let fontSize of ['', '32px']) {
      for (let colorScheme of ['light', 'dark'] as const) {
        await page.emulateMedia({ colorScheme })
        await page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)

        let width = await page.evaluate(() => document.documentElement.scrollWidth)
        assert.equal(width, 320, `${colorScheme}, root font size ${fontSize || 'default'}: ${width}px`)
      }
    }
  })
})
