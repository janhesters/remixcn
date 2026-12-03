import * as assert from 'remix/assert'
import { describe } from 'remix/test'

import { href } from '../apps/docs/app/site.ts'
import { findAccessibilityViolations } from './accessibility.ts'
import { example, isFocused, open, useSiteBuild } from './site.ts'
import type { Page } from './site.ts'
import { probe } from './phases.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#219).
const it = probe('site-display-parity')

useSiteBuild()

/** Each page's examples in shadcn's order, then RemixCN's own (#241). */
const pages = {
  avatar: [
    'AvatarDemo',
    'AvatarBasic',
    'AvatarWithBadge',
    'AvatarBadgeWithIcon',
    'AvatarGroupExample',
    'AvatarGroupCountExample',
    'AvatarGroupWithIcon',
    'AvatarSizes',
    'AvatarDropdown',
    'AvatarRtl',
    'AvatarFallbacks',
    'AvatarPicker',
  ],
  badge: [
    'BadgeDemo',
    'BadgeVariants',
    'BadgeWithIcons',
    'BadgeWithSpinner',
    'BadgeAsLink',
    'BadgeCustomColors',
    'BadgeRtl',
    'BadgeLongText',
    'BadgeInvalid',
  ],
  breadcrumb: [
    'BreadcrumbDemo',
    'BreadcrumbBasic',
    'BreadcrumbCustomSeparator',
    'BreadcrumbDropdown',
    'BreadcrumbCollapsed',
    'BreadcrumbWithLinkVariants',
    'BreadcrumbRtl',
  ],
  kbd: [
    'KbdDemo',
    'KbdCombinations',
    'KbdButton',
    'KbdTooltip',
    'KbdInputGroup',
    'KbdRtl',
    'KbdBasic',
    'KbdWithIcons',
    'KbdInControls',
    'KbdWithSamp',
  ],
  item: [
    'ItemDemo',
    'ItemVariantExample',
    'ItemSizeExample',
    'ItemIcon',
    'ItemAvatar',
    'ItemImage',
    'ItemGroupWithActions',
    'ItemHeaderExample',
    'ItemLink',
    'ItemDropdown',
    'ItemRtl',
    'ItemVariantsAndSizes',
    'ItemWithMedia',
    'ItemGroupOfLinks',
    'ItemWithHeaderAndFooter',
  ],
}

const path = (name: string) => href(`docs/components/${name}/`)

function names(page: Page) {
  return page
    .locator('[data-docs-example]')
    .evaluateAll((sections) => sections.map((section) => section.getAttribute('data-docs-example')))
}

/**
 * Waits until the element holds focus, checking once each animation frame for
 * up to 5 seconds, and fails if it never does. The menu moves focus into
 * itself on the frame after it opens (`registry/lib/focus-scope.ts`), so it can
 * show before focus arrives, as it did in WebKit (#429).
 */
async function waitForFocus(locator: ReturnType<Page['locator']>) {
  await locator.evaluate(
    (element) =>
      new Promise<void>((resolve, reject) => {
        let started = performance.now()
        let check = () => {
          if (element === document.activeElement) resolve()
          else if (performance.now() - started > 5_000) reject(new Error('It never took focus'))
          else requestAnimationFrame(check)
        }
        check()
      }),
  )
}

/**
 * Opens an example's menu with the pointer and checks that each item holds its
 * text, then closes it with Escape and checks that focus went back to its
 * trigger. Opens it again with Enter, where focus moves into the menu.
 */
async function checkMenu(page: Page, exampleName: string, triggerName: string | RegExp, items: string[]) {
  let trigger = example(page, exampleName).getByRole('button', { name: triggerName })
  let menu = page.getByRole('menu')
  await trigger.click()
  await menu.waitFor()
  assert.equal(await trigger.getAttribute('aria-expanded'), 'true')
  let texts = await menu.getByRole('menuitem').allInnerTexts()
  assert.equal(texts.length, items.length)
  items.forEach((item, index) => assert.ok(texts[index]!.includes(item), `${texts[index]} holds ${item}`))

  await page.keyboard.press('Escape')
  await menu.waitFor({ state: 'hidden' })
  assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
  assert.equal(await isFocused(trigger), true)

  await page.keyboard.press('Enter')
  await menu.waitFor()
  await waitForFocus(menu.getByRole('menuitem').first())
  await page.keyboard.press('Escape')
  await menu.waitFor({ state: 'hidden' })
  assert.equal(await isFocused(trigger), true)
}

describe("shadcn's examples for Avatar, Badge, Breadcrumb, Kbd and Item", () => {
  for (let [name, expected] of Object.entries(pages)) {
    it(`show ${name}'s examples in shadcn's order, then RemixCN's own, and pass axe-core`, async (t) => {
      let { page, problems } = await open(t, path(name))
      assert.deepEqual(await names(page), expected)
      assert.deepEqual(await findAccessibilityViolations(page), [])
      assert.deepEqual(problems, [])
    })
  }

  it("open Avatar's account menu from the avatar, and give focus back on Escape", async (t) => {
    let { page } = await open(t, path('avatar'))
    await checkMenu(page, 'AvatarDropdown', /Clara Nilsson|CN/, ['Profile', 'Billing', 'Settings', 'Log out'])
  })

  it("open Item's menu of people, and give focus back on Escape", async (t) => {
    let { page } = await open(t, path('item'))
    await checkMenu(page, 'ItemDropdown', 'Select', ['clara', 'leon', 'emma'])
  })

  // The system font differs between machines, so the rows are checked again with wider text,
  // as CI's DejaVu Sans sets it.
  for (let [width, wide] of [
    [1280, false],
    [390, false],
    [1280, true],
    [390, true],
  ] as const) {
    it(`keep each person's avatar beside their name and email on one line in Item's menu at ${width}px${wide ? ' with wider text' : ''}`, async (t) => {
      let { page } = await open(t, path('item'), { width })
      if (wide) await page.addStyleTag({ content: '[role="menu"] { letter-spacing: 0.1em }' })
      await example(page, 'ItemDropdown').getByRole('button', { name: 'Select' }).click()
      let rows = await page
        .getByRole('menu')
        .getByRole('menuitem')
        .evaluateAll((items) =>
          items.map((item) => {
            let media = item.querySelector('[data-slot="item-media"]')!.getBoundingClientRect()
            let content = item.querySelector('[data-slot="item-content"]')!.getBoundingClientRect()
            let description = item.querySelector('[data-slot="item-description"]')!
            return {
              mediaEnd: media.right,
              contentStart: content.left,
              mediaTop: media.top,
              contentBottom: content.bottom,
              descriptionLines:
                description.getBoundingClientRect().height / parseFloat(getComputedStyle(description).lineHeight),
            }
          }),
        )
      assert.equal(rows.length, 3)
      for (let row of rows) {
        assert.ok(row.mediaEnd <= row.contentStart, 'the text starts after the avatar')
        assert.ok(row.mediaTop < row.contentBottom, 'the avatar and the text share a row')
        assert.ok(row.descriptionLines < 1.5, 'the email fits on one line')
      }
    })
  }

  it("open Breadcrumb's menus of hidden levels in the Demo, Dropdown and RTL examples", async (t) => {
    let { page } = await open(t, path('breadcrumb'))
    await checkMenu(page, 'BreadcrumbDemo', 'Toggle menu', ['Documentation', 'Themes', 'GitHub'])
    await checkMenu(page, 'BreadcrumbDropdown', 'Components', ['Documentation', 'Themes', 'GitHub'])
    await checkMenu(page, 'BreadcrumbRtl', /.+/, ['التوثيق', 'السمات', 'جيت هاب'])
  })

  it("show Kbd's shortcuts in tooltips on hover and keyboard focus, and hide them on Escape", async (t) => {
    let { page } = await open(t, path('kbd'))
    let save = example(page, 'KbdTooltip').getByRole('button', { name: 'Save' })
    let print = example(page, 'KbdTooltip').getByRole('button', { name: 'Print' })
    let tooltip = page.getByRole('tooltip')

    await save.hover()
    await tooltip.filter({ hasText: 'Save Changes' }).waitFor()
    assert.ok((await tooltip.filter({ hasText: 'Save Changes' }).innerText()).includes('S'))

    await print.focus()
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Tab')
    let printTip = tooltip.filter({ hasText: 'Print Document' })
    await printTip.waitFor()
    assert.deepEqual(await printTip.locator('kbd kbd').allInnerTexts(), ['Ctrl', 'P'])
    await page.keyboard.press('Escape')
    await printTip.waitFor({ state: 'hidden' })
    assert.equal(await isFocused(print), true)
  })
})
