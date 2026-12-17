import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { TestResultsDemo, TestResultsSuites } from './test-results.tsx'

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

/** Waits for a list's announcement: its lines batch in a microtask, and the live region writes in a task. */
function spoken() {
  return new Promise((resolve) => setTimeout(() => setTimeout(resolve)))
}

/** Waits in the test, not the page, until a row matches. */
async function rowAppears(act: (fn: () => unknown) => Promise<void>, root: ParentNode, title: RegExp) {
  let deadline = Date.now() + 5000
  let found = () =>
    [...root.querySelectorAll('[data-slot="trace-trigger"]')].some((node) => title.test(node.textContent ?? ''))
  while (!found() && Date.now() < deadline) await act(() => new Promise((resolve) => setTimeout(resolve, 10)))
  return row(root, title)
}

function replayButton(root: ParentNode) {
  return [...root.querySelectorAll('button')].find((button) => button.textContent === 'Replay')!
}

describe('the Test Results examples with a reader', () => {
  it("keep the run's button from its start to its results, so the announcing list reads the change once", async (t) => {
    let { container, act } = mount(t, <TestResultsDemo delay={1000} />)
    await settle(act)
    await act(() => replayButton(container).click())
    let run = row(container, /^Running pnpm test checkout/)
    let region = container.querySelector('[data-slot="trace-announcer"]')!
    assert.equal(run.getAttribute('aria-expanded'), 'false')
    await act(() => spoken())

    assert.equal(await rowAppears(act, container, /^Ran 5 tests, 1 failed/), run)
    await act(() => spoken())
    assert.equal(region.textContent, 'Ran 5 tests, 1 failed')
    assert.equal(run.getAttribute('aria-expanded'), 'true')
    assert.equal(row(container, /^payment\.test\.ts/).getAttribute('aria-expanded'), 'true')
    assert.equal(row(container, /^cart\.test\.ts/).getAttribute('aria-expanded'), 'false')
  })

  it("keep the reader's choice for the rest of the run, and follow the next run's results again", async (t) => {
    let { container, act } = mount(t, <TestResultsDemo delay={1000} />)
    await settle(act)
    await act(() => replayButton(container).click())
    await act(() => row(container, /^Running/).click())
    await settle(act)
    assert.equal(row(container, /^Running/).getAttribute('aria-expanded'), 'true')
    await act(() => row(container, /^Running/).click())
    await settle(act)

    assert.equal((await rowAppears(act, container, /^Ran/)).getAttribute('aria-expanded'), 'false')

    await act(() => replayButton(container).click())
    assert.equal((await rowAppears(act, container, /^Ran/)).getAttribute('aria-expanded'), 'true')
  })

  it('stay open or closed when a listener further up cancels the change', async (t) => {
    let { container, act } = mount(
      t,
      <div>
        <TestResultsDemo />
        <TestResultsSuites />
      </div>,
    )
    await settle(act)
    let triggers = [...container.querySelectorAll<HTMLButtonElement>('[data-slot="trace-trigger"]')]
    let before = triggers.map((trigger) => trigger.getAttribute('aria-expanded'))

    let cancel = (event: Event) => event.preventDefault()
    document.addEventListener('remixcn:collapsible-change', cancel)
    t.after(() => document.removeEventListener('remixcn:collapsible-change', cancel))
    for (let trigger of triggers) await act(() => trigger.click())
    await settle(act)
    assert.deepEqual(
      triggers.map((trigger) => trigger.getAttribute('aria-expanded')),
      before,
    )
  })

  it("keep each suite's state while the run is closed", async (t) => {
    let { container, act } = mount(t, <TestResultsSuites />)

    await act(() => row(container, /^auth\.test\.ts/).click())
    await act(() => row(container, /^db\.test\.ts/).click())
    await settle(act)
    await act(() => row(container, /^Ran/).click())
    await settle(act)
    await act(() => row(container, /^Ran/).click())
    await settle(act)

    assert.equal(row(container, /^auth\.test\.ts/).getAttribute('aria-expanded'), 'true')
    assert.equal(row(container, /^db\.test\.ts/).getAttribute('aria-expanded'), 'false')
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
