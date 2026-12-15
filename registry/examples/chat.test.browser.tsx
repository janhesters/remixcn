import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { ModelMenu } from '../../test/model-menu.tsx'
import { exampleProviders } from './model-selector.tsx'
import type { PromptInputMessage } from './prompt-input.tsx'
import { Chat, ChatDemo } from './chat.tsx'
import type { ChatMessage, ChatProps, ChatStatus } from './chat.tsx'

function mount(t: TestContext, node: RemixNode) {
  let container = document.createElement('div')
  container.style.setProperty('--spacing', '0.25rem')
  container.style.height = '32rem'
  document.body.append(container)

  let result = render(node, { container })
  t.after(() => {
    result.cleanup()
    container.remove()
  })
  return result
}

function wait(ms = 30) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function until(condition: () => boolean, ms = 5000) {
  let end = performance.now() + ms
  while (!condition()) {
    if (performance.now() > end) throw new Error('Timed out')
    await wait(20)
  }
}

function button(root: ParentNode, name: string) {
  let found = [...root.querySelectorAll('button')].find(
    (node) => node.getAttribute('aria-label') === name || node.textContent?.trim() === name,
  )
  if (!found) throw new Error(`No button "${name}"`)
  return found
}

function maybeButton(root: ParentNode, name: string) {
  return [...root.querySelectorAll('button')].find((node) => node.getAttribute('aria-label') === name)
}

function field(root: ParentNode) {
  let textarea = root.querySelector('textarea')
  assert.ok(textarea, 'no field')
  return textarea
}

function type(textarea: HTMLTextAreaElement, value: string) {
  textarea.focus()
  textarea.value = value
  textarea.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: value }))
}

function pick(root: ParentNode, names: string[]) {
  let input = root.querySelector<HTMLInputElement>('input[type="file"]')!
  let transfer = new DataTransfer()
  for (let name of names) transfer.items.add(new File([name], name, { type: 'text/plain' }))
  input.files = transfer.files
  input.dispatchEvent(new Event('change', { bubbles: true }))
}

function enter(target: Element) {
  target.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }))
}

interface Control {
  set: (change: { messages?: ChatMessage[]; status?: ChatStatus }) => Promise<void>
}

/** An owner that holds the messages and the status, as an app does with the AI SDK's useChat. */
function Owner(
  handle: Handle<{
    messages: ChatMessage[]
    status?: ChatStatus
    props?: Partial<ChatProps>
    control: (api: Control) => void
    children?: RemixNode
  }>,
) {
  let messages = handle.props.messages
  let status = handle.props.status ?? 'ready'
  handle.props.control({
    async set(change) {
      messages = change.messages ?? messages
      status = change.status ?? status
      await handle.update()
    },
  })

  return () => (
    <Chat messages={messages} status={status} {...handle.props.props}>
      {handle.props.children}
    </Chat>
  )
}

const thread: ChatMessage[] = [
  { id: 'q1', role: 'user', text: 'Where is the theme set up?' },
  { id: 'r1', role: 'assistant', text: 'In app/root.tsx.' },
]

async function setup(
  t: TestContext,
  {
    messages = thread,
    status,
    props,
    children,
  }: { messages?: ChatMessage[]; status?: ChatStatus; props?: Partial<ChatProps>; children?: RemixNode } = {},
) {
  let sent: PromptInputMessage[] = []
  let control: Control | undefined
  let result = mount(
    t,
    <Owner
      messages={messages}
      status={status}
      props={{ onSend: (message) => void sent.push(message), ...props }}
      control={(api) => (control = api)}
    >
      {children}
    </Owner>,
  )
  await wait()
  assert.ok(control)
  return { root: result.container, sent, control }
}

describe('Chat', () => {
  it('sends the typed text and the attached files through onSend, and empties the field', async (t) => {
    let { root, sent } = await setup(t)

    pick(root, ['notes.txt'])
    type(field(root), 'Summarize the notes')
    await wait()
    enter(field(root))
    await wait()

    assert.equal(sent.length, 1)
    assert.equal(sent[0]?.text, 'Summarize the notes')
    assert.deepEqual(
      sent[0]?.files.map((file) => file.name),
      ['notes.txt'],
    )
    assert.equal(field(root).value, '')
  })

  it('sends nothing while the agent answers, keeps the text, and says why', async (t) => {
    let { root, sent, control } = await setup(t, { status: 'streaming' })

    type(field(root), 'One more thing')
    await wait()
    assert.equal(button(root, 'Send').disabled, true, 'Send waits while the agent answers')
    enter(field(root))
    await wait()

    assert.equal(sent.length, 0)
    assert.equal(field(root).value, 'One more thing')
    assert.equal(
      root.querySelector('[data-slot="chat-notice"]')?.textContent,
      'The agent is still answering. Stop it, or send once it ends.',
    )

    await control.set({ status: 'ready' })
    assert.equal(root.querySelector('[data-slot="chat-notice"]')?.textContent, '')
    assert.equal(button(root, 'Send').disabled, false)
    enter(field(root))
    await wait()
    assert.deepEqual(
      sent.map((message) => message.text),
      ['One more thing'],
    )
  })

  it("sends a picked suggestion alone, with the field's controls but not its text or files, and focuses the field", async (t) => {
    let { root, sent } = await setup(t, {
      props: { suggestions: ['Fix the build', 'Add tests'] },
      children: <ModelMenu providers={exampleProviders} name="model" defaultValue="claude-sonnet-4-5" />,
    })

    pick(root, ['draft.txt'])
    type(field(root), 'A draft I keep')
    await wait()
    button(root, 'Add tests').click()
    await wait()

    assert.equal(sent.length, 1)
    assert.equal(sent[0]?.text, 'Add tests')
    assert.deepEqual(sent[0]?.files, [])
    assert.equal(sent[0]?.formData.get('text'), 'Add tests')
    assert.equal(sent[0]?.formData.get('model'), 'claude-sonnet-4-5')
    assert.equal(sent[0]?.formData.has('files'), false)
    assert.equal(field(root).value, 'A draft I keep')
    assert.equal(document.activeElement, field(root))
  })

  it('keeps the suggestions focusable but inert while the agent answers', async (t) => {
    let { root, sent } = await setup(t, { status: 'submitted', props: { suggestions: ['Fix the build'] } })
    let suggestion = button(root, 'Fix the build')

    suggestion.focus()
    suggestion.click()
    await wait()

    assert.equal(sent.length, 0)
    assert.equal(document.activeElement, suggestion)
    assert.equal(suggestion.getAttribute('aria-disabled'), 'true')
  })

  it('puts a question back in the field with Edit, ready to send, with the caret at its end', async (t) => {
    let edits: string[] = []
    let { root } = await setup(t, { props: { onEdit: (edit) => void edits.push(edit.messageId) } })

    button(root.querySelector('[data-message-id="q1"]')!, 'Edit').click()
    await wait()

    let textarea = field(root)
    assert.equal(textarea.value, 'Where is the theme set up?')
    assert.equal(document.activeElement, textarea)
    assert.equal(textarea.selectionStart, textarea.value.length)
    assert.equal(button(root, 'Send').disabled, false)
    assert.deepEqual(edits, ['q1'])
  })

  it('shows Stop while the agent answers, calls onStop, and hands the focus to the field', async (t) => {
    let stops = 0
    let { root, control } = await setup(t, {
      status: 'streaming',
      props: {
        onStop: () => {
          stops++
          void control.set({ status: 'ready' })
        },
      },
    })

    let stop = button(root, 'Stop')
    stop.focus()
    stop.click()
    await wait()

    assert.equal(stops, 1)
    assert.equal(maybeButton(root, 'Stop'), undefined)
    assert.equal(document.activeElement, field(root))
  })

  it('hands the focus from Stop to the field when the reply ends on its own', async (t) => {
    let { root, control } = await setup(t, { status: 'streaming', props: { onStop: () => {} } })

    button(root, 'Stop').focus()
    await control.set({ status: 'ready' })
    await wait()

    assert.equal(maybeButton(root, 'Stop'), undefined)
    assert.equal(document.activeElement, field(root))
  })

  it("keeps a streaming reply's row and its focus as chunks arrive, and marks only it busy", async (t) => {
    let { root, control } = await setup(t, {
      messages: [...thread, { id: 'q2', role: 'user', text: 'And the colors?' }],
      status: 'submitted',
      props: { onRetry: () => {}, onRate: () => {} },
    })

    assert.ok(root.querySelector('[data-slot="chat-pending"]'))
    let question = root.querySelector('[data-message-id="q2"]')
    let partial: ChatMessage = { id: 'r2', role: 'assistant', text: 'They are' }
    await control.set({
      messages: [...thread, { id: 'q2', role: 'user', text: 'And the colors?' }, partial],
      status: 'streaming',
    })
    assert.equal(root.querySelector('[data-slot="chat-pending"]'), null)

    let row = root.querySelector('[data-slot="message-scroller-item"][data-message-id="r2"]')
    let copy = button(row!, 'Copy')
    copy.focus()
    let bodies = () =>
      [...root.querySelectorAll('[data-slot="ai-message-body"]')].map((body) => body.getAttribute('aria-busy'))
    assert.deepEqual(bodies(), [null, 'true'])
    assert.equal(root.querySelector('[data-slot="message-scroller-content"]')?.getAttribute('aria-busy'), 'true')

    await control.set({
      messages: [
        ...thread,
        { id: 'q2', role: 'user', text: 'And the colors?' },
        { ...partial, text: 'They are tokens.' },
      ],
      status: 'ready',
    })

    assert.equal(root.querySelector('[data-slot="message-scroller-item"][data-message-id="r2"]'), row)
    assert.equal(root.querySelector('[data-message-id="q2"]'), question)
    assert.equal(document.activeElement, copy)
    assert.ok(row?.textContent?.includes('They are tokens.'))
    assert.deepEqual(bodies(), [null, null])
  })

  it("keeps an older reply's Retry focusable but inert while another reply streams", async (t) => {
    let retried: string[] = []
    let { root, control } = await setup(t, {
      messages: [
        ...thread,
        { id: 'q2', role: 'user', text: 'And the colors?' },
        { id: 'r2', role: 'assistant', text: 'They are' },
      ],
      status: 'streaming',
      props: { onRetry: (id) => void retried.push(id) },
    })

    let older = button(root.querySelector('[data-message-id="r1"]')!, 'Retry')
    older.focus()
    older.click()
    await wait()

    assert.deepEqual(retried, [])
    assert.equal(document.activeElement, older)
    assert.equal(older.getAttribute('aria-disabled'), 'true')

    await control.set({ status: 'ready' })
    older.click()
    await wait()
    assert.deepEqual(retried, ['r1'])
  })

  it('keeps a rating on its reply while that reply and the next one change their text', async (t) => {
    let rated: Array<[string | null, string]> = []
    let question: ChatMessage = { id: 'q2', role: 'user', text: 'And the colors?' }
    let { root, control } = await setup(t, {
      props: { onRate: (rating, id) => void rated.push([rating, id]), onRetry: () => {} },
    })
    let reply = () => root.querySelector('[data-slot="message-scroller-item"][data-message-id="r1"]')!
    let row = reply()

    button(row, 'Good response').click()
    await wait()
    assert.deepEqual(rated, [['up', 'r1']])

    await control.set({
      messages: [{ ...thread[0]! }, { ...thread[1]!, text: 'In app/root.tsx, beside the document.' }, question],
      status: 'submitted',
    })
    for (let text of ['They', 'They are tokens', 'They are tokens in app/theme.css.']) {
      await control.set({
        messages: [
          { ...thread[0]! },
          { ...thread[1]!, text: 'In app/root.tsx, beside the document.' },
          question,
          { id: 'r2', role: 'assistant', text },
        ],
        status: 'streaming',
      })
      assert.equal(reply(), row)
      assert.equal(button(row, 'Good response').getAttribute('aria-pressed'), 'true')
      assert.equal(
        button(root.querySelector('[data-message-id="r2"]')!, 'Good response').getAttribute('aria-pressed'),
        'false',
      )
    }
    await control.set({ status: 'ready' })

    assert.ok(row.textContent?.includes('beside the document'))
    assert.equal(button(row, 'Good response').getAttribute('aria-pressed'), 'true')
    assert.equal(button(row, 'Bad response').getAttribute('aria-pressed'), 'false')
    assert.deepEqual(rated, [['up', 'r1']])
  })

  it('shows the empty conversation until the first message, then the transcript', async (t) => {
    let { root, control } = await setup(t, { messages: [] })

    assert.ok(root.querySelector('[data-slot="empty"]'))
    assert.equal(root.querySelector('[data-slot="message-scroller"]'), null)

    await control.set({ messages: [{ id: 'q1', role: 'user', text: 'Hello' }], status: 'submitted' })
    await wait()

    assert.equal(root.querySelector('[data-slot="empty"]'), null)
    assert.ok(root.querySelector('[data-message-id="q1"]'))
    assert.ok(root.querySelector('[data-slot="chat-pending"]'))
  })
})

describe('ChatDemo', () => {
  it('waits, then streams a scripted reply into one row, and stops its timers when it leaves', async (t) => {
    let timers = new Set<number>()
    let originalSet = window.setTimeout
    let originalClear = window.clearTimeout
    window.setTimeout = ((callback: () => void, ms?: number) => {
      let id = originalSet(() => {
        timers.delete(id)
        callback()
      }, ms)
      timers.add(id)
      return id
    }) as typeof setTimeout
    window.clearTimeout = ((id: number) => {
      timers.delete(id)
      originalClear(id)
    }) as typeof clearTimeout
    t.after(() => {
      window.setTimeout = originalSet
      window.clearTimeout = originalClear
    })

    let container = document.createElement('div')
    container.style.setProperty('--spacing', '0.25rem')
    container.style.height = '32rem'
    document.body.append(container)
    t.after(() => container.remove())
    let result = render(<ChatDemo />, { container })

    await wait()
    button(container, 'Add a dark mode toggle to the settings page.').click()
    await wait()
    assert.equal(container.querySelector('[data-slot="chat"]')?.getAttribute('data-status'), 'submitted')
    await wait(700)
    let chat = container.querySelector('[data-slot="chat"]')
    assert.equal(chat?.getAttribute('data-status'), 'streaming')
    let row = container.querySelector('[data-message-id="turn-1-reply"]')
    assert.ok(row)
    await wait(100)
    assert.equal(container.querySelector('[data-message-id="turn-1-reply"]'), row)

    assert.ok([...timers].length > 0, 'the stream runs on a timer')
    result.cleanup()
    await wait()
    assert.equal([...timers].length, 0, 'leaving the page stops the stream')
  })

  it('marks a stopped reply, streams it again on Retry, and starts over on Reset', async (t) => {
    let result = mount(t, <ChatDemo />)
    let root = result.container
    await wait()

    type(field(root), 'Something the script does not know')
    await wait()
    enter(field(root))
    await wait(700)
    button(root, 'Stop').click()
    await wait()

    let reply = root.querySelector('[data-message-id="turn-1-reply"]')!
    assert.ok(reply.querySelector('[data-slot="chat-stopped"]'))
    let stoppedText = reply.textContent ?? ''
    assert.equal(document.activeElement, field(root))

    let retry = button(reply, 'Retry')
    retry.focus()
    retry.click()
    await wait()
    assert.equal(reply.querySelector('[data-slot="chat-stopped"]'), null)
    assert.equal(document.activeElement, retry)
    await until(() => root.querySelector('[data-slot="chat"][data-status="ready"]') !== null)
    assert.ok((reply.textContent ?? '').length > stoppedText.length)
    assert.ok(reply.textContent?.includes('press Reset to start over'))

    button(root, 'Reset').click()
    await wait()
    assert.ok(root.querySelector('[data-slot="empty"]'))
  })

  it('reads a retried reply once it is done, and restores a saved thread quietly at its end when Reset cancels a retry', async (t) => {
    let paragraph = 'The scroller keeps the reader at the end while a reply arrives, and pauses once they scroll back. '
    let saved: ChatMessage[] = [
      { id: 'saved-1', role: 'user', text: 'How does following work?' },
      { id: 'saved-2', role: 'assistant', text: paragraph.repeat(12) },
      { id: 'saved-3', role: 'user', text: 'And when a reply is stopped?' },
      { id: 'saved-4', role: 'assistant', text: `Saved answer. ${paragraph.repeat(12)}` },
    ]
    let result = mount(t, <ChatDemo messages={saved} />)
    let root = result.container
    let viewport = () => root.querySelector<HTMLElement>('[data-slot="message-scroller-viewport"]')!
    let reply = () => root.querySelector('[data-message-id="saved-4"]')!
    let atEnd = () => {
      let { scrollTop, scrollHeight, clientHeight } = viewport()
      return Math.abs(scrollHeight - clientHeight - scrollTop) <= 2
    }
    await until(() => viewport().scrollHeight > viewport().clientHeight && atEnd())

    let heard: string[] = []
    let observer = new MutationObserver((records) => {
      for (let record of records) {
        let region = (record.target instanceof Element ? record.target : record.target.parentElement)?.closest(
          '[data-slot="message-scroller-status"]',
        )
        if (region?.textContent) heard.push(region.textContent)
      }
    })
    observer.observe(root, { childList: true, characterData: true, subtree: true })
    t.after(() => observer.disconnect())

    // Reset while a retry streams: the saved thread comes back at its end, and nothing is read.
    viewport().scrollTop = 0
    button(reply(), 'Retry').click()
    await until(() => root.querySelector('[data-slot="chat"][data-status="streaming"]') !== null)
    await wait(100)
    button(root, 'Reset').click()
    await until(() => root.querySelector('[data-slot="chat"][data-status="ready"]') !== null)
    await until(() => atEnd())
    await wait(300)
    assert.ok(reply().textContent?.includes('Saved answer.'))
    assert.deepEqual(heard, [])

    // A retry that finishes is read once.
    button(reply(), 'Retry').click()
    await until(() => root.querySelector('[data-slot="chat"][data-status="streaming"]') !== null)
    await until(() => root.querySelector('[data-slot="chat"][data-status="ready"]') !== null)
    await wait(300)
    let [read, ...more] = heard as string[]
    assert.deepEqual(more, [])
    assert.ok(read?.includes("This demo only knows the suggested questions, so it can't answer that one."), read)
    assert.equal(read.includes('Saved answer.'), false)
  })
})
