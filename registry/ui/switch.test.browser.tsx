import { on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { Switch } from './switch.tsx'

function thumbOffset(container: Element) {
  let input = container.querySelector('input') as HTMLInputElement
  let thumb = container.querySelector('[data-slot="switch-thumb"]') as HTMLElement
  return thumb.getBoundingClientRect().left - input.getBoundingClientRect().left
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
  sink.name = `switch-sink-${++sinks}`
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

describe('Switch in the browser', () => {
  it('turns on from its label and moves the thumb to the end', async (t) => {
    let { $, act, container, cleanup } = render(
      <div>
        <Switch id="airplane" />
        <label for="airplane">Airplane mode</label>
      </div>,
    )
    t.after(cleanup)
    let off = thumbOffset(container)

    await act(() => ($('label') as HTMLLabelElement).click())

    assert.equal(($('input') as HTMLInputElement).checked, true)
    // 32px track, 16px thumb and 1px borders: the thumb moves 14px.
    assert.equal(Math.round(thumbOffset(container) - off), 14)
  })

  it('moves the thumb the other way in right-to-left text', async (t) => {
    let { $, act, container, cleanup } = render(
      <div dir="rtl">
        <Switch aria-label="Bluetooth" />
      </div>,
    )
    t.after(cleanup)
    let off = thumbOffset(container)

    await act(() => ($('input') as HTMLInputElement).click())

    assert.equal(Math.round(thumbOffset(container) - off), -14)
  })

  it('draws the small size smaller', async (t) => {
    let { $$, cleanup } = render(
      <div>
        <Switch aria-label="Small" size="sm" />
        <Switch aria-label="Default" />
      </div>,
    )
    t.after(cleanup)
    let [small, regular] = [...$$('input')].map((input) => input.getBoundingClientRect())

    assert.deepEqual([small.width, regular.width], [24, 32])
    assert.ok(small.height < regular.height)
  })

  it('submits its value while on, ignores clicks while disabled, and resets to its default', async (t) => {
    let { $, act, cleanup } = render(
      <form>
        <Switch name="wifi" defaultChecked />
        <Switch name="bluetooth" value="enabled" />
        <Switch name="nfc" disabled />
      </form>,
    )
    t.after(cleanup)
    let form = $('form') as HTMLFormElement
    let [wifi, bluetooth, nfc] = [...form.querySelectorAll('input')]

    assert.deepEqual([...new FormData(form)], [['wifi', 'on']])
    await act(() => {
      wifi.click()
      bluetooth.click()
      nfc.click()
    })
    assert.deepEqual([...new FormData(form)], [['bluetooth', 'enabled']])
    assert.equal(nfc.checked, false)

    form.reset()
    assert.deepEqual([...new FormData(form)], [['wifi', 'on']])
  })

  it('follows a controlled checked prop and reports changes through native change events', async (t) => {
    function Setting(handle: Handle) {
      let enabled = true
      return () => (
        <Switch
          aria-label="Share across devices"
          checked={enabled}
          mix={on('change', (event) => {
            enabled = event.currentTarget.checked
            handle.update()
          })}
        />
      )
    }
    let { $, act, cleanup } = render(<Setting />)
    t.after(cleanup)
    let input = $('input') as HTMLInputElement

    await act(() => input.click())
    assert.equal(input.checked, false)

    await act(() => input.click())
    assert.equal(input.checked, true)
  })

  it('updates when its props change', async (t) => {
    let { $, root, cleanup } = render(<Switch aria-label="Focus" checked={false} />)
    t.after(cleanup)
    let input = $('input') as HTMLInputElement

    root.render(<Switch aria-label="Focus" checked size="sm" />)
    root.flush()

    assert.equal(input.checked, true)
    assert.equal(input.getBoundingClientRect().width, 24)
  })

  it('keeps a read-only switch as it is through clicks on it and its label, fires no change, and stays focusable', async (t) => {
    let events: string[] = []
    let { $$, act, cleanup } = render(
      <div mix={[on('change', () => void events.push('change')), on('input', () => void events.push('input'))]}>
        <Switch id="paid" readOnly defaultChecked />
        <label for="paid">Paid</label>
        <Switch id="sent" readOnly />
        <label for="sent">Sent</label>
      </div>,
    )
    t.after(cleanup)
    let inputs = [...$$('input[data-slot="switch"]')] as HTMLInputElement[]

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

  it('submits a read-only switch as usual, also through a form outside it, and nothing while unchecked', async (t) => {
    let { $, cleanup } = render(
      <div>
        <form id="invoice"></form>
        <Switch name="paid" value="yes" form="invoice" readOnly defaultChecked />
        <Switch name="sent" value="yes" form="invoice" readOnly />
      </div>,
    )
    t.after(cleanup)
    let form = $('form') as HTMLFormElement

    assert.deepEqual([...new FormData(form)], [['paid', 'yes']])
    assert.equal(form.elements.namedItem('paid'), $('input[name="paid"]'))
  })

  it('follows a controlled checked value while read-only', async (t) => {
    let { $, root, act, cleanup } = render(<Switch name="paid" checked={false} readOnly />)
    t.after(cleanup)
    let input = $('input') as HTMLInputElement

    root.render(<Switch name="paid" checked readOnly />)
    root.flush()
    assert.equal(input.checked, true)

    await act(async () => {
      input.click()
      await Promise.resolve()
    })
    assert.equal(input.checked, true)

    root.render(<Switch name="paid" checked={false} readOnly />)
    root.flush()
    assert.equal(input.checked, false)
  })

  it('changes again once read-only is off, keeps the new state once it is back on, and resets to its default', async (t) => {
    let changes: boolean[] = []
    let box = (readOnly: boolean) => (
      <form>
        <Switch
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

  it('treats a switch that is both disabled and read-only as disabled', async (t) => {
    let { $, cleanup } = render(
      <form>
        <Switch name="paid" readOnly disabled defaultChecked />
      </form>,
    )
    t.after(cleanup)
    let input = $('input') as HTMLInputElement

    assert.equal(input.disabled, true)
    assert.equal(input.hasAttribute('aria-readonly'), false)
    assert.deepEqual([...new FormData($('form') as HTMLFormElement)], [])
  })

  it('serves a read-only switch as a focusable stand-in that keeps its value, and hands the focus to the switch once it runs', async (t) => {
    let node = (
      <form>
        <Switch id="paid" name="paid" defaultValue="confirmed" readOnly defaultChecked />
        <label for="paid">Paid</label>
      </form>
    )
    let container = await serverHtml(t, node)
    let form = container.querySelector('form') as HTMLFormElement
    let standIn = container.querySelector('button[role="switch"]') as HTMLButtonElement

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
  it('lets a required, unchecked read-only switch without an unchecked value block the form once it runs, and not as a stand-in', async (t) => {
    let node = (
      <form>
        <Switch name="terms" required readOnly />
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

  it('serves a hidden or inert read-only switch as a stand-in that stays unavailable, and still submits its value', async (t) => {
    hiddenRule(t)
    let node = (
      <form>
        <Switch name="paid" value="yes" defaultChecked readOnly hidden />
        <Switch name="sent" value="yes" defaultChecked readOnly inert />
      </form>
    )
    let container = await styledServerHtml(t, node)
    let [hidden, inert] = [...container.querySelectorAll('button')] as HTMLButtonElement[]
    let [hiddenRoot] = [...container.querySelectorAll('[data-slot="switch-root"]')]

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
    assert.equal(paints(container.querySelector('[data-slot="switch-root"]')!), false)
  })

  describe('with an unchecked value', () => {
    it('submits it once while unchecked and its value once while checked, natively and through FormData', async (t) => {
      let { $, act, cleanup } = render(
        <form>
          <Switch name="paid" value="yes" uncheckedValue="no" />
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
          <Switch name="paid" uncheckedValue="" />
          <Switch name="sent" />
        </form>,
      )
      t.after(cleanup)

      assert.deepEqual([...new FormData($('form') as HTMLFormElement)], [['paid', '']])
    })

    it('sends nothing for a disabled, unnamed or fieldset-disabled switch', async (t) => {
      let { $, act, cleanup } = render(
        <form>
          <Switch name="disabled" uncheckedValue="no" disabled />
          <Switch uncheckedValue="no" />
          <Switch name="" uncheckedValue="no" />
          <fieldset disabled>
            <Switch name="fieldset" uncheckedValue="no" />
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
            <Switch name="paid" uncheckedValue="no" form="invoice" />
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
          <Switch name="paid" value="yes" uncheckedValue="no" defaultChecked />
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
          <Switch name="paid" uncheckedValue="no" />
        </form>,
        { container: detached },
      )
      t.after(early.cleanup)
      assert.deepEqual([...new FormData(early.$('form') as HTMLFormElement)], [['paid', 'no']])

      let later = render(
        <form>
          <Switch name="sent" uncheckedValue="no" />
          <Switch name="seen" uncheckedValue="no" disabled />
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
            <Switch name="paid" uncheckedValue="no" form="later" />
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
      let root = $('[data-slot="switch-root"]') as HTMLElement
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
          <Switch name="paid" value="yes" uncheckedValue="no" mix={on('change', read)} />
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
          <Switch name="days" value="mon" uncheckedValue="none" defaultChecked />
          <Switch name="days" value="tue" uncheckedValue="none" />
          <input type="hidden" name="days" value="always" />
        </form>,
      )
      t.after(cleanup)

      assert.deepEqual(new FormData($('form') as HTMLFormElement).getAll('days'), ['mon', 'always', 'none'])
    })

    it('follows a reset, a controlled update and a script that sets checked', async (t) => {
      let control = (checked?: boolean) => (
        <form>
          <Switch name="paid" value="yes" uncheckedValue="no" defaultChecked />
          <Switch name="sent" value="yes" uncheckedValue="no" checked={checked} />
        </form>
      )
      let { $, $$, root, act, cleanup } = render(control(false))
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

      root.render(control(true))
      root.flush()
      assert.deepEqual(new FormData(form).getAll('sent'), ['yes'])
      root.render(control(false))
      root.flush()
      assert.deepEqual(new FormData(form).getAll('sent'), ['no'])

      sent.checked = true
      assert.deepEqual(new FormData(form).getAll('sent'), ['yes'])
    })

    it('follows a new unchecked value, and stops once it is gone', async (t) => {
      let control = (uncheckedValue?: string) => (
        <form>
          <Switch name="paid" uncheckedValue={uncheckedValue} />
        </form>
      )
      let { $, root, cleanup } = render(control('no'))
      t.after(cleanup)
      let form = $('form') as HTMLFormElement

      root.render(control('later'))
      root.flush()
      assert.deepEqual([...new FormData(form)], [['paid', 'later']])

      root.render(control(undefined))
      root.flush()
      assert.deepEqual([...new FormData(form)], [])
    })

    it('lets a required switch block the submission while it is unchecked', async (t) => {
      let { $, act, cleanup } = render(
        <form>
          <Switch name="terms" value="accepted" uncheckedValue="declined" required />
        </form>,
      )
      t.after(cleanup)
      let form = $('form') as HTMLFormElement

      assert.equal(submitNatively(form), undefined)
      await act(() => ($('input') as HTMLInputElement).click())
      assert.deepEqual(submitNatively(form), [['terms', 'accepted']])
    })

    it('submits it for a read-only switch, which keeps its state', async (t) => {
      let { $, act, cleanup } = render(
        <form>
          <Switch name="paid" value="yes" uncheckedValue="no" readOnly />
        </form>,
      )
      t.after(cleanup)
      let form = $('form') as HTMLFormElement

      await act(() => ($('input') as HTMLInputElement).click())
      assert.deepEqual([...new FormData(form)], [['paid', 'no']])
    })

    it('submits it once from a read-only stand-in, before and after the switch runs', async (t) => {
      let node = (
        <form id="invoice">
          <Switch id="paid" name="paid" value="yes" uncheckedValue="no" form="invoice" readOnly />
        </form>
      )
      let container = await serverHtml(t, node)
      let form = container.querySelector('form') as HTMLFormElement

      assert.ok(container.querySelector('button[role="switch"]'))
      assert.deepEqual([...new FormData(form)], [['paid', 'no']])

      let { act, cleanup } = render(node, { container })
      t.after(cleanup)
      await act(() => settle())

      assert.equal(container.querySelector('button, input[type="hidden"]'), null)
      assert.deepEqual([...new FormData(form)], [['paid', 'no']])
    })

    it('keeps a required read-only stand-in from submitting its unchecked value, before and after the switch runs', async (t) => {
      let node = (
        <form>
          <input type="hidden" name="invoice" value="42" />
          <Switch name="terms" value="accepted" uncheckedValue="declined" required readOnly />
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
          <Switch name="terms" uncheckedValue="declined" required readOnly />
          <Switch name="terms" uncheckedValue="declined" readOnly />
        </div>,
      )
      let [required, plain] = [...container.querySelectorAll('[data-slot="switch-root"]')].map((root) =>
        root.getBoundingClientRect(),
      )
      let field = container.querySelector('[data-slot="switch-read-only-required"]') as HTMLInputElement
      let standIn = container.querySelector('button[role="switch"]') as HTMLButtonElement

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
          <Switch name="terms" value="accepted" uncheckedValue="declined" required readOnly defaultChecked />
        </form>,
      )

      assert.deepEqual(submitNatively(container.querySelector('form') as HTMLFormElement), [['terms', 'accepted']])
    })
  })
})
