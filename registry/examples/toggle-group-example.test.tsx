import { renderToString } from 'remix/component/server'
import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { tags } from '../../test/html.ts'

import { ToggleGroupDemo, ToggleGroupDisabled, ToggleGroupVertical } from './toggle-group-example.tsx'

const underlineStroke = 'M6 4v6a6 6 0 0 0 12 0V4'

async function items(node: RemixNode) {
  let rendered = tags(await renderToString(node))
  return rendered.flatMap((tag, index) =>
    tag.attributes.get('data-slot') === 'toggle-group-item'
      ? [
          {
            label: tag.attributes.get('aria-label'),
            value: tag.attributes.get('value'),
            drawsUnderline: rendered[index + 2]?.attributes.get('d') === underlineStroke,
          },
        ]
      : [],
  )
}

describe('Toggle Group examples', () => {
  for (let [name, node] of [
    ['demo', <ToggleGroupDemo />],
    ['vertical', <ToggleGroupVertical />],
    ['disabled', <ToggleGroupDisabled />],
  ] as const) {
    it(`name each ${name} formatting toggle by the value it sends and the icon it shows`, async () => {
      assert.deepEqual(await items(node), [
        { label: 'Toggle bold', value: 'bold', drawsUnderline: false },
        { label: 'Toggle italic', value: 'italic', drawsUnderline: false },
        { label: 'Toggle underline', value: 'underline', drawsUnderline: true },
      ])
    })
  }
})
