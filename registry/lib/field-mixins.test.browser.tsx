import { css, on } from 'remix/component'
import type { Handle } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { FieldError } from '../ui/field.tsx'
import { field } from './field-mixins.ts'

const tokens = {
  '--spacing': '4px',
  '--text-sm': '14px',
  '--destructive': 'rgb(200, 0, 0)',
  '--border': 'rgb(220, 220, 220)',
  '--text-base': '16px',
}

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

describe('the layout mixins on their own native hosts', () => {
  it("hydrates field.set() on the server's <fieldset>, which still disables its controls, and lets go once removed", async (t) => {
    let mounted = await mountMixins(
      t,
      <fieldset disabled style={tokens} mix={field.set()}>
        <input name="plan" />
      </fieldset>,
      { server: true },
    )
    let element = mounted.element

    assert.equal(element.getAttribute('data-slot'), 'field-set')
    assert.equal(getComputedStyle(element).display, 'flex')
    assert.equal(getComputedStyle(element).borderTopStyle, 'none')
    assert.equal(getComputedStyle(element).minWidth, '0px')
    assert.equal(element.querySelector('input')!.matches(':disabled'), true)

    await mounted.update({
      element: (
        <fieldset disabled style={tokens}>
          <input name="plan" />
        </fieldset>
      ),
    })
    assert.equal(mounted.element, element)
    assert.equal(element.hasAttribute('data-slot'), false)
    assert.notEqual(getComputedStyle(element).borderTopStyle, 'none')
  })

  it('switches field.legend() between its variants on the same <legend>, and lets go once removed', async (t) => {
    let within = (legend: Parameters<typeof field.legend>[0] | null) => (
      <legend style={tokens} mix={legend ? field.legend(legend) : undefined}>
        Billing
      </legend>
    )
    let mounted = await mountMixins(t, within({}), {
      server: true,
      within: (element) => <fieldset>{element}</fieldset>,
    })
    let element = mounted.element

    assert.equal(element.getAttribute('data-slot'), 'field-legend')
    assert.equal(element.getAttribute('data-variant'), 'legend')
    assert.equal(getComputedStyle(element).fontSize, '16px')

    await mounted.update({ element: within({ variant: 'label' }) })
    assert.equal(mounted.element, element)
    assert.equal(element.getAttribute('data-variant'), 'label')
    assert.equal(getComputedStyle(element).fontSize, '14px')

    await mounted.update({ element: within(null) })
    assert.equal(element.hasAttribute('data-slot'), false)
    assert.equal(element.hasAttribute('data-variant'), false)
  })

  it('makes field.group() the container its responsive fields read, and lets go once removed', async (t) => {
    let group = (width: string, mixed = true) => (
      <div style={{ ...tokens, width }} mix={mixed ? field.group() : undefined}>
        <div mix={field({ orientation: 'responsive' })}>
          <label for="group-name">Name</label>
          <input id="group-name" />
        </div>
      </div>
    )
    let mounted = await mountMixins(t, group('40rem'), { server: true })
    let element = mounted.element
    let inner = () => getComputedStyle(element.firstElementChild!).flexDirection

    assert.equal(element.getAttribute('data-slot'), 'field-group')
    assert.equal(getComputedStyle(element).containerType, 'inline-size')
    assert.equal(inner(), 'row')

    await mounted.update({ element: group('20rem') })
    assert.equal(inner(), 'column', 'a narrow group stacks its responsive field')

    await mounted.update({ element: group('40rem', false) })
    assert.equal(mounted.element, element)
    assert.equal(element.hasAttribute('data-slot'), false)
    assert.equal(getComputedStyle(element).containerType, 'normal')
    assert.equal(inner(), 'column', 'without a group, a responsive field stays stacked')
  })

  it('stacks field.content() beside a choice in a row, and lets go once removed', async (t) => {
    let content = (mixed = true) => (
      <div style={tokens} mix={mixed ? field.content() : undefined}>
        <span>Pay automatically</span>
        <span>On the due date</span>
      </div>
    )
    let mounted = await mountMixins(t, content(), {
      within: (element) => (
        <div mix={field({ orientation: 'horizontal' })}>
          <input type="checkbox" />
          {element}
        </div>
      ),
    })
    let element = mounted.element

    assert.equal(element.getAttribute('data-slot'), 'field-content')
    assert.equal(getComputedStyle(element).flexDirection, 'column')
    assert.equal(getComputedStyle(element).rowGap, '2px')
    assert.equal(getComputedStyle(element.parentElement!).alignItems, 'flex-start')

    await mounted.update({ element: content(false) })
    assert.equal(mounted.element, element)
    assert.equal(element.hasAttribute('data-slot'), false)
    assert.equal(getComputedStyle(element).display, 'block')
  })

  it("gives field.title() a label's look without a label's behavior, and lets go once removed", async (t) => {
    let mounted = await mountMixins(t, <div style={tokens} mix={field.title()} />, { server: true })
    let element = mounted.element

    assert.equal(element.getAttribute('data-slot'), 'field-label')
    assert.equal(getComputedStyle(element).fontWeight, '500')
    assert.equal(getComputedStyle(element).fontSize, '14px')
    assert.equal(element.hasAttribute('for'), false)

    await mounted.update({ element: <div style={tokens} /> })
    assert.equal(mounted.element, element)
    assert.equal(element.hasAttribute('data-slot'), false)
    assert.equal(getComputedStyle(element).fontWeight, '400')
  })

  it("hydrates field.error()'s alert on the caller's element, and takes the role off once removed", async (t) => {
    let mounted = await mountMixins(
      t,
      <div id="amount-error" style={tokens} mix={field.error()}>
        Too much.
      </div>,
      { server: true },
    )
    let element = mounted.element

    assert.equal(element.getAttribute('role'), 'alert')
    assert.equal(element.getAttribute('data-slot'), 'field-error')
    assert.equal(element.id, 'amount-error')
    assert.equal(getComputedStyle(element).color, 'rgb(200, 0, 0)')

    await mounted.update({
      element: (
        <div id="amount-error" style={tokens}>
          Too much.
        </div>
      ),
    })
    assert.equal(mounted.element, element)
    assert.equal(element.hasAttribute('role'), false)
    assert.equal(element.hasAttribute('data-slot'), false)
    assert.equal(element.id, 'amount-error')
    assert.notEqual(getComputedStyle(element).color, 'rgb(200, 0, 0)')
  })
})

describe('field() on plain elements', () => {
  it("hydrates the server's group and follows changed options without a new element", async (t) => {
    let mounted = await mountMixins(t, <div style={tokens} mix={field()} />, { server: true })
    let element = mounted.element

    assert.equal(element.getAttribute('role'), 'group')
    assert.equal(element.getAttribute('data-orientation'), 'vertical')
    assert.equal(getComputedStyle(element).flexDirection, 'column')

    await mounted.update({ element: <div style={tokens} mix={field({ orientation: 'horizontal', invalid: true })} /> })
    assert.equal(mounted.element, element)
    assert.equal(element.getAttribute('data-orientation'), 'horizontal')
    assert.equal(element.getAttribute('data-invalid'), 'true')
    assert.equal(getComputedStyle(element).flexDirection, 'row')
    assert.equal(getComputedStyle(element).color, 'rgb(200, 0, 0)')

    await mounted.update({ element: <div style={tokens} mix={field({ orientation: 'horizontal' })} /> })
    assert.equal(element.hasAttribute('data-invalid'), false)
  })

  it("keeps the browser's own label activation: a click on field.label() focuses its control", async (t) => {
    let { container, act, cleanup } = render(
      <div mix={field()}>
        <label for="plain-email" mix={field.label()}>
          Email
        </label>
        <input id="plain-email" name="email" />
      </div>,
    )
    t.after(cleanup)

    await act(() => container.querySelector('label')!.click())
    assert.equal(document.activeElement, container.querySelector('input'))
  })

  it('lets a css() mixed in after it change its look', async (t) => {
    let { element } = await mountMixins(t, <p style={tokens} mix={[field.description(), css({ fontWeight: 700 })]} />)

    assert.equal(element.getAttribute('data-slot'), 'field-description')
    assert.equal(getComputedStyle(element).fontWeight, '700')
  })

  it('draws one line on an <hr>, and its <hr> and an end line around text on a <div>', async (t) => {
    let line = await mountMixins(t, <hr style={{ ...tokens, width: '200px' }} mix={field.separator()} />)
    let text = await mountMixins(
      t,
      <div style={{ ...tokens, width: '200px' }} mix={field.separator()}>
        <hr />
        Or
      </div>,
    )
    let inner = text.element.querySelector('hr')!

    assert.equal(getComputedStyle(line.element, '::before').borderTopStyle, 'solid')
    assert.equal(getComputedStyle(line.element, '::after').content, 'none')
    assert.equal(getComputedStyle(line.element).borderTopWidth, '0px')
    assert.equal(getComputedStyle(text.element, '::before').content, 'none')
    assert.equal(getComputedStyle(inner).borderTopStyle, 'solid')
    assert.ok(inner.getBoundingClientRect().width > 50, 'the <hr> takes the room before the text')
    assert.equal(getComputedStyle(text.element, '::after').borderTopStyle, 'solid')
  })
})

// A field whose owner shows and clears an error, inside field.Context.
function ContextField(handle: Handle) {
  let message = ''
  let set = (next: string) =>
    on<HTMLButtonElement, 'click'>('click', () => {
      message = next
      void handle.update()
    })

  return () => (
    <div>
      <field.Context id="ctx-email">
        <div mix={field({ invalid: message !== '' })}>
          <label mix={field.label()}>Email</label>
          <input name="email" type="email" mix={field.control()} />
          <p mix={field.description()}>We send invoices here.</p>
          <FieldError errors={[{ message }]} />
        </div>
      </field.Context>
      <button type="button" data-action="show" mix={set('Enter an email address.')}>
        Show
      </button>
      <button type="button" data-action="clear" mix={set('')}>
        Clear
      </button>
    </div>
  )
}

describe('field.Context in the browser', () => {
  it('links the label and description, and adds and drops the error FieldError renders', async (t) => {
    let { container, act, cleanup } = render(<ContextField />)
    t.after(cleanup)
    let input = container.querySelector('input')!

    assert.equal(container.querySelector('label')!.getAttribute('for'), 'ctx-email')
    assert.equal(input.id, 'ctx-email')
    assert.equal(input.getAttribute('aria-describedby'), 'ctx-email-description')
    assert.equal(input.hasAttribute('aria-invalid'), false)

    await act(() => container.querySelector<HTMLButtonElement>('[data-action="show"]')!.click())
    await until(() => {
      assert.equal(input.getAttribute('aria-describedby'), 'ctx-email-description ctx-email-error')
      assert.equal(input.getAttribute('aria-invalid'), 'true')
    })
    assert.equal(document.getElementById('ctx-email-error')!.getAttribute('role'), 'alert')

    await act(() => container.querySelector<HTMLButtonElement>('[data-action="clear"]')!.click())
    await until(() => {
      assert.equal(input.getAttribute('aria-describedby'), 'ctx-email-description')
      assert.equal(input.hasAttribute('aria-invalid'), false)
    })
    assert.equal(container.querySelector('[role="alert"]'), null)
  })

  it("hydrates the server's links, an error included, without changing them", async (t) => {
    let mounted = await mountMixins<HTMLInputElement>(t, <input name="amount" mix={field.control()} />, {
      server: true,
      within: (element) => (
        <field.Context id="ctx-amount">
          <label mix={field.label()}>Amount</label>
          {element}
          <FieldError errors={[{ message: 'Enter an amount.' }]} />
        </field.Context>
      ),
    })

    assert.equal(mounted.element.id, 'ctx-amount')
    assert.equal(mounted.element.getAttribute('aria-describedby'), 'ctx-amount-error')
    assert.equal(mounted.element.getAttribute('aria-invalid'), 'true')
    assert.equal(mounted.container.querySelectorAll('input').length, 1)
  })
})
