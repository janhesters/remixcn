import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'
import { nativeSelect } from './native-select.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

// The browser tests run without theme.css, so the container sets the tokens they measure.
const tokens = {
  '--input': 'rgb(120, 120, 120)',
  '--destructive': 'rgb(200, 0, 0)',
  '--muted-foreground': 'rgb(10, 20, 30)',
  '--spacing': '4px',
}

function select(container: HTMLElement, name: string) {
  let found = container.querySelector(`select[name="${name}"]`)
  assert.ok(found instanceof HTMLSelectElement, `no select named ${name}`)
  return found
}

function choose(element: HTMLSelectElement, value: string) {
  element.value = value
  element.dispatchEvent(new Event('input', { bubbles: true }))
  element.dispatchEvent(new Event('change', { bubbles: true }))
}

/** Picks options of a multiple select as a user would, which fires input and change. */
function pick(element: HTMLSelectElement, values: string[]) {
  for (let option of element.options) option.selected = values.includes(option.value)
  element.dispatchEvent(new Event('input', { bubbles: true }))
  element.dispatchEvent(new Event('change', { bubbles: true }))
}

function selectedValues(element: HTMLSelectElement) {
  return [...element.selectedOptions].map((option) => option.value)
}

const countries = [
  <option key="ch" value="ch">
    Switzerland
  </option>,
  <option key="de" value="de">
    Germany
  </option>,
  <option key="at" value="at">
    Austria
  </option>,
]

const names: Record<string, string> = { ch: 'Switzerland', de: 'Germany', at: 'Austria' }

function startingOn(country: string) {
  return Object.entries(names).map(([value, name]) => (
    <option key={value} value={value} mix={nativeSelect.option({ selected: value === country })}>
      {name}
    </option>
  ))
}

// The form starts on Germany until Refuse moves its start to Austria, as a refused form's values would.
function StartingCountry(handle: Handle) {
  let start = 'de'

  return () => (
    <form>
      <select name="country" mix={nativeSelect()}>
        {startingOn(start)}
      </select>
      <button
        type="button"
        mix={on('click', () => {
          start = 'at'
          void handle.update()
        })}
      >
        Refuse
      </button>
    </form>
  )
}

// The owner keeps the country, and accepts every change except Austria.
function ControlledCountry(handle: Handle) {
  let country = 'ch'

  return () => (
    <div>
      <select
        name="country"
        value={country}
        mix={[
          nativeSelect(),
          on('change', (event) => {
            let next = event.currentTarget.value
            if (next !== 'at') country = next
            void handle.update()
          }),
        ]}
      >
        {countries}
      </select>
      <output>{country}</output>
    </div>
  )
}

// The owner keeps the tags and declines every choice that marks an invoice paid.
function Tags(handle: Handle) {
  let tags = ['urgent']

  return () => (
    <div>
      <select
        name="tags"
        multiple
        value={tags}
        mix={[
          nativeSelect(),
          on('change', (event) => {
            let picked = selectedValues(event.currentTarget)
            if (!picked.includes('paid')) tags = picked
            void handle.update()
          }),
        ]}
      >
        <option value="urgent">Urgent</option>
        <option value="draft">Draft</option>
        <option value="paid">Paid</option>
      </select>
      <button
        type="button"
        mix={on('click', () => {
          tags = ['draft', 'paid']
          void handle.update()
        })}
      >
        Settle
      </button>
    </div>
  )
}

describe('nativeSelect() in the browser', () => {
  it("runs the caller's events and styles on the native select, and follows a changed size", async (t) => {
    let changes: string[] = []
    let mounted = await mountMixins<HTMLSelectElement>(
      t,
      <select
        name="country"
        mix={[
          nativeSelect({ size: 'sm' }),
          on('change', (event) => void changes.push(event.currentTarget.value)),
          css({ width: '15rem' }),
        ]}
      >
        {countries}
      </select>,
    )

    await mounted.act(() => choose(mounted.element, 'at'))

    assert.deepEqual(changes, ['at'])
    assert.equal(mounted.element.getBoundingClientRect().width, 240)
    assert.equal(mounted.element.dataset.size, 'sm')

    await mounted.update({
      element: (
        <select
          name="country"
          mix={[
            nativeSelect(),
            on('change', (event) => void changes.push(event.currentTarget.value)),
            css({ width: '15rem' }),
          ]}
        >
          {countries}
        </select>
      ),
    })
    assert.equal(mounted.element.dataset.size, 'default')
    assert.equal(mounted.element.value, 'at', 'the choice stays')
  })

  it('hydrates the server HTML in place and keeps a choice made before it, and the reset to its starting option', async (t) => {
    let html = (
      <form>
        <select name="country" mix={nativeSelect()}>
          {startingOn('de')}
        </select>
      </form>
    )
    // serverHtml() renders in the browser, where nativeSelect.option() writes no attribute, so the
    // option gets the selected that Node's server writes, as native-select.test.tsx checks.
    let rendered = await serverHtml(html)
    assert.match(rendered, /<option value="de">/)
    let container = document.createElement('div')
    container.innerHTML = rendered.replace('<option value="de">', '<option value="de" selected>')
    document.body.append(container)
    t.after(() => container.remove())
    let server = select(container, 'country')
    assert.equal(server.value, 'de', 'the server HTML')
    server.value = 'at'

    let { act, cleanup } = render(html, { container })
    t.after(cleanup)
    await act(() => {})

    assert.equal(select(container, 'country'), server, 'hydration keeps the select')
    assert.equal(server.value, 'at')
    assert.equal(server.dataset.slot, 'native-select')
    await act(() => container.querySelector('form')!.reset())
    assert.equal(server.value, 'de')
  })

  it('starts on the option nativeSelect.option() marks, and a form reset returns to it, also once a render moves it', async (t) => {
    let { container, act } = mount(t, <StartingCountry />)
    let country = select(container, 'country')
    let form = container.querySelector('form')!

    assert.equal(country.value, 'de')
    await act(() => choose(country, 'ch'))
    await act(() => form.reset())
    assert.equal(country.value, 'de')

    await act(() => choose(country, 'ch'))
    await act(() => container.querySelector('button')!.click())
    await act(() => form.reset())
    assert.equal(country.value, 'at')
    assert.deepEqual(
      [...country.options].map((option) => option.defaultSelected),
      [false, false, true],
    )
  })

  it('shows only the controlled value: it follows the owner and returns when the owner declines a change', async (t) => {
    let { container, act } = mount(t, <ControlledCountry />)
    let country = select(container, 'country')

    assert.equal(country.value, 'ch')
    await act(() => choose(country, 'de'))
    assert.equal(container.querySelector('output')!.textContent, 'de')
    assert.equal(country.value, 'de')

    await act(() => choose(country, 'at'))
    await act(() => {})
    assert.equal(container.querySelector('output')!.textContent, 'de')
    assert.equal(country.value, 'de')
  })

  it('follows a controlled multiple value, and returns to it when the owner declines a change', async (t) => {
    let { container, act } = mount(t, <Tags />)
    let tags = select(container, 'tags')

    assert.deepEqual(selectedValues(tags), ['urgent'])
    await act(() => pick(tags, ['urgent', 'draft']))
    assert.deepEqual(selectedValues(tags), ['urgent', 'draft'])

    await act(() => pick(tags, ['urgent', 'draft', 'paid']))
    await act(() => {})
    assert.deepEqual(selectedValues(tags), ['urgent', 'draft'], 'the declined choice is gone')

    await act(() => container.querySelector('button')!.click())
    assert.deepEqual(selectedValues(tags), ['draft', 'paid'])
  })

  it('submits as a native select, inside groups and from outside its form, but not when disabled', async (t) => {
    let { container } = mount(
      t,
      <div>
        <form id="native-select-test-form">
          <select name="region" defaultValue="fr" mix={nativeSelect()}>
            <optgroup label="North America">
              <option value="us">United States</option>
            </optgroup>
            <optgroup label="Europe">
              <option value="fr">France</option>
            </optgroup>
          </select>
          <select name="locked" defaultValue="ch" disabled mix={nativeSelect()}>
            {countries}
          </select>
          <select name="plan" required mix={nativeSelect()}>
            <option value="">Select a plan</option>
            <option value="pro">Pro</option>
          </select>
        </form>
        <select name="currency" form="native-select-test-form" defaultValue="EUR" mix={nativeSelect()}>
          <option>CHF</option>
          <option>EUR</option>
        </select>
      </div>,
    )
    let form = container.querySelector('form')!

    assert.equal(form.checkValidity(), false, 'the required select has no choice yet')
    select(container, 'plan').value = 'pro'
    assert.deepEqual(
      [...new FormData(form)].map(([name, value]) => `${name}=${value}`),
      ['region=fr', 'plan=pro', 'currency=EUR'],
    )
  })

  it('disables the options of a disabled group natively, so the first enabled option shows', async (t) => {
    let { container } = mount(
      t,
      <form>
        <select name="currency" mix={nativeSelect()}>
          <optgroup label="Retired" disabled>
            <option value="dem">Deutsche Mark</option>
          </optgroup>
          <option value="chf">Swiss Franc</option>
        </select>
      </form>,
    )
    let currency = select(container, 'currency')

    assert.equal(currency.options[0]!.matches(':disabled'), true)
    assert.equal(currency.value, 'chf')
    assert.equal(new FormData(container.querySelector('form')!).get('currency'), 'chf')
  })

  it('dims a disabled select, turns the border red when invalid, and lets your css() win', async (t) => {
    let { container } = mount(
      t,
      <div style={tokens}>
        <select name="country" mix={nativeSelect()}>
          {countries}
        </select>
        <select name="locked" disabled mix={nativeSelect()}>
          {countries}
        </select>
        <select name="plan" aria-invalid={true} mix={nativeSelect()}>
          {countries}
        </select>
        <select name="branded" mix={[nativeSelect(), css({ borderColor: 'rgb(0, 128, 0)' })]}>
          {countries}
        </select>
      </div>,
    )

    assert.equal(getComputedStyle(select(container, 'country')).opacity, '1')
    assert.equal(getComputedStyle(select(container, 'locked')).opacity, '0.5')
    assert.equal(getComputedStyle(select(container, 'locked')).cursor, 'not-allowed')
    assert.equal(getComputedStyle(select(container, 'country')).borderTopColor, 'rgb(120, 120, 120)')
    assert.equal(getComputedStyle(select(container, 'plan')).borderTopColor, 'rgb(200, 0, 0)')
    assert.equal(select(container, 'plan').getAttribute('aria-invalid'), 'true')
    assert.equal(getComputedStyle(select(container, 'branded')).borderTopColor, 'rgb(0, 128, 0)')
  })

  it('draws the chevron in the muted token at the end of the line in either direction, and none on a list box', async (t) => {
    let { container } = mount(
      t,
      <div style={tokens}>
        <select name="ltr" mix={nativeSelect()}>
          {countries}
        </select>
        <div dir="rtl">
          <select name="rtl" mix={nativeSelect()}>
            {countries}
          </select>
        </div>
        <select name="tags" multiple mix={nativeSelect()}>
          {countries}
        </select>
        <select name="list" size={3} mix={nativeSelect()}>
          {countries}
        </select>
      </div>,
    )
    let style = (name: string) => getComputedStyle(select(container, name))

    for (let name of ['ltr', 'rtl']) {
      let strokes = style(name).backgroundImage.match(/linear-gradient/g) ?? []
      assert.equal(strokes.length, 2, `${name}: two strokes`)
      assert.ok(style(name).backgroundImage.includes('rgb(10, 20, 30)'), `${name}: in --muted-foreground`)
    }
    // The end-to-end tests read where each paints; here the right-to-left select moves its strokes.
    assert.notEqual(style('rtl').backgroundPositionX, style('ltr').backgroundPositionX)
    assert.equal(style('tags').backgroundImage, 'none')
    assert.equal(style('list').backgroundImage, 'none')
    assert.equal(style('tags').paddingInlineEnd, style('tags').paddingInlineStart)
  })
})
