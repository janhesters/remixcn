import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slots, tags } from '../../test/html.ts'
import { serverHtml } from '../../test/mixin-mount.tsx'
import { chat } from './chat-mixins.tsx'
import type { ChatStatus } from './chat-mixins.tsx'
import { promptInput } from './prompt-input-mixins.ts'

const within = (status?: ChatStatus) => (element: RemixNode) => <chat.Context status={status}>{element}</chat.Context>

const conversation = (
  <div mix={chat()}>
    <div mix={chat.thread()}>
      <div mix={chat.transcript()}>
        <ul aria-label="Attached files" mix={chat.files()}>
          <li>notes.txt</li>
        </ul>
        <p mix={chat.stopped()}>Stopped</p>
        <p mix={chat.pending()}>Thinking…</p>
      </div>
    </div>
    <div mix={chat.composer()}>
      <promptInput.Context>
        <form method="post" action="/chat" mix={promptInput()}>
          <textarea name="text" aria-label="Message" mix={[promptInput.textarea(), chat.field()]} />
          <button aria-label="Stop" mix={chat.stop()} />
          <button type="submit" aria-label="Send" mix={[promptInput.submit(), chat.send()]} />
        </form>
      </promptInput.Context>
      <p mix={chat.notice('The agent is still answering.')} />
    </div>
  </div>
)

describe('chat mixins on the server', () => {
  it("mark the root with the Context's status, ready by default, and name each part", async () => {
    assert.equal(attributes(await serverHtml(conversation, within()), 'slot:chat').get('data-status'), 'ready')

    let html = await serverHtml(conversation, within('streaming'))
    assert.equal(attributes(html, 'slot:chat').get('data-status'), 'streaming')
    for (let slot of ['chat-thread', 'chat-composer', 'chat-files', 'chat-stopped']) {
      assert.equal(slots(html, slot).length, 1, slot)
    }
    assert.equal(attributes(html, 'slot:chat-files').get('aria-label'), 'Attached files')
    assert.equal(attributes(html, 'slot:chat-pending').get('role'), 'status')
  })

  it('mark the transcript busy only while a reply streams, so it is read once it is whole', async () => {
    for (let [status, expected] of [
      ['streaming', 'true'],
      ['submitted', undefined],
      ['ready', undefined],
    ] as const) {
      let html = await serverHtml(<div mix={chat.transcript()} />, within(status))
      assert.equal(attributes(html, 'div').get('aria-busy'), expected, status)
    }
  })

  it('render Stop as a disabled button until the browser runs it, and keep Send on for a form that posts', async () => {
    let html = await serverHtml(conversation, within('streaming'))
    let stop = attributes(html, 'slot:chat-stop')

    assert.equal(stop.get('type'), 'button')
    assert.ok(stop.has('disabled'))
    let send = tags(html, 'button').find((button) => button.attributes.get('type') === 'submit')!.attributes
    assert.equal(send.get('aria-label'), 'Send')
    assert.ok(!send.has('disabled'))
  })

  it('render the notice empty, so it is in the page before it speaks', async () => {
    let html = await serverHtml(conversation, within('streaming'))
    let notice = attributes(html, 'slot:chat-notice')

    assert.equal(notice.get('role'), 'status')
    assert.ok(!html.includes('still answering'))
  })
})
