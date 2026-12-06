import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { tags, text } from '../../test/html.ts'

import { FieldChoiceCard } from './field-example.tsx'

function elementText(html: string, id: string) {
  let match = new RegExp(`<([a-z]+)[^>]*\\sid="${id}"[^>]*>([\\s\\S]*?)</\\1>`).exec(html)
  return match ? text(match[2]).trim() : undefined
}

describe('Field examples', () => {
  it('name the choice card radio group by its legend', async () => {
    let html = await renderToString(<FieldChoiceCard />)
    let group = tags(html).find((tag) => tag.attributes.get('role') === 'radiogroup')

    assert.ok(group, html)
    assert.equal(elementText(html, group.attributes.get('aria-labelledby') ?? ''), 'Compute Environment')
  })
})
