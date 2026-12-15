import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes } from '../../test/html.ts'
import { serverHtml } from '../../test/mixin-mount.tsx'
import { button } from '../ui/button.tsx'
import { scrollableEdges, suggestion, suggestions } from './suggestion-mixins.tsx'

describe('scrollableEdges', () => {
  it('says which ends of the row have more to show, in either text direction', () => {
    assert.equal(scrollableEdges(0, 0), '')
    assert.equal(scrollableEdges(0.5, 300), 'end')
    assert.equal(scrollableEdges(120, 300), 'start end')
    assert.equal(scrollableEdges(299.4, 300), 'start')
    // Right-to-left text scrolls toward negative positions.
    assert.equal(scrollableEdges(-120, 300), 'start end')
    assert.equal(scrollableEdges(-300, 300), 'start')
  })
})

describe('suggestion mixins on the server', () => {
  it('make a named row a group, leave an unnamed row without a role, and keep a role of yours', async () => {
    let role = async (row: Parameters<typeof serverHtml>[0]) =>
      attributes(await serverHtml(row), 'slot:suggestions').get('role')

    assert.equal(await role(<div aria-label="Suggestions" mix={suggestions()} />), 'group')
    assert.equal(await role(<div aria-labelledby="title" mix={suggestions()} />), 'group')
    assert.equal(await role(<div mix={suggestions()} />), undefined)
    assert.equal(await role(<div role="toolbar" aria-label="Suggestions" mix={suggestions()} />), 'toolbar')
  })

  it('make a button carry its suggestion beside its look, disabled until it runs', async () => {
    let node = attributes(
      await serverHtml(
        <button mix={[button({ variant: 'outline', size: 'sm' }), suggestion('Fix the failing build')]}>
          Fix the build
        </button>,
      ),
      'button',
    )

    assert.equal(node.get('type'), 'button')
    assert.equal(node.get('value'), 'Fix the failing build')
    assert.equal(node.get('data-variant'), 'outline')
    assert.equal(node.get('data-slot'), 'suggestion')
    assert.ok(node.has('disabled'))
  })

  it('leave a submit suggestion enabled, so a form sends it without JavaScript, unless you disable it', async () => {
    let node = attributes(
      await serverHtml(<button type="submit" name="prompt" mix={suggestion('Fix the failing build')} />),
      'button',
    )
    let off = attributes(await serverHtml(<button type="submit" disabled mix={suggestion('Ship it')} />), 'button')

    assert.equal(node.get('type'), 'submit')
    assert.equal(node.get('name'), 'prompt')
    assert.equal(node.get('value'), 'Fix the failing build')
    assert.ok(!node.has('disabled'))
    assert.ok(off.has('disabled'))
  })
})
