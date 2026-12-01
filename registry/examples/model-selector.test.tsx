import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import { ModelEffortSelector, ModelSelector, exampleProviders } from './model-selector.tsx'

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

describe('ModelSelector on the server', () => {
  it('shows the first model on its button, names it as the model, and sends it with the form', async () => {
    let html = await renderToString(<ModelSelector providers={exampleProviders} name="model" />)

    let button = attributes(html, 'button')
    assert.equal(button.get('aria-haspopup'), 'menu')
    // Until it runs, a choice couldn't reach the hidden input, so the button only shows the one the form sends.
    assert.ok(button.has('disabled'))
    assert.ok(text(html).startsWith('Model: GPT-5'))
    assert.deepEqual(hidden(html), [['model', 'gpt-5']])
    assert.deepEqual(choices(html), [
      ['gpt-5', 'true'],
      ['gpt-5-mini', 'false'],
      ['claude-sonnet-4-5', 'false'],
      ['claude-haiku-4-5', 'false'],
    ])
  })

  it('groups the models by provider, each group named by its visible label, with a separator between', async () => {
    let html = await renderToString(<ModelSelector providers={exampleProviders} />)

    let groups = tags(html).filter((tag) => tag.attributes.get('data-slot') === 'dropdown-menu-radio-group')
    assert.equal(groups.length, 2)
    for (let [index, provider] of ['OpenAI', 'Anthropic'].entries()) {
      let id = groups[index].attributes.get('aria-labelledby')
      assert.ok(id)
      let label = html.match(new RegExp(`<div id="${id}"[^>]*>([^<]*)</div>`))
      assert.equal(label?.[1], provider)
    }
    assert.equal(tags(html).filter((tag) => tag.attributes.get('role') === 'separator').length, 1)
    assert.deepEqual(hidden(html), [], 'no name, no hidden input')
  })

  it('starts on your value, and shows the first model for an ID it does not know', async () => {
    let chosen = await renderToString(
      <ModelSelector providers={exampleProviders} name="model" defaultValue="claude-haiku-4-5" />,
    )
    assert.ok(text(chosen).startsWith('Model: Claude Haiku 4.5'))
    assert.deepEqual(hidden(chosen), [['model', 'claude-haiku-4-5']])

    let unknown = await renderToString(<ModelSelector providers={exampleProviders} name="model" value="gpt-4" />)
    assert.ok(text(unknown).startsWith('Model: GPT-5'))
    assert.deepEqual(hidden(unknown), [['model', 'gpt-5']])
  })

  it('takes your label', async () => {
    let html = await renderToString(<ModelSelector providers={exampleProviders} label="Modell" />)

    assert.ok(text(html).startsWith('Modell: GPT-5'))
  })
})

describe('ModelEffortSelector on the server', () => {
  it('shows its label and Medium by default, with Low, Medium and High under the Effort label', async () => {
    let html = await renderToString(<ModelEffortSelector name="effort" defaultValue="medium" />)

    assert.ok(text(html).startsWith('Effort Medium'))
    assert.deepEqual(hidden(html), [['effort', 'medium']])
    assert.deepEqual(choices(html), [
      ['low', 'false'],
      ['medium', 'true'],
      ['high', 'false'],
    ])
  })

  it('takes your efforts and label', async () => {
    let html = await renderToString(
      <ModelEffortSelector
        label="Denken"
        efforts={[
          { id: 'fast', name: 'Schnell' },
          { id: 'deep', name: 'Gründlich' },
        ]}
        name="effort"
      />,
    )

    assert.ok(text(html).startsWith('Denken Schnell'))
    assert.deepEqual(hidden(html), [['effort', 'fast']])
  })
})
