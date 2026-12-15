import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'

import { SuggestionDemo } from './suggestion.tsx'

const withoutScripts = (html: string) => html.replace(/<script[\s\S]*?<\/script>/g, '')

describe('SuggestionDemo', () => {
  it('renders its named row of suggestions and an empty field before the browser runs it', async () => {
    let html = withoutScripts(await renderToString(<SuggestionDemo />))

    assert.equal(attributes(html, 'slot:suggestions').get('role'), 'group')
    assert.equal(tags(html, 'textarea').length, 1)
    assert.ok(text(html).startsWith('Add a dark mode toggleFix the failing build'), text(html))
  })
})
