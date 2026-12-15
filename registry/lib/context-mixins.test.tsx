import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slots, tags, text } from '../../test/html.ts'
import { hoverCard } from '../ui/hover-card.tsx'
import { contextMeter, formatTokens, getContextPercent, isContextOverLimit } from './context-mixins.ts'

describe('formatTokens', () => {
  it('shows counts briefly, as the shadcn example does', () => {
    assert.deepEqual([0, 980, 999, 1000, 8420, 10_660, 128_000, 999_949, 999_950, 1_250_000, -1260].map(formatTokens), [
      '0',
      '980',
      '999',
      '1k',
      '8.4k',
      '10.7k',
      '128k',
      '999.9k',
      '1M',
      '1.3M',
      '-1.3k',
    ])
  })

  it('shows 0 for a count that is not a number', () => {
    assert.equal(formatTokens(Number.NaN), '0')
    assert.equal(formatTokens(Number.POSITIVE_INFINITY), '0')
  })
})

describe('getContextPercent', () => {
  it('rounds the share of the limit, and passes 100 past the limit', () => {
    assert.equal(getContextPercent(10_660, 128_000), 8)
    assert.equal(getContextPercent(182_400, 200_000), 91)
    assert.equal(getContextPercent(212_000, 200_000), 106)
    assert.equal(getContextPercent(0, 200_000), 0)
  })

  it('counts negative or missing use as none, and has no share without a positive limit', () => {
    assert.equal(getContextPercent(-50, 1000), 0)
    assert.equal(getContextPercent(Number.NaN, 1000), 0)
    assert.equal(getContextPercent(500, 0), null)
    assert.equal(getContextPercent(500, -1), null)
    assert.equal(getContextPercent(500, Number.NaN), null)
  })
})

describe('isContextOverLimit', () => {
  it('reads the counts, also when the share still rounds to 100', () => {
    assert.equal(isContextOverLimit(200_400, 200_000), true)
    assert.equal(isContextOverLimit(200_000, 200_000), false)
    assert.equal(isContextOverLimit(212_000, 200_000), true)
  })

  it('is never over a limit it does not know', () => {
    assert.equal(isContextOverLimit(5400, 0), false)
    assert.equal(isContextOverLimit(Number.NaN, 1000), false)
  })
})

describe('contextMeter on the server', () => {
  it("renders the caller's button with its text and the outline look, and the card closed and hidden", async () => {
    let html = await renderToString(
      <hoverCard.Context>
        <button mix={contextMeter.trigger()}>8% context</button>
        <div mix={contextMeter.content()}>
          <div mix={contextMeter.header()}>
            <span mix={contextMeter.title()}>
              Context<span mix={contextMeter.model()}> · gpt-5</span>
            </span>
            <span mix={contextMeter.used()}>10.7k / 128k</span>
          </div>
          <dl mix={contextMeter.body()}>
            <div mix={contextMeter.row()}>
              <dt>Input</dt>
              <dd>8.4k</dd>
            </div>
          </dl>
          <div mix={contextMeter.footer()}>Cost so far</div>
        </div>
      </hoverCard.Context>,
    )

    let button = attributes(html, 'button')
    assert.equal(button.get('data-slot'), 'context-trigger')
    assert.equal(button.get('type'), 'button')
    assert.equal(button.get('data-variant'), 'outline')
    assert.equal(button.get('data-size'), 'sm')
    assert.equal(button.get('data-over-limit'), undefined)
    assert.ok(text(html).startsWith('8% context'))

    let card = attributes(html, 'slot:context-content')
    assert.equal(card.get('popover'), 'manual')
    assert.ok(card.has('data-closed'))
    for (let slot of [
      'context-content-header',
      'context-title',
      'context-model',
      'context-used',
      'context-content-body',
      'context-usage-row',
      'context-content-footer',
    ]) {
      assert.equal(slots(html, slot).length, 1, slot)
    }
    assert.equal(tags(html, 'dt').length, 1)
  })

  it('marks a conversation past its limit, and keeps the attributes the caller writes', async () => {
    let html = await renderToString(
      <hoverCard.Context>
        <button type="submit" data-slot="usage" mix={contextMeter.trigger({ overLimit: true })}>
          106% context
        </button>
        <div mix={contextMeter.content()} />
      </hoverCard.Context>,
    )

    let button = attributes(html, 'button')
    assert.equal(button.get('data-over-limit'), '')
    assert.equal(button.get('type'), 'submit')
    assert.equal(button.get('data-slot'), 'usage')
  })

  it('refuses a trigger outside a hoverCard.Context', async () => {
    let errors = await reported(() => renderToString(<button mix={contextMeter.trigger()}>Context</button>))
    assert.match(errors, /hoverCard\.trigger\(\) must be inside a hoverCard\.Context/)
  })
})

// The server renders the element without a mixin that throws, and reports the error.
async function reported(render: () => Promise<string>) {
  let original = console.error
  let errors: string[] = []
  console.error = (error: unknown) => errors.push(String(error))
  try {
    await render()
  } finally {
    console.error = original
  }
  return errors.join('\n')
}
