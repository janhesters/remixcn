import { renderToString } from 'remix/component/server'
import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slots, tags, text } from '../../test/html.ts'
import { select } from './select.tsx'
import type { SelectContextProps } from './select.tsx'

const fruits = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Blueberry', value: 'blueberry' },
]

type FruitProps = Omit<SelectContextProps, 'children'> & { triggerId?: string }

function Fruit(handle: { props: FruitProps }) {
  return () => {
    let { triggerId, ...props } = handle.props
    return (
      <select.Context name="fruit" {...props}>
        <button id={triggerId} aria-describedby="fruit-help" mix={select.trigger()}>
          <span mix={select.value({ placeholder: 'Select a fruit' })} />
        </button>
        <select.Portal>
          <div mix={select.content()}>
            <div mix={select.group()}>
              <div mix={select.label()}>Fruits</div>
              {fruits.map((fruit) => (
                <div key={fruit.value} mix={select.item({ value: fruit.value })}>
                  {fruit.label}
                </div>
              ))}
              <div mix={select.item({ value: 'grapes', disabled: true })}>Grapes</div>
            </div>
            <div mix={select.separator()} />
            <div mix={select.group()}>
              <div mix={select.item({ value: 'carrot' })}>Carrot</div>
            </div>
          </div>
        </select.Portal>
        <select mix={select.hiddenInput()}>
          <select.Options />
        </select>
      </select.Context>
    )
  }
}

function Plain(handle: { props: Omit<SelectContextProps, 'children'> & { label: string; children: RemixNode } }) {
  return () => {
    let { label, children, ...props } = handle.props
    return (
      <select.Context {...props}>
        <button aria-label={label} mix={select.trigger()}>
          <span mix={select.value()} />
        </button>
        <select.Portal>
          <div mix={select.content()}>{children}</div>
        </select.Portal>
        <select mix={select.hiddenInput()}>
          <select.Options />
        </select>
      </select.Context>
    )
  }
}

function options(html: string) {
  let source = html.slice(html.indexOf('<select'), html.indexOf('</select>'))
  return tags(source, 'option').map((tag) => tag.attributes)
}

function optionText(html: string) {
  let source = html.slice(html.indexOf('<select'), html.indexOf('</select>'))
  return [...source.matchAll(/<option[^>]*>([^<]*)<\/option>/g)].map((match) => match[1])
}

describe('Select on the server', () => {
  it('renders a native select that works without JavaScript and a trigger that waits for the script', async () => {
    let html = await renderToString(<Fruit triggerId="fruit" required />)
    let trigger = attributes(html, 'slot:select-trigger')
    let native = attributes(html, 'select')
    let content = attributes(html, 'slot:select-content')

    // The trigger shows once the browser runs the select; until then the native select is the control.
    assert.ok(trigger.has('data-pending'))
    assert.equal(trigger.get('type'), 'button')
    assert.equal(trigger.get('role'), 'combobox')
    assert.equal(trigger.get('aria-haspopup'), 'listbox')
    assert.equal(trigger.get('aria-expanded'), 'false')
    assert.equal(trigger.get('aria-controls'), content.get('id'))
    assert.equal(content.get('role'), 'listbox')
    assert.equal(content.get('popover'), 'manual')

    // The native select carries the label's id, the description, the name and validation.
    assert.equal(native.get('data-slot'), 'select-native')
    assert.equal(native.get('id'), 'fruit')
    assert.equal(trigger.get('id') === 'fruit', false)
    assert.equal(native.get('aria-describedby'), 'fruit-help')
    assert.equal(trigger.has('aria-describedby'), false)
    assert.equal(native.get('name'), 'fruit')
    assert.ok(native.has('required'))
    assert.ok(native.has('data-served'))
    assert.equal(native.has('tabindex'), false)
    assert.equal(native.has('aria-hidden'), false)
    assert.equal(trigger.has('name'), false, 'only the native select submits a value')
  })

  it('lists the items as options, with a placeholder first and labelled groups as optgroups', async () => {
    let html = await renderToString(<Fruit />)

    assert.deepEqual(
      options(html).map((option) => option.get('value')),
      ['', 'apple', 'banana', 'blueberry', 'grapes', 'carrot'],
    )
    assert.deepEqual(optionText(html), ['Select a fruit', 'Apple', 'Banana', 'Blueberry', 'Grapes', 'Carrot'])
    let [placeholder] = options(html)
    assert.ok(placeholder.has('selected'))
    assert.ok(placeholder.has('hidden'), 'the placeholder isn’t offered as a choice')
    assert.ok(options(html)[4].has('disabled'))
    let groups = tags(html, 'optgroup').map((tag) => tag.attributes.get('label'))
    assert.deepEqual(groups, ['Fruits'])
    assert.ok(attributes(html, 'slot:select-value').has('data-placeholder'))
  })

  it('selects the default value in the server HTML and marks its item', async () => {
    let html = await renderToString(<Fruit defaultValue="banana" />)
    let selected = options(html).filter((option) => option.has('selected'))

    assert.deepEqual(
      selected.map((option) => option.get('value')),
      ['banana'],
    )
    let item = slots(html, 'select-item').find((attributes) => attributes.get('aria-selected') === 'true')
    assert.ok(item)
    assert.ok(item.has('data-selected'))
    assert.equal(attributes(html, 'slot:select-value').has('data-placeholder'), false)
  })

  it('selects a controlled value the same way', async () => {
    let html = await renderToString(<Fruit value="blueberry" />)

    assert.deepEqual(
      options(html)
        .filter((option) => option.has('selected'))
        .map((option) => option.get('value')),
      ['blueberry'],
    )
  })

  it('keeps a value without an item, so the form submits it', async () => {
    let html = await renderToString(<Fruit defaultValue="kiwi" />)
    let kiwi = options(html).find((option) => option.get('value') === 'kiwi')

    assert.ok(kiwi)
    assert.ok(kiwi.has('selected'))
    assert.ok(kiwi.has('hidden'))
    assert.equal(kiwi.has('disabled'), false)
    assert.ok(text(html).includes('kiwi'))
  })

  it('keeps a disabled item that is selected in the form, but never offers it', async () => {
    let html = await renderToString(<Fruit defaultValue="grapes" />)
    let grapes = options(html).find((option) => option.get('value') === 'grapes')

    assert.ok(grapes)
    assert.ok(grapes.has('selected'))
    assert.ok(grapes.has('hidden'))
    assert.equal(grapes.has('disabled'), false, 'a disabled option would leave the form')
  })

  it('makes an item without a value the first option, outside its group, so required counts it as no choice', async () => {
    let html = await renderToString(
      <Plain name="theme" label="Theme" required>
        <div mix={select.group()}>
          <div mix={select.label()}>Themes</div>
          <div mix={select.item({ value: null })}>Select a theme</div>
          <div mix={select.item({ value: 'light' })}>Light</div>
          <div mix={select.item({ value: 'dark' })}>Dark</div>
        </div>
      </Plain>,
    )
    let source = html.slice(html.indexOf('<select'), html.indexOf('</select>'))

    assert.ok(
      source.indexOf('<option value=""') < source.indexOf('<optgroup'),
      'the null item comes before every group',
    )
    let [first] = options(html)
    assert.equal(first.get('value'), '')
    assert.ok(first.has('selected'))
    assert.equal(first.has('hidden'), false, 'it is a choice that clears the value')
    assert.deepEqual(optionText(html)[0], 'Select a theme')
    assert.ok(attributes(html, 'slot:select-value').has('data-placeholder'))
  })

  it('renders a multiple select without a placeholder, with every chosen option selected', async () => {
    let html = await renderToString(
      <Plain name="fruits" label="Fruits" multiple defaultValue={['apple', 'blueberry']}>
        {fruits.map((fruit) => (
          <div key={fruit.value} mix={select.item({ value: fruit.value })}>
            {fruit.label}
          </div>
        ))}
      </Plain>,
    )

    assert.ok(attributes(html, 'select').has('multiple'))
    assert.equal(attributes(html, 'slot:select-content').get('aria-multiselectable'), 'true')
    assert.deepEqual(
      options(html).map((option) => [option.get('value'), option.has('selected')]),
      [
        ['apple', true],
        ['banana', false],
        ['blueberry', true],
      ],
    )
  })

  it('finds the items and groups that a component of yours renders, for the native select, by their labels', async () => {
    function Vegetables() {
      return () => (
        <div mix={select.group({ label: 'Vegetables' })}>
          <div mix={select.label()}>Vegetables</div>
          <div mix={select.item({ value: 'carrot', label: 'Carrot' })}>Carrot</div>
          <div mix={select.item({ value: 'leek', label: 'Leek' })}>
            <strong>Leek</strong>
          </div>
        </div>
      )
    }
    let html = await renderToString(
      <Plain name="vegetable" label="Vegetable" defaultValue="leek">
        <Vegetables />
      </Plain>,
    )

    assert.deepEqual(optionText(html).slice(1), ['Carrot', 'Leek'])
    assert.deepEqual(
      tags(html, 'optgroup').map((tag) => tag.attributes.get('label')),
      ['Vegetables'],
    )
    assert.ok(options(html)[2].has('selected'))
  })

  it('ends a group a component of yours renders at a separator, and turns off a disabled one’s items', async () => {
    function Produce() {
      return () => (
        <>
          <div mix={select.group({ label: 'Fruits', disabled: true })}>
            <div mix={select.label()}>Fruits</div>
            <div mix={select.item({ value: 'apple', label: 'Apple' })}>Apple</div>
          </div>
          <div mix={select.separator()} />
          <div mix={select.item({ value: 'carrot', label: 'Carrot' })}>Carrot</div>
        </>
      )
    }
    let html = await renderToString(
      <Plain name="produce" label="Produce">
        <Produce />
      </Plain>,
    )

    let groups = tags(html, 'optgroup')
    assert.deepEqual(
      groups.map((tag) => [tag.attributes.get('label'), tag.attributes.has('disabled')]),
      [['Fruits', true]],
    )
    assert.deepEqual(optionText(html).slice(1), ['Apple', 'Carrot'])
    let apple = slots(html, 'select-item').find((item) => item.get('data-label') === 'Apple')
    assert.equal(apple?.get('aria-disabled'), 'true')
  })

  it('disables a disabled group’s items, as an optgroup does', async () => {
    let html = await renderToString(
      <Plain name="plan" label="Plan">
        <div mix={select.group({ disabled: true })}>
          <div mix={select.label()}>Legacy</div>
          <div mix={select.item({ value: 'basic' })}>Basic</div>
        </div>
        <div mix={select.group()}>
          <div mix={select.label()}>Current</div>
          <div mix={select.item({ value: 'pro' })}>Pro</div>
        </div>
      </Plain>,
    )
    let [legacy, current] = tags(html, 'optgroup').map((tag) => tag.attributes)
    let [basic] = slots(html, 'select-item')

    assert.ok(legacy.has('disabled'))
    assert.equal(current.has('disabled'), false)
    assert.equal(basic.get('aria-disabled'), 'true')
    assert.ok(basic.has('data-disabled'))
  })

  it('renders groups and hides separators from assistive technology', async () => {
    let html = await renderToString(<Fruit />)
    let [fruitsGroup] = slots(html, 'select-group')

    assert.equal(fruitsGroup.get('role'), 'group')
    assert.equal(attributes(html, 'slot:select-separator').get('aria-hidden'), 'true')
  })

  it('gives each item an option role, and the list its options', async () => {
    let html = await renderToString(<Fruit defaultValue="apple" />)
    let items = slots(html, 'select-item')

    assert.equal(items.length, 5)
    for (let item of items) {
      assert.equal(item.get('role'), 'option')
      assert.ok(item.get('id'))
    }
    assert.deepEqual(
      items.map((item) => item.get('aria-selected')),
      ['true', 'false', 'false', 'false', 'false'],
    )
    assert.equal(new Set(items.map((item) => item.get('id'))).size, items.length)
  })

  it('passes disabled, form, autocomplete and size on', async () => {
    let html = await renderToString(
      <select.Context name="country" form="address" autocomplete="country" disabled>
        <button aria-label="Country" mix={select.trigger({ size: 'sm' })}>
          <span mix={select.value()} />
        </button>
        <select.Portal>
          <div mix={select.content()}>
            <div mix={select.item({ value: 'ch' })}>Switzerland</div>
          </div>
        </select.Portal>
        <select mix={select.hiddenInput()}>
          <select.Options />
        </select>
      </select.Context>,
    )
    let native = attributes(html, 'select')
    let trigger = attributes(html, 'slot:select-trigger')

    assert.ok(native.has('disabled'))
    assert.equal(native.get('form'), 'address')
    assert.equal(native.get('autocomplete'), 'country')
    assert.equal(native.get('aria-label'), 'Country')
    assert.ok(trigger.has('disabled'))
    assert.ok(trigger.has('data-disabled'))
    assert.equal(trigger.get('data-size'), 'sm')
    assert.equal(native.get('data-size'), 'sm')
  })

  it('offers no other choice in a read-only select', async () => {
    let html = await renderToString(<Fruit defaultValue="apple" readOnly />)

    assert.deepEqual(
      options(html)
        .filter((option) => option.get('value') && !option.has('disabled'))
        .map((option) => option.get('value')),
      ['apple'],
    )
    assert.equal(attributes(html, 'slot:select-trigger').get('aria-readonly'), 'true')
  })

  it('gives every select its own ids', async () => {
    let html = await renderToString(
      <div>
        <Fruit />
        <Fruit />
      </div>,
    )
    let ids = tags(html)
      .map((tag) => tag.attributes.get('id'))
      .filter(Boolean)

    assert.equal(new Set(ids).size, ids.length)
    let [first, second] = slots(html, 'select-trigger')
    assert.notEqual(first.get('aria-controls'), second.get('aria-controls'))
  })

  it('names an option by the items prop when its item renders no text', async () => {
    let html = await renderToString(
      <Plain label="Chart" items={[{ value: 'pie', label: 'Pie chart' }]} defaultValue="bar">
        <div mix={select.item({ value: 'pie' })} />
      </Plain>,
    )

    assert.deepEqual(optionText(html).slice(1), ['Pie chart', 'bar'])
  })
})
