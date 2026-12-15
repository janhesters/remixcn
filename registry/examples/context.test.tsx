import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import { ContextExample, ContextLimits } from './context.tsx'

function withoutScripts(html: string) {
  return html.replaceAll(/<script[^>]*>[\s\S]*?<\/script>/g, '')
}

/** The text of each description list row, as "name value". */
function rows(html: string) {
  return text(html.replaceAll(/<div[^>]*data-slot="context-usage-row"[^>]*>/g, '\u0001').replaceAll('</dd>', '\u0002'))
    .split('\u0001')
    .slice(1)
    .map((row) => row.split('\u0002')[0].replace(/(\D)(\d)/, '$1 $2'))
}

describe('Context examples on the server', () => {
  it('render the button with the share used and the closed card with the tokens, the bar and each row', async () => {
    let html = withoutScripts(await renderToString(<ContextExample />))

    let button = tags(html, 'button')
    assert.equal(button.length, 1)
    assert.equal(button[0].attributes.get('type'), 'button')
    assert.equal(button[0].attributes.get('data-variant'), 'outline')
    assert.ok(text(html).trim().startsWith('8% context'))
    let card = attributes(html, 'slot:context-content')
    assert.equal(card.get('popover'), 'manual')
    assert.ok(card.has('data-closed'))
    assert.ok(text(html).includes('Context10.7k / 128k'))
    let bar = attributes(html, 'slot:progress')
    assert.equal(bar.get('role'), 'progressbar')
    assert.equal(bar.get('aria-label'), 'Context used')
    assert.equal(bar.get('aria-valuenow'), '8')
    assert.deepEqual(rows(html), ['Input 8.4k', 'Output 1.3k', 'Reasoning 980'])
  })

  it('leave out the rows of kinds the usage leaves out, and keep the order of the kinds', async () => {
    let html = await renderToString(<ContextExample usage={{ cachedInput: 2000, input: 3000, limit: 10_000 }} />)

    assert.deepEqual(rows(html), ['Input 3k', 'Cached input 2k'])
  })

  it('fill the bar at most, and mark the button, once the conversation passes its limit', async () => {
    let html = withoutScripts(await renderToString(<ContextExample usage={{ input: 212_000, limit: 200_000 }} />))

    assert.ok(text(html).trim().startsWith('106% context'))
    assert.equal(attributes(html, 'button').get('data-over-limit'), '')
    assert.equal(attributes(html, 'slot:progress').get('aria-valuenow'), '100')
    assert.ok(text(html).includes('212k / 200k'))
  })

  it('show no share and no bar without a known limit', async () => {
    let html = withoutScripts(await renderToString(<ContextExample usage={{ input: 5400, limit: 0 }} />))

    assert.ok(text(html).trim().startsWith('Context'))
    assert.ok(!text(html).includes('%'))
    assert.ok(text(html).includes('5.4k / ?'))
    assert.equal(tags(html).filter((tag) => tag.attributes.get('role') === 'progressbar').length, 0)
    assert.equal(attributes(html, 'button').get('data-over-limit'), undefined)
  })

  it('render every limit with the model and the cost, so each button reads before any script runs', async () => {
    let html = withoutScripts(await renderToString(<ContextLimits />))

    assert.deepEqual(
      tags(html, 'button').map((button) => button.attributes.has('data-over-limit')),
      [false, false, true, false],
    )
    let plain = text(html)
    for (let label of ['2% context', '91% context', '106% context', 'Context · claude-sonnet-4-5', 'Cost so far']) {
      assert.ok(plain.includes(label), label)
    }
  })
})
