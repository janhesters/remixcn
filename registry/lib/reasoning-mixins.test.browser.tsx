import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { collapsible, onCollapsibleChange } from '../ui/collapsible.tsx'
import { trace } from '../ui/trace.tsx'
import { reasoning, reasoningStatusWords } from './reasoning-mixins.ts'

// Browser tests run without theme.css, so the element sets the tokens the
// tests measure. Without --duration-normal, the panels move in 0s.
const tokens = '--spacing: 4px; --muted-foreground: rgb(100, 100, 100)'

type Act = (fn: () => unknown) => Promise<void>

async function settle(act: Act) {
  for (let i = 0; i < 3; i++) await act(() => new Promise((resolve) => requestAnimationFrame(resolve)))
}

/** Waits for the live region, whose announcer writes in a task. */
async function spoken(act: Act) {
  for (let i = 0; i < 2; i++) await act(() => new Promise((resolve) => setTimeout(resolve)))
}

function find<Node extends HTMLElement = HTMLElement>(root: ParentNode, selector: string) {
  let found = root.querySelector<Node>(selector)
  if (!found) throw new Error(`No ${selector}`)
  return found
}

const context = (defaultOpen: boolean) => (element: RemixNode) => (
  <collapsible.Context id="thinking" defaultOpen={defaultOpen}>
    {element}
  </collapsible.Context>
)

function row({ streaming, announce }: { streaming?: boolean; announce?: boolean } = {}) {
  return (
    <div style={tokens} mix={reasoning({ streaming, announce })}>
      <button mix={[reasoning.trigger(), collapsible.trigger()]}>
        <span mix={trace.line()}>
          <span mix={trace.title()}>{streaming ? 'Thinking' : 'Thought'}</span>
          <span mix={trace.status()}>{reasoningStatusWords(streaming)}</span>
        </span>
      </button>
      <div mix={[reasoning.content(), collapsible.panel()]}>{'Install takes 38s.\n\nCompile takes 52s.'}</div>
    </div>
  )
}

const trigger = '[data-slot="reasoning-trigger"]'
const content = '[data-slot="reasoning-content"]'

describe('reasoning on plain elements', () => {
  it("hydrates the server's row in place, then closes and opens it, keeping its text in the document", async (t) => {
    let mount = await mountMixins(t, row(), { within: context(true), server: true })
    let button = find<HTMLButtonElement>(mount.element, trigger)
    let text = find(mount.element, content)

    assert.equal(button.getAttribute('aria-expanded'), 'true')
    await mount.act(() => button.click())
    await settle(mount.act)
    assert.equal(button.getAttribute('aria-expanded'), 'false')
    assert.ok(text.hidden)
    assert.ok(text.isConnected, 'the text stays in the document')

    await mount.act(() => button.click())
    await settle(mount.act)
    assert.ok(!text.hidden)
  })

  it('announces each change with an event that bubbles, and keeps the state a listener cancels', async (t) => {
    let cancel = true
    let changes: boolean[] = []
    let mount = await mountMixins(t, row(), {
      within: (element) => (
        <div
          mix={onCollapsibleChange((event) => {
            changes.push(event.open)
            if (cancel) event.preventDefault()
          })}
        >
          {context(true)(element)}
        </div>
      ),
    })
    let button = find<HTMLButtonElement>(mount.element, trigger)

    await mount.act(() => button.click())
    await settle(mount.act)
    assert.equal(button.getAttribute('aria-expanded'), 'true')

    cancel = false
    await mount.act(() => button.click())
    await settle(mount.act)
    assert.equal(button.getAttribute('aria-expanded'), 'false')
    assert.deepEqual(changes, [false, false])
  })

  it("marks the row while it streams, keeps the text's line breaks, and clears the marks once it's done", async (t) => {
    let mount = await mountMixins(t, row({ streaming: true }), { within: context(true) })
    let text = find(mount.element, content)

    assert.equal(mount.element.dataset.status, 'running')
    assert.ok(mount.element.hasAttribute('data-streaming'))
    let style = getComputedStyle(text)
    assert.equal(style.whiteSpace, 'pre-wrap')
    // Two paragraphs and the blank line between them.
    assert.ok(text.getBoundingClientRect().height >= 3 * Number.parseFloat(style.lineHeight) - 1)

    await mount.update({ element: row() })
    assert.ok(!mount.element.hasAttribute('data-status'))
    assert.ok(!mount.element.hasAttribute('data-streaming'))
  })

  it('reads the change from thinking to done through one polite region with announce, and removes it with the row', async (t) => {
    let mount = await mountMixins(t, row({ streaming: true, announce: true }), { within: context(true) })
    let region = find(mount.element, '[role="status"]')
    await spoken(mount.act)
    assert.equal(region.getAttribute('aria-live'), 'polite')
    assert.equal(region.textContent, '', 'nothing is read on the first render')

    await mount.update({ element: row({ announce: true }) })
    await spoken(mount.act)
    assert.match(region.textContent ?? '', /Thought/)
    assert.equal(mount.element.querySelectorAll('[role="status"]').length, 1)

    await mount.unmount()
    assert.ok(!region.isConnected)
  })
})
