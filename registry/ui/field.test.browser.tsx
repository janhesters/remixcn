import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { describedBy, field, FieldError, fieldErrorMessages } from './field.tsx'
import type { FieldErrorEntry } from './field.tsx'
import { checkbox } from './checkbox.tsx'
import { input } from './input.tsx'
import { nativeSelect } from './native-select.tsx'
import { radio, radioGroup } from './radio-group.tsx'
import { switchControl } from './switch.tsx'
import { textarea } from './textarea.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

// The browser tests run without theme.css, so the container sets the tokens they measure.
const tokens = {
  '--spacing': '4px',
  '--text-sm': '14px',
  '--text-sm--line-height': '20px',
  '--text-base': '16px',
  '--text-base--line-height': '24px',
  '--destructive': 'rgb(200, 0, 0)',
  '--muted-foreground': 'rgb(100, 100, 100)',
  '--border': 'rgb(220, 220, 220)',
  '--input': 'rgb(120, 120, 120)',
  '--ring': 'rgb(0, 0, 200)',
  '--primary': 'rgb(20, 20, 20)',
  '--muted': 'rgb(240, 240, 240)',
  '--radius-md': '6px',
  fontSize: '16px',
  colorScheme: 'light',
}

// theme.css sizes every box with its border, as the components expect.
const borderBox = css({ '&, & *, & *::before, & *::after': { boxSizing: 'border-box' } })

function Frame(handle: Handle<{ width: string; dir?: 'ltr' | 'rtl'; children?: RemixNode }>) {
  return () => (
    <div dir={handle.props.dir} style={{ ...tokens, width: handle.props.width }} mix={borderBox}>
      {handle.props.children}
    </div>
  )
}

function box(element: Element) {
  return element.getBoundingClientRect()
}

function find<T extends Element = HTMLElement>(container: Element, selector: string) {
  let found = container.querySelector<T>(selector)
  assert.ok(found, `nothing matches ${selector}`)
  return found
}

// A field whose owner adds and clears validation errors with buttons, as a
// form owner does after each submission.
function EmailField(handle: Handle<{ name: string }>) {
  let errors: FieldErrorEntry[] = []
  let set = (next: FieldErrorEntry[]) =>
    on<HTMLButtonElement, 'click'>('click', () => {
      errors = next
      void handle.update()
    })

  return () => {
    let { name } = handle.props
    let messages = fieldErrorMessages(errors)
    let invalid = messages.length > 0

    return (
      <div data-owner={name}>
        <div mix={field({ invalid })}>
          <label for={`${name}-input`} mix={field.label()}>
            Email
          </label>
          <input
            id={`${name}-input`}
            name={name}
            type="email"
            aria-invalid={invalid}
            aria-describedby={describedBy(`${name}-hint`, invalid && `${name}-error`)}
            mix={input()}
          />
          <p id={`${name}-hint`} mix={field.description()}>
            We send invoices here.
          </p>
          <FieldError id={`${name}-error`} errors={errors} />
        </div>
        <button type="button" data-action="one" mix={set([{ message: 'Enter an email address.' }])}>
          One
        </button>
        <button
          type="button"
          data-action="two"
          mix={set([{ message: 'Enter an email address.' }, { message: ' Use your work address. ' }, undefined])}
        >
          Two
        </button>
        <button type="button" data-action="blank" mix={set([{ message: '  ' }, undefined])}>
          Blank
        </button>
        <button type="button" data-action="clear" mix={set([])}>
          Clear
        </button>
      </div>
    )
  }
}

function press(container: Element, owner: string, action: string) {
  find<HTMLButtonElement>(container, `[data-owner="${owner}"] [data-action="${action}"]`).click()
}

/** Checks that ids are unique and that every label, description and error reference names an element that exists. */
function checkReferences(container: Element) {
  let ids = [...container.querySelectorAll('[id]')].map((element) => element.id)
  assert.deepEqual(ids, [...new Set(ids)], 'ids are unique')
  for (let element of container.querySelectorAll('[aria-describedby], [aria-labelledby], label[for]')) {
    let references = [
      ...(element.getAttribute('aria-describedby') ?? '').split(' '),
      ...(element.getAttribute('aria-labelledby') ?? '').split(' '),
      element.getAttribute('for') ?? '',
    ].filter(Boolean)
    for (let id of references) assert.ok(document.getElementById(id), `${id} is referenced but missing`)
  }
  for (let alert of container.querySelectorAll('[role="alert"]')) {
    assert.ok(alert.textContent?.trim(), 'no alert is empty')
  }
}

// Shows the server's reason in a styled child, and clears its text, as an owner might.
function ReasonError(handle: Handle<{ errors?: FieldErrorEntry[] }>) {
  let reason = 'This address is taken.'

  return () => (
    <div>
      <FieldError id="field-test-reason" errors={handle.props.errors}>
        <span data-reason>{reason}</span>
      </FieldError>
      <button
        type="button"
        mix={on('click', () => {
          reason = ' '
          void handle.update()
        })}
      >
        Clear
      </button>
    </div>
  )
}

describe('Field in the browser', () => {
  it('stacks a vertical field and lets its controls fill it', async (t) => {
    let { container } = mount(
      t,
      <Frame width="400px">
        <div mix={field()}>
          <label for="field-test-name" mix={field.label()}>
            Name
          </label>
          <input id="field-test-name" mix={input()} />
          <select id="field-test-country" mix={nativeSelect()}>
            <option value="ch">Switzerland</option>
          </select>
          <p mix={field.description()}>As it appears on invoices.</p>
        </div>
      </Frame>,
    )
    let label = box(find(container, 'label'))
    let control = box(find(container, 'input'))
    let select = box(find(container, 'select[data-slot="native-select"]'))
    let description = box(find(container, 'p'))

    assert.ok(label.bottom <= control.top && control.bottom <= select.top && select.bottom <= description.top)
    assert.equal(label.width, 400, 'the label fills the field, so its whole row focuses the control')
    assert.equal(control.width, 400)
    assert.equal(select.width, 400)
  })

  it("leaves Nova's room between the parts of a field, a group and a field set", async (t) => {
    let { container } = mount(
      t,
      <Frame width="400px">
        <fieldset mix={field.set()}>
          <legend mix={field.legend()}>Address</legend>
          <p id="field-test-intro" mix={field.description()}>
            Where we send your order.
          </p>
          <div mix={field.group()}>
            <div mix={field()}>
              <label for="field-test-street" mix={field.label()}>
                Street
              </label>
              <input id="field-test-street" mix={input()} />
            </div>
            <div mix={field({ orientation: 'horizontal' })}>
              <input type="checkbox" id="field-test-gift" />
              <div mix={field.content()}>
                <label for="field-test-gift" mix={field.label()}>
                  Gift
                </label>
                <p id="field-test-gift-hint" mix={field.description()}>
                  We leave the prices out.
                </p>
              </div>
            </div>
            <hr mix={field.separator()} />
          </div>
        </fieldset>
      </Frame>,
    )
    let part = (selector: string) => box(find(container, selector))
    let between = (upper: string, lower: string) => part(lower).top - part(upper).bottom

    assert.equal(between('legend', '#field-test-intro'), 0, 'the description sits right under its legend')
    assert.equal(between('#field-test-intro', '[data-slot="field-group"]'), 16)
    assert.equal(between('[data-orientation="vertical"]', '[data-orientation="horizontal"]'), 20)
    assert.equal(between('label[for="field-test-street"]', '#field-test-street'), 8)
    assert.equal(part('[data-slot="field-content"]').left - part('#field-test-gift').right, 8)
    assert.equal(between('label[for="field-test-gift"]', '#field-test-gift-hint'), 2)
  })

  it("takes a press just above and below a description link's text, without making the line taller", async (t) => {
    let { container } = mount(
      t,
      <Frame width="400px">
        <p mix={field.description()}>Tasks have updates.</p>
        <p mix={field.description()}>
          Tasks have updates. <a href="#tasks">Manage tasks</a>
        </p>
      </Frame>,
    )
    let link = find(container, 'a')
    link.scrollIntoView({ block: 'center' })
    let range = document.createRange()
    range.selectNodeContents(link)
    let text = range.getBoundingClientRect()
    let middle = text.left + text.width / 2

    for (let y of [text.top - 1, text.bottom + 1]) assert.equal(document.elementFromPoint(middle, y), link)
    let [plain, linked] = [...container.querySelectorAll('p')].map((line) => box(line).height)
    assert.equal(linked, plain)
  })

  it('puts a horizontal field in a row, and starts a choice before its content', async (t) => {
    for (let dir of ['ltr', 'rtl'] as const) {
      let { container, act } = mount(
        t,
        <Frame width="400px" dir={dir}>
          <div mix={field({ orientation: 'horizontal' })}>
            <input type="checkbox" id={`field-test-remind-${dir}`} />
            <div mix={field.content()}>
              <label for={`field-test-remind-${dir}`} mix={field.label()}>
                Remind the customer
              </label>
              <p mix={field.description()}>Three days before the due date.</p>
            </div>
          </div>
        </Frame>,
      )
      let checkbox = find<HTMLInputElement>(container, 'input')
      let content = box(find(container, '[data-slot="field-content"]'))

      if (dir === 'ltr') assert.ok(box(checkbox).right <= content.left)
      else assert.ok(box(checkbox).left >= content.right)
      assert.ok(Math.abs(box(checkbox).top - content.top) <= 2, 'the checkbox lines up with the first line')
      assert.ok(content.width > 300, `the content takes the rest of the row, not ${content.width}px`)

      await act(() => find<HTMLLabelElement>(container, 'label').click())
      assert.equal(checkbox.checked, true)
    }
  })

  it('stacks a responsive field in a narrow group and puts it in a row from 28rem', async (t) => {
    let layout = (width: string) => {
      let { container } = mount(
        t,
        <Frame width={width}>
          <div mix={field.group()}>
            <div mix={field({ orientation: 'responsive' })}>
              <label for={`field-test-plan-${width}`} mix={field.label()}>
                Plan
              </label>
              <select id={`field-test-plan-${width}`} mix={nativeSelect()}>
                <option value="pro">Pro</option>
              </select>
              <input id={`field-test-seats-${width}`} aria-label="Seats" mix={[input(), css({ width: '6rem' })]} />
            </div>
          </div>
        </Frame>,
      )
      return {
        label: box(find(container, 'label')),
        select: box(find(container, 'select[data-slot="native-select"]')),
      }
    }

    let narrow = layout('400px')
    assert.ok(narrow.label.bottom <= narrow.select.top, 'stacked below 28rem')
    assert.equal(narrow.select.width, 400)

    let wide = layout('600px')
    assert.ok(Math.abs(wide.label.top - wide.select.top) < wide.select.height, 'in a row from 28rem')
    assert.ok(wide.label.width >= 128 && wide.select.width >= 128, 'the label and the select share the row')
    assert.ok(wide.label.right <= wide.select.left)
  })

  it('wraps a row before a control or its text gets narrower than 8rem, but keeps a checkbox, switch or radio beside its label', async (t) => {
    let row = (width: string) => {
      let { container } = mount(
        t,
        <Frame width={width}>
          <div mix={field({ orientation: 'horizontal' })}>
            <div mix={field.content()}>
              <label for={`field-test-username-${width}`} mix={field.label()}>
                Username
              </label>
              <p mix={field.description()}>Shown on shared invoices.</p>
            </div>
            <input id={`field-test-username-${width}`} mix={input()} />
          </div>
          <div mix={field({ orientation: 'horizontal' })}>
            <input type="checkbox" id={`field-test-copy-${width}`} />
            <label for={`field-test-copy-${width}`} mix={field.label()}>
              Send me a copy of every reminder
            </label>
          </div>
          <div mix={field({ orientation: 'horizontal' })}>
            <input type="checkbox" id={`field-test-remind-${width}`} mix={checkbox()} />
            <label for={`field-test-remind-${width}`} mix={field.label()}>
              Remind the customer before the due date
            </label>
          </div>
          <div mix={field({ orientation: 'horizontal' })}>
            <input type="checkbox" role="switch" id={`field-test-autopay-${width}`} mix={switchControl()} />
            <label for={`field-test-autopay-${width}`} mix={field.label()}>
              Charge the card on file automatically
            </label>
          </div>
          <div role="radiogroup" mix={radioGroup()}>
            <div mix={field({ orientation: 'horizontal' })}>
              <input
                type="radio"
                name={`field-test-cycle-${width}`}
                id={`field-test-monthly-${width}`}
                value="monthly"
                defaultChecked
                mix={radio()}
              />
              <label for={`field-test-monthly-${width}`} mix={field.label()}>
                Bill the customer every month
              </label>
            </div>
          </div>
        </Frame>,
      )
      let [first, ...choices] = container.querySelectorAll('[data-slot="field"]')
      return {
        content: box(find(first, '[data-slot="field-content"]')),
        input: box(find(first, 'input')),
        choices: choices.map((choice) => ({ control: box(find(choice, 'input')), label: box(find(choice, 'label')) })),
      }
    }

    let wide = row('480px')
    assert.ok(wide.input.top < wide.content.bottom, 'side by side when both fit')
    assert.ok(wide.content.width >= 128 && wide.input.width >= 128)

    // Narrower than 8rem of text, the gap and a checkbox.
    let narrow = row('150px')
    assert.ok(narrow.input.top >= narrow.content.bottom, 'the input moves under its text')
    assert.equal(narrow.input.width, 150)
    for (let [index, { control, label }] of narrow.choices.entries()) {
      assert.ok(control.top < label.bottom && control.right <= label.left, `choice ${index + 1} stays beside its label`)
    }
  })

  it('lines up the controls of several rows, whatever their own width', async (t) => {
    let { container } = mount(
      t,
      <Frame width="600px">
        <div mix={field.group()}>
          <div mix={field({ orientation: 'horizontal' })}>
            <label for="field-test-row-name" mix={field.label()}>
              Username
            </label>
            <input id="field-test-row-name" mix={input()} />
          </div>
          <div mix={field({ orientation: 'horizontal' })}>
            <label for="field-test-row-bio" mix={field.label()}>
              A longer label for the bio
            </label>
            <textarea id="field-test-row-bio" mix={textarea()} />
          </div>
          <div mix={field({ orientation: 'horizontal' })}>
            <label for="field-test-row-country" mix={field.label()}>
              Country
            </label>
            <select id="field-test-row-country" mix={nativeSelect()}>
              <option value="ch">Switzerland</option>
            </select>
          </div>
        </div>
      </Frame>,
    )
    let starts = ['#field-test-row-name', '#field-test-row-bio', 'select[data-slot="native-select"]'].map((selector) =>
      Math.round(box(find(container, selector)).left),
    )

    assert.deepEqual(starts, [starts[0], starts[0], starts[0]])
  })

  it('colors an invalid field and dims a disabled one, but keeps descriptions muted', async (t) => {
    let { container } = mount(
      t,
      <Frame width="400px">
        <div mix={field({ invalid: true })}>
          <label for="field-test-email" mix={field.label()}>
            Email
          </label>
          <input id="field-test-email" aria-invalid={true} mix={input()} />
          <p mix={field.description()}>We send invoices here.</p>
        </div>
        <div mix={field({ disabled: true })}>
          <label for="field-test-company" mix={field.label()}>
            Company
          </label>
          <input id="field-test-company" disabled mix={input()} />
          <div mix={field.title()}>Set by your workspace</div>
        </div>
      </Frame>,
    )
    let [invalid, disabled] = container.querySelectorAll('[data-slot="field"]')

    assert.equal(getComputedStyle(find(invalid, 'label')).color, 'rgb(200, 0, 0)')
    assert.equal(getComputedStyle(find(invalid, 'input')).borderTopColor, 'rgb(200, 0, 0)')
    assert.equal(getComputedStyle(find(invalid, 'p')).color, 'rgb(100, 100, 100)')
    assert.equal(getComputedStyle(find(disabled, 'label')).opacity, '0.5')
    assert.equal(getComputedStyle(find(disabled, 'div[data-slot="field-label"]')).opacity, '0.5')
  })

  it('turns a label around a whole field into a choice card that toggles on any click and tints when checked', async (t) => {
    let { container, act } = mount(
      t,
      <Frame width="320px">
        <label for="field-test-touch" mix={field.label()}>
          <div mix={field({ orientation: 'horizontal' })}>
            <input type="checkbox" id="field-test-touch" aria-labelledby="field-test-touch-title" />
            <div mix={field.content()}>
              <div id="field-test-touch-title" mix={field.title()}>
                Touch ID
              </div>
              <p mix={field.description()}>Unlock the app with your fingerprint.</p>
            </div>
          </div>
        </label>
      </Frame>,
    )
    let card = find(container, 'label')
    let inner = find(container, '[data-slot="field"]')
    let checkbox = find<HTMLInputElement>(container, 'input')
    let before = getComputedStyle(card).backgroundColor

    assert.equal(box(card).width, 320)
    assert.equal(getComputedStyle(card).borderTopColor, 'rgb(220, 220, 220)')
    assert.equal(getComputedStyle(inner).paddingTop, '10px')

    await act(() => find(container, 'p').click())
    assert.equal(checkbox.checked, true)
    assert.notEqual(getComputedStyle(card).backgroundColor, before)
  })

  it('draws a separator line, and lines on both sides of its text, without a background', async (t) => {
    for (let dir of ['ltr', 'rtl'] as const) {
      let { container } = mount(
        t,
        <Frame width="300px" dir={dir}>
          <hr mix={field.separator()} />
          <div mix={field.separator()}>
            <hr />
            Or continue with
          </div>
        </Frame>,
      )
      let [plain, labelled] = container.querySelectorAll('[data-slot="field-separator"]')
      let line = (element: Element, pseudo: string) => getComputedStyle(element, pseudo)
      let range = document.createRange()
      range.selectNodeContents(labelled.lastChild!)
      let text = range.getBoundingClientRect()
      let lead = box(labelled.querySelector('hr')!).width
      let trail = parseFloat(line(labelled, '::after').width)

      assert.equal(box(plain).width, 300)
      assert.equal(parseFloat(line(plain, '::before').width), 300)
      assert.equal(line(plain, '::after').content, 'none')
      assert.equal(line(plain, '::before').borderTopStyle, 'solid')
      assert.equal(getComputedStyle(labelled).backgroundColor, 'rgba(0, 0, 0, 0)')
      assert.equal(line(labelled, '::before').content, 'none', 'the <hr> is the leading line')
      assert.equal(getComputedStyle(labelled.querySelector('hr')!).borderTopStyle, 'solid')
      assert.ok(lead > 40, `the leading line is ${lead}px`)
      assert.ok(Math.abs(lead - trail) <= 1, `${dir}: the lines match`)
      let middle = text.left + text.width / 2
      assert.ok(Math.abs(middle - (box(labelled).left + 150)) <= 1, `${dir}: the text is centered`)
      if (dir === 'ltr') assert.ok(box(labelled).left + lead <= text.left + 1)
      else assert.ok(box(labelled).right - lead >= text.right - 1)
    }
  })

  it('shows, lists and clears errors without empty alerts or references to a missing message', async (t) => {
    let { container, act } = mount(t, <EmailField name="field-test-email" />)
    let input = find<HTMLInputElement>(container, 'input')
    let alert = () => container.querySelector('[role="alert"]')

    assert.equal(alert(), null)
    assert.equal(input.getAttribute('aria-describedby'), 'field-test-email-hint')
    assert.equal(input.getAttribute('aria-invalid'), 'false')
    assert.equal(find(container, '[data-slot="field"]').hasAttribute('data-invalid'), false)

    await act(() => press(container, 'field-test-email', 'one'))
    assert.equal(alert()?.textContent, 'Enter an email address.')
    assert.equal(input.getAttribute('aria-invalid'), 'true')
    assert.equal(input.getAttribute('aria-describedby'), 'field-test-email-hint field-test-email-error')
    assert.equal(find(container, '[data-slot="field"]').getAttribute('data-invalid'), 'true')
    checkReferences(container)

    await act(() => press(container, 'field-test-email', 'two'))
    assert.deepEqual(
      [...alert()!.querySelectorAll('li')].map((item) => item.textContent),
      ['Enter an email address.', 'Use your work address.'],
    )
    checkReferences(container)

    await act(() => press(container, 'field-test-email', 'blank'))
    assert.equal(alert(), null, 'blank messages leave no empty alert')
    assert.equal(input.getAttribute('aria-invalid'), 'false', 'and no false invalid flag')
    assert.equal(input.getAttribute('aria-describedby'), 'field-test-email-hint')
    checkReferences(container)

    await act(() => press(container, 'field-test-email', 'one'))
    await act(() => press(container, 'field-test-email', 'clear'))
    assert.equal(alert(), null)
    assert.equal(find(container, '[data-slot="field"]').hasAttribute('data-invalid'), false)
    checkReferences(container)
  })

  it('drops a styled reason whose text clears, for the messages or for nothing, never an empty alert', async (t) => {
    for (let [errors, after] of [
      [[{ message: 'Enter an email address.' }], 'Enter an email address.'],
      [undefined, null],
    ] as const) {
      let { container, act } = mount(t, <ReasonError errors={errors ? [...errors] : undefined} />)
      let alert = () => container.querySelector('[role="alert"]')

      assert.equal(alert()?.textContent, 'This address is taken.')
      await act(() => find<HTMLButtonElement>(container, 'button').click())
      assert.equal(alert()?.textContent ?? null, after)
    }
  })

  it('keeps several changing fields apart: each error and flag stays with its own field', async (t) => {
    let { container, act } = mount(
      t,
      <div>
        <EmailField name="field-test-billing" />
        <EmailField name="field-test-shipping" />
        <EmailField name="field-test-notify" />
      </div>,
    )
    let invalidFields = () =>
      [...container.querySelectorAll('[data-owner]')]
        .filter((owner) => owner.querySelector('[data-invalid="true"]'))
        .map((owner) => owner.getAttribute('data-owner'))

    await act(() => press(container, 'field-test-billing', 'one'))
    await act(() => press(container, 'field-test-notify', 'two'))
    assert.deepEqual(invalidFields(), ['field-test-billing', 'field-test-notify'])
    assert.equal(container.querySelectorAll('[role="alert"]').length, 2)
    checkReferences(container)

    await act(() => press(container, 'field-test-billing', 'clear'))
    await act(() => press(container, 'field-test-shipping', 'one'))
    assert.deepEqual(invalidFields(), ['field-test-shipping', 'field-test-notify'])
    assert.equal(container.querySelectorAll('form').length, 0, 'no field adds a form')
    checkReferences(container)
  })

  it('disables every control of a disabled field set, which its legend names', async (t) => {
    let { container } = mount(
      t,
      <form>
        <fieldset disabled mix={field.set()}>
          <legend mix={field.legend()}>Billing address</legend>
          <p mix={field.description()}>Printed on every invoice.</p>
          <div mix={field.group()}>
            <div mix={field()}>
              <label for="field-test-street" mix={field.label()}>
                Street
              </label>
              <input id="field-test-street" name="street" defaultValue="Bahnhofstrasse 1" mix={input()} />
            </div>
          </div>
        </fieldset>
      </form>,
    )
    let fieldset = find<HTMLFieldSetElement>(container, 'fieldset')

    assert.equal(fieldset.firstElementChild?.tagName, 'LEGEND')
    assert.equal(find<HTMLInputElement>(container, 'input').matches(':disabled'), true)
    assert.deepEqual([...new FormData(find<HTMLFormElement>(container, 'form'))], [])
  })

  it('fits a 320px screen with long words, also inside a field set', async (t) => {
    let { container } = mount(
      t,
      <Frame width="288px">
        <fieldset mix={field.set()}>
          <legend mix={field.legend()}>Notificationpreferencesforeveryworkspace</legend>
          <div mix={field.group()}>
            <div mix={field({ orientation: 'horizontal' })}>
              <input type="checkbox" id="field-test-long" />
              <div mix={field.content()}>
                <label for="field-test-long" mix={field.label()}>
                  accounts-receivable-notifications@example.com
                </label>
                <p mix={field.description()}>Remindersforoverdueinvoicesgotothisaddress.</p>
              </div>
            </div>
            <FieldError errors={[{ message: 'Thisaddresscannotreceiveemailfromoutsideyourorganization.' }]} />
          </div>
        </fieldset>
      </Frame>,
    )
    let frame = find(container, 'div')

    assert.ok(frame.scrollWidth <= 288, `the content is ${frame.scrollWidth}px wide`)
    for (let element of container.querySelectorAll('legend, label, p, [role="alert"]')) {
      assert.ok(box(element).right <= box(frame).right + 0.5, `${element.tagName} overflows`)
    }
  })
})
