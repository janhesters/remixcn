import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags } from '../../test/html.ts'
import { ModelMenu } from '../../test/model-menu.tsx'
import { PromptField } from '../../test/prompt-field.tsx'
import { exampleProviders } from '../examples/model-selector.tsx'
import { isSendKey, promptInput } from './prompt-input-mixins.ts'

function key(init: KeyboardEventInit & { keyCode?: number }) {
  return { key: 'Enter', shiftKey: false, isComposing: false, keyCode: 13, ...init } as KeyboardEvent
}

describe('isSendKey', () => {
  it('sends on Enter, and leaves Shift+Enter and other keys to the textarea', () => {
    assert.equal(isSendKey(key({})), true)
    assert.equal(isSendKey(key({ shiftKey: true })), false)
    assert.equal(isSendKey(key({ key: 'a', keyCode: 65 })), false)
  })

  it('leaves an Enter that ends an input method composition to the input method', () => {
    assert.equal(isSendKey(key({ isComposing: true })), false)
    // Safari ends the composition before the Enter's keydown, which then has keyCode 229.
    assert.equal(isSendKey(key({ keyCode: 229 })), false)
    assert.equal(isSendKey(key({}), true), false)
  })
})

describe('promptInput on the server', () => {
  it('renders a native multipart form that sends the text, the files and the controls inside', async () => {
    let html = await renderToString(
      <PromptField action="/chat">
        <ModelMenu providers={exampleProviders} name="model" />
      </PromptField>,
    )

    let form = attributes(html, 'form')
    assert.equal(form.get('method'), 'post')
    assert.equal(form.get('action'), '/chat')
    assert.equal(form.get('enctype'), 'multipart/form-data')

    let textarea = attributes(html, 'textarea')
    assert.equal(textarea.get('name'), 'text')
    assert.equal(textarea.get('aria-label'), 'Message')
    // Without the script, the browser keeps an empty message from being sent.
    assert.ok(textarea.has('required'))

    let file = tags(html, 'input').find((tag) => tag.attributes.get('type') === 'file')?.attributes
    assert.ok(file)
    assert.equal(file.get('name'), 'files')
    assert.ok(file.has('multiple'))
    assert.equal(file.get('aria-label'), 'Attach files')
    assert.equal(attributes(html, 'label').get('for'), file.get('id'))

    let send = tags(html, 'button').find((tag) => tag.attributes.get('type') === 'submit')?.attributes
    assert.equal(send?.get('aria-label'), 'Send')
    assert.ok(!send?.has('disabled'), 'send works before the script runs')

    assert.deepEqual(
      tags(html, 'input')
        .filter((tag) => tag.attributes.get('type') === 'hidden')
        .map((tag) => tag.attributes.get('name')),
      ['model'],
    )
    // The controls sit between the attach and send buttons.
    let order = tags(html)
      .map((tag) => (tag.attributes.get('aria-label') === 'Send' ? 'Send' : tag.attributes.get('data-slot')))
      .filter((name) => ['prompt-input-attach', 'prompt-input-tools', 'Send'].includes(name ?? ''))
    assert.deepEqual(order, ['prompt-input-attach', 'prompt-input-tools', 'Send'])
    assert.ok(!html.includes('data-slot="attachment"'), 'no files yet')
  })

  it('keeps Send off until the script runs when only your listener can send, and the menus with it', async () => {
    let html = await renderToString(
      <PromptField onSubmit={() => {}}>
        <ModelMenu providers={exampleProviders} name="model" />
      </PromptField>,
    )

    assert.ok(!attributes(html, 'form').has('action'))
    let buttons = tags(html, 'button')
    let send = buttons.find((tag) => tag.attributes.get('type') === 'submit')?.attributes
    assert.ok(send?.has('disabled'), 'a press would send the message to the page itself')
    assert.ok(buttons.find((tag) => tag.attributes.get('aria-haspopup') === 'menu')?.attributes.has('disabled'))
    // Typing and attaching work all along.
    assert.ok(!attributes(html, 'textarea').has('disabled'))
    assert.ok(
      !tags(html, 'input')
        .find((tag) => tag.attributes.get('type') === 'file')
        ?.attributes.has('disabled'),
    )
  })

  it('lets every attribute you write win', async () => {
    let html = await renderToString(
      <promptInput.Context>
        <form method="get" enctype="text/plain" action="/search" mix={promptInput()}>
          <textarea name="prompt" required={false} mix={promptInput.textarea()} />
          <input id="uploads" type="file" accept="image/*" mix={promptInput.files()} />
          <label mix={promptInput.attach()}>Attach</label>
          <button type="submit" disabled mix={promptInput.submit()}>
            Send
          </button>
        </form>
      </promptInput.Context>,
    )

    let form = attributes(html, 'form')
    assert.equal(form.get('method'), 'get')
    assert.equal(form.get('enctype'), 'text/plain')
    assert.ok(!attributes(html, 'textarea').has('required'))
    assert.equal(attributes(html, 'input').get('id'), 'uploads')
    assert.equal(attributes(html, 'label').get('for'), 'uploads')
    assert.ok(attributes(html, 'button').has('disabled'))
  })

  it('is a plain native form without a Context, which sends before the script runs', async () => {
    let html = await renderToString(
      <form mix={promptInput()}>
        <textarea name="prompt" mix={promptInput.textarea()} />
        <button type="submit" mix={promptInput.submit()}>
          Send
        </button>
      </form>,
    )

    assert.equal(attributes(html, 'form').get('method'), 'post')
    assert.equal(attributes(html, 'form').get('enctype'), 'multipart/form-data')
    assert.ok(attributes(html, 'textarea').has('required'))
    assert.ok(!attributes(html, 'button').has('disabled'))
  })

  it('turns off typing, attaching and sending while disabled', async () => {
    let html = await renderToString(<PromptField disabled />)

    assert.ok(attributes(html, 'textarea').has('disabled'))
    assert.ok(
      tags(html, 'input')
        .find((tag) => tag.attributes.get('type') === 'file')
        ?.attributes.has('disabled'),
    )
    assert.ok(
      tags(html, 'button')
        .find((tag) => tag.attributes.get('type') === 'submit')
        ?.attributes.has('disabled'),
    )
  })
})
