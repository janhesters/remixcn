import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

import { Terminal, TerminalDemo, TerminalOutput } from './terminal.tsx'
import type { TerminalProps } from './terminal.tsx'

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

function trigger(root: ParentNode) {
  return root.querySelector('[data-slot="trace-trigger"]') as HTMLButtonElement
}

function output(root: ParentNode) {
  return root.querySelector('[data-slot="code-block-content"]') as HTMLPreElement | null
}

function lines(count: number, from = 1) {
  return Array.from({ length: count }, (_, index) => `line ${from + index}`).join('\n')
}

function distanceFromEnd(node: HTMLElement) {
  return node.scrollHeight - node.clientHeight - node.scrollTop
}

/** Scrolls as the reader would, and waits for the scroll event. */
async function scrollTo(node: HTMLElement, top: number) {
  let scrolled = new Promise((resolve) => node.addEventListener('scroll', resolve, { once: true }))
  node.scrollTop = top
  await scrolled
}

describe('Terminal', () => {
  it('opens once a running command prints, stays open after it ends, and starts again closed', async (t) => {
    let run = controlled<TerminalProps>({ command: 'pnpm build', running: true }, (props) => (
      <div mix={trace()}>
        <Terminal {...props} />
      </div>
    ))
    let { container, act } = mount(t, run.node)
    assert.equal(trigger(container).getAttribute('aria-expanded'), 'false')

    await act(() => run.set({ output: '> build' }))
    assert.equal(trigger(container).getAttribute('aria-expanded'), 'true')
    assert.equal(output(container)?.getAttribute('aria-busy'), 'true')

    await act(() => run.set({ running: false, exitCode: 0, output: '> build\ndone' }))
    assert.equal(trigger(container).getAttribute('aria-expanded'), 'true')
    assert.equal(output(container)?.hasAttribute('aria-busy'), false)
    assert.equal(trigger(container).textContent, 'Ran pnpm build')

    await act(() => run.set({ running: true, exitCode: undefined, output: '' }))
    assert.equal(trigger(container).getAttribute('aria-expanded'), 'false')
  })

  it("keeps the reader's choice while the command runs, and calls back with it", async (t) => {
    let changes: boolean[] = []
    let run = controlled<TerminalProps>(
      { command: 'pnpm dev', running: true, output: '> dev', onOpenChange: (open) => changes.push(open) },
      (props) => <Terminal {...props} />,
    )
    let { container, act } = mount(t, run.node)
    assert.equal(trigger(container).getAttribute('aria-expanded'), 'true')

    await act(() => trigger(container).click())
    for (let i = 0; i < 3; i++) await act(() => nextFrame())
    await act(() => run.set({ output: '> dev\nlistening' }))
    assert.equal(trigger(container).getAttribute('aria-expanded'), 'false')
    assert.deepEqual(changes, [false])

    await act(() => trigger(container).click())
    assert.equal(trigger(container).getAttribute('aria-expanded'), 'true')
    assert.deepEqual(changes, [false, true])
  })

  it('stays open or closed when a listener on it or further up cancels the change, and calls back with nothing', async (t) => {
    let changes: string[] = []
    let cancel = onCollapsibleChange((event) => event.preventDefault())
    let record = (command: string) => (open: boolean) => changes.push(`${command} ${open}`)
    let { container, act } = mount(
      t,
      <div>
        <div mix={trace()}>
          <Terminal command="ls" exitCode={0} output="a" onOpenChange={record('ls')} mix={cancel} />
          <Terminal command="pwd" exitCode={0} output="/app" defaultOpen onOpenChange={record('pwd')} mix={cancel} />
        </div>
        <div mix={[trace(), cancel]}>
          <Terminal command="whoami" exitCode={0} output="ada" onOpenChange={record('whoami')} />
          <Terminal command="date" exitCode={0} output="Tue" defaultOpen onOpenChange={record('date')} />
        </div>
      </div>,
    )
    let triggers = [...container.querySelectorAll<HTMLButtonElement>('[data-slot="trace-trigger"]')]

    for (let trigger of triggers) await act(() => trigger.click())
    for (let i = 0; i < 3; i++) await act(() => nextFrame())
    assert.deepEqual(
      triggers.map((trigger) => trigger.getAttribute('aria-expanded')),
      ['false', 'true', 'false', 'true'],
    )
    assert.deepEqual(
      [...container.querySelectorAll('[data-slot="code-block-content"]')]
        .filter((node) => !node.closest('[hidden]'))
        .map((node) => node.textContent),
      ['/app', 'Tue'],
    )
    assert.deepEqual(changes, [])
  })

  it('follows a controlled open prop over its own state', async (t) => {
    let run = controlled<TerminalProps>({ command: 'ls', exitCode: 0, output: 'a', open: true }, (props) => (
      <Terminal {...props} />
    ))
    let { container, act } = mount(t, run.node)

    await act(() => trigger(container).click())
    assert.equal(trigger(container).getAttribute('aria-expanded'), 'true')
    await act(() => run.set({ open: false }))
    assert.equal(trigger(container).getAttribute('aria-expanded'), 'false')
  })
})

describe('TerminalOutput', () => {
  it('starts at the newest line and follows each new one', async (t) => {
    let run = controlled({ output: lines(40), running: true }, (props) => <TerminalOutput {...props} />)
    let { container, act } = mount(t, run.node)
    let pre = output(container)!
    assert.ok(pre.scrollHeight > pre.clientHeight, 'the output scrolls')
    assert.ok(distanceFromEnd(pre) <= 1, `starts ${distanceFromEnd(pre)}px from the end`)

    await act(() => run.set({ output: `${lines(40)}\n${lines(20, 41)}` }))
    assert.ok(distanceFromEnd(pre) <= 1, `follows to ${distanceFromEnd(pre)}px from the end`)
  })

  it('stays where the reader scrolled back to while output arrives, and follows again from the end', async (t) => {
    let text = lines(60)
    let run = controlled({ output: text, running: true }, (props) => <TerminalOutput {...props} />)
    let { container, act } = mount(t, run.node)
    let pre = output(container)!

    await scrollTo(pre, 100)
    for (let more = 1; more <= 3; more++) {
      text += `\nmore ${more}`
      await act(() => run.set({ output: text }))
      assert.equal(pre.scrollTop, 100)
    }

    await scrollTo(pre, pre.scrollHeight)
    text += `\n${lines(10, 100)}`
    await act(() => run.set({ output: text }))
    assert.ok(distanceFromEnd(pre) <= 1, `follows to ${distanceFromEnd(pre)}px from the end`)
  })

  it('follows again when a scroll toward the end lands after the next line arrived', async (t) => {
    let text = lines(60)
    let run = controlled({ output: text, running: true }, (props) => <TerminalOutput {...props} />)
    let { container, act } = mount(t, run.node)
    let pre = output(container)!
    await scrollTo(pre, 0)

    // The wheel aims at the end the output has now, and a smooth scroll lands there after another line arrived.
    let end = pre.scrollHeight - pre.clientHeight
    pre.dispatchEvent(new WheelEvent('wheel', { deltaY: 2000, bubbles: true }))
    text += '\nmore 1'
    await act(() => run.set({ output: text }))
    await scrollTo(pre, end)
    assert.ok(distanceFromEnd(pre) <= 1, `lands ${distanceFromEnd(pre)}px from the end`)

    text += '\nmore 2'
    await act(() => run.set({ output: text }))
    assert.ok(distanceFromEnd(pre) <= 1, `follows to ${distanceFromEnd(pre)}px from the end`)
  })

  it('stays back when the reader scrolls up from the end, also while lines arrive', async (t) => {
    let text = lines(60)
    let run = controlled({ output: text, running: true }, (props) => <TerminalOutput {...props} />)
    let { container, act } = mount(t, run.node)
    let pre = output(container)!

    pre.dispatchEvent(new WheelEvent('wheel', { deltaY: -40, bubbles: true }))
    let top = pre.scrollTop - 40
    await scrollTo(pre, top)
    text += '\nmore 1'
    await act(() => run.set({ output: text }))
    assert.equal(pre.scrollTop, top)
  })

  it('stays put when a line arrives after a wheel or key toward older lines but before it scrolls', async (t) => {
    let text = lines(60)
    let run = controlled({ output: text, running: true }, (props) => <TerminalOutput {...props} />)
    let { container, act } = mount(t, run.node)
    let pre = output(container)!
    let end = pre.scrollTop

    pre.dispatchEvent(new WheelEvent('wheel', { deltaY: -40, bubbles: true }))
    text += '\nmore 1'
    await act(() => run.set({ output: text }))
    assert.equal(pre.scrollTop, end)

    await scrollTo(pre, pre.scrollHeight)
    end = pre.scrollTop
    pre.dispatchEvent(new KeyboardEvent('keydown', { key: 'PageUp', bubbles: true }))
    text += '\nmore 2'
    await act(() => run.set({ output: text }))
    assert.equal(pre.scrollTop, end)
  })

  it('keeps following when a wheel toward older lines finds nothing older to show', async (t) => {
    let text = lines(2)
    let run = controlled({ output: text, running: true }, (props) => <TerminalOutput {...props} />)
    let { container, act } = mount(t, run.node)
    let pre = output(container)!

    pre.dispatchEvent(new WheelEvent('wheel', { deltaY: -40, bubbles: true }))
    text += `\n${lines(60, 100)}`
    await act(() => run.set({ output: text }))
    assert.ok(distanceFromEnd(pre) <= 1, `follows to ${distanceFromEnd(pre)}px from the end`)
  })

  it('stays back when a touch that started at the end swipes toward older lines after more arrived', async (t) => {
    let text = lines(60)
    let run = controlled({ output: text, running: true }, (props) => <TerminalOutput {...props} />)
    let { container, act } = mount(t, run.node)
    let pre = output(container)!

    pre.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))
    text += `\n${lines(10, 100)}`
    await act(() => run.set({ output: text }))
    assert.ok(distanceFromEnd(pre) <= 1, `follows to ${distanceFromEnd(pre)}px from the end`)

    let top = pre.scrollTop - 10
    await scrollTo(pre, top)
    assert.equal(pre.scrollTop, top)
    await scrollTo(pre, top + 5)
    assert.equal(pre.scrollTop, top + 5)
    text += '\nmore 1'
    await act(() => run.set({ output: text }))
    assert.equal(pre.scrollTop, top + 5)
  })

  it('stays back when a line arrives after the reader scrolled back from the end but before the scroll event', async (t) => {
    let text = lines(60)
    let run = controlled({ output: text, running: true }, (props) => <TerminalOutput {...props} />)
    let { container, act } = mount(t, run.node)
    let pre = output(container)!
    assert.ok(distanceFromEnd(pre) <= 1, `starts ${distanceFromEnd(pre)}px from the end`)

    // The browser fires scroll at its next frame, so a timer can render the next line first.
    let top = pre.scrollTop - 40
    pre.scrollTop = top
    text += '\nmore 1'
    await act(() => run.set({ output: text }))
    assert.equal(pre.scrollTop, top)

    await new Promise((resolve) => pre.addEventListener('scroll', resolve, { once: true }))
    text += '\nmore 2'
    await act(() => run.set({ output: text }))
    assert.equal(pre.scrollTop, top)
  })

  it('starts a new run at its end, even when the reader had scrolled back', async (t) => {
    let run = controlled({ output: lines(60), running: true }, (props) => <TerminalOutput {...props} />)
    let { container, act } = mount(t, run.node)
    let pre = output(container)!

    await scrollTo(pre, 0)
    await act(() => run.set({ output: lines(30, 200) }))
    await act(() => run.set({ output: `${lines(30, 200)}\n${lines(30, 300)}` }))
    assert.ok(distanceFromEnd(pre) <= 1, `starts the new run ${distanceFromEnd(pre)}px from the end`)
  })

  it('shows plain text until output arrives', async (t) => {
    let run = controlled({ output: '', running: true }, (props) => <TerminalOutput {...props} />)
    let { container, act } = mount(t, run.node)
    assert.equal(container.textContent, 'Waiting for output')
    assert.equal(output(container), null)

    await act(() => run.set({ output: 'ready' }))
    assert.equal(output(container)?.textContent, 'ready')
    await act(() => run.set({ output: '', running: false }))
    assert.equal(container.textContent, 'No output')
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
