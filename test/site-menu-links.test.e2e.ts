// Batch #250 (R-1229) gave the menu pages the reference's examples. The links the
// deployed pages had before still land on the examples they named, opened directly,
// with JavaScript and without it, the Navigation Menu demo's keys skip the button it
// hides on a narrow window, and a Dropdown Menu submenu inside a submenu opens beside
// its own trigger and takes the keys, as the reference's do.
import * as assert from 'remix/assert'
import { describe } from 'remix/test'

import { href } from '../apps/docs/app/site.ts'
import { example, open, useSiteBuild } from './site.ts'
import { probe } from './phases.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#219).
const it = probe('site-menu-links')

useSiteBuild()

const links = [
  ['docs/components/context-menu/', '#example-with-icons', 'ContextMenuWithIcons'],
  ['docs/components/context-menu/', '#example-with-groups', 'ContextMenuWithGroups'],
  ['docs/components/menubar/', '#example-basic', 'MenubarBasic'],
  ['docs/components/navigation-menu/', '#example-basic', 'NavigationMenuBasic'],
] as const

describe('the menu pages', () => {
  for (let [path, hash, name] of links) {
    it(`land ${path}${hash} on ${name}, also without JavaScript`, async (t) => {
      for (let javaScript of [true, false]) {
        let { page } = await open(t, `${href(path)}${hash}`, { javaScript })
        let target = page.locator(':target')
        assert.equal(
          await target.evaluate((element) => element.closest('[data-docs-example]')?.getAttribute('data-docs-example')),
          name,
          `${hash} (${javaScript})`,
        )
        let preview = await page.locator(`[data-docs-example="${name}"] [data-docs-preview]`).boundingBox()
        assert.ok(preview && preview.y >= 0 && preview.y < 800, `${hash} scrolls its preview into view (${javaScript})`)
      }
    })
  }
})

describe('the Navigation Menu demo at 390px', () => {
  it('moves Right Arrow from Getting started past the hidden Components to With Icon', async (t) => {
    let { page } = await open(t, href('docs/components/navigation-menu/'), { width: 390 })
    let demo = example(page, 'NavigationMenuDemo')
    let components = demo.getByRole('button', { name: 'Components', includeHidden: true })
    assert.equal(await components.isVisible(), false, 'Components hides below 48rem')
    await demo.getByRole('button', { name: 'Getting started' }).focus()
    await page.keyboard.press('ArrowRight')
    let focused = () => page.evaluate(() => document.activeElement?.textContent?.trim())
    assert.equal(await focused(), 'With Icon')
    await page.keyboard.press('ArrowRight')
    assert.equal(await focused(), 'Docs')
    await page.keyboard.press('ArrowRight')
    assert.equal(await focused(), 'Docs', 'the arrows stop at the last link')
    let tops = await demo
      .locator('[data-slot="navigation-menu-list"] > li:visible')
      .evaluateAll((items) => items.map((item) => Math.round(item.getBoundingClientRect().top)))
    assert.equal(new Set(tops).size, 1, 'the demo keeps to one row on a phone')
  })
})

describe('the Navigation Menu right-to-left example', () => {
  it('names each open panel in Arabic, with its links', async (t) => {
    let { page } = await open(t, href('docs/components/navigation-menu/'))
    let rtl = example(page, 'NavigationMenuRtl')
    await rtl.scrollIntoViewIfNeeded()
    let landmark = (name: string) => page.getByRole('navigation', { name, exact: true })
    for (let [button, name, link] of [
      ['البدء', 'البدء في الرئيسية', 'مقدمة'],
      ['المكونات', 'المكونات في الرئيسية', 'حوار التنبيه'],
      ['مع أيقونة', 'مع أيقونة في الرئيسية', 'المهام'],
    ] as const) {
      await rtl.getByRole('button', { name: button, exact: true }).focus()
      await page.keyboard.press('Enter')
      await landmark(name).waitFor()
      assert.equal(await landmark(name).count(), 1, name)
      assert.equal(
        await landmark(name)
          .getByRole('link', { name: new RegExp(`^${link}`) })
          .count(),
        1,
        name,
      )
      await page.keyboard.press('Escape')
      await landmark(name).waitFor({ state: 'hidden' })
    }
  })
})

describe('the Dropdown Menu Complex example', () => {
  it('opens More Projects beside its trigger, moves focus into it and gives it back', async (t) => {
    let { page } = await open(t, href('docs/components/dropdown-menu/'))
    let complex = example(page, 'DropdownMenuComplex')
    await complex.scrollIntoViewIfNeeded()
    await complex.getByRole('button', { name: 'Complex Menu' }).click()
    await page.getByRole('menuitem', { name: 'Open Recent' }).hover()
    let moreProjects = page.getByRole('menuitem', { name: 'More Projects' })
    await moreProjects.hover()
    let nested = page.locator(`[id="${await moreProjects.getAttribute('aria-controls')}"]`)
    await nested.waitFor()

    let trigger = (await moreProjects.boundingBox())!
    let menu = (await nested.boundingBox())!
    assert.ok(
      Math.abs(menu.x - (trigger.x + trigger.width)) < 12,
      `starts at the trigger's end: menu ${menu.x}, trigger ${trigger.x + trigger.width}`,
    )
    assert.ok(Math.abs(menu.y - trigger.y) < 12, `lines up with the trigger: menu ${menu.y}, trigger ${trigger.y}`)
    let topmost = await page.evaluate(
      ([x, y]) => document.elementFromPoint(x!, y!)?.closest('[role="menu"]')?.textContent ?? '',
      [menu.x + menu.width / 2, menu.y + menu.height / 2],
    )
    assert.ok(topmost.includes('Project Gamma'), 'shows above the menus it opens from')

    await page.keyboard.press('ArrowRight')
    assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), 'Project Gamma')
    // The pointer rests in the submenu, so nothing under it opens the submenu again once Escape closes it.
    await page.getByRole('menuitem', { name: 'Project Delta' }).hover()
    await page.keyboard.press('Escape')
    await nested.waitFor({ state: 'hidden' })
    assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), 'More Projects')
  })
})
