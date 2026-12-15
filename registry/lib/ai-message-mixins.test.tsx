import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import { bubble } from '../ui/bubble.tsx'
import { button } from '../ui/button.tsx'
import { message } from '../ui/message.tsx'
import { aiMessage } from './ai-message-mixins.tsx'

describe('aiMessage on the server', () => {
  it('renders each action as a disabled button that keeps its name and says its rating', async () => {
    let html = await renderToString(
      <aiMessage.Context messageId="r1" text="Done." rating="up">
        <button aria-label="Copy" mix={[button(), aiMessage.copy()]} />
        <button aria-label="Edit" mix={[button(), aiMessage.edit()]} />
        <button aria-label="Good response" mix={[button(), aiMessage.rate('up')]} />
        <button aria-label="Bad response" mix={aiMessage.rate('down')} />
        <button aria-label="Retry" mix={aiMessage.retry()} />
      </aiMessage.Context>,
    )

    assert.deepEqual(
      tags(html, 'button').map(({ attributes }) => [
        attributes.get('aria-label'),
        attributes.get('type'),
        attributes.has('disabled'),
        attributes.get('aria-pressed'),
      ]),
      [
        ['Copy', 'button', true, undefined],
        ['Edit', 'button', true, undefined],
        ['Good response', 'button', true, 'true'],
        ['Bad response', 'button', true, 'false'],
        ['Retry', 'button', true, undefined],
      ],
    )
  })

  it('marks only a streaming reply busy', async () => {
    let body = (streaming: boolean) =>
      renderToString(
        <aiMessage.Context messageId="r1" text="Done." streaming={streaming}>
          <section id="reply" mix={aiMessage.body()}>
            Done.
          </section>
        </aiMessage.Context>,
      )

    assert.equal(attributes(await body(true), 'section').get('aria-busy'), 'true')
    assert.equal(attributes(await body(true), 'section').get('id'), 'reply')
    assert.equal(attributes(await body(false), 'section').has('aria-busy'), false)
  })

  it("keeps the slots of Message and Bubble, which their parts' styles read", async () => {
    let html = await renderToString(
      <div mix={message({ from: 'user' })}>
        <div mix={aiMessage.content()}>
          <div mix={bubble({ align: 'end' })}>
            <div mix={[bubble.content(), aiMessage.text()]}>{'<b>Why?</b>'}</div>
          </div>
          <div mix={aiMessage.actions()}>Copy</div>
        </div>
      </div>,
    )

    for (let slot of ['message', 'message-content', 'bubble', 'bubble-content', 'message-footer']) {
      assert.ok(attributes(html, `slot:${slot}`), slot)
    }
    assert.equal(tags(html, 'b').length, 0)
    assert.equal(text(html), '<b>Why?</b>Copy')
  })

  it('names the part that sits outside a Context', async () => {
    let errors = await reported(() => renderToString(<button mix={aiMessage.retry()} />))
    assert.match(errors, /aiMessage\.retry\(\) must be inside an aiMessage\.Context/)
  })
})

// The server renders the element without a mixin that throws, and reports the error.
async function reported(render: () => Promise<string>) {
  let original = console.error
  let errors: string[] = []
  console.error = (error: unknown) => errors.push(String(error))
  try {
    await render()
  } finally {
    console.error = original
  }
  return errors.join('\n')
}
