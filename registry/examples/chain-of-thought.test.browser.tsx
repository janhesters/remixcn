import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'

import { ChainOfThoughtPreview } from './chain-of-thought.tsx'
import type { ChainOfThoughtPreviewProps } from './chain-of-thought.tsx'

function mount(t: TestContext, props: ChainOfThoughtPreviewProps) {
  let container = document.createElement('div')
  document.body.append(container)
  let result = render(<ChainOfThoughtPreview {...props} />, { container })
  t.after(result.cleanup)
  return {
    ...result,
    show: (next: ChainOfThoughtPreviewProps) =>
      result.act(() => result.root.render(<ChainOfThoughtPreview {...next} />)),
    button: () => container.querySelector<HTMLButtonElement>('[data-slot="chain-of-thought-header"]'),
  }
}

const read = { id: 'log', label: 'Read the build log' }
const running = { title: 'Researching', status: 'running' as const }
const done = { title: 'Researched in 1 step', steps: [read] }

describe('Chain of Thought from data', () => {
  it('is a plain line until the first step arrives, then opens while it runs and closes when it ends', async (t) => {
    let { container, button, show } = mount(t, { ...running, steps: [] })
    assert.equal(button(), null)
    assert.match(container.textContent ?? '', /Researching \(in progress\)/)

    await show({ ...running, steps: [read] })
    assert.equal(button()?.getAttribute('aria-expanded'), 'true')
    await show(done)
    assert.equal(button()?.getAttribute('aria-expanded'), 'false')
  })

  it("keeps the reader's choice through new steps and the run's end, until the next run starts", async (t) => {
    let { act, button, show } = mount(t, { ...running, steps: [read] })
    await act(() => button()?.click())
    assert.equal(button()?.getAttribute('aria-expanded'), 'false')

    await show({ ...running, steps: [read, { id: 'web', label: 'Search the web', status: 'pending' }] })
    assert.equal(button()?.getAttribute('aria-expanded'), 'false')
    await show(done)
    await act(() => button()?.click())
    assert.equal(button()?.getAttribute('aria-expanded'), 'true')

    await show({ ...running, steps: [read] })
    await show(done)
    assert.equal(button()?.getAttribute('aria-expanded'), 'false')
  })

  // Regression: a listener around the summary canceled its close, and it closed anyway; https://github.com/janhesters/remixcn/pull/1350#pullrequestreview-6345891879
  it('stays open with its steps shown when a listener around it cancels the close, and closes once nothing does', async (t) => {
    let cancel = true
    let container = document.createElement('div')
    document.body.append(container)
    let { act, cleanup } = render(
      <div
        mix={onCollapsibleChange((event) => {
          if (cancel) event.preventDefault()
        })}
      >
        <ChainOfThoughtPreview {...done} defaultOpen />
      </div>,
      { container },
    )
    t.after(cleanup)
    let button = container.querySelector<HTMLButtonElement>('[data-slot="chain-of-thought-header"]')!
    let steps = container.querySelector<HTMLElement>('ol')!
    let settle = () => act(() => new Promise((resolve) => setTimeout(resolve, 50)))

    await act(() => button.click())
    await settle()
    assert.equal(button.getAttribute('aria-expanded'), 'true')
    assert.ok(steps.checkVisibility(), 'the steps stay visible')

    cancel = false
    await act(() => button.click())
    await settle()
    assert.equal(button.getAttribute('aria-expanded'), 'false')
    assert.ok(!steps.checkVisibility())
  })
})
