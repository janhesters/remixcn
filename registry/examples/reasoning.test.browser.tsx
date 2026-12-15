import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'

import { ReasoningPreview } from './reasoning.tsx'
import type { ReasoningPreviewProps } from './reasoning.tsx'

// Without theme.css the panels move in 0s, as with reduced motion.
function mount(t: TestContext, props: ReasoningPreviewProps, around: (node: RemixNode) => RemixNode = (node) => node) {
  let container = document.createElement('div')
  document.body.append(container)
  let result = render(around(<ReasoningPreview {...props} />), { container })
  t.after(result.cleanup)
  return {
    ...result,
    rerender: (next: ReasoningPreviewProps) =>
      result.act(() => result.root.render(around(<ReasoningPreview {...next} />))),
  }
}

async function settle(act: (fn: () => unknown) => Promise<void>) {
  for (let i = 0; i < 3; i++) await act(() => new Promise((resolve) => requestAnimationFrame(resolve)))
}

function trigger(container: HTMLElement) {
  let button = container.querySelector<HTMLButtonElement>('[data-slot="reasoning-trigger"]')
  if (!button) throw new Error('No reasoning trigger')
  return button
}

/** The line's parts' text, one space apart. */
const said = (container: HTMLElement) =>
  [...(container.querySelector('[data-slot="trace-line"]')?.children ?? [])]
    .map((part) => part.textContent?.trim())
    .filter(Boolean)
    .join(' ')

describe('Reasoning in the browser', () => {
  it('is a line with nothing to open until text arrives, then opens while it streams and closes when it ends', async (t) => {
    let { container, act, rerender } = mount(t, { text: '', streaming: true })
    assert.equal(container.querySelector('button'), null)
    assert.equal(said(container), 'Thinking (in progress)')

    await rerender({ text: 'Install takes', streaming: true })
    assert.equal(trigger(container).getAttribute('aria-expanded'), 'true')

    await rerender({ text: 'Install takes 38s.', seconds: 5 })
    await settle(act)
    assert.equal(trigger(container).getAttribute('aria-expanded'), 'false')
    assert.equal(said(container), 'Thought 5s')
  })

  it("keeps the reader's choice while text arrives and when it ends, and follows the next stream again", async (t) => {
    let { container, act, rerender } = mount(t, { text: 'Install', streaming: true })

    await act(() => trigger(container).click())
    await settle(act)
    await rerender({ text: 'Install takes 38s.', streaming: true })
    assert.equal(trigger(container).getAttribute('aria-expanded'), 'false')

    await rerender({ text: 'Install takes 38s.', seconds: 5 })
    await act(() => trigger(container).click())
    await settle(act)
    await rerender({ text: 'Install takes 38s.', seconds: 5 })
    assert.equal(trigger(container).getAttribute('aria-expanded'), 'true', 'opened once done, it stays open')

    await rerender({ text: 'Compile', streaming: true })
    assert.equal(trigger(container).getAttribute('aria-expanded'), 'true', 'a new stream opens it again')
    await rerender({ text: 'Compile takes 52s.', seconds: 6 })
    await settle(act)
    assert.equal(trigger(container).getAttribute('aria-expanded'), 'false', 'the new stream closed it as it ended')
  })

  it('stays open when a surrounding listener cancels closing, and closes once nothing cancels it', async (t) => {
    let cancel = true
    let { container, act } = mount(
      t,
      { text: 'The cache key includes the commit hash.', seconds: 4, defaultOpen: true },
      (node) => (
        <div
          mix={onCollapsibleChange((event) => {
            if (cancel) event.preventDefault()
          })}
        >
          {node}
        </div>
      ),
    )

    await act(() => trigger(container).click())
    await settle(act)
    assert.equal(trigger(container).getAttribute('aria-expanded'), 'true')

    cancel = false
    await act(() => trigger(container).click())
    await settle(act)
    assert.equal(trigger(container).getAttribute('aria-expanded'), 'false')
  })
})
