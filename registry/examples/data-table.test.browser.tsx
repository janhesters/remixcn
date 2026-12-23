import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import {
  DataTable,
  DataTableChangeEvent,
  dataTableChangeType,
  DataTableControlled,
  DataTableDemo,
  DataTableRtl,
  DataTableServer,
  defaultDataTableState,
  paymentActionsColumn,
  paymentColumns,
  payments,
  readDataTableSearch,
} from './data-table.tsx'
import type { DataTableChange, DataTableSearchState, DataTableState, Payment } from './data-table.tsx'

const tokens = { '--spacing': '4px' }

function mount(t: TestContext, node: RemixNode) {
  let result = render(<div style={tokens}>{node}</div>)
  t.after(result.cleanup)
  // A link the table doesn't take over would leave the test page.
  let unhandled: string[] = []
  let guard = (event: MouseEvent) => {
    let link = (event.target as Element).closest?.('a[href]')
    if (link && !event.defaultPrevented) {
      event.preventDefault()
      unhandled.push(link.getAttribute('href') ?? '')
    }
  }
  document.addEventListener('click', guard)
  t.after(() => document.removeEventListener('click', guard))
  return { ...result, unhandled }
}

const frames = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)))

/** Waits until the check holds, reading it every 10ms, and fails after 5 seconds. */
async function until(check: () => boolean, what: string) {
  let end = performance.now() + 5_000
  while (!check()) {
    if (performance.now() > end) throw new Error(`Timed out: ${what}`)
    await new Promise((resolve) => setTimeout(resolve, 10))
  }
}

/**
 * Holds every timer of `delay` milliseconds, as DataTableServer's made-up
 * server sets one for each answer, until the test calls answer(). A timer the
 * page clears leaves the hold. Other timers run as usual.
 */
function holdAnswers(t: TestContext, delay: number) {
  let held = new Map<number, () => void>()
  let originalSet = window.setTimeout
  let originalClear = window.clearTimeout
  window.setTimeout = ((handler: TimerHandler, ms?: number, ...rest: unknown[]) => {
    if (ms !== delay || typeof handler !== 'function') return originalSet(handler, ms, ...rest)
    let id = originalSet(() => {}, 2 ** 31 - 1)
    held.set(id, () => handler(...rest))
    return id
  }) as typeof setTimeout
  window.clearTimeout = ((id?: number) => {
    if (id !== undefined) held.delete(id)
    originalClear(id)
  }) as typeof clearTimeout
  t.after(() => {
    window.setTimeout = originalSet
    window.clearTimeout = originalClear
    for (let id of held.keys()) originalClear(id)
  })
  return {
    delay,
    pending: () => held.size,
    /** Answers the oldest request the server still holds. */
    answer() {
      let [first] = held
      assert.ok(first, 'the server holds no request')
      let [id, run] = first
      held.delete(id)
      originalClear(id)
      run()
    },
  }
}

function rowIds(container: HTMLElement) {
  return [...container.querySelectorAll('tr[data-row-id]')].map((row) => row.getAttribute('data-row-id'))
}

function checkbox(container: HTMLElement, label: string) {
  let found = container.querySelector<HTMLInputElement>(`input[type="checkbox"][aria-label="${label}"]`)
  assert.ok(found, `no checkbox "${label}"`)
  return found
}

function text(container: HTMLElement, slot: string) {
  return container.querySelector(`[data-slot="${slot}"]`)?.textContent ?? ''
}

function type(input: HTMLInputElement, value: string) {
  input.focus()
  input.value = value
  input.dispatchEvent(new Event('input', { bubbles: true }))
}

function payment(id: string, email: string, amount: number): Payment {
  return { id, email, amount, status: 'success' }
}

const many = Array.from({ length: 12 }, (_, index) =>
  payment(`p${index + 1}`, `user${String(index + 1).padStart(2, '0')}@example.com`, 100 + index),
)

function menuItem(container: ParentNode, name: string) {
  let found = [...container.querySelectorAll<HTMLElement>('[role="menuitem"], [role="menuitemcheckbox"]')].find(
    (element) => element.textContent?.trim() === name,
  )
  assert.ok(found, `no item ${name}`)
  return found
}

function menuOf(trigger: Element) {
  let content = document.getElementById(trigger.getAttribute('aria-controls') ?? '')
  assert.ok(content, 'no menu for the trigger')
  return content
}

const isOpen = (content: Element) => content.matches(':popover-open')

// A clipboard that records what it was asked to write and answers when the test says.
function fakeClipboard(t: TestContext) {
  let writes: string[] = []
  let answers: Array<{ resolve: () => void; reject: (error: Error) => void }> = []
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: {
      writeText: (text: string) => {
        writes.push(text)
        return new Promise<void>((resolve, reject) => answers.push({ resolve, reject }))
      },
    },
  })
  t.after(() => void Reflect.deleteProperty(navigator, 'clipboard'))
  return {
    writes,
    allow: () => answers.shift()!.resolve(),
    deny: () => answers.shift()!.reject(new DOMException('Write permission denied.', 'NotAllowedError')),
  }
}

async function openActions(container: HTMLElement, email: string, prefix = 'Actions for') {
  let trigger = container.querySelector<HTMLButtonElement>(`button[aria-label="${prefix} ${email}"]`)!
  trigger.focus()
  trigger.click()
  await frames()
  let content = menuOf(trigger)
  assert.ok(isOpen(content))
  return { trigger, content }
}

function Uncontrolled(handle: Handle<{ rows?: Payment[]; defaultState?: Partial<DataTableState> }>) {
  let columns = paymentColumns()
  return () => (
    <DataTable
      caption="Payments"
      rows={handle.props.rows ?? payments}
      columns={columns}
      getRowId={(row) => row.id}
      selectable
      filterColumn="email"
      pageSizes={[2, 5, 10]}
      columnsMenu
      defaultState={handle.props.defaultState}
    />
  )
}

// Keeps the whole state, records each change, and declines the changes `decline` names.
function Controlled(
  handle: Handle<{
    rows: Payment[]
    start?: Partial<DataTableState>
    decline?: DataTableChange[]
    log: DataTableChangeEvent[]
  }>,
) {
  let state: DataTableState = { ...defaultDataTableState, ...handle.props.start }
  let columns = paymentColumns()

  return () => (
    <DataTable
      caption="Controlled payments"
      rows={handle.props.rows}
      columns={columns}
      getRowId={(row) => row.id}
      selectable
      filterColumn="email"
      pageSizes={[2, 5, 10]}
      columnsMenu
      state={state}
      mix={on(dataTableChangeType, (event) => {
        handle.props.log.push(event)
        if (handle.props.decline?.includes(event.change)) {
          event.preventDefault()
          return
        }
        state = event.state
        void handle.update()
      })}
    />
  )
}

describe('Data Table in the browser', () => {
  // Regression: Previous and Next closed up and other components restyled when an equal rule rendered first; https://github.com/janhesters/remixcn/pull/1568
  it("keeps its page links' gap and its names' weight after other components rendered equal rules", async (t) => {
    let html = await renderToString(
      <div style={tokens}>
        <p mix={css({ gap: 'calc(var(--spacing) * 2)' })}>A message</p>
        <p mix={css({ fontWeight: 400 })}>A label</p>
        <DataTableControlled />
      </div>,
    )
    let frame = document.createElement('iframe')
    let loaded = new Promise((resolve) => frame.addEventListener('load', resolve, { once: true }))
    frame.srcdoc = html
    document.body.append(frame)
    t.after(() => frame.remove())
    await loaded

    let page = frame.contentDocument!
    let styleOf = (selector: string) => frame.contentWindow!.getComputedStyle(page.querySelector(selector)!)
    assert.equal(styleOf('[data-slot="pagination-content"]').columnGap, '8px')
    assert.equal(styleOf('tbody th[scope="row"]').fontWeight, '400')
  })

  it('turns its controls on once it runs, without the note that says they need the script', async (t) => {
    let { container } = mount(t, <Uncontrolled />)
    await frames()

    assert.equal(container.querySelector('[data-slot="data-table-pending"]'), null)
    assert.equal(container.querySelectorAll('button:disabled, input:disabled, select:disabled').length, 0)
    assert.ok(container.querySelector('[data-slot="data-table"][data-running]'))
  })

  it('hydrates the server HTML in place and keeps its rows and order', async (t) => {
    let node = (
      <Uncontrolled rows={many} defaultState={{ pageSize: 5, sort: { column: 'amount', direction: 'descending' } }} />
    )
    let container = document.createElement('div')
    document.body.append(container)
    t.after(() => container.remove())
    container.innerHTML = (await renderToString(node)).replace(/<head>[\s\S]*?<\/head>/, '')
    let serverRows = [...container.querySelectorAll('tr[data-row-id]')]

    let result = render(node, { container })
    t.after(result.cleanup)
    await frames()

    assert.deepEqual(rowIds(container), ['p12', 'p11', 'p10', 'p9', 'p8'])
    assert.equal(container.querySelectorAll('[data-slot="data-table"]').length, 1)
    assert.ok(
      serverRows.every((row) => row.isConnected),
      'hydration replaced the server rows',
    )
    assert.equal(container.querySelector('[data-slot="data-table-pending"]'), null)
  })

  it('sorts from a header button, says the order with aria-sort, and keeps focus on the button', async (t) => {
    let { container } = mount(t, <Uncontrolled />)
    await frames()
    let amount = container.querySelector<HTMLButtonElement>('button[data-sort="amount"]')!
    amount.focus()

    amount.click()
    await frames()
    assert.deepEqual(rowIds(container), ['3u1reuv4', 'm5gr84i9', 'bhqecj4p', 'derv1ws0', '5kma53ae'])
    assert.equal(container.querySelector('th[data-column="amount"]')!.getAttribute('aria-sort'), 'ascending')
    assert.equal(document.activeElement, amount)

    amount.click()
    await frames()
    assert.deepEqual(rowIds(container), ['5kma53ae', 'derv1ws0', 'bhqecj4p', 'm5gr84i9', '3u1reuv4'])
    assert.equal(container.querySelector('th[data-column="amount"]')!.getAttribute('aria-sort'), 'descending')

    container.querySelector<HTMLButtonElement>('button[data-sort="email"]')!.click()
    await frames()
    assert.equal(container.querySelector('th[data-column="amount"]')!.hasAttribute('aria-sort'), false)
    assert.equal(container.querySelector('th[data-column="email"]')!.getAttribute('aria-sort'), 'ascending')
    assert.deepEqual(rowIds(container), ['3u1reuv4', 'bhqecj4p', 'm5gr84i9', 'derv1ws0', '5kma53ae'])
  })

  it('filters, goes back to the first page, and keeps focus in the filter', async (t) => {
    let { container } = mount(t, <Uncontrolled rows={many} defaultState={{ pageSize: 2, page: 3 }} />)
    await frames()
    assert.deepEqual(rowIds(container), ['p7', 'p8'])
    let filter = container.querySelector<HTMLInputElement>('input[type="search"]')!

    type(filter, 'USER1')
    await frames()
    assert.deepEqual(rowIds(container), ['p10', 'p11'])
    assert.equal(text(container, 'data-table-page'), 'Page 1 of 2')
    assert.equal(document.activeElement, filter)

    type(filter, 'nobody')
    await frames()
    assert.deepEqual(rowIds(container), [])
    assert.equal(text(container, 'data-table-empty'), 'No results.')
    assert.equal(checkbox(container, 'Select all rows on this page').disabled, true)
  })

  it('pages with the links without leaving the page, and hands focus over at the last page', async (t) => {
    let { container, unhandled } = mount(t, <Uncontrolled rows={many} defaultState={{ pageSize: 5 }} />)
    await frames()
    let next = container.querySelector<HTMLAnchorElement>('[data-page-link="next"]')!
    let previous = container.querySelector<HTMLAnchorElement>('[data-page-link="previous"]')!
    assert.equal(previous.hasAttribute('href'), false)

    next.focus()
    next.click()
    await frames()
    assert.deepEqual(rowIds(container), ['p6', 'p7', 'p8', 'p9', 'p10'])
    assert.equal(text(container, 'data-table-page'), 'Page 2 of 3')
    assert.equal(document.activeElement, next)

    next.click()
    await frames()
    assert.deepEqual(rowIds(container), ['p11', 'p12'])
    assert.equal(next.hasAttribute('href'), false)
    assert.equal(next.getAttribute('aria-disabled'), 'true')
    assert.equal(document.activeElement, previous)

    previous.click()
    await frames()
    assert.equal(text(container, 'data-table-page'), 'Page 2 of 3')
    assert.deepEqual(unhandled, [])
  })

  it('pages to both ends with a route builder that knows only the real pages', async (t) => {
    let asked: number[] = []
    let pageHref = (index: number) => {
      asked.push(index)
      if (index < 0 || index > 2) throw new RangeError(`No page ${index}`)
      return `/payments/${index}`
    }
    let { container, unhandled } = mount(
      t,
      <DataTable
        caption="Payments"
        rows={many}
        columns={paymentColumns()}
        getRowId={(row) => row.id}
        pageSizes={[5]}
        defaultState={{ pageSize: 5 }}
        pageHref={pageHref}
      />,
    )
    await frames()
    let next = container.querySelector<HTMLAnchorElement>('[data-page-link="next"]')!
    let previous = container.querySelector<HTMLAnchorElement>('[data-page-link="previous"]')!
    assert.equal(next.getAttribute('href'), '/payments/1')
    assert.equal(previous.hasAttribute('href'), false)

    next.click()
    await frames()
    assert.equal(previous.getAttribute('href'), '/payments/0')
    assert.equal(next.getAttribute('href'), '/payments/2')
    next.click()
    await frames()
    assert.equal(text(container, 'data-table-page'), 'Page 3 of 3')
    assert.equal(previous.getAttribute('href'), '/payments/1')
    assert.equal(next.hasAttribute('href'), false)
    previous.click()
    await frames()
    previous.click()
    await frames()
    assert.equal(text(container, 'data-table-page'), 'Page 1 of 3')
    assert.equal(previous.hasAttribute('href'), false)
    assert.ok(asked.every((index) => index >= 0 && index <= 2))
    assert.deepEqual(unhandled, [])
  })

  it('changes the rows per page and keeps the first row of the page on the page that shows', async (t) => {
    let { container } = mount(t, <Uncontrolled rows={many} defaultState={{ pageSize: 2, page: 4 }} />)
    await frames()
    assert.deepEqual(rowIds(container), ['p9', 'p10'])
    let size = container.querySelector<HTMLSelectElement>('[data-slot="data-table-page-size"] select')!

    size.value = '5'
    size.dispatchEvent(new Event('change', { bubbles: true }))
    await frames()
    assert.deepEqual(rowIds(container), ['p6', 'p7', 'p8', 'p9', 'p10'])
    assert.equal(text(container, 'data-table-page'), 'Page 2 of 3')
  })

  it('selects rows and whole pages, shows a mixed page, and keeps the selection across pages', async (t) => {
    let { container } = mount(t, <Uncontrolled rows={many} defaultState={{ pageSize: 2 }} />)
    await frames()
    let page = checkbox(container, 'Select all rows on this page')

    checkbox(container, 'Select user01@example.com').click()
    await frames()
    assert.equal(page.indeterminate, true)
    assert.equal(page.checked, false)
    assert.equal(container.querySelector('tr[data-row-id="p1"]')!.getAttribute('data-state'), 'selected')
    assert.equal(text(container, 'data-table-selection'), '1 of 12 row(s) selected.')

    page.click()
    await frames()
    assert.equal(page.indeterminate, false)
    assert.equal(page.checked, true)
    assert.equal(text(container, 'data-table-selection'), '2 of 12 row(s) selected.')

    container.querySelector<HTMLAnchorElement>('[data-page-link="next"]')!.click()
    await frames()
    assert.equal(page.checked, false)
    assert.equal(page.indeterminate, false)
    page.click()
    await frames()
    assert.equal(text(container, 'data-table-selection'), '4 of 12 row(s) selected.')

    // Clearing page 2 leaves page 1 selected.
    page.click()
    await frames()
    assert.equal(text(container, 'data-table-selection'), '2 of 12 row(s) selected.')
    container.querySelector<HTMLAnchorElement>('[data-page-link="previous"]')!.click()
    await frames()
    assert.equal(page.checked, true)
  })

  it('says how many selected rows the filter hides, and counts only the ones that show', async (t) => {
    let { container } = mount(t, <Uncontrolled rows={many} />)
    await frames()
    checkbox(container, 'Select user01@example.com').click()
    checkbox(container, 'Select user02@example.com').click()
    await frames()

    type(container.querySelector<HTMLInputElement>('input[type="search"]')!, 'user01')
    await frames()
    assert.equal(
      text(container, 'data-table-selection'),
      '1 of 1 row(s) selected.1 selected row(s) hidden by the filter.',
    )
    assert.equal(checkbox(container, 'Select all rows on this page').checked, true)
  })

  it('keeps the page inside the pages and drops selected rows that went away when its rows change', async (t) => {
    let rows = many
    let update: () => void = () => {}
    function Owner(handle: Handle) {
      update = () => void handle.update()
      return () => <Uncontrolled rows={rows} defaultState={{ pageSize: 5, page: 2 }} />
    }
    let { container } = mount(t, <Owner />)
    await frames()
    checkbox(container, 'Select user11@example.com').click()
    await frames()
    assert.equal(text(container, 'data-table-selection'), '1 of 12 row(s) selected.')

    rows = many.slice(0, 8)
    update()
    await frames()
    assert.equal(text(container, 'data-table-page'), 'Page 2 of 2')
    assert.deepEqual(rowIds(container), ['p6', 'p7', 'p8'])
    assert.equal(text(container, 'data-table-selection'), '0 of 8 row(s) selected.')

    // The row comes back under the same id, but its earlier selection doesn't.
    rows = many
    update()
    await frames()
    assert.equal(text(container, 'data-table-selection'), '0 of 12 row(s) selected.')
  })

  it('asks a controlled owner first, and changes nothing when the owner declines', async (t) => {
    let log: DataTableChangeEvent[] = []
    let { container } = mount(
      t,
      <Controlled rows={many} start={{ pageSize: 2 }} decline={['selected', 'sort']} log={log} />,
    )
    await frames()
    let first = checkbox(container, 'Select user01@example.com')

    first.click()
    await frames()
    assert.equal(log.at(-1)?.change, 'selected')
    assert.deepEqual(log.at(-1)?.state.selected, ['p1'])
    assert.equal(first.checked, false)
    assert.equal(container.querySelector('tr[data-row-id="p1"]')!.hasAttribute('data-state'), false)

    container.querySelector<HTMLButtonElement>('button[data-sort="amount"]')!.click()
    await frames()
    assert.equal(log.at(-1)?.change, 'sort')
    assert.equal(container.querySelector('th[data-column="amount"]')!.hasAttribute('aria-sort'), false)

    container.querySelector<HTMLAnchorElement>('[data-page-link="next"]')!.click()
    await frames()
    assert.equal(log.at(-1)?.change, 'page')
    assert.equal(log.at(-1)?.state.page, 1)
    assert.ok(log.at(-1)?.cause instanceof MouseEvent)
    assert.deepEqual(rowIds(container), ['p3', 'p4'])
    assert.ok(log.every((event) => event instanceof DataTableChangeEvent && event.bubbles && event.cancelable))
  })

  it('tells a controlled owner the page it keeps after rows go away', async (t) => {
    let log: DataTableChangeEvent[] = []
    let rows = many
    let update: () => void = () => {}
    function Owner(handle: Handle) {
      update = () => void handle.update()
      return () => <Controlled rows={rows} start={{ pageSize: 5, page: 2 }} log={log} />
    }
    let { container } = mount(t, <Owner />)
    await frames()

    rows = many.slice(0, 4)
    update()
    await frames()
    await frames()
    assert.deepEqual(rowIds(container), ['p1', 'p2', 'p3', 'p4'])
    let pageEvents = log.filter((event) => event.change === 'page')
    assert.equal(pageEvents.length, 1)
    assert.equal(pageEvents[0].state.page, 0)
  })

  it('tells a controlled owner again after the page is back in range and rows go away a second time', async (t) => {
    let log: DataTableChangeEvent[] = []
    let rows = many
    let update: () => void = () => {}
    function Owner(handle: Handle) {
      update = () => void handle.update()
      return () => <Controlled rows={rows} start={{ pageSize: 5, page: 2 }} log={log} />
    }
    let { container } = mount(t, <Owner />)
    await frames()

    for (let round = 1; round <= 2; round++) {
      rows = many.slice(0, 4)
      update()
      await frames()
      await frames()
      assert.deepEqual(rowIds(container), ['p1', 'p2', 'p3', 'p4'], `round ${round}`)
      assert.equal(log.at(-1)?.change, 'page', `round ${round}`)
      assert.equal(log.at(-1)?.state.page, 0, `round ${round}`)

      rows = many
      update()
      await frames()
      container.querySelector<HTMLAnchorElement>('[data-page-link="next"]')!.click()
      await frames()
      container.querySelector<HTMLAnchorElement>('[data-page-link="next"]')!.click()
      await frames()
      assert.equal(text(container, 'data-table-page'), 'Page 3 of 3', `round ${round}`)
    }
    // Each removal told the owner once: two clamps and four page links.
    assert.equal(log.filter((event) => event.change === 'page').length, 6)
  })

  it('shows and hides the hideable columns from the Columns menu, which stays open between toggles', async (t) => {
    let { container } = mount(t, <Uncontrolled rows={many} />)
    await frames()
    let trigger = container.querySelector<HTMLButtonElement>('[data-columns-menu]')!
    assert.equal(trigger.disabled, false)
    trigger.click()
    await frames()
    let content = menuOf(trigger)
    assert.ok(isOpen(content))
    let items = [...content.querySelectorAll('[role="menuitemcheckbox"]')]
    assert.deepEqual(
      items.map((item) => [item.textContent?.trim(), item.getAttribute('aria-checked')]),
      [
        ['Status', 'true'],
        ['Email', 'true'],
        ['Amount', 'true'],
      ],
    )

    menuItem(content, 'Status').click()
    await frames()
    menuItem(content, 'Amount').click()
    await frames()
    assert.ok(isOpen(content))
    assert.equal(menuItem(content, 'Status').getAttribute('aria-checked'), 'false')
    assert.deepEqual(
      [...container.querySelectorAll('thead th[data-column]')].map((cell) => cell.getAttribute('data-column')),
      ['email'],
    )

    menuItem(content, 'Status').click()
    await frames()
    assert.equal(menuItem(content, 'Status').getAttribute('aria-checked'), 'true')
    assert.ok(container.querySelector('thead th[data-column="status"]'))
  })

  it('keeps a column when a controlled owner declines to hide it', async (t) => {
    let log: DataTableChangeEvent[] = []
    let { container } = mount(t, <Controlled rows={many} decline={['hiddenColumns']} log={log} />)
    await frames()
    let trigger = container.querySelector<HTMLButtonElement>('[data-columns-menu]')!
    trigger.click()
    await frames()
    let content = menuOf(trigger)

    menuItem(content, 'Status').click()
    await frames()
    assert.equal(log.at(-1)?.change, 'hiddenColumns')
    assert.deepEqual(log.at(-1)?.state.hiddenColumns, ['status'])
    assert.equal(menuItem(content, 'Status').getAttribute('aria-checked'), 'true')
    assert.ok(container.querySelector('thead th[data-column="status"]'))
  })

  it('runs a row action for the row’s own id after a sort, closes, and returns focus to its button', async (t) => {
    let { container } = mount(t, <DataTableDemo />)
    await frames()
    container.querySelector<HTMLButtonElement>('button[data-sort="amount"]')!.click()
    await frames()
    let trigger = container.querySelector<HTMLButtonElement>('button[aria-label="Actions for Silas22@example.com"]')!
    assert.equal(trigger.disabled, false)
    trigger.focus()
    trigger.click()
    await frames()
    let content = menuOf(trigger)
    assert.ok(isOpen(content))
    assert.deepEqual(
      [...content.querySelectorAll('[role="menuitem"]')].map((item) => item.textContent?.trim()),
      ['Copy payment ID', 'View customer', 'View payment details'],
    )

    menuItem(content, 'View payment details').click()
    await frames()
    assert.equal(text(container, 'data-table-action'), 'Showing payment 5kma53ae.')
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)
  })

  it('keeps each row’s payment, readiness and handler when the column’s options carry more fields', async (t) => {
    let calls: string[] = []
    let stranger = payment('stranger', 'stranger@example.com', 1)
    let options = {
      removable: true,
      payment: stranger,
      ready: false,
      onAction: () => calls.push('options'),
    }
    let columns = [...paymentColumns(), paymentActionsColumn((action, id) => calls.push(`${action} ${id}`), options)]
    let { container } = mount(
      t,
      <DataTable caption="Payments" rows={payments} columns={columns} getRowId={(row) => row.id} />,
    )
    await frames()

    let triggers = [...container.querySelectorAll<HTMLButtonElement>('tr[data-row-id] button[aria-haspopup]')]
    assert.deepEqual(
      triggers.map((trigger) => [trigger.getAttribute('aria-label'), trigger.disabled]),
      payments.map((row) => [`Actions for ${row.email}`, false]),
    )
    let { content } = await openActions(container, 'Silas22@example.com')
    menuItem(content, 'Remove payment').click()
    await frames()
    assert.deepEqual(calls, ['remove 5kma53ae'])
  })

  it('gives each Arabic row its actions in Arabic, opened from the keyboard and closed with Escape', async (t) => {
    let { container } = mount(t, <DataTableRtl />)
    await frames()
    let triggers = [...container.querySelectorAll<HTMLButtonElement>('tbody button[aria-haspopup]')]
    assert.deepEqual(
      triggers.map((trigger) => trigger.getAttribute('aria-label')),
      payments.map((payment) => `إجراءات ${payment.email}`),
    )

    let trigger = triggers[0]
    assert.equal(trigger.disabled, false)
    trigger.focus()
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }))
    await frames()
    let content = menuOf(trigger)
    assert.ok(isOpen(content))
    assert.equal(content.querySelector('[role="group"] > div')?.textContent, 'الإجراءات')
    assert.deepEqual(
      [...content.querySelectorAll('[role="menuitem"]')].map((item) => item.textContent?.trim()),
      ['نسخ معرف الدفع', 'عرض العميل', 'عرض تفاصيل الدفع'],
    )
    assert.equal(document.activeElement, menuItem(content, 'نسخ معرف الدفع'))

    document.activeElement!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }),
    )
    await frames()
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)

    await openActions(container, payments[1].email, 'إجراءات')
    menuItem(menuOf(triggers[1]), 'عرض العميل').click()
    await frames()
    assert.equal(text(container, 'data-table-action'), `عرض العميل ${payments[1].email}.`)
    assert.equal(document.activeElement, triggers[1])
  })

  for (let [name, Example] of [
    ['Payments', DataTableDemo],
    ['Controlled', DataTableControlled],
  ] as const) {
    it(`${name}: copies the payment id, and closes the menu only once the clipboard confirms`, async (t) => {
      let clipboard = fakeClipboard(t)
      let { container } = mount(t, <Example />)
      await frames()
      let { trigger, content } = await openActions(container, 'ken99@example.com')

      let copy = menuItem(content, 'Copy payment ID')
      copy.focus()
      copy.click()
      await frames()
      assert.deepEqual(clipboard.writes, ['m5gr84i9'])
      assert.equal(isOpen(content), true, 'the menu waits for the clipboard')
      assert.equal(text(container, 'data-table-action'), '')

      clipboard.allow()
      await frames()
      await frames()
      assert.equal(text(container, 'data-table-action'), 'Copied payment ID m5gr84i9.')
      assert.equal(isOpen(content), false)
      assert.equal(document.activeElement, trigger)
    })

    it(`${name}: says so beside Copy, in the open menu, when the browser refuses to copy`, async (t) => {
      let clipboard = fakeClipboard(t)
      let { container } = mount(t, <Example />)
      await frames()
      let { trigger, content } = await openActions(container, 'ken99@example.com')

      let copy = menuItem(content, 'Copy payment ID')
      copy.focus()
      copy.click()
      await frames()
      clipboard.deny()
      await frames()
      await frames()
      assert.deepEqual(clipboard.writes, ['m5gr84i9'])
      assert.equal(isOpen(content), true)
      assert.equal(document.activeElement, copy)

      // The page outside the open menu is inert, so the error sits in the menu, right after Copy, and describes it.
      // A menu owns only its choices, so the error takes no role, and the group around them announces it.
      let error = copy.nextElementSibling
      assert.ok(error instanceof HTMLElement, 'no error after Copy')
      assert.equal(error.textContent, 'Couldn’t copy payment ID m5gr84i9: the browser didn’t allow it.')
      assert.equal(copy.getAttribute('aria-describedby'), error.id)
      assert.deepEqual(
        error.getAttributeNames().filter((name) => name === 'role' || name.startsWith('aria-')),
        [],
      )
      assert.equal(error.closest('[aria-live="assertive"]')?.getAttribute('role'), 'group')
      assert.equal(error.closest('[inert]'), null)
      // It wraps inside the menu, though the cell the menu sits in doesn't wrap.
      assert.ok(
        error.scrollWidth <= error.clientWidth + 1,
        `the alert overflows: ${error.scrollWidth} > ${error.clientWidth}`,
      )
      assert.ok(error.getBoundingClientRect().right <= content.getBoundingClientRect().right + 0.5)

      // A second try that works takes the error away, closes the menu and gives focus back.
      copy.click()
      await frames()
      assert.equal(error.isConnected, false)
      clipboard.allow()
      await frames()
      await frames()
      assert.equal(isOpen(content), false)
      assert.equal(document.activeElement, trigger)
      assert.equal(text(container, 'data-table-action'), 'Copied payment ID m5gr84i9.')
      assert.equal(copy.hasAttribute('aria-describedby'), false)
    })
  }

  it('removes a payment from its row actions and keeps focus in the table', async (t) => {
    let { container } = mount(t, <DataTableControlled />)
    await frames()
    let trigger = container.querySelector<HTMLButtonElement>('button[aria-label="Actions for ken99@example.com"]')!
    trigger.focus()
    trigger.click()
    await frames()
    menuItem(menuOf(trigger), 'Remove payment').click()
    await frames()
    await frames()

    assert.equal(text(container, 'data-table-action'), 'Removed payment m5gr84i9.')
    assert.equal(container.querySelector('tr[data-row-id="m5gr84i9"]'), null)
    assert.equal(trigger.isConnected, false)
    assert.ok(container.contains(document.activeElement), `focus is on ${document.activeElement?.outerHTML}`)
  })

  it('moves focus on from Remove and Restore once each turns itself off', async (t) => {
    let { container } = mount(t, <DataTableControlled />)
    await frames()
    let button = (name: string) =>
      [...container.querySelectorAll<HTMLButtonElement>('button:not([role])')].find((element) =>
        element.textContent?.trim().startsWith(name),
      )!
    checkbox(container, 'Select ken99@example.com').click()
    await frames()

    button('Remove').focus()
    button('Remove').click()
    await frames()
    await frames()
    assert.equal(button('Remove').disabled, true, 'Remove is off')
    assert.equal(document.activeElement, button('Restore'), `focus is on ${document.activeElement?.outerHTML}`)

    button('Restore').click()
    await frames()
    await frames()
    assert.equal(button('Restore').disabled, true, 'Restore is off')
    assert.equal(
      document.activeElement,
      container.querySelector('input[type="search"]'),
      `focus is on ${document.activeElement?.outerHTML}`,
    )
  })

  it('keeps several tables apart', async (t) => {
    let { container } = mount(
      t,
      <div>
        <Uncontrolled rows={many} defaultState={{ pageSize: 5 }} />
        <Uncontrolled rows={many} defaultState={{ pageSize: 5 }} />
      </div>,
    )
    await frames()
    let [first, second] = [...container.querySelectorAll<HTMLElement>('[data-slot="data-table"]')]
    first.querySelector<HTMLAnchorElement>('[data-page-link="next"]')!.click()
    checkbox(second, 'Select user01@example.com').click()
    await frames()

    assert.deepEqual(rowIds(first), ['p6', 'p7', 'p8', 'p9', 'p10'])
    assert.deepEqual(rowIds(second), ['p1', 'p2', 'p3', 'p4', 'p5'])
    assert.equal(text(first, 'data-table-selection'), '0 of 12 row(s) selected.')
    assert.equal(text(second, 'data-table-selection'), '1 of 12 row(s) selected.')
    let ids = [...container.querySelectorAll('[id]')].map((element) => element.id)
    assert.equal(new Set(ids).size, ids.length)
  })

  it('counts the selected rows the server says match, across a filter change', async (t) => {
    let { container } = mount(t, <DataTableServer rows={many} delay={20} />)
    await frames()
    checkbox(container, 'Select all rows on this page').click()
    await frames()
    assert.equal(text(container, 'data-table-selection'), '2 of 12 row(s) selected.')

    type(container.querySelector<HTMLInputElement>('input[type="search"]')!, 'user01')
    await until(() => rowIds(container).join() === 'p1', 'the server answers with the filtered rows')
    assert.equal(container.querySelector('table')!.hasAttribute('aria-busy'), false)
    assert.equal(
      text(container, 'data-table-selection'),
      '1 of 1 row(s) selected.1 selected row(s) hidden by the filter.',
    )
  })

  it('shows server results, marks itself busy while it waits, and stops waiting once it is removed', async (t) => {
    // The test answers for the made-up server, so the busy state holds until
    // it's read, also in a Firefox frame that runs few animation frames (PR
    // #193's Firefox run read no attribute with a 40ms delay, #378).
    let server = holdAnswers(t, 60_000)
    let { container, cleanup } = render(<DataTableServer rows={many} delay={server.delay} />)
    let cleaned = false
    t.after(() => {
      if (!cleaned) cleanup()
    })
    await frames()
    assert.deepEqual(rowIds(container), ['p1', 'p2'])
    assert.equal(text(container, 'data-table-page'), 'Page 1 of 6')

    let table = () => container.querySelector('table')!
    container.querySelector<HTMLAnchorElement>('[data-page-link="next"]')!.click()
    await until(() => table().getAttribute('aria-busy') === 'true', 'the table marks itself busy')
    await frames()
    assert.equal(table().getAttribute('aria-busy'), 'true', 'the table stays busy while the answer is held')
    assert.deepEqual(rowIds(container), ['p1', 'p2'])
    assert.equal(server.pending(), 1)

    server.answer()
    await until(() => !table().hasAttribute('aria-busy'), 'the table stops being busy')
    assert.deepEqual(rowIds(container), ['p3', 'p4'])

    type(container.querySelector<HTMLInputElement>('input[type="search"]')!, 'fail')
    await until(() => server.pending() === 1, 'the table asks for the filtered rows')
    server.answer()
    await until(
      () => container.querySelector('[role="alert"]')?.textContent?.includes('failed') === true,
      'the failure shows',
    )

    let errors: unknown[] = []
    let listener = (event: ErrorEvent) => errors.push(event.error)
    window.addEventListener('error', listener)
    t.after(() => window.removeEventListener('error', listener))
    type(container.querySelector<HTMLInputElement>('input[type="search"]')!, 'user')
    await until(() => server.pending() === 1, 'the table asks again')
    cleanup()
    cleaned = true
    assert.equal(server.pending(), 0, 'the removed table drops the answer it waited for')
    await frames()
    assert.deepEqual(errors, [])
  })
})

const urlOptions = { filterColumn: 'email', pageSizes: [2, 5, 10] }

// The table with its state in the URL, as a route renders it from what it read.
function InUrl(handle: Handle<{ state?: Partial<DataTableSearchState> }>) {
  let columns = paymentColumns()
  return () => (
    <DataTable
      caption="Payments in the URL"
      rows={many}
      columns={columns}
      getRowId={(row) => row.id}
      selectable
      filterColumn="email"
      pageSizes={urlOptions.pageSizes}
      columnsMenu
      state={{ ...readDataTableSearch(new URLSearchParams(), columns, urlOptions), ...handle.props.state }}
      url={{ action: '/payments', target: 'payments' }}
    />
  )
}

const inUrl = (state?: Partial<DataTableSearchState>) => (
  <div style={tokens}>
    <InUrl state={state} />
  </div>
)

/** Keeps every form submit on the test page, and records where each would go, as `action?query`. */
function catchSubmits(t: TestContext) {
  let sent: string[] = []
  let guard = (event: SubmitEvent) => {
    event.preventDefault()
    let form = event.target as HTMLFormElement
    let data = new FormData(form, event.submitter)
    let query = new URLSearchParams([...data].map(([name, value]) => [name, String(value)]))
    sent.push(`${form.getAttribute('action')}?${query}`)
  }
  document.addEventListener('submit', guard)
  t.after(() => document.removeEventListener('submit', guard))
  return sent
}

/**
 * Starts a navigation from a link or a submit button, as Remix's runtime
 * dispatches it, and lets the test end it.
 */
function startNavigation(target: HTMLElement) {
  let resolve!: (signal: AbortSignal) => void
  let finished = new Promise<AbortSignal>((done) => (resolve = done))
  let submitter = target instanceof HTMLButtonElement ? target : undefined
  let element = submitter ? submitter.form : target
  target.dispatchEvent(
    Object.assign(new Event('rmx:navigation', { bubbles: true, composed: true }), { finished, element, submitter }),
  )
  return { succeed: () => resolve(new AbortController().signal) }
}

describe('Data Table with its state in the URL', () => {
  it('runs every control at once, and leaves the page links to the browser', async (t) => {
    let { container, unhandled } = mount(t, <InUrl state={{ pageSize: 5 }} />)
    await frames()

    assert.equal(container.querySelectorAll('button:disabled, input:disabled, select:disabled').length, 0)
    assert.ok(
      ![...container.querySelectorAll('button')].some((button) => button.textContent === 'Show'),
      'Show is gone once the select sends itself',
    )
    let next = container.querySelector<HTMLAnchorElement>('[data-page-link="next"]')!
    assert.equal(next.getAttribute('href'), '/payments?page=2&size=5')
    assert.equal(next.getAttribute('data-rmx-target'), 'payments')

    next.click()
    await frames()
    assert.deepEqual(unhandled, ['/payments?page=2&size=5'], 'the link goes to its page itself')
    assert.deepEqual(rowIds(container), ['p1', 'p2', 'p3', 'p4', 'p5'], 'the rows wait for the new URL')
  })

  it('sends the filter as you type, with the sort and the rows per page, from the first page', async (t) => {
    let sent = catchSubmits(t)
    let { container } = mount(
      t,
      <InUrl state={{ sort: { column: 'amount', direction: 'descending' }, page: 1, pageSize: 5 }} />,
    )
    await frames()
    let filter = container.querySelector<HTMLInputElement>('input[type="search"]')!

    type(filter, 'user1')
    await frames()
    assert.deepEqual(sent, ['/payments?q=user1&sort=-amount&size=5'])
    assert.equal(filter.form?.getAttribute('data-rmx-history'), 'replace', 'typing replaces its history entry')
    assert.equal(document.activeElement, filter)
  })

  it('keeps what you typed while an older answer renders, and shows the URL’s filter once it caught up', async (t) => {
    let sent = catchSubmits(t)
    let { container, root } = mount(t, <InUrl />)
    await frames()
    let filter = container.querySelector<HTMLInputElement>('input[type="search"]')!

    type(filter, 'u')
    type(filter, 'user1')
    // The frame renders the answer for the first key while the second is on its way.
    root.render(inUrl({ filters: { email: 'u' } }))
    root.flush()
    assert.equal(filter.value, 'user1')
    container.querySelector<HTMLButtonElement>('button[data-sort="amount"]')!.click()
    await frames()
    assert.equal(sent.at(-1), '/payments?q=user1&sort=amount', 'the other forms send what the field shows')

    root.render(inUrl({ filters: { email: 'user1' } }))
    root.flush()
    // Back goes to an earlier URL, whose filter the field shows again.
    root.render(inUrl({ filters: { email: 'user' } }))
    root.flush()
    assert.equal(filter.value, 'user')
  })

  it('drops what you typed when Back or Forward goes to another URL before its answer comes', async (t) => {
    catchSubmits(t)
    let { container } = mount(t, <InUrl state={{ page: 1 }} />)
    await frames()
    let filter = container.querySelector<HTMLInputElement>('input[type="search"]')!
    let next = () => container.querySelector('[data-page-link="next"]')!.getAttribute('href')

    type(filter, 'user1')
    await frames()
    assert.equal(next(), '/payments?q=user1&page=3')
    window.dispatchEvent(new PopStateEvent('popstate'))
    await frames()
    assert.equal(filter.value, '')
    assert.equal(next(), '/payments?page=3')
  })

  it('sorts and changes the rows per page through their own forms, carrying the rest of the state', async (t) => {
    let sent = catchSubmits(t)
    let { container } = mount(
      t,
      <InUrl state={{ filters: { email: 'user' }, sort: { column: 'amount', direction: 'ascending' }, page: 1 }} />,
    )
    await frames()

    container.querySelector<HTMLButtonElement>('button[data-sort="amount"]')!.click()
    container.querySelector<HTMLButtonElement>('button[data-sort="email"]')!.click()
    let select = container.querySelector<HTMLSelectElement>('select')!
    select.value = '10'
    select.dispatchEvent(new Event('change', { bubbles: true }))
    await frames()

    assert.deepEqual(sent, [
      '/payments?q=user&page=2&sort=-amount',
      '/payments?q=user&page=2&sort=email',
      '/payments?q=user&sort=amount&size=10',
    ])
  })

  it('marks its form and the table busy while its navigation runs, then hands focus over at the last page', async (t) => {
    let { container, root } = mount(t, <InUrl state={{ pageSize: 5, page: 1 }} />)
    await frames()
    let table = container.querySelector('table')!
    let amount = container.querySelector<HTMLButtonElement>('button[data-sort="amount"]')!

    let sort = startNavigation(amount)
    await frames()
    assert.equal(amount.form!.getAttribute('aria-busy'), 'true')
    assert.equal(amount.form!.hasAttribute('data-pending'), true)
    assert.equal(table.getAttribute('aria-busy'), 'true')
    assert.ok(container.querySelector('[data-slot="data-table-busy"]'), 'the footer says it’s loading')
    sort.succeed()
    await until(() => !table.hasAttribute('aria-busy'), 'the table stops being busy')
    assert.equal(amount.form!.hasAttribute('aria-busy'), false)

    let next = container.querySelector<HTMLAnchorElement>('[data-page-link="next"]')!
    let previous = container.querySelector<HTMLAnchorElement>('[data-page-link="previous"]')!
    next.focus()
    let paging = startNavigation(next)
    // The frame renders the last page, then the navigation finishes.
    root.render(inUrl({ pageSize: 5, page: 2 }))
    root.flush()
    assert.deepEqual(rowIds(container), ['p11', 'p12'])
    paging.succeed()
    await until(() => document.activeElement === previous, 'focus moves to Previous')
    assert.equal(next.hasAttribute('href'), false)
  })
})
