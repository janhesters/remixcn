import { on } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { Suggestion, Suggestions } from './suggestion.tsx'

function mount(t: TestContext, node: RemixNode) {
  let container = document.createElement('div')
  container.style.setProperty('--spacing', '0.25rem')
  document.body.append(container)

  let result = render(node, { container })
  t.after(result.cleanup)
  return result
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(resolve))
}

async function frames(count: number) {
  for (let index = 0; index < count; index++) await nextFrame()
}

const prompts = ['Add a dark mode toggle', 'Fix the failing build', 'Write tests for the form', 'Add a loading state']

describe('Suggestion in the browser', () => {
  it('sends the suggestion it was picked for, unless your own click handler cancels it', async (t) => {
    let picked: string[] = []
    let { container, act } = mount(
      t,
      <Suggestions aria-label="Suggestions">
        <Suggestion suggestion="Fix the failing build" onSelect={(value) => picked.push(value)} />
        <Suggestion
          suggestion="Add a loading state"
          onSelect={(value) => picked.push(value)}
          mix={on('click', (event) => event.preventDefault())}
        />
      </Suggestions>,
    )
    await act(() => nextFrame())

    let [first, second] = [...container.querySelectorAll('button')]
    assert.equal(first?.disabled, false)
    await act(() => {
      first?.click()
      second?.click()
    })

    assert.deepEqual(picked, ['Fix the failing build'])
  })

  it('fades the end with more to show as the row scrolls, in either text direction', async (t) => {
    for (let dir of ['ltr', 'rtl'] as const) {
      let { container, act } = mount(
        t,
        <div dir={dir} style={{ width: '12rem' }}>
          <Suggestions>
            {prompts.map((prompt) => (
              <Suggestion key={prompt} suggestion={prompt} />
            ))}
          </Suggestions>
        </div>,
      )
      await act(() => frames(2))
      let row = container.querySelector('[data-slot="suggestions"]') as HTMLElement

      assert.ok(row.scrollWidth > row.clientWidth, `${dir}: the row overflows`)
      assert.equal(row.getAttribute('data-scrollable'), 'end', dir)
      row.scrollLeft = (dir === 'rtl' ? -1 : 1) * 40
      await act(() => frames(2))
      assert.equal(row.getAttribute('data-scrollable'), 'start end', dir)
      row.scrollLeft = (dir === 'rtl' ? -1 : 1) * row.scrollWidth
      await act(() => frames(2))
      assert.equal(row.getAttribute('data-scrollable'), 'start', dir)
      assert.notEqual(getComputedStyle(row).maskImage, 'none', dir)
    }
  })

  it('drops the fade once every suggestion fits', async (t) => {
    let { container, act } = mount(
      t,
      <div style={{ width: '60rem' }}>
        <Suggestions>
          <Suggestion suggestion="Fix the failing build" />
        </Suggestions>
      </div>,
    )
    await act(() => frames(2))
    let row = container.querySelector('[data-slot="suggestions"]') as HTMLElement

    assert.equal(row.hasAttribute('data-scrollable'), false)
    assert.equal(getComputedStyle(row).maskImage, 'none')
  })
})
