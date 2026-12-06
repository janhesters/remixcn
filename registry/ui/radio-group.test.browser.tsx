import { on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { RadioGroup, RadioGroupItem } from './radio-group.tsx'

function checkedValues(container: ParentNode) {
  return [...container.querySelectorAll('input')].filter((input) => input.checked).map((input) => input.value)
}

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

describe('Radio Group in the browser', () => {
  it('selects one radio at a time, also from its label, and shows the dot on it', async (t) => {
    let { $, act, container, cleanup } = render(
      <RadioGroup defaultValue="default" aria-label="Density">
        <RadioGroupItem value="default" id="density-default" />
        <RadioGroupItem value="compact" id="density-compact" />
        <label for="density-compact">Compact</label>
      </RadioGroup>,
    )
    t.after(cleanup)

    await act(() => ($('label') as HTMLLabelElement).click())

    assert.deepEqual(checkedValues(container), ['compact'])
    let dots = [...container.querySelectorAll('[data-slot="radio-group-indicator"]')].map(shown)
    assert.deepEqual(dots, [false, true])
  })

  it('keeps groups without names apart', async (t) => {
    let { $$, act, cleanup } = render(
      <div>
        <RadioGroup aria-label="Plan" defaultValue="free">
          <RadioGroupItem value="free" />
          <RadioGroupItem value="pro" />
        </RadioGroup>
        <RadioGroup aria-label="Billing" defaultValue="monthly">
          <RadioGroupItem value="monthly" />
          <RadioGroupItem value="yearly" />
        </RadioGroup>
      </div>,
    )
    t.after(cleanup)
    let [plan, billing] = [...$$('[role="radiogroup"]')]

    await act(() => (plan.querySelector('[value="pro"]') as HTMLInputElement).click())

    assert.deepEqual(checkedValues(plan), ['pro'])
    assert.deepEqual(checkedValues(billing), ['monthly'])
  })

  it('submits the selected value, resets to the default, and blocks submission while a required group is empty', async (t) => {
    let { $, act, cleanup } = render(
      <form>
        <RadioGroup name="plan" defaultValue="free" aria-label="Plan">
          <RadioGroupItem value="free" />
          <RadioGroupItem value="pro" />
        </RadioGroup>
        <RadioGroup name="billing" required aria-label="Billing">
          <RadioGroupItem value="monthly" />
          <RadioGroupItem value="yearly" />
        </RadioGroup>
      </form>,
    )
    t.after(cleanup)
    let form = $('form') as HTMLFormElement

    assert.equal(form.checkValidity(), false)
    await act(() => {
      ;(form.querySelector('[value="pro"]') as HTMLInputElement).click()
      ;(form.querySelector('[value="yearly"]') as HTMLInputElement).click()
    })
    assert.equal(form.checkValidity(), true)
    assert.deepEqual(
      [...new FormData(form)],
      [
        ['plan', 'pro'],
        ['billing', 'yearly'],
      ],
    )

    form.reset()
    assert.deepEqual([...new FormData(form)], [['plan', 'free']])
  })

  it('leaves a disabled group out of the form and ignores clicks on it', async (t) => {
    let { $, act, cleanup } = render(
      <form>
        <RadioGroup name="battery" defaultValue="medium" disabled aria-label="Battery">
          <RadioGroupItem value="high" />
          <RadioGroupItem value="medium" />
        </RadioGroup>
      </form>,
    )
    t.after(cleanup)
    let form = $('form') as HTMLFormElement

    await act(() => (form.querySelector('[value="high"]') as HTMLInputElement).click())

    assert.deepEqual(checkedValues(form), ['medium'])
    assert.deepEqual([...new FormData(form)], [])
  })

  it('follows a controlled value, and a parent that owns it updates from change events', async (t) => {
    function Plan(handle: Handle) {
      let plan = 'free'
      return () => (
        <RadioGroup
          aria-label="Plan"
          value={plan}
          mix={on('change', (event) => {
            plan = (event.target as HTMLInputElement).value
            handle.update()
          })}
        >
          <RadioGroupItem value="free" />
          <RadioGroupItem value="pro" />
          <output>{plan}</output>
        </RadioGroup>
      )
    }
    let { $, act, container, cleanup } = render(<Plan />)
    t.after(cleanup)

    await act(() => ($('[value="pro"]') as HTMLInputElement).click())

    assert.deepEqual(checkedValues(container), ['pro'])
    assert.equal($('output')?.textContent, 'pro')
  })

  it('keeps the controlled radio selected when its owner declines a change, so the form keeps its value', async (t) => {
    let { $, act, cleanup } = render(
      <form>
        <RadioGroup name="plan" value="free" required aria-label="Plan">
          <RadioGroupItem value="free" />
          <RadioGroupItem value="pro" />
        </RadioGroup>
      </form>,
    )
    t.after(cleanup)
    let form = $('form') as HTMLFormElement

    await act(async () => {
      ;($('[value="pro"]') as HTMLInputElement).click()
      await new Promise((resolve) => setTimeout(resolve, 0))
    })

    assert.deepEqual(checkedValues(form), ['free'])
    assert.deepEqual([...new FormData(form)], [['plan', 'free']])
    assert.equal(form.checkValidity(), true)
  })

  it('follows an owner that accepts the change from an ancestor', async (t) => {
    function Billing(handle: Handle) {
      let period = 'monthly'
      return () => (
        <div
          mix={on('change', (event) => {
            period = (event.target as HTMLInputElement).value
            handle.update()
          })}
        >
          <RadioGroup aria-label="Billing" value={period}>
            <RadioGroupItem value="monthly" />
            <RadioGroupItem value="yearly" />
          </RadioGroup>
        </div>
      )
    }
    let { $, act, container, cleanup } = render(<Billing />)
    t.after(cleanup)

    await act(async () => {
      ;($('[value="yearly"]') as HTMLInputElement).click()
      await new Promise((resolve) => setTimeout(resolve, 0))
    })

    assert.deepEqual(checkedValues(container), ['yearly'])
  })

  it('updates the checked radio, disabled state and name when its props change', async (t) => {
    let group = (props: { value: string; disabled?: boolean; name?: string }) => (
      <RadioGroup aria-label="Size" {...props}>
        <RadioGroupItem value="small" />
        <RadioGroupItem value="large" />
      </RadioGroup>
    )
    let { root, container, cleanup } = render(group({ value: 'small' }))
    t.after(cleanup)

    root.render(group({ value: 'large', disabled: true, name: 'size' }))
    root.flush()

    let inputs = [...container.querySelectorAll('input')]
    assert.deepEqual(checkedValues(container), ['large'])
    assert.deepEqual(
      inputs.map((input) => [input.disabled, input.name]),
      [
        [true, 'size'],
        [true, 'size'],
      ],
    )
  })

  it('keeps the default and a later choice of an uncontrolled group when its owner renders again', async (t) => {
    let group = (label: string) => (
      <RadioGroup defaultValue="bank" aria-label={label}>
        <RadioGroupItem value="bank" />
        <RadioGroupItem value="wallet" />
      </RadioGroup>
    )
    let { root, act, container, cleanup } = render(group('Receiving method'))
    t.after(cleanup)

    root.render(group('Payout method'))
    root.flush()
    assert.deepEqual(checkedValues(container), ['bank'])

    await act(() => (container.querySelectorAll('input')[1] as HTMLInputElement).click())
    root.render(group('Receiving method'))
    root.flush()
    assert.deepEqual(checkedValues(container), ['wallet'])
  })

  it('keeps the selection of a read-only group through clicks on its radios and labels, and fires no change', async (t) => {
    let events: string[] = []
    let { $, $$, act, container, cleanup } = render(
      <RadioGroup
        defaultValue="monthly"
        readOnly
        aria-label="Billing"
        mix={[on('change', () => void events.push('change')), on('input', () => void events.push('input'))]}
      >
        <RadioGroupItem value="monthly" id="billing-monthly" />
        <RadioGroupItem value="yearly" id="billing-yearly" />
        <label for="billing-yearly">Yearly</label>
      </RadioGroup>,
    )
    t.after(cleanup)

    await act(() => {
      ;($('[value="yearly"]') as HTMLInputElement).click()
      ;($('label') as HTMLLabelElement).click()
    })

    assert.deepEqual(checkedValues(container), ['monthly'])
    assert.deepEqual(events, [])
    let group = $('[role="radiogroup"]') as HTMLElement
    assert.equal(group.getAttribute('aria-readonly'), 'true')
    assert.equal(group.hasAttribute('data-readonly'), true)
    for (let radio of [...$$('input[type="radio"]')] as HTMLInputElement[]) {
      assert.equal(radio.disabled, false)
      assert.equal(radio.hasAttribute('data-readonly'), true)
    }
  })

  it('moves focus but not the selection with the arrow keys of a read-only group, skipping disabled radios', async (t) => {
    let { $, act, container, cleanup } = render(
      <div>
        <RadioGroup defaultValue="a" readOnly aria-label="Letters">
          <RadioGroupItem value="a" />
          <RadioGroupItem value="b" disabled />
          <RadioGroupItem value="c" />
        </RadioGroup>
        <div dir="rtl">
          <RadioGroup defaultValue="x" readOnly aria-label="Right to left">
            <RadioGroupItem value="x" />
            <RadioGroupItem value="y" />
          </RadioGroup>
        </div>
      </div>,
    )
    t.after(cleanup)
    let press = async (radio: HTMLInputElement, key: string) => {
      let event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
      await act(() => void radio.dispatchEvent(event))
      return event.defaultPrevented
    }
    let radio = (value: string) => $(`[value="${value}"]`) as HTMLInputElement

    radio('a').focus()
    assert.equal(await press(radio('a'), 'ArrowDown'), true)
    assert.equal(document.activeElement, radio('c'))
    await press(radio('c'), 'ArrowRight')
    assert.equal(document.activeElement, radio('a'))
    await press(radio('a'), 'ArrowUp')
    assert.equal(document.activeElement, radio('c'))

    radio('x').focus()
    await press(radio('x'), 'ArrowLeft')
    assert.equal(document.activeElement, radio('y'))

    assert.equal(await press(radio('y'), 'Tab'), false)
    assert.deepEqual(checkedValues(container), ['a', 'x'])
  })

  it('keeps the selection of a read-only group when a caller stops the click or key from bubbling', async (t) => {
    let events: string[] = []
    let stop = [
      on<HTMLInputElement, 'click'>('click', (event) => event.stopPropagation()),
      on<HTMLInputElement, 'keydown'>('keydown', (event) => event.stopPropagation()),
    ]
    let { $, act, container, cleanup } = render(
      <RadioGroup defaultValue="monthly" readOnly aria-label="Billing">
        <RadioGroupItem value="monthly" mix={stop} />
        <RadioGroupItem
          value="yearly"
          id="stopped-yearly"
          mix={[...stop, on('change', () => void events.push('change')), on('input', () => void events.push('input'))]}
        />
        <label for="stopped-yearly">Yearly</label>
      </RadioGroup>,
    )
    t.after(cleanup)
    let monthly = $('[value="monthly"]') as HTMLInputElement

    await act(() => {
      ;($('[value="yearly"]') as HTMLInputElement).click()
      ;($('label') as HTMLLabelElement).click()
    })
    monthly.focus()
    let arrow = new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true })
    await act(() => void monthly.dispatchEvent(arrow))

    assert.deepEqual(checkedValues(container), ['monthly'])
    assert.deepEqual(events, [])
    assert.equal(arrow.defaultPrevented, true)
    assert.equal(document.activeElement, $('[value="yearly"]'))
  })

  it('skips hidden, inert and fieldset-disabled radios with the arrow keys of a read-only group', async (t) => {
    let { $, act, cleanup } = render(
      <RadioGroup defaultValue="a" readOnly aria-label="Letters">
        <RadioGroupItem value="a" />
        <div hidden>
          <RadioGroupItem value="b" />
        </div>
        <RadioGroupItem value="c" hidden />
        <fieldset disabled>
          <RadioGroupItem value="d" />
        </fieldset>
        <div inert>
          <RadioGroupItem value="e" />
        </div>
        <RadioGroupItem value="f" />
      </RadioGroup>,
    )
    t.after(cleanup)
    let radio = (value: string) => $(`[value="${value}"]`) as HTMLInputElement
    let press = (from: HTMLInputElement, key: string) =>
      act(() => void from.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })))

    radio('a').focus()
    await press(radio('a'), 'ArrowDown')
    assert.equal(document.activeElement, radio('f'))
    await press(radio('f'), 'ArrowDown')
    assert.equal(document.activeElement, radio('a'))
    await press(radio('a'), 'ArrowUp')
    assert.equal(document.activeElement, radio('f'))
  })

  it('submits the selection of a read-only group as usual, also through a form outside it', async (t) => {
    let { $, cleanup } = render(
      <div>
        <form id="billing"></form>
        <RadioGroup name="period" defaultValue="yearly" form="billing" readOnly aria-label="Billing">
          <RadioGroupItem value="monthly" />
          <RadioGroupItem value="yearly" />
        </RadioGroup>
        <RadioGroup name="plan" form="billing" readOnly aria-label="Plan">
          <RadioGroupItem value="free" />
        </RadioGroup>
      </div>,
    )
    t.after(cleanup)
    let form = $('form') as HTMLFormElement

    assert.deepEqual([...new FormData(form)], [['period', 'yearly']])
    assert.ok(form.elements.namedItem('period') instanceof RadioNodeList)
    assert.equal((form.elements.namedItem('period') as RadioNodeList).length, 2)
  })

  it('follows a controlled value while read-only', async (t) => {
    let group = (value: string) => (
      <RadioGroup name="plan" value={value} readOnly aria-label="Plan">
        <RadioGroupItem value="free" />
        <RadioGroupItem value="pro" />
      </RadioGroup>
    )
    let { $, root, act, container, cleanup } = render(group('free'))
    t.after(cleanup)

    root.render(group('pro'))
    root.flush()
    assert.deepEqual(checkedValues(container), ['pro'])

    await act(async () => {
      ;($('[value="free"]') as HTMLInputElement).click()
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    assert.deepEqual(checkedValues(container), ['pro'])
  })

  it('selects again once read-only is off, keeps that choice once it is back on, and resets to the default', async (t) => {
    let changes: string[] = []
    let group = (readOnly: boolean) => (
      <form>
        <RadioGroup
          name="plan"
          defaultValue="free"
          readOnly={readOnly}
          aria-label="Plan"
          mix={on('change', (event) => void changes.push((event.target as HTMLInputElement).value))}
        >
          <RadioGroupItem value="free" />
          <RadioGroupItem value="pro" />
        </RadioGroup>
      </form>
    )
    let { $, root, act, cleanup } = render(group(true))
    t.after(cleanup)
    let form = $('form') as HTMLFormElement

    root.render(group(false))
    root.flush()
    assert.equal(($('[role="radiogroup"]') as HTMLElement).hasAttribute('aria-readonly'), false)
    await act(() => ($('[value="pro"]') as HTMLInputElement).click())
    assert.deepEqual(changes, ['pro'])

    root.render(group(true))
    root.flush()
    await act(() => ($('[value="free"]') as HTMLInputElement).click())
    assert.deepEqual(changes, ['pro'])
    assert.deepEqual([...new FormData(form)], [['plan', 'pro']])

    form.reset()
    assert.deepEqual([...new FormData(form)], [['plan', 'free']])
  })

  it('treats a group that is both disabled and read-only as disabled', async (t) => {
    let { $, cleanup } = render(
      <form>
        <RadioGroup name="plan" defaultValue="free" readOnly disabled aria-label="Plan">
          <RadioGroupItem value="free" />
        </RadioGroup>
      </form>,
    )
    t.after(cleanup)

    assert.equal(($('input') as HTMLInputElement).disabled, true)
    assert.equal(($('[role="radiogroup"]') as HTMLElement).hasAttribute('aria-readonly'), false)
    assert.deepEqual([...new FormData($('form') as HTMLFormElement)], [])
  })

  it('serves a read-only group as focusable stand-ins that keep the selection, and hands the focus to the radio once it runs', async (t) => {
    let node = (
      <form>
        <RadioGroup name="period" defaultValue="yearly" readOnly aria-label="Billing">
          <RadioGroupItem value="monthly" id="period-monthly" />
          <label for="period-monthly">Monthly</label>
          <RadioGroupItem value="yearly" id="period-yearly" />
          <label for="period-yearly">Yearly</label>
        </RadioGroup>
      </form>
    )
    let container = await serverHtml(t, node)
    let form = container.querySelector('form') as HTMLFormElement
    let [monthly, yearly] = [...container.querySelectorAll('button[role="radio"]')] as HTMLButtonElement[]

    ;(container.querySelector('label') as HTMLLabelElement).click()
    monthly.click()
    assert.deepEqual(
      [monthly, yearly].map((radio) => [
        radio.getAttribute('aria-checked'),
        radio.tabIndex,
        radio.labels[0]?.textContent,
      ]),
      [
        ['false', -1, 'Monthly'],
        ['true', 0, 'Yearly'],
      ],
    )
    assert.deepEqual([...new FormData(form)], [['period', 'yearly']])
    yearly.focus()

    let { act, cleanup } = render(node, { container })
    t.after(cleanup)
    await act(() => settle())

    assert.equal(document.activeElement, container.querySelector('input[value="yearly"]'))
    assert.deepEqual(checkedValues(container), ['yearly'])
    assert.equal(container.querySelectorAll('button, input[type="hidden"]').length, 0)
    assert.deepEqual([...new FormData(form)], [['period', 'yearly']])
  })

  it('serves hidden and inert read-only stand-ins as unavailable, gives Tab to the others, and still submits the selection', async (t) => {
    let node = (
      <form>
        <RadioGroup name="period" defaultValue="yearly" readOnly aria-label="Billing">
          <RadioGroupItem value="monthly" />
          <RadioGroupItem value="yearly" hidden />
          <RadioGroupItem value="weekly" inert />
        </RadioGroup>
      </form>
    )
    hiddenRule(t)
    let container = await styledServerHtml(t, node)
    let form = container.querySelector('form') as HTMLFormElement
    let [monthly, yearly, weekly] = [...container.querySelectorAll('button[role="radio"]')] as HTMLButtonElement[]
    let yearlyRoot = () => container.querySelectorAll('[data-slot="radio-group-item-root"]')[1]!

    assert.deepEqual(
      [monthly, yearly, weekly].map((radio) => [radio.hidden, radio.inert, radio.getClientRects().length > 0]),
      [
        [false, false, true],
        [true, false, false],
        [false, true, true],
      ],
    )
    weekly.focus()
    assert.notEqual(document.activeElement, weekly)
    assert.equal(monthly.tabIndex, 0)
    assert.equal(paints(yearlyRoot()), false)
    assert.deepEqual([...new FormData(form)], [['period', 'yearly']])

    let { act, cleanup } = render(node, { container })
    t.after(cleanup)
    await act(() => settle())

    let radios = [...container.querySelectorAll('input[type="radio"]')] as HTMLInputElement[]
    assert.deepEqual(
      radios.map((radio) => [radio.value, radio.hidden, radio.inert]),
      [
        ['monthly', false, false],
        ['yearly', true, false],
        ['weekly', false, true],
      ],
    )
    assert.equal(paints(yearlyRoot()), false)
    assert.deepEqual([...new FormData(form)], [['period', 'yearly']])
  })

  it('lets a required read-only group without a selection block the form once it runs, and not as a stand-in', async (t) => {
    let node = (
      <form>
        <RadioGroup name="period" required readOnly aria-label="Billing">
          <RadioGroupItem value="monthly" />
          <RadioGroupItem value="yearly" />
        </RadioGroup>
      </form>
    )
    let container = await serverHtml(t, node)
    let form = container.querySelector('form') as HTMLFormElement

    assert.equal(form.checkValidity(), true)

    let { act, cleanup } = render(node, { container })
    t.after(cleanup)
    await act(() => settle())

    assert.equal(form.checkValidity(), false)
    await act(() => (container.querySelector('[value="yearly"]') as HTMLInputElement).click())
    assert.equal(form.checkValidity(), false)
    assert.deepEqual(checkedValues(container), [])
  })
})
