import { ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { ModelMenu } from '../../test/model-menu.tsx'
import { exampleProviders } from './model-selector.tsx'
import { PromptInput } from './prompt-input.tsx'
import type { PromptInputMessage, PromptInputProps } from './prompt-input.tsx'

function wait(ms = 30) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function mount(t: TestContext, node: RemixNode) {
  let container = document.createElement('div')
  document.body.append(container)
  let result = render(node, { container })
  t.after(() => {
    result.cleanup()
    container.remove()
  })
  return result
}

function parts(container: ParentNode) {
  let form = container.querySelector('form')!
  let textarea = container.querySelector('textarea')!
  let file = container.querySelector<HTMLInputElement>('input[type="file"]')!
  let send = container.querySelector<HTMLButtonElement>('button[type="submit"]')!
  assert.ok(form && textarea && file && send, 'no prompt input')
  return { form, textarea, file, send }
}

function type(textarea: HTMLTextAreaElement, value: string) {
  textarea.focus()
  textarea.value = value
  textarea.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: value }))
}

function enter(target: Element, init: KeyboardEventInit & { keyCode?: number } = {}) {
  let event = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true, ...init })
  if (init.keyCode !== undefined) Object.defineProperty(event, 'keyCode', { value: init.keyCode })
  target.dispatchEvent(event)
  return event
}

function pick(file: HTMLInputElement, names: string[]) {
  let transfer = new DataTransfer()
  for (let name of names) transfer.items.add(new File([name], name, { type: 'text/plain' }))
  file.files = transfer.files
  file.dispatchEvent(new Event('change', { bubbles: true }))
}

function chips(container: ParentNode) {
  return [...container.querySelectorAll('[data-slot="attachment-title"]')].map((title) => title.textContent)
}

function setup(t: TestContext, props: PromptInputProps = {}) {
  let sent: PromptInputMessage[] = []
  let result = mount(
    t,
    <PromptInput
      onSubmit={(message) => {
        sent.push(message)
      }}
      {...props}
    >
      <ModelMenu providers={exampleProviders} name="model" defaultValue="claude-sonnet-4-5" />
    </PromptInput>,
  )
  return { ...result, sent }
}

/** A caller that shows a receipt for the sent message and moves focus to it once it renders. */
function WithReceipt(handle: Handle) {
  let sent = false
  let receipt: HTMLButtonElement | undefined

  return () => (
    <div>
      <PromptInput
        onSubmit={() => {
          sent = true
          void handle.update()
          handle.queueTask(() => receipt?.focus())
        }}
      />
      {sent ? (
        <button type="button" mix={ref((node: HTMLButtonElement) => (receipt = node))}>
          Sent
        </button>
      ) : null}
    </div>
  )
}

describe('Prompt Input in the browser', () => {
  it('sends with Enter, gives you the text, the files and the form, and empties the field', async (t) => {
    let { container, act, sent } = setup(t)
    await act(() => wait())
    let { textarea, file } = parts(container)

    await act(() => pick(file, ['notes.txt']))
    await act(() => type(textarea, 'Fix the focus ring'))
    let key = enter(textarea)
    await act(() => wait())

    assert.ok(key.defaultPrevented, 'Enter adds no line')
    assert.equal(sent.length, 1)
    assert.equal(sent[0].text, 'Fix the focus ring')
    assert.deepEqual(
      sent[0].files.map((entry) => entry.name),
      ['notes.txt'],
    )
    assert.equal(sent[0].formData.get('text'), 'Fix the focus ring')
    assert.equal(sent[0].formData.get('model'), 'claude-sonnet-4-5')
    assert.equal((sent[0].formData.getAll('files')[0] as File).name, 'notes.txt')
    assert.equal(textarea.value, '')
    assert.deepEqual(chips(container), [])
    assert.equal(file.files?.length, 0)
  })

  it('leaves Shift+Enter, and an Enter that ends an input method composition, to the textarea', async (t) => {
    let { container, act, sent } = setup(t)
    await act(() => wait())
    let { textarea } = parts(container)
    await act(() => type(textarea, 'にほん'))

    assert.ok(!enter(textarea, { shiftKey: true }).defaultPrevented)

    textarea.dispatchEvent(new CompositionEvent('compositionstart', { data: '' }))
    assert.ok(!enter(textarea, { isComposing: true }).defaultPrevented)
    // A keydown during the composition that the engine doesn't mark as composing.
    assert.ok(!enter(textarea).defaultPrevented)
    textarea.dispatchEvent(new CompositionEvent('compositionend', { data: 'にほん' }))
    // Safari's Enter that ended the composition comes after compositionend, with keyCode 229.
    assert.ok(!enter(textarea, { keyCode: 229 }).defaultPrevented)
    await act(() => wait())
    assert.equal(sent.length, 0)

    enter(textarea)
    await act(() => wait())
    assert.deepEqual(
      sent.map((message) => message.text),
      ['にほん'],
    )
  })

  it('waits for text: send is off while the field is empty or blank, and Enter sends nothing', async (t) => {
    let { container, act, sent } = setup(t)
    await act(() => wait())
    let { textarea, send } = parts(container)

    assert.ok(send.disabled)
    assert.ok(!textarea.required, 'the script keeps an empty message back without the browser bubble')
    await act(() => type(textarea, '   '))
    assert.ok(send.disabled)
    assert.ok(enter(textarea).defaultPrevented)
    await act(() => wait())
    assert.equal(sent.length, 0)

    await act(() => type(textarea, 'Hi'))
    assert.ok(!send.disabled)
    await act(() => type(textarea, ''))
    assert.ok(send.disabled)
  })

  it('adds each pick to the files, removes a file from the form, and keeps keyboard focus in place', async (t) => {
    let { container, act } = setup(t)
    await act(() => wait())
    let { file, form } = parts(container)
    let status = container.querySelector('[role="status"]')!

    await act(() => pick(file, ['a.txt', 'b.txt']))
    await act(() => pick(file, ['c.txt']))
    assert.deepEqual(chips(container), ['a.txt', 'b.txt', 'c.txt'])
    assert.deepEqual(
      [...(file.files ?? [])].map((entry) => entry.name),
      ['a.txt', 'b.txt', 'c.txt'],
    )
    assert.equal(status.textContent, '3 files attached')

    let removeA = container.querySelector<HTMLButtonElement>('[aria-label="Remove a.txt"]')!
    removeA.focus()
    await act(() => removeA.click())
    await act(() => wait())
    assert.deepEqual(chips(container), ['b.txt', 'c.txt'])
    assert.equal(document.activeElement?.getAttribute('aria-label'), 'Remove b.txt')
    assert.deepEqual(
      new FormData(form).getAll('files').map((entry) => (entry as File).name),
      ['b.txt', 'c.txt'],
    )
    assert.equal(status.textContent, '2 files attached')

    let removeC = container.querySelector<HTMLButtonElement>('[aria-label="Remove c.txt"]')!
    await act(() => removeC.click())
    await act(() => wait())
    assert.equal(document.activeElement?.getAttribute('aria-label'), 'Remove b.txt', 'the file before it')
    await act(() => container.querySelector<HTMLButtonElement>('[aria-label="Remove b.txt"]')!.click())
    await act(() => wait())
    assert.deepEqual(chips(container), [])
    assert.equal(document.activeElement, file, 'focus moves to the attach button')
    assert.equal(file.files?.length, 0)
  })

  it('replaces the file with a new pick when it takes only one', async (t) => {
    let { container, act } = setup(t, { multiple: false })
    await act(() => wait())
    let { file } = parts(container)

    await act(() => pick(file, ['a.txt']))
    await act(() => pick(file, ['b.txt']))
    assert.deepEqual(chips(container), ['b.txt'])
    assert.equal(file.files?.length, 1)
  })

  it('moves focus to the cleared field when a send from Send turns it off', async (t) => {
    let { container, act } = setup(t)
    await act(() => wait())
    let { form, textarea, send } = parts(container)

    await act(() => type(textarea, 'Hello'))
    send.focus()
    await act(() => form.requestSubmit(send))
    await act(() => wait())

    assert.ok(send.disabled)
    assert.equal(document.activeElement, textarea)
  })

  it('leaves focus where your onSubmit moved it once its own update rendered', async (t) => {
    let { container, act } = mount(t, <WithReceipt />)
    await act(() => wait())
    let { form, textarea, send } = parts(container)

    await act(() => type(textarea, 'Hello'))
    send.focus()
    await act(() => form.requestSubmit(send))
    await act(() => wait())

    assert.ok(send.disabled)
    assert.equal(document.activeElement?.textContent, 'Sent')
  })

  it('keeps the text and the files when your onSubmit returns false', async (t) => {
    let { container, act } = setup(t, { onSubmit: () => false })
    await act(() => wait())
    let { textarea, file } = parts(container)

    await act(() => pick(file, ['a.txt']))
    await act(() => type(textarea, 'Later'))
    enter(textarea)
    await act(() => wait())

    assert.equal(textarea.value, 'Later')
    assert.deepEqual(chips(container), ['a.txt'])
  })

  it('sends nothing while disabled', async (t) => {
    let { container, act, sent } = setup(t, { disabled: true, defaultValue: 'Hi' })
    await act(() => wait())
    let { textarea, send } = parts(container)

    assert.ok(send.disabled)
    assert.ok(textarea.disabled)
    enter(textarea)
    parts(container).form.requestSubmit()
    await act(() => wait())
    assert.equal(sent.length, 0)
  })

  it('turns off Send alone with sendDisabled, and still hands Enter to your onSubmit', async (t) => {
    let { container, act, sent } = setup(t, { sendDisabled: true })
    await act(() => wait())
    let { textarea, file, send } = parts(container)

    await act(() => type(textarea, 'Hold on'))
    await act(() => pick(file, ['a.txt']))
    assert.ok(send.disabled)
    assert.ok(!textarea.disabled)
    assert.ok(!file.disabled)
    assert.deepEqual(chips(container), ['a.txt'])

    enter(textarea)
    await act(() => wait())
    assert.deepEqual(
      sent.map((message) => message.text),
      ['Hold on'],
    )
  })

  it('takes over the text and files someone added before the script ran', async (t) => {
    let sent: PromptInputMessage[] = []
    let node = <PromptInput onSubmit={(message) => void sent.push(message)} />
    let container = document.createElement('div')
    container.innerHTML = (await renderToString(node)).replace(/<head>[\s\S]*?<\/head>/, '')
    document.body.append(container)
    let { textarea, file } = parts(container)
    assert.ok(parts(container).send.disabled, 'nothing sends before your onSubmit can')
    // As a person would before the script ran.
    textarea.value = 'Early text'
    let transfer = new DataTransfer()
    transfer.items.add(new File(['x'], 'early.txt'))
    file.files = transfer.files

    let { act, cleanup } = render(node, { container })
    t.after(() => {
      cleanup()
      container.remove()
    })
    await act(() => wait())
    await act(() => wait())

    assert.equal(container.querySelector('textarea'), textarea, 'hydrated in place')
    assert.equal(textarea.value, 'Early text')
    assert.deepEqual(chips(container), ['early.txt'])
    assert.ok(!parts(container).send.disabled)
    enter(textarea)
    await act(() => wait())
    assert.equal(sent[0]?.text, 'Early text')
    assert.deepEqual(
      sent[0]?.files.map((entry) => entry.name),
      ['early.txt'],
    )
  })
})
