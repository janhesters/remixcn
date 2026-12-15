import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import { ModelSelectorExample } from './model-selector.tsx'

function hidden(html: string) {
  return tags(html, 'input')
    .filter((tag) => tag.attributes.get('type') === 'hidden')
    .map((tag) => [tag.attributes.get('name'), tag.attributes.get('value')])
}

function choices(html: string) {
  return tags(html)
    .filter((tag) => tag.attributes.get('role') === 'menuitemradio')
    .map((tag) => [tag.attributes.get('value'), tag.attributes.get('aria-checked')])
}

function triggers(html: string) {
  return tags(html, 'button').filter((tag) => tag.attributes.get('aria-haspopup') === 'menu')
}

describe('ModelSelectorExample on the server', () => {
  it('shows GPT-5 and Medium on disabled buttons, and sends both with the form', async () => {
    let html = await renderToString(<ModelSelectorExample />)

    assert.equal(attributes(html, 'form').get('aria-label'), 'Message the agent')
    let buttons = triggers(html)
    assert.equal(buttons.length, 2)
    // Until it runs, a choice couldn't reach the hidden inputs, so the buttons only show the ones the form sends.
    assert.ok(buttons.every((button) => button.attributes.has('disabled')))
    assert.ok(text(html).includes('Model: GPT-5'))
    assert.ok(text(html).includes('Effort Medium'))
    assert.deepEqual(hidden(html), [
      ['model', 'gpt-5'],
      ['effort', 'medium'],
    ])
    assert.deepEqual(choices(html), [
      ['gpt-5', 'true'],
      ['gpt-5-mini', 'false'],
      ['claude-sonnet-4-5', 'false'],
      ['claude-haiku-4-5', 'false'],
      ['low', 'false'],
      ['medium', 'true'],
      ['high', 'false'],
    ])
  })

  it('groups the models by provider, each group named by its visible label, with a separator between', async () => {
    let html = await renderToString(<ModelSelectorExample />)

    let groups = tags(html).filter((tag) => tag.attributes.get('data-slot') === 'dropdown-menu-radio-group')
    assert.equal(groups.length, 3)
    for (let [index, label] of ['OpenAI', 'Anthropic', 'Effort'].entries()) {
      let id = groups[index].attributes.get('aria-labelledby')
      assert.ok(id)
      assert.equal(html.match(new RegExp(`<div [^>]*id="${id}"[^>]*>([^<]*)</div>`))?.[1], label)
    }
    assert.equal(tags(html).filter((tag) => tag.attributes.get('role') === 'separator').length, 1)
  })

  it('starts on your choices, and shows the first model for an ID it does not know', async () => {
    let chosen = await renderToString(<ModelSelectorExample model="claude-haiku-4-5" effort="high" />)
    assert.ok(text(chosen).includes('Model: Claude Haiku 4.5'))
    assert.ok(text(chosen).includes('Effort High'))
    assert.deepEqual(hidden(chosen), [
      ['model', 'claude-haiku-4-5'],
      ['effort', 'high'],
    ])

    let unknown = await renderToString(<ModelSelectorExample model="gpt-4" />)
    assert.ok(text(unknown).includes('Model: GPT-5'))
    assert.deepEqual(hidden(unknown)[0], ['model', 'gpt-5'])
  })
})
