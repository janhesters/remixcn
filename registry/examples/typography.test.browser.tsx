import { css } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { typography } from './typography.tsx'

// Browser tests run without theme.css, so the container sets the tokens the styles read.
const tokens = {
  '--spacing': '4px',
  '--text-4xl': '36px',
  '--text-4xl--line-height': '40px',
  '--text-3xl': '30px',
  '--text-3xl--line-height': '36px',
  '--text-xl': '20px',
  '--text-xl--line-height': '28px',
  '--text-lg': '18px',
  '--text-lg--line-height': '28px',
  '--text-sm': '14px',
  '--text-sm--line-height': '20px',
  '--muted-foreground': 'rgb(1, 2, 3)',
  '--primary': 'rgb(4, 5, 6)',
  '--muted': 'rgb(7, 8, 9)',
  '--border': 'rgb(10, 20, 30)',
  '--font-mono': 'monospace',
  fontSize: '16px',
  color: 'rgb(200, 0, 0)',
}

const style = (container: HTMLElement, selector: string) => getComputedStyle(container.querySelector(selector)!)

describe('typography() on a plain article', () => {
  it("hydrates the server's article without changing it, and styles the native elements inside", async (t) => {
    let mounted = await mountMixins(
      t,
      <article style={tokens} mix={typography()}>
        <h1>Payment terms</h1>
        <p data-variant="lead">When invoices are due.</p>
        <h2>Due dates</h2>
        <p id="first">
          Invoices follow <code>INV-YYYY-0001</code>. <a href="#late">Late fees</a> apply.
        </p>
        <p id="second">
          <small>Small print</small>
        </p>
        <p id="muted" data-variant="muted">
          Muted
        </p>
        <div id="large" data-variant="large">
          Large
        </div>
        <ul>
          <li>Reminder</li>
        </ul>
        <ol>
          <li>Notice</li>
        </ol>
        <blockquote>Pay on time.</blockquote>
        <pre>
          <code>let total = 0</code>
        </pre>
      </article>,
      { server: true },
    )
    let { container, element } = mounted

    assert.equal(container.querySelectorAll('article').length, 1, 'one article after hydration')
    assert.equal(element.getAttribute('data-slot'), 'typography')

    let h1 = style(container, 'h1')
    assert.equal(h1.fontSize, '36px')
    assert.equal(h1.fontWeight, '800')
    assert.equal(h1.marginTop, '0px')

    let h2 = style(container, 'h2')
    assert.equal(h2.fontSize, '30px')
    assert.equal(h2.marginTop, '40px')
    assert.equal(h2.borderBottomColor, 'rgb(10, 20, 30)')

    let lead = style(container, '[data-variant="lead"]')
    assert.equal(lead.fontSize, '20px')
    assert.equal(lead.lineHeight, '28px')
    assert.equal(lead.color, 'rgb(1, 2, 3)')
    assert.equal(lead.marginTop, '24px', 'a lead is a paragraph, with its space above it')

    assert.equal(style(container, '#first').lineHeight, '28px')
    assert.equal(style(container, '#first').marginTop, '24px')
    assert.equal(style(container, '#muted').fontSize, '14px')
    assert.equal(style(container, '#muted').color, 'rgb(1, 2, 3)')
    assert.equal(style(container, '#large').fontSize, '18px')
    assert.equal(style(container, '#large').fontWeight, '600')
    assert.equal(style(container, 'small').fontSize, '14px')
    assert.equal(style(container, 'small').fontWeight, '500')

    let code = style(container, 'p code')
    assert.equal(code.backgroundColor, 'rgb(7, 8, 9)')
    assert.equal(code.fontWeight, '600')
    let block = style(container, 'pre code')
    assert.equal(block.backgroundColor, 'rgba(0, 0, 0, 0)', "a pre's code isn't inline code")
    assert.equal(block.fontWeight, '400')

    let link = style(container, 'a')
    assert.equal(link.color, 'rgb(4, 5, 6)')
    assert.equal(link.textDecorationLine, 'underline')

    assert.equal(style(container, 'ul').listStyleType, 'disc')
    assert.equal(style(container, 'ol').listStyleType, 'decimal')
    assert.equal(style(container, 'li').marginTop, '8px')
    assert.equal(style(container, 'blockquote').fontStyle, 'italic')
    assert.equal(style(container, 'blockquote').borderLeftWidth, '2px')
  })

  it("rounds inline code 4px at any --radius, and by an app's --radius-sm once it sets one", async (t) => {
    let { container, element } = await mountMixins(
      t,
      <article mix={typography()}>
        <p>
          Import <code>remix/component</code>.
        </p>
      </article>,
      {
        within: (article) => (
          <div
            style={{
              ...tokens,
              '--radius': '10px',
              '--radius-sm': 'calc(var(--radius) * 0.6)',
              '--theme-radius-sm': 'calc(var(--radius) * 0.6)',
            }}
          >
            {article}
          </div>
        ),
      },
    )
    let root = element.parentElement!

    assert.equal(style(container, 'code').borderTopLeftRadius, '4px')
    root.style.setProperty('--radius', '20px')
    assert.equal(style(container, 'code').borderTopLeftRadius, '4px')
    root.style.setProperty('--radius-sm', '2px')
    assert.equal(style(container, 'code').borderTopLeftRadius, '2px')
  })

  it('leaves the elements outside it and every part with data-slot, with what it holds, as they were', async (t) => {
    let { container } = await mountMixins(
      t,
      <article style={tokens} mix={typography()}>
        <p id="text">Text</p>
        <div data-slot="card">
          <h2>Card title</h2>
          <p id="in-card">
            Card text with <code>code</code> and <a href="#card">a link</a>
          </p>
        </div>
        <p id="part" data-slot="field-description">
          Part
        </p>
      </article>,
      {
        within: (article) => (
          <div style={tokens}>
            {article}
            <h2 id="outside">Outside</h2>
          </div>
        ),
      },
    )

    assert.equal(style(container, '#text').marginTop, '0px')
    assert.equal(style(container, '#text').lineHeight, '28px')
    for (let selector of ['#in-card', '#part']) {
      assert.equal(style(container, selector).lineHeight, 'normal', `${selector} keeps its own line height`)
      assert.equal(style(container, selector).marginTop, '16px', `${selector} keeps the browser's margin`)
    }
    assert.notEqual(style(container, '[data-slot="card"] h2').fontSize, '30px')
    assert.equal(style(container, '[data-slot="card"] code').fontWeight, '400')
    assert.notEqual(style(container, '[data-slot="card"] a').color, 'rgb(4, 5, 6)')
    assert.notEqual(style(container, '#outside').fontSize, '30px', 'a heading outside the scope keeps its own size')
  })

  it('styles a scope inside another scope once, from its own rule', async (t) => {
    let { container } = await mountMixins(
      t,
      <article style={tokens} mix={typography()}>
        <section mix={typography()}>
          <p>One</p>
          <p id="nested">Two</p>
        </section>
      </article>,
    )

    assert.equal(style(container, '#nested').marginTop, '24px')
    assert.equal(style(container, '#nested').lineHeight, '28px')
  })

  it('moves the quote border and the list indent to the right in right-to-left text', async (t) => {
    let { container } = await mountMixins(
      t,
      <article dir="rtl" lang="ar" style={tokens} mix={typography()}>
        <blockquote>اقتباس</blockquote>
        <ul>
          <li>بند</li>
        </ul>
      </article>,
    )

    assert.equal(style(container, 'blockquote').borderRightWidth, '2px')
    assert.equal(style(container, 'blockquote').borderLeftWidth, '0px')
    assert.equal(style(container, 'ul').marginRight, '24px')
    assert.equal(style(container, 'ul').marginLeft, '0px')
  })

  it('lets a wide table scroll inside its named region instead of widening the page', async (t) => {
    let { container } = await mountMixins(
      t,
      <article style={{ ...tokens, width: '200px' }} mix={typography()}>
        <div role="region" aria-label="Late fees" tabIndex={0}>
          <table>
            <tbody>
              <tr>
                <td style={{ minWidth: '400px' }}>Over 30 days</td>
                <td data-align="end">5%</td>
              </tr>
              <tr>
                <td>Over 60 days</td>
                <td data-align="end">10%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>,
    )
    let region = container.querySelector<HTMLElement>('[role="region"]')!

    assert.equal(getComputedStyle(region).overflowX, 'auto')
    assert.equal(region.clientWidth, 200)
    assert.ok(region.scrollWidth > 400, `the table scrolls inside the region, ${region.scrollWidth}px wide`)
    assert.equal(style(container, 'td[data-align="end"]').textAlign, 'end')
    assert.equal(style(container, 'tr:nth-child(even)').backgroundColor, 'rgb(7, 8, 9)')
  })

  it("lets a css() mixed into one element after it change that element's look", async (t) => {
    let { container } = await mountMixins(
      t,
      <article style={tokens} mix={typography()}>
        <h1 mix={css({ textAlign: 'center' })}>Centered</h1>
      </article>,
    )

    assert.equal(style(container, 'h1').textAlign, 'center')
    assert.equal(style(container, 'h1').fontSize, '36px')
  })

  it('drops its scope and styles when the element no longer takes it', async (t) => {
    let mounted = await mountMixins(
      t,
      <article style={tokens} mix={typography()}>
        <h1>Payment terms</h1>
      </article>,
    )

    await mounted.update({
      element: (
        <article style={tokens}>
          <h1>Payment terms</h1>
        </article>
      ),
    })
    assert.equal(mounted.element.hasAttribute('data-slot'), false)
    assert.notEqual(style(mounted.container, 'h1').fontSize, '36px')
  })
})
