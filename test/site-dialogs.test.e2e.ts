// The examples #251 matched to shadcn's Dialog, Drawer, Sheet and Sidebar pages, on the static build, as GitHub Pages
// serves it.
import * as assert from 'remix/assert'
import { describe } from 'remix/test'

import { href } from '../apps/docs/app/site.ts'
import { example, open, useSiteBuild, waitForText } from './site.ts'
import type { Page } from './site.ts'
import { probe } from './phases.ts'

const it = probe('site-dialogs')

useSiteBuild()

const dialog = href('docs/components/dialog/')
const drawer = href('docs/components/drawer/')
const sheet = href('docs/components/sheet/')
const sidebar = href('docs/components/sidebar/')

/** Waits until the element the locator finds holds focus. */
async function waitForFocus(page: Page, locator: ReturnType<Page['locator']>) {
  await page.waitForFunction((element) => element === document.activeElement, await locator.elementHandle())
}

/** The dialogs open in the top layer, frontmost last. */
function openDialogs(page: Page) {
  return page.locator('dialog[open]')
}

describe("Drawer's demo", () => {
  it('confirms the delivery time a reader picks in a toast, and gives focus back to its trigger', async (t) => {
    let { page, problems, departures } = await open(t, drawer)
    let trigger = example(page, 'DrawerDemo').getByRole('button', { name: 'Open Drawer' })

    await trigger.click()
    let popup = page.getByRole('dialog', { name: 'Pick a delivery time' })
    await popup.waitFor()
    assert.equal(await popup.getByRole('radio', { name: /Standard delivery/ }).isChecked(), true)

    await popup.getByText('5:30 PM – 5:45 PM').click()
    assert.equal(await popup.getByRole('radio', { name: /5:30 PM/ }).isChecked(), true)
    await popup.getByRole('button', { name: 'Confirm Delivery Time' }).click()

    await popup.waitFor({ state: 'hidden' })
    let toast = page.locator('[data-slot="toast"]')
    await waitForText(toast, 'Delivery time confirmed')
    await waitForText(toast, '5:30 PM – 5:45 PM')
    let box = (await toast.boundingBox())!
    assert.ok(Math.abs(box.x + box.width / 2 - 640) <= 1, 'the toast shows at the top center, as on the reference page')
    assert.ok(box.y < 100, 'the toast shows at the top center, as on the reference page')
    await waitForFocus(page, trigger)
    assert.deepEqual(departures, [])
    assert.deepEqual(problems, [])
  })

  it('opens from the bottom with a swipe handle on a phone-sized window', async (t) => {
    let { page, problems } = await open(t, drawer, { width: 390 })
    await example(page, 'DrawerDemo').getByRole('button', { name: 'Open Drawer' }).click()
    let popup = page.getByRole('dialog', { name: 'Pick a delivery time' })
    await popup.waitFor()

    assert.equal(await popup.getAttribute('data-swipe-direction'), 'down')
    let box = (await popup.boundingBox())!
    assert.ok(Math.abs(box.y + box.height - page.viewportSize()!.height) <= 1, 'it sits on the bottom edge')
    assert.deepEqual(problems, [])
  })
})

describe("Drawer's nested example", () => {
  it('stacks four drawers on the same edge, and Escape closes them from the front, giving each trigger focus back', async (t) => {
    let { page, problems } = await open(t, drawer)
    let start = example(page, 'DrawerNested').getByRole('button', { name: 'Open Drawer' })
    await start.click()

    let triggers = ['Open Nested Drawer', 'Open Third Drawer', 'Open Fourth Drawer']
    let titles = ['Drawer', 'Nested Drawer', 'Third Drawer', 'Fourth Drawer']
    await page.getByRole('dialog', { name: titles[0], exact: true }).waitFor()
    for (let [index, name] of triggers.entries()) {
      await page.getByRole('button', { name }).click()
      await page.getByRole('dialog', { name: titles[index + 1], exact: true }).waitFor()
    }
    assert.equal(await openDialogs(page).count(), 4)
    let stack = await openDialogs(page).evaluateAll((dialogs) =>
      dialogs.map((dialog) => {
        let box = dialog.getBoundingClientRect()
        return { direction: dialog.getAttribute('data-swipe-direction'), right: box.right, height: box.height }
      }),
    )
    assert.deepEqual(
      stack.map((drawer) => drawer.direction),
      ['right', 'right', 'right', 'right'],
    )
    assert.equal(Math.round(stack[3]!.right), 1280, 'the frontmost sits on the right edge')
    for (let index = 1; index < stack.length; index++) {
      assert.ok(stack[index - 1]!.height < stack[index]!.height, 'each drawer behind shrinks')
    }

    for (let index = triggers.length - 1; index >= 0; index--) {
      await page.keyboard.press('Escape')
      await page.getByRole('dialog', { name: titles[index + 1], exact: true }).waitFor({ state: 'hidden' })
      await waitForFocus(page, page.getByRole('button', { name: triggers[index] }))
    }
    await page.keyboard.press('Escape')
    await waitForFocus(page, start)
    assert.equal(await openDialogs(page).count(), 0)
    assert.deepEqual(problems, [])
  })
})

describe('the RTL examples', () => {
  it("lays Dialog's form out right to left, with its close button on the left", async (t) => {
    let { page, problems } = await open(t, dialog)
    await example(page, 'DialogRtl').getByRole('button', { name: 'فتح الحوار' }).click()
    let popup = page.getByRole('dialog', { name: 'تعديل الملف الشخصي' })
    await popup.waitFor()

    assert.equal(await popup.evaluate((element) => getComputedStyle(element).direction), 'rtl')
    let content = (await popup.boundingBox())!
    let close = (await popup.locator('[data-slot="dialog-close"]').first().boundingBox())!
    assert.ok(close.x + close.width / 2 < content.x + content.width / 2, 'the corner close sits on the left')
    let label = (await popup.getByText('الاسم', { exact: true }).boundingBox())!
    let field = (await popup.getByLabel('الاسم', { exact: true }).boundingBox())!
    assert.ok(Math.abs(label.x + label.width - (field.x + field.width)) <= 2, 'the label starts on the right')

    await popup.getByRole('button', { name: 'إلغاء' }).click()
    await popup.waitFor({ state: 'hidden' })
    assert.deepEqual(problems, [])
  })

  it("opens Sheet's form from the left edge in right-to-left text", async (t) => {
    let { page, problems } = await open(t, sheet)
    await example(page, 'SheetRtl').getByRole('button', { name: 'فتح', exact: true }).click()
    let popup = page.getByRole('dialog').filter({ has: page.getByLabel('الاسم', { exact: true }) })
    await popup.waitFor()

    assert.equal(await popup.evaluate((element) => getComputedStyle(element).direction), 'rtl')
    let box = (await popup.boundingBox())!
    assert.ok(box.x <= 1, 'it sits on the left edge')
    assert.equal(await popup.getByLabel('الاسم', { exact: true }).inputValue(), 'Pedro Duarte')

    await page.keyboard.press('Escape')
    await popup.waitFor({ state: 'hidden' })
    assert.deepEqual(problems, [])
  })
})

describe("Sheet's Side example", () => {
  it('opens a sheet on each edge, top and bottom at half the window, and gives focus back to each trigger', async (t) => {
    let { page, problems } = await open(t, sheet)
    let edges = { top: 'Top', right: 'Right', bottom: 'Bottom', left: 'Left' } as const

    for (let [side, name] of Object.entries(edges)) {
      let trigger = example(page, 'SheetSides').getByRole('button', { name, exact: true })
      await trigger.click()
      let popup = page.getByRole('dialog', { name: 'Edit profile' })
      await popup.waitFor()

      let box = (await popup.boundingBox())!
      let { width, height } = page.viewportSize()!
      let gaps = { top: box.y, right: width - box.x - box.width, bottom: height - box.y - box.height, left: box.x }
      assert.ok(Math.abs(gaps[side as keyof typeof gaps]) <= 1, `${side}: it sits on its edge`)
      if (side === 'top' || side === 'bottom') assert.ok(box.height <= height / 2 + 1, `${side}: ${box.height}px tall`)

      await page.keyboard.press('Escape')
      await popup.waitFor({ state: 'hidden' })
      await waitForFocus(page, trigger)
    }
    assert.deepEqual(problems, [])
  })
})

describe("Sidebar's demo", () => {
  it('collapses to icons inside its preview with its trigger, and expands again', async (t) => {
    let { page, problems } = await open(t, sidebar)
    let demo = example(page, 'SidebarDemo')
    let wrapper = demo.locator('[data-slot="sidebar"][data-state]').first()
    assert.equal(await wrapper.getAttribute('data-state'), 'expanded')
    let canvas = (await demo.locator('[data-docs-canvas]').boundingBox())!
    let wide = (await demo.locator('[data-slot="sidebar-container"]').first().boundingBox())!
    assert.ok(wide.x >= canvas.x - 1 && wide.x + wide.width <= canvas.x + canvas.width + 1, 'it stays inside')

    await demo.locator('[data-slot="sidebar-menu-button"]', { hasText: 'Acme Inc' }).click()
    let teams = page.getByRole('menu').filter({ hasText: 'Add team' })
    await teams.waitFor()
    assert.equal(
      Math.round((await teams.boundingBox())!.width),
      224,
      'the team menu is 14rem wide, as on the reference page',
    )
    await page.keyboard.press('Escape')
    await teams.waitFor({ state: 'hidden' })

    let trigger = demo.locator('[data-slot="sidebar-trigger"]')
    await trigger.click()
    await page.waitForFunction(
      (element) => element?.getAttribute('data-state') === 'collapsed',
      await wrapper.elementHandle(),
    )
    assert.equal(await wrapper.getAttribute('data-collapsible'), 'icon')
    let narrow = (await demo.locator('[data-slot="sidebar-container"]').first().boundingBox())!
    assert.ok(narrow.width < wide.width / 3, 'it keeps only its icons')
    let playground = (await demo.locator('[data-slot="sidebar-menu-button"]', { hasText: 'Playground' }).boundingBox())!
    assert.ok(playground.width <= narrow.width, 'its sections stay reachable by their icons')
    let team = (await demo.locator('[data-slot="sidebar-menu-button"]', { hasText: 'Acme Inc' }).boundingBox())!
    assert.equal(Math.round(team.height), 32, 'the team switcher shrinks to an icon')
    let header = (await demo.locator('[data-slot="sidebar-header"]').boundingBox())!
    assert.equal(Math.round(playground.y - (header.y + header.height)), 8, 'the first section sits under the header')

    await demo.locator('[data-slot="sidebar-menu-button"]', { hasText: 'Playground' }).hover()
    await waitForText(page.locator('[data-slot="tooltip-content"]:popover-open'), 'Playground')

    await trigger.click()
    await page.waitForFunction(
      (element) => element?.getAttribute('data-state') === 'expanded',
      await wrapper.elementHandle(),
    )
    assert.deepEqual(problems, [])
  })
})
