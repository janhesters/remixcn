import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slots, tags, text } from '../../test/html.ts'

import { AiMessageCustomContent, AiMessageDemo, AiMessageText, splitMessageText } from './ai-message.tsx'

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

  it('renders text escaped and fenced code in a Code Block named by its language', async () => {
    let html = await renderToString(
      <AiMessageText
        text={'Why does <script>alert(1)</script> show?\n\n```bash\nremixcn add dialog\n```\n\n```\nplain\n```'}
        labels={{ code: 'Quelltext', copyCode: 'Code kopieren' }}
      />,
    )

    assert.equal(tags(html, 'script').length, 0)
    assert.ok(html.includes('Why does &lt;script&gt;alert(1)&lt;/script&gt; show?'))
    assert.equal(slots(html, 'ai-message-text').length, 1)
    assert.deepEqual(
      slots(html, 'ai-message-code').map((block) => block.get('data-language')),
      ['bash', undefined],
    )
    assert.equal(
      text(withoutScripts(html)),
      'Why does <script>alert(1)</script> show?bashremixcn add dialogQuelltextplain',
    )
    assert.deepEqual(buttonNames(html), ['Code kopieren', 'Code kopieren'])
  })

  it("renders the person's message as an end Bubble and the reply at the start, each with its named actions", async () => {
    let html = await renderToString(<AiMessageDemo />)

    assert.deepEqual(
      slots(html, 'message').map((turn) => [turn.get('data-from'), turn.get('data-align')]),
      [
        ['user', 'end'],
        ['assistant', 'start'],
      ],
    )
    assert.equal(attributes(html, 'slot:bubble').get('data-align'), 'end')
    assert.deepEqual(buttonNames(html), [
      'Copy',
      'Edit',
      'Copy code',
      'Copy',
      'Good response',
      'Bad response',
      'Retry',
      'Send',
    ])
  })

  it('renders the examples as readable HTML before the browser runs them', async () => {
    let demo = text(withoutScripts(await renderToString(<AiMessageDemo />)))
    let custom = text(withoutScripts(await renderToString(<AiMessageCustomContent />)))

    assert.ok(demo.includes('How do I add a settings dialog?'), demo)
    assert.ok(demo.includes('Mix dialog.trigger() into the gear button'), demo)
    assert.ok(custom.includes('Release 2.4 adds three things:'), custom)
  })
})
