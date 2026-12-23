import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { presetIconDrawing } from '../../packages/cli/src/preset-icons.ts'
import type { PresetIconNode } from '../../packages/cli/src/preset-icons.ts'
import { attributes, tags } from '../../test/html.ts'
import { Spinner } from './spinner.tsx'

describe('Spinner', () => {
  it('renders a status named Loading, as shadcn does', async () => {
    let svg = attributes(await renderToString(<Spinner />), 'svg')

    assert.equal(svg.get('role'), 'status')
    assert.equal(svg.get('aria-label'), 'Loading')
    assert.equal(svg.get('data-slot'), 'spinner')
    assert.equal(svg.has('aria-hidden'), false)
  })

  it('names what is pending with label', async () => {
    let svg = attributes(await renderToString(<Spinner label="Loading invoices" />), 'svg')

    assert.equal(svg.get('aria-label'), 'Loading invoices')
  })

  it('hides a decorative spinner next to text that already says what is pending', async () => {
    let svg = attributes(await renderToString(<Spinner decorative data-icon="inline-start" />), 'svg')

    assert.equal(svg.get('aria-hidden'), 'true')
    assert.equal(svg.has('role'), false)
    assert.equal(svg.has('aria-label'), false)
    assert.equal(svg.get('data-icon'), 'inline-start')
  })

  it("draws the pinned Lucide loader-circle in the text color, as shadcn's default style does", async () => {
    let html = await renderToString(<Spinner />)
    let svg = attributes(html, 'svg')
    let [[, ring]] = presetIconDrawing('loader', 'lucide').nodes as [PresetIconNode]

    assert.equal(svg.get('viewBox'), '0 0 24 24')
    assert.equal(svg.get('stroke'), 'currentColor')
    assert.equal(svg.get('fill'), 'none')
    assert.equal(svg.get('stroke-width'), '2')
    assert.deepEqual(
      tags(html, 'path').map((path) => path.attributes.get('d')),
      [ring.d],
    )
  })
})
