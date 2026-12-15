// Captures every block in headless Chromium for UI reviews: each on a wide
// and a narrow window in both themes, and in the interaction that sets it
// apart, such as a menu, a popover, a sheet, a collapsed sidebar, a
// submitted login or signup or a dashboard row's drawer, and a block with a
// cover twice in one document, light and dark, also with a label of the
// second copy clicked. Run `bun run capture:blocks-examples`; it writes
// docs/images/blocks/. Name categories or blocks after `--`, such as `-- login`,
// to capture only those.
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { chromium } from 'playwright'
import type { Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'

import { blocks } from './page.tsx'
import { createBlockExamples } from './server.tsx'

interface State {
  /** What the screenshot shows, in its file name, such as `version-menu`. */
  name: string
  width: number
  prepare: (page: Page) => Promise<void>
}

const desktop = 1280
const narrow = 390

async function openSheet(page: Page) {
  await page.locator('[data-sidebar="trigger"]:visible').first().click()
  await page.locator('dialog[data-slot="sidebar"][open]').waitFor()
}

async function openMenu(page: Page, name: string) {
  await page.getByRole('button', { name, exact: true }).click()
  await page.getByRole('menu').first().waitFor()
}

const sheet: State = { name: 'sheet-narrow', width: narrow, prepare: openSheet }

/** Fills a login form from the keyboard and submits it, so the demo says what it would send. */
function submitted(width: number, password = true): State {
  return {
    name: width === narrow ? 'submitted-narrow' : 'submitted',
    width,
    async prepare(page) {
      await page.getByLabel('Email', { exact: true }).fill('reader@example.com')
      if (password) await page.getByLabel('Password', { exact: true }).fill('a secret')
      await page.getByLabel('Email', { exact: true }).press('Enter')
      await page.getByRole('status').getByText('Demo: nothing was sent.').waitFor()
      await page.getByRole('button', { name: 'Login', exact: true }).focus()
    },
  }
}

/** Fills each field a signup form has from the keyboard and submits it, so the demo says what it would send. */
function signedUp(width: number): State {
  return {
    name: width === narrow ? 'submitted-narrow' : 'submitted',
    width,
    async prepare(page) {
      let values: Array<[string, string]> = [
        ['Full Name', 'Robin Reader'],
        ['Email', 'reader@example.com'],
        ['Password', 'a long secret'],
        ['Confirm Password', 'a long secret'],
      ]
      for (let [label, value] of values) {
        let field = page.getByLabel(label, { exact: true })
        if (await field.count()) await field.fill(value)
      }
      await page.getByLabel('Email', { exact: true }).press('Enter')
      await page.getByRole('status').getByText('Demo: nothing was sent.').waitFor()
      await page.getByRole('button', { name: 'Create Account', exact: true }).focus()
    },
  }
}

/** Each block's own interactions. */
const states: Record<string, State | State[]> = {
  'sidebar-01': { name: 'version-menu', width: desktop, prepare: (page) => openMenu(page, 'Documentation v1.0.1') },
  'sidebar-02': sheet,
  'sidebar-03': sheet,
  'sidebar-04': sheet,
  'sidebar-05': {
    name: 'two-sections-open',
    width: desktop,
    async prepare(page) {
      await page.locator('summary', { hasText: 'Getting Started' }).click()
    },
  },
  'sidebar-06': {
    name: 'submenu',
    width: desktop,
    prepare: (page) => openMenu(page, 'Build Your Application'),
  },
  'sidebar-07': {
    name: 'collapsed-tooltip',
    width: desktop,
    async prepare(page) {
      await page.keyboard.press('Control+b')
      await page.locator('[data-slot="sidebar"][data-state="collapsed"]').waitFor({ state: 'attached' })
      await page.locator('summary', { hasText: 'Models' }).hover()
      await page.locator('[data-slot="tooltip-content"]:popover-open').waitFor()
    },
  },
  'sidebar-08': {
    name: 'user-menu',
    width: desktop,
    prepare: (page) => openMenu(page, 'AM Alex Morgan alex@example.com'),
  },
  'sidebar-09': {
    name: 'drafts-unread',
    width: desktop,
    async prepare(page) {
      await page.getByRole('button', { name: 'Drafts' }).click()
      await page.getByRole('heading', { level: 2, name: 'Drafts' }).waitFor()
      await page.getByRole('switch', { name: 'Unreads' }).click()
    },
  },
  'sidebar-10': {
    name: 'page-actions',
    width: desktop,
    async prepare(page) {
      await page.locator('[aria-label="Page actions"]:popover-open').waitFor()
    },
  },
  'sidebar-11': {
    name: 'tree-keyboard',
    width: desktop,
    async prepare(page) {
      let lib = page.getByRole('button', { name: 'lib', exact: true })
      await lib.focus()
      await page.keyboard.press('Enter')
      await page.keyboard.press('Tab')
    },
  },
  'sidebar-12': {
    name: 'day-picked',
    width: desktop,
    async prepare(page) {
      await page.getByRole('button', { name: 'Tuesday, October 20, 2026' }).click()
    },
  },
  'sidebar-13': {
    name: 'section-focus',
    width: desktop,
    async prepare(page) {
      let appearance = page.getByRole('dialog', { name: 'Settings' }).getByRole('link', { name: 'Appearance' })
      await appearance.hover()
      for (let step = 0; step < 20 && !(await appearance.evaluate((link) => link === document.activeElement)); step++) {
        await page.keyboard.press('Tab')
      }
    },
  },
  'sidebar-14': sheet,
  'sidebar-15': { name: 'team-menu', width: desktop, prepare: (page) => openMenu(page, 'Acme Inc') },
  'sidebar-16': sheet,
  'login-01': submitted(desktop),
  'login-02': submitted(narrow),
  'login-03': {
    name: 'provider-pressed',
    width: desktop,
    async prepare(page) {
      await page.getByRole('button', { name: 'Login with Apple' }).click()
      await page.getByRole('status').getByText('Demo: nothing was sent.').waitFor()
    },
  },
  'login-04': submitted(desktop),
  'login-05': submitted(narrow, false),
  'signup-01': signedUp(desktop),
  'signup-02': signedUp(narrow),
  'signup-03': signedUp(desktop),
  'signup-04': {
    name: 'provider-pressed',
    width: desktop,
    async prepare(page) {
      await page.getByRole('button', { name: 'Sign up with Apple' }).click()
      await page.getByRole('status').getByText('Demo: nothing was sent.').waitFor()
    },
  },
  'signup-05': signedUp(narrow),
  'dashboard-01': [
    {
      // Cover page dragged past the next two rows and still held, which move out of its way.
      name: 'row-dragged',
      width: desktop,
      async prepare(page) {
        let table = page.getByRole('table', { name: 'Document sections' })
        let handle = table.getByRole('button', { name: 'Reorder Cover page' })
        await handle.evaluate((element) => element.scrollIntoView({ block: 'center' }))
        let from = (await handle.boundingBox())!
        let to = (await table.getByRole('button', { name: 'Reorder Executive summary' }).boundingBox())!
        let x = from.x + from.width / 2
        await page.mouse.move(x, from.y + from.height / 2)
        await page.mouse.down()
        await page.mouse.move(x, to.y + to.height / 2 + 4, { steps: 8 })
        await table.locator('tbody tr[data-dragging]').waitFor()
      },
    },
    {
      name: 'row-drawer',
      width: desktop,
      async prepare(page) {
        await page
          .getByRole('table', { name: 'Document sections' })
          .getByRole('button', { name: 'Cover page', exact: true })
          .click()
        await page.getByRole('dialog', { name: 'Cover page', exact: true }).waitFor()
      },
    },
    {
      // A row's limit typed in the table and left unsaved, then its target saved in the drawer: the notice shows
      // above the page, clear of the pager, and the typed limit stays.
      name: 'saved',
      width: desktop,
      async prepare(page) {
        let table = page.getByRole('table', { name: 'Document sections' })
        await table.getByLabel('Limit of Cover page').fill('9')
        await table.getByRole('button', { name: 'Cover page', exact: true }).click()
        let drawer = page.getByRole('dialog', { name: 'Cover page', exact: true })
        await drawer.getByLabel('Target').fill('20')
        await drawer.getByRole('button', { name: 'Submit' }).click()
        await drawer.getByRole('button', { name: 'Done' }).click()
        await drawer.waitFor({ state: 'hidden' })
        await page.getByRole('button', { name: 'Go to last page' }).scrollIntoViewIfNeeded()
        await page
          .getByRole('region', { name: /Notifications/ })
          .getByText('Done')
          .waitFor()
      },
    },
    {
      // A row's target and limit typed in the table and left unsaved, the limit emptied, then Next and Previous:
      // the row shows what was typed again, and no save notice shows.
      name: 'paged-draft',
      width: desktop,
      async prepare(page) {
        let table = page.getByRole('table', { name: 'Document sections' })
        await table.getByLabel('Target of Cover page').fill('33')
        await table.getByLabel('Limit of Cover page').fill('')
        let pages = page.locator('[data-slot="data-table-page"]')
        await page.getByRole('button', { name: 'Go to next page' }).click()
        await pages.getByText('Page 2 of 7').waitFor()
        await page.getByRole('button', { name: 'Go to previous page' }).click()
        await pages.getByText('Page 1 of 7').waitFor()
        await table.getByLabel('Target of Cover page').scrollIntoViewIfNeeded()
      },
    },
    {
      // The account's initials, as they show while its picture loads or when it fails.
      name: 'avatar-fallback',
      width: desktop,
      async prepare(page) {
        // The picture is a data URL in the server's HTML, so the page's own policy refuses every image.
        await page.route(page.url(), async (route) => {
          let response = await route.fetch()
          await route.fulfill({
            response,
            headers: { ...response.headers(), 'content-security-policy': "img-src 'none'" },
          })
        })
        await page.reload()
        await page.locator('html[data-ready]').waitFor({ state: 'attached' })
        await page.locator('[data-slot="avatar-fallback"]').first().waitFor()
      },
    },
  ],
}

/** Clicks the second copy's Password label, so its own field shows the focus ring. */
async function focusSecondCopy(page: Page) {
  let form = page.locator('[data-pair]').nth(1).locator('form')
  await form
    .locator('label')
    .filter({ hasText: /^Password$/ })
    .click()
  await form.locator('input[name="password"]:focus').waitFor()
}

/** The blocks with a cover that also show twice in one document, light and dark, at `/<block>/pair`. */
const pairs = new Set(['login-04', 'signup-02', 'signup-04'])

/** The paired blocks whose second form's labels focus its own fields, which a shot shows. */
const pairedFields = new Set(['login-04', 'signup-02', 'signup-04'])

const only = process.argv.slice(2)
const chosen = blocks.filter((block) => only.length === 0 || only.includes(block.name) || only.includes(block.category))

const output = fileURLToPath(new URL('../../../docs/images/blocks/', import.meta.url))
mkdirSync(output, { recursive: true })

let examples = await createBlockExamples()
let server = await createTestServer(examples.fetch)
let browser = await chromium.launch()

async function capture(
  name: string,
  path: string,
  width: number,
  colorScheme: 'light' | 'dark',
  prepare?: (page: Page) => Promise<void>,
  fullPage = false,
) {
  let page = await browser.newPage({ viewport: { width, height: 800 } })
  await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
  await page.goto(new URL(path, server.baseUrl).href)
  await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  // Keeps the pointer off the rail at the window's corner.
  await page.mouse.move(width - 1, 1)
  await prepare?.(page)
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  await page.screenshot({ path: `${output}${name}.png`, fullPage })
  await page.close()
  process.stdout.write(`✓ docs/images/blocks/${name}.png\n`)
}

try {
  for (let block of chosen) {
    // A dashboard scrolls past its chart to its table, and a signup form past the window, so their shots take the whole page.
    let fullPage = block.category === 'dashboard' || block.category === 'signup'
    for (let colorScheme of ['light', 'dark'] as const) {
      await capture(`${block.name}-desktop-${colorScheme}`, `/${block.name}`, desktop, colorScheme, undefined, fullPage)
      await capture(`${block.name}-narrow-${colorScheme}`, `/${block.name}`, narrow, colorScheme, undefined, fullPage)
    }
    let own = states[block.name]
    if (!own) throw new Error(`${block.name} has no interactive state to capture`)
    let wholeState = block.category === 'signup'
    for (let state of [own].flat()) {
      await capture(
        `${block.name}-${state.name}-light`,
        `/${block.name}`,
        state.width,
        'light',
        state.prepare,
        wholeState,
      )
    }
    if (pairs.has(block.name)) {
      await capture(`${block.name}-pair-desktop`, `/${block.name}/pair`, desktop, 'light', undefined, true)
      if (pairedFields.has(block.name)) {
        await capture(`${block.name}-pair-second-focus`, `/${block.name}/pair`, desktop, 'light', focusSecondCopy, true)
      }
    }
  }
} finally {
  await browser.close()
  await server.close()
  await examples.close()
}
