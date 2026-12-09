import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slots, tags, text } from '../../test/html.ts'

import { Chat, ChatDemo } from './chat.tsx'
import type { ChatMessage } from './chat.tsx'

const thread: ChatMessage[] = [
  { id: 'q1', role: 'user', text: 'Show <b>this</b> as text', files: [{ name: 'notes-<1>.txt' }] },
  { id: 'r1', role: 'assistant', text: 'Here it is: <b>this</b>', stopped: true },
  { id: 'q2', role: 'user', text: 'And again?' },
  { id: 'r2', role: 'assistant', text: 'Still streaming' },
]

const buttonNames = (html: string) => tags(html, 'button').map((button) => button.attributes.get('aria-label'))

describe('Chat on the server', () => {
  it('renders every message in a log inside the scroll area named Messages, each row anchored on its question and keyed by its id', async () => {
    let html = await renderToString(<Chat messages={thread} status="streaming" />)

    let viewport = attributes(html, 'slot:message-scroller-viewport')
    assert.equal(viewport.get('role'), 'region')
    assert.equal(viewport.get('aria-label'), 'Messages')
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
    assert.equal(attributes(html, 'slot:chat').get('data-status'), 'streaming')
  })

  it('escapes the text and file names, marks a stopped reply, and keeps only the last reply busy', async () => {
    let html = await renderToString(<Chat messages={thread} status="streaming" />)

    assert.ok(html.includes('Show &lt;b&gt;this&lt;/b&gt; as text'))
    assert.ok(html.includes('notes-&lt;1&gt;.txt'))
    assert.equal(tags(html, 'b').length, 0)
    assert.equal(attributes(html, 'ul').get('aria-label'), 'Attached files')
    assert.equal(slots(html, 'chat-stopped').length, 1)
    assert.ok(text(html).includes('Stopped'))
    assert.deepEqual(
      slots(html, 'ai-message-body').map((body) => body.get('aria-busy')),
      [undefined, 'true'],
    )
  })

  it('says it waits for the reply with a pending row after the question', async () => {
    let html = await renderToString(<Chat messages={thread.slice(0, 3)} status="submitted" />)

    let pending = attributes(html, 'slot:chat-pending')
    assert.equal(pending.get('role'), 'status')
    assert.ok(text(html).includes('Thinking…'))
    assert.equal(attributes(html, 'slot:message-scroller-content').get('aria-busy'), undefined)
    assert.equal(slots(html, 'message-scroller-item').at(-1)?.get('data-message-id'), undefined)
  })

  it('shows an empty conversation, its suggestions and the field, without a transcript', async () => {
    let html = await renderToString(<Chat messages={[]} suggestions={['Fix the build', 'Add tests']} />)

    assert.equal(slots(html, 'message-scroller').length, 0)
    assert.ok(text(html).includes('What should we build?'))
    assert.equal(attributes(html, 'slot:suggestions').get('aria-label'), 'Suggestions')
    assert.deepEqual(
      slots(html, 'suggestion').map((suggestion) => suggestion.get('value')),
      ['Fix the build', 'Add tests'],
    )
    assert.equal(slots(html, 'prompt-input').length, 1)
  })

  it('takes its words from labels, and shows Stop only while the agent answers and someone can stop it', async () => {
    let words = { messages: 'Verlauf', stop: 'Anhalten', emptyTitle: 'Was bauen wir?' }
    let answering = await renderToString(
      <Chat messages={thread} status="streaming" labels={words} onSend={() => {}} onStop={() => {}} />,
    )
    let ready = await renderToString(<Chat messages={thread} labels={words} onSend={() => {}} onStop={() => {}} />)
    let empty = await renderToString(<Chat messages={[]} labels={words} />)

    assert.equal(attributes(answering, 'slot:message-scroller-viewport').get('aria-label'), 'Verlauf')
    assert.ok(buttonNames(answering).includes('Anhalten'))
    assert.ok(!buttonNames(ready).includes('Anhalten'))
    assert.ok(text(empty).includes('Was bauen wir?'))
  })

  it('renders the actions disabled until the browser runs them, and a field that posts to its action', async () => {
    let html = await renderToString(
      <Chat messages={thread} action="/chat" suggestions={['Fix the build']} onRetry={() => {}} />,
    )
    let disabled = (name: string) =>
      tags(html, 'button')
        .filter((button) => button.attributes.get('aria-label') === name)
        .every((button) => button.attributes.has('disabled'))

    assert.ok(disabled('Edit'))
    assert.ok(disabled('Retry'))
    assert.ok(
      tags(html, 'button')
        .filter((button) => button.attributes.get('value') === 'Fix the build')[0]
        ?.attributes.has('disabled'),
    )
    assert.equal(attributes(html, 'form').get('action'), '/chat')
    let send = tags(html, 'button').find((button) => button.attributes.get('aria-label') === 'Send')
    assert.ok(send && !send.attributes.has('disabled'))
  })

  it('renders Stop disabled until the browser can call onStop', async () => {
    let html = await renderToString(<Chat messages={thread} status="streaming" onSend={() => {}} onStop={() => {}} />)

    let stop = tags(html, 'button').find((button) => button.attributes.get('aria-label') === 'Stop')
    assert.ok(stop, 'Stop shows while the agent answers')
    assert.ok(stop.attributes.has('disabled'))
  })

  it('keeps Send on for a field that only posts to its action, also while the agent answers', async () => {
    let html = await renderToString(<Chat messages={thread} status="streaming" action="/chat" />)
    let send = tags(html, 'button').find((button) => button.attributes.get('aria-label') === 'Send')

    assert.ok(send && !send.attributes.has('disabled'))
  })

  it('offers only Retry on a stopped reply without text, since it has nothing to copy or rate', async () => {
    let stoppedEarly: ChatMessage[] = [
      { id: 'q1', role: 'user', text: 'Fix the build' },
      { id: 'r1', role: 'assistant', text: '', stopped: true, rating: 'up' },
    ]
    let html = await renderToString(
      <Chat messages={stoppedEarly} onSend={() => {}} onRetry={() => {}} onRate={() => {}} />,
    )
    let reply = html.slice(html.indexOf('data-message-id="r1"'))

    assert.deepEqual(buttonNames(reply), ['Retry', 'Scroll to the latest message', 'Send'])
    assert.equal(slots(reply, 'chat-stopped').length, 1)
  })

  it('renders the demo empty, or with the thread it starts from', async () => {
    let empty = await renderToString(<ChatDemo />)
    let saved = await renderToString(<ChatDemo messages={thread.slice(0, 2)} title="Saved" />)

    assert.ok(text(empty).includes('New thread'))
    assert.ok(text(empty).includes('What should we build?'))
    assert.equal(slots(empty, 'suggestion').length, 3)
    assert.ok(text(saved).includes('Saved'))
    assert.deepEqual(
      slots(saved, 'message-scroller-item').map((item) => item.get('data-message-id')),
      ['q1', 'r1'],
    )
  })
})
