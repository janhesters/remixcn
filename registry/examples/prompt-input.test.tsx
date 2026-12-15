import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import { ModelMenu } from '../../test/model-menu.tsx'
import { exampleProviders } from './model-selector.tsx'
import { PromptInput, isSendKey } from './prompt-input.tsx'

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

describe('PromptInput on the server', () => {
  it('renders a native multipart form that sends the text, the files and the controls inside', async () => {
    let html = await renderToString(
      <PromptInput action="/chat">
        <ModelMenu providers={exampleProviders} name="model" />
      </PromptInput>,
    )

    let form = attributes(html, 'form')
    assert.equal(form.get('method'), 'post')
    assert.equal(form.get('action'), '/chat')
    assert.equal(form.get('enctype'), 'multipart/form-data')

    let textarea = attributes(html, 'textarea')
    assert.equal(textarea.get('name'), 'text')
    assert.equal(textarea.get('aria-label'), 'Message')
    assert.equal(textarea.get('placeholder'), 'Ask the agent to change your code...')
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

  it('keeps Send off until the script runs when only your onSubmit can send, and the menus with it', async () => {
    let html = await renderToString(
      <PromptInput onSubmit={() => {}}>
        <ModelMenu providers={exampleProviders} name="model" />
      </PromptInput>,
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

  it('takes your names, text, file types and words', async () => {
    let html = await renderToString(
      <PromptInput
        name="prompt"
        filesName="uploads"
        accept="image/*"
        multiple={false}
        defaultValue="Hallo"
        placeholder="Frag den Agenten"
        labels={{ message: 'Nachricht', attach: 'Dateien anhängen', send: 'Senden' }}
      />,
    )

    let textarea = attributes(html, 'textarea')
    assert.equal(textarea.get('name'), 'prompt')
    assert.equal(textarea.get('aria-label'), 'Nachricht')
    assert.equal(textarea.get('placeholder'), 'Frag den Agenten')
    assert.ok(text(html).includes('Hallo'))
    let file = tags(html, 'input').find((tag) => tag.attributes.get('type') === 'file')?.attributes
    assert.equal(file?.get('name'), 'uploads')
    assert.equal(file?.get('accept'), 'image/*')
    assert.ok(!file?.has('multiple'))
    assert.equal(file?.get('aria-label'), 'Dateien anhängen')
    assert.ok(html.includes('aria-label="Senden"'))
  })

  it('turns off typing, attaching and sending while disabled', async () => {
    let html = await renderToString(<PromptInput disabled />)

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
    assert.equal(attributes(html, 'slot:input-group').get('data-disabled'), 'true')
  })
})
