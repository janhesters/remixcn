import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { item } from '#remixcn/ui/item.tsx'
import { SpinnerDemo, SpinnerRtl } from './spinner-example.tsx'

// Browser tests run without theme.css, so the container sets the radius tokens as theme.css declares them.
const tokens = {
  '--spacing': '4px',
  '--radius': '10px',
  '--radius-md': 'calc(var(--radius) * 0.8)',
  '--radius-lg': 'var(--radius)',
  '--theme-radius-md': 'calc(var(--radius) * 0.8)',
}

describe("The payment row of Spinner's demos", () => {
  it("rounds more than a plain item, and follows an app's radius tokens", (t) => {
    let { container, cleanup } = render(
      <div style={tokens}>
        <SpinnerDemo />
        <SpinnerRtl />
        <div mix={item({ variant: 'muted' })}>A plain item</div>
      </div>,
    )
    t.after(cleanup)
    let root = container.firstElementChild as HTMLElement
    let corners = (overrides: Record<string, string> = {}) => {
      for (let [token, value] of Object.entries(overrides)) root.style.setProperty(token, value)
      let read = [...root.querySelectorAll('[data-slot="item"]')].map((row) => getComputedStyle(row).borderRadius)
      for (let token of Object.keys(overrides)) root.style.setProperty(token, tokens[token as keyof typeof tokens])
      return read
    }

    assert.deepEqual(corners(), ['16px', '16px', '10px'])
    assert.deepEqual(corners({ '--radius': '5px' }), ['8px', '8px', '5px'])
    assert.deepEqual(corners({ '--radius': '0px' }), ['0px', '0px', '0px'])
    assert.deepEqual(corners({ '--radius-lg': '20px' }), ['32px', '32px', '20px'])
    assert.deepEqual(corners({ '--radius-md': '3px' }), ['3px', '3px', '3px'])
  })
})
