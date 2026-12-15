import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

import { TestResults, TestResultsDemo } from './test-results.tsx'
import type { TestResultsProps, TestSuiteResult } from './test-results.tsx'

function mount(t: TestContext, node: RemixNode) {
  let container = document.createElement('div')
  container.style.setProperty('--spacing', '0.25rem')
  document.body.append(container)

  let result = render(node, { container })
  let cleanup = () => {
    result.cleanup()
    cleanup = () => {}
  }
  t.after(() => {
    cleanup()
    container.remove()
  })
  return { ...result, cleanup: () => cleanup() }
}

/** A part whose props the test changes, as an owner's render would. */
function controlled<P extends object>(initial: P, view: (props: P) => RemixNode) {
  let props = initial
  let owner: Handle | undefined

  function Owner(handle: Handle) {
    owner = handle
    return () => view(props)
  }

  return {
    node: <Owner />,
    async set(next: Partial<P>) {
      props = { ...props, ...next }
      await owner?.update()
    },
  }
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(resolve))
}

/** Lets a closing panel finish and render once more. */
async function settle(act: (fn: () => unknown) => Promise<void>) {
  for (let i = 0; i < 3; i++) await act(() => nextFrame())
}

function row(root: ParentNode, title: RegExp) {
  let button = [...root.querySelectorAll<HTMLButtonElement>('[data-slot="trace-trigger"]')].find((trigger) =>
    title.test(trigger.textContent ?? ''),
  )
  if (!button) throw new Error(`No row matches ${title}`)
  return button
}

const suites: TestSuiteResult[] = [
  { name: 'cart.test.ts', tests: [{ name: 'adds an item', status: 'passed' }] },
  {
    name: 'payment.test.ts',
    tests: [{ name: 'retries a declined card', status: 'failed', error: 'Expected 2 charge attempts, received 1' }],
  },
]

/** Waits for a list's announcement: its lines batch in a microtask, and the live region writes in a task. */
function spoken() {
  return new Promise((resolve) => setTimeout(() => setTimeout(resolve)))
}

describe('TestResults', () => {
  it('keeps one line from the start of a run to its results, so an announcing list reads the change', async (t) => {
    let run = controlled<TestResultsProps>({ command: 'pnpm test', running: true }, (props) => (
      <div mix={trace({ announce: true })}>
        <TestResults {...props} />
      </div>
    ))
    let { container, act } = mount(t, run.node)
    let line = container.querySelector('[data-slot="trace-line"]')
    let region = container.querySelector('[data-slot="trace-announcer"]')!
    assert.equal(row(container, /^Running pnpm test/).getAttribute('aria-expanded'), 'false')

    await act(() => run.set({ running: false, suites }))
    await act(() => spoken())

    assert.equal(container.querySelector('[data-slot="trace-line"]'), line)
    assert.equal(region.textContent, 'Ran 2 tests, 1 failed')
    assert.equal(row(container, /^Ran 2 tests, 1 failed/).getAttribute('aria-expanded'), 'true')
    assert.equal(row(container, /^payment\.test\.ts/).getAttribute('aria-expanded'), 'true')
    assert.equal(row(container, /^cart\.test\.ts/).getAttribute('aria-expanded'), 'false')
  })

  it("keeps the reader's choice for the rest of the run, and follows the next run's results again", async (t) => {
    let changes: boolean[] = []
    let run = controlled<TestResultsProps>(
      { command: 'pnpm test', suites, onOpenChange: (open) => changes.push(open) },
      (props) => <TestResults {...props} />,
    )
    let { container, act } = mount(t, run.node)

    await act(() => row(container, /^Ran/).click())
    await settle(act)
    assert.equal(row(container, /^Ran/).getAttribute('aria-expanded'), 'false')
    assert.deepEqual(changes, [false])

    await act(() => run.set({ running: true, suites: undefined }))
    await act(() => run.set({ running: false, suites }))
    assert.equal(row(container, /^Ran/).getAttribute('aria-expanded'), 'true')
  })

  it('stays open or closed when a listener on it or further up cancels the change, and calls back with nothing', async (t) => {
    let changes: string[] = []
    let cancel = onCollapsibleChange((event) => event.preventDefault())
    let record = (command: string) => (open: boolean) => changes.push(`${command} ${open}`)
    let { container, act } = mount(
      t,
      <div>
        <div mix={trace()}>
          <TestResults command="pnpm test a" suites={suites} onOpenChange={record('a')} mix={cancel} />
          <TestResults command="pnpm test b" suites={suites.slice(0, 1)} onOpenChange={record('b')} mix={cancel} />
        </div>
        <div mix={[trace(), cancel]}>
          <TestResults command="pnpm test c" suites={suites} onOpenChange={record('c')} />
          <TestResults command="pnpm test d" suites={suites.slice(0, 1)} onOpenChange={record('d')} />
        </div>
      </div>,
    )
    let runs = [...container.querySelectorAll<HTMLElement>('[data-test-results]')].map((run) =>
      run.querySelector<HTMLButtonElement>('[data-slot="trace-trigger"]')!,
    )

    for (let run of runs) await act(() => run.click())
    await settle(act)
    assert.deepEqual(
      runs.map((run) => run.getAttribute('aria-expanded')),
      ['true', 'false', 'true', 'false'],
    )
    assert.deepEqual(changes, [])
  })

  it("keeps each suite's state while the run is closed", async (t) => {
    let { container, act } = mount(t, <TestResults command="pnpm test" suites={suites} />)

    await act(() => row(container, /^cart\.test\.ts/).click())
    await act(() => row(container, /^payment\.test\.ts/).click())
    await settle(act)
    await act(() => row(container, /^Ran/).click())
    await settle(act)
    await act(() => row(container, /^Ran/).click())
    await settle(act)

    assert.equal(row(container, /^cart\.test\.ts/).getAttribute('aria-expanded'), 'true')
    assert.equal(row(container, /^payment\.test\.ts/).getAttribute('aria-expanded'), 'false')
  })
})

describe('TestResultsDemo', () => {
  it('runs the tests again on Replay, then shows the results and the answer', async (t) => {
    let { container, act } = mount(t, <TestResultsDemo delay={50} />)
    await settle(act)
    let replay = [...container.querySelectorAll('button')].find((button) => button.textContent === 'Replay')!

    await act(() => replay.click())
    assert.match(row(container, /^Running/).textContent ?? '', /^Running pnpm test checkout/)
    assert.ok(!container.textContent?.includes('One test failed'))
    assert.equal(replay.getAttribute('aria-disabled'), 'true')

    await act(() => new Promise((resolve) => setTimeout(resolve, 100)))
    assert.equal(row(container, /^Ran 5 tests, 1 failed/).getAttribute('aria-expanded'), 'true')
    assert.ok(container.textContent?.includes('One test failed'))
    assert.equal(replay.hasAttribute('aria-disabled'), false)
  })

  it('clears its timer once it leaves the page', async (t) => {
    let { container, act, cleanup } = mount(t, <TestResultsDemo delay={60_000} />)
    await settle(act)
    let replay = [...container.querySelectorAll('button')].find((button) => button.textContent === 'Replay')!

    let { setTimeout: originalSet, clearTimeout: originalClear } = window
    let scheduled: number[] = []
    let cleared = new Set<number>()
    window.setTimeout = ((...args: Parameters<typeof setTimeout>) => {
      let id = originalSet(...args)
      if (args[1] === 60_000) scheduled.push(id)
      return id
    }) as typeof setTimeout
    window.clearTimeout = ((id?: number) => {
      if (id !== undefined) cleared.add(id)
      originalClear(id)
    }) as typeof clearTimeout
    t.after(() => {
      window.setTimeout = originalSet
      window.clearTimeout = originalClear
    })

    await act(() => replay.click())
    window.setTimeout = originalSet
    assert.equal(scheduled.length, 1)

    cleanup()
    assert.ok(cleared.has(scheduled[0]!))
  })
})
