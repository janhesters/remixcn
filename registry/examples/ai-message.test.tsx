import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slots, tags, text } from '../../test/html.ts'

import { AiMessage, AiMessageCustomContent, AiMessageDemo, splitMessageText } from './ai-message.tsx'

const withoutScripts = (html: string) => html.replace(/<script[\s\S]*?<\/script>/g, '')
const buttonNames = (html: string) => tags(html, 'button').map((button) => button.attributes.get('aria-label'))

describe('AI Message', () => {
  it('splits text into paragraphs at blank lines and fenced code with its language', () => {
    let blocks = splitMessageText(
      'Install Dialog.\nThen open it.\r\n\r\n```bash\nremixcn add dialog\n\n# done\n```\n\nEsc closes it.',
    )

    assert.deepEqual(blocks, [
      { kind: 'text', text: 'Install Dialog.\nThen open it.' },
      { kind: 'code', code: 'remixcn add dialog\n\n# done', language: 'bash', closed: true },
      { kind: 'text', text: 'Esc closes it.' },
    ])
  })

  it('runs a fence that has not closed yet, as while a reply streams, to the end of the text', () => {
    assert.deepEqual(splitMessageText('Run this:\n~~~~\nbun test\n~~~\n'), [
      { kind: 'text', text: 'Run this:' },
      { kind: 'code', code: 'bun test\n~~~\n', language: undefined, closed: false },
    ])
    assert.deepEqual(splitMessageText('```ts\nlet a = 1\n````'), [
      { kind: 'code', code: 'let a = 1', language: 'ts', closed: true },
    ])
    assert.deepEqual(splitMessageText(''), [])
  })

  it("renders the person's message as an end Bubble with Copy and Edit, and its text as escaped text", async () => {
    let html = await renderToString(
      <AiMessage messageId="m1" from="user" text={'Why does <script>alert(1)</script> show?'} onEdit={() => {}} />,
    )
    let message = attributes(html, 'slot:message')

    assert.equal(message.get('data-align'), 'end')
    assert.equal(message.get('data-from'), 'user')
    assert.equal(attributes(html, 'slot:bubble').get('data-align'), 'end')
    assert.ok(html.includes('Why does &lt;script&gt;alert(1)&lt;/script&gt; show?'))
    assert.equal(tags(html, 'script').length, 0)
    assert.deepEqual(buttonNames(html), ['Copy', 'Edit'])
  })

  it("renders a reply's text with its fenced code in a Code Block, and shows only the actions it has callbacks for", async () => {
    let reply = 'Install Dialog.\n\n```bash\nremixcn add dialog\n```'
    let bare = await renderToString(<AiMessage messageId="r1" from="assistant" text={reply} copy={false} />)
    let full = await renderToString(
      <AiMessage messageId="r1" from="assistant" text={reply} onRate={() => {}} onRetry={() => {}} />,
    )

    assert.equal(attributes(bare, 'slot:message').get('data-align'), 'start')
    assert.equal(slots(bare, 'ai-message-text').length, 1)
    assert.equal(attributes(bare, 'slot:ai-message-code').get('data-language'), 'bash')
    assert.equal(text(withoutScripts(bare)), 'Install Dialog.bashremixcn add dialog')
    assert.deepEqual(buttonNames(bare), ['Copy code'])
    assert.equal(slots(bare, 'message-footer').length, 0)
    assert.deepEqual(buttonNames(full), ['Copy code', 'Copy', 'Good response', 'Bad response', 'Retry'])
    assert.deepEqual(
      tags(full, 'button').map((button) => button.attributes.get('aria-pressed')),
      [undefined, undefined, 'false', 'false', undefined],
    )
  })

  it('renders your own content in place of the text, and marks a streaming reply busy with its actions waiting', async () => {
    let html = await renderToString(
      <AiMessage
        messageId="r1"
        from="assistant"
        text="Plain"
        streaming
        rating="up"
        onRate={() => {}}
        onRetry={() => {}}
      >
        <p>
          <strong>Rich</strong> reply
        </p>
      </AiMessage>,
    )
    let body = attributes(html, 'slot:ai-message-body')

    assert.equal(body.get('aria-busy'), 'true')
    assert.equal(attributes(html, 'slot:message').get('data-streaming'), '')
    assert.equal(slots(html, 'ai-message-text').length, 0)
    assert.ok(text(withoutScripts(html)).startsWith('Rich reply'))
    // Buttons run in the browser: until then each is disabled natively.
    assert.deepEqual(
      tags(html, 'button').map((button) => [button.attributes.get('aria-label'), button.attributes.has('disabled')]),
      [
        ['Copy', true],
        ['Good response', true],
        ['Bad response', true],
        ['Retry', true],
      ],
    )
    assert.equal(tags(html, 'button')[1]?.attributes.get('aria-pressed'), 'true')
  })

  it('shows no ratings to press for a rating without onRate, as AI Elements renders an action only with its handler', async () => {
    let html = await renderToString(<AiMessage messageId="r1" from="assistant" text="Done." rating="up" />)

    assert.deepEqual(buttonNames(html), ['Copy'])
    assert.equal(html.includes('aria-pressed'), false)
  })

  it('takes translated labels', async () => {
    let html = await renderToString(
      <AiMessage
        messageId="r1"
        from="assistant"
        text="Hallo"
        onRetry={() => {}}
        labels={{ copy: 'Kopieren', retry: 'Erneut versuchen' }}
      />,
    )

    assert.deepEqual(buttonNames(html), ['Kopieren', 'Erneut versuchen'])
  })

  it('renders the examples as readable HTML before the browser runs them', async () => {
    let demo = text(withoutScripts(await renderToString(<AiMessageDemo />)))
    let custom = text(withoutScripts(await renderToString(<AiMessageCustomContent />)))

    assert.ok(demo.includes('How do I add a settings dialog?'), demo)
    assert.ok(demo.includes('Mix dialog.trigger() into the gear button'), demo)
    assert.ok(custom.includes('Release 2.4 adds three things:'), custom)
  })
})
