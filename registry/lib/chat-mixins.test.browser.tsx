import { on } from 'remix/component'
import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { aiMessage, onAiMessageRetry } from './ai-message-mixins.tsx'
import { chat, onChatSend, onChatStop } from './chat-mixins.tsx'
import type { ChatSendEvent, ChatStatus } from './chat-mixins.tsx'
import { promptInput } from './prompt-input-mixins.ts'
import { suggestion, suggestions } from './suggestion-mixins.tsx'

const settle = () => new Promise((resolve) => setTimeout(resolve, 0))

interface Options {
  status?: ChatStatus
  /** Handles each message, or leaves it to the browser. */
  send?: (event: ChatSendEvent) => void
  stop?: () => void
  /** Whether the composer shows Stop. */
  stopping?: boolean
  retried?: string[]
  /** Whether the paragraph under the field is the notice. */
  noticed?: boolean
  /** Hears Retry on the element with chat() itself, before and after it. */
  heardOnHost?: string[]
  /** Whether the suggestion is a submit button with a name. */
  submitting?: boolean
}

/** A conversation on plain elements: one reply with Retry, a suggestion, and a field with a model and files. */
const conversation = ({ send, stop, stopping = false, noticed = true, heardOnHost, submitting = false }: Options) => (
  <div
    mix={[
      heardOnHost ? onAiMessageRetry((event) => void heardOnHost.push(`before ${event.messageId}`)) : undefined,
      chat(),
      heardOnHost ? onAiMessageRetry((event) => void heardOnHost.push(`after ${event.messageId}`)) : undefined,
      send ? onChatSend(send) : undefined,
      onChatStop(() => stop?.()),
    ]}
  >
    <div mix={chat.thread()}>
      <aiMessage.Context messageId="r1" text="Hello">
        <p>Hello</p>
        <button key="retry" aria-label="Retry" mix={aiMessage.retry()} />
      </aiMessage.Context>
      <aiMessage.Context messageId="q1" text="Fix the build">
        <button key="edit" aria-label="Edit" mix={aiMessage.edit()} />
      </aiMessage.Context>
    </div>
    <div mix={chat.composer()}>
      <div mix={suggestions()}>
        <button
          key="suggestion"
          type={submitting ? 'submit' : undefined}
          name={submitting ? 'prompt' : undefined}
          form={submitting ? 'composer' : undefined}
          mix={suggestion('Add tests')}
        >
          Add tests
        </button>
      </div>
      <promptInput.Context>
        <form id="composer" mix={promptInput()}>
          <input type="hidden" name="model" value="fast" />
          <textarea name="text" aria-label="Message" mix={[promptInput.textarea(), chat.field()]} />
          <input type="file" name="files" multiple aria-label="Attach files" mix={promptInput.files()} />
          {stopping ? <button key="stop" aria-label="Stop" mix={chat.stop()} /> : null}
          <button key="send" type="submit" aria-label="Send" mix={[promptInput.submit(), chat.send()]} />
        </form>
      </promptInput.Context>
      <p id="notice" mix={noticed ? chat.notice('The agent is still answering.') : undefined} />
    </div>
  </div>
)

/** The conversation in its Context, with a listener for Retry and a page that keeps each post and cancels it. */
const within = (status: ChatStatus, retried: string[], posted: boolean[]) => (element: RemixNode) => (
  <div
    mix={[
      onAiMessageRetry((event) => void retried.push(event.messageId)),
      on<HTMLDivElement, 'submit'>('submit', (event) => {
        posted.push(!event.defaultPrevented)
        event.preventDefault()
      }),
    ]}
  >
    <chat.Context status={status}>{element}</chat.Context>
  </div>
)

async function mountChat(t: TestContext, options: Options = {}) {
  let posted: boolean[] = []
  let retried = options.retried ?? []
  let mount = await mountMixins(t, conversation(options), {
    within: within(options.status ?? 'ready', retried, posted),
  })
  await mount.act(settle)
  let query = <Node extends Element>(selector: string) => mount.container.querySelector<Node>(selector)!
  let field = () => query<HTMLTextAreaElement>('textarea')

  return {
    mount,
    posted,
    field,
    query,
    button: (name: string) => query<HTMLButtonElement>(`button[aria-label="${name}"]`),
    notice: () => query('#notice').textContent,
    async type(text: string) {
      await mount.act(() => {
        field().value = text
        field().dispatchEvent(new Event('input', { bubbles: true }))
      })
      await mount.act(settle)
    },
    async attach(...names: string[]) {
      let input = query<HTMLInputElement>('input[type="file"]')
      let transfer = new DataTransfer()
      for (let name of names) transfer.items.add(new File(['x'], name))
      await mount.act(() => {
        input.files = transfer.files
        input.dispatchEvent(new Event('change', { bubbles: true }))
      })
      await mount.act(settle)
    },
    async submit() {
      await mount.act(() => query<HTMLFormElement>('form').requestSubmit())
      await mount.act(settle)
    },
    async press(name: string) {
      await mount.act(() => query<HTMLButtonElement>(name).click())
      await mount.act(settle)
    },
    rerender: (status: ChatStatus, next: Options = {}) =>
      mount.update({ element: conversation({ ...options, ...next }), within: within(status, retried, posted) }),
  }
}

describe('chat() on plain elements', () => {
  it('announces a sent message with its text, files and form data, and empties the field once you clear it', async (t) => {
    let heard: Array<{ text: string; files: string[]; model: FormDataEntryValue | null }> = []
    let ui = await mountChat(t, {
      send(event) {
        event.preventDefault()
        heard.push({
          text: event.text,
          files: event.files.map((file) => file.name),
          model: event.formData().get('model'),
        })
        event.clear()
      },
    })

    await ui.type('Fix the build')
    await ui.attach('report.pdf')
    await ui.submit()

    assert.deepEqual(heard, [{ text: 'Fix the build', files: ['report.pdf'], model: 'fast' }])
    assert.deepEqual(ui.posted, [false])
    assert.equal(ui.field().value, '')
  })

  it('leaves a message nobody handles to the browser, which posts the form', async (t) => {
    let heard = 0
    let ui = await mountChat(t, { send: () => void heard++ })

    await ui.type('Fix the build')
    await ui.submit()

    assert.equal(heard, 1)
    assert.deepEqual(ui.posted, [true])
  })

  it('sends nothing while the agent answers, keeps the text, turns Send off, and says why until it ends', async (t) => {
    let heard = 0
    let ui = await mountChat(t, { status: 'streaming', send: (event) => void (heard++, event.preventDefault()) })

    assert.equal(ui.button('Send').disabled, true)
    await ui.type('Fix the build')
    assert.equal(ui.button('Send').disabled, true)
    await ui.submit()

    assert.equal(heard, 0)
    assert.deepEqual(ui.posted, [false])
    assert.equal(ui.field().value, 'Fix the build')
    assert.equal(ui.notice(), 'The agent is still answering.')

    await ui.rerender('ready')
    await ui.mount.act(settle)
    assert.equal(ui.notice(), '')
    assert.equal(ui.button('Send').disabled, false)
  })

  it("sends a picked suggestion alone, with the form's other controls, keeps the draft, and focuses the field", async (t) => {
    let heard: Array<[string, string[], string[]]> = []
    let ui = await mountChat(t, {
      send(event) {
        event.preventDefault()
        let data = event.formData()
        heard.push([event.text, event.files.map((file) => file.name), [...data.keys()]])
        assert.equal(data.get('text'), 'Add tests')
      },
    })
    await ui.type('My draft')
    await ui.attach('notes.txt')

    await ui.press('[data-slot="suggestion"]')

    assert.deepEqual(heard, [['Add tests', [], ['model', 'text']]])
    assert.equal(ui.field().value, 'My draft')
    assert.equal(document.activeElement, ui.field())
  })

  for (let submitting of [false, true]) {
    it(`sends a ${submitting ? 'submit' : 'plain'} suggestion nobody handles only as the event: nothing posts, and the draft stays`, async (t) => {
      let heard: string[] = []
      let ui = await mountChat(t, {
        submitting,
        send: (event) => void heard.push(`${event.text} ${event.formData().get('text')}`),
      })
      await ui.type('My draft')

      await ui.press('[data-slot="suggestion"]')

      assert.deepEqual(heard, ['Add tests Add tests'])
      assert.deepEqual(ui.posted, [])
      assert.equal(ui.field().value, 'My draft')
    })
  }

  it('sends no suggestion while the agent answers', async (t) => {
    let heard = 0
    let ui = await mountChat(t, { status: 'submitted', send: () => void heard++ })

    await ui.press('[data-slot="suggestion"]')

    assert.equal(heard, 0)
  })

  it('puts an edited question back in the field, ready to send, with the caret at its end', async (t) => {
    let ui = await mountChat(t)

    await ui.press('button[aria-label="Edit"]')

    assert.equal(ui.field().value, 'Fix the build')
    assert.equal(document.activeElement, ui.field())
    assert.equal(ui.field().selectionStart, 'Fix the build'.length)
    assert.equal(ui.button('Send').disabled, false)
  })

  it('holds every Retry while the agent answers, and lets it through once it is ready', async (t) => {
    let retried: string[] = []
    let ui = await mountChat(t, { status: 'streaming', retried })

    await ui.press('button[aria-label="Retry"]')
    assert.deepEqual(retried, [])

    await ui.rerender('ready')
    await ui.press('button[aria-label="Retry"]')
    assert.deepEqual(retried, ['r1'])
  })

  it('holds Retry from listeners on the element with chat() itself, before or after it, while the agent answers', async (t) => {
    let heardOnHost: string[] = []
    let ui = await mountChat(t, { status: 'streaming', heardOnHost })

    await ui.press('button[aria-label="Retry"]')
    assert.deepEqual(heardOnHost, [])

    await ui.rerender('ready')
    await ui.press('button[aria-label="Retry"]')
    assert.deepEqual(heardOnHost, ['before r1', 'after r1'])
  })
})

describe('chat.stop() on a plain button', () => {
  it('announces each press and hands the focus to the field', async (t) => {
    let stops = 0
    let ui = await mountChat(t, { status: 'streaming', stopping: true, stop: () => void stops++ })

    assert.equal(ui.button('Stop').disabled, false)
    assert.equal(ui.button('Stop').type, 'button')
    ui.button('Stop').focus()
    await ui.press('button[aria-label="Stop"]')

    assert.equal(stops, 1)
    assert.equal(document.activeElement, ui.field())
  })

  it('gives the field the focus when it leaves with the reply, and leaves focus elsewhere alone', async (t) => {
    let ui = await mountChat(t, { status: 'streaming', stopping: true })
    ui.button('Stop').focus()

    await ui.rerender('ready', { stopping: false })
    await ui.mount.act(settle)
    assert.equal(document.activeElement, ui.field())

    await ui.rerender('streaming', { stopping: true })
    ui.button('Retry').focus()
    await ui.rerender('ready', { stopping: false })
    await ui.mount.act(settle)
    assert.equal(document.activeElement, ui.button('Retry'))
  })
})

describe('chat.notice() on a plain paragraph', () => {
  it('is a status, and takes its words with it when it comes off', async (t) => {
    let ui = await mountChat(t, { status: 'streaming', send: (event) => event.preventDefault() })
    await ui.type('Fix the build')
    await ui.submit()
    assert.equal(ui.query('#notice').getAttribute('role'), 'status')
    assert.equal(ui.notice(), 'The agent is still answering.')

    await ui.rerender('streaming', { noticed: false })
    await ui.mount.act(settle)
    assert.equal(ui.notice(), '')
    assert.equal(ui.query('#notice').getAttribute('role'), null)
  })
})
