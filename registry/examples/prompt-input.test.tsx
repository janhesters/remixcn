import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags } from '../../test/html.ts'
import { PromptInputExample, PromptInputForm } from './prompt-input.tsx'

const sendButton = (html: string) =>
  tags(html, 'button').find((tag) => tag.attributes.get('type') === 'submit')?.attributes

describe("Prompt Input's examples on the server", () => {
  it('keep Send off where only the script can send, and on where the form has an action', async () => {
    let example = await renderToString(<PromptInputExample />)
    let form = await renderToString(<PromptInputForm action="/messages" />)

    assert.ok(!attributes(example, 'form').has('action'))
    assert.ok(sendButton(example)?.has('disabled'))
    assert.equal(attributes(form, 'form').get('action'), '/messages')
    assert.equal(attributes(form, 'form').get('method'), 'post')
    assert.ok(!sendButton(form)?.has('disabled'))
  })

  it('send the text, the files and the starting choices by name', async () => {
    let html = await renderToString(<PromptInputExample />)

    assert.deepEqual(
      [...tags(html, 'textarea'), ...tags(html, 'input')].map((tag) => tag.attributes.get('name')),
      ['text', 'files', 'model', 'effort'],
    )
  })
})
