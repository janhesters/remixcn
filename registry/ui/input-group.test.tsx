import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import { inputGroup } from './input-group.tsx'
import type { InputGroupAddonAlign, InputGroupButtonSize } from './input-group.tsx'

describe('inputGroup()', () => {
  it('renders a group around its parts, without a form or a tab stop of its own', async () => {
    let html = await renderToString(
      <div aria-label="Search invoices" id="search" class="wide" mix={inputGroup()}>
        <input name="q" placeholder="Search…" mix={inputGroup.control()} />
        <div mix={inputGroup.addon()}>
          <span mix={inputGroup.text()}>Invoices</span>
        </div>
      </div>,
    )
    let group = attributes(html, 'slot:input-group')

    assert.equal(group.get('role'), 'group')
    assert.equal(group.get('aria-label'), 'Search invoices')
    assert.equal(group.get('id'), 'search')
    assert.ok(group.get('class')?.split(' ').includes('wide'), group.get('class'))
    assert.equal(group.has('tabindex'), false)
    assert.deepEqual(tags(html, 'form'), [])
  })

  it('keeps a role and slot the caller gives the group', async () => {
    let html = await renderToString(
      <div role="search" data-slot="invoice-search" mix={inputGroup()}>
        <input aria-label="Search" mix={inputGroup.control()} />
      </div>,
    )
    let group = attributes(html, 'slot:invoice-search')

    assert.equal(group.get('role'), 'search')
  })

  it('keeps the data-disabled mark a caller sets', async () => {
    let group = attributes(
      await renderToString(
        <div data-disabled="true" mix={inputGroup()}>
          <input disabled aria-label="Search" mix={inputGroup.control()} />
        </div>,
      ),
      'slot:input-group',
    )

    assert.equal(group.get('data-disabled'), 'true')
  })
})

describe('inputGroup.addon()', () => {
  it('starts the line by default', async () => {
    let addon = attributes(await renderToString(<div mix={inputGroup.addon()}>$</div>), 'slot:input-group-addon')

    assert.equal(addon.get('role'), 'group')
    assert.equal(addon.get('data-align'), 'inline-start')
  })

  it('writes each alignment', async () => {
    let aligns: InputGroupAddonAlign[] = ['inline-start', 'inline-end', 'block-start', 'block-end']
    let html = await renderToString(
      <div>
        {aligns.map((align) => (
          <div key={align} mix={inputGroup.addon({ align })}>
            {align}
          </div>
        ))}
      </div>,
    )

    assert.deepEqual(
      tags(html)
        .filter((tag) => tag.attributes.get('data-slot') === 'input-group-addon')
        .map((tag) => tag.attributes.get('data-align')),
      aligns,
    )
  })
})

describe('inputGroup.button()', () => {
  it('renders a ghost native button of the extra-small size that submits nothing by default', async () => {
    let button = attributes(await renderToString(<button mix={inputGroup.button()}>Copy</button>), 'button')

    assert.equal(button.get('type'), 'button')
    assert.equal(button.get('data-slot'), 'button')
    assert.equal(button.get('data-variant'), 'ghost')
    assert.equal(button.get('data-size'), 'xs')
  })

  it('keeps the type, variant, size and attributes it is given', async () => {
    let sizes: InputGroupButtonSize[] = ['xs', 'sm', 'icon-xs', 'icon-sm']
    let html = await renderToString(
      <form>
        {sizes.map((size) => (
          <button
            key={size}
            type="submit"
            name="intent"
            value={size}
            mix={inputGroup.button({ size, variant: 'default' })}
          >
            {size}
          </button>
        ))}
        <button type="reset" aria-label="Clear" disabled mix={inputGroup.button()}>
          ×
        </button>
      </form>,
    )
    let buttons = tags(html, 'button').map((tag) => tag.attributes)

    assert.deepEqual(
      buttons.map((button) => button.get('data-size')),
      [...sizes, 'xs'],
    )
    assert.deepEqual(
      buttons.map((button) => button.get('type')),
      ['submit', 'submit', 'submit', 'submit', 'reset'],
    )
    assert.equal(buttons[0].get('data-variant'), 'default')
    assert.equal(buttons[1].get('value'), 'sm')
    assert.equal(buttons[4].get('aria-label'), 'Clear')
    assert.ok(buttons[4].has('disabled'))
  })
})

describe('inputGroup.text()', () => {
  it('renders text beside the control', async () => {
    let html = await renderToString(<span mix={inputGroup.text()}>https://</span>)

    assert.equal(attributes(html, 'span').get('data-slot'), 'input-group-text')
    assert.equal(text(html), 'https://')
  })
})

describe('inputGroup.control() on an input', () => {
  it('renders the one native input, marked as the group control', async () => {
    let html = await renderToString(
      <div mix={inputGroup()}>
        <input
          id="website"
          name="website"
          type="url"
          defaultValue="example.com"
          required
          aria-invalid={true}
          aria-describedby="website-hint website-error"
          mix={inputGroup.control()}
        />
        <div mix={inputGroup.addon()}>
          <span mix={inputGroup.text()}>https://</span>
        </div>
      </div>,
    )
    let inputs = tags(html, 'input')

    assert.equal(inputs.length, 1)
    let input = inputs[0].attributes
    assert.equal(input.get('data-slot'), 'input-group-control')
    assert.equal(input.get('id'), 'website')
    assert.equal(input.get('name'), 'website')
    assert.equal(input.get('type'), 'url')
    assert.equal(input.get('value'), 'example.com')
    assert.ok(input.has('required'))
    assert.equal(input.get('aria-invalid'), 'true')
    assert.equal(input.get('aria-describedby'), 'website-hint website-error')
  })
})

describe('inputGroup.control() on a textarea', () => {
  it('renders the one native textarea, marked as the group control', async () => {
    let html = await renderToString(
      <div mix={inputGroup()}>
        <textarea
          id="comment"
          name="comment"
          defaultValue="Thanks!"
          maxLength={280}
          aria-invalid={false}
          mix={inputGroup.control()}
        />
        <div mix={inputGroup.addon({ align: 'block-end' })}>
          <span mix={inputGroup.text()}>7/280</span>
        </div>
      </div>,
    )
    let textareas = tags(html, 'textarea')

    assert.equal(textareas.length, 1)
    let textarea = textareas[0].attributes
    assert.equal(textarea.get('data-slot'), 'input-group-control')
    assert.equal(textarea.get('name'), 'comment')
    assert.equal(textarea.get('maxlength'), '280')
    assert.equal(textarea.get('aria-invalid'), 'false')
    assert.ok(text(html).includes('Thanks!'))
  })
})
