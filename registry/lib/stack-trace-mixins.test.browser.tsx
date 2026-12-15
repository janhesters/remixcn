import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { collapsible, onCollapsibleChange } from '../ui/collapsible.tsx'
import { stackTrace } from './stack-trace-mixins.ts'

// Browser tests run without theme.css, so the element sets the tokens the
// tests measure. Without --duration-normal, the panels move in 0s.
const tokens = '--spacing: 4px; --muted-foreground: rgb(100, 100, 100); --destructive: rgb(200, 0, 0)'

const within = (element: RemixNode) => <collapsible.Context>{element}</collapsible.Context>

const row = (
  <div style={tokens}>
    <button mix={[stackTrace.trigger(), collapsible.trigger()]}>TypeError</button>
    <ol mix={collapsible.panel()}>
      <li>formatInvoice in app/lib/billing.ts:42</li>
    </ol>
  </div>
)

describe('stackTrace mixins in the browser', () => {
  it("open and close the brief's own list of frames from a native button in the destructive color", async (t) => {
    let { element, $, act } = await mountMixins(t, row, { within, server: true })
    let trigger = $('button') as HTMLButtonElement
    let frames = $('ol') as HTMLElement

    assert.equal(getComputedStyle(trigger).color, 'rgb(200, 0, 0)')
    assert.equal(frames.hidden, true)
    await act(() => trigger.click())
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
    assert.equal(trigger.getAttribute('aria-controls'), frames.id)
    assert.equal(frames.hidden, false)
    assert.equal(element.querySelector('ol'), frames)
    await act(() => trigger.click())
    assert.equal(trigger.getAttribute('aria-expanded'), 'false')
  })

  it('stay closed when a listener cancels the change', async (t) => {
    let { $, act } = await mountMixins(
      t,
      <div mix={onCollapsibleChange((event) => event.preventDefault())}>{row}</div>,
      { within },
    )

    await act(() => ($('button') as HTMLButtonElement).click())
    assert.equal($('button')?.getAttribute('aria-expanded'), 'false')
  })

  it('stack a detail, keep the line breaks of its error, and scroll its framework frames past 16rem', async (t) => {
    let { $ } = await mountMixins(
      t,
      <div style={tokens} mix={stackTrace.content()}>
        <p mix={stackTrace.error()}>{'Error: Seed failed\n2 fixtures'}</p>
        <pre mix={stackTrace.frames()}>at load</pre>
      </div>,
    )

    let content = getComputedStyle($('div') as HTMLElement)
    assert.deepEqual([content.flexDirection, content.rowGap], ['column', '8px'])
    assert.equal(getComputedStyle($('p') as HTMLElement).whiteSpace, 'pre-wrap')
    assert.equal(getComputedStyle($('p') as HTMLElement).color, 'rgb(200, 0, 0)')
    assert.equal(getComputedStyle($('pre') as HTMLElement).maxHeight, '256px')
  })
})
