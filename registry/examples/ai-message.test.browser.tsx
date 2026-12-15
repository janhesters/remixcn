import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { button as buttonLook } from '../ui/button.tsx'
import { message } from '../ui/message.tsx'
import { aiMessage, AiMessageText, onAiMessageRate, onAiMessageRetry } from './ai-message.tsx'
import type { AiMessageRating } from './ai-message.tsx'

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
}

const action = buttonLook({ variant: 'ghost', size: 'icon-sm' })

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
    <div
      mix={[
        onAiMessageRate((event) => void handle.props.calls.ratings.push(event.rating)),
        onAiMessageRetry((event) => {
          handle.props.calls.retries.push(event.messageId)
          text = ''
          streaming = true
          void handle.update()
        }),
      ]}
    >
      <aiMessage.Context messageId="r1" text={text} streaming={streaming}>
        <div data-message-id="r1" mix={message({ from: 'assistant' })}>
          <div mix={aiMessage.content()}>
            <div mix={aiMessage.body()}>
              <AiMessageText text={text} />
            </div>
            <div mix={aiMessage.actions()}>
              <button aria-label="Copy" mix={[action, aiMessage.copy()]} />
              <button aria-label="Good response" mix={[action, aiMessage.rate('up')]} />
              <button aria-label="Bad response" mix={[action, aiMessage.rate('down')]} />
              <button aria-label="Retry" mix={[action, aiMessage.retry()]} />
            </div>
          </div>
        </div>
      </aiMessage.Context>
    </div>
  )
}

function setup(t: TestContext) {
  let calls: Calls = { ratings: [], retries: [] }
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
    let { act, calls, reply, chunk } = setup(t)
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
    assert.deepEqual(calls, { ratings: [], retries: [] })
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
