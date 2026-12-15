import { on, ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { ModelMenu } from '../../test/model-menu.tsx'
import { PromptField } from '../../test/prompt-field.tsx'
import type { PromptFieldProps } from '../../test/prompt-field.tsx'
import { exampleProviders } from '../examples/model-selector.tsx'
import {
  PromptInputFilesChangeEvent,
  PromptInputSubmitEvent,
  onPromptInputSubmit,
  promptInput,
} from './prompt-input-mixins.ts'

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

/** Mounts a field whose listener takes each message and clears the field. */
function setup(t: TestContext, props: PromptFieldProps = {}) {
  let sent: PromptInputSubmitEvent[] = []
  let result = mount(
    t,
    <PromptField
      onSubmit={(event) => {
        event.preventDefault()
        sent.push(event)
        event.clear()
      }}
      {...props}
    >
      <ModelMenu providers={exampleProviders} name="model" defaultValue="claude-sonnet-4-5" />
    </PromptField>,
  )
  return { ...result, sent }
}

/** A caller that shows a receipt for the sent message and moves focus to it once it renders. */
function WithReceipt(handle: Handle) {
  let sent = false
  let receipt: HTMLButtonElement | undefined

  return () => (
    <div>
      <PromptField
        onSubmit={(event) => {
          event.preventDefault()
          event.clear()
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

/** Counts the form's native submits that nobody canceled, and keeps the browser from leaving the page. */
function nativePosts(t: TestContext) {
  let posts: string[] = []
  let listen = (event: SubmitEvent) => {
    if (!event.defaultPrevented) posts.push(String(new FormData(event.target as HTMLFormElement).get('text')))
    event.preventDefault()
  }
  window.addEventListener('submit', listen)
  t.after(() => window.removeEventListener('submit', listen))
  return posts
}

describe('promptInput in the browser', () => {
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
    assert.equal(sent[0].formData().get('text'), 'Fix the focus ring')
    assert.equal(sent[0].formData().get('model'), 'claude-sonnet-4-5')
    assert.equal((sent[0].formData().getAll('files')[0] as File).name, 'notes.txt')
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
    assert.equal(status.textContent, '3 attached')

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
    assert.equal(status.textContent, '2 attached')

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

  it('leaves focus where your listener moved it once its own update rendered', async (t) => {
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

  it('keeps the text and the files until you clear them', async (t) => {
    let taken: PromptInputSubmitEvent | undefined
    let { container, act } = setup(t, {
      onSubmit: (event) => {
        event.preventDefault()
        taken = event
      },
    })
    await act(() => wait())
    let { textarea, file } = parts(container)

    await act(() => pick(file, ['a.txt']))
    await act(() => type(textarea, 'Later'))
    enter(textarea)
    await act(() => wait())

    assert.equal(textarea.value, 'Later')
    assert.deepEqual(chips(container), ['a.txt'])

    // Such as once the server took the message.
    await act(() => taken!.clear())
    await act(() => wait())
    assert.equal(textarea.value, '')
    assert.deepEqual(chips(container), [])
    assert.equal(file.files?.length, 0)
    assert.ok(parts(container).send.disabled)
  })

  it('keeps the text and the files someone added after the send when you clear it', async (t) => {
    let taken: PromptInputSubmitEvent | undefined
    let { container, act } = setup(t, {
      onSubmit: (event) => {
        event.preventDefault()
        taken = event
      },
    })
    await act(() => wait())
    let { textarea, file } = parts(container)

    await act(() => pick(file, ['a.txt']))
    await act(() => type(textarea, 'First'))
    enter(textarea)
    await act(() => pick(file, ['b.txt']))
    await act(() => type(textarea, 'Second'))
    await act(() => taken!.clear())
    await act(() => wait())

    assert.equal(textarea.value, 'Second')
    assert.deepEqual(chips(container), ['b.txt'])
    assert.ok(!parts(container).send.disabled)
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

  it('turns off Send alone with sendDisabled, and still hands Enter to your listener', async (t) => {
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
    let sent: PromptInputSubmitEvent[] = []
    let node = (
      <PromptField
        onSubmit={(event) => {
          event.preventDefault()
          sent.push(event)
        }}
      />
    )
    let container = document.createElement('div')
    container.innerHTML = (await renderToString(node)).replace(/<head>[\s\S]*?<\/head>/, '')
    document.body.append(container)
    let { textarea, file } = parts(container)
    assert.ok(parts(container).send.disabled, 'nothing sends before your listener can')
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

  it('lets the browser post the form when nobody handles the message, and never a blank one', async (t) => {
    let posts = nativePosts(t)
    let { container, act } = setup(t, { onSubmit: undefined, action: '/messages' })
    await act(() => wait())
    let { form, textarea } = parts(container)

    form.requestSubmit()
    assert.deepEqual(posts, [])
    await act(() => type(textarea, 'Post me'))
    enter(textarea)
    assert.deepEqual(posts, ['Post me'])
    assert.equal(textarea.value, 'Post me', 'a post the browser makes leaves the field as it is')
  })

  it("leaves a native post's form data to the browser", async (t) => {
    let { container, act } = setup(t, { onSubmit: undefined, action: '/messages' })
    await act(() => wait())
    let { form, textarea } = parts(container)
    let built = 0
    form.addEventListener('formdata', () => (built += 1))
    let posts = 0
    // Stays on the page, as the browser would build the form data only after this.
    let stay = (event: SubmitEvent) => {
      if (!event.defaultPrevented) posts += 1
      event.preventDefault()
    }
    window.addEventListener('submit', stay)
    t.after(() => window.removeEventListener('submit', stay))

    await act(() => type(textarea, 'Post me'))
    enter(textarea)
    assert.equal(posts, 1)
    assert.equal(built, 0)
  })

  it('builds the form data of a message you handle once, as it was sent', async (t) => {
    let taken: PromptInputSubmitEvent | undefined
    let { container, act } = setup(t, {
      onSubmit: (event) => {
        event.preventDefault()
        event.clear()
        taken = event
      },
    })
    await act(() => wait())
    let { form, textarea } = parts(container)
    let built = 0
    form.addEventListener('formdata', () => (built += 1))

    await act(() => type(textarea, 'First'))
    enter(textarea)
    await act(() => type(textarea, 'Second'))

    assert.equal(taken!.formData().get('text'), 'First')
    assert.equal(taken!.formData(), taken!.formData())
    assert.equal(built, 1)
  })

  it('announces the message to elements around the form, where one may handle it', async (t) => {
    let posts = nativePosts(t)
    let heard: string[] = []
    let { container, act } = mount(
      t,
      <div
        mix={onPromptInputSubmit((event) => {
          event.preventDefault()
          heard.push(event.text)
        })}
      >
        <PromptField action="/messages" />
      </div>,
    )
    await act(() => wait())
    let { textarea } = parts(container)

    await act(() => type(textarea, 'Up here'))
    enter(textarea)
    assert.deepEqual(heard, ['Up here'])
    assert.deepEqual(posts, [])
  })

  for (let uncontrolled of [false, true]) {
    it(`keeps the files when a listener around the form cancels a change, ${uncontrolled ? 'held by the Context' : 'held by you'}`, async (t) => {
      let { container, act } = setup(t, { uncontrolled })
      await act(() => wait())
      let { file } = parts(container)
      await act(() => pick(file, ['kept.txt']))
      await act(() => wait())
      assert.deepEqual(chips(container), ['kept.txt'])

      container.addEventListener(PromptInputFilesChangeEvent.type, (event) => event.preventDefault())
      await act(() => pick(file, ['refused.txt']))
      await act(() => container.querySelector<HTMLButtonElement>('[aria-label="Remove kept.txt"]')!.click())
      await act(() => wait())
      assert.deepEqual(chips(container), ['kept.txt'])
      assert.deepEqual(
        [...(file.files ?? [])].map((entry) => entry.name),
        ['kept.txt'],
        'the form sends what the chips show',
      )
    })
  }

  it('moves focus to the next file also when your chips are keyed by their place', async (t) => {
    let { container, act } = setup(t, { keyByIndex: true })
    await act(() => wait())
    await act(() => pick(parts(container).file, ['a.txt', 'b.txt', 'c.txt']))
    await act(() => wait())

    await act(() => container.querySelector<HTMLButtonElement>('[aria-label="Remove a.txt"]')!.click())
    await act(() => wait())
    assert.deepEqual(chips(container), ['b.txt', 'c.txt'])
    assert.equal(document.activeElement?.getAttribute('aria-label'), 'Remove b.txt')
  })

  it('drops the files and follows the text when the form resets', async (t) => {
    let { container, act } = setup(t, { defaultValue: 'Draft' })
    await act(() => wait())
    let { form, textarea, file, send } = parts(container)
    assert.ok(!send.disabled, 'the starting text counts')
    await act(() => pick(file, ['a.txt']))
    await act(() => type(textarea, ''))
    assert.ok(send.disabled)

    await act(() => form.reset())
    await act(() => wait())
    assert.equal(textarea.value, 'Draft')
    assert.deepEqual(chips(container), [])
    assert.equal(file.files?.length, 0)
    assert.ok(!send.disabled)
  })
})

describe('promptInput roles on plain elements', () => {
  it('make a native form that Enter sends, without a Context', async (t) => {
    let posts = nativePosts(t)
    let { element, act } = await mountMixins<HTMLFormElement>(
      t,
      <form mix={promptInput()}>
        <textarea name="text" aria-label="Message" mix={promptInput.textarea()} />
        <button type="submit" mix={promptInput.submit()}>
          Send
        </button>
      </form>,
      { server: true },
    )
    let textarea = element.querySelector('textarea')!
    await act(() => wait())

    assert.ok(textarea.required, 'the browser keeps an empty message back')
    assert.ok(!element.querySelector('button')!.disabled)
    await act(() => type(textarea, 'Plain'))
    assert.ok(!enter(textarea, { shiftKey: true }).defaultPrevented)
    assert.ok(enter(textarea).defaultPrevented)
    assert.deepEqual(posts, ['Plain'])
  })

  it('leave an Enter your own listener canceled alone', async (t) => {
    let posts = nativePosts(t)
    let { element } = await mountMixins<HTMLTextAreaElement>(
      t,
      <textarea
        name="text"
        defaultValue="Hold"
        mix={[on('keydown', (event) => event.preventDefault()), promptInput.textarea()]}
      />,
      { within: (textarea) => <form mix={promptInput()}>{textarea}</form> },
    )
    enter(element)
    assert.deepEqual(posts, [])
  })

  it('turn Send on and off with its textarea, your own disabled and the Context', async (t) => {
    let within = (disabled: boolean) => (send: RemixNode) => (
      <promptInput.Context disabled={disabled}>
        <form mix={promptInput()}>
          <textarea name="text" defaultValue="Hi" mix={promptInput.textarea()} />
          {send}
        </form>
      </promptInput.Context>
    )
    let mounted = await mountMixins<HTMLButtonElement>(
      t,
      <button type="submit" mix={promptInput.submit()}>
        Send
      </button>,
      { within: within(false), server: true },
    )
    let { element, act } = mounted
    await act(() => wait())
    assert.ok(!element.disabled)

    await mounted.update({ within: within(true) })
    assert.ok(element.disabled)
    assert.ok(element.form!.querySelector('textarea')!.disabled)
    await mounted.update({ within: within(false) })
    assert.ok(!element.disabled)

    await mounted.update({
      element: (
        <button type="submit" disabled mix={promptInput.submit()}>
          Send
        </button>
      ),
    })
    assert.ok(element.disabled)
  })

  it('name the file input for the attach label, also with your own id', async (t) => {
    let { element } = await mountMixins<HTMLInputElement>(
      t,
      <input id="uploads" type="file" mix={promptInput.files()} />,
      {
        within: (input) => (
          <promptInput.Context>
            <form mix={promptInput()}>
              {input}
              <label mix={promptInput.attach()}>Attach</label>
            </form>
          </promptInput.Context>
        ),
      },
    )
    assert.equal(element.labels?.[0]?.textContent, 'Attach')
  })
})
