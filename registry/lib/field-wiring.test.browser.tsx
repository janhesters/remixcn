import * as assert from 'remix/assert'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { FieldContext, fieldControl, fieldDescription, fieldError, fieldLabel } from '#remixcn/lib/field-wiring.tsx'

/** Waits until check passes, so the parts' links settle after their insert. */
async function until(check: () => void, timeout = 1000) {
  let started = performance.now()
  for (;;) {
    try {
      return check()
    } catch (error) {
      if (performance.now() - started > timeout) throw error
      await new Promise((resolve) => setTimeout(resolve, 10))
    }
  }
}

interface Control {
  set(next: Partial<State>): Promise<void>
}

interface State {
  id?: string
  invalid?: boolean
  error?: string
  hints: string[]
  hintFirst: boolean
  wired: boolean
}

function Hint(handle: Handle<{ children?: RemixNode }>) {
  return () => (
    <p data-part="late-hint" mix={fieldDescription()}>
      {handle.props.children}
    </p>
  )
}

function Field(handle: Handle<{ control: Control; initial: Partial<State> }>) {
  let state: State = { hints: ['We send invoices here.'], hintFirst: false, wired: true, ...handle.props.initial }
  handle.props.control.set = async (next) => {
    state = { ...state, ...next }
    await handle.update()
  }

  return () => {
    let hints = state.hints.map((hint) => (
      <p key={hint} data-hint={hint} mix={state.wired ? fieldDescription() : undefined}>
        {hint}
      </p>
    ))
    return (
      <FieldContext id={state.id} invalid={state.invalid}>
        <label data-part="label" mix={fieldLabel()}>
          Email
        </label>
        {state.hintFirst ? hints : null}
        <input data-part="control" name="email" mix={fieldControl()} />
        {state.hintFirst ? null : hints}
        {state.error ? (
          <p key="error" data-part="error" mix={fieldError()}>
            {state.error}
          </p>
        ) : null}
      </FieldContext>
    )
  }
}

function mount(t: TestContext, initial: Partial<State> = {}) {
  let control: Control = { set: async () => {} }
  let result = render(<Field control={control} initial={initial} />)
  t.after(result.cleanup)
  let $ = (selector: string) => result.$(selector)!
  return {
    control,
    act: result.act,
    label: () => $('[data-part="label"]') as HTMLLabelElement,
    input: () => $('[data-part="control"]') as HTMLInputElement,
    hint: (text: string) => $(`[data-hint="${text}"]`),
    error: () => result.$('[data-part="error"]'),
    container: result.container,
  }
}

function describedBy(element: Element) {
  return (element.getAttribute('aria-describedby') ?? '').split(/\s+/).filter(Boolean)
}

function assertUniqueIds(container: Element) {
  let ids = [...container.querySelectorAll('[id]')].map((element) => element.id)
  assert.deepEqual(
    ids.filter((id, index) => ids.indexOf(id) !== index),
    [],
  )
}

describe('field wiring in the browser', () => {
  it('names the control by its label and describes it, also for the browser', async (t) => {
    let field = mount(t, { id: 'email' })

    await until(() => {
      assert.equal(field.input().id, 'email')
      assert.deepEqual([...field.input().labels!], [field.label()])
      assert.deepEqual(describedBy(field.input()), ['email-description'])
      assert.equal(field.hint('We send invoices here.').id, 'email-description')
    })
  })

  it('links an error while it shows, and lets go of it and aria-invalid once it clears', async (t) => {
    let field = mount(t, { id: 'email' })

    await field.act(() => field.control.set({ error: 'Enter an email address.' }))
    await until(() => {
      assert.equal(field.error()!.id, 'email-error')
      assert.deepEqual(describedBy(field.input()), ['email-description', 'email-error'])
      assert.equal(field.input().getAttribute('aria-invalid'), 'true')
    })

    await field.act(() => field.control.set({ error: undefined }))
    await until(() => {
      assert.equal(field.error(), null)
      assert.deepEqual(describedBy(field.input()), ['email-description'])
      assert.equal(field.input().hasAttribute('aria-invalid'), false)
    })

    await field.act(() => field.control.set({ error: 'Enter it again.' }))
    await until(() => assert.deepEqual(describedBy(field.input()), ['email-description', field.error()!.id]))
    assertUniqueIds(field.container)
  })

  it('keeps the document order of descriptions and errors when parts come, go and move', async (t) => {
    let field = mount(t, { id: 'email', hints: ['first', 'second'], error: 'Wrong.' })
    await until(() =>
      assert.deepEqual(describedBy(field.input()), ['email-description', 'email-description-2', 'email-error']),
    )

    await field.act(() => field.control.set({ hints: ['zero', 'first', 'second'] }))
    await until(() =>
      assert.deepEqual(describedBy(field.input()), [
        field.hint('zero').id,
        field.hint('first').id,
        field.hint('second').id,
        'email-error',
      ]),
    )
    assert.equal(field.hint('first').id, 'email-description', 'a part keeps its id while it lives')
    assertUniqueIds(field.container)

    await field.act(() => field.control.set({ hintFirst: true }))
    await until(() => {
      let order = [...field.container.querySelectorAll('[data-hint], [data-part="error"]')].map((element) => element.id)
      assert.deepEqual(describedBy(field.input()), order)
    })
  })

  it('follows the Context id, and the label follows the control', async (t) => {
    let field = mount(t, { id: 'email' })
    await until(() => assert.equal(field.label().htmlFor, 'email'))

    await field.act(() => field.control.set({ id: 'billing-email' }))
    await until(() => {
      assert.equal(field.input().id, 'billing-email')
      assert.equal(field.label().htmlFor, 'billing-email')
      assert.deepEqual([...field.input().labels!], [field.label()])
    })
  })

  it('lets the Context decide invalid over a shown error', async (t) => {
    let field = mount(t, { id: 'email', error: 'Shown.', invalid: false })
    await until(() => assert.deepEqual(describedBy(field.input()), ['email-description', 'email-error']))
    assert.equal(field.input().hasAttribute('aria-invalid'), false)

    await field.act(() => field.control.set({ invalid: true, error: undefined }))
    await until(() => assert.equal(field.input().getAttribute('aria-invalid'), 'true'))
  })

  it('drops a description from the control once its mixin goes, and keeps the element as it is', async (t) => {
    let field = mount(t, { id: 'email' })
    await until(() => assert.deepEqual(describedBy(field.input()), ['email-description']))

    await field.act(() => field.control.set({ wired: false }))
    await until(() => assert.equal(field.input().hasAttribute('aria-describedby'), false))
    assert.ok(field.hint('We send invoices here.').isConnected)
  })

  it('links a description that a component of its own renders, once it is inserted', async (t) => {
    let result = render(
      <FieldContext id="note">
        <label mix={fieldLabel()}>Note</label>
        <textarea data-part="control" mix={fieldControl()} />
        <Hint>Shown on the invoice.</Hint>
      </FieldContext>,
    )
    t.after(result.cleanup)

    await until(() =>
      assert.deepEqual(describedBy(result.$('[data-part="control"]')!), [result.$('[data-part="late-hint"]')!.id]),
    )
  })

  it('keeps several fields and nested Contexts apart', async (t) => {
    let result = render(
      <div>
        {['one', 'two'].map((name) => (
          <FieldContext>
            <label data-part={`${name}-label`} mix={fieldLabel()}>
              {name}
            </label>
            <input data-part={`${name}-control`} mix={fieldControl()} />
            <FieldContext>
              <label data-part={`${name}-inner-label`} mix={fieldLabel()}>
                inner {name}
              </label>
              <input data-part={`${name}-inner-control`} mix={fieldControl()} />
              <p data-part={`${name}-inner-error`} mix={fieldError()}>
                Inner error
              </p>
            </FieldContext>
          </FieldContext>
        ))}
      </div>,
    )
    t.after(result.cleanup)
    let $ = (name: string) => result.$(`[data-part="${name}"]`)!

    await until(() => {
      for (let name of ['one', 'two']) {
        let control = $(`${name}-control`) as HTMLInputElement
        let inner = $(`${name}-inner-control`) as HTMLInputElement
        assert.deepEqual([...control.labels!], [$(`${name}-label`)])
        assert.deepEqual([...inner.labels!], [$(`${name}-inner-label`)])
        assert.equal(control.hasAttribute('aria-describedby'), false)
        assert.equal(control.hasAttribute('aria-invalid'), false)
        assert.deepEqual(describedBy(inner), [$(`${name}-inner-error`).id])
        assert.equal(inner.getAttribute('aria-invalid'), 'true')
      }
    })
    assertUniqueIds(result.container)
  })

  it('stops linking once the Context is gone', async (t) => {
    let control: { set(show: boolean): Promise<void> } = { set: async () => {} }
    function Toggle(handle: Handle) {
      let show = true
      control.set = async (next) => {
        show = next
        await handle.update()
      }
      return () =>
        show ? (
          <FieldContext id="gone">
            <input mix={fieldControl()} />
            <p mix={fieldDescription()}>Hint</p>
          </FieldContext>
        ) : (
          <p>Removed</p>
        )
    }
    let result = render(<Toggle />)
    t.after(result.cleanup)
    await until(() => assert.equal(result.$('input')!.getAttribute('aria-describedby'), 'gone-description'))

    await result.act(() => control.set(false))
    await new Promise((resolve) => setTimeout(resolve, 30))
    assert.equal(result.$('input'), null)
    assert.equal(result.container.textContent, 'Removed')
  })
})
