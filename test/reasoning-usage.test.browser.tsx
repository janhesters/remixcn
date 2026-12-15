import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'

import { Thinking } from './fixtures/thinking/usage.tsx'

type Props = { text: string; streaming: boolean; seconds?: number }

// Without theme.css the panels move in 0s, as with reduced motion.
function mount(t: TestContext, props: Props, around: (node: RemixNode) => RemixNode = (node) => node) {
  let container = document.createElement('div')
  document.body.append(container)
  let result = render(around(<Thinking {...props} />), { container })
  t.after(result.cleanup)
  return {
    ...result,
    rerender: (next: Props) => result.act(() => result.root.render(around(<Thinking {...next} />))),
    expanded: () => container.querySelector('[data-slot="reasoning-trigger"]')?.getAttribute('aria-expanded'),
    click: () =>
      result.act(() => container.querySelector<HTMLButtonElement>('[data-slot="reasoning-trigger"]')!.click()),
  }
}

async function settle(act: (fn: () => unknown) => Promise<void>) {
  for (let i = 0; i < 3; i++) await act(() => new Promise((resolve) => requestAnimationFrame(resolve)))
}

describe("Reasoning's published usage in the browser", () => {
  it('stays open when a listener around it cancels the close, and closes once nothing cancels it', async (t) => {
    let cancel = true
    let thinking = mount(t, { text: 'Install takes 38s.', streaming: true }, (node) => (
      <div
        mix={onCollapsibleChange((event) => {
          if (cancel) event.preventDefault()
        })}
      >
        {node}
      </div>
    ))

    await thinking.click()
    await settle(thinking.act)
    assert.equal(thinking.expanded(), 'true')

    cancel = false
    await thinking.click()
    await settle(thinking.act)
    assert.equal(thinking.expanded(), 'false')
  })

  it("follows a new stream again after the reader closed the last one, and keeps the reader's choice within a stream", async (t) => {
    let thinking = mount(t, { text: 'Install', streaming: true })

    await thinking.click()
    await settle(thinking.act)
    await thinking.rerender({ text: 'Install takes 38s.', streaming: true })
    assert.equal(thinking.expanded(), 'false', 'closed by the reader, it stays closed as text arrives')

    await thinking.rerender({ text: 'Install takes 38s.', streaming: false, seconds: 5 })
    await thinking.rerender({ text: 'Compile', streaming: true })
    assert.equal(thinking.expanded(), 'true', 'a new stream opens it again')

    await thinking.rerender({ text: 'Compile takes 52s.', streaming: false, seconds: 6 })
    await settle(thinking.act)
    assert.equal(thinking.expanded(), 'false', 'and closes it as it ends')
  })
})
