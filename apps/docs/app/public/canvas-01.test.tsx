import * as assert from 'remix/assert'
import { renderToStream } from 'remix/component/server'
import { describe, it } from 'remix/test'

import { styleOptions } from '../../../../packages/cli/src/preset.ts'
import { blockToday } from '../blocks.ts'
import { createCanvases, createItems } from '../create.tsx'
import { tags } from '../../../../test/html.ts'
import { barRadius, roundsBars } from './canvas-01-kit.tsx'
import { pricesOf, selectAllState, shadePreset } from './canvas-01-home.tsx'
import { canvasColumns, canvasName, DefaultCanvas } from './canvas-01.tsx'

async function render(node: JSX.Element) {
  let stream = renderToStream(node, {
    resolveClientEntry: (entryId, component) => ({
      href: `/assets/${entryId.split('#')[0]!.split('/').at(-1)}`,
      exportName: entryId.split('#')[1] || component.name,
    }),
  })
  return new Response(stream).text()
}

const cardNames = canvasColumns.flatMap((column) =>
  column.flatMap((slot) => (typeof slot === 'string' ? [slot] : slot.flatMap((nested) => [...nested]))),
)

describe('Canvas 01', () => {
  it('lists the 33 cards of upstream preview-02, each once', () => {
    assert.equal(cardNames.length, 33)
    assert.equal(new Set(cardNames).size, 33)
  })

  it('renders every card in its column, in upstream order', async () => {
    let html = await render(<DefaultCanvas today={blockToday} />)
    let rendered = tags(html)
      .map((tag) => tag.attributes.get('data-canvas-card'))
      .filter((name) => name !== undefined)
    assert.deepEqual(rendered, cardNames)
    let columns = tags(html).filter((tag) => tag.attributes.has('data-canvas-column'))
    assert.equal(columns.length, 6)
  })

  it('renders no form, and only placeholder links', async () => {
    let html = await render(<DefaultCanvas today={blockToday} />)
    assert.equal(tags(html, 'form').length, 0)
    let links = tags(html, 'a').map((tag) => tag.attributes.get('href'))
    assert.ok(links.length > 0)
    assert.deepEqual([...new Set(links)], ['#'])
  })

  it('is the editor item right after the style sample, with its own preview page', async () => {
    let items = createItems(await createCanvases())
    assert.equal(items[1]?.name, canvasName)
    assert.equal(items[1]?.group, 'Canvases')
    assert.match(items[1]!.preview, /\/create\/preview\/preview-02\/$/)
  })
})

describe('bar corners', () => {
  it('stay square under Lyra and Sera and round at the top under the other styles', () => {
    let square = styleOptions.filter((option) => !roundsBars(option.value)).map((option) => option.value)
    assert.deepEqual(square, ['lyra', 'sera'])
    assert.equal(barRadius('lyra', 4), 0)
    assert.deepEqual(barRadius('nova', 4), [4, 4, 0, 0])
  })
})

describe('shadePreset', () => {
  it('reads a position as open, half or closed', () => {
    assert.deepEqual([0, 10, 11, 50, 89, 90, 100].map(shadePreset), [
      'open',
      'open',
      'half',
      'half',
      'half',
      'closed',
      'closed',
    ])
  })
})

describe('selectAllState', () => {
  it('is all, some or none of the boxes', () => {
    let ids = ['transactions', 'security', 'goals', 'market']
    assert.equal(selectAllState(Object.fromEntries(ids.map((id) => [id, true]))), 'all')
    assert.equal(selectAllState({ transactions: true }), 'some')
    assert.equal(selectAllState({}), 'none')
  })
})

describe('pricesOf', () => {
  it('gives each ticker six months and falls back to the shared sample', () => {
    assert.equal(pricesOf('NWX').length, 6)
    assert.deepEqual(pricesOf('unknown'), pricesOf('another'))
  })
})
