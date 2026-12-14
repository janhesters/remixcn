import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes } from '../../test/html.ts'
import { progress } from './progress.tsx'
import type { ProgressOptions } from './progress.tsx'

async function bar(options: ProgressOptions, props: Record<string, unknown> = {}) {
  let html = await renderToString(
    <div aria-label="Upload" {...props} mix={progress(options)}>
      <div mix={progress.indicator()} />
    </div>,
  )
  return { root: attributes(html, 'slot:progress'), indicator: attributes(html, 'slot:progress-indicator') }
}

describe('progress()', () => {
  it('renders a progress bar with its range, value, text alternative and share on the element the caller renders', async () => {
    let { root, indicator } = await bar({ value: 56 })

    assert.equal(root.get('role'), 'progressbar')
    assert.equal(root.get('aria-label'), 'Upload')
    assert.equal(root.get('aria-valuemin'), '0')
    assert.equal(root.get('aria-valuemax'), '100')
    assert.equal(root.get('aria-valuenow'), '56')
    assert.equal(root.get('aria-valuetext'), '56%')
    assert.equal(root.has('data-progressing'), true)
    assert.equal(root.get('style'), '--progress-value: 56%;')
    assert.equal(indicator.has('style'), false)
  })

  it('starts empty at the minimum and completes at the maximum', async () => {
    let empty = await bar({ value: 0 })
    let full = await bar({ value: 100 })

    assert.equal(empty.root.get('aria-valuenow'), '0')
    assert.equal(empty.root.has('data-progressing'), true)
    assert.equal(empty.root.get('style'), '--progress-value: 0%;')
    assert.equal(full.root.get('aria-valuenow'), '100')
    assert.equal(full.root.has('data-complete'), true)
    assert.equal(full.root.has('data-progressing'), false)
    assert.equal(full.root.get('style'), '--progress-value: 100%;')
  })

  it('clamps a value outside the range, so the bar, the number and the text agree', async () => {
    let over = await bar({ value: 140 })
    let under = await bar({ value: -20 })

    assert.deepEqual(
      [over.root.get('aria-valuenow'), over.root.get('aria-valuetext'), over.root.get('style')],
      ['100', '100%', '--progress-value: 100%;'],
    )
    assert.equal(over.root.has('data-complete'), true)
    assert.deepEqual(
      [under.root.get('aria-valuenow'), under.root.get('aria-valuetext'), under.root.get('style')],
      ['0', '0%', '--progress-value: 0%;'],
    )
  })

  it('works in any range', async () => {
    let { root } = await bar({ value: 15, min: 10, max: 20 })

    assert.equal(root.get('aria-valuemin'), '10')
    assert.equal(root.get('aria-valuemax'), '20')
    assert.equal(root.get('aria-valuenow'), '15')
    assert.equal(root.get('aria-valuetext'), '50%')
    assert.equal(root.get('style'), '--progress-value: 50%;')
  })

  it('is indeterminate without a finite value: no current value or share, and a text that says so', async () => {
    for (let value of [null, Number.NaN, Number.POSITIVE_INFINITY]) {
      let { root } = await bar({ value })

      assert.equal(root.has('aria-valuenow'), false, String(value))
      assert.equal(root.get('aria-valuetext'), 'indeterminate progress')
      assert.equal(root.has('data-indeterminate'), true)
      assert.equal(root.has('style'), false)
    }
  })

  it('formats the value with Intl.NumberFormat options and a locale', async () => {
    let { root } = await bar({
      value: 1250,
      max: 2000,
      format: { style: 'currency', currency: 'EUR' },
      locale: 'de-DE',
    })

    // German puts a no-break space before the euro sign.
    assert.equal(root.get('aria-valuetext'), '1.250,00 €')
  })

  it("keeps the caller's own aria-valuetext, slot and attributes", async () => {
    let html = await renderToString(
      <div
        aria-labelledby="steps-label"
        aria-valuetext="Step 3 of 4"
        data-slot="onboarding-bar"
        data-test="steps"
        mix={progress({ value: 3, max: 4 })}
      />,
    )
    let root = attributes(html, 'div')

    assert.equal(root.get('aria-valuetext'), 'Step 3 of 4')
    assert.equal(root.get('aria-valuenow'), '3')
    assert.equal(root.get('aria-labelledby'), 'steps-label')
    assert.equal(root.get('data-slot'), 'onboarding-bar')
    assert.equal(root.get('data-test'), 'steps')
  })

  it("puts the share before the caller's style, as a string or an object", async () => {
    let text = await bar({ value: 50 }, { style: 'height: 8px' })
    let object = await bar({ value: 50 }, { style: { '--primary': 'red' } })

    assert.equal(text.root.get('style'), '--progress-value: 50%; height: 8px')
    assert.equal(object.root.get('style'), '--progress-value: 50%; --primary: red;')
  })
})
