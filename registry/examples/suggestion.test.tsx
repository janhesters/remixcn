import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'

import { Suggestion, SuggestionDemo, Suggestions, scrollableEdges } from './suggestion.tsx'

const withoutScripts = (html: string) => html.replace(/<script[\s\S]*?<\/script>/g, '')

describe('Suggestion', () => {
  it('says which ends of the row have more to show, in either text direction', () => {
    assert.equal(scrollableEdges(0, 0), '')
    assert.equal(scrollableEdges(0.5, 300), 'end')
    assert.equal(scrollableEdges(120, 300), 'start end')
    assert.equal(scrollableEdges(299.4, 300), 'start')
    // Right-to-left text scrolls toward negative positions.
    assert.equal(scrollableEdges(-120, 300), 'start end')
    assert.equal(scrollableEdges(-300, 300), 'start')
  })

  it('renders a named row as a group of outline buttons that carry their suggestion, disabled until they run', async () => {
    let html = await renderToString(
      <Suggestions aria-label="Suggestions">
        <Suggestion suggestion="Fix the failing build" onSelect={() => {}} />
        <Suggestion suggestion="Add a loading state" variant="secondary">
          Loading state
        </Suggestion>
      </Suggestions>,
    )
    let row = attributes(html, 'slot:suggestions')
    let buttons = tags(html, 'button').map((button) => button.attributes)

    assert.equal(row.get('role'), 'group')
    assert.equal(row.get('aria-label'), 'Suggestions')
    assert.deepEqual(
      buttons.map((button) => [
        button.get('type'),
        button.get('value'),
        button.get('data-variant'),
        button.get('data-size'),
        button.has('disabled'),
      ]),
      [
        ['button', 'Fix the failing build', 'outline', 'sm', true],
        ['button', 'Add a loading state', 'secondary', 'sm', true],
      ],
    )
    assert.equal(text(html), 'Fix the failing buildLoading state')
  })

  it('leaves an unnamed row without a role, and a submit suggestion enabled, so a form sends it without JavaScript', async () => {
    let html = await renderToString(
      <form action="/echo">
        <Suggestions>
          <Suggestion suggestion="Fix the failing build" type="submit" name="prompt" />
        </Suggestions>
      </form>,
    )
    let button = attributes(html, 'button')

    assert.ok(!attributes(html, 'slot:suggestions').has('role'))
    assert.equal(button.get('type'), 'submit')
    assert.equal(button.get('name'), 'prompt')
    assert.equal(button.get('value'), 'Fix the failing build')
    assert.ok(!button.has('disabled'))
  })

  it('renders the demo with its suggestions and an empty field before the browser runs it', async () => {
    let html = withoutScripts(await renderToString(<SuggestionDemo />))

    assert.equal(tags(html, 'textarea').length, 1)
    assert.ok(text(html).startsWith('Add a dark mode toggleFix the failing build'), text(html))
  })
})
