import type { RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import { menu } from '../ui/dropdown-menu.tsx'
import { modelSelector, modelSelectorChoice } from './model-selector-mixins.ts'

const models = [
  { id: 'gpt-5', name: 'GPT-5' },
  { id: 'gpt-5-mini', name: 'GPT-5 mini' },
]

function inMenu(trigger: RemixNode) {
  return (
    <menu.Context>
      {trigger}
      <div mix={menu.content()}>
        <menu.RadioContext value="gpt-5-mini">
          <div mix={menu.radioGroup()}>
            <div mix={menu.label()}>OpenAI</div>
            {models.map((model) => (
              <button key={model.id} mix={menu.radioItem({ value: model.id })}>
                {model.name}
              </button>
            ))}
          </div>
        </menu.RadioContext>
      </div>
    </menu.Context>
  )
}

describe('modelSelectorChoice', () => {
  it('finds the choice an ID names, and the first for an ID it does not know, as the shadcn example does', () => {
    assert.equal(modelSelectorChoice(models, 'gpt-5-mini')?.name, 'GPT-5 mini')
    assert.equal(modelSelectorChoice(models, 'gpt-4')?.name, 'GPT-5')
    assert.equal(modelSelectorChoice(models, undefined)?.name, 'GPT-5')
    assert.equal(modelSelectorChoice([], 'gpt-5'), undefined)
  })
})

describe('modelSelector on the server', () => {
  it("makes the button the menu's trigger, disabled until the script runs, with its label and choice", async () => {
    let html = await renderToString(
      inMenu(
        <button mix={modelSelector.trigger()}>
          <span mix={modelSelector.value()}>
            <span mix={modelSelector.label({ hidden: true })}>Model: </span>
            GPT-5 mini
          </span>
        </button>,
      ),
    )

    let button = attributes(html, 'button')
    assert.equal(button.get('type'), 'button')
    assert.equal(button.get('aria-haspopup'), 'menu')
    // The native path stays in the markup: the trigger names its menu as a popover target.
    let menuId = button.get('popovertarget')
    assert.ok(menuId)
    assert.equal(
      tags(html)
        .find((tag) => tag.attributes.get('role') === 'menu')
        ?.attributes.get('id'),
      menuId,
    )
    // Until it runs, a choice couldn't reach the form, so the button only shows the one the form sends.
    assert.ok(button.has('disabled'))
    assert.ok(text(html).startsWith('Model: GPT-5 mini'))
  })

  it('keeps the radio group named by its label, with the chosen model checked', async () => {
    let html = await renderToString(inMenu(<button mix={modelSelector.trigger()}>GPT-5 mini</button>))

    let group = tags(html).find((tag) => tag.attributes.get('data-slot') === 'dropdown-menu-radio-group')
    let labelId = group?.attributes.get('aria-labelledby')
    assert.ok(labelId)
    assert.equal(html.match(new RegExp(`<div [^>]*id="${labelId}"[^>]*>([^<]*)</div>`))?.[1], 'OpenAI')
    assert.deepEqual(
      tags(html)
        .filter((tag) => tag.attributes.get('role') === 'menuitemradio')
        .map((tag) => [tag.attributes.get('value'), tag.attributes.get('aria-checked')]),
      [
        ['gpt-5', 'false'],
        ['gpt-5-mini', 'true'],
      ],
    )
  })

  it('keeps attributes you write on the button', async () => {
    let html = await renderToString(
      inMenu(
        <button id="model" aria-describedby="model-hint" mix={modelSelector.trigger()}>
          GPT-5
        </button>,
      ),
    )

    let button = attributes(html, 'button')
    assert.equal(button.get('id'), 'model')
    assert.equal(button.get('aria-describedby'), 'model-hint')
  })
})
