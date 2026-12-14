import { on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { switchControl } from './switch.tsx'

// Where the thumb, the track's own ::after, sits from the track's left padding edge.
function thumbOffset(container: Element) {
  let input = container.querySelector('input') as HTMLInputElement
  return parseFloat(getComputedStyle(input, '::after').left)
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

describe('switchControl() in the browser', () => {
  it('turns on from its label and moves the thumb to the end', async (t) => {
    let { $, act, container, cleanup } = render(
      <div>
        <input type="checkbox" role="switch" id="airplane" mix={switchControl()} />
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
        <input type="checkbox" role="switch" aria-label="Bluetooth" mix={switchControl()} />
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
        <input type="checkbox" role="switch" aria-label="Small" mix={switchControl({ size: 'sm' })} />
        <input type="checkbox" role="switch" aria-label="Default" mix={switchControl()} />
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
        <input type="checkbox" role="switch" name="wifi" defaultChecked mix={switchControl()} />
        <input type="checkbox" role="switch" name="bluetooth" value="enabled" mix={switchControl()} />
        <input type="checkbox" role="switch" name="nfc" disabled mix={switchControl()} />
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
        <input
          type="checkbox"
          role="switch"
          aria-label="Share across devices"
          checked={enabled}
          mix={[
            switchControl(),
            on('change', (event) => {
              enabled = event.currentTarget.checked
              handle.update()
            }),
          ]}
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
    let { $, root, cleanup } = render(
      <input type="checkbox" role="switch" aria-label="Focus" checked={false} mix={switchControl()} />,
    )
    t.after(cleanup)
    let input = $('input') as HTMLInputElement

    root.render(<input type="checkbox" role="switch" aria-label="Focus" checked mix={switchControl({ size: 'sm' })} />)
    root.flush()

    assert.equal(input.checked, true)
    assert.equal(input.getBoundingClientRect().width, 24)
  })

  it('keeps a read-only switch as it is through clicks on it and its label, fires no change, and stays focusable', async (t) => {
    let events: string[] = []
    let { $$, act, cleanup } = render(
      <div mix={[on('change', () => void events.push('change')), on('input', () => void events.push('input'))]}>
        <input type="checkbox" role="switch" id="paid" defaultChecked mix={switchControl({ readOnly: true })} />
        <label for="paid">Paid</label>
        <input type="checkbox" role="switch" id="sent" mix={switchControl({ readOnly: true })} />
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
        <input
          type="checkbox"
          role="switch"
          name="paid"
          value="yes"
          form="invoice"
          defaultChecked
          mix={switchControl({ readOnly: true })}
        />
        <input
          type="checkbox"
          role="switch"
          name="sent"
          value="yes"
          form="invoice"
          mix={switchControl({ readOnly: true })}
        />
      </div>,
    )
    t.after(cleanup)
    let form = $('form') as HTMLFormElement

    assert.deepEqual([...new FormData(form)], [['paid', 'yes']])
    assert.equal(form.elements.namedItem('paid'), $('input[name="paid"]'))
  })

  it('follows a controlled checked value while read-only', async (t) => {
    let { $, root, act, cleanup } = render(
      <input type="checkbox" role="switch" name="paid" checked={false} mix={switchControl({ readOnly: true })} />,
    )
    t.after(cleanup)
    let input = $('input') as HTMLInputElement

    root.render(<input type="checkbox" role="switch" name="paid" checked mix={switchControl({ readOnly: true })} />)
    root.flush()
    assert.equal(input.checked, true)

    await act(async () => {
      input.click()
      await Promise.resolve()
    })
    assert.equal(input.checked, true)

    root.render(
      <input type="checkbox" role="switch" name="paid" checked={false} mix={switchControl({ readOnly: true })} />,
    )
    root.flush()
    assert.equal(input.checked, false)
  })

  it('changes again once read-only is off, keeps the new state once it is back on, and resets to its default', async (t) => {
    let changes: boolean[] = []
    let box = (readOnly: boolean) => (
      <form>
        <input
          type="checkbox"
          role="switch"
          name="paid"
          value="yes"
          defaultChecked
          mix={[
            switchControl({ readOnly: readOnly }),
            on('change', (event) => void changes.push(event.currentTarget.checked)),
          ]}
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
        <input
          type="checkbox"
          role="switch"
          name="paid"
          disabled
          defaultChecked
          mix={switchControl({ readOnly: true })}
        />
      </form>,
    )
    t.after(cleanup)
    let input = $('input') as HTMLInputElement

    assert.equal(input.disabled, true)
    assert.equal(input.hasAttribute('aria-readonly'), false)
    assert.deepEqual([...new FormData($('form') as HTMLFormElement)], [])
  })

  it('renders a read-only switch disabled until it runs, while the hidden input beside it submits its value, then enables it and keeps its state', async (t) => {
    let node = (
      <form>
        <input type="checkbox" role="switch" id="autopay" defaultChecked mix={switchControl({ readOnly: true })} />
        <label for="autopay">Pay automatically</label>
        <input type="hidden" name="autopay" value="scheduled" />
      </form>
    )
    let container = await serverHtml(t, node)
    let form = container.querySelector('form') as HTMLFormElement
    let input = container.querySelector('input[type="checkbox"]') as HTMLInputElement
    let label = container.querySelector('label') as HTMLLabelElement

    label.click()
    input.click()
    assert.deepEqual([input.checked, input.disabled], [true, true])
    assert.equal(input.getAttribute('role'), 'switch')
    assert.equal(input.getAttribute('aria-readonly'), 'true')
    assert.deepEqual([...new FormData(form)], [['autopay', 'scheduled']])

    let { act, cleanup } = render(node, { container })
    t.after(cleanup)
    await act(() => settle())

    assert.equal(container.querySelector('input[type="checkbox"]'), input, 'hydrated in place')
    assert.equal(input.disabled, false)
    await act(() => {
      label.click()
      input.click()
    })
    assert.equal(input.checked, true)
    input.focus()
    assert.equal(document.activeElement, input)
    assert.deepEqual([...new FormData(form)], [['autopay', 'scheduled']])
  })

  it('keeps the enabled look while the server renders a read-only switch disabled, and dims a disabled one', async (t) => {
    let container = await styledServerHtml(
      t,
      <div>
        <input type="checkbox" role="switch" aria-label="Autopay" mix={switchControl({ readOnly: true })} />
        <input type="checkbox" role="switch" aria-label="Reminders" disabled mix={switchControl()} />
      </div>,
    )
    let [readOnly, disabled] = [...container.querySelectorAll('input')]

    assert.equal(readOnly.disabled, true)
    assert.equal(getComputedStyle(readOnly).opacity, '1')
    assert.equal(getComputedStyle(disabled).opacity, '0.5')
  })

  it('lets a required, unchecked read-only switch without an unchecked value block the form once it runs, and not as a stand-in', async (t) => {
    let node = (
      <form>
        <input type="checkbox" role="switch" name="terms" required mix={switchControl({ readOnly: true })} />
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

  describe('with an unchecked value', () => {
    it('submits it once while unchecked and its value once while checked, natively and through FormData', async (t) => {
      let { $, act, cleanup } = render(
        <form>
          <input type="checkbox" role="switch" name="paid" value="yes" mix={switchControl({ uncheckedValue: 'no' })} />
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
          <input type="checkbox" role="switch" name="paid" mix={switchControl({ uncheckedValue: '' })} />
          <input type="checkbox" role="switch" name="sent" mix={switchControl()} />
        </form>,
      )
      t.after(cleanup)

      assert.deepEqual([...new FormData($('form') as HTMLFormElement)], [['paid', '']])
    })

    it('sends nothing for a disabled, unnamed or fieldset-disabled switch', async (t) => {
      let { $, act, cleanup } = render(
        <form>
          <input type="checkbox" role="switch" name="disabled" disabled mix={switchControl({ uncheckedValue: 'no' })} />
          <input type="checkbox" role="switch" mix={switchControl({ uncheckedValue: 'no' })} />
          <input type="checkbox" role="switch" name="" mix={switchControl({ uncheckedValue: 'no' })} />
          <fieldset disabled>
            <input type="checkbox" role="switch" name="fieldset" mix={switchControl({ uncheckedValue: 'no' })} />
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
            <input
              type="checkbox"
              role="switch"
              name="paid"
              form="invoice"
              mix={switchControl({ uncheckedValue: 'no' })}
            />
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
          <input
            type="checkbox"
            role="switch"
            name="paid"
            value="yes"
            defaultChecked
            mix={switchControl({ uncheckedValue: 'no' })}
          />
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
          <input type="checkbox" role="switch" name="paid" mix={switchControl({ uncheckedValue: 'no' })} />
        </form>,
        { container: detached },
      )
      t.after(early.cleanup)
      assert.deepEqual([...new FormData(early.$('form') as HTMLFormElement)], [['paid', 'no']])

      let later = render(
        <form>
          <input type="checkbox" role="switch" name="sent" mix={switchControl({ uncheckedValue: 'no' })} />
          <input type="checkbox" role="switch" name="seen" disabled mix={switchControl({ uncheckedValue: 'no' })} />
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
            <input
              type="checkbox"
              role="switch"
              name="paid"
              form="later"
              mix={switchControl({ uncheckedValue: 'no' })}
            />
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
      let root = $('input') as HTMLElement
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
          <input
            type="checkbox"
            role="switch"
            name="paid"
            value="yes"
            mix={[switchControl({ uncheckedValue: 'no' }), on('change', read)]}
          />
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
          <input
            type="checkbox"
            role="switch"
            name="days"
            value="mon"
            defaultChecked
            mix={switchControl({ uncheckedValue: 'none' })}
          />
          <input
            type="checkbox"
            role="switch"
            name="days"
            value="tue"
            mix={switchControl({ uncheckedValue: 'none' })}
          />
          <input type="hidden" name="days" value="always" />
        </form>,
      )
      t.after(cleanup)

      assert.deepEqual(new FormData($('form') as HTMLFormElement).getAll('days'), ['mon', 'always', 'none'])
    })

    it('follows a reset, a controlled update and a script that sets checked', async (t) => {
      let control = (checked?: boolean) => (
        <form>
          <input
            type="checkbox"
            role="switch"
            name="paid"
            value="yes"
            defaultChecked
            mix={switchControl({ uncheckedValue: 'no' })}
          />
          <input
            type="checkbox"
            role="switch"
            name="sent"
            value="yes"
            checked={checked}
            mix={switchControl({ uncheckedValue: 'no' })}
          />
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
          <input type="checkbox" role="switch" name="paid" mix={switchControl({ uncheckedValue: uncheckedValue })} />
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
          <input
            type="checkbox"
            role="switch"
            name="terms"
            value="accepted"
            required
            mix={switchControl({ uncheckedValue: 'declined' })}
          />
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
          <input
            type="checkbox"
            role="switch"
            name="paid"
            value="yes"
            mix={switchControl({ uncheckedValue: 'no', readOnly: true })}
          />
        </form>,
      )
      t.after(cleanup)
      let form = $('form') as HTMLFormElement

      await act(() => ($('input') as HTMLInputElement).click())
      assert.deepEqual([...new FormData(form)], [['paid', 'no']])
    })
  })
})
