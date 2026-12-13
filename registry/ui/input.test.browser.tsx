import { css, on, ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { input } from './input.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

// The browser tests run without theme.css, so the container sets the tokens they measure.
const tokens = {
  '--input': 'rgb(120, 120, 120)',
  '--ring': 'rgb(0, 0, 200)',
  '--destructive': 'rgb(200, 0, 0)',
  '--spacing': '4px',
  '--radius-md': '6px',
}

function named(container: HTMLElement, name: string) {
  let found = container.querySelector(`input[name="${name}"]`)
  assert.ok(found instanceof HTMLInputElement, `no input named ${name}`)
  return found
}

function formData(form: HTMLFormElement) {
  return [...new FormData(form)].map(([name, value]) => `${name}=${value instanceof File ? value.name : value}`)
}

// Shows an error on the email input and clears it again, as a form owner would.
function EmailWithError(handle: Handle) {
  let invalid = true

  return () => (
    <div>
      <input
        name="email"
        type="email"
        defaultValue="ada@"
        aria-invalid={invalid ? true : undefined}
        aria-describedby={invalid ? 'input-test-hint input-test-error' : 'input-test-hint'}
        mix={input()}
      />
      <button
        type="button"
        mix={on('click', () => {
          invalid = !invalid
          void handle.update()
        })}
      >
        Toggle
      </button>
    </div>
  )
}

describe('Input in the browser', () => {
  it("runs the caller's events, refs and styles on the native input", async (t) => {
    let typed: string[] = []
    let node: HTMLInputElement | undefined
    let { container, act } = mount(
      t,
      <input
        name="customer"
        mix={[
          input(),
          ref((element) => (node = element)),
          on('input', (event) => void typed.push(event.currentTarget.value)),
          css({ letterSpacing: '3px' }),
        ]}
      />,
    )
    let element = named(container, 'customer')

    await act(() => {
      element.value = 'Acme'
      element.dispatchEvent(new Event('input', { bubbles: true }))
    })

    assert.equal(node, element)
    assert.deepEqual(typed, ['Acme'])
    assert.equal(getComputedStyle(element).letterSpacing, '3px')
  })

  it('draws the border in the input token, red when invalid, and dims when disabled', async (t) => {
    let { container } = mount(
      t,
      <div style={tokens}>
        <input name="name" mix={input()} />
        <input name="email" aria-invalid={true} mix={input()} />
        <input name="company" disabled mix={input()} />
      </div>,
    )

    assert.equal(getComputedStyle(named(container, 'name')).borderTopColor, 'rgb(120, 120, 120)')
    assert.equal(getComputedStyle(named(container, 'email')).borderTopColor, 'rgb(200, 0, 0)')
    assert.equal(getComputedStyle(named(container, 'company')).opacity, '0.5')
    assert.equal(getComputedStyle(named(container, 'company')).cursor, 'not-allowed')
  })

  it('submits, validates and resets as a native input, also from outside its form', async (t) => {
    let { container, act } = mount(
      t,
      <div>
        <form id="input-test-form">
          <input name="customer" defaultValue="Acme Labs" mix={input()} />
          <input name="email" type="email" required mix={input()} />
          <input name="reference" defaultValue="INV-0042" readOnly mix={input()} />
          <input name="company" defaultValue="Hidden Ltd" disabled mix={input()} />
        </form>
        <input name="note" form="input-test-form" defaultValue="Outside" mix={input()} />
      </div>,
    )
    let form = container.querySelector('form')!
    let email = named(container, 'email')

    assert.equal(form.checkValidity(), false, 'a required input blocks the submission')
    assert.equal(email.validity.valueMissing, true)
    await act(() => {
      email.value = 'not an email'
    })
    assert.equal(email.validity.typeMismatch, true)
    await act(() => {
      email.value = 'ada@example.com'
    })
    assert.equal(form.checkValidity(), true)
    assert.deepEqual(formData(form), [
      'customer=Acme Labs',
      'email=ada@example.com',
      'reference=INV-0042',
      'note=Outside',
    ])

    await act(() => {
      named(container, 'customer').value = 'Changed'
      named(container, 'note').value = 'Changed too'
      form.reset()
    })
    assert.equal(named(container, 'customer').value, 'Acme Labs')
    assert.equal(named(container, 'note').value, 'Outside')
    assert.equal(email.value, '')
  })

  it('suggests the options of its datalist', async (t) => {
    let { container } = mount(
      t,
      <div>
        <input name="currency" list="input-test-currencies" mix={input()} />
        <datalist id="input-test-currencies">
          <option value="CHF" />
          <option value="EUR" />
        </datalist>
      </div>,
    )

    assert.equal(named(container, 'currency').list?.id, 'input-test-currencies')
  })

  it('writes a changing invalid state and description list, and removes them when the owner does', async (t) => {
    let { container, act } = mount(t, <EmailWithError />)
    let email = named(container, 'email')
    let toggle = container.querySelector('button')!

    assert.equal(email.getAttribute('aria-invalid'), 'true')
    assert.equal(email.getAttribute('aria-describedby'), 'input-test-hint input-test-error')

    await act(() => toggle.click())
    assert.equal(email.hasAttribute('aria-invalid'), false)
    assert.equal(email.getAttribute('aria-describedby'), 'input-test-hint')

    await act(() => toggle.click())
    assert.equal(email.getAttribute('aria-invalid'), 'true')
  })

  it('keeps what the user typed when the owner renders again with the same starting value', async (t) => {
    let { container, act } = mount(t, <EmailWithError />)
    let email = named(container, 'email')

    await act(() => {
      email.value = 'ada@example.com'
      email.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await act(() => container.querySelector('button')!.click())

    assert.equal(email.value, 'ada@example.com')
  })
})

describe('input() on a plain input', () => {
  it("hydrates the server's input and keeps its ARIA states strings while the owner changes them", async (t) => {
    let mounted = await mountMixins<HTMLInputElement>(
      t,
      <input name="email" type="email" aria-invalid={true} aria-describedby="input-test-error" mix={input()} />,
      { server: true },
    )

    assert.equal(mounted.container.querySelectorAll('input').length, 1, 'one input after hydration')
    assert.equal(mounted.element.getAttribute('data-slot'), 'input')
    assert.equal(mounted.element.getAttribute('aria-invalid'), 'true')
    assert.equal(mounted.element.getAttribute('aria-describedby'), 'input-test-error')

    await mounted.update({ element: <input name="email" type="email" aria-invalid={false} mix={input()} /> })
    assert.equal(mounted.element.getAttribute('aria-invalid'), 'false')
    assert.equal(mounted.element.hasAttribute('aria-describedby'), false)

    await mounted.update({ element: <input name="email" type="email" mix={input()} /> })
    assert.equal(mounted.element.hasAttribute('aria-invalid'), false)
    assert.equal(mounted.element.getAttribute('data-slot'), 'input')
  })

  it('lets a css() mixed in after it change its look', async (t) => {
    let { element } = await mountMixins<HTMLInputElement>(
      t,
      <input name="email" mix={[input(), css({ borderColor: 'rgb(0, 120, 0)' })]} />,
    )

    assert.equal(getComputedStyle(element).borderTopColor, 'rgb(0, 120, 0)')
  })
})
