import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { AiMessage } from './ai-message.tsx'
import type { AiMessageEdit, AiMessageRating } from './ai-message.tsx'

function mount(t: TestContext, node: RemixNode) {
  let container = document.createElement('div')
  container.style.setProperty('--spacing', '0.25rem')
  document.body.append(container)

  let result = render(node, { container })
  t.after(result.cleanup)
  return result
}

function button(root: ParentNode, name: string) {
  let found = [...root.querySelectorAll('button')].find((node) => node.getAttribute('aria-label') === name)
  if (!found) throw new Error(`No button "${name}"`)
  return found
}

/** What the Code Block copy buttons last said, from the one live region they share. */
function copyStatus() {
  return document.querySelector('[role="status"][data-slot="copy-status"]')?.textContent
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(resolve))
}

interface Calls {
  ratings: Array<AiMessageRating | null>
  retries: string[]
  edits: AiMessageEdit[]
}

/** An owner that streams a reply into one message from the test, as a chat does from its transport. */
function Owner(
  handle: Handle<{ calls: Calls; control: (api: { chunk: (text: string) => void; end: () => void }) => void }>,
) {
  let text = 'Install'
  let streaming = true
  handle.props.control({
    chunk(next) {
      text += next
      void handle.update()
    },
    end() {
      streaming = false
      void handle.update()
    },
  })

  return () => (
    <div>
      <AiMessage
        messageId="q1"
        from="user"
        text="How do I add a dialog?"
        onEdit={(edit) => handle.props.calls.edits.push(edit)}
      />
      <AiMessage
        messageId="r1"
        from="assistant"
        text={text}
        streaming={streaming}
        onRate={(rating) => handle.props.calls.ratings.push(rating)}
        onRetry={(id) => {
          handle.props.calls.retries.push(id)
          text = ''
          streaming = true
          void handle.update()
        }}
      />
    </div>
  )
}

function setup(t: TestContext) {
  let calls: Calls = { ratings: [], retries: [], edits: [] }
  let api: { chunk: (text: string) => void; end: () => void } = { chunk: () => {}, end: () => {} }
  let result = mount(
    t,
    <Owner
      calls={calls}
      control={(control) => {
        api = control
      }}
    />,
  )
  let reply = () => result.container.querySelector('[data-message-id="r1"]') as HTMLElement
  return { ...result, calls, reply, chunk: (text: string) => api.chunk(text), end: () => api.end() }
}

function stubClipboard(t: TestContext) {
  let written: string[] = []
  let original = Object.getOwnPropertyDescriptor(navigator, 'clipboard')
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText: (value: string) => (written.push(value), Promise.resolve()) },
  })
  t.after(() => {
    if (original) Object.defineProperty(navigator, 'clipboard', original)
    else delete (navigator as { clipboard?: unknown }).clipboard
  })
  return written
}

function refuseClipboard(t: TestContext) {
  let original = Object.getOwnPropertyDescriptor(navigator, 'clipboard')
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText: () => Promise.reject(new DOMException('Write permission denied.', 'NotAllowedError')) },
  })
  t.after(() => {
    if (original) Object.defineProperty(navigator, 'clipboard', original)
    else delete (navigator as { clipboard?: unknown }).clipboard
  })
}

function settle() {
  return new Promise((resolve) => setTimeout(resolve, 0))
}

describe('AI Message in the browser', () => {
  it('keeps the reply, its actions and the focus in place while chunks stream in, with ratings and Retry waiting', async (t) => {
    let { container, act, calls, reply, chunk } = setup(t)
    await act(() => nextFrame())

    let message = reply()
    let retry = button(message, 'Retry')
    let good = button(message, 'Good response')
    retry.focus()
    assert.equal(good.getAttribute('aria-disabled'), 'true')
    assert.equal(message.querySelector('[data-slot="ai-message-body"]')?.getAttribute('aria-busy'), 'true')

    await act(() => {
      good.click()
      retry.click()
    })
    await act(() => chunk(' Dialog, then open it.'))
    await act(() => chunk('\n\n```bash\nremixcn add'))

    assert.equal(reply(), message)
    assert.equal(button(message, 'Retry'), retry)
    assert.equal(document.activeElement, retry)
    assert.equal(message.querySelector('[data-slot="ai-message-text"]')?.textContent, 'Install Dialog, then open it.')
    assert.equal(message.querySelector('[data-slot="ai-message-code"] pre')?.textContent?.trim(), 'remixcn add')
    assert.deepEqual(calls, { ratings: [], retries: [], edits: [] })
    assert.equal(container.querySelectorAll('[data-message-id]').length, 2)
  })

  it('rates a finished reply as a toggle, keeps the rating through later renders, and clears it for a retried reply', async (t) => {
    let { act, calls, reply, chunk, end } = setup(t)
    await act(() => end())
    await act(() => nextFrame())

    let good = button(reply(), 'Good response')
    let bad = button(reply(), 'Bad response')
    assert.equal(reply().querySelector('[data-slot="ai-message-body"]')?.hasAttribute('aria-busy'), false)

    await act(() => good.click())
    assert.equal(good.getAttribute('aria-pressed'), 'true')
    await act(() => bad.click())
    assert.equal(good.getAttribute('aria-pressed'), 'false')
    assert.equal(bad.getAttribute('aria-pressed'), 'true')
    await act(() => chunk('.'))
    assert.equal(bad.getAttribute('aria-pressed'), 'true')
    await act(() => bad.click())
    assert.equal(bad.getAttribute('aria-pressed'), 'false')
    await act(() => good.click())

    await act(() => button(reply(), 'Retry').click())

    assert.deepEqual(calls.ratings, ['up', 'down', null, 'up'])
    assert.deepEqual(calls.retries, ['r1'])
    assert.equal(good.getAttribute('aria-pressed'), 'false')
    assert.equal(button(reply(), 'Retry').getAttribute('aria-disabled'), 'true')
  })

  it('holds Retry, focusable, with retryDisabled, and keeps the ratings', async (t) => {
    let retries: string[] = []
    let ratings: Array<AiMessageRating | null> = []
    let { container, act } = mount(
      t,
      <AiMessage
        messageId="r1"
        from="assistant"
        text="Done."
        retryDisabled
        onRetry={(id) => void retries.push(id)}
        onRate={(rating) => void ratings.push(rating)}
      />,
    )
    await act(() => nextFrame())

    let retry = button(container, 'Retry')
    retry.focus()
    await act(() => retry.click())
    await act(() => button(container, 'Good response').click())

    assert.equal(retry.getAttribute('aria-disabled'), 'true')
    assert.equal(document.activeElement, retry)
    assert.deepEqual(retries, [])
    assert.deepEqual(ratings, ['up'])
  })

  it('follows a rating its owner holds', async (t) => {
    let set: (rating: AiMessageRating | null) => void = () => {}
    function Held(handle: Handle) {
      let rating: AiMessageRating | null = 'down'
      set = (next) => {
        rating = next
        void handle.update()
      }
      return () => <AiMessage messageId="r1" from="assistant" text="Done." rating={rating} onRate={() => {}} />
    }
    let { container, act } = mount(t, <Held />)
    await act(() => nextFrame())

    let good = button(container, 'Good response')
    let bad = button(container, 'Bad response')
    assert.equal(bad.getAttribute('aria-pressed'), 'true')
    // The owner decides: a press it ignores changes nothing.
    await act(() => good.click())
    assert.equal(good.getAttribute('aria-pressed'), 'false')
    await act(() => set('up'))
    assert.equal(good.getAttribute('aria-pressed'), 'true')
    assert.equal(bad.getAttribute('aria-pressed'), 'false')
  })

  it("hands the person's message to Edit, and copies the text with feedback", async (t) => {
    let written = stubClipboard(t)
    let { container, act, calls } = setup(t)
    await act(() => nextFrame())
    let question = container.querySelector('[data-message-id="q1"]') as HTMLElement

    await act(() => button(question, 'Edit').click())
    await act(() => button(question, 'Copy').click())
    await act(() => settle())

    assert.deepEqual(calls.edits, [{ messageId: 'q1', text: 'How do I add a dialog?' }])
    assert.deepEqual(written, ['How do I add a dialog?'])
    assert.ok(question.querySelector('[aria-label="Copied"]'))
    assert.equal(copyStatus(), 'Copied')
  })

  it("clears a refused copy's feedback when Retry starts the next reply", async (t) => {
    refuseClipboard(t)
    let { act, reply, end } = setup(t)
    await act(() => end())
    await act(() => nextFrame())

    let footer = reply().querySelector('[data-slot="message-footer"]') as HTMLElement
    await act(() => button(footer, 'Copy').click())
    await act(() => settle())
    assert.equal(copyStatus(), "Couldn't copy")

    await act(() => button(footer, 'Retry').click())
    await act(() => settle())

    assert.equal(copyStatus(), '')
    assert.ok(footer.querySelector('[aria-label="Copy"]'))
    assert.equal(footer.querySelector('[data-copy-failed]'), null)
  })

  it('keeps the feedback of a copy while chunks arrive, in the reply and in its open code, and copies the newer text next time', async (t) => {
    let written = stubClipboard(t)
    let { act, reply, chunk } = setup(t)
    await act(() => chunk('\n\n```bash\nremixcn'))
    await act(() => nextFrame())

    let message = reply()
    let footer = message.querySelector('[data-slot="message-footer"]') as HTMLElement
    let code = message.querySelector('[data-slot="ai-message-code"]') as HTMLElement
    await act(() => button(footer, 'Copy').click())
    await act(() => button(code, 'Copy code').click())
    await act(() => settle())
    await act(() => chunk(' add'))
    await act(() => chunk(' dialog'))

    assert.deepEqual(written, ['Install\n\n```bash\nremixcn', 'remixcn'])
    assert.equal(copyStatus(), 'Copied')
    assert.ok(footer.querySelector('[aria-label="Copied"]'))
    assert.ok(code.querySelector('[data-slot="code-block-copy-button"][data-copied]'))

    await act(() => button(footer, 'Copied').click())
    await act(() => settle())
    assert.equal(written.at(-1), 'Install\n\n```bash\nremixcn add dialog')
    assert.equal(copyStatus(), 'Copied')
  })
})
