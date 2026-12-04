import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { Checkbox } from './checkbox.tsx'

function shown(element: Element | null) {
  return element !== null && getComputedStyle(element).display !== 'none'
}

// Renders the server's HTML into the page, as a document would, and later hydrates it in place.
async function serverHtml(t: { after(fn: () => void): void }, node: RemixNode) {
  let container = document.createElement('div')
  container.innerHTML = (await renderToString(node)).replace(/<head>[\s\S]*?<\/head>/, '')
  document.body.append(container)
  t.after(() => container.remove())
  return container
}

async function settle() {
  for (let index = 0; index < 3; index++) {
    await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)))
  }
}

describe('Checkbox in the browser', () => {
  it('toggles from its label and shows the check only while checked', async (t) => {
    let { $, act, cleanup } = render(
      <div>
        <Checkbox id="terms" />
        <label for="terms">Accept the terms</label>
      </div>,
    )
    t.after(cleanup)
    let input = $('input') as HTMLInputElement

    assert.equal(shown($('[data-slot="checkbox-indicator"]')), false)
    await act(() => ($('label') as HTMLLabelElement).click())

    assert.equal(input.checked, true)
    assert.equal(shown($('[data-slot="checkbox-indicator"]')), true)
    assert.equal(shown($('[data-slot="checkbox-mixed-indicator"]')), false)
  })

  it('shows the mixed state without changing what the form submits', async (t) => {
    let { $, cleanup } = render(
      <form>
        <Checkbox name="all" value="yes" indeterminate />
      </form>,
    )
    t.after(cleanup)
    let input = $('input') as HTMLInputElement

    assert.equal(input.indeterminate, true)
    assert.equal(input.matches(':indeterminate'), true)
    assert.equal(shown($('[data-slot="checkbox-mixed-indicator"]')), true)
    assert.equal(shown($('[data-slot="checkbox-indicator"]')), false)
    assert.equal(new FormData($('form') as HTMLFormElement).has('all'), false)
  })

  it('follows changes to checked and indeterminate', async (t) => {
    let { $, root, cleanup } = render(<Checkbox checked={false} indeterminate />)
    t.after(cleanup)
    let input = $('input') as HTMLInputElement

    root.render(<Checkbox checked indeterminate />)
    root.flush()
    assert.deepEqual([input.checked, input.indeterminate], [true, true])

    root.render(<Checkbox checked indeterminate={false} />)
    root.flush()
    assert.deepEqual([input.checked, input.indeterminate], [true, false])
    assert.equal(shown($('[data-slot="checkbox-indicator"]')), true)
  })

  it('leaves the mixed state alone when the caller passes none', async (t) => {
    let { $, root, cleanup } = render(<Checkbox />)
    t.after(cleanup)
    let input = $('input') as HTMLInputElement

    input.indeterminate = true
    root.render(<Checkbox checked />)
    root.flush()

    assert.equal(input.indeterminate, true)
  })

  it("tells the caller's change handler the new state, and clears the mixed state on a click", async (t) => {
    let changes: boolean[] = []
    let { $, act, cleanup } = render(
      <Checkbox indeterminate mix={on('change', (event) => void changes.push(event.currentTarget.checked))} />,
    )
    t.after(cleanup)
    let input = $('input') as HTMLInputElement

    await act(() => input.click())

    assert.deepEqual(changes, [true])
    assert.equal(input.indeterminate, false)
  })

  it('stays controlled: a parent that owns checked decides the next state', async (t) => {
    function Terms(handle: Handle) {
      let accepted = false
      return () => (
        <Checkbox
          checked={accepted}
          mix={on('change', (event) => {
            accepted = event.currentTarget.checked
            handle.update()
          })}
        />
      )
    }
    function Locked() {
      return () => <Checkbox checked={false} />
    }

    let terms = render(<Terms />)
    t.after(terms.cleanup)
    await terms.act(() => (terms.$('input') as HTMLInputElement).click())
    assert.equal((terms.$('input') as HTMLInputElement).checked, true)

    let locked = render(<Locked />)
    t.after(locked.cleanup)
    let input = locked.$('input') as HTMLInputElement
    await locked.act(async () => {
      input.click()
      await Promise.resolve()
    })
    assert.equal(input.checked, false)
  })

  it('submits its value only while checked, skips a disabled box, and resets to its default', async (t) => {
    let { $, act, cleanup } = render(
      <form>
        <Checkbox name="reminders" value="email" defaultChecked />
        <Checkbox name="reminders" value="sms" />
        <Checkbox name="reminders" value="fax" defaultChecked disabled />
      </form>,
    )
    t.after(cleanup)
    let form = $('form') as HTMLFormElement
    let [email, sms, fax] = [...form.querySelectorAll('input')]

    assert.deepEqual(new FormData(form).getAll('reminders'), ['email'])

    await act(() => {
      email.click()
      sms.click()
      fax.click()
    })
    assert.deepEqual(new FormData(form).getAll('reminders'), ['sms'])
    assert.equal(fax.checked, true)

    form.reset()
    assert.deepEqual(new FormData(form).getAll('reminders'), ['email'])
  })

  it('blocks a submission while a required box is unchecked', async (t) => {
    let { $, act, cleanup } = render(
      <form>
        <Checkbox name="terms" required />
      </form>,
    )
    t.after(cleanup)
    let form = $('form') as HTMLFormElement

    assert.equal(form.checkValidity(), false)
    await act(() => ($('input') as HTMLInputElement).click())
    assert.equal(form.checkValidity(), true)
  })

  it('works as many independent boxes', async (t) => {
    let { $$, act, cleanup } = render(
      <div>
        <Checkbox aria-label="One" />
        <Checkbox aria-label="Two" indeterminate />
        <Checkbox aria-label="Three" defaultChecked />
      </div>,
    )
    t.after(cleanup)
    let [one, two, three] = [...$$('input')] as HTMLInputElement[]

    await act(() => one.click())

    assert.deepEqual(
      [one, two, three].map((input) => [input.checked, input.indeterminate]),
      [
        [true, false],
        [false, true],
        [true, false],
      ],
    )
  })

  it("fills the box with the theme's primary color once checked, and lets the caller's css apply", async (t) => {
    let { $, act, cleanup } = render(
      <div style={{ '--primary': 'rgb(0, 128, 0)' }}>
        <Checkbox mix={css({ width: '1.25rem' })} />
      </div>,
    )
    t.after(cleanup)
    let input = $('input') as HTMLInputElement

    assert.equal(getComputedStyle(input).appearance, 'none')
    assert.equal(getComputedStyle(input).width, '20px')

    await act(() => input.click())
    assert.equal(getComputedStyle(input).backgroundColor, 'rgb(0, 128, 0)')
    assert.equal(getComputedStyle(input).borderTopColor, 'rgb(0, 128, 0)')
  })

  it('keeps a read-only box as it is through clicks on it and its label, fires no change, and stays focusable', async (t) => {
    let events: string[] = []
    let { $$, act, cleanup } = render(
      <div mix={[on('change', () => void events.push('change')), on('input', () => void events.push('input'))]}>
        <Checkbox id="paid" readOnly defaultChecked />
        <label for="paid">Paid</label>
        <Checkbox id="sent" readOnly />
        <label for="sent">Sent</label>
      </div>,
    )
    t.after(cleanup)
    let inputs = [...$$('input[data-slot="checkbox"]')] as HTMLInputElement[]

    await act(() => {
      for (let input of inputs) input.click()
      for (let label of $$('label')) (label as HTMLLabelElement).click()
    })

    assert.deepEqual(
      inputs.map((input) => input.checked),
      [true, false],
    )
    assert.deepEqual(events, [])
    for (let input of inputs) {
      assert.equal(input.disabled, false)
      assert.equal(input.getAttribute('aria-readonly'), 'true')
      assert.equal(input.hasAttribute('data-readonly'), true)
      input.focus()
      assert.equal(document.activeElement, input)
    }
  })

  it('submits a read-only box as usual, also through a form outside it, and nothing while unchecked', async (t) => {
    let { $, cleanup } = render(
      <div>
        <form id="invoice"></form>
        <Checkbox name="paid" value="yes" form="invoice" readOnly defaultChecked />
        <Checkbox name="sent" value="yes" form="invoice" readOnly />
      </div>,
    )
    t.after(cleanup)
    let form = $('form') as HTMLFormElement

    assert.deepEqual([...new FormData(form)], [['paid', 'yes']])
    assert.equal(form.elements.namedItem('paid'), $('input[name="paid"]'))
  })

  it('follows a controlled checked value while read-only', async (t) => {
    let { $, root, act, cleanup } = render(<Checkbox name="paid" checked={false} readOnly />)
    t.after(cleanup)
    let input = $('input') as HTMLInputElement

    root.render(<Checkbox name="paid" checked readOnly />)
    root.flush()
    assert.equal(input.checked, true)

    await act(async () => {
      input.click()
      await Promise.resolve()
    })
    assert.equal(input.checked, true)

    root.render(<Checkbox name="paid" checked={false} readOnly />)
    root.flush()
    assert.equal(input.checked, false)
  })

  it('changes again once read-only is off, keeps the new state once it is back on, and resets to its default', async (t) => {
    let changes: boolean[] = []
    let box = (readOnly: boolean) => (
      <form>
        <Checkbox
          name="paid"
          value="yes"
          defaultChecked
          readOnly={readOnly}
          mix={on('change', (event) => void changes.push(event.currentTarget.checked))}
        />
      </form>
    )
    let { $, root, act, cleanup } = render(box(true))
    t.after(cleanup)
    let form = $('form') as HTMLFormElement
    let input = $('input') as HTMLInputElement

    root.render(box(false))
    root.flush()
    assert.equal(input.hasAttribute('aria-readonly'), false)
    assert.equal(input.hasAttribute('data-readonly'), false)
    await act(() => input.click())
    assert.deepEqual(changes, [false])

    root.render(box(true))
    root.flush()
    await act(() => input.click())
    assert.deepEqual(changes, [false])
    assert.deepEqual([...new FormData(form)], [])

    form.reset()
    assert.equal(input.checked, true)
    assert.deepEqual([...new FormData(form)], [['paid', 'yes']])
  })

  it('treats a box that is both disabled and read-only as disabled', async (t) => {
    let { $, cleanup } = render(
      <form>
        <Checkbox name="paid" readOnly disabled defaultChecked />
      </form>,
    )
    t.after(cleanup)
    let input = $('input') as HTMLInputElement

    assert.equal(input.disabled, true)
    assert.equal(input.hasAttribute('aria-readonly'), false)
    assert.deepEqual([...new FormData($('form') as HTMLFormElement)], [])
  })

  it('serves a read-only box as a focusable stand-in that keeps its value, and hands the focus to the box once it runs', async (t) => {
    let node = (
      <form>
        <Checkbox id="paid" name="paid" defaultValue="confirmed" readOnly defaultChecked />
        <label for="paid">Paid</label>
      </form>
    )
    let container = await serverHtml(t, node)
    let form = container.querySelector('form') as HTMLFormElement
    let standIn = container.querySelector('button[role="checkbox"]') as HTMLButtonElement

    ;(container.querySelector('label') as HTMLLabelElement).click()
    standIn.click()
    assert.equal(standIn.getAttribute('aria-checked'), 'true')
    assert.equal(standIn.getAttribute('aria-readonly'), 'true')
    assert.equal(standIn.labels[0]?.textContent, 'Paid')
    assert.deepEqual([...new FormData(form)], [['paid', 'confirmed']])
    standIn.focus()
    assert.equal(document.activeElement, standIn)

    let { act, cleanup } = render(node, { container })
    t.after(cleanup)
    await act(() => settle())

    let input = container.querySelector('input[type="checkbox"]') as HTMLInputElement
    assert.equal(document.activeElement, input)
    assert.equal(input.checked, true)
    assert.equal(container.querySelectorAll('button, input[type="hidden"]').length, 0)
    assert.deepEqual([...new FormData(form)], [['paid', 'confirmed']])
  })
})
