import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { TerminalDemo, TerminalStates } from './terminal.tsx'

// Browser tests run without theme.css, so the container sets the tokens the
// parts measure. Without --duration-normal, panels move in 0s, as with
// reduced motion.
function mount(t: TestContext, node: RemixNode) {
  let container = document.createElement('div')
  container.style.setProperty('--spacing', '0.25rem')
  container.style.setProperty('--text-xs', '0.75rem')
  container.style.setProperty('--text-xs--line-height', '1rem')
  container.style.width = '24rem'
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

function triggers(root: ParentNode) {
  return [...root.querySelectorAll<HTMLButtonElement>('[data-slot="trace-trigger"]')]
}

function expanded(root: ParentNode) {
  return triggers(root).map((trigger) => trigger.getAttribute('aria-expanded'))
}

/** Waits in the test, not the page, until the condition holds or the deadline passes. */
async function until(act: (fn: () => unknown) => Promise<void>, condition: () => boolean, ms = 5000) {
  let deadline = Date.now() + ms
  while (!condition() && Date.now() < deadline) {
    await act(() => new Promise((resolve) => setTimeout(resolve, 5)))
  }
  assert.ok(condition(), 'the condition held before the deadline')
}

/** Cancels every collapsible change on the page, as a listener further up would. */
function cancelChanges(t: TestContext) {
  let cancel = (event: Event) => event.preventDefault()
  document.addEventListener('remixcn:collapsible-change', cancel)
  t.after(() => document.removeEventListener('remixcn:collapsible-change', cancel))
}

describe('the Terminal examples with a reader', () => {
  it("keep a row open or closed when a listener around them cancels the reader's change", async (t) => {
    let { container, act } = mount(
      t,
      <div>
        <TerminalDemo />
        <TerminalStates />
      </div>,
    )
    await settle(act)
    let before = expanded(container)
    assert.deepEqual(before, ['false', 'false', 'true', 'true', 'true', 'true', 'false'])

    cancelChanges(t)
    for (let trigger of triggers(container)) await act(() => trigger.click())
    await settle(act)
    assert.deepEqual(expanded(container), before)
  })

  it("keep the reader's choice while a replayed command prints, and follow the output again on the next replay", async (t) => {
    let { container, act } = mount(t, <TerminalDemo delay={40} />)
    await settle(act)
    let replay = [...container.querySelectorAll('button')].find((button) => button.textContent === 'Replay')!

    await act(() => replay.click())
    await until(act, () => triggers(container)[0]?.getAttribute('aria-expanded') === 'true')
    await act(() => triggers(container)[0]!.click())
    await settle(act)
    assert.equal(triggers(container)[0]!.getAttribute('aria-expanded'), 'false')

    await until(act, () => replay.getAttribute('aria-disabled') !== 'true', 10_000)
    assert.deepEqual(expanded(container), ['false', 'true', 'true'])

    await act(() => replay.click())
    await until(act, () => triggers(container)[0]?.getAttribute('aria-expanded') === 'true')
  })
})

describe('TerminalDemo', () => {
  it('replays its commands line by line, announces each change, and ends where it started', async (t) => {
    let { container, act } = mount(t, <TerminalDemo delay={5} />)
    let replay = [...container.querySelectorAll('button')].find((button) => button.textContent === 'Replay')!
    let announced: string[] = []
    let observer = new MutationObserver((records) => {
      for (let record of records) {
        let target = record.target instanceof Element ? record.target : record.target.parentElement
        let region = target?.closest('[data-slot="trace-announcer"]')
        if (region?.textContent) announced.push(region.textContent)
      }
    })
    observer.observe(container, { childList: true, characterData: true, subtree: true })
    t.after(() => observer.disconnect())

    for (let i = 0; i < 3; i++) await act(() => nextFrame())
    await act(() => replay.click())
    assert.equal(container.querySelectorAll('[data-terminal]').length, 0)
    assert.equal(replay.getAttribute('aria-disabled'), 'true')

    let deadline = Date.now() + 5000
    while (replay.getAttribute('aria-disabled') === 'true' && Date.now() < deadline) {
      await act(() => new Promise((resolve) => setTimeout(resolve, 20)))
    }
    // The last line's change batches in a microtask, and the region writes it in a task of its own.
    await act(() => new Promise((resolve) => setTimeout(() => setTimeout(resolve))))

    let titles = [...container.querySelectorAll('[data-slot="trace-title"]')].map((title) => title.textContent)
    assert.deepEqual(titles, ['Ran pnpm lint', 'Ran pnpm test', 'Ran pnpm build'])
    assert.ok(container.textContent?.includes('Lint and tests pass'))
    assert.deepEqual(announced, ['Ran pnpm lint', 'Ran pnpm test', 'Ran pnpm build'])
  })

  it('clears every replay timer once it leaves the page', async (t) => {
    let { container, act, cleanup } = mount(t, <TerminalDemo delay={20} />)
    for (let i = 0; i < 3; i++) await act(() => nextFrame())
    let replay = [...container.querySelectorAll('button')].find((button) => button.textContent === 'Replay')!

    let { setTimeout: originalSet, clearTimeout: originalClear } = window
    let scheduled: number[] = []
    let delays = new Map<number, unknown>()
    let cleared = new Set<number>()
    window.setTimeout = ((...args: Parameters<typeof setTimeout>) => {
      let id = originalSet(...args)
      scheduled.push(id)
      delays.set(id, args[1])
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
    // The replay's own timers wait at least one delay. Remix's scheduler may add one of 0ms.
    let replayTimers = scheduled.filter((id) => Number(delays.get(id)) > 0)
    assert.ok(replayTimers.length > 10, `schedules the replay: ${replayTimers.length} timers`)

    cleanup()
    assert.deepEqual(
      replayTimers.filter((id) => !cleared.has(id)),
      [],
    )
  })
})
