import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'

import { radio, radioGroup } from './radio-group.tsx'

function checkedValues(container: ParentNode) {
  return [...container.querySelectorAll('input')].filter((input) => input.checked).map((input) => input.value)
}

// Browser tests run without theme.css, so give the tokens these tests measure a value.
function mount(t: TestContext, node: RemixNode) {
  let container = document.createElement('div')
  container.style.setProperty('--spacing', '4px')
  container.style.setProperty('--input', 'rgb(128, 128, 128)')
  container.style.setProperty('--primary', 'rgb(0, 0, 255)')
  container.style.setProperty('--primary-foreground', 'rgb(255, 255, 255)')
  container.style.setProperty('--destructive', 'rgb(255, 0, 0)')
  document.body.append(container)
  t.after(() => container.remove())

  let result = render(node, { container })
  t.after(result.cleanup)
  return result
}

function press(target: HTMLElement, key: string) {
  let event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
  target.dispatchEvent(event)
  return event.defaultPrevented
}

const tick = () => new Promise((resolve) => setTimeout(resolve, 0))

describe('radio() in the browser', () => {
  it('draws the ring on a plain radio, fills it while checked and draws the dot on its own ::after', async (t) => {
    let { $, act } = mount(
      t,
      <div>
        <input type="radio" name="plan" value="free" defaultChecked aria-label="Free" mix={radio()} />
        <input type="radio" name="plan" value="pro" aria-label="Pro" mix={radio()} />
      </div>,
    )
    let [free, pro] = [$('[value="free"]'), $('[value="pro"]')] as HTMLInputElement[]
    let dot = (input: HTMLInputElement) => getComputedStyle(input, '::after')

    assert.equal(getComputedStyle(free!).appearance, 'none')
    assert.equal(getComputedStyle(free!).width, '16px')
    assert.equal(getComputedStyle(free!).borderTopLeftRadius.startsWith('9999'), true)
    assert.equal(getComputedStyle(free!).backgroundColor, 'rgb(0, 0, 255)')
    assert.equal(dot(free!).width, '8px')
    assert.equal(dot(free!).backgroundColor, 'rgb(255, 255, 255)')
    assert.equal(dot(pro!).content, 'none')

    await act(() => pro!.click())

    assert.equal(dot(free!).content, 'none')
    assert.equal(dot(pro!).width, '8px')
    assert.equal(getComputedStyle(free!).borderTopColor, 'rgb(128, 128, 128)')
  })

  it('marks an invalid radio with the destructive border and dims a disabled one', async (t) => {
    let { $ } = mount(
      t,
      <div>
        <input type="radio" name="way" value="email" aria-invalid="true" aria-label="Email" mix={radio()} />
        <input type="radio" name="way" value="post" disabled aria-label="Post" mix={radio()} />
      </div>,
    )

    assert.equal(getComputedStyle($('[value="email"]') as Element).borderTopColor, 'rgb(255, 0, 0)')
    assert.equal(getComputedStyle($('[value="post"]') as Element).opacity, '0.5')
  })

  it('mounts from the server HTML with its slot and type, and lets a css() mixed in after it win', async (t) => {
    let mounted = await mountMixins<HTMLInputElement>(
      t,
      <input name="plan" value="pro" aria-label="Pro" mix={[radio(), css({ width: '20px' })]} />,
      { server: true },
    )

    assert.equal(mounted.element.type, 'radio')
    assert.equal(mounted.element.dataset.slot, 'radio-group-item')
    assert.equal(getComputedStyle(mounted.element).width, '20px')
  })
})

describe('radioGroup() in the browser', () => {
  it('selects one radio at a time, also from a label, and keeps two groups with other names apart', async (t) => {
    let { $, $$, act } = mount(
      t,
      <div>
        <div aria-label="Plan" mix={radioGroup()}>
          <input type="radio" name="plan" value="free" defaultChecked aria-label="Free" mix={radio()} />
          <input type="radio" name="plan" value="pro" id="plan-pro" mix={radio()} />
          <label for="plan-pro">Pro</label>
        </div>
        <div aria-label="Billing" mix={radioGroup()}>
          <input type="radio" name="billing" value="monthly" defaultChecked aria-label="Monthly" mix={radio()} />
          <input type="radio" name="billing" value="yearly" aria-label="Yearly" mix={radio()} />
        </div>
      </div>,
    )
    let [plan, billing] = [...$$('[role="radiogroup"]')] as HTMLElement[]

    await act(() => ($('label') as HTMLLabelElement).click())

    assert.deepEqual(checkedValues(plan!), ['pro'])
    assert.deepEqual(checkedValues(billing!), ['monthly'])
  })

  it('submits the checked value, resets to the default, and blocks the form while a required group is empty', async (t) => {
    let { $, act } = mount(
      t,
      <form>
        <div aria-label="Plan" mix={radioGroup()}>
          <input type="radio" name="plan" value="free" defaultChecked aria-label="Free" mix={radio()} />
          <input type="radio" name="plan" value="pro" aria-label="Pro" mix={radio()} />
        </div>
        <fieldset aria-required="true" mix={radioGroup()}>
          <legend>Billing</legend>
          <input type="radio" name="billing" value="monthly" required aria-label="Monthly" mix={radio()} />
          <input type="radio" name="billing" value="yearly" required aria-label="Yearly" mix={radio()} />
        </fieldset>
      </form>,
    )
    let form = $('form') as HTMLFormElement

    assert.equal(form.checkValidity(), false)
    await act(() => {
      ;($('[value="pro"]') as HTMLInputElement).click()
      ;($('[value="yearly"]') as HTMLInputElement).click()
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

  // Regression: hydration dropped a group's starting choice; https://github.com/janhesters/remixcn/issues/1500
  it('keeps the starting choice, or one made before the script ran, once the server HTML hydrates', async (t) => {
    let group = (
      <form>
        <div role="radiogroup" aria-label="Plan" mix={radioGroup()}>
          <input type="radio" name="plan" value="free" aria-label="Free" mix={radio()} />
          <input type="radio" name="plan" value="pro" defaultChecked aria-label="Pro" mix={radio()} />
        </div>
      </form>
    )
    for (let chosen of ['pro', 'free']) {
      let container = document.createElement('div')
      container.innerHTML = await serverHtml(group)
      document.body.append(container)
      t.after(() => container.remove())
      if (chosen === 'free') container.querySelector<HTMLInputElement>('[value="free"]')!.click()

      let { cleanup } = render(group, { container })
      t.after(cleanup)
      let form = container.querySelector('form')!
      assert.deepEqual(checkedValues(container), [chosen])
      assert.equal(new FormData(form).get('plan'), chosen)
      form.reset()
      assert.deepEqual(checkedValues(container), ['pro'])
    }
  })

  it('leaves a disabled fieldset out of the form and ignores clicks on its radios', async (t) => {
    let { $, act } = mount(
      t,
      <form>
        <fieldset disabled mix={radioGroup()}>
          <legend>Battery</legend>
          <input type="radio" name="battery" value="high" aria-label="High" mix={radio()} />
          <input type="radio" name="battery" value="medium" defaultChecked aria-label="Medium" mix={radio()} />
        </fieldset>
      </form>,
    )

    await act(() => ($('[value="high"]') as HTMLInputElement).click())

    assert.deepEqual(checkedValues($('form') as HTMLFormElement), ['medium'])
    assert.deepEqual([...new FormData($('form') as HTMLFormElement)], [])
  })

  it('follows an owner that accepts each change, also when it listens on an ancestor', async (t) => {
    function Billing(handle: Handle) {
      let period = 'monthly'
      return () => (
        <div
          mix={on('change', (event) => {
            period = (event.target as HTMLInputElement).value
            handle.update()
          })}
        >
          <div aria-label="Billing" mix={radioGroup({ value: period })}>
            <input type="radio" name="period" value="monthly" checked={period === 'monthly'} mix={radio()} />
            <input type="radio" name="period" value="yearly" checked={period === 'yearly'} mix={radio()} />
          </div>
          <output>{period}</output>
        </div>
      )
    }
    let { $, act, container } = mount(t, <Billing />)

    await act(async () => {
      ;($('[value="yearly"]') as HTMLInputElement).click()
      await tick()
    })

    assert.deepEqual(checkedValues(container), ['yearly'])
    assert.equal($('output')?.textContent, 'yearly')
  })

  it('checks the radio of its value again when the owner keeps it, so the form keeps that value', async (t) => {
    let changes: string[] = []
    let { $, act } = mount(
      t,
      <form>
        <div
          aria-label="Plan"
          mix={[
            radioGroup({ value: 'free' }),
            on('change', (event) => void changes.push((event.target as HTMLInputElement).value)),
          ]}
        >
          <input type="radio" name="plan" value="free" checked required mix={radio()} />
          <input type="radio" name="plan" value="pro" checked={false} required mix={radio()} />
        </div>
      </form>,
    )
    let form = $('form') as HTMLFormElement

    await act(async () => {
      ;($('[value="pro"]') as HTMLInputElement).click()
      await tick()
    })

    assert.deepEqual(changes, ['pro'])
    assert.deepEqual(checkedValues(form), ['free'])
    assert.deepEqual([...new FormData(form)], [['plan', 'free']])
    assert.equal(form.checkValidity(), true)
  })

  it('restores only its own radios, not those of a group nested in it or beside it with the same name', async (t) => {
    let { $, act } = mount(
      t,
      <div>
        <div aria-label="Outer" mix={radioGroup({ value: 'a' })}>
          <input type="radio" name="outer" value="a" checked mix={radio()} />
          <input type="radio" name="outer" value="b" checked={false} mix={radio()} />
          <div aria-label="Inner" mix={radioGroup()}>
            <input type="radio" name="inner" value="x" defaultChecked mix={radio()} />
            <input type="radio" name="inner" value="y" mix={radio()} />
          </div>
        </div>
      </div>,
    )

    await act(async () => {
      ;($('[value="y"]') as HTMLInputElement).click()
      await tick()
    })

    assert.equal(($('[value="y"]') as HTMLInputElement).checked, true)
    assert.equal(($('[value="a"]') as HTMLInputElement).checked, true)
  })

  it('keeps the selection of a read-only group through clicks on its radios and labels, and fires no change', async (t) => {
    let events: string[] = []
    let { $, act, container } = mount(
      t,
      <div
        aria-label="Billing"
        mix={[
          radioGroup({ readOnly: true }),
          on('change', () => void events.push('change')),
          on('input', () => void events.push('input')),
        ]}
      >
        <input type="radio" name="period" value="monthly" defaultChecked aria-label="Monthly" mix={radio()} />
        <input type="radio" name="period" value="yearly" id="period-yearly" mix={radio()} />
        <label for="period-yearly">Yearly</label>
      </div>,
    )

    await act(() => {
      ;($('[value="yearly"]') as HTMLInputElement).click()
      ;($('label') as HTMLLabelElement).click()
    })

    assert.deepEqual(checkedValues(container), ['monthly'])
    assert.deepEqual(events, [])
    let group = $('[role="radiogroup"]') as HTMLElement
    assert.equal(group.getAttribute('aria-readonly'), 'true')
    assert.equal(group.hasAttribute('data-readonly'), true)
  })

  it('moves focus but not the selection with the arrow keys of a read-only group, mirrored in right-to-left text', async (t) => {
    let { $, container } = mount(
      t,
      <div>
        <div aria-label="Letters" mix={radioGroup({ readOnly: true })}>
          <input type="radio" name="letters" value="a" defaultChecked mix={radio()} />
          <input type="radio" name="letters" value="b" disabled mix={radio()} />
          <input type="radio" name="letters" value="c" mix={radio()} />
        </div>
        <div dir="rtl" aria-label="Right to left" mix={radioGroup({ readOnly: true })}>
          <input type="radio" name="rtl" value="x" defaultChecked mix={radio()} />
          <input type="radio" name="rtl" value="y" mix={radio()} />
        </div>
      </div>,
    )
    let at = (value: string) => $(`[value="${value}"]`) as HTMLInputElement

    at('a').focus()
    assert.equal(press(at('a'), 'ArrowDown'), true)
    assert.equal(document.activeElement, at('c'))
    press(at('c'), 'ArrowRight')
    assert.equal(document.activeElement, at('a'))
    press(at('a'), 'ArrowUp')
    assert.equal(document.activeElement, at('c'))

    at('x').focus()
    press(at('x'), 'ArrowLeft')
    assert.equal(document.activeElement, at('y'))

    assert.equal(press(at('y'), 'Tab'), false)
    assert.deepEqual(checkedValues(container), ['a', 'x'])
  })

  it('skips hidden, inert and fieldset-disabled radios with the arrow keys of a read-only group', async (t) => {
    let { $ } = mount(
      t,
      <div aria-label="Letters" mix={radioGroup({ readOnly: true })}>
        <input type="radio" name="letters" value="a" defaultChecked mix={radio()} />
        <div hidden>
          <input type="radio" name="letters" value="b" mix={radio()} />
        </div>
        <input type="radio" name="letters" value="c" style={{ visibility: 'hidden' }} mix={radio()} />
        <fieldset disabled>
          <input type="radio" name="letters" value="d" mix={radio()} />
        </fieldset>
        <div inert>
          <input type="radio" name="letters" value="e" mix={radio()} />
        </div>
        <input type="radio" name="letters" value="f" mix={radio()} />
      </div>,
    )
    let at = (value: string) => $(`[value="${value}"]`) as HTMLInputElement

    at('a').focus()
    press(at('a'), 'ArrowDown')
    assert.equal(document.activeElement, at('f'))
    press(at('f'), 'ArrowDown')
    assert.equal(document.activeElement, at('a'))
    press(at('a'), 'ArrowUp')
    assert.equal(document.activeElement, at('f'))
  })

  it('keeps a read-only selection when a caller stops the click or key on a radio', async (t) => {
    let events: string[] = []
    let stop = [
      on<HTMLInputElement, 'click'>('click', (event) => event.stopPropagation()),
      on<HTMLInputElement, 'keydown'>('keydown', (event) => event.stopPropagation()),
    ]
    let { $, act, container } = mount(
      t,
      <div aria-label="Billing" mix={radioGroup({ readOnly: true })}>
        <input type="radio" name="period" value="monthly" defaultChecked mix={[radio(), ...stop]} />
        <input
          type="radio"
          name="period"
          value="yearly"
          id="stopped-yearly"
          mix={[radio(), ...stop, on('change', () => void events.push('change'))]}
        />
        <label for="stopped-yearly">Yearly</label>
      </div>,
    )
    let monthly = $('[value="monthly"]') as HTMLInputElement

    await act(() => {
      ;($('[value="yearly"]') as HTMLInputElement).click()
      ;($('label') as HTMLLabelElement).click()
    })
    monthly.focus()
    let prevented = press(monthly, 'ArrowDown')

    assert.deepEqual(checkedValues(container), ['monthly'])
    assert.deepEqual(events, [])
    assert.equal(prevented, true)
    assert.equal(document.activeElement, $('[value="yearly"]'))
  })

  it('leaves the radios of a group nested in a read-only one to that group', async (t) => {
    let { $, act } = mount(
      t,
      <div aria-label="Outer" mix={radioGroup({ readOnly: true })}>
        <input type="radio" name="outer" value="a" defaultChecked mix={radio()} />
        <div aria-label="Inner" mix={radioGroup()}>
          <input type="radio" name="inner" value="x" defaultChecked mix={radio()} />
          <input type="radio" name="inner" value="y" mix={radio()} />
        </div>
      </div>,
    )

    await act(() => ($('[value="y"]') as HTMLInputElement).click())

    assert.equal(($('[value="y"]') as HTMLInputElement).checked, true)
  })

  it('selects again once read-only is off, keeps that choice once it is back on, and still submits and resets', async (t) => {
    let changes: string[] = []
    let group = (readOnly: boolean) => (
      <form>
        <div
          aria-label="Plan"
          mix={[
            radioGroup({ readOnly }),
            on('change', (event) => void changes.push((event.target as HTMLInputElement).value)),
          ]}
        >
          <input type="radio" name="plan" value="free" defaultChecked mix={radio()} />
          <input type="radio" name="plan" value="pro" mix={radio()} />
        </div>
      </form>
    )
    let { $, root, act } = mount(t, group(true))
    let form = $('form') as HTMLFormElement
    let element = $('[role="radiogroup"]') as HTMLElement

    root.render(group(false))
    root.flush()
    assert.equal(element.hasAttribute('aria-readonly'), false)
    assert.equal(element.hasAttribute('data-readonly'), false)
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

  it('hydrates a read-only group from the server HTML, unlocks its radios, keeps the focused one, and holds the selection', async (t) => {
    let element = (
      <div aria-label="Billing" mix={radioGroup({ readOnly: true })}>
        <input type="radio" name="hydrated-period" value="monthly" mix={radio({ readOnly: true })} />
        <input type="radio" name="hydrated-period" value="yearly" defaultChecked mix={radio({ readOnly: true })} />
        <input type="radio" name="hydrated-period" value="weekly" disabled mix={radio({ readOnly: true })} />
      </div>
    )
    let server = document.createElement('div')
    server.innerHTML = await serverHtml(element)
    assert.deepEqual(
      [...server.querySelectorAll('input')].map((input) => input.disabled),
      [true, false, true],
    )

    let mounted = await mountMixins(t, element, { server: true })
    let group = mounted.element
    let [monthly, yearly, weekly] = [...group.querySelectorAll('input')]
    await mounted.act(() => {})

    assert.equal(group.getAttribute('role'), 'radiogroup')
    assert.equal(group.getAttribute('aria-readonly'), 'true')
    assert.equal(monthly!.disabled, false)
    assert.equal(monthly!.hasAttribute('data-locked'), false)
    assert.equal(weekly!.disabled, true)
    yearly!.focus()
    await mounted.act(() => monthly!.click())
    assert.equal(yearly!.checked, true)
    press(yearly!, 'ArrowDown')
    assert.equal(document.activeElement, monthly)
    assert.equal(yearly!.checked, true)
  })

  it('stops holding the selection once it is removed from the element', async (t) => {
    let mounted = await mountMixins(
      t,
      <div aria-label="Billing" mix={radioGroup({ readOnly: true })}>
        <input type="radio" name="removed-period" value="monthly" defaultChecked mix={radio()} />
        <input type="radio" name="removed-period" value="yearly" mix={radio()} />
      </div>,
    )

    await mounted.update({
      element: (
        <div aria-label="Billing">
          <input type="radio" name="removed-period" value="monthly" defaultChecked mix={radio()} />
          <input type="radio" name="removed-period" value="yearly" mix={radio()} />
        </div>
      ),
    })
    let yearly = mounted.element.querySelector('[value="yearly"]') as HTMLInputElement
    await mounted.act(() => yearly.click())

    assert.equal(yearly.checked, true)
    assert.equal(mounted.element.hasAttribute('aria-readonly'), false)
    assert.equal(mounted.element.hasAttribute('role'), false)
  })
})
