import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import {
  Context,
  ContextContent,
  ContextContentFooter,
  ContextTrigger,
  formatTokens,
  getContextPercent,
} from './context.tsx'

/** The text of each description list row, as "name value". */
function rows(html: string) {
  return text(html.replaceAll('<div data-slot="context-usage-row"', '\u0001<div').replaceAll('</dd>', '\u0002'))
    .split('\u0001')
    .slice(1)
    .map((row) => row.split('\u0002')[0].replace(/(\D)(\d)/, '$1 $2'))
}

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

describe('Context on the server', () => {
  it('renders the button with the share used and the closed card with the tokens, the bar and each row', async () => {
    let html = await renderToString(
      <Context usedTokens={10_660} maxTokens={128_000} usage={{ input: 8420, output: 1260, reasoning: 980 }} />,
    )

    let button = tags(html, 'button')
    assert.equal(button.length, 1)
    assert.equal(button[0].attributes.get('type'), 'button')
    assert.equal(button[0].attributes.get('data-variant'), 'outline')
    assert.ok(text(html).startsWith('8% context'))
    let card = attributes(html, 'slot:context-content')
    assert.equal(card.get('popover'), 'manual')
    assert.ok(card.has('data-closed'))
    assert.ok(text(html).includes('Context10.7k / 128k'))
    let bar = attributes(html, 'slot:progress')
    assert.equal(bar.get('role'), 'progressbar')
    assert.equal(bar.get('aria-label'), 'Context used')
    assert.equal(bar.get('aria-valuenow'), '8')
    assert.deepEqual(rows(html), ['Input 8.4k', 'Output 1.3k', 'Reasoning 980'])
    assert.equal(tags(html, 'dt').length, 3)
  })

  it('leaves out the rows of kinds the usage leaves out, and keeps the order of the kinds', async () => {
    let html = await renderToString(
      <Context usedTokens={5000} maxTokens={10_000} usage={{ cachedInput: 2000, input: 3000 }} />,
    )

    assert.deepEqual(rows(html), ['Input 3k', 'Cached input 2k'])
  })

  it('fills the bar at most, and marks the button, once the conversation passes its limit', async () => {
    let html = await renderToString(<Context usedTokens={212_000} maxTokens={200_000} />)

    assert.ok(text(html).startsWith('106% context'))
    assert.equal(attributes(html, 'button').get('data-over-limit'), '')
    assert.equal(attributes(html, 'slot:progress').get('aria-valuenow'), '100')
    assert.ok(text(html).includes('212k / 200k'))
  })

  it('marks the button from the token counts, also when the share still rounds to 100', async () => {
    let over = await renderToString(<Context usedTokens={200_400} maxTokens={200_000} />)
    let full = await renderToString(<Context usedTokens={200_000} maxTokens={200_000} />)

    assert.ok(text(over).startsWith('100% context'))
    assert.equal(attributes(over, 'button').get('data-over-limit'), '')
    assert.ok(text(full).startsWith('100% context'))
    assert.equal(attributes(full, 'button').get('data-over-limit'), undefined)
  })

  it('shows no share and no bar without a known limit', async () => {
    let html = await renderToString(<Context usedTokens={5400} maxTokens={0} usage={{ input: 5000 }} />)

    assert.ok(text(html).startsWith('Context'))
    assert.ok(!text(html).includes('%'))
    assert.ok(text(html).includes('5.4k / ?'))
    assert.equal(tags(html).filter((tag) => tag.attributes.get('role') === 'progressbar').length, 0)
    assert.equal(attributes(html, 'button').get('data-over-limit'), undefined)
  })

  it('takes your words, your format, the model, and parts written out', async () => {
    let html = await renderToString(
      <Context
        usedTokens={1500}
        maxTokens={3000}
        usage={{ input: 1000, output: 500 }}
        modelId="gpt-5"
        format={(tokens) => `${tokens} tokens`}
        labels={{
          title: 'Kontext',
          trigger: (percent) => `Kontext ${percent} %`,
          progress: 'Kontext belegt',
          usage: { input: 'Eingabe' },
        }}
      >
        <ContextTrigger delay={0} />
        <ContextContent side="top">
          <ContextContentFooter>Kosten: 0,01 $</ContextContentFooter>
        </ContextContent>
      </Context>,
    )

    assert.ok(text(html).startsWith('Kontext 50 %'))
    assert.ok(text(html).includes('Kosten: 0,01 $'))
    assert.ok(!text(html).includes('Eingabe'), 'the written-out card has only the footer')

    let full = await renderToString(
      <Context
        usedTokens={1500}
        maxTokens={3000}
        usage={{ input: 1000, output: 500 }}
        modelId="gpt-5"
        format={(tokens) => `${tokens} tokens`}
        labels={{ title: 'Kontext', progress: 'Kontext belegt', usage: { input: 'Eingabe' } }}
      />,
    )
    assert.ok(text(full).includes('Kontext · gpt-5'))
    assert.ok(text(full).includes('1500 tokens / 3000 tokens'))
    assert.equal(attributes(full, 'slot:progress').get('aria-label'), 'Kontext belegt')
    assert.deepEqual(rows(full), ['Eingabe 1000 tokens', 'Output 500 tokens'])
  })

  it('throws a clear error for a part outside a Context', async () => {
    await assert.rejects(() => renderToString(<ContextTrigger />), /ContextTrigger must be inside a Context/)
  })
})
