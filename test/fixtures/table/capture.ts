// Captures the Table examples and the Data Table recipe in headless Chromium
// for UI reviews: the desktop and narrow pages in both themes, a data table
// sorted and filtered with a mixed page and a selected row the filter hides,
// the loading, error and empty states, forced colors, right-to-left text,
// the paged table at 320px with text at 200%, the page a browser without
// JavaScript shows on page 2, and the Columns, row actions and With Actions
// menus open, also with a copy the clipboard refused, and /payments, whose
// table keeps its state in the URL, with and without JavaScript, and its
// filter typed into and sent with Enter where Remix can't take navigations in
// place. Run `bun run capture:table-examples`.
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { chromium } from 'playwright'
import type { Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'

import { createTableExamples } from './server.tsx'

interface Shot {
  name: string
  width: number
  colorScheme: 'light' | 'dark'
  forcedColors?: 'active'
  // The root font size, such as 32px for text at 200%.
  fontSize?: string
  javaScript?: boolean
  // A clipboard that refuses every write, as a browser that doesn't allow it.
  refuseClipboard?: boolean
  // No window.navigation, as a browser where Remix can't take a navigation in place.
  withoutInterception?: boolean
  path?: string
  // Capture only this section or example, after an optional interaction.
  section?: string
  example?: string
  // Capture the window as it is.
  viewport?: boolean
  prepare?: (page: Page) => Promise<void>
}

function example(page: Page, title: string) {
  return page.locator(`[data-example="${title}"]`)
}

async function settle(page: Page) {
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
}

const desktop = 1280
const narrow = 390
// Opens the first payment's actions from the keyboard and presses Copy payment ID.
async function refuseCopy(page: Page) {
  let trigger = example(page, 'Payments').getByRole('button', { name: 'Actions for ken99@example.com' })
  await trigger.scrollIntoViewIfNeeded()
  await trigger.focus()
  await page.keyboard.press('Enter')
  await page.waitForFunction(() => document.activeElement?.textContent?.trim() === 'Copy payment ID')
  await page.keyboard.press('Enter')
  await page
    .getByRole('menu')
    .getByText(/^Couldn’t copy payment ID/)
    .waitFor()
  await page.waitForFunction(
    () =>
      document.activeElement?.matches(':focus-visible') &&
      document.activeElement.textContent?.trim() === 'Copy payment ID',
  )
}

const shots: Shot[] = [
  { name: 'desktop-light', width: desktop, colorScheme: 'light' },
  { name: 'desktop-dark', width: desktop, colorScheme: 'dark' },
  { name: 'narrow-light', width: narrow, colorScheme: 'light' },
  { name: 'narrow-dark', width: narrow, colorScheme: 'dark' },
  {
    name: 'paged-sorted-filtered-light',
    width: desktop,
    colorScheme: 'light',
    example: 'Paged',
    async prepare(page) {
      let table = example(page, 'Paged')
      await table.getByRole('checkbox', { name: 'Select customer01@example.com' }).check()
      await table.getByRole('checkbox', { name: 'Select customer03@example.com' }).check()
      await table.getByRole('checkbox', { name: 'Select customer10@example.com' }).check()
      await table.getByRole('button', { name: 'Amount' }).click()
      await table.getByRole('button', { name: 'Amount' }).click()
      await table.getByRole('searchbox', { name: 'Filter emails' }).fill('customer0')
      await table.getByRole('searchbox', { name: 'Filter emails' }).press('Tab')
    },
  },
  {
    name: 'controlled-dark',
    width: desktop,
    colorScheme: 'dark',
    example: 'Controlled',
    async prepare(page) {
      let table = example(page, 'Controlled')
      await table.getByRole('checkbox', { name: 'Select ken99@example.com' }).check()
      await table.getByRole('link', { name: 'Next' }).click()
      await table.getByRole('link', { name: 'Next' }).focus()
    },
  },
  {
    name: 'columns-menu-open-light',
    width: desktop,
    colorScheme: 'light',
    example: 'Payments',
    async prepare(page) {
      let table = example(page, 'Payments')
      await table.getByRole('button', { name: 'Columns', exact: true }).click()
      await page.getByRole('menuitemcheckbox', { name: 'Status' }).click()
      await table.locator('thead th[data-column="status"]').waitFor({ state: 'detached' })
      await page.getByRole('menuitemcheckbox', { name: 'Email' }).hover()
    },
  },
  {
    name: 'row-actions-open-dark',
    width: desktop,
    colorScheme: 'dark',
    example: 'Payments',
    async prepare(page) {
      await example(page, 'Payments').getByRole('button', { name: 'Actions for ken99@example.com' }).focus()
      await page.keyboard.press('Enter')
      await page.waitForFunction(() => document.activeElement?.textContent?.trim() === 'Copy payment ID')
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('ArrowDown')
    },
  },
  {
    name: 'copy-refused-light',
    width: desktop,
    colorScheme: 'light',
    refuseClipboard: true,
    example: 'Payments',
    prepare: refuseCopy,
  },
  {
    name: 'copy-refused-320-text-200-dark',
    width: 320,
    colorScheme: 'dark',
    fontSize: '32px',
    refuseClipboard: true,
    example: 'Payments',
    prepare: refuseCopy,
  },
  {
    name: 'controlled-row-actions-light',
    width: desktop,
    colorScheme: 'light',
    example: 'Controlled',
    async prepare(page) {
      await example(page, 'Controlled').getByRole('button', { name: 'Actions for Abe45@example.com' }).click()
      await page.getByRole('menuitem', { name: 'Remove payment' }).hover()
    },
  },
  {
    name: 'with-actions-open-light',
    width: desktop,
    colorScheme: 'light',
    example: 'With Actions',
    async prepare(page) {
      await example(page, 'With Actions').getByRole('button', { name: 'Actions for USB-C hub', exact: true }).focus()
      await page.keyboard.press('Enter')
      await page.waitForFunction(() => document.activeElement?.textContent?.trim() === 'Duplicate')
    },
  },
  {
    name: 'with-actions-open-dark',
    width: desktop,
    colorScheme: 'dark',
    example: 'With Actions',
    async prepare(page) {
      await example(page, 'With Actions')
        .getByRole('button', { name: 'Actions for Wireless mouse', exact: true })
        .click()
      await page.getByRole('menuitem', { name: 'Delete' }).hover()
    },
  },
  { name: 'states-light', width: desktop, colorScheme: 'light', section: 'states' },
  {
    name: 'server-error-light',
    width: desktop,
    colorScheme: 'light',
    example: 'Server results',
    async prepare(page) {
      let table = example(page, 'Server results')
      await table.getByRole('searchbox', { name: 'Filter emails' }).fill('fail')
      await table.getByRole('alert').waitFor()
    },
  },
  {
    name: 'forced-colors',
    width: desktop,
    colorScheme: 'light',
    forcedColors: 'active',
    example: 'Payments',
    async prepare(page) {
      let table = example(page, 'Payments')
      await table.getByRole('checkbox', { name: 'Select Abe45@example.com' }).check()
      await table.getByRole('button', { name: 'Email' }).focus()
      await page.keyboard.press('Enter')
    },
  },
  { name: 'right-to-left-dark', width: desktop, colorScheme: 'dark', section: 'direction' },
  {
    name: 'paged-320-text-200-light',
    width: 320,
    colorScheme: 'light',
    fontSize: '32px',
    example: 'Paged',
  },
  {
    name: 'without-javascript-page-2-light',
    width: desktop,
    colorScheme: 'light',
    javaScript: false,
    path: '/?page=2',
    example: 'Paged',
  },
  {
    name: 'in-the-url-light',
    width: desktop,
    colorScheme: 'light',
    path: '/payments?q=customer1&sort=-amount&size=5',
    async prepare(page) {
      await page.getByRole('checkbox', { name: 'Select customer14@example.com' }).check()
      await page.getByRole('button', { name: 'Amount' }).focus()
    },
  },
  {
    name: 'in-the-url-typed-light',
    width: desktop,
    colorScheme: 'light',
    path: '/payments?sort=amount&page=2&size=5',
    async prepare(page) {
      await page.getByRole('searchbox', { name: 'Filter emails' }).focus()
      await page.keyboard.type('customer1')
      await page.waitForURL(/\?q=customer1&sort=amount&size=5$/)
      await page.locator('table:not([aria-busy])').waitFor()
    },
  },
  {
    name: 'in-the-url-without-interception-typed-light',
    width: desktop,
    colorScheme: 'light',
    withoutInterception: true,
    path: '/payments?sort=amount&page=2&size=5',
    async prepare(page) {
      await page.getByRole('searchbox', { name: 'Filter emails' }).focus()
      await page.keyboard.type('customer1')
      await page.waitForLoadState('load')
    },
  },
  {
    name: 'in-the-url-without-interception-enter-light',
    width: desktop,
    colorScheme: 'light',
    withoutInterception: true,
    path: '/payments?sort=amount&page=2&size=5',
    async prepare(page) {
      await page.getByRole('searchbox', { name: 'Filter emails' }).focus()
      await page.keyboard.type('customer1')
      await page.keyboard.press('Enter')
      await page.waitForURL(/\?q=customer1&sort=amount&size=5$/)
      await page.locator('html[data-ready]').waitFor({ state: 'attached' })
      await page.getByRole('searchbox', { name: 'Filter emails' }).focus()
    },
  },
  {
    name: 'in-the-url-narrow-dark',
    width: narrow,
    colorScheme: 'dark',
    path: '/payments?sort=email&page=3&size=5',
  },
  {
    name: 'in-the-url-without-javascript-light',
    width: desktop,
    colorScheme: 'light',
    javaScript: false,
    path: '/payments?q=customer1&sort=-amount&page=2&size=5',
  },
]

const output = fileURLToPath(new URL('../../../docs/images/table/', import.meta.url))
mkdirSync(output, { recursive: true })

let examples = await createTableExamples()
let server = await createTestServer(examples.fetch)
let browser = await chromium.launch()

try {
  for (let shot of shots) {
    let javaScript = shot.javaScript ?? true
    let page = await browser.newPage({ viewport: { width: shot.width, height: 900 }, javaScriptEnabled: javaScript })
    await page.emulateMedia({
      colorScheme: shot.colorScheme,
      forcedColors: shot.forcedColors ?? 'none',
      reducedMotion: 'reduce',
    })
    if (shot.refuseClipboard) {
      await page.addInitScript(() => {
        Object.defineProperty(navigator, 'clipboard', {
          configurable: true,
          value: { writeText: () => Promise.reject(new DOMException('Write permission denied.', 'NotAllowedError')) },
        })
      })
    }
    if (shot.withoutInterception) {
      await page.addInitScript(() =>
        Object.defineProperty(window, 'navigation', { configurable: true, value: undefined }),
      )
    }
    await page.goto(new URL(shot.path ?? '/', server.baseUrl).href)
    if (javaScript) await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    if (shot.fontSize) await page.locator('html').evaluate((html, size) => (html.style.fontSize = size), shot.fontSize)

    if (!shot.viewport) {
      let height = await page.evaluate(() => document.documentElement.scrollHeight)
      await page.setViewportSize({ width: shot.width, height })
    }
    await shot.prepare?.(page)
    if (javaScript) await settle(page)

    let path = `${output}${shot.name}.png`
    let target = shot.section
      ? page.locator(`section[aria-labelledby="${shot.section}"]`)
      : shot.example
        ? example(page, shot.example)
        : undefined
    if (target) {
      // The target's box and an open menu's, with a margin for focus rings.
      let clip = await target.evaluate((element) => {
        let boxes = [element, ...document.querySelectorAll('[role="menu"]:popover-open')].map((box) =>
          box.getBoundingClientRect(),
        )
        let margin = 16
        let left = Math.max(0, Math.min(...boxes.map((box) => box.left)) - margin)
        let top = Math.max(0, Math.min(...boxes.map((box) => box.top)) + window.scrollY - margin)
        let right = Math.min(document.documentElement.clientWidth, Math.max(...boxes.map((box) => box.right)) + margin)
        let bottom = Math.max(...boxes.map((box) => box.bottom)) + window.scrollY + margin
        return { x: left, y: top, width: right - left, height: bottom - top }
      })
      await page.screenshot({ path, clip, fullPage: true })
    } else {
      await page.screenshot({ path })
    }

    await page.close()
    process.stdout.write(`✓ docs/images/table/${shot.name}.png\n`)
  }
} finally {
  await browser.close()
  await server.close()
  await examples.close()
}
