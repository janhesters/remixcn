import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slots, tags, text } from '../../test/html.ts'
import { messageScroller } from '../ui/message-scroller.tsx'

import { chat, ChatDemo, ChatMessages } from './chat.tsx'
import type { ChatMessage, ChatMessagesProps, ChatStatus } from './chat.tsx'

const thread: ChatMessage[] = [
  { id: 'q1', role: 'user', text: 'Show <b>this</b> as text', files: [{ name: 'notes-<1>.txt' }] },
  { id: 'r1', role: 'assistant', text: 'Here it is: <b>this</b>', stopped: true },
  { id: 'q2', role: 'user', text: 'And again?' },
  { id: 'r2', role: 'assistant', text: 'Still streaming' },
]

const buttonNames = (html: string) => tags(html, 'button').map((button) => button.attributes.get('aria-label'))

/** The turns in a transcript, as a page renders them on the server. */
function transcript(props: Partial<ChatMessagesProps> & { status?: ChatStatus } = {}) {
  let { status = 'ready' } = props
  return renderToString(
    <chat.Context status={status}>
      <div mix={chat()}>
        <messageScroller.Context autoScroll>
          <div mix={messageScroller.root()}>
            <div aria-label="Messages" mix={messageScroller.viewport()}>
              <div mix={[messageScroller.content(), chat.transcript()]}>
                <ChatMessages messages={thread} {...props} status={status} />
              </div>
            </div>
          </div>
        </messageScroller.Context>
      </div>
    </chat.Context>,
  )
}

describe('ChatMessages on the server', () => {
  it('renders every message as a row of the log, anchored on its question and keyed by its id', async () => {
    let html = await transcript({ status: 'streaming' })

    let content = attributes(html, 'slot:message-scroller-content')
    assert.equal(content.get('role'), 'log')
    assert.equal(content.get('aria-busy'), 'true')
    assert.deepEqual(
      slots(html, 'message-scroller-item').map((item) => [item.get('data-message-id'), item.get('data-scroll-anchor')]),
      [
        ['q1', 'true'],
        ['r1', 'false'],
        ['q2', 'true'],
        ['r2', 'false'],
      ],
    )
  })

  it('escapes the text and file names, marks a stopped reply, and keeps only the last reply busy', async () => {
    let html = await transcript({ status: 'streaming' })

    assert.ok(html.includes('Show &lt;b&gt;this&lt;/b&gt; as text'))
    assert.ok(html.includes('notes-&lt;1&gt;.txt'))
    assert.equal(tags(html, 'b').length, 0)
    assert.equal(attributes(html, 'slot:chat-files').get('aria-label'), 'Attached files')
    assert.equal(slots(html, 'chat-stopped').length, 1)
    assert.ok(text(html).includes('Stopped'))
    assert.deepEqual(
      slots(html, 'ai-message-body').map((body) => body.get('aria-busy')),
      [undefined, 'true'],
    )
  })

  it('says it waits for the reply with a pending row after the question', async () => {
    let html = await renderToString(
      <chat.Context status="submitted">
        <messageScroller.Context>
          <div mix={messageScroller.content()}>
            <ChatMessages messages={thread.slice(0, 3)} status="submitted" />
          </div>
        </messageScroller.Context>
      </chat.Context>,
    )

    let pending = attributes(html, 'slot:chat-pending')
    assert.equal(pending.get('role'), 'status')
    assert.ok(text(html).includes('Thinking…'))
    assert.equal(slots(html, 'message-scroller-item').at(-1)?.get('data-message-id'), undefined)
  })

  it('renders the actions disabled until the browser runs them, ratings and Retry only where you want them', async () => {
    let html = await transcript()
    let disabled = (name: string) =>
      tags(html, 'button')
        .filter((button) => button.attributes.get('aria-label') === name)
        .every((button) => button.attributes.has('disabled'))

    assert.ok(disabled('Edit'))
    assert.ok(disabled('Retry'))
    assert.ok(buttonNames(html).includes('Good response'))

    let plain = await transcript({ rate: false, retry: false })
    assert.ok(!buttonNames(plain).includes('Good response'))
    assert.ok(!buttonNames(plain).includes('Retry'))
    assert.ok(buttonNames(plain).includes('Copy'))
  })

  it('takes its words from labels', async () => {
    let html = await transcript({ labels: { stopped: 'Angehalten', copy: 'Kopieren', files: 'Anhänge' } })

    assert.ok(text(html).includes('Angehalten'))
    assert.ok(buttonNames(html).includes('Kopieren'))
    assert.equal(attributes(html, 'slot:chat-files').get('aria-label'), 'Anhänge')
  })

  it('offers only Retry on a stopped reply without text, since it has nothing to copy or rate', async () => {
    let stoppedEarly: ChatMessage[] = [
      { id: 'q1', role: 'user', text: 'Fix the build' },
      { id: 'r1', role: 'assistant', text: '', stopped: true, rating: 'up' },
    ]
    let html = await renderToString(
      <chat.Context>
        <messageScroller.Context>
          <div mix={messageScroller.content()}>
            <ChatMessages messages={stoppedEarly} />
          </div>
        </messageScroller.Context>
      </chat.Context>,
    )
    let reply = html.slice(html.indexOf('data-message-id="r1"'))

    assert.deepEqual(buttonNames(reply), ['Retry'])
    assert.equal(slots(reply, 'chat-stopped').length, 1)
  })
})

describe('ChatDemo on the server', () => {
  it('renders the demo empty, with its suggestions and a field, or with the thread it starts from', async () => {
    let empty = await renderToString(<ChatDemo />)
    let saved = await renderToString(<ChatDemo messages={thread.slice(0, 2)} title="Saved" />)

    assert.ok(text(empty).includes('New thread'))
    assert.ok(text(empty).includes('What should we build?'))
    assert.equal(slots(empty, 'message-scroller').length, 0)
    assert.equal(attributes(empty, 'slot:suggestions').get('aria-label'), 'Suggestions')
    assert.equal(slots(empty, 'suggestion').length, 3)
    assert.equal(slots(empty, 'prompt-input').length, 1)
    assert.equal(attributes(empty, 'slot:chat').get('data-status'), 'ready')
    assert.ok(text(saved).includes('Saved'))
    assert.equal(attributes(saved, 'slot:message-scroller-viewport').get('aria-label'), 'Messages')
    assert.deepEqual(
      slots(saved, 'message-scroller-item').map((item) => item.get('data-message-id')),
      ['q1', 'r1'],
    )
  })
})
