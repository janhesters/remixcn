import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { collapsible } from '../ui/collapsible.tsx'
import { trace, traceStatusWords } from '../ui/trace.tsx'
import { onScrollFollowChange } from './scroll-follow.ts'
import { summarizeTerminal, terminal } from './terminal-mixins.tsx'
import type { TerminalRun } from './terminal-mixins.tsx'

// Browser tests run without theme.css, so the container sets the tokens the
// tests measure.
const tokens = {
  '--muted-foreground': 'rgb(100, 100, 100)',
  '--foreground': 'rgb(0, 0, 0)',
  '--destructive': 'rgb(200, 0, 0)',
  '--spacing': '0.25rem',
  fontSize: '12px',
  lineHeight: '16px',
  width: '24rem',
}

function lines(count: number, from = 1) {
  return Array.from({ length: count }, (_, index) => `line ${from + index}`).join('\n')
}

function distanceFromEnd(node: HTMLElement) {
  return node.scrollHeight - node.clientHeight - node.scrollTop
}

/** Scrolls as the reader would, and waits for the scroll event when the position moves. */
async function scrollTo(node: HTMLElement, top: number) {
  let from = node.scrollTop
  let scrolled = new Promise((resolve) => node.addEventListener('scroll', resolve, { once: true }))
  node.scrollTop = top
  if (node.scrollTop !== from) await scrolled
}

/** Waits for the observers that follow new content, which report after the next frame. */
function frames(count = 2) {
  return new Promise<void>((resolve) => {
    let step = (left: number) => (left === 0 ? resolve() : requestAnimationFrame(() => step(left - 1)))
    step(count)
  })
}

/** Waits for the list's live region: the changes of a render gather in a microtask, then the announcer writes in a task. */
async function spoken(act: (fn: () => unknown) => Promise<void>) {
  for (let i = 0; i < 2; i++) {
    await act(() => new Promise((resolve) => setTimeout(resolve)))
  }
}

/** The output as a caller writes it: a plain pre with the mixin, whose text the test changes. */
function output(text: string, running = true) {
  return (
    <pre mix={terminal.output({ running })} style={{ margin: 0, whiteSpace: 'pre' }}>
      {text}
    </pre>
  )
}

const panel = (element: RemixNode) => <div style={tokens}>{element}</div>

describe('terminal.trigger() on a plain button', () => {
  function trigger(run: TerminalRun) {
    let { status, title } = summarizeTerminal(run)
    return (
      <button mix={[terminal.trigger(run), collapsible.trigger()]}>
        <span mix={trace.icon()}>
          <svg />
        </span>
        <span mix={trace.title()}>{title}</span>
        {run.error === undefined ? <span mix={trace.status()}>{traceStatusWords(status)}</span> : null}
      </button>
    )
  }

  it("hydrates the server's button and reads each change of the command's state through an announcing list", async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(t, trigger({ command: 'pnpm build', running: true }), {
      within: (element) => (
        <div style={tokens}>
          <div mix={trace({ announce: true })}>
            <collapsible.Context>{element}</collapsible.Context>
          </div>
        </div>
      ),
      server: true,
    })
    let region = mount.container.querySelector('[data-slot="trace-announcer"]')!
    assert.equal(mount.container.querySelectorAll('button').length, 1, 'one button after hydration')
    assert.equal(mount.element.dataset.terminal, 'running')
    await spoken(mount.act)
    assert.equal(region.textContent, '')

    await mount.update({ element: trigger({ command: 'pnpm build', exitCode: 0 }) })
    await spoken(mount.act)
    assert.equal(mount.element.dataset.terminal, 'succeeded')
    assert.equal(region.textContent, 'Ran pnpm build')
    assert.equal(getComputedStyle(mount.element).color, 'rgb(100, 100, 100)')

    await mount.update({ element: trigger({ command: 'pnpm build', exitCode: 1 }) })
    await spoken(mount.act)
    assert.equal(region.textContent, 'pnpm build exited with code 1 (failed)')
    assert.equal(getComputedStyle(mount.element).color, 'rgb(200, 0, 0)')

    await mount.update({ element: trigger({ command: 'pnpm build', error: 'command not found: pnpm' }) })
    assert.equal(mount.element.dataset.terminal, 'failed')
    assert.equal(mount.element.dataset.status, 'error')
  })

  it('opens and closes its collapsible.Context, and a cancelled change keeps it as it is', async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(t, trigger({ command: 'ls', exitCode: 0 }), {
      within: (element) => <collapsible.Context>{element}</collapsible.Context>,
    })
    await mount.act(() => mount.element.click())
    assert.equal(mount.element.getAttribute('aria-expanded'), 'true')

    let cancel = (event: Event) => event.preventDefault()
    document.addEventListener('remixcn:collapsible-change', cancel)
    t.after(() => document.removeEventListener('remixcn:collapsible-change', cancel))
    await mount.act(() => mount.element.click())
    assert.equal(mount.element.getAttribute('aria-expanded'), 'true')
  })
})

describe('terminal.output() on a plain pre', () => {
  it('starts at the newest line and follows each new one', async (t) => {
    let mount = await mountMixins(t, output(lines(40)), { within: panel })
    let pre = mount.element
    pre.style.maxHeight = '10rem'
    await frames()
    assert.ok(pre.scrollHeight > pre.clientHeight, 'the output scrolls')
    assert.ok(distanceFromEnd(pre) <= 1, `starts ${distanceFromEnd(pre)}px from the end`)

    await mount.update({ element: output(`${lines(40)}\n${lines(20, 41)}`) })
    await frames()
    assert.ok(distanceFromEnd(pre) <= 1, `follows to ${distanceFromEnd(pre)}px from the end`)
  })

  it('scrolls past 16rem and says it is busy only while the command runs', async (t) => {
    let mount = await mountMixins(t, output(lines(60)), { within: panel })
    assert.equal(getComputedStyle(mount.element).maxHeight, '256px')
    assert.equal(getComputedStyle(mount.element).overflowY, 'auto')
    assert.equal(mount.element.getAttribute('aria-busy'), 'true')

    await mount.update({ element: output(lines(60), false) })
    assert.equal(mount.element.hasAttribute('aria-busy'), false)
  })

  it('stays where the reader scrolled back to while output arrives, and follows again from the end', async (t) => {
    let text = lines(60)
    let mount = await mountMixins(t, output(text), { within: panel })
    let pre = mount.element
    let changes: boolean[] = []
    pre.addEventListener('remixcn:scroll-follow-change', (event) =>
      changes.push((event as Event & { following: boolean }).following),
    )
    await frames()

    pre.dispatchEvent(new WheelEvent('wheel', { deltaY: -40 }))
    await scrollTo(pre, 100)
    for (let more = 1; more <= 3; more++) {
      text += `\nmore ${more}`
      await mount.update({ element: output(text) })
      await frames()
      assert.equal(pre.scrollTop, 100)
    }

    await scrollTo(pre, pre.scrollHeight)
    text += `\n${lines(10, 100)}`
    await mount.update({ element: output(text) })
    await frames()
    assert.ok(distanceFromEnd(pre) <= 1, `follows to ${distanceFromEnd(pre)}px from the end`)
    assert.deepEqual(changes, [false, true])
  })

  // WebKit scrolls by itself for a dispatched wheel that has a delta, so this one has none and scrollTo() moves instead.
  for (let [input, aimAtEnd] of [
    ['wheel', () => new WheelEvent('wheel')],
    ['End key', () => new KeyboardEvent('keydown', { key: 'End' })],
  ] as const) {
    it(`follows again when the ${input} scrolls to where the end was, after the next line arrived`, async (t) => {
      let text = lines(60)
      let mount = await mountMixins(t, output(text), { within: panel })
      let pre = mount.element
      await frames()
      pre.dispatchEvent(new WheelEvent('wheel', { deltaY: -40 }))
      await scrollTo(pre, 0)

      // The input aims at the end the output has now, and a smooth scroll lands there after another line arrived.
      let end = pre.scrollHeight - pre.clientHeight
      pre.dispatchEvent(aimAtEnd())
      text += '\nmore 1\nmore 2\nmore 3'
      await mount.update({ element: output(text) })
      await frames()
      assert.equal(pre.scrollTop, 0)
      await scrollTo(pre, end)
      await frames()
      assert.ok(distanceFromEnd(pre) <= 1, `lands ${distanceFromEnd(pre)}px from the end`)

      text += '\nmore 4'
      await mount.update({ element: output(text) })
      await frames()
      assert.ok(distanceFromEnd(pre) <= 1, `follows to ${distanceFromEnd(pre)}px from the end`)
    })
  }

  it('stays put when a line arrives after a wheel or key toward older lines but before it scrolls', async (t) => {
    let text = lines(60)
    let mount = await mountMixins(t, output(text), { within: panel })
    let pre = mount.element
    await frames()
    let end = pre.scrollTop

    pre.dispatchEvent(new WheelEvent('wheel', { deltaY: -40 }))
    text += '\nmore 1'
    await mount.update({ element: output(text) })
    await frames()
    // WebKit also scrolls for a dispatched wheel, so the output may have moved toward older lines, never to the new one.
    assert.ok(pre.scrollTop <= end, `moved ${pre.scrollTop - end}px toward the new line`)

    await scrollTo(pre, pre.scrollHeight)
    await frames()
    end = pre.scrollTop
    pre.dispatchEvent(new KeyboardEvent('keydown', { key: 'PageUp' }))
    text += '\nmore 2'
    await mount.update({ element: output(text) })
    await frames()
    assert.equal(pre.scrollTop, end)
  })

  it('stays back when the reader scrolls up from the end, also while lines arrive', async (t) => {
    let text = lines(60)
    let mount = await mountMixins(t, output(text), { within: panel })
    let pre = mount.element
    await frames()

    pre.dispatchEvent(new WheelEvent('wheel', { deltaY: -40 }))
    let top = pre.scrollTop - 40
    await scrollTo(pre, top)
    text += '\nmore 1'
    await mount.update({ element: output(text) })
    await frames()
    assert.equal(pre.scrollTop, top)
  })

  it('stays back when a line arrives after the reader dragged the scrollbar but before the scroll event', async (t) => {
    let text = lines(60)
    let mount = await mountMixins(t, output(text), { within: panel })
    let pre = mount.element
    await frames()

    // The browser fires scroll at its next frame, so a timer can render the next line first.
    let top = pre.scrollTop - 40
    pre.scrollTop = top
    text += '\nmore 1'
    await mount.update({ element: output(text) })
    assert.equal(pre.scrollTop, top)

    await frames()
    text += '\nmore 2'
    await mount.update({ element: output(text) })
    await frames()
    assert.equal(pre.scrollTop, top)
  })

  it('stays back when a touch that started at the end swipes toward older lines after more arrived', async (t) => {
    let text = lines(60)
    let mount = await mountMixins(t, output(text), { within: panel })
    let pre = mount.element
    await frames()

    pre.dispatchEvent(new PointerEvent('pointerdown'))
    text += `\n${lines(10, 100)}`
    await mount.update({ element: output(text) })
    await frames()
    assert.ok(distanceFromEnd(pre) <= 1, `follows to ${distanceFromEnd(pre)}px from the end`)

    pre.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch' }))
    let top = pre.scrollTop - 40
    await scrollTo(pre, top)
    await scrollTo(pre, top + 5)
    text += '\nmore 1'
    await mount.update({ element: output(text) })
    await frames()
    assert.equal(pre.scrollTop, top + 5)
  })

  it('keeps following when a wheel toward older lines finds nothing older to show', async (t) => {
    let text = lines(2)
    let mount = await mountMixins(t, output(text), { within: panel })
    let pre = mount.element

    pre.dispatchEvent(new WheelEvent('wheel', { deltaY: -40 }))
    text += `\n${lines(60, 100)}`
    await mount.update({ element: output(text) })
    await frames()
    assert.ok(distanceFromEnd(pre) <= 1, `follows to ${distanceFromEnd(pre)}px from the end`)
  })

  it('starts a new run at its end, even when the reader had scrolled back', async (t) => {
    let mount = await mountMixins(t, output(lines(60)), { within: panel })
    let pre = mount.element
    await frames()
    pre.dispatchEvent(new WheelEvent('wheel', { deltaY: -40 }))
    await scrollTo(pre, 0)

    await mount.update({ element: output(lines(60), false) })
    await mount.update({ element: output(lines(60, 200)) })
    await frames()
    assert.ok(distanceFromEnd(pre) <= 1, `starts the new run ${distanceFromEnd(pre)}px from the end`)
  })

  it('lets a listener keep the output where it is by cancelling the change, and stops watching once removed', async (t) => {
    let text = lines(60)
    let keep = onScrollFollowChange((event) => event.preventDefault())
    let mount = await mountMixins(t, output(text), { within: (element) => panel(<div mix={keep}>{element}</div>) })
    let pre = mount.element
    await frames()

    pre.dispatchEvent(new WheelEvent('wheel', { deltaY: -40 }))
    await scrollTo(pre, 0)
    text += '\nmore 1'
    await mount.update({ element: output(text) })
    await frames()
    assert.ok(distanceFromEnd(pre) <= 1, 'a cancelled stop keeps following')

    let removed = pre
    await mount.update({ element: <pre>{text}</pre> })
    removed.scrollTop = 0
    await mount.update({ element: <pre>{`${text}\nmore 2`}</pre> })
    await frames()
    assert.equal(mount.element.scrollTop, 0, 'without the mixin, nothing follows')
  })
})
