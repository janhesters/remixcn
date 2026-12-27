// The home page: its hero, the examples gallery and the results of the
// gallery's cards, on the static build as GitHub Pages serves it.
// test/site-content.test.e2e.ts drives the examples, component pages and
// their accessibility, and test/site.ts holds what the site's files share.
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { agentPrompt, agentPromptCommands, agentPromptLinks, mapRegistryUrl } from '../apps/docs/app/agent-prompt.ts'
import { registryMappingLine } from '../apps/docs/app/install.ts'
import { href, repository } from '../apps/docs/app/site.ts'
import { findAccessibilityViolations } from './accessibility.ts'
import {
  clickWithMouse,
  heading,
  home,
  hydrated,
  isFocused,
  open,
  themeButton,
  useSiteBuild,
  waitForText,
} from './site.ts'
import type { Page } from './site.ts'

useSiteBuild()

/** A card of the home gallery, by the name of its cell. */
function card(page: Page, name: string) {
  return page.locator(`[data-docs-showcase-cell="${name}"]`)
}

/** The line where a gallery card says what its last action did. */
function status(cell: ReturnType<Page['locator']>) {
  return cell.locator('[data-docs-showcase-status]')
}

/**
 * The Payout Threshold card's currency, the amounts it shows, and the text
 * its progress bar gives assistive technology.
 */
async function payoutAmounts(payout: ReturnType<Page['locator']>) {
  let amount = payout.locator('[data-slot="field"]').nth(1)
  let limits = await amount.locator('[data-slot="field-description"]').allTextContents()
  return {
    currency: await payout
      .getByLabel('Preferred Currency')
      .evaluate((select) => (select as HTMLSelectElement).selectedOptions[0]?.text ?? ''),
    shown: [await amount.locator('label + span').textContent(), ...limits].map((text) => text?.trim()).join(' '),
    progress: (await payout.getByRole('progressbar').getAttribute('aria-valuetext')) ?? '',
  }
}

/**
 * The elements inside each button that aren't phrasing content, which HTML
 * forbids there, such as a div or a paragraph. An svg's own parts are its own.
 */
function flowContentIn(buttons: Element[]) {
  let phrasing = new Set(['span', 'svg', 'b', 'strong', 'em', 'i', 'small', 'abbr', 'code', 'kbd', 'br', 'img', 'time'])
  return buttons.flatMap((button) =>
    [...button.querySelectorAll('*')]
      .filter((element) => !element.parentElement?.closest('svg') && !phrasing.has(element.localName))
      .map((element) => `${button.textContent?.trim()}: ${element.localName}`),
  )
}

/** Whether the page scrolls sideways, which a layout that fits the window never does. */
function overflows(page: Page) {
  return page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)
}

/**
 * The gallery's visible columns from left to right, each with its cards
 * from top to bottom, as a reader scans them.
 */
function visibleColumns(page: Page) {
  return page.locator('[data-docs-showcase-column]').evaluateAll((columns) =>
    columns
      .filter((column) => column.getBoundingClientRect().width > 0)
      .sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left)
      .map((column) => [...column.children].map((cell) => cell.getAttribute('data-docs-showcase-cell'))),
  )
}

/**
 * The labels of the gallery's sidebar cards, row by row from the top and
 * each row from the left, as a reader scans them.
 */
function sidebarRows(page: Page) {
  return card(page, 'sidebar-nav')
    .locator('[data-slot="card"]')
    .evaluateAll((cards) => {
      let rows = new Map<number, { left: number; label: string }[]>()
      for (let element of cards) {
        let box = element.getBoundingClientRect()
        let label = element.querySelector('[data-slot="sidebar-group-label"]')?.textContent ?? ''
        rows.set(Math.round(box.top), [...(rows.get(Math.round(box.top)) ?? []), { left: box.left, label }])
      }
      return [...rows]
        .sort(([top], [other]) => top - other)
        .map(([, row]) => row.sort((a, b) => a.left - b.left).map(({ label }) => label))
    })
}

/** The labels of the sidebar cards that break onto another line or reach past their row, which clips them. */
function wrappedLabels(page: Page) {
  return card(page, 'sidebar-nav')
    .locator('[data-slot="sidebar-group-label"], [data-slot="sidebar-menu-button"] > span')
    .evaluateAll((labels) =>
      labels
        .filter((label) => {
          let range = document.createRange()
          range.selectNodeContents(label)
          let lines = new Set([...range.getClientRects()].map((rect) => Math.round(rect.top)))
          let box = label.closest('[data-slot="sidebar-menu-button"], [data-slot="sidebar-group-label"]')!
          let { left, right } = box.getBoundingClientRect()
          let text = range.getBoundingClientRect()
          return lines.size !== 1 || text.left < left || text.right > right
        })
        .map((label) => label.textContent),
    )
}

/**
 * Whatever the reader hits first at the middle of an element, with the
 * bottom fade taking pointers as any other layer would. The fade lets
 * pointers through, so only this shows whether it lies above the element.
 */
function topmostAt(page: Page, locator: ReturnType<Page['locator']>) {
  return locator.evaluate((element) => {
    let fade = document.querySelector<HTMLElement>('[data-docs-showcase-fade="bottom"]')!
    fade.style.pointerEvents = 'auto'
    let box = element.getBoundingClientRect()
    let hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)
    fade.style.pointerEvents = ''
    return hit === fade ? 'fade' : element.contains(hit) ? 'element' : 'other'
  })
}

/**
 * Types into a field of the gallery and presses its buttons with the real
 * mouse and keyboard, as a reader would. A gallery that took any of it
 * would hold the text, open the alert dialog or mark another sidebar row.
 */
async function assertShowcaseStill(page: Page) {
  let elements = card(page, 'ui-elements')
  let before = page.url()

  await clickWithMouse(page, elements.getByLabel('Name'))
  await page.keyboard.type('Ada Lovelace')
  assert.equal(await elements.getByLabel('Name').inputValue(), '')
  await clickWithMouse(page, elements.getByRole('button', { name: 'Alert Dialog' }))
  assert.equal(await page.getByRole('alertdialog').count(), 0)
  let reports = page.locator('[data-docs-showcase]').getByRole('button', { name: 'Reports' })
  await clickWithMouse(page, reports)
  assert.equal(await reports.getAttribute('aria-pressed'), 'false')
  assert.equal(page.url(), before)
}

describe('the home page', () => {
  it('announces a shipped feature and opens it, the installation guide and the components from its links', async (t) => {
    let { page, problems } = await open(t, home)
    let main = page.locator('main')

    assert.equal(await heading(page).textContent(), 'shadcn components for Remix V3')
    assert.equal(
      await page.locator('[data-docs-header]').getByRole('link', { name: 'GitHub' }).getAttribute('href'),
      repository,
    )

    await main.getByRole('link', { name: 'AI Elements for chat and agents' }).click()
    await waitForText(heading(page), 'AI Elements')
    assert.equal(new URL(page.url()).pathname, href('docs/ai-elements/'))

    let nav = page.getByRole('navigation', { name: 'Main' })
    await nav.getByRole('link', { name: 'Home' }).click()
    await waitForText(heading(page), 'shadcn components for Remix V3')
    await main.getByRole('link', { name: 'Get Started' }).click()
    await waitForText(heading(page), 'Installation')
    assert.equal(new URL(page.url()).pathname, href('docs/installation/'))

    await nav.getByRole('link', { name: 'Home' }).click()
    await waitForText(heading(page), 'shadcn components for Remix V3')
    await main.getByRole('link', { name: 'View Components' }).click()
    await waitForText(heading(page), 'Components')
    assert.equal(new URL(page.url()).pathname, href('docs/components/'))
    assert.deepEqual(problems, [])
  })

  it('leaves out the docs sidebar, which the docs pages keep, also when pages open in place', async (t) => {
    let { page } = await open(t, home)
    let sidebar = page.locator('#docs-navigation')
    let nav = page.getByRole('navigation', { name: 'Main' })

    assert.equal(await sidebar.count(), 0)
    assert.equal(await page.getByRole('link', { name: 'Skip to navigation' }).count(), 0)
    let main = await page.locator('main').boundingBox()
    assert.equal(main?.x, 0)
    assert.equal(main?.width, 1280)

    await nav.getByRole('link', { name: 'Docs', exact: true }).click()
    await waitForText(heading(page), 'Introduction')
    assert.ok(await sidebar.isVisible())
    await sidebar.getByRole('list', { name: 'Sections' }).getByRole('link', { name: 'CLI' }).click()
    await waitForText(heading(page), 'CLI')

    await nav.getByRole('link', { name: 'Home' }).click()
    await waitForText(heading(page), 'shadcn components for Remix V3')
    assert.equal(await sidebar.count(), 0)
  })

  it('starts the content with the announcement, both actions and the prompt, each with a visible focus ring, then the gallery', async (t) => {
    let { page } = await open(t, home)

    await page.keyboard.press('Tab')
    await page.keyboard.press('Enter')
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'main-content')
    for (let name of [
      'AI Elements for chat and agents',
      'Get Started',
      'View Components',
      'Copy prompt for your agent',
      'Button',
    ]) {
      await page.keyboard.press('Tab')
      let focused = page.locator(':focus')
      assert.equal((await focused.textContent())?.trim(), name)
      assert.ok(
        await focused.evaluate((element) => {
          let style = getComputedStyle(element)
          return element.matches(':focus-visible') && style.outlineStyle !== 'none' && style.outlineWidth === '2px'
        }),
        `${name} shows its focus ring`,
      )
    }
    assert.equal(await page.locator('[data-docs-showcase] :focus').count(), 1)
  })

  describe('Copy prompt for your agent', () => {
    let copyPrompt = (page: Page) => page.locator('main').getByRole('button', { name: 'Copy prompt for your agent' })
    let promptStatus = (page: Page) => page.locator('[data-docs-copy-prompt-status]')
    let copied = (page: Page) =>
      page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites)

    it('copies the whole prompt from the keyboard and the pointer, says so, and keeps focus on the button', async (t) => {
      let { page, problems, departures } = await open(t, home)

      assert.deepEqual(await copied(page), [], 'nothing is copied before the reader asks')
      assert.equal(await promptStatus(page).textContent(), '')

      await copyPrompt(page).focus()
      await page.keyboard.press('Enter')
      await waitForText(promptStatus(page), 'Copied the prompt for your agent')
      let writes = await copied(page)
      assert.deepEqual(writes, [agentPrompt])
      assert.ok(await isFocused(copyPrompt(page)))
      // After the one-time setup, the named command, where shadcn saves its mapping, the hand mapping, then the URL form and MCP.
      let [prompt] = writes
      let order = [
        "Set up the app's root once",
        agentPromptCommands.namespaced,
        `saves ${registryMappingLine} under "registries" in components.json`,
        mapRegistryUrl,
        agentPromptCommands.url,
        '--dry-run',
        '--overwrite',
        agentPromptCommands.mcp,
        'MCP server and client setup: ',
      ].map((text) => prompt!.indexOf(text))
      assert.ok(
        order.every((at) => at > -1),
        `${order}`,
      )
      assert.deepEqual(
        order,
        [...order].sort((a, b) => a - b),
      )

      await page.keyboard.press('Space')
      await page.waitForFunction(
        () => (window as unknown as { clipboardWrites: string[] }).clipboardWrites.length === 2,
        null,
        { timeout: 5_000 },
      )

      await clickWithMouse(page, copyPrompt(page))
      await page.waitForFunction(
        () => (window as unknown as { clipboardWrites: string[] }).clipboardWrites.length === 3,
        null,
        { timeout: 5_000 },
      )
      await waitForText(promptStatus(page), 'Copied the prompt for your agent')
      assert.deepEqual(await copied(page), [agentPrompt, agentPrompt, agentPrompt])
      assert.ok(await isFocused(copyPrompt(page)))
      assert.equal(await promptStatus(page).getAttribute('role'), 'status')
      assert.deepEqual(problems, [])
      assert.deepEqual(departures, [])
    })

    it('says when the clipboard refuses the prompt, and keeps the setup links working', async (t) => {
      let { page } = await open(t, home, { clipboard: 'reject' })

      await copyPrompt(page).focus()
      await page.keyboard.press('Enter')
      await waitForText(promptStatus(page), "Couldn't copy the prompt.")
      assert.ok(await isFocused(copyPrompt(page)))
      assert.ok(await copyPrompt(page).evaluate((element) => element.hasAttribute('data-copy-failed')))

      await page.locator('main').getByRole('link', { name: 'Get Started' }).click()
      await waitForText(heading(page), 'Installation')
    })

    it('links pages and files the Pages build serves', async (t) => {
      let { page } = await open(t, home)

      for (let { url } of agentPromptLinks) {
        let { pathname, hash } = new URL(url)
        let response = await page.request.get(pathname)
        assert.equal(response.status(), 200, url)
        if (hash) assert.ok((await response.text()).includes(`id="${hash.slice(1)}"`), url)
      }
    })

    it('stays on the home page alone', async (t) => {
      let { page } = await open(t, href('blocks/'))

      await page.locator('[data-docs-hero]').waitFor()
      assert.equal(await page.locator('[data-docs-copy-prompt]').count(), 0)
    })
  })

  for (let [width, columns] of [
    [
      1280,
      [
        ['ui-elements', 'sidebar-nav', 'savings-targets'],
        ['contribution-history', 'claimable-balance', 'dividend-income'],
        ['qr-connect', 'message-scroller', 'payments'],
      ],
    ],
    [390, [['ui-elements', 'sidebar-nav', 'savings-targets']]],
  ] as const) {
    it(`shows the hero, then the reference's columns in its order, without scrolling sideways at ${width}px`, async (t) => {
      let { page } = await open(t, home, { width })

      let hero = await page.locator('#home-title').boundingBox()
      let gallery = await page.locator('[data-docs-showcase]').boundingBox()
      assert.ok(hero && gallery && hero.y + hero.height < gallery.y, 'the gallery starts below the hero')
      assert.deepEqual(await visibleColumns(page), columns)
      assert.equal(await overflows(page), false)
    })
  }

  it('adds the fifth column from exactly 1900px, both ways, and keeps the columns even, centered and between clear margins', async (t) => {
    let { page } = await open(t, home, { width: 1899 })
    let four = [
      ['ui-elements', 'sidebar-nav', 'savings-targets'],
      ['contribution-history', 'claimable-balance', 'dividend-income'],
      ['new-milestone', 'payout-threshold', 'account-access'],
      ['qr-connect', 'message-scroller', 'payments'],
    ]
    let five = [...four, ['distribute-track', 'analytics', 'notifications', 'power-usage']]

    for (let width of [1899, 1900, 1920, 2199, 2200, 2300, 1900, 1899]) {
      await page.setViewportSize({ width, height: 800 })
      assert.deepEqual(await visibleColumns(page), width < 1900 ? four : five, `the cards at ${width}px`)
      assert.equal(await overflows(page), false, `nothing scrolls sideways at ${width}px`)

      let { panel, columns, cells } = await page.locator('[data-docs-showcase]').evaluate((gallery) => ({
        panel: gallery.getBoundingClientRect().toJSON() as DOMRect,
        cells: [...gallery.querySelectorAll('[data-docs-showcase-column="1"] > *')].map(
          (cell) => cell.getBoundingClientRect().toJSON() as DOMRect,
        ),
        columns: [...gallery.querySelectorAll('[data-docs-showcase-column]')]
          .map((column) => column.getBoundingClientRect().toJSON() as DOMRect)
          .filter((box) => box.width > 0),
      }))
      // The reference widens its gap with the fifth column.
      let gap = width < 1900 ? 24 : 40
      assert.ok(Math.abs(cells[1]!.top - cells[0]!.bottom - gap) < 1, `the gap between cards at ${width}px`)
      let start = columns[0]!.left - panel.left
      let end = panel.right - columns.at(-1)!.right
      assert.ok(Math.abs(start - end) < 1, `the margins at ${width}px are ${start}px and ${end}px`)
      assert.ok(start >= 24, `the margin at ${width}px is ${start}px`)
      assert.ok(columns.at(-1)!.right - columns[0]!.left <= 1901, `the grid stops growing at 1900px`)
      for (let [index, column] of columns.slice(1).entries()) {
        assert.ok(Math.abs(column.left - columns[index]!.right - gap) < 1, `the gap before column ${index + 2}`)
        assert.ok(Math.abs(column.width - columns[0]!.width) < 1, `the width of column ${index + 2}`)
      }
    }
  })

  it('reaches the fifth column by Tab after the fourth, and skips it while it hides', async (t) => {
    let { page } = await open(t, home, { width: 1900 })
    let lastRow = card(page, 'payments').getByRole('button', { name: /Recurring card payments/ })
    let stops = async (count: number) => {
      await lastRow.focus()
      let reached: string[] = []
      for (let index = 0; index < count; index++) {
        await page.keyboard.press('Tab')
        reached.push(
          await page.evaluate(() => {
            let focused = document.activeElement
            if (!focused?.closest('[data-docs-showcase]')) return 'outside'
            let label = focused instanceof HTMLInputElement ? focused.labels?.[0] : focused
            return label?.textContent?.trim() ?? ''
          }),
        )
      }
      return reached
    }

    assert.deepEqual(await stops(8), [
      'Create Release',
      'View Analytics',
      'Transaction alerts',
      'Security alerts',
      'Goal milestones',
      'Market updates',
      'Save Preferences',
      'outside',
    ])
    await page.setViewportSize({ width: 1899, height: 800 })
    assert.deepEqual(await stops(1), ['outside'])
  })

  it('answers each action of the fifth column on its card, by pointer and keyboard, and sends nothing', async (t) => {
    let { page, departures } = await open(t, home, { width: 1920 })
    let before = page.url()

    let track = card(page, 'distribute-track')
    await clickWithMouse(page, track.getByRole('button', { name: 'Create Release' }))
    await waitForText(status(track), 'Create Release opens the upload in an app. Nothing was uploaded.')

    let analytics = card(page, 'analytics')
    await analytics.getByRole('button', { name: 'View Analytics' }).focus()
    await page.keyboard.press('Enter')
    await waitForText(status(analytics), 'View Analytics opens the full report in an app. This demo stays here.')

    let notifications = card(page, 'notifications')
    let alert = (name: string) => notifications.getByRole('checkbox', { name })
    let save = notifications.getByRole('button', { name: 'Save Preferences' })
    let checked = () =>
      notifications.getByRole('checkbox').evaluateAll((boxes) => boxes.map((box) => (box as HTMLInputElement).checked))
    assert.deepEqual(await checked(), [true, true, false, false])
    await alert('Goal milestones').focus()
    await page.keyboard.press('Space')
    await clickWithMouse(page, notifications.getByText('Security alerts', { exact: true }))
    assert.deepEqual(await checked(), [true, false, true, false])
    await clickWithMouse(page, save)
    await waitForText(status(notifications), 'Saved: Transaction alerts and Goal milestones. Nothing left this page.')
    await alert('Transaction alerts').uncheck()
    await alert('Goal milestones').uncheck()
    await save.focus()
    await page.keyboard.press('Enter')
    await waitForText(status(notifications), 'Saved: no alerts. Nothing left this page.')

    assert.equal(page.url(), before)
    assert.deepEqual(departures, [])
  })

  it('lets pointers through the fade over the fifth column and raises its card while it holds focus', async (t) => {
    let { page } = await open(t, home, { width: 1920 })
    // The window's height puts Save Preferences under the fade only when its column is the longest,
    // so the test stretches the fade over it, which leaves what lets pointers through and what rises as they are.
    await page.addStyleTag({ content: '[data-docs-showcase-fade="bottom"] { height: 100% !important }' })
    let notifications = card(page, 'notifications')
    let save = notifications.getByRole('button', { name: 'Save Preferences' })

    await save.scrollIntoViewIfNeeded()
    assert.equal(await topmostAt(page, save), 'fade')
    await clickWithMouse(page, save)
    await waitForText(status(notifications), 'Saved: Transaction alerts and Security alerts.')
    assert.equal(await topmostAt(page, save), 'element')
    await save.blur()
    assert.equal(await topmostAt(page, save), 'fade')
  })

  it('keeps one gap between the cards of every column, and ends the columns close together at 1024px', async (t) => {
    let { page } = await open(t, home, { width: 1024 })
    let columns = await page.locator('[data-docs-showcase-column]').evaluateAll((columns) =>
      columns
        .filter((column) => column.getBoundingClientRect().width > 0)
        .map((column) => {
          let cells = [...column.children].map((cell) => ({
            cell: cell.getBoundingClientRect(),
            cards: [...cell.querySelectorAll('[data-slot="card"]')].map((card) => card.getBoundingClientRect()),
          }))
          return {
            tops: cells.map(({ cell, cards }) => Math.round(Math.min(...cards.map(({ top }) => top)) - cell.top)),
            gaps: cells.slice(1).map(({ cell }, index) => Math.round(cell.top - cells[index]!.cell.bottom)),
            end: cells.at(-1)!.cell.bottom,
          }
        }),
    )

    assert.deepEqual(columns.map(({ tops }) => tops).flat(), Array(9).fill(0))
    assert.deepEqual(columns.map(({ gaps }) => gaps).flat(), Array(6).fill(24))
    let ends = columns.map(({ end }) => end)
    let apart = Math.max(...ends) - Math.min(...ends)
    assert.ok(apart < 240, `the columns end within ${apart}px of each other`)
  })

  // At 1440px the first column is 330px wide, from 1400px 320px and at 1024px
  // 309px, and its four sidebar cards stacked into four rows while two fit
  // side by side (#571, #1519). At 640px and 500px three would fit and leave
  // Account alone on its row. At 320px two would wrap the labels.
  for (let [width, rows] of [
    [
      1440,
      [
        ['Planning', 'Support'],
        ['Overview', 'Account'],
      ],
    ],
    [
      1400,
      [
        ['Planning', 'Support'],
        ['Overview', 'Account'],
      ],
    ],
    [
      1024,
      [
        ['Planning', 'Support'],
        ['Overview', 'Account'],
      ],
    ],
    [
      640,
      [
        ['Planning', 'Support'],
        ['Overview', 'Account'],
      ],
    ],
    [
      500,
      [
        ['Planning', 'Support'],
        ['Overview', 'Account'],
      ],
    ],
    [
      390,
      [
        ['Planning', 'Support'],
        ['Overview', 'Account'],
      ],
    ],
    [
      360,
      [
        ['Planning', 'Support'],
        ['Overview', 'Account'],
      ],
    ],
    [320, [['Planning'], ['Support'], ['Overview'], ['Account']]],
  ] as const) {
    it(`lays out the sidebar cards in ${rows.length} rows at ${width}px, in the order Tab reaches them, each label on one line`, async (t) => {
      let { page } = await open(t, home, { width })
      let sidebars = card(page, 'sidebar-nav')

      assert.deepEqual(await sidebarRows(page), rows)
      assert.deepEqual(await wrappedLabels(page), [])
      assert.equal(await overflows(page), false)

      let buttons = sidebars.locator('[data-slot="sidebar-menu-button"]')
      let count = await buttons.count()
      await buttons.first().focus()
      let reached: string[] = []
      for (let index = 0; index < count; index++) {
        let group = await page.evaluate(
          () =>
            document.activeElement
              ?.closest('[data-slot="sidebar-group"]')
              ?.querySelector('[data-slot="sidebar-group-label"]')?.textContent ?? '',
        )
        if (reached.at(-1) !== group) reached.push(group)
        await page.keyboard.press('Tab')
      }
      assert.deepEqual(reached, rows.flat())
    })
  }

  for (let [width, fade] of [
    [1920, 256],
    [1280, 256],
    [1100, 320],
    [390, 192],
  ] as const) {
    it(`fades the gallery's last ${fade}px into the footer's line at ${width}px, as the reference does`, async (t) => {
      let { page } = await open(t, home, { width })

      let box = await page.locator('[data-docs-showcase-fade="bottom"]').boundingBox()
      let gallery = await page.locator('[data-docs-showcase]').boundingBox()
      let footer = page.locator('[data-docs-footer]')
      let line = await footer.boundingBox()
      assert.equal(box?.height, fade)
      assert.equal(Math.round(box!.y + box!.height), Math.round(gallery!.y + gallery!.height))
      assert.equal(Math.round(line!.y), Math.round(gallery!.y + gallery!.height))
      assert.equal(await footer.evaluate((element) => getComputedStyle(element).borderTopStyle), 'solid')
    })
  }

  for (let width of [1280, 1440]) {
    it(`lets pointers through the fade and raises a card above it while it holds focus at ${width}px`, async (t) => {
      let { page } = await open(t, home, { width })
      let payments = card(page, 'payments')
      let row = payments.getByRole('button', { name: /Recurring card payments/ })

      await row.scrollIntoViewIfNeeded()
      assert.equal(await topmostAt(page, row), 'fade')
      await clickWithMouse(page, row)
      await waitForText(status(payments), 'Recurring card payments opens its own page in an app.')

      await payments.getByRole('button', { name: /Scheduled transfers/ }).focus()
      assert.equal(await topmostAt(page, row), 'element')
      await page.keyboard.press('Tab')
      assert.ok(await isFocused(row))
      assert.equal(await topmostAt(page, row), 'element')
      await row.blur()
      assert.equal(await topmostAt(page, row), 'fade')
    })
  }

  it('shows on the page what each action of the cards did, and leaves the site for none of them', async (t) => {
    let { page, departures } = await open(t, home, { width: 1440 })
    let before = page.url()

    let history = card(page, 'contribution-history')
    let report = history.getByRole('button', { name: 'View Full Report' })
    await report.click()
    let months = history.getByRole('list', { name: 'Contributions by month' })
    await waitForText(months, 'April$750')
    await waitForText(months, 'Total$5,800')
    assert.equal(await history.getByRole('button', { name: 'Hide Full Report' }).getAttribute('aria-expanded'), 'true')

    let payout = card(page, 'payout-threshold')
    assert.deepEqual(await payoutAmounts(payout), {
      currency: 'USD — United States Dollar',
      shown: '$2,500.00 $50 (MIN) $10,000 (MAX)',
      progress: '$2,500 of $10,000',
    })
    await payout.getByLabel('Preferred Currency').selectOption('eur')
    await waitForText(payout, '€2,500.00')
    assert.deepEqual(await payoutAmounts(payout), {
      currency: 'EUR — Euro',
      shown: '€2,500.00 €50 (MIN) €10,000 (MAX)',
      progress: '€2,500 of €10,000',
    })
    await payout.getByLabel('Preferred Currency').selectOption('jpy')
    await waitForText(payout, '¥2,500')
    assert.deepEqual(await payoutAmounts(payout), {
      currency: 'JPY — Japanese Yen',
      shown: '¥2,500 ¥50 (MIN) ¥10,000 (MAX)',
      progress: '¥2,500 of ¥10,000',
    })
    await payout.getByLabel('Preferred Currency').selectOption('eur')
    await waitForText(payout, '€2,500.00')
    await payout.getByLabel('Notes').fill('Pay out on the 15th.')
    await payout.getByRole('button', { name: 'Save Threshold' }).click()
    await waitForText(status(payout), 'Saved: payouts start at €2,500.00, in EUR — Euro.')

    for (let [name, title] of [
      ['dividend-income', 'Dividend income'],
      ['payout-threshold', 'Payout threshold'],
    ] as const) {
      let cell = card(page, name)
      await cell.getByRole('button', { name: `Dismiss ${title.toLowerCase()}` }).click()
      await waitForText(cell, `${title} dismissed.`)
      let undo = cell.getByRole('button', { name: 'Undo' })
      assert.ok(await isFocused(undo))
      await page.keyboard.press('Enter')
      let dismiss = cell.getByRole('button', { name: `Dismiss ${title.toLowerCase()}` })
      await dismiss.waitFor()
      assert.ok(await isFocused(dismiss))
    }
    assert.equal(await payout.getByLabel('Preferred Currency').inputValue(), 'eur')
    assert.equal(await payout.getByLabel('Notes').inputValue(), 'Pay out on the 15th.')
    await waitForText(status(payout), 'in EUR — Euro.')

    let milestone = card(page, 'new-milestone')
    let goal = milestone.getByLabel('Goal Name')
    await milestone.getByRole('button', { name: 'Create Goal' }).click()
    await waitForText(milestone.getByRole('alert'), 'Enter a name for the goal.')
    assert.equal(await goal.getAttribute('aria-invalid'), 'true')
    assert.ok(await isFocused(goal))
    await page.keyboard.type('New Car')
    assert.equal(await goal.getAttribute('aria-invalid'), null)
    await milestone.getByRole('button', { name: 'Create Goal' }).click()
    await waitForText(status(milestone), 'Created \u201cNew Car\u201d: $15,000 by Dec 2027.')
    await milestone.getByLabel('Target Amount').fill('$20,000')
    await milestone.getByRole('button', { name: 'Cancel' }).click()
    await waitForText(status(milestone), 'Cancelled. Nothing was saved.')
    assert.equal(await goal.inputValue(), '')
    assert.equal(await milestone.getByLabel('Target Amount').inputValue(), '$15,000')

    let access = card(page, 'account-access')
    let email = access.getByLabel('Email Address')
    let password = access.getByRole('textbox', { name: 'Sample Password', exact: true })
    assert.equal(await access.getByLabel(/current password/i).count(), 0)
    assert.equal(await password.inputValue(), '')
    let update = access.getByRole('button', { name: 'Update Security' })
    await update.click()
    await waitForText(access.getByRole('alert').first(), 'Enter an email address, such as name@example.com.')
    assert.ok(await isFocused(email))
    assert.equal(await password.getAttribute('aria-invalid'), 'true')
    await waitForText(access.getByRole('alert').nth(1), 'Enter a sample password. This demo keeps nothing.')
    await page.keyboard.type('artist@studio.example')
    await password.fill('correct horse')
    await update.click()
    await waitForText(status(access), 'Security updated for artist@studio.example.')
    assert.equal(await password.inputValue(), '')
    assert.equal(await access.getByRole('alert').count(), 0)
    await access.getByRole('button', { name: /Danger Zone/ }).click()
    await waitForText(status(access), 'Danger Zone opens the archive settings in an app. Nothing was archived.')

    let payments = card(page, 'payments')
    await clickWithMouse(page, payments.getByRole('button', { name: /Change transfer limit/ }))
    await waitForText(status(payments), 'Change transfer limit opens its own page in an app.')

    assert.equal(page.url(), before)
    assert.deepEqual(departures, [])
  })

  it('says where Forgot? leads, by a press beside its text and from the keyboard between the two fields', async (t) => {
    let { page, departures } = await open(t, home, { width: 1440 })
    let access = card(page, 'account-access')
    let forgot = access.getByRole('button', { name: 'Forgot?' })
    let answer = 'Forgot? opens the password reset in an app. Nothing was sent.'
    let before = page.url()

    await clickWithMouse(page, access.getByLabel('Email Address'))
    let box = (await forgot.boundingBox())!
    await page.mouse.click(box.x + box.width / 2, box.y - 2)
    await waitForText(status(access), answer)

    await access.getByRole('button', { name: /Danger Zone/ }).click()
    await waitForText(status(access), 'Nothing was archived.')
    await access.getByLabel('Email Address').focus()
    await page.keyboard.press('Tab')
    assert.ok(await isFocused(forgot))
    await page.keyboard.press('Enter')
    await waitForText(status(access), answer)
    assert.ok(await isFocused(forgot))
    await page.keyboard.press('Tab')
    assert.ok(await isFocused(access.getByRole('textbox', { name: 'Sample Password', exact: true })))
    assert.equal(page.url(), before)
    assert.deepEqual(departures, [])
  })

  it('keeps the amounts in the currency the select shows after a reload, which Firefox restores', async (t) => {
    let { page } = await open(t, home, { width: 1440 })
    let payout = card(page, 'payout-threshold')

    await payout.getByLabel('Preferred Currency').selectOption('gbp')
    await waitForText(payout, '£2,500.00')
    await page.reload({ waitUntil: 'domcontentloaded' })
    await hydrated(page)

    let { currency, shown, progress } = await payoutAmounts(card(page, 'payout-threshold'))
    let sign = { 'USD — United States Dollar': '$', 'GBP — British Pound': '£' }[currency]
    assert.ok(sign, `the select shows ${currency}`)
    assert.equal(shown, `${sign}2,500.00 ${sign}50 (MIN) ${sign}10,000 (MAX)`)
    assert.equal(progress, `${sign}2,500 of ${sign}10,000`)
  })

  it('keeps only phrasing content inside the row buttons, which the mouse, Enter and Space still press', async (t) => {
    let { page } = await open(t, home, { width: 1440 })
    let payments = card(page, 'payments')
    let access = card(page, 'account-access')
    let rows = payments
      .locator('[data-slot="item-group"] > [role="listitem"] > button')
      .or(access.getByRole('button', { name: /Danger Zone/ }))

    assert.equal(await rows.count(), 4)
    assert.deepEqual(await rows.evaluateAll(flowContentIn), [])

    await clickWithMouse(
      page,
      payments.getByRole('button', {
        name: 'Scheduled transfers Set up a transfer to send at a later date.',
        exact: true,
      }),
    )
    await waitForText(status(payments), 'Scheduled transfers opens its own page in an app.')
    await payments
      .getByRole('button', { name: 'Recurring card payments Manage your repeated card transactions.', exact: true })
      .focus()
    await page.keyboard.press('Space')
    await waitForText(status(payments), 'Recurring card payments opens its own page in an app.')

    let danger = access.getByRole('button', { name: 'Danger Zone Archive account and remove catalog', exact: true })
    await danger.focus()
    await page.keyboard.press('Enter')
    await waitForText(status(access), 'Danger Zone opens the archive settings in an app. Nothing was archived.')
  })

  it('opens the alert dialog and the quick actions from the keyboard, and gives focus back', async (t) => {
    let { page } = await open(t, home)
    let elements = card(page, 'ui-elements')
    let trigger = elements.getByRole('button', { name: 'Alert Dialog' })

    await trigger.focus()
    await page.keyboard.press('Enter')
    let dialog = page.getByRole('alertdialog', { name: 'Allow accessory to connect?' })
    await dialog.waitFor()
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden' })
    assert.ok(await isFocused(trigger))

    let actions = elements.getByRole('button', { name: 'Open quick actions' })
    await actions.focus()
    await page.keyboard.press('Enter')
    let menu = page.getByRole('menu')
    await menu.getByRole('menuitem', { name: 'Mute Conversation' }).waitFor()
    await page.keyboard.press('Escape')
    await menu.waitFor({ state: 'hidden' })
    assert.ok(await isFocused(actions))
  })

  it("marks the sidebar row the reader presses, and leaves the page's shortcuts alone inside the gallery", async (t) => {
    let { page } = await open(t, home)
    let gallery = page.locator('[data-docs-showcase]')
    let reports = gallery.getByRole('button', { name: 'Reports' })

    await reports.click()
    assert.equal(await reports.getAttribute('aria-pressed'), 'true')
    assert.equal(await gallery.getByRole('button', { name: 'Documents' }).getAttribute('aria-pressed'), 'false')
    assert.equal(await gallery.getByRole('button', { name: 'Analytics' }).getAttribute('aria-pressed'), 'true')

    await page.evaluate(() => {
      let presses: KeyboardEvent[] = []
      Object.assign(window, { shortcutPresses: presses })
      window.addEventListener(
        'keydown',
        (event) => {
          if ((event.ctrlKey || event.metaKey) && !['Control', 'Meta'].includes(event.key)) presses.push(event)
        },
        { capture: true },
      )
    })
    await reports.focus()
    for (let key of ['Control+b', 'Control+k', 'Meta+k']) await page.keyboard.press(key)
    assert.deepEqual(
      await page.evaluate(() =>
        (window as unknown as { shortcutPresses: KeyboardEvent[] }).shortcutPresses.map(
          (event) => `${event.metaKey ? 'Meta' : 'Control'}+${event.key}:${event.defaultPrevented}`,
        ),
      ),
      ['Control+b:false', 'Control+k:false', 'Meta+k:false'],
    )
    assert.equal(await page.getByRole('dialog', { name: 'Search the docs' }).isVisible(), false)
  })

  it('keeps the gallery running when a page opens in place, the home page itself too', async (t) => {
    let { page, departures } = await open(t, home)
    let brand = page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Home' })
    let reports = page.locator('[data-docs-showcase]').getByRole('button', { name: 'Reports' })

    await brand.click()
    await page.waitForURL((url) => url.pathname === home)
    await reports.click()
    assert.equal(await reports.getAttribute('aria-pressed'), 'true')
    assert.equal(await page.locator('[data-docs-showcase-canvas]').getAttribute('inert'), null)

    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Docs', exact: true }).click()
    await waitForText(heading(page), 'Introduction')
    await brand.click()
    await waitForText(heading(page), 'shadcn components for Remix V3')
    await card(page, 'ui-elements').getByRole('button', { name: 'Alert Dialog' }).click()
    await page.getByRole('alertdialog').waitFor()
    assert.deepEqual(departures, [])
  })

  it('follows the device, then the theme the reader switches to', async (t) => {
    let { page } = await open(t, home, { colorScheme: 'dark' })
    let colors = () =>
      card(page, 'savings-targets')
        .locator('[data-slot="card"]')
        .evaluate((element) => {
          let style = getComputedStyle(element)
          return `${style.backgroundColor} ${style.color}`
        })

    let dark = await colors()
    await themeButton(page, 'light').click()
    let light = await colors()
    assert.notEqual(light, dark)
    await themeButton(page, 'dark').click()
    assert.equal(await colors(), dark)
  })

  it('keeps the Menu, GitHub and the theme in the narrow header, home, the docs and the components in the Menu', async (t) => {
    let { page } = await open(t, home, { width: 390 })
    let header = page.locator('[data-docs-header]')

    assert.ok(await header.getByRole('link', { name: 'GitHub' }).isVisible())
    assert.ok(await themeButton(page, 'dark').isVisible())
    assert.equal(await page.getByRole('navigation', { name: 'Main' }).isVisible(), false)
    assert.ok(await page.locator('main').getByRole('link', { name: 'Get Started' }).isVisible())
    assert.ok(await page.locator('main').getByRole('link', { name: 'View Components' }).isVisible())

    await header.getByRole('button', { name: 'Menu' }).click()
    let menu = page.getByRole('dialog', { name: 'Menu' })
    let first = await menu.getByRole('link').evaluateAll((links) => links.slice(0, 3).map((link) => link.textContent))
    assert.deepEqual(first, ['Home', 'Docs', 'Components'])
    await menu.getByRole('link', { name: 'Components' }).first().click()
    await waitForText(heading(page), 'Components')
  })

  for (let width of [1280, 390]) {
    it(`reads and links without JavaScript at ${width}px, and keeps the gallery still with a note`, async (t) => {
      let { page, departures } = await open(t, home, { width, javaScript: false })
      let main = page.locator('main')

      assert.equal(await heading(page).textContent(), 'shadcn components for Remix V3')
      assert.ok(await page.getByText('The examples run with JavaScript.').isVisible())
      assert.equal(await page.locator('[data-docs-copy-prompt]').isVisible(), false, 'only a script copies the prompt')
      assert.equal(await overflows(page), false)
      await assertShowcaseStill(page)

      for (let [name, path, title] of [
        ['AI Elements for chat and agents', 'docs/ai-elements/', 'AI Elements'],
        ['Get Started', 'docs/installation/', 'Installation'],
        ['View Components', 'docs/components/', 'Components'],
      ] as const) {
        await page.goto(home)
        await main.getByRole('link', { name }).click()
        await waitForText(heading(page), title)
        assert.equal(new URL(page.url()).pathname, href(path))
      }
      assert.deepEqual(departures, [])
    })
  }

  it('keeps the gallery still and says so once its script is late', async (t) => {
    let { page, departures } = await open(t, home, { block: '**/showcase.tsx.js' })

    await page.getByText('The examples run with JavaScript.').waitFor({ timeout: 10_000 })
    await assertShowcaseStill(page)
    assert.deepEqual(departures, [])
  })

  for (let [label, options] of [
    ['wide and light', { width: 1280, colorScheme: 'light' }],
    ['wide and dark', { width: 1280, colorScheme: 'dark' }],
    ['wider, with four columns, and light', { width: 1440, colorScheme: 'light' }],
    ['widest, with five columns, and light', { width: 1920, colorScheme: 'light' }],
    ['widest, with five columns, and dark', { width: 1920, colorScheme: 'dark' }],
    ['narrow and dark', { width: 390, colorScheme: 'dark' }],
  ] as const) {
    it(`finds no WCAG 2.2 A or AA violations, ${label}`, async (t) => {
      let { page } = await open(t, home, options)
      let violations = await findAccessibilityViolations(page)
      assert.deepEqual(violations, [], violations.join('\n'))
    })
  }

  it('finds none after the gallery was used, with its report, results and errors showing', async (t) => {
    let { page } = await open(t, home, { width: 1920, colorScheme: 'dark' })

    await page.locator('[data-docs-showcase]').getByRole('button', { name: 'Reports' }).click()
    await card(page, 'ui-elements').getByLabel('Name').fill('Ada Lovelace')
    await card(page, 'contribution-history').getByRole('button', { name: 'View Full Report' }).click()
    await card(page, 'dividend-income').getByRole('button', { name: 'Dismiss dividend income' }).click()
    await card(page, 'payments')
      .getByRole('button', { name: /Scheduled transfers/ })
      .click()
    await waitForText(status(card(page, 'payments')), 'Scheduled transfers')
    await card(page, 'new-milestone').getByRole('button', { name: 'Create Goal' }).click()
    await card(page, 'account-access').getByRole('button', { name: 'Update Security' }).click()
    await card(page, 'account-access').getByRole('alert').nth(1).waitFor()
    await card(page, 'payout-threshold').getByRole('button', { name: 'Save Threshold' }).click()
    await waitForText(status(card(page, 'payout-threshold')), 'Saved')
    for (let [name, action] of [
      ['distribute-track', 'Create Release'],
      ['analytics', 'View Analytics'],
      ['notifications', 'Save Preferences'],
    ] as const) {
      await card(page, name).getByRole('button', { name: action }).click()
      await status(card(page, name)).filter({ hasText: /\w/ }).waitFor()
    }
    // The clicks leave the page scrolled wherever the last card was, which the
    // cards' heights and the fonts decide. There the sticky header may cover
    // part of a gallery control, and axe then measures only what shows, which
    // no reader meets, since scrolling brings it out from under the header. So
    // axe checks the used gallery from the top, as the other tests do.
    await page.evaluate(() => window.scrollTo(0, 0))
    let violations = await findAccessibilityViolations(page)
    assert.deepEqual(violations, [], violations.join('\n'))
  })
})
