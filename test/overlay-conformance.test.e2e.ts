// The overlay contracts every family keeps, checked with the same browser assertions in one table (#964), so a
// change to a shared helper, such as layer.ts, focus-scope.ts, modal.ts or portal.tsx, that fixes one overlay and
// breaks another fails here. Each family runs the cases its contract supports, on the example its own end-to-end
// file already drives, with real keyboard and pointer input in Chromium, Firefox and WebKit.
//
// Adapts the case structure of Remix's packages/ui/src/overlay-conformance.test.tsx at commit
// 9681e82041a42e0b455ea6e3611fa39aa5efe85e: one overlay record per family, and the cases for names and
// accessibility, focus entry and return, outside press, topmost Escape, modal shielding and the scroll lock.
// Remix: MIT License, Copyright (c) 2025 Shopify Inc.
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import * as assert from 'remix/assert'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createComboboxExamples } from './fixtures/combobox/server.tsx'
import { createDialogExamples } from './fixtures/dialog/server.tsx'
import { createDrawerExamples } from './fixtures/drawer/server.tsx'
import { createMenuExamples } from './fixtures/menus/server.tsx'
import { createOverlayExamples } from './fixtures/overlays/server.tsx'
import { createSelectExamples } from './fixtures/select/server.tsx'
import { phase, probe } from './phases.ts'
import { serveExamples } from './serve-examples.ts'
import type { Examples } from './serve-examples.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#655).
const it = probe('overlay-conformance')

interface Fixture {
  name: string
  create: () => Promise<Examples>
}

const fixtures = {
  dialog: { name: 'dialog', create: createDialogExamples },
  drawer: { name: 'drawer', create: createDrawerExamples },
  overlays: { name: 'overlay', create: createOverlayExamples },
  menus: { name: 'menu', create: createMenuExamples },
  select: { name: 'select', create: createSelectExamples },
  combobox: { name: 'combobox', create: createComboboxExamples },
} satisfies Record<string, Fixture>

type Role =
  'button' | 'link' | 'textbox' | 'combobox' | 'dialog' | 'alertdialog' | 'menu' | 'menuitem' | 'listbox' | 'tooltip'

/** An element found by its role and accessible name, or by a selector where it has no role. */
type Target = { role: Role; name: string } | { selector: string }

/** A stop of the Tab order, found in the open popup or in the page around it. */
type Stop = Target & { in: 'popup' | 'page' }

interface Overlay {
  /** The family and the variant, as the tests name it. */
  name: string
  fixture: Fixture
  /** The example that holds the trigger, as a selector. Its heading is where the keyboard starts. */
  example: string
  trigger: Target
  /** The key that opens the popup from its focused trigger, or null where keyboard focus alone opens it. */
  key: 'Enter' | 'ArrowDown' | null
  popup: Target
  /**
   * Where focus is while the popup is open: inside it, or still on the trigger, which then names the highlighted
   * item with aria-activedescendant (`descendant`) or nothing (`trigger`).
   */
  focus: 'inside' | 'descendant' | 'trigger'
  /**
   * How the trigger tells assistive technology about the popup: aria-expanded with aria-controls, aria-describedby,
   * or nothing, as a hover card's link, whose card only repeats what the link leads to.
   */
  relation: 'expanded' | 'described' | 'none'
  /** What a press outside the popup does. */
  outsidePress: 'closes' | 'stays'
  /** Whether the page waits behind the popup: inert to focus and assistive technology, and still. */
  modal: boolean
  /**
   * Whether Tab keeps focus in the modal popup. A menu or a select closes on Tab and moves on instead, and a modal
   * popover keeps its trigger reachable and doesn't hold Tab yet, so neither claims it.
   */
  trap: boolean
  /**
   * Where the first Tab from the open popup lands, where Tab moves between the popup and the page as if the popup sat
   * at its trigger, though it renders through a portal at the end of the body: from a trigger that kept focus, Tab
   * enters the popup at its first stop, and from the popup, Tab reaches the page's next stop after the trigger. Null
   * where Tab doesn't move across.
   */
  tabAcross: Stop | null
  /** Whether the popup renders where its caller wrote it, inside its example, rather than through a portal. */
  inPlace?: boolean
}

/** A popup that opens another of its family from inside it, for the topmost Escape. */
interface Nested {
  name: string
  overlay: Overlay
  trigger: Target
  /** The key that opens the inner popup from its focused trigger. */
  key: 'Enter' | 'ArrowRight'
  popup: Target
}

const dialog: Overlay = {
  name: 'Dialog',
  fixture: fixtures.dialog,
  example: 'section[aria-labelledby="dialog"] [data-example="Custom close button"]',
  trigger: { role: 'button', name: 'Share' },
  key: 'Enter',
  popup: { role: 'dialog', name: 'Share link' },
  focus: 'inside',
  relation: 'expanded',
  outsidePress: 'closes',
  modal: true,
  trap: true,
  tabAcross: null,
}

const popover: Overlay = {
  name: 'Popover',
  fixture: fixtures.overlays,
  example: '[data-example="popover-form"]',
  trigger: { role: 'button', name: 'Open Popover' },
  key: 'Enter',
  popup: { role: 'dialog', name: 'Dimensions' },
  focus: 'inside',
  relation: 'expanded',
  outsidePress: 'closes',
  modal: false,
  trap: false,
  tabAcross: { in: 'popup', role: 'textbox', name: 'Height' },
}

const drawer: Overlay = {
  name: 'Drawer',
  fixture: fixtures.drawer,
  example: '[data-example="Nested"]',
  trigger: { role: 'button', name: 'Open Drawer' },
  key: 'Enter',
  popup: { role: 'dialog', name: 'Drawer' },
  focus: 'inside',
  relation: 'expanded',
  outsidePress: 'closes',
  modal: true,
  trap: true,
  tabAcross: null,
}

const dropdownMenu: Overlay = {
  name: 'Dropdown Menu',
  fixture: fixtures.menus,
  example: '[data-example="dropdown-parts"]',
  trigger: { role: 'button', name: 'Invoice INV-2041' },
  key: 'Enter',
  popup: { role: 'menu', name: 'Invoice INV-2041' },
  focus: 'inside',
  relation: 'expanded',
  outsidePress: 'closes',
  modal: true,
  trap: false,
  // The menu closes on Tab, and focus goes on to the next example's context menu area.
  tabAcross: { in: 'page', selector: '[data-example="context-basic"] [data-slot="context-menu-trigger"]' },
  inPlace: true,
}

const overlays: Overlay[] = [
  dialog,
  {
    ...dialog,
    name: 'Dialog, not modal',
    example: '[data-example="Not modal"]',
    trigger: { role: 'button', name: 'Keyboard shortcuts' },
    popup: { role: 'dialog', name: 'Keyboard shortcuts' },
    modal: false,
    trap: false,
    // The dialog's one stop is its close button, so Tab goes on to the next example's trigger.
    tabAcross: { in: 'page', role: 'button', name: 'Open from the list' },
  },
  {
    ...dialog,
    name: 'Alert Dialog',
    example: 'section[aria-labelledby="alert-dialog"] [data-example="Basic"]',
    trigger: { role: 'button', name: 'Show Dialog' },
    popup: { role: 'alertdialog', name: 'Are you absolutely sure?' },
    // An alert dialog waits for an answer.
    outsidePress: 'stays',
  },
  {
    ...dialog,
    name: 'Sheet',
    example: 'section[aria-labelledby="sheet"] [data-example="No close button"]',
    trigger: { role: 'button', name: 'Open Sheet' },
    popup: { role: 'dialog', name: 'No Close Button' },
  },
  drawer,
  {
    ...drawer,
    name: 'Drawer, not modal',
    example: '[data-example="Non modal"]',
    trigger: { role: 'button', name: 'Non Modal' },
    popup: { role: 'dialog', name: 'Non Modal Drawer' },
    outsidePress: 'stays',
    modal: false,
    trap: false,
    tabAcross: { in: 'popup', role: 'button', name: 'Close' },
  },
  popover,
  {
    ...popover,
    name: 'Popover, modal',
    example: '[data-example="popover-modal"]',
    trigger: { role: 'button', name: 'Void invoice' },
    popup: { role: 'dialog', name: 'Void INV-0042?' },
    modal: true,
    trap: false,
    tabAcross: null,
  },
  dropdownMenu,
  {
    name: 'Select',
    fixture: fixtures.select,
    example: '[data-example="Basic"]',
    trigger: { role: 'combobox', name: 'Fruit' },
    key: 'ArrowDown',
    popup: { role: 'listbox', name: 'Fruit' },
    focus: 'descendant',
    relation: 'expanded',
    outsidePress: 'closes',
    modal: true,
    trap: false,
    // The list closes on Tab, and focus goes on to the next example's select.
    tabAcross: { in: 'page', selector: '[data-example="Groups"] [role="combobox"][aria-label="Produce"]' },
  },
  {
    name: 'Combobox',
    fixture: fixtures.combobox,
    example: '[data-example="Basic"]',
    trigger: { role: 'combobox', name: 'Framework' },
    key: 'ArrowDown',
    popup: { role: 'listbox', name: 'Framework' },
    focus: 'descendant',
    relation: 'expanded',
    outsidePress: 'closes',
    modal: false,
    trap: false,
    // The list closes on Tab, and focus goes on to the next example's combobox.
    tabAcross: {
      in: 'page',
      selector: '[data-example="Clear button"] [role="combobox"][aria-label="Framework, clearable"]',
    },
  },
  {
    name: 'Hover Card',
    fixture: fixtures.overlays,
    example: '[data-example="hover-card-link"]',
    trigger: { role: 'link', name: '@acme-labs' },
    key: null,
    popup: { selector: '[data-card="hover-card-link"]' },
    focus: 'trigger',
    relation: 'none',
    outsidePress: 'closes',
    modal: false,
    trap: false,
    tabAcross: { in: 'popup', role: 'link', name: 'Open invoices' },
  },
  {
    name: 'Tooltip',
    fixture: fixtures.overlays,
    example: '[data-example="tooltip-basic"]',
    trigger: { role: 'button', name: 'Hover' },
    key: null,
    popup: { role: 'tooltip', name: 'Add to library' },
    focus: 'trigger',
    relation: 'described',
    outsidePress: 'closes',
    modal: false,
    trap: false,
    // Nothing in a tooltip takes focus.
    tabAcross: null,
  },
]

const nested: Nested[] = [
  {
    name: 'Alert Dialog in a Dialog',
    overlay: {
      ...dialog,
      example: 'section[aria-labelledby="alert-dialog"] [data-example="In a dialog"]',
      trigger: { role: 'button', name: 'Open dialog' },
      popup: { role: 'dialog', name: 'Invoice INV-0042' },
    },
    trigger: { role: 'button', name: 'Void invoice' },
    key: 'Enter',
    popup: { role: 'alertdialog', name: 'Void INV-0042?' },
  },
  {
    name: 'Drawer in a Drawer',
    overlay: drawer,
    trigger: { role: 'button', name: 'Open Nested Drawer' },
    key: 'Enter',
    popup: { role: 'dialog', name: 'Nested Drawer' },
  },
  {
    name: 'Popover in a Popover',
    overlay: {
      ...popover,
      example: '[data-example="popover-nested"]',
      trigger: { role: 'button', name: 'Filters' },
      popup: { role: 'dialog', name: 'Filters' },
    },
    trigger: { role: 'button', name: 'Customer' },
    key: 'Enter',
    popup: { role: 'dialog', name: 'Customer' },
  },
  {
    name: 'Dropdown Menu submenu',
    overlay: dropdownMenu,
    trigger: { role: 'menuitem', name: 'Send to' },
    key: 'ArrowRight',
    popup: { role: 'menu', name: 'Send to' },
  },
]

// Pages open with reduced motion, so popups show and hide without a fade.
async function open(t: TestContext, fixture: Fixture) {
  let { page } = await serveExamples(t, fixture.name, fixture.create)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  // Firefox holds load until every client entry hydrated, so wait for the entry's mark instead (agent notes).
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
  phase(t, 'open: hydrated')
  return page
}

type Page = Awaited<ReturnType<typeof open>>
type Locator = ReturnType<Page['locator']>

function find(scope: Page | Locator, target: Target): Locator {
  return 'role' in target
    ? scope.getByRole(target.role, { name: target.name, exact: true })
    : scope.locator(target.selector)
}

const triggerOf = (page: Page, overlay: Overlay) => find(page.locator(overlay.example), overlay.trigger)
const popupOf = (page: Page, overlay: Overlay | Nested) => find(page, overlay.popup)

type Handle = NonNullable<Awaited<ReturnType<Locator['elementHandle']>>>

/**
 * Whether focus is on, or inside, the element. Take a handle for a popup that may close on the way, since a locator
 * waits for the element it no longer finds.
 */
function holdsFocus(element: Locator | Handle): Promise<boolean> {
  let check = (element: Element) => element.contains(document.activeElement)
  return 'elementHandle' in element ? element.evaluate(check) : element.evaluate(check)
}

/** Waits until focus is on, or inside, the element: focus moves a frame after a popup opens, and after it closes. */
async function waitFocusIn(page: Page, locator: Locator) {
  let handle = await locator.elementHandle()
  await page.waitForFunction((element) => element?.contains(document.activeElement) === true, handle, {
    timeout: 5000,
  })
}

const openPopups = ':popover-open, dialog[open]'

/**
 * Clicks the example's heading, closes what the page opened on load, such as the overlays page's open popover, hover
 * card and tooltip, so the overlay under test is the only layer, moves the pointer away, then tabs to the trigger.
 */
async function focusTrigger(page: Page, overlay: Overlay) {
  let trigger = triggerOf(page, overlay)
  await page.locator(overlay.example).locator('h3').first().click()
  // The keyboard drives these cases. A pointer left resting near the trigger opens a tooltip again once Escape closed
  // it, so it moves to the window's far corner, away from every example's popup.
  await page.mouse.move(1279, 719)
  for (let presses = 0; presses < 4 && (await page.locator(openPopups).count()) > 0; presses++) {
    await page.keyboard.press('Escape')
    await page
      .waitForFunction((open) => document.querySelectorAll(open).length === 0, openPopups, { timeout: 1000 })
      .catch(() => {})
  }
  assert.equal(await page.locator(openPopups).count(), 0, 'no popup is open before the test opens one')
  for (let presses = 0; presses < 6 && !(await holdsFocus(trigger)); presses++) await page.keyboard.press('Tab')
  assert.equal(await holdsFocus(trigger), true, `Tab reaches ${overlay.name}'s trigger`)
  return trigger
}

/** Opens the popup from the keyboard, as a user who tabs to its trigger does, and waits for it to show. */
async function openFromKeyboard(page: Page, overlay: Overlay) {
  let trigger = await focusTrigger(page, overlay)
  if (overlay.key) await page.keyboard.press(overlay.key)
  let popup = popupOf(page, overlay)
  await popup.waitFor({ state: 'visible' })
  return { trigger, popup }
}

/** Waits until focus is where the overlay keeps it while open. */
async function waitFocusEntered(page: Page, overlay: Overlay, trigger: Locator, popup: Locator) {
  if (overlay.focus === 'inside') return waitFocusIn(page, popup)
  await waitFocusIn(page, trigger)
  if (overlay.focus === 'trigger') return
  // The trigger keeps focus and names the highlighted item in the popup.
  let handles = [await trigger.elementHandle(), await popup.elementHandle()] as const
  await page.waitForFunction(
    ([trigger, popup]) => {
      let id = trigger?.getAttribute('aria-activedescendant')
      let item = id ? document.getElementById(id) : null
      return item !== null && popup?.contains(item) === true
    },
    handles,
    { timeout: 5000 },
  )
}

/**
 * The first stop after the trigger in the page's Tab order, outside every popup, as the browser would pick it with
 * the popup closed: a focusable element that shows, isn't inert or disabled, and has no negative tabindex.
 */
async function nextStopAfter(trigger: Locator) {
  return trigger.evaluate((trigger) => {
    let candidates = trigger.ownerDocument.querySelectorAll<HTMLElement>(
      'a[href], button, input:not([type="hidden"]), select, textarea, summary, [tabindex]',
    )
    let next = [...candidates].find(
      (element) =>
        Boolean(trigger.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING) &&
        !trigger.contains(element) &&
        element.tabIndex >= 0 &&
        !element.matches(':disabled') &&
        !element.closest('[inert], [popover], dialog') &&
        element.checkVisibility({ visibilityProperty: true }),
    )
    if (!next) return null
    next.setAttribute('data-conformance-next', '')
    return next.outerHTML.slice(0, 120)
  })
}

/** A point in the window, in CSS pixels from its top-left corner, where the mouse presses and turns the wheel. */
interface Point {
  x: number
  y: number
}

/** Near the window's top-left corner, where no example's popup opens. */
const outside: Point = { x: 4, y: 4 }

/**
 * Measures the popup's rectangle and proves the point lies outside it, so a press or a wheel there is one outside the
 * popup. A popup without a box fails, since nothing proves where it is.
 */
async function assertOutside(popup: Locator, point: Point) {
  let box = await popup.boundingBox()
  assert.ok(box, 'the open popup has a measured rectangle')
  let inside = point.x >= box.x && point.x <= box.x + box.width && point.y >= box.y && point.y <= box.y + box.height
  assert.equal(inside, false, `(${point.x}, ${point.y}) is outside the popup at ${JSON.stringify(box)}`)
}

/** How far one wheel turn asks the page to scroll: less than the window's height, which Firefox scrolls at most. */
const wheelDistance = 240

/** The page's scroll position and the room it has to move from there. */
function scrollRoom(page: Page) {
  return page.evaluate(() => ({
    y: window.scrollY,
    up: window.scrollY,
    down: document.documentElement.scrollHeight - window.innerHeight - window.scrollY,
  }))
}

/** The way the page has room for a whole wheel turn from where it is: down where it can, else up. */
async function roomyWay(page: Page): Promise<1 | -1> {
  let room = await scrollRoom(page)
  assert.ok(
    Math.max(room.up, room.down) >= wheelDistance,
    `the page has room to scroll ${wheelDistance}px from ${room.y}px: ${JSON.stringify(room)}`,
  )
  return room.down >= wheelDistance ? 1 : -1
}

/**
 * Turns the wheel once at the point, waits up to 5 seconds for the page to receive it, then up to `within` for the
 * page to move that way, and says whether it moved. WebKit's wheel can land well after Playwright sends it, so a wheel
 * the page never received fails rather than passes as still.
 */
async function wheelMovesPage(page: Page, point: Point, way: 1 | -1, within: number) {
  let before = await page.evaluate(() => {
    let counted = window as unknown as { conformanceWheels?: number }
    if (counted.conformanceWheels === undefined) {
      counted.conformanceWheels = 0
      window.addEventListener('wheel', () => counted.conformanceWheels!++, { capture: true, passive: true })
    }
    return { y: window.scrollY, wheels: counted.conformanceWheels }
  })
  await page.mouse.move(point.x, point.y)
  await page.mouse.wheel(0, way * wheelDistance)
  await page.waitForFunction(
    (wheels) => (window as unknown as { conformanceWheels: number }).conformanceWheels > wheels,
    before.wheels,
    { timeout: 5000 },
  )
  return page
    .waitForFunction(({ y, way }) => Math.sign(window.scrollY - y) === way, { y: before.y, way }, { timeout: within })
    .then(() => true)
    .catch(() => false)
}

for (let overlay of overlays) {
  describe(`${overlay.name} overlay behavior`, () => {
    it('names the popup and passes axe-core while open', async (t) => {
      let page = await open(t, overlay.fixture)
      let { trigger, popup } = await openFromKeyboard(page, overlay)

      if (overlay.relation === 'expanded') {
        assert.equal(await trigger.getAttribute('aria-expanded'), 'true')
        let controls = await trigger.getAttribute('aria-controls')
        assert.ok(controls, `${overlay.name}'s trigger names no popup`)
        assert.equal(
          await popup.evaluate(
            (popup, ids) => ids.split(' ').some((id) => popup.contains(document.getElementById(id))),
            controls,
          ),
          true,
          'aria-controls names the popup or its list',
        )
      } else if (overlay.relation === 'described') {
        let description = await trigger.evaluate((element) =>
          (element.getAttribute('aria-describedby') ?? '')
            .split(' ')
            .map((id) => document.getElementById(id)?.textContent?.trim())
            .join(' '),
        )
        assert.equal(description, await popup.innerText())
      }
      // The popup's name and role come from `find()`, which matches only that exact accessible name.
      assert.equal(await popup.count(), 1)

      assert.deepEqual(await findAccessibilityViolations(page), [])
    })

    it(
      overlay.focus === 'inside'
        ? 'moves focus into the popup and back to the trigger on Escape'
        : 'keeps focus on the trigger while open and after Escape',
      async (t) => {
        let page = await open(t, overlay.fixture)
        let { trigger, popup } = await openFromKeyboard(page, overlay)
        await waitFocusEntered(page, overlay, trigger, popup)
        if (overlay.focus !== 'inside') assert.equal(await holdsFocus(popup), false)

        await page.keyboard.press('Escape')
        await popup.waitFor({ state: 'hidden' })
        await waitFocusIn(page, trigger)
        if (overlay.relation === 'expanded') assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
      },
    )

    it(overlay.outsidePress === 'closes' ? 'closes on a press outside' : 'stays open on a press outside', async (t) => {
      let page = await open(t, overlay.fixture)
      let { popup } = await openFromKeyboard(page, overlay)
      await waitFocusEntered(page, overlay, triggerOf(page, overlay), popup)
      await assertOutside(popup, outside)

      await page.mouse.click(outside.x, outside.y)
      if (overlay.outsidePress === 'closes') {
        await popup.waitFor({ state: 'hidden' })
      } else {
        // Two frames: the press's render and the close it would schedule.
        await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))))
        assert.equal(await popup.isVisible(), true)
        await page.keyboard.press('Escape')
        await popup.waitFor({ state: 'hidden' })
      }
    })

    if (overlay.modal) {
      it('keeps the page behind out of reach and still while open, and gives it back on close', async (t) => {
        let page = await open(t, overlay.fixture)
        let heading = page.locator('h1')
        let before = await page.evaluate(() => getComputedStyle(document.documentElement).overflowY)
        assert.equal(await heading.evaluate((element) => element.closest('[inert]') === null), true)
        let { trigger, popup } = await openFromKeyboard(page, overlay)
        await waitFocusEntered(page, overlay, trigger, popup)
        let way = await roomyWay(page)

        // A native modal dialog makes the page inert itself; every other modal popup marks it.
        let shielded = () =>
          heading.evaluate(
            (element) =>
              element.closest('[inert]') !== null ||
              [...document.querySelectorAll('dialog:modal')].some((dialog) => !dialog.contains(element)),
          )
        await page.waitForFunction(() => getComputedStyle(document.documentElement).overflowY === 'hidden', null, {
          timeout: 5000,
        })
        assert.equal(await shielded(), true, 'the page is inert')
        // The same wheel that moves the page once the popup closed leaves it still while it's open. A second is long
        // after a smooth scroll's first frame in every engine.
        await assertOutside(popup, outside)
        let locked = await scrollRoom(page)
        assert.equal(await wheelMovesPage(page, outside, way, 1000), false, 'a wheel leaves the locked page still')
        assert.equal((await scrollRoom(page)).y, locked.y)
        // A control behind the popup can't take focus.
        let behind = page.locator('[data-conformance-behind]')
        await page.evaluate((example) => {
          let control = [...document.querySelectorAll<HTMLElement>('a[href], button')].find(
            (element) =>
              !element.closest(example) && !element.closest('dialog, [popover]') && element.checkVisibility(),
          )
          control?.setAttribute('data-conformance-behind', '')
        }, overlay.example)
        assert.equal(await behind.count(), 1, 'a control sits behind the popup')
        await behind.evaluate((element: HTMLElement) => element.focus())
        assert.equal(await holdsFocus(behind), false)
        if (overlay.trap) {
          for (let press = 0; press < 4; press++) {
            await page.keyboard.press('Tab')
            assert.equal(await holdsFocus(popup), true, `Tab ${press + 1} stays in the popup`)
          }
        }

        await page.keyboard.press('Escape')
        await popup.waitFor({ state: 'hidden' })
        await page.waitForFunction(
          (before) => getComputedStyle(document.documentElement).overflowY === before,
          before,
          {
            timeout: 5000,
          },
        )
        assert.equal(await shielded(), false)
        assert.equal(await page.locator('[inert]').count(), 0)
        assert.equal((await scrollRoom(page)).y, locked.y, 'the page is where the popup found it')
        assert.equal(await wheelMovesPage(page, outside, way, 5000), true, 'the same wheel moves the page again')
      })
    } else {
      it('leaves the page behind usable and scrollable while open', async (t) => {
        let page = await open(t, overlay.fixture)
        let { trigger, popup } = await openFromKeyboard(page, overlay)
        await waitFocusEntered(page, overlay, trigger, popup)

        assert.equal(await page.locator('[inert]').count(), 0)
        assert.equal(await page.locator('dialog:modal').count(), 0)
        let way = await roomyWay(page)
        await assertOutside(popup, outside)
        assert.equal(await wheelMovesPage(page, outside, way, 5000), true, 'a wheel outside the popup moves the page')
      })
    }

    let firstStop = overlay.tabAcross
    if (firstStop) {
      it('moves Tab from the popup to the page after its trigger, as if it sat there, through no hidden stop', async (t) => {
        let page = await open(t, overlay.fixture)
        let trigger = triggerOf(page, overlay)
        assert.ok(await nextStopAfter(trigger), `nothing follows ${overlay.name}'s trigger`)
        let { popup } = await openFromKeyboard(page, overlay)
        await waitFocusEntered(page, overlay, trigger, popup)
        // The popup may close as focus leaves it.
        let surface = (await popup.elementHandle())!
        assert.equal(
          await popup.evaluate((element, example) => element.closest(example) === null, overlay.example),
          !overlay.inPlace,
          overlay.inPlace
            ? 'the popup stays in its example'
            : 'the popup renders through a portal, outside its example',
        )

        let visited: string[] = []
        for (let press = 0; press < 8; press++) {
          await page.keyboard.press('Tab')
          // A menu or a select moves focus on in a later task, once it closed.
          await page.waitForFunction(
            () => document.activeElement !== null && document.activeElement !== document.body,
            null,
            { timeout: 5000 },
          )
          let stop = await page.evaluate(() => {
            let active = document.activeElement as HTMLElement
            return {
              label: active.getAttribute('aria-label') ?? active.textContent?.trim().slice(0, 40) ?? active.tagName,
              hidden:
                active.closest('[aria-hidden="true"]') !== null ||
                !active.checkVisibility({ visibilityProperty: true, opacityProperty: true }),
            }
          })
          // A generated focus guard is a hidden stop: Tab never rests on one.
          assert.equal(stop.hidden, false, `Tab rests on a hidden stop: ${stop.label}`)
          visited.push(stop.label)
          if (press === 0) {
            // The first Tab lands on the stop the overlay names, in the popup or in the page after its trigger. A
            // menu or a select moves focus there once it closed, so the check waits for it.
            let expected = await find(
              firstStop.in === 'popup' ? popupOf(page, overlay) : page,
              firstStop,
            ).elementHandle()
            let landed = await page
              .waitForFunction((element) => element === document.activeElement, expected, { timeout: 5000 })
              .then(() => true)
              .catch(() => false)
            assert.ok(landed, `the first Tab went to ${stop.label}, not to ${JSON.stringify(firstStop)}`)
            assert.equal(
              await holdsFocus(surface),
              firstStop.in === 'popup',
              `the first stop is in the ${firstStop.in}`,
            )
          }
          if (!(await holdsFocus(surface))) break
        }
        let arrived = await page
          .waitForFunction(() => document.activeElement?.hasAttribute('data-conformance-next') === true, null, {
            timeout: 5000,
          })
          .then(() => true)
          .catch(() => false)
        assert.ok(arrived, `Tab went ${visited.join(' → ')}, not to the page's next stop after the trigger`)
      })
    }
  })
}

for (let pair of nested) {
  describe(`${pair.name} overlay behavior`, () => {
    it('closes only the topmost popup on Escape, and returns focus a level at a time', async (t) => {
      let page = await open(t, pair.overlay.fixture)
      let { trigger, popup } = await openFromKeyboard(page, pair.overlay)
      await waitFocusEntered(page, pair.overlay, trigger, popup)

      let inner = find(popup, pair.trigger)
      await inner.focus()
      await page.keyboard.press(pair.key)
      let child = popupOf(page, pair)
      await child.waitFor({ state: 'visible' })
      await waitFocusIn(page, child)

      await page.keyboard.press('Escape')
      await child.waitFor({ state: 'hidden' })
      assert.equal(await popup.isVisible(), true, 'the outer popup stays open')
      await waitFocusIn(page, inner)

      await page.keyboard.press('Escape')
      await popup.waitFor({ state: 'hidden' })
      await waitFocusIn(page, trigger)
    })
  })
}
