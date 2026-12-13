import { css, on } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { label } from './label.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

function named(container: HTMLElement, name: string) {
  let found = [...container.querySelectorAll('label')].find((element) => element.textContent?.trim() === name)
  assert.ok(found instanceof HTMLLabelElement, `no label named ${name}`)
  return found
}

describe('Label in the browser', () => {
  it('names its control and focuses it on a click, through for or by wrapping it', async (t) => {
    let { container, act } = mount(
      t,
      <form>
        <label for="label-test-number" mix={label()}>
          Invoice number
        </label>
        <input id="label-test-number" name="number" />
        <label mix={label()}>
          <input type="checkbox" name="remind" />
          Remind the customer
        </label>
      </form>,
    )
    let input = container.querySelector<HTMLInputElement>('#label-test-number')!
    let checkbox = container.querySelector<HTMLInputElement>('input[type="checkbox"]')!

    assert.deepEqual(
      [...input.labels!].map((element) => element.textContent),
      ['Invoice number'],
    )
    await act(() => named(container, 'Invoice number').click())
    assert.equal(document.activeElement, input)

    await act(() => named(container, 'Remind the customer').click())
    assert.equal(checkbox.checked, true)
  })

  it('dims beside a disabled control, around one, and in a disabled fieldset or field', async (t) => {
    let { container } = mount(
      t,
      <div>
        <input type="checkbox" id="label-test-archived" disabled />
        <label for="label-test-archived" mix={label()}>
          Archived
        </label>
        <label mix={label()}>
          <input type="checkbox" disabled />
          Locked
        </label>
        <fieldset disabled>
          <label for="label-test-plan" mix={label()}>
            Plan
          </label>
          <input id="label-test-plan" />
        </fieldset>
        <div data-slot="field" data-disabled="true">
          <label for="label-test-company" mix={label()}>
            Company
          </label>
          <input id="label-test-company" disabled />
        </div>
        <label for="label-test-name" mix={label()}>
          Name
        </label>
        <input id="label-test-name" />
      </div>,
    )
    let opacity = (name: string) => getComputedStyle(named(container, name)).opacity

    assert.equal(opacity('Archived'), '0.5')
    assert.equal(opacity('Locked'), '0.5')
    assert.equal(opacity('Plan'), '0.5')
    assert.equal(opacity('Company'), '0.5')
    assert.equal(opacity('Name'), '1')
  })

  it("runs the caller's events and styles on the native label", async (t) => {
    let clicks = 0
    let { container, act } = mount(
      t,
      <label mix={[label(), on('click', () => void clicks++), css({ letterSpacing: '3px' })]}>Due date</label>,
    )
    let element = named(container, 'Due date')

    await act(() => element.click())

    assert.equal(clicks, 1)
    assert.equal(getComputedStyle(element).letterSpacing, '3px')
  })
})

describe('label() on a plain label', () => {
  it("hydrates the server's label, which still names and focuses its control", async (t) => {
    let mounted = await mountMixins<HTMLLabelElement>(
      t,
      <label for="label-test-email" mix={label()}>
        Email
      </label>,
      { server: true },
    )
    let control = document.createElement('input')
    control.id = 'label-test-email'
    mounted.container.append(control)

    assert.equal(mounted.container.querySelectorAll('label').length, 1, 'one label after hydration')
    assert.equal(mounted.element.getAttribute('data-slot'), 'label')
    assert.deepEqual(
      [...control.labels!].map((element) => element.textContent),
      ['Email'],
    )
    await mounted.act(() => mounted.element.click())
    assert.equal(document.activeElement, control)
  })

  it('lets a css() mixed in after it change its look', async (t) => {
    let { element } = await mountMixins<HTMLLabelElement>(
      t,
      <label mix={[label(), css({ fontWeight: 700 })]}>Due date</label>,
    )

    assert.equal(getComputedStyle(element).fontWeight, '700')
  })
})
