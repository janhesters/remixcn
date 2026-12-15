import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slots, tags, text } from '../../test/html.ts'
import { XIcon } from '#remixcn/lib/icons.tsx'
import { combobox, createComboboxFilter } from './combobox.tsx'
import type { ComboboxSingleProps } from './combobox.tsx'
import { inputGroup } from './input-group.tsx'

const frameworks = ['Next.js', 'SvelteKit', 'Nuxt.js', 'Remix', 'Astro']

function Framework(handle: {
  props: Partial<ComboboxSingleProps<string>> & { inputId?: string; inputDisabled?: boolean; disabledItem?: string }
}) {
  return () => {
    let { inputId, inputDisabled, disabledItem, items = frameworks, ...props } = handle.props
    return (
      <combobox.Context name="framework" items={items} {...props}>
        <div mix={[inputGroup(), combobox.box()]}>
          <input
            id={inputId}
            aria-describedby="framework-help"
            placeholder="Select a framework"
            disabled={inputDisabled}
            mix={[inputGroup.control(), combobox.input()]}
          />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <button aria-label="Show suggestions" mix={combobox.toggle()} />
          </div>
        </div>
        <combobox.Portal>
          <div mix={combobox.content()}>
            <div mix={combobox.empty()}>No items found.</div>
            <div mix={combobox.list()}>
              {(items as string[]).map((item) => (
                <div key={item} mix={combobox.item(item, { disabled: item === disabledItem })}>
                  {item}
                </div>
              ))}
            </div>
            <div mix={combobox.status()} />
          </div>
        </combobox.Portal>
        <select mix={combobox.hiddenInput()}>
          <combobox.Options />
        </select>
      </combobox.Context>
    )
  }
}

function nativeOptions(html: string) {
  let source = html.slice(html.indexOf('<select'), html.indexOf('</select>'))
  return tags(source, 'option').map((tag) => tag.attributes)
}

function optionText(html: string) {
  let source = html.slice(html.indexOf('<select'), html.indexOf('</select>'))
  return [...source.matchAll(/<option[^>]*>([^<]*)<\/option>/g)].map((match) => match[1])
}

/** The items that show: one that doesn't match the search has the hidden attribute. */
function itemTexts(html: string) {
  return [...html.matchAll(/<div([^>]*data-slot="combobox-item"[^>]*)>([\s\S]*?)<\/div>/g)]
    .filter((match) => !/ hidden\b/.test(match[1]))
    .map((match) => text(match[2]).trim())
}

describe('Combobox on the server', () => {
  it('renders a native select that works without JavaScript and an input that waits for the script', async () => {
    let html = await renderToString(<Framework inputId="framework" required />)
    let group = attributes(html, 'slot:input-group')
    let input = attributes(html, 'input')
    let select = attributes(html, 'select')
    let list = attributes(html, 'slot:combobox-list')
    let content = attributes(html, 'slot:combobox-content')

    // Until the browser runs the combobox, the native select is the control.
    assert.ok(group.has('data-pending'))
    assert.equal(input.get('role'), 'combobox')
    assert.equal(input.get('aria-autocomplete'), 'list')
    assert.equal(input.get('aria-expanded'), 'false')
    assert.equal(input.get('aria-controls'), list.get('id'))
    assert.equal(input.get('autocomplete'), 'off')
    assert.equal(list.get('role'), 'listbox')
    assert.equal(content.get('popover'), 'manual')

    // The native select carries the label's id, the description, the name and validation.
    assert.equal(select.get('id'), 'framework')
    assert.notEqual(input.get('id'), 'framework')
    assert.equal(select.get('aria-describedby'), 'framework-help')
    assert.equal(input.has('aria-describedby'), false)
    assert.equal(select.get('name'), 'framework')
    assert.ok(select.has('required'))
    assert.equal(input.has('name'), false, 'only the native select submits a value')
    assert.equal(input.get('aria-required'), 'true')
  })

  it('lists every item as an option after an empty one named by the placeholder', async () => {
    let html = await renderToString(<Framework disabledItem="Remix" />)

    assert.deepEqual(
      nativeOptions(html).map((option) => option.get('value')),
      ['', ...frameworks],
    )
    assert.deepEqual(optionText(html), ['Select a framework', ...frameworks])
    let [placeholder] = nativeOptions(html)
    assert.ok(placeholder.has('selected'))
    assert.ok(placeholder.has('hidden'), 'the placeholder isn’t offered as a choice')
    assert.ok(nativeOptions(html)[4].has('disabled'))
    assert.deepEqual(itemTexts(html), frameworks)
    let disabled = slots(html, 'combobox-item').filter((item) => item.get('aria-disabled') === 'true')
    assert.equal(disabled.length, 1)
    assert.ok(disabled[0].has('data-disabled'))
  })

  it('selects the default value, writes its label into the input and marks its item', async () => {
    let html = await renderToString(<Framework defaultValue="Remix" />)
    let selected = nativeOptions(html).filter((option) => option.has('selected'))

    assert.deepEqual(
      selected.map((option) => option.get('value')),
      ['Remix'],
    )
    assert.equal(attributes(html, 'input').get('value'), 'Remix')
    let items = slots(html, 'combobox-item')
    let chosen = items.filter((item) => item.get('aria-selected') === 'true')
    assert.equal(chosen.length, 1)
    assert.ok(chosen[0].has('data-selected'))
    // The list shows every item: the input's text is the chosen label, not a search.
    assert.deepEqual(itemTexts(html), frameworks)
  })

  it('filters the list by a default input value', async () => {
    let html = await renderToString(<Framework defaultInputValue="ux" />)

    assert.deepEqual(itemTexts(html), ['Nuxt.js'])
    assert.equal(attributes(html, 'input').get('value'), 'ux')
    // The native select still offers every item.
    assert.deepEqual(
      nativeOptions(html).map((option) => option.get('value')),
      ['', ...frameworks],
    )
  })

  it('turns object items into option values and labels', async () => {
    let countries = [
      { code: 'ch', name: 'Switzerland' },
      { code: 'de', name: 'Germany' },
    ]
    let html = await renderToString(
      <combobox.Context
        name="country"
        items={countries}
        defaultValue={countries[1]}
        itemToStringLabel={(country) => country.name}
        itemToStringValue={(country) => country.code}
      >
        <div mix={[inputGroup(), combobox.box()]}>
          <input aria-label="Country" mix={[inputGroup.control(), combobox.input()]} />
        </div>
        <combobox.Portal>
          <div mix={combobox.content()}>
            <div mix={combobox.list()}>
              {countries.map((country) => (
                <div key={country.code} mix={combobox.item(country)}>
                  {country.name}
                </div>
              ))}
            </div>
          </div>
        </combobox.Portal>
        <select mix={combobox.hiddenInput()}>
          <combobox.Options />
        </select>
      </combobox.Context>,
    )

    assert.deepEqual(
      nativeOptions(html).map((option) => [option.get('value'), option.has('selected')]),
      [
        ['', false],
        ['ch', false],
        ['de', true],
      ],
    )
    assert.deepEqual(optionText(html), ['', 'Switzerland', 'Germany'])
    assert.equal(attributes(html, 'input').get('value'), 'Germany')
    assert.equal(attributes(html, 'select').get('aria-label'), 'Country')
  })

  it('reads value and label from { value, label } items without functions', async () => {
    let plans = [
      { value: 'free', label: 'Free' },
      { value: 'pro', label: 'Pro' },
    ]
    let html = await renderToString(
      <combobox.Context name="plan" items={plans} defaultValue={plans[1]}>
        <div mix={[inputGroup(), combobox.box()]}>
          <input aria-label="Plan" mix={[inputGroup.control(), combobox.input()]} />
        </div>
        <combobox.Portal>
          <div mix={combobox.content()}>
            <div mix={combobox.list()}>
              {plans.map((plan) => (
                <div key={plan.value} mix={combobox.item(plan)}>
                  {plan.label}
                </div>
              ))}
            </div>
          </div>
        </combobox.Portal>
        <select mix={combobox.hiddenInput()}>
          <combobox.Options />
        </select>
      </combobox.Context>,
    )

    assert.deepEqual(
      nativeOptions(html).map((option) => option.get('value')),
      ['', 'free', 'pro'],
    )
    assert.equal(attributes(html, 'input').get('value'), 'Pro')
  })

  it('keeps a value without an item, so the form still submits it', async () => {
    let html = await renderToString(<Framework defaultValue="Gatsby" />)
    let gatsby = nativeOptions(html).find((option) => option.get('value') === 'Gatsby')

    assert.ok(gatsby)
    assert.ok(gatsby.has('selected'))
    assert.ok(gatsby.has('hidden'))
    assert.equal(attributes(html, 'input').get('value'), 'Gatsby')
  })

  it('renders groups with their labels, and optgroups in the native select', async () => {
    let zones = [
      { value: 'Americas', items: ['New York', 'Chicago'] },
      { value: 'Europe', items: ['London', 'Paris'] },
    ]
    let html = await renderToString(
      <combobox.Context name="zone" items={zones}>
        <div mix={[inputGroup(), combobox.box()]}>
          <input aria-label="Time zone" mix={[inputGroup.control(), combobox.input()]} />
        </div>
        <combobox.Portal>
          <div mix={combobox.content()}>
            <div mix={combobox.list()}>
              {zones.map((group) => (
                <div key={group.value} mix={combobox.group()}>
                  <div mix={combobox.label()}>{group.value}</div>
                  {group.items.map((item) => (
                    <div key={item} mix={combobox.item(item)}>
                      {item}
                    </div>
                  ))}
                  <div mix={combobox.separator()} />
                </div>
              ))}
            </div>
          </div>
        </combobox.Portal>
        <select mix={combobox.hiddenInput()}>
          <combobox.Options />
        </select>
      </combobox.Context>,
    )

    let groups = slots(html, 'combobox-group')
    let labels = slots(html, 'combobox-label')
    assert.equal(groups.length, 2)
    assert.equal(groups[0].get('role'), 'group')
    assert.equal(groups[0].get('aria-labelledby'), labels[0].get('id'))
    assert.deepEqual(
      tags(html, 'optgroup').map((tag) => tag.attributes.get('label')),
      ['Americas', 'Europe'],
    )
    assert.deepEqual(itemTexts(html), ['New York', 'Chicago', 'London', 'Paris'])
    assert.equal(attributes(html, 'slot:combobox-separator').get('aria-hidden'), 'true')
  })

  it('renders a multiple combobox with chips and every chosen option selected', async () => {
    let html = await renderToString(
      <combobox.Context name="frameworks" multiple items={frameworks} defaultValue={['Remix', 'Astro']}>
        <div mix={combobox.chips()}>
          <combobox.Values>
            {(values: string[]) => (
              <>
                {values.map((value) => (
                  <span key={value} mix={combobox.chip(value)}>
                    {value}
                    <button mix={combobox.chipRemove(value)}>
                      <XIcon />
                    </button>
                  </span>
                ))}
                <input aria-label="Frameworks" placeholder="Add framework" mix={combobox.input()} />
              </>
            )}
          </combobox.Values>
        </div>
        <combobox.Portal>
          <div mix={combobox.content()}>
            <div mix={combobox.list()}>
              {frameworks.map((item) => (
                <div key={item} mix={combobox.item(item)}>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </combobox.Portal>
        <select mix={combobox.hiddenInput()}>
          <combobox.Options />
        </select>
      </combobox.Context>,
    )

    let select = attributes(html, 'select')
    assert.ok(select.has('multiple'))
    assert.equal(select.get('aria-label'), 'Frameworks')
    assert.equal(attributes(html, 'slot:combobox-list').get('aria-multiselectable'), 'true')
    assert.deepEqual(
      nativeOptions(html)
        .filter((option) => option.has('selected'))
        .map((option) => option.get('value')),
      ['Remix', 'Astro'],
    )
    assert.equal(nativeOptions(html)[0].get('value'), 'Next.js', 'no placeholder option')
    assert.ok(attributes(html, 'slot:combobox-chips').has('data-pending'))
    let chips = slots(html, 'combobox-chip')
    assert.equal(chips.length, 2)
    let removes = slots(html, 'combobox-chip-remove')
    assert.deepEqual(
      removes.map((remove) => remove.get('aria-label')),
      ['Remove Remix', 'Remove Astro'],
    )
    assert.equal(attributes(html, 'input').get('value'), '')
  })

  it('turns everything off for a disabled combobox, and leaves the form without its value', async () => {
    let html = await renderToString(<Framework defaultValue="Astro" disabled />)

    assert.ok(attributes(html, 'select').has('disabled'))
    assert.ok(attributes(html, 'input').has('disabled'))
    assert.ok(attributes(html, 'slot:combobox-toggle').has('disabled'))
  })

  it('passes a disabled input on to the native select', async () => {
    let html = await renderToString(<Framework inputDisabled />)

    assert.ok(attributes(html, 'select').has('disabled'))
    assert.ok(attributes(html, 'input').has('disabled'))
  })

  it('marks a popup without items as empty, and keeps one live region for its status', async () => {
    let none = await renderToString(<Framework items={[]} />)
    let some = await renderToString(<Framework />)

    assert.ok(attributes(none, 'slot:combobox-content').has('data-empty'))
    assert.equal(attributes(some, 'slot:combobox-content').has('data-empty'), false)
    let status = attributes(some, 'slot:combobox-status')
    assert.equal(status.get('role'), 'status')
    assert.equal(status.get('aria-live'), 'polite')
    assert.equal(attributes(some, 'slot:combobox-empty').has('role'), false, 'the status reads its text')
  })

  it('shows at most `limit` items, and the items you pass in filteredItems', async () => {
    let limited = await renderToString(<Framework limit={2} />)
    let results = await renderToString(<Framework filteredItems={['Astro']} />)

    assert.deepEqual(itemTexts(limited), ['Next.js', 'SvelteKit'])
    assert.deepEqual(itemTexts(results), ['Astro'])
  })

  it('applies the limit to the items you pass in filteredItems, flat and grouped', async () => {
    let limited = await renderToString(<Framework filteredItems={frameworks} limit={2} />)
    let none = await renderToString(<Framework filteredItems={frameworks} limit={0} />)

    assert.deepEqual(itemTexts(limited), ['Next.js', 'SvelteKit'])
    assert.deepEqual(itemTexts(none), [])
    assert.ok(attributes(none, 'slot:combobox-content').has('data-empty'))

    let zones = [
      { value: 'Americas', items: ['New York', 'Chicago'] },
      { value: 'Europe', items: ['London', 'Paris'] },
    ]
    let grouped = await renderToString(
      <combobox.Context items={zones} filteredItems={zones} limit={3}>
        <div mix={[inputGroup(), combobox.box()]}>
          <input aria-label="Time zone" mix={[inputGroup.control(), combobox.input()]} />
        </div>
        <combobox.Portal>
          <div mix={combobox.content()}>
            <div mix={combobox.list()}>
              {zones.map((group) => (
                <div key={group.value} mix={combobox.group()}>
                  <div mix={combobox.label()}>{group.value}</div>
                  {group.items.map((item) => (
                    <div key={item} mix={combobox.item(item)}>
                      {item}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </combobox.Portal>
        <select mix={combobox.hiddenInput()}>
          <combobox.Options />
        </select>
      </combobox.Context>,
    )
    assert.deepEqual(itemTexts(grouped), ['New York', 'Chicago', 'London'])
  })

  it('renders the trigger of a combobox whose input sits in the popup with the chosen label', async () => {
    let html = await renderToString(
      <combobox.Context name="framework" items={frameworks} defaultValue="Astro">
        <button aria-label="Framework" mix={combobox.trigger()}>
          <span mix={combobox.value({ placeholder: 'Select a framework' })} />
        </button>
        <combobox.Portal>
          <div mix={combobox.content()}>
            <div mix={[inputGroup(), combobox.box()]}>
              <input
                placeholder="Search"
                aria-label="Search frameworks"
                mix={[inputGroup.control(), combobox.input()]}
              />
            </div>
            <div mix={combobox.list()}>
              {frameworks.map((item) => (
                <div key={item} mix={combobox.item(item)}>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </combobox.Portal>
        <select mix={combobox.hiddenInput()}>
          <combobox.Options />
        </select>
      </combobox.Context>,
    )
    let trigger = attributes(html, 'slot:combobox-trigger')

    assert.ok(trigger.has('data-pending'))
    assert.equal(trigger.get('role'), 'combobox')
    assert.equal(trigger.get('aria-haspopup'), 'dialog')
    assert.equal(attributes(html, 'select').get('aria-label'), 'Framework')
    assert.ok(text(html).includes('Astro'))
    // The input in the popup isn't the form control, so its label stays with it.
    assert.equal(attributes(html, 'input').get('aria-label'), 'Search frameworks')
  })

  it('finds the items and groups that a component of yours renders, for the native select', async () => {
    function Zones() {
      return () => (
        <div mix={combobox.list()}>
          <div mix={combobox.group({ label: 'Europe' })}>
            <div mix={combobox.label()}>Europe</div>
            <div mix={combobox.item('London', { disabled: true })}>London</div>
          </div>
        </div>
      )
    }
    let html = await renderToString(
      <combobox.Context name="zone">
        <input aria-label="Time zone" mix={combobox.input()} />
        <div mix={combobox.content()}>
          <Zones />
        </div>
        <select mix={combobox.hiddenInput()}>
          <combobox.Options />
        </select>
      </combobox.Context>,
    )

    assert.deepEqual(
      tags(html, 'optgroup').map((tag) => tag.attributes.get('label')),
      ['Europe'],
    )
    assert.deepEqual(
      nativeOptions(html).map((option) => [option.get('value'), option.has('disabled')]),
      [
        ['', false],
        ['London', true],
      ],
    )
  })

  it('gives every combobox its own ids', async () => {
    let html = await renderToString(
      <div>
        <Framework />
        <Framework />
      </div>,
    )
    let ids = tags(html)
      .map((tag) => tag.attributes.get('id'))
      .filter(Boolean)

    assert.equal(new Set(ids).size, ids.length)
  })
})

describe('createComboboxFilter', () => {
  it('matches anywhere, at the start or at the end, ignoring case and accents', () => {
    let filter = createComboboxFilter({ locale: 'en' })

    assert.equal(filter.contains('Zürich', 'zur'), true)
    assert.equal(filter.contains('Zürich', 'rich'), true)
    assert.equal(filter.contains('Zürich', 'bern'), false)
    assert.equal(filter.startsWith('Zürich', 'zu'), true)
    assert.equal(filter.startsWith('Zürich', 'rich'), false)
    assert.equal(filter.endsWith('Zürich', 'RICH'), true)
    assert.equal(filter.contains({ label: 'Genève' }, 'gene'), true)
    assert.equal(
      filter.contains({ name: 'Basel' }, 'bas', (item) => item.name),
      true,
    )
    assert.equal(filter.contains('anything', ''), true)
  })
})
