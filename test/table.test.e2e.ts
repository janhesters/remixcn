import type { BrowserContext } from 'playwright'
import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createTableExamples } from './fixtures/table/server.tsx'

interface OpenOptions {
  // off: the browser runs no script. never: scripting is on, but the page's scripts never load.
  javaScript?: 'on' | 'off' | 'never'
  path?: string
  width?: number
  colorScheme?: 'light' | 'dark'
  // How the clipboard answers a write; it records each one. Leaves the browser's own clipboard when unset.
  clipboard?: 'resolve' | 'reject'
  // What Remix finds of the Navigation API it takes navigations in place with: all of it, no window.navigation, or no
  // NavigateEvent.prototype.sourceElement. Without either, it leaves every navigation to the browser.
  interception?: 'on' | 'no-navigation' | 'no-source-element'
}

async function open(
  t: TestContext,
  {
    javaScript = 'on',
    path = '/',
    width = 1280,
    colorScheme = 'light',
    clipboard,
    interception = 'on',
  }: OpenOptions = {},
) {
  let examples = await createTableExamples()
  t.after(() => void examples.close())

  let server = await createTestServer(examples.fetch)
  // Cleanups run in the order they're registered, and the server's close waits for every request a context still
  // holds, so close the context first. In CI, a test without JavaScript stalled in that close (#93, #198).
  let context: BrowserContext | undefined
  t.after(() => context?.close())
  let page = await t.serve(server)
  if (javaScript === 'off') {
    context = await page.context().browser()!.newContext({ javaScriptEnabled: false, baseURL: server.baseUrl })
    page = await context.newPage()
  }

  let errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
  if (javaScript === 'never') {
    await page.route('**/assets/**', (route) =>
      route.request().url().endsWith('.css') ? route.continue() : route.abort(),
    )
  }
  if (clipboard) {
    await page.addInitScript((answer) => {
      let writes: string[] = []
      Object.assign(window, { clipboardWrites: writes })
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (text: string) => {
            writes.push(text)
            if (answer === 'reject') throw new DOMException('Write permission denied.', 'NotAllowedError')
          },
        },
      })
    }, clipboard)
  }
  if (interception !== 'on') {
    await page.addInitScript((missing) => {
      if (missing === 'no-navigation')
        Object.defineProperty(window, 'navigation', { configurable: true, value: undefined })
      else if (typeof NavigateEvent === 'function')
        delete (NavigateEvent.prototype as { sourceElement?: unknown }).sourceElement
    }, interception)
  }
  await page.setViewportSize({ width, height: 720 })
  await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
  // Firefox holds load until the entry hydrated every client entry, so a hydrated page is read once its DOM is in.
  if (javaScript === 'on') {
    await page.goto(path, { waitUntil: 'domcontentloaded' })
    await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
  } else await page.goto(path)
  return { page, errors }
}

type Page = Awaited<ReturnType<typeof open>>['page']

function example(page: Page, title: string) {
  return page.locator(`[data-example="${title}"]`)
}

function rowIds(page: Page, title: string) {
  return example(page, title)
    .locator('tr[data-row-id]')
    .evaluateAll((rows) => rows.map((row) => row.getAttribute('data-row-id')))
}

function emails(page: Page, title: string) {
  return example(page, title)
    .locator('tr[data-row-id] th[scope="row"]')
    .evaluateAll((cells) => cells.map((cell) => cell.textContent))
}

const ids = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, index) => `pay-${String(from + index).padStart(3, '0')}`)

describe('Table and Data Table examples', () => {
  it('serve every table as HTML that works without JavaScript, page links included', async (t) => {
    let { page } = await open(t, { javaScript: 'off' })
    let paged = example(page, 'Paged')

    assert.deepEqual(await rowIds(page, 'Paged'), ids(1, 10))
    assert.ok(await page.locator('[data-slot="data-table-pending"]').first().isVisible())
    assert.equal(await paged.getByRole('button', { name: 'Amount' }).isDisabled(), true)
    assert.equal(await paged.getByRole('checkbox', { name: 'Select customer01@example.com' }).isDisabled(), true)

    await paged.getByRole('link', { name: 'Next' }).click()
    await page.waitForURL(/\?page=2$/)
    assert.deepEqual(await rowIds(page, 'Paged'), ids(11, 20))
    assert.equal(await example(page, 'Paged').locator('[data-slot="data-table-page"]').textContent(), 'Page 2 of 3')

    await example(page, 'Paged').getByRole('link', { name: 'Next' }).click()
    await page.waitForURL(/\?page=3$/)
    assert.deepEqual(await rowIds(page, 'Paged'), ids(21, 23))
    assert.equal(await example(page, 'Paged').locator('[data-page-link="next"]').getAttribute('href'), null)
  })

  it("serve the Table examples' own elements with their slots and names, and scroll a named region from the keyboard, without JavaScript", async (t) => {
    let { page } = await open(t, { javaScript: 'off', width: 360 })
    let demo = example(page, 'Demo')

    assert.deepEqual(
      await demo
        .locator('[data-slot^="table"]')
        .evaluateAll((elements) =>
          [...new Set(elements.map((element) => `${element.localName}:${element.getAttribute('data-slot')}`))].sort(),
        ),
      [
        'caption:table-caption',
        'div:table-container',
        'table:table',
        'tbody:table-body',
        'td:table-cell',
        'tfoot:table-footer',
        'th:table-head',
        'thead:table-header',
        'tr:table-row',
      ],
    )
    await demo.getByRole('table', { name: 'A list of your recent invoices.' }).waitFor()
    assert.equal(await demo.getByRole('rowheader', { name: 'INV001' }).count(), 1)

    let region = example(page, 'Scrolling').getByRole('region', { name: 'Invoices sent per month' })
    assert.equal(await region.getAttribute('data-slot'), 'table-container')
    assert.ok(await region.evaluate((element) => element.scrollWidth > element.clientWidth))
    await region.focus()
    await page.keyboard.press('ArrowRight')
    // Without JavaScript the page can't be polled from inside, so read the scroll position a few times.
    let scrolled = 0
    for (let read = 0; read < 20 && scrolled === 0; read++) {
      if (read > 0) await page.waitForTimeout(50)
      scrolled = await region.evaluate((element) => element.scrollLeft)
    }
    assert.ok(scrolled > 0, 'the arrow key scrolls the focused region')
  })

  it('start the controlled and server tables on the page their links name, without JavaScript', async (t) => {
    let { page } = await open(t, { javaScript: 'off' })
    let triggers = await page.locator('[data-columns-menu], [aria-label^="Actions for"]').all()
    assert.ok(triggers.length > 10)
    for (let trigger of triggers) {
      assert.equal(await trigger.isDisabled(), true)
    }

    await example(page, 'Controlled').getByRole('link', { name: 'Next' }).click()
    await page.waitForURL(/\?page=2$/)
    assert.deepEqual(await rowIds(page, 'Controlled'), ['derv1ws0', '5kma53ae'])
    assert.ok(
      (await example(page, 'Controlled').locator('[data-slot="data-table-state"]').textContent())!.includes(
        'Page 2 of 3',
      ),
    )

    await example(page, 'Server results').getByRole('link', { name: 'Next' }).click()
    await page.waitForURL(/\?page=3$/)
    assert.deepEqual(await rowIds(page, 'Server results'), ids(5, 6))
    assert.equal(
      await example(page, 'Server results').locator('[data-slot="data-table-page"]').textContent(),
      'Page 3 of 12',
    )
    assert.deepEqual(await rowIds(page, 'Controlled'), ['bhqecj4p'])
  })

  it('hydrate the controlled and server tables on the page the address names', async (t) => {
    let { page } = await open(t, { path: '/?page=2' })
    assert.deepEqual(await rowIds(page, 'Controlled'), ['derv1ws0', '5kma53ae'])
    assert.deepEqual(await rowIds(page, 'Server results'), ids(3, 4))
    await example(page, 'Server results').getByRole('link', { name: 'Next' }).click()
    await example(page, 'Server results').locator('tr[data-row-id="pay-005"]').waitFor()
  })

  it('sends the native fields of a table with a form', async (t) => {
    let { page } = await open(t, { javaScript: 'off' })
    let form = example(page, 'Fields')

    await form.getByRole('combobox', { name: 'Assignee of Build the payments API' }).selectOption('david')
    await form.getByRole('spinbutton', { name: 'Quantity of USB-C Hub' }).fill('4')
    await form.getByRole('button', { name: 'Save' }).click()
    await page.locator('[data-echo="fields"]').waitFor()

    let fields = await page
      .locator('[data-echo="fields"] > div')
      .evaluateAll((rows) =>
        rows.map((row) => [row.querySelector('dt')!.textContent, row.querySelector('dd')!.textContent]),
      )
    assert.deepEqual(fields, [
      ['assignee-homepage', 'sarah'],
      ['assignee-api', 'david'],
      ['assignee-tests', 'emily'],
      ['quantity-mouse', '1'],
      ['quantity-keyboard', '2'],
      ['quantity-hub', '4'],
    ])
  })

  it('keeps the controls off, says why, and keeps the page links working when the script never loads', async (t) => {
    let { page } = await open(t, { javaScript: 'never' })
    let paged = example(page, 'Paged')
    let note = paged.locator('[data-slot="data-table-pending"]')

    await note.waitFor({ state: 'visible', timeout: 5000 })
    assert.equal(await paged.getByRole('searchbox', { name: 'Filter emails' }).isDisabled(), true)

    await paged.getByRole('link', { name: 'Next' }).click()
    await page.waitForURL(/\?page=2$/)
    assert.deepEqual(await rowIds(page, 'Paged'), ids(11, 20))
  })

  it('sort, filter, page and select with the keyboard once hydrated', async (t) => {
    let { page, errors } = await open(t)
    let paged = example(page, 'Paged')
    assert.equal(await paged.locator('[data-slot="data-table-pending"]').count(), 0)

    let filter = paged.getByRole('searchbox', { name: 'Filter emails' })
    await filter.scrollIntoViewIfNeeded()
    await filter.focus()
    await page.keyboard.type('customer0')
    await paged.locator('tr[data-row-id]').nth(8).waitFor()
    assert.deepEqual(await rowIds(page, 'Paged'), ids(1, 9))
    assert.equal(await filter.evaluate((input) => input === document.activeElement), true)

    // Tab moves from the filter to the Columns menu, the table's region, then the header's controls.
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), 'Columns')
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('role')), 'region')
    await page.keyboard.press('Tab')
    assert.equal(
      await page.evaluate(() => document.activeElement?.getAttribute('aria-label')),
      'Select all rows on this page',
    )
    await page.keyboard.press('Space')
    await page.waitForFunction(() =>
      document
        .querySelector('[data-example="Paged"] [data-slot="data-table-selection"]')
        ?.textContent?.startsWith('9 of 9'),
    )

    await page.keyboard.press('Tab')
    await page.keyboard.press('Enter')
    await page.waitForFunction(
      () =>
        document.querySelector('[data-example="Paged"] th[data-column="email"]')?.getAttribute('aria-sort') ===
        'ascending',
    )
    await page.keyboard.press('Enter')
    await page.waitForFunction(
      () =>
        document.querySelector('[data-example="Paged"] th[data-column="email"]')?.getAttribute('aria-sort') ===
        'descending',
    )
    assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('data-sort')), 'email')
    assert.deepEqual(
      await emails(page, 'Paged'),
      [9, 8, 7, 6, 5, 4, 3, 2, 1].map((n) => `customer0${n}@example.com`),
    )

    // Clearing the filter keeps the nine rows selected and shows the rest.
    await filter.fill('')
    await page.waitForFunction(
      () =>
        document.querySelector('[data-example="Paged"] [data-slot="data-table-selection"]')?.textContent ===
        '9 of 23 row(s) selected.',
    )
    assert.deepEqual(errors, [])
  })

  it('page with real pointer presses, without leaving the page, and keeps the selection by row', async (t) => {
    let { page } = await open(t)
    let paged = example(page, 'Paged')

    await paged.getByRole('checkbox', { name: 'Select customer02@example.com' }).click()
    let next = paged.getByRole('link', { name: 'Next' })
    await next.click()
    await paged.locator('tr[data-row-id="pay-011"]').waitFor()
    assert.equal(new URL(page.url()).search, '')
    assert.deepEqual(await rowIds(page, 'Paged'), ids(11, 20))

    await next.click()
    await paged.locator('tr[data-row-id="pay-021"]').waitFor()
    // Next is off on the last page, so focus moves to Previous.
    assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('data-page-link')), 'previous')

    // Twenty rows a page keep row 21 in view, on page 2 of 2.
    await paged.getByRole('combobox', { name: 'Rows per page' }).selectOption('20')
    await page.waitForFunction(
      () =>
        document.querySelector('[data-example="Paged"] [data-slot="data-table-page"]')?.textContent === 'Page 2 of 2',
    )
    assert.deepEqual(await rowIds(page, 'Paged'), ids(21, 23))

    await paged.getByRole('link', { name: 'Previous' }).click()
    await paged.locator('tr[data-row-id="pay-002"]').waitFor()
    assert.equal(await paged.locator('tr[data-row-id="pay-002"]').getAttribute('data-state'), 'selected')
    assert.equal(await paged.locator('[data-slot="data-table-page"]').textContent(), 'Page 1 of 2')
  })

  it('removes only the selected rows the filter shows, and keeps the page inside what is left', async (t) => {
    let { page } = await open(t)
    let controlled = example(page, 'Controlled')

    await controlled.getByRole('link', { name: 'Next' }).click()
    await controlled.getByRole('link', { name: 'Next' }).click()
    await controlled.locator('tr[data-row-id="bhqecj4p"]').waitFor()
    await controlled.getByRole('checkbox', { name: 'Select carmella@example.com' }).click()
    await controlled.getByRole('link', { name: 'Previous' }).click()
    await controlled.getByRole('checkbox', { name: 'Select Monserrat44@example.com' }).click()
    await controlled.getByRole('searchbox', { name: 'Filter emails' }).fill('monserrat')
    await controlled.getByRole('button', { name: 'Remove 1 selected' }).click()

    let state = controlled.locator('[data-slot="data-table-state"]')
    await page.waitForFunction(() =>
      document
        .querySelector('[data-example="Controlled"] [data-slot="data-table-state"]')
        ?.textContent?.includes('Selected: bhqecj4p'),
    )
    assert.ok((await state.textContent())!.includes('Page 1 of 1'))
    await controlled.getByRole('searchbox', { name: 'Filter emails' }).fill('')
    await controlled.locator('tr[data-row-id]').nth(1).waitFor()
    assert.equal(await controlled.locator('tr[data-row-id="derv1ws0"]').count(), 0)
  })

  it('show server results, mark the table busy while it waits, and show an error', async (t) => {
    let { page } = await open(t)
    let server = example(page, 'Server results')

    await server.getByRole('link', { name: 'Next' }).click()
    await server.locator('table[aria-busy="true"]').waitFor()
    await server.locator('tr[data-row-id="pay-003"]').waitFor()
    assert.equal(await server.locator('table').getAttribute('aria-busy'), null)
    assert.equal(await server.locator('[data-slot="data-table-page"]').textContent(), 'Page 2 of 12')

    await server.getByRole('searchbox', { name: 'Filter emails' }).fill('fail')
    await server.getByRole('alert').waitFor()
    assert.equal(await server.locator('tr[data-row-id]').count(), 0)
  })

  it('show and hide columns from the Columns menu with the keyboard and the pointer', async (t) => {
    let { page } = await open(t)
    let payments = example(page, 'Payments')
    let trigger = payments.getByRole('button', { name: 'Columns', exact: true })
    let menu = page.getByRole('menu', { name: 'Columns' })
    let header = (column: string) => payments.locator(`thead th[data-column="${column}"]`)

    await trigger.scrollIntoViewIfNeeded()
    await trigger.focus()
    await page.keyboard.press('Enter')
    await menu.waitFor()
    let options = await menu
      .getByRole('menuitemcheckbox')
      .evaluateAll((items) => items.map((item) => [item.textContent?.trim(), item.getAttribute('aria-checked')]))
    assert.deepEqual(options, [
      ['Status', 'true'],
      ['Email', 'true'],
      ['Amount', 'true'],
    ])
    // The menu moves focus to its first item on its first frame, which WebKit can run late.
    await page.waitForFunction((name) => document.activeElement?.textContent?.trim() === name, 'Status')

    await page.keyboard.press('Enter')
    await header('status').waitFor({ state: 'detached' })
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press(' ')
    await header('amount').waitFor({ state: 'detached' })
    assert.ok(await menu.isVisible())
    assert.equal(await menu.getByRole('menuitemcheckbox', { name: 'Amount' }).getAttribute('aria-checked'), 'false')

    await page.keyboard.press('Escape')
    await menu.waitFor({ state: 'hidden' })
    assert.equal(await trigger.evaluate((element) => element === document.activeElement), true)

    await trigger.click()
    await menu.getByRole('menuitemcheckbox', { name: 'Status' }).click()
    await header('status').waitFor()
    await menu.getByRole('menuitemcheckbox', { name: 'Amount' }).click()
    await header('amount').waitFor()
    assert.ok(await menu.isVisible())
    await page.mouse.click(5, 5)
    await menu.waitFor({ state: 'hidden' })
  })

  it('run row actions for the row’s own payment, close, and give focus back', async (t) => {
    let { page } = await open(t)
    let payments = example(page, 'Payments')
    let status = payments.locator('[data-slot="data-table-action"]')
    let trigger = payments.getByRole('button', { name: 'Actions for ken99@example.com' })

    await payments.getByRole('button', { name: 'Amount' }).click()
    await trigger.scrollIntoViewIfNeeded()
    await trigger.focus()
    await page.keyboard.press('Enter')
    let menu = page.getByRole('menu').filter({ hasText: 'View payment details' })
    await menu.waitFor()
    // Wider text widens the menu rather than wrapping a label, since the button is narrow.
    await page.addStyleTag({ content: '[role="menu"] { letter-spacing: 0.1em }' })
    let heights = await menu
      .getByRole('menuitem')
      .evaluateAll((items) => items.map((item) => (item as HTMLElement).offsetHeight))
    assert.deepEqual([...new Set(heights)], [28], 'each action fits on one line')
    // The menu moves focus to its first item on its first frame, which WebKit can run late.
    await page.waitForFunction((name) => document.activeElement?.textContent?.trim() === name, 'Copy payment ID')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await menu.waitFor({ state: 'hidden' })
    assert.equal(await status.textContent(), 'Showing payment m5gr84i9.')
    assert.equal(await trigger.evaluate((element) => element === document.activeElement), true)

    await page.keyboard.press('Enter')
    await menu.waitFor()
    await page.keyboard.press('Escape')
    await menu.waitFor({ state: 'hidden' })
    assert.equal(await trigger.evaluate((element) => element === document.activeElement), true)

    await payments.getByRole('button', { name: 'Actions for Silas22@example.com' }).click()
    await page.getByRole('menuitem', { name: 'View customer' }).click()
    assert.equal(await status.textContent(), 'Showing the customer Silas22@example.com.')
  })

  for (let clipboard of ['resolve', 'reject'] as const) {
    it(`copy a payment id from the keyboard, closing only once the clipboard ${clipboard}s`, async (t) => {
      let { page } = await open(t, { clipboard })
      for (let title of ['Payments', 'Controlled']) {
        let table = example(page, title)
        let trigger = table.getByRole('button', { name: 'Actions for ken99@example.com' })
        let status = table.locator('[data-slot="data-table-action"]')
        await trigger.scrollIntoViewIfNeeded()
        await trigger.focus()
        await page.keyboard.press('Enter')
        let menu = page.getByRole('menu').filter({ hasText: 'View payment details' })
        await menu.waitFor()
        await page.waitForFunction(() => document.activeElement?.textContent?.trim() === 'Copy payment ID')
        await page.keyboard.press('Enter')

        if (clipboard === 'resolve') {
          await menu.waitFor({ state: 'hidden' })
          assert.equal(await status.textContent(), 'Copied payment ID m5gr84i9.')
          assert.equal(await trigger.evaluate((element) => element === document.activeElement), true)
        } else {
          // The page outside the open menu is inert, so the message must be in the menu, where getByText finds it.
          let message = menu.getByText('Couldn’t copy payment ID m5gr84i9: the browser didn’t allow it.')
          await message.waitFor()
          assert.equal(await menu.isVisible(), true)
          assert.equal(
            await message.evaluate(
              (element) => element.closest('[aria-live="assertive"]')?.closest('[role="menu"]') != null,
            ),
            true,
            'the message is in no live region of the menu',
          )
          assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), 'Copy payment ID')
          assert.equal(
            await page.evaluate(() => {
              let id = document.activeElement?.getAttribute('aria-describedby')
              return id ? document.getElementById(id)?.textContent : null
            }),
            'Couldn’t copy payment ID m5gr84i9: the browser didn’t allow it.',
          )
          await page.keyboard.press('Escape')
          await menu.waitFor({ state: 'hidden' })
        }
      }
      assert.deepEqual(
        await page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites),
        ['m5gr84i9', 'm5gr84i9'],
      )
    })
  }

  it('remove a payment from its row actions and keep focus on a control', async (t) => {
    let { page } = await open(t)
    let controlled = example(page, 'Controlled')

    await controlled.getByRole('button', { name: 'Actions for ken99@example.com' }).scrollIntoViewIfNeeded()
    await controlled.getByRole('button', { name: 'Actions for ken99@example.com' }).focus()
    await page.keyboard.press('Enter')
    await page.waitForFunction(() => document.activeElement?.textContent?.trim() === 'Copy payment ID')
    await page.getByRole('menuitem', { name: 'Remove payment' }).focus()
    await page.keyboard.press('Enter')
    await controlled.locator('tr[data-row-id="m5gr84i9"]').waitFor({ state: 'detached' })
    assert.equal(await controlled.locator('[data-slot="data-table-action"]').textContent(), 'Removed payment m5gr84i9.')
    assert.equal(await page.evaluate(() => document.activeElement === document.body), false)
  })

  it('move focus on from Remove and Restore when each turns itself off, from the keyboard', async (t) => {
    let { page } = await open(t)
    let controlled = example(page, 'Controlled')

    await controlled.getByRole('checkbox', { name: 'Select ken99@example.com' }).check()
    await controlled.getByRole('button', { name: 'Remove 1 selected' }).scrollIntoViewIfNeeded()
    await controlled.getByRole('button', { name: 'Remove 1 selected' }).focus()
    await page.keyboard.press('Enter')
    let restore = controlled.getByRole('button', { name: 'Restore rows' })
    await page.waitForFunction(() => document.activeElement?.textContent?.trim() === 'Restore rows')

    await page.keyboard.press('Enter')
    await controlled.locator('tr[data-row-id="m5gr84i9"]').waitFor()
    assert.equal(await restore.isDisabled(), true)
    assert.equal(
      await controlled
        .getByRole('searchbox', { name: 'Filter emails' })
        .evaluate((element) => element === document.activeElement),
      true,
    )
  })

  it('count the selected rows the server says match after the filter changes', async (t) => {
    let { page } = await open(t)
    let server = example(page, 'Server results')
    let summary = server.locator('[data-slot="data-table-selection"]')

    await server.getByRole('checkbox', { name: 'Select all rows on this page' }).check()
    await server.getByRole('searchbox', { name: 'Filter emails' }).fill('customer01')
    await server.locator('[data-slot="data-table-page"]', { hasText: 'Page 1 of 1' }).waitFor()
    await server.locator('table:not([aria-busy])').waitFor()
    assert.equal(await summary.textContent(), '1 of 1 row(s) selected.1 selected row(s) hidden by the filter.')
  })

  it('run a product’s actions in the With Actions table, never the disabled Edit, which the keys reach', async (t) => {
    let { page } = await open(t)
    let table = example(page, 'With Actions')
    let status = table.locator('[data-slot="table-actions-status"]')
    let names = () => table.locator('tbody th').allTextContents()

    await table.getByRole('button', { name: 'Actions for USB-C Hub', exact: true }).scrollIntoViewIfNeeded()
    await table.getByRole('button', { name: 'Actions for USB-C Hub', exact: true }).focus()
    await page.keyboard.press('Enter')
    let edit = page.getByRole('menuitem', { name: 'Edit' })
    await page.getByRole('menuitem', { name: 'Duplicate' }).waitFor()
    assert.equal(await edit.isDisabled(), true)
    // The menu moves focus to its first item on its first frame, which WebKit can run late.
    await page.waitForFunction((name) => document.activeElement?.textContent?.trim() === name, 'Duplicate')
    await page.keyboard.press('ArrowUp')
    assert.equal(await edit.evaluate((element) => element === document.activeElement), true)
    await page.keyboard.press('Enter')
    assert.equal(await edit.isVisible(), true, 'Enter leaves the disabled Edit and its menu as they are')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await table.getByRole('button', { name: 'Actions for USB-C Hub (copy)' }).waitFor()
    assert.equal(await status.textContent(), 'Duplicated USB-C Hub.')

    await table.getByRole('button', { name: 'Actions for Wireless Mouse', exact: true }).click()
    await page.getByRole('menuitem', { name: 'Delete' }).click()
    await table.getByRole('button', { name: 'Actions for Wireless Mouse', exact: true }).waitFor({ state: 'detached' })
    assert.equal(await status.textContent(), 'Deleted Wireless Mouse.')
    assert.equal(
      (await names()).some((name) => name.includes('Wireless Mouse')),
      false,
    )

    // Deleting the rest from the keyboard keeps focus in the table, on the row that says it's empty at the end.
    for (let name of ['Mechanical Keyboard', 'USB-C Hub', 'USB-C Hub (copy)']) {
      let trigger = table.getByRole('button', { name: `Actions for ${name}`, exact: true })
      await trigger.scrollIntoViewIfNeeded()
      await trigger.focus()
      await page.keyboard.press('Enter')
      await page.waitForFunction(() => document.activeElement?.getAttribute('role') === 'menuitem')
      await page.getByRole('menuitem', { name: 'Delete' }).focus()
      await page.keyboard.press('Enter')
      await trigger.waitFor({ state: 'detached' })
      await page.waitForFunction(() => document.activeElement !== document.body)
      assert.equal(await table.evaluate((element) => element.contains(document.activeElement)), true)
    }
    assert.deepEqual(await names(), [])
    assert.equal(
      await table
        .locator('[data-slot="table-actions-empty"] td')
        .evaluate((element) => element === document.activeElement && element.textContent),
      'No products.',
    )
  })

  it('have no accessibility violations once hydrated, in light and dark', async (t) => {
    for (let colorScheme of ['light', 'dark'] as const) {
      let { page } = await open(t, { colorScheme })
      await example(page, 'Paged').getByRole('checkbox', { name: 'Select customer01@example.com' }).click()
      let violations = await findAccessibilityViolations(page)
      assert.deepEqual(violations, [], `${colorScheme}:\n${violations.join('\n')}`)
    }
  })

  it('fit 320px with text at 200%, with wide tables scrolling in their own region', async (t) => {
    let { page } = await open(t, { width: 320 })
    await page.locator('html').evaluate((html) => (html.style.fontSize = '32px'))

    let overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    assert.equal(overflow, 0)
    let region = example(page, 'Paged').locator('[data-slot="table-container"]')
    assert.ok(await region.evaluate((element) => element.scrollWidth > element.clientWidth))
    let select = example(page, 'Paged').getByRole('combobox', { name: 'Rows per page' })
    assert.ok(
      await select.evaluate((element) => element.scrollWidth <= element.clientWidth + 1),
      'the page size is cut off',
    )
  })

  it('show a refused copy inside the open menu at 320px with text at 200%', async (t) => {
    let { page } = await open(t, { width: 320, clipboard: 'reject' })
    await page.locator('html').evaluate((html) => (html.style.fontSize = '32px'))
    for (let title of ['Payments', 'Controlled']) {
      let trigger = example(page, title).getByRole('button', { name: 'Actions for ken99@example.com' })
      await trigger.scrollIntoViewIfNeeded()
      await trigger.focus()
      await page.keyboard.press('Enter')
      let menu = page.getByRole('menu').filter({ hasText: 'View payment details' })
      await menu.waitFor()
      await page.waitForFunction(() => document.activeElement?.textContent?.trim() === 'Copy payment ID')
      await page.keyboard.press('Enter')
      let alert = menu.getByText('Couldn’t copy payment ID m5gr84i9: the browser didn’t allow it.')
      await alert.waitFor()
      // The alert and the focused Copy are whole inside the window and the menu's own scroll box, with nothing to scroll.
      let placement = await alert.evaluate((element) => {
        let menuBox = element.closest('[role="menu"]')!.getBoundingClientRect()
        let inside = (target: Element) => {
          let box = target.getBoundingClientRect()
          return [{ left: 0, top: 0, right: innerWidth, bottom: innerHeight }, menuBox].every(
            (outer) =>
              box.left >= outer.left - 0.5 &&
              box.right <= outer.right + 0.5 &&
              box.top >= outer.top - 0.5 &&
              box.bottom <= outer.bottom + 0.5,
          )
        }
        return {
          alert: inside(element),
          copy: document.activeElement?.textContent?.trim() === 'Copy payment ID' && inside(document.activeElement),
          wraps: element.scrollWidth <= element.clientWidth + 1,
        }
      })
      assert.deepEqual(placement, { alert: true, copy: true, wraps: true }, `${title}: ${JSON.stringify(placement)}`)
      await page.keyboard.press('Escape')
      await menu.waitFor({ state: 'hidden' })
    }
  })

  it('have no accessibility violations with a refused copy in the open menu, in light and dark', async (t) => {
    for (let colorScheme of ['light', 'dark'] as const) {
      let { page } = await open(t, { colorScheme, clipboard: 'reject' })
      for (let title of ['Payments', 'Controlled']) {
        let trigger = example(page, title).getByRole('button', { name: 'Actions for ken99@example.com' })
        await trigger.scrollIntoViewIfNeeded()
        await trigger.focus()
        await page.keyboard.press('Enter')
        let menu = page.getByRole('menu').filter({ hasText: 'View payment details' })
        await menu.waitFor()
        await page.waitForFunction(() => document.activeElement?.textContent?.trim() === 'Copy payment ID')
        await page.keyboard.press('Enter')
        await menu.getByText('Couldn’t copy payment ID m5gr84i9: the browser didn’t allow it.').waitFor()
        let violations = await findAccessibilityViolations(page)
        assert.deepEqual(violations, [], `${colorScheme}, ${title}:\n${violations.join('\n')}`)
        await page.keyboard.press('Escape')
        await menu.waitFor({ state: 'hidden' })
      }
    }
  })

  it('mirror the columns and the page links in right-to-left text', async (t) => {
    let { page } = await open(t)
    let table = example(page, 'المدفوعات')
    let region = await table.locator('[data-slot="table-container"]').boundingBox()
    let amount = await table.locator('tr[data-row-id] td').last().boundingBox()
    let select = await table.locator('tr[data-row-id] td').first().boundingBox()
    let previous = await table.locator('[data-page-link="previous"]').boundingBox()
    let next = await table.locator('[data-page-link="next"]').boundingBox()

    assert.ok(select!.x + select!.width > region!.x + region!.width - 60, 'the checkboxes sit at the right')
    assert.ok(amount!.x < region!.x + 200, 'the amounts sit at the left')
    assert.ok(next!.x + next!.width < previous!.x, 'Next sits left of Previous')
    assert.ok(Math.abs(next!.x - region!.x) < 1, 'Next ends where the table does')
  })

  it("give a data table's controls and cells the sizes of shadcn's Nova, in both directions", async (t) => {
    let { page } = await open(t)

    // On a phone the columns take their least width, which may not shrink a sort button.
    for (let [title, width] of [
      ['Payments', 1280],
      ['المدفوعات', 1280],
      ['Payments', 390],
      ['المدفوعات', 390],
    ] as const) {
      await page.setViewportSize({ width, height: 800 })
      let measured = await example(page, title).evaluate((element) => {
        let find = (selector: string) => element.querySelector<HTMLElement>(selector)!
        let height = (selector: string) => find(selector).getBoundingClientRect().height
        let textEdges = (cell: HTMLElement) => {
          let texts = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT)
          let range = document.createRange()
          range.selectNodeContents(texts.nextNode()!)
          let { left, right } = range.getBoundingClientRect()
          return getComputedStyle(cell).direction === 'rtl' ? { end: left } : { end: right }
        }
        let row = find('tr[data-row-id]')
        return {
          filter: height('input[type="search"]'),
          columns: height('[data-columns-menu]'),
          sort: height('[data-sort="email"]'),
          pageLink: height('[data-page-link="next"]'),
          rowHeaderWeight: getComputedStyle(row.querySelector('th')!).fontWeight,
          amountGap: Math.abs(
            textEdges(find('[data-sort="amount"]')).end - textEdges(row.querySelectorAll('td')[2] as HTMLElement).end,
          ),
        }
      })
      let { amountGap, ...sizes } = measured
      assert.deepEqual(
        sizes,
        { filter: 32, columns: 32, sort: 32, pageLink: 28, rowHeaderWeight: '400' },
        `${title} at ${width}px`,
      )
      assert.ok(amountGap < 1, `${title} at ${width}px: Amount ends ${amountGap}px from the amounts`)
    }
  })

  // Regression: on a phone, Previous and Next sat 5px low in a row that took the page's line height; https://github.com/janhesters/remixcn/issues/1625
  it("give every data table's page links a row of their own height, whatever the page's line height", async (t) => {
    let { page } = await open(t)
    await page.addStyleTag({ content: '@layer app { [data-example] { line-height: 2.5 } }' })

    // At 320px with text at 200%, the two links may take a line each.
    for (let [width, text] of [
      [1280, 100],
      [390, 100],
      [320, 200],
    ] as const) {
      await page.setViewportSize({ width, height: 800 })
      await page.evaluate((size) => (document.documentElement.style.fontSize = `${size}%`), text)
      let links = await page.locator('[data-page-link]').evaluateAll((elements) =>
        elements.map((link) => {
          let box = link.getBoundingClientRect()
          let item = link.closest('li')!.getBoundingClientRect()
          return {
            name: `${link.closest('[data-example]')?.getAttribute('data-example')}: ${link.textContent}`,
            above: box.top - item.top,
            below: item.bottom - box.bottom,
          }
        }),
      )
      assert.ok(links.length > 10, 'the page shows its data tables')
      for (let { name, above, below } of links)
        assert.ok(
          Math.abs(above) < 0.1 && Math.abs(below) < 0.1,
          `${name} at ${width}px and ${text}% text has ${above}px above it and ${below}px below`,
        )
    }
  })

  it('draw row borders and the frame in forced colors', async (t) => {
    let { page } = await open(t)
    await page.emulateMedia({ forcedColors: 'active' })
    let colors = await example(page, 'Payments').evaluate((element) => {
      let probe = document.createElement('div')
      probe.style.color = 'CanvasText'
      element.append(probe)
      let text = getComputedStyle(probe).color
      probe.remove()
      return {
        text,
        row: getComputedStyle(element.querySelector('tr[data-row-id]')!).borderBottomColor,
        frame: getComputedStyle(element.querySelector('[data-slot="table-container"]')!).borderTopColor,
      }
    })

    assert.equal(colors.row, colors.text)
    assert.equal(colors.frame, colors.text)
  })
})

// /payments keeps the sort, the filter, the rows per page and the page in its URL, in a frame named payments.
describe('Data Table with its state in the URL', () => {
  const pageIds = (page: Page) =>
    page.locator('tr[data-row-id]').evaluateAll((rows) => rows.map((row) => row.getAttribute('data-row-id')))
  const search = (page: Page) => new URL(page.url()).search
  const settled = (page: Page) => page.locator('table:not([aria-busy])').waitFor()

  it('sorts, filters, changes the rows per page and pages without JavaScript, from GET forms and links', async (t) => {
    let { page } = await open(t, { javaScript: 'off', path: '/payments' })
    assert.deepEqual(await pageIds(page), ids(1, 2))
    assert.ok(await page.locator('[data-slot="data-table-pending"]').isVisible())
    assert.equal(await page.getByRole('checkbox', { name: 'Select customer01@example.com' }).isDisabled(), true)

    await page.getByRole('button', { name: 'Amount' }).click()
    await page.waitForURL(/\?sort=amount$/)
    assert.equal(await page.locator('th[data-column="amount"]').getAttribute('aria-sort'), 'ascending')
    assert.deepEqual(await pageIds(page), ['pay-001', 'pay-021'])

    await page.getByRole('searchbox', { name: 'Filter emails' }).fill('customer1')
    await page.keyboard.press('Enter')
    await page.waitForURL(/\?q=customer1&sort=amount$/)
    assert.deepEqual(await pageIds(page), ['pay-015', 'pay-016'])

    await page.getByRole('combobox', { name: 'Rows per page' }).selectOption('5')
    await page.getByRole('button', { name: 'Show' }).click()
    await page.waitForURL(/\?q=customer1&sort=amount&size=5$/)
    assert.equal(await page.locator('[data-slot="data-table-page"]').textContent(), 'Page 1 of 2')

    await page.getByRole('link', { name: 'Next' }).click()
    await page.waitForURL(/\?q=customer1&sort=amount&page=2&size=5$/)
    assert.equal(await page.locator('[data-slot="data-table-page"]').textContent(), 'Page 2 of 2')
    assert.equal(await page.getByRole('searchbox', { name: 'Filter emails' }).inputValue(), 'customer1')
  })

  it('opens a shared URL on its state, also when the script never loads', async (t) => {
    let { page } = await open(t, { javaScript: 'never', path: '/payments?q=customer1&sort=-amount&page=2&size=5' })
    assert.deepEqual(await pageIds(page), ['pay-011', 'pay-017', 'pay-010', 'pay-016', 'pay-015'])
    assert.equal(await page.locator('th[data-column="amount"]').getAttribute('aria-sort'), 'descending')

    await page.getByRole('link', { name: 'Previous' }).click()
    await page.waitForURL(/\?q=customer1&sort=-amount&size=5$/)
    assert.deepEqual(await pageIds(page), ['pay-014', 'pay-013', 'pay-019', 'pay-012', 'pay-018'])
  })

  it('reloads only its frame from the keyboard, keeps focus on each control and the selection, and goes back', async (t) => {
    let { page, errors } = await open(t, { path: '/payments' })
    let documents = 0
    page.on('domcontentloaded', () => documents++)
    await page.locator('h1').evaluate((heading) => heading.setAttribute('data-kept', ''))

    let amount = page.getByRole('button', { name: 'Amount' })
    await amount.focus()
    await page.keyboard.press('Enter')
    await page.waitForURL(/\?sort=amount$/)
    await settled(page)
    assert.deepEqual(await pageIds(page), ['pay-001', 'pay-021'])
    assert.ok(await amount.evaluate((button) => button === document.activeElement), 'focus stays on Amount')
    await page.keyboard.press('Space')
    await page.waitForURL(/\?sort=-amount$/)
    await settled(page)
    assert.equal(await page.locator('th[data-column="amount"]').getAttribute('aria-sort'), 'descending')

    await page.getByRole('checkbox', { name: 'Select customer14@example.com' }).check()
    let filter = page.getByRole('searchbox', { name: 'Filter emails' })
    await filter.focus()
    await page.keyboard.type('customer1')
    await page.waitForURL(/\?q=customer1&sort=-amount$/)
    await settled(page)
    assert.deepEqual(await pageIds(page), ['pay-014', 'pay-013'])
    assert.equal(await filter.inputValue(), 'customer1')
    assert.ok(await filter.evaluate((input) => input === document.activeElement), 'focus stays in the filter')

    await page.getByRole('combobox', { name: 'Rows per page' }).selectOption('5')
    await page.waitForURL(/\?q=customer1&sort=-amount&size=5$/)
    await settled(page)
    assert.equal(await page.getByRole('button', { name: 'Show' }).count(), 0)
    let next = page.getByRole('link', { name: 'Next' })
    await next.focus()
    await page.keyboard.press('Enter')
    await page.waitForURL(/&page=2&size=5$/)
    await settled(page)
    assert.equal(await page.locator('[data-slot="data-table-page"]').textContent(), 'Page 2 of 2')
    assert.ok(
      await page.getByRole('link', { name: 'Previous' }).evaluate((link) => link === document.activeElement),
      'focus moves to Previous once Next turns off',
    )
    assert.equal(await page.locator('[data-slot="data-table-selection"]').textContent(), '1 row(s) selected.')

    await page.goBack()
    await page.waitForURL(/\?q=customer1&sort=-amount&size=5$/)
    await page.locator('[data-slot="data-table-page"]', { hasText: 'Page 1 of 2' }).waitFor()
    assert.deepEqual(await pageIds(page), ['pay-014', 'pay-013', 'pay-019', 'pay-012', 'pay-018'])
    assert.equal(await page.locator('h1[data-kept]').count(), 1, 'the page around the frame stays')
    assert.equal(documents, 0, 'no document loaded')
    assert.equal(search(page), '?q=customer1&sort=-amount&size=5')
    assert.deepEqual(errors, [])
  })

  for (let interception of ['no-navigation', 'no-source-element'] as const) {
    it(`keeps typing in the filter and sends it with Enter when Remix can't take navigations in place (${interception})`, async (t) => {
      let { page, errors } = await open(t, { path: '/payments?sort=amount&page=2&size=5', interception })
      assert.equal(
        await page.evaluate(() => {
          let NavigateEvent = (window as { NavigateEvent?: { prototype: object } }).NavigateEvent
          return Boolean(window.navigation) && NavigateEvent !== undefined && 'sourceElement' in NavigateEvent.prototype
        }),
        false,
        'the page finds no interceptable Navigation API',
      )
      let navigations: string[] = []
      page.on('framenavigated', (frame) => frame === page.mainFrame() && navigations.push(new URL(frame.url()).search))

      let filter = page.getByRole('searchbox', { name: 'Filter emails' })
      await filter.focus()
      await page.keyboard.type('customer1')
      assert.equal(await filter.inputValue(), 'customer1')
      assert.ok(await filter.evaluate((input) => input === document.activeElement), 'focus stays in the filter')
      assert.deepEqual(navigations, [], 'typing loads no document')
      assert.equal(await page.locator('[data-slot="data-table-page"]').textContent(), 'Page 2 of 5')

      await page.keyboard.press('Enter')
      await page.waitForURL(/\?q=customer1&sort=amount&size=5$/)
      await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
      assert.deepEqual(navigations, ['?q=customer1&sort=amount&size=5'], 'Enter loads one document, on the first page')
      assert.equal(await page.locator('[data-slot="data-table-page"]').textContent(), 'Page 1 of 2')
      assert.deepEqual(await pageIds(page), ['pay-015', 'pay-016', 'pay-010', 'pay-017', 'pay-011'])
      assert.equal(await page.getByRole('searchbox', { name: 'Filter emails' }).inputValue(), 'customer1')
      assert.deepEqual(errors, [])
    })
  }

  it('drops a filter still on its way when Back goes to an earlier URL', async (t) => {
    let { page, errors } = await open(t, { path: '/payments' })
    await page.getByRole('button', { name: 'Amount' }).click()
    await page.waitForURL(/\?sort=amount$/)
    await settled(page)
    await page.getByRole('link', { name: 'Next' }).click()
    await page.waitForURL(/\?sort=amount&page=2$/)
    await settled(page)

    let held: Array<{ abort: () => Promise<void> }> = []
    await page.route(
      (url) => url.searchParams.has('q'),
      (route) => void held.push(route),
    )
    let filter = page.getByRole('searchbox', { name: 'Filter emails' })
    await filter.fill('customer1')
    await page.waitForFunction(() => document.querySelector('table[aria-busy]'))
    assert.equal(held.length, 1, 'the filter’s request waits')

    await page.goBack()
    await page.waitForURL(/\?sort=amount$/)
    // Back reloads the frame itself, not through a control of the table, so the table isn't busy meanwhile.
    await page.locator('[data-slot="data-table-page"]', { hasText: 'Page 1 of' }).waitFor()
    assert.deepEqual(await pageIds(page), ['pay-001', 'pay-021'])
    assert.equal(await filter.inputValue(), '', 'the field shows the URL’s filter')
    assert.equal(await page.getByRole('link', { name: 'Next' }).getAttribute('href'), '/payments?sort=amount&page=2')

    assert.deepEqual(errors, [])
    await Promise.all(held.map((route) => route.abort().catch(() => {})))
  })

  // axe-core runs in the page, so the server's HTML is checked with a script that never loads.
  it('has no accessibility violations once hydrated and before its script runs, in light and dark', async (t) => {
    for (let javaScript of ['on', 'never'] as const) {
      for (let colorScheme of ['light', 'dark'] as const) {
        let { page } = await open(t, { javaScript, colorScheme, path: '/payments?sort=-amount' })
        let violations = await findAccessibilityViolations(page)
        assert.deepEqual(violations, [], `${javaScript}, ${colorScheme}:\n${violations.join('\n')}`)
      }
    }
  })
})
