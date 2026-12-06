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

// The server's HTML with the style tags of its head, for tests that measure its layout.
async function styledServerHtml(t: { after(fn: () => void): void }, node: RemixNode) {
  let container = document.createElement('div')
  container.innerHTML = (await renderToString(node)).replace(/<head>([\s\S]*?)<\/head>/, '$1')
  document.body.append(container)
  t.after(() => container.remove())
  return container
}

// The theme's rule that lets hidden win over a component's own display.
function hiddenRule(t: { after(fn: () => void): void }) {
  let style = document.createElement('style')
  style.textContent = '[hidden]:where(:not([hidden="until-found"])) { display: none !important; }'
  document.head.append(style)
  t.after(() => style.remove())
}

// Whether the element or any part inside it has a box on the page.
function paints(element: Element) {
  return [element, ...element.querySelectorAll('*')].some((part) => part.getClientRects().length > 0)
}

async function settle() {
  for (let index = 0; index < 3; index++) {
    await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)))
  }
}

let sinks = 0

// Submits the form as the browser does, into a frame of its own, and returns
// the entries the browser sends, or undefined when validation blocks it.
function submitNatively(form: HTMLFormElement) {
  let sink = document.createElement('iframe')
  sink.name = `checkbox-sink-${++sinks}`
  document.body.append(sink)
  form.target = sink.name
  form.action = 'about:blank'
  let sent: string[][] | undefined
  let record = (event: FormDataEvent) => (sent = [...event.formData].map(([name, value]) => [name, String(value)]))
  let quiet = (event: Event) => event.preventDefault()
  form.addEventListener('formdata', record)
  form.addEventListener('invalid', quiet, true)
  form.requestSubmit()
  form.removeEventListener('formdata', record)
  form.removeEventListener('invalid', quiet, true)
  sink.remove()
  return sent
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

  it('lets a required, unchecked read-only box without an unchecked value block the form once it runs, and not as a stand-in', async (t) => {
    let node = (
      <form>
        <Checkbox name="terms" required readOnly />
      </form>
    )
    let container = await serverHtml(t, node)
    let form = container.querySelector('form') as HTMLFormElement

    assert.equal(form.checkValidity(), true)

    let { act, cleanup } = render(node, { container })
    t.after(cleanup)
    await act(() => settle())

    assert.equal(form.checkValidity(), false)
    await act(() => (container.querySelector('input') as HTMLInputElement).click())
    assert.equal(form.checkValidity(), false)
  })

  it('serves a hidden or inert read-only box as a stand-in that stays unavailable, and still submits its value', async (t) => {
    hiddenRule(t)
    let node = (
      <form>
        <Checkbox name="paid" value="yes" defaultChecked readOnly hidden />
        <Checkbox name="sent" value="yes" defaultChecked readOnly inert />
      </form>
    )
    let container = await styledServerHtml(t, node)
    let [hidden, inert] = [...container.querySelectorAll('button')] as HTMLButtonElement[]
    let [hiddenRoot] = [...container.querySelectorAll('[data-slot="checkbox-root"]')]

    assert.deepEqual([hidden.hidden, paints(hiddenRoot!)], [true, false])
    assert.equal(inert.inert, true)
    inert.focus()
    assert.notEqual(document.activeElement, inert)
    assert.deepEqual(
      [...new FormData(container.querySelector('form') as HTMLFormElement)],
      [
        ['paid', 'yes'],
        ['sent', 'yes'],
      ],
    )

    let { act, cleanup } = render(node, { container })
    t.after(cleanup)
    await act(() => settle())
    assert.equal(paints(container.querySelector('[data-slot="checkbox-root"]')!), false)
  })

  describe('with an unchecked value', () => {
    it('submits it once while unchecked and its value once while checked, natively and through FormData', async (t) => {
      let { $, act, cleanup } = render(
        <form>
          <Checkbox name="paid" value="yes" uncheckedValue="no" />
        </form>,
      )
      t.after(cleanup)
      let form = $('form') as HTMLFormElement
      let input = $('input') as HTMLInputElement

      assert.deepEqual([...new FormData(form)], [['paid', 'no']])
      assert.deepEqual(submitNatively(form), [['paid', 'no']])
      assert.equal(input.hasAttribute('uncheckedvalue'), false)

      await act(() => input.click())
      assert.deepEqual([...new FormData(form)], [['paid', 'yes']])
      assert.deepEqual(submitNatively(form), [['paid', 'yes']])

      await act(() => input.click())
      assert.deepEqual([...new FormData(form)], [['paid', 'no']])
    })

    it('takes an empty string as a value, and submits nothing without one', async (t) => {
      let { $, cleanup } = render(
        <form>
          <Checkbox name="paid" uncheckedValue="" />
          <Checkbox name="sent" />
        </form>,
      )
      t.after(cleanup)

      assert.deepEqual([...new FormData($('form') as HTMLFormElement)], [['paid', '']])
    })

    it('sends nothing for a disabled, unnamed or fieldset-disabled box', async (t) => {
      let { $, act, cleanup } = render(
        <form>
          <Checkbox name="disabled" uncheckedValue="no" disabled />
          <Checkbox uncheckedValue="no" />
          <Checkbox name="" uncheckedValue="no" />
          <fieldset disabled>
            <Checkbox name="fieldset" uncheckedValue="no" />
          </fieldset>
        </form>,
      )
      t.after(cleanup)
      let form = $('form') as HTMLFormElement

      assert.deepEqual([...new FormData(form)], [])

      await act(() => {
        ;($('fieldset') as HTMLFieldSetElement).disabled = false
      })
      assert.deepEqual([...new FormData(form)], [['fieldset', 'no']])
    })

    it('submits through the form its form attribute names, and only there', async (t) => {
      let { $, cleanup } = render(
        <div>
          <form id="invoice"></form>
          <form id="other">
            <Checkbox name="paid" uncheckedValue="no" form="invoice" />
          </form>
        </div>,
      )
      t.after(cleanup)

      assert.deepEqual([...new FormData($('#invoice') as HTMLFormElement)], [['paid', 'no']])
      assert.deepEqual([...new FormData($('#other') as HTMLFormElement)], [])
      assert.deepEqual(submitNatively($('#invoice') as HTMLFormElement), [['paid', 'no']])
    })

    it('submits it once to a form inside a shadow root, also after a reset and beside a field of the same name', async (t) => {
      let host = document.createElement('div')
      document.body.append(host)
      t.after(() => host.remove())
      let container = document.createElement('div')
      host.attachShadow({ mode: 'open' }).append(container)
      let { $, act, cleanup } = render(
        <form>
          <Checkbox name="paid" value="yes" uncheckedValue="no" defaultChecked />
          <input type="hidden" name="paid" value="always" />
        </form>,
        { container },
      )
      t.after(cleanup)
      let form = $('form') as HTMLFormElement

      assert.deepEqual(new FormData(form).getAll('paid'), ['yes', 'always'])
      await act(() => ($('input') as HTMLInputElement).click())
      assert.deepEqual(new FormData(form).getAll('paid'), ['always', 'no'])
      assert.deepEqual(submitNatively(form), [
        ['paid', 'always'],
        ['paid', 'no'],
      ])

      form.reset()
      assert.deepEqual(new FormData(form).getAll('paid'), ['yes', 'always'])
    })

    it('submits it once to a form outside the document, rendered there or detached later', async (t) => {
      let detached = document.createElement('div')
      let early = render(
        <form>
          <Checkbox name="paid" uncheckedValue="no" />
        </form>,
        { container: detached },
      )
      t.after(early.cleanup)
      assert.deepEqual([...new FormData(early.$('form') as HTMLFormElement)], [['paid', 'no']])

      let later = render(
        <form>
          <Checkbox name="sent" uncheckedValue="no" />
          <Checkbox name="seen" uncheckedValue="no" disabled />
        </form>,
      )
      t.after(later.cleanup)
      let form = later.$('form') as HTMLFormElement
      form.remove()
      assert.deepEqual([...new FormData(form)], [['sent', 'no']])
    })

    it('follows the form its form attribute names once that form appears, then the forms it moves to, also once they leave the document, once the browser reports the move', async (t) => {
      let { $, cleanup } = render(
        <div>
          <form id="first">
            <Checkbox name="paid" uncheckedValue="no" form="later" />
          </form>
          <form id="second"></form>
        </div>,
      )
      t.after(cleanup)
      let first = $('#first') as HTMLFormElement
      let second = $('#second') as HTMLFormElement
      let later = document.createElement('form')
      later.id = 'later'
      first.after(later)
      t.after(() => later.remove())

      assert.deepEqual([...new FormData(later)], [['paid', 'no']])
      assert.deepEqual([...new FormData(first)], [])

      ;($('input') as HTMLInputElement).removeAttribute('form')
      assert.deepEqual([...new FormData(later)], [])
      assert.deepEqual([...new FormData(first)], [['paid', 'no']])
      let root = $('[data-slot="checkbox-root"]') as HTMLElement
      second.append(root)
      assert.deepEqual([...new FormData(second)], [['paid', 'no']])
      assert.deepEqual([...new FormData(first)], [])

      second.remove()
      assert.deepEqual([...new FormData(second)], [['paid', 'no']])
      let third = document.createElement('form')
      document.body.append(third)
      t.after(() => third.remove())
      third.append(root)
      await new Promise((resolve) => setTimeout(resolve, 0))
      third.remove()
      assert.deepEqual([...new FormData(third)], [['paid', 'no']])

      let assembled = document.createElement('form')
      assembled.innerHTML = '<input type="hidden" name="ticket" value="1">'
      document.body.append(assembled)
      assembled.append(root)
      assembled.remove()
      await new Promise((resolve) => setTimeout(resolve, 0))
      assert.deepEqual(
        [...new FormData(assembled)],
        [
          ['ticket', '1'],
          ['paid', 'no'],
        ],
      )
    })

    it("gives the form's input handler and its own change handler one entry as it turns on and off", async (t) => {
      let form: HTMLFormElement | undefined
      let reads: FormDataEntryValue[][] = []
      let read = () => void reads.push(new FormData(form).getAll('paid'))
      let { $, act, cleanup } = render(
        <form mix={on('input', read)}>
          <Checkbox name="paid" value="yes" uncheckedValue="no" mix={on('change', read)} />
          <input type="hidden" name="paid" value="always" />
        </form>,
      )
      t.after(cleanup)
      form = $('form') as HTMLFormElement
      let input = $('input') as HTMLInputElement

      await act(() => input.click())
      await act(() => input.click())
      assert.deepEqual(reads, [
        ['yes', 'always'],
        ['yes', 'always'],
        ['always', 'no'],
        ['always', 'no'],
      ])
      assert.equal(new FormData(form).get('paid'), 'always')
    })

    it('keeps the entries of other controls with the same name', async (t) => {
      let { $, cleanup } = render(
        <form>
          <Checkbox name="days" value="mon" uncheckedValue="none" defaultChecked />
          <Checkbox name="days" value="tue" uncheckedValue="none" />
          <input type="hidden" name="days" value="always" />
        </form>,
      )
      t.after(cleanup)

      assert.deepEqual(new FormData($('form') as HTMLFormElement).getAll('days'), ['mon', 'always', 'none'])
    })

    it('follows a reset, a controlled update and a script that sets checked', async (t) => {
      let box = (checked?: boolean) => (
        <form>
          <Checkbox name="paid" value="yes" uncheckedValue="no" defaultChecked />
          <Checkbox name="sent" value="yes" uncheckedValue="no" checked={checked} />
        </form>
      )
      let { $, $$, root, act, cleanup } = render(box(false))
      t.after(cleanup)
      let form = $('form') as HTMLFormElement
      let [paid, sent] = [...$$('input')] as HTMLInputElement[]

      await act(() => paid.click())
      assert.deepEqual(
        [...new FormData(form)],
        [
          ['paid', 'no'],
          ['sent', 'no'],
        ],
      )

      form.reset()
      assert.deepEqual(new FormData(form).getAll('paid'), ['yes'])

      root.render(box(true))
      root.flush()
      assert.deepEqual(new FormData(form).getAll('sent'), ['yes'])
      root.render(box(false))
      root.flush()
      assert.deepEqual(new FormData(form).getAll('sent'), ['no'])

      sent.checked = true
      assert.deepEqual(new FormData(form).getAll('sent'), ['yes'])
    })

    it('follows a new unchecked value, and stops once it is gone', async (t) => {
      let box = (uncheckedValue?: string) => (
        <form>
          <Checkbox name="paid" uncheckedValue={uncheckedValue} />
        </form>
      )
      let { $, root, cleanup } = render(box('no'))
      t.after(cleanup)
      let form = $('form') as HTMLFormElement

      root.render(box('later'))
      root.flush()
      assert.deepEqual([...new FormData(form)], [['paid', 'later']])

      root.render(box(undefined))
      root.flush()
      assert.deepEqual([...new FormData(form)], [])
    })

    it('lets a required box block the submission while it is unchecked', async (t) => {
      let { $, act, cleanup } = render(
        <form>
          <Checkbox name="terms" value="accepted" uncheckedValue="declined" required />
        </form>,
      )
      t.after(cleanup)
      let form = $('form') as HTMLFormElement

      assert.equal(submitNatively(form), undefined)
      await act(() => ($('input') as HTMLInputElement).click())
      assert.deepEqual(submitNatively(form), [['terms', 'accepted']])
    })

    it('submits it for a read-only box, which keeps its state', async (t) => {
      let { $, act, cleanup } = render(
        <form>
          <Checkbox name="paid" value="yes" uncheckedValue="no" readOnly />
        </form>,
      )
      t.after(cleanup)
      let form = $('form') as HTMLFormElement

      await act(() => ($('input') as HTMLInputElement).click())
      assert.deepEqual([...new FormData(form)], [['paid', 'no']])
    })

    it('submits it once from a read-only stand-in, before and after the box runs', async (t) => {
      let node = (
        <form id="invoice">
          <Checkbox id="paid" name="paid" value="yes" uncheckedValue="no" form="invoice" readOnly />
        </form>
      )
      let container = await serverHtml(t, node)
      let form = container.querySelector('form') as HTMLFormElement

      assert.ok(container.querySelector('button[role="checkbox"]'))
      assert.deepEqual([...new FormData(form)], [['paid', 'no']])

      let { act, cleanup } = render(node, { container })
      t.after(cleanup)
      await act(() => settle())

      assert.equal(container.querySelector('button, input[type="hidden"]'), null)
      assert.deepEqual([...new FormData(form)], [['paid', 'no']])
    })

    it('keeps a required read-only stand-in from submitting its unchecked value, before and after the box runs', async (t) => {
      let node = (
        <form>
          <input type="hidden" name="invoice" value="42" />
          <Checkbox name="terms" value="accepted" uncheckedValue="declined" required readOnly />
        </form>
      )
      let container = await serverHtml(t, node)
      let form = container.querySelector('form') as HTMLFormElement

      assert.equal(submitNatively(form), undefined)

      let { act, cleanup } = render(node, { container })
      t.after(cleanup)
      await act(() => settle())

      assert.equal(container.querySelectorAll('input[type="checkbox"]').length, 1)
      assert.equal(submitNatively(form), undefined)
    })

    it('lays the required field over the stand-in without changing its size', async (t) => {
      let container = await styledServerHtml(
        t,
        <div>
          <Checkbox name="terms" uncheckedValue="declined" required readOnly />
          <Checkbox name="terms" uncheckedValue="declined" readOnly />
        </div>,
      )
      let [required, plain] = [...container.querySelectorAll('[data-slot="checkbox-root"]')].map((root) =>
        root.getBoundingClientRect(),
      )
      let field = container.querySelector('[data-slot="checkbox-read-only-required"]') as HTMLInputElement
      let standIn = container.querySelector('button[role="checkbox"]') as HTMLButtonElement

      assert.deepEqual([required!.width, required!.height], [plain!.width, plain!.height])
      assert.deepEqual(
        [field.getBoundingClientRect().width, field.getBoundingClientRect().height],
        [standIn.getBoundingClientRect().width, standIn.getBoundingClientRect().height],
      )
      assert.equal(field.validity.valueMissing, true)
    })

    it('submits a checked required read-only stand-in as usual', async (t) => {
      let container = await serverHtml(
        t,
        <form>
          <Checkbox name="terms" value="accepted" uncheckedValue="declined" required readOnly defaultChecked />
        </form>,
      )

      assert.deepEqual(submitNatively(container.querySelector('form') as HTMLFormElement), [['terms', 'accepted']])
    })
  })
})
