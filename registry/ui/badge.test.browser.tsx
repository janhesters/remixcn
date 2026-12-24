import { css } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import type { Within } from '../../test/mixin-mount.tsx'
import { badge } from './badge.tsx'

// The browser tests run without theme.css, so the container sets the tokens they measure.
const tokens = {
  '--primary': 'rgb(10, 10, 10)',
  '--primary-foreground': 'rgb(250, 250, 250)',
  '--secondary': 'rgb(240, 240, 240)',
  '--secondary-foreground': 'rgb(20, 20, 20)',
  '--muted': 'rgb(230, 230, 230)',
  '--foreground': 'rgb(10, 10, 10)',
  '--border': 'rgb(200, 200, 200)',
  '--ring': 'rgb(0, 0, 200)',
  '--spacing': '4px',
  '--duration-fast': '0s',
}

const themed: Within = (element) => <div style={tokens}>{element}</div>

function assertClose(actual: number, expected: number) {
  assert.ok(Math.abs(actual - expected) < 0.1, `${actual}px, not ${expected}px`)
}

describe('badge() in the browser', () => {
  it("hydrates the server's span in place and follows a new variant", async (t) => {
    let mounted = await mountMixins<HTMLSpanElement>(t, <span mix={badge({ variant: 'secondary' })}>Paid</span>, {
      within: themed,
      server: true,
    })

    assert.equal(mounted.container.querySelectorAll('span').length, 1, 'one span after hydration')
    assert.equal(mounted.element.getAttribute('data-slot'), 'badge')
    assert.equal(mounted.element.getAttribute('data-variant'), 'secondary')
    assert.equal(getComputedStyle(mounted.element).backgroundColor, 'rgb(240, 240, 240)')

    await mounted.update({ element: <span mix={badge()}>Paid</span> })

    assert.equal(mounted.element.getAttribute('data-variant'), 'default')
    assert.equal(getComputedStyle(mounted.element).backgroundColor, 'rgb(10, 10, 10)')
    assert.equal(getComputedStyle(mounted.element).color, 'rgb(250, 250, 250)')
  })

  it('keeps a native link a link with its href and tab stop, while a plain badge takes no focus', async (t) => {
    let link = await mountMixins<HTMLAnchorElement>(
      t,
      <a href="#invoices" mix={badge({ variant: 'outline' })}>
        3 overdue
      </a>,
      { within: themed },
    )
    let span = await mountMixins<HTMLSpanElement>(t, <span mix={badge({ variant: 'outline' })}>Draft</span>, {
      within: themed,
    })

    link.element.focus()
    assert.equal(document.activeElement, link.element)
    assert.equal(link.element.tabIndex, 0)
    assert.equal(span.element.tabIndex, -1)
    assert.equal(link.element.getAttribute('href'), '#invoices')
  })

  it('lets a css() mixed in after it change its look', async (t) => {
    let { element } = await mountMixins<HTMLSpanElement>(
      t,
      <span mix={[badge(), css({ backgroundColor: 'rgb(0, 128, 0)' })]}>Paid</span>,
      { within: themed },
    )

    assert.equal(getComputedStyle(element).backgroundColor, 'rgb(0, 128, 0)')
  })

  it("keeps an icon and one line of text where shadcn's 20px badge paints them, on either side of the text", async (t) => {
    let icon = (side: 'inline-start' | 'inline-end') => <svg data-icon={side} viewBox="0 0 24 24" />

    for (let dir of ['ltr', 'rtl'] as const) {
      for (let side of ['inline-start', 'inline-end'] as const) {
        let { element } = await mountMixins<HTMLSpanElement>(
          t,
          <span style={{ boxSizing: 'border-box' }} mix={badge()}>
            {side === 'inline-start' ? icon(side) : null}
            Paid
            {side === 'inline-end' ? icon(side) : null}
          </span>,
          {
            within: (node) => (
              <div dir={dir} style={{ ...tokens, '--text-xs': '12px', '--text-xs--line-height': '16px' }}>
                {node}
              </div>
            ),
          },
        )
        let box = element.getBoundingClientRect()
        let svg = element.querySelector('svg')!.getBoundingClientRect()
        let atLeft = (side === 'inline-start') === (dir === 'ltr')

        assert.equal(box.height, 20, 'as tall as a badge without an icon')
        assert.deepEqual([svg.width, svg.height, svg.top - box.top], [12, 12, 4], 'a 12px icon in the middle')
        // The 1px border and 6px of padding, where a badge's text alone gets 8px.
        assertClose(atLeft ? svg.left - box.left : box.right - svg.right, 7)
      }
    }
  })

  it('wraps long text inside a narrow container instead of clipping it', async (t) => {
    let { element } = await mountMixins<HTMLSpanElement>(
      t,
      <span mix={badge()}>Waiting for the customer to confirm the new billing address</span>,
      { within: (node) => <div style={{ ...tokens, width: '120px' }}>{node}</div> },
    )

    assert.ok(element.getBoundingClientRect().width <= 120, 'stays inside its container')
    assert.ok(element.getBoundingClientRect().height > 20, 'wraps onto more lines')
    assert.equal(element.scrollWidth <= element.clientWidth + 1, true, 'no text is clipped')
  })
})
