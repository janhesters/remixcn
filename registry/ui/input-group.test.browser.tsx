import { css, on, ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { inputGroup } from './input-group.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

// The browser tests run without theme.css, so the container sets the tokens they measure.
const tokens = {
  '--input': 'rgb(120, 120, 120)',
  '--ring': 'rgb(0, 0, 200)',
  '--destructive': 'rgb(200, 0, 0)',
  '--muted-foreground': 'rgb(90, 90, 90)',
  '--spacing': '4px',
  '--radius-md': '6px',
  '--radius-sm': '2px',
  '--text-xs': '12px',
  '--text-xs--line-height': '16px',
  '--text-sm': '14px',
  '--text-sm--line-height': '20px',
  '--text-base': '16px',
  '--text-base--line-height': '24px',
  width: '320px',
}
// theme.css sizes every box by its border and gives controls the page's font.
const reset = css({ '&, & *': { boxSizing: 'border-box' }, '& :where(button, input, textarea)': { font: 'inherit' } })

function find<T extends Element>(container: Element, selector: string, type: new () => T): T {
  let found = container.querySelector(selector)
  assert.ok(found instanceof type, `no ${selector}`)
  return found
}

function group(container: Element, index = 0) {
  let found = container.querySelectorAll('[data-slot="input-group"]')[index]
  assert.ok(found instanceof HTMLElement, `no input group ${index}`)
  return found
}

function rect(element: Element) {
  return element.getBoundingClientRect()
}

// Shows an error under the amount while it is empty, as a form owner would.
function AmountWithError(handle: Handle) {
  let amount = ''

  return () => {
    let invalid = amount === ''

    return (
      <div>
        <div mix={inputGroup()}>
          <input
            id="input-group-test-amount"
            name="amount"
            inputMode="decimal"
            aria-invalid={invalid}
            aria-describedby={invalid ? 'input-group-test-hint input-group-test-error' : 'input-group-test-hint'}
            mix={[
              inputGroup.control(),
              on('input', (event) => {
                amount = event.currentTarget.value
                void handle.update()
              }),
            ]}
          />
          <div mix={inputGroup.addon()}>
            <span mix={inputGroup.text()}>CHF</span>
          </div>
        </div>
        <p id="input-group-test-hint">Without VAT.</p>
        {invalid ? <p id="input-group-test-error">Enter an amount.</p> : null}
      </div>
    )
  }
}

// Button makes the rule of a variant and size the first time it renders
// them. The link button, which no other test here renders, shows up after the
// ghost button, so its rule comes after the one Input Group used for the ghost.
function LateLink(handle: Handle) {
  let shown = false

  return () => (
    <div style={tokens} mix={reset}>
      <div mix={inputGroup()}>
        <input aria-label="Reference" mix={inputGroup.control()} />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <button
            mix={[
              inputGroup.button(),
              on('click', () => {
                shown = true
                void handle.update()
              }),
            ]}
          >
            More
          </button>
          {shown ? <button mix={inputGroup.button({ variant: 'link' })}>Details</button> : null}
        </div>
      </div>
    </div>
  )
}

describe('inputGroup in the browser', () => {
  it("runs the caller's events, refs and styles on the native input and button", async (t) => {
    let typed: string[] = []
    let pressed: string[] = []
    let inputNode: HTMLInputElement | undefined
    let buttonNode: HTMLButtonElement | undefined
    let { container, act } = mount(
      t,
      <div mix={inputGroup()}>
        <input
          name="q"
          aria-label="Search"
          mix={[
            inputGroup.control(),
            ref((element) => (inputNode = element)),
            on('input', (event) => void typed.push(event.currentTarget.value)),
            css({ letterSpacing: '3px' }),
          ]}
        />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <button
            aria-label="Clear"
            mix={[
              inputGroup.button(),
              ref((element) => (buttonNode = element)),
              on('click', (event) => void pressed.push(event.currentTarget.type)),
            ]}
          >
            ×
          </button>
        </div>
      </div>,
    )
    let input = find(container, 'input', HTMLInputElement)
    let button = find(container, 'button', HTMLButtonElement)

    await act(() => {
      input.value = 'Acme'
      input.dispatchEvent(new Event('input', { bubbles: true }))
      button.click()
    })

    assert.equal(inputNode, input)
    assert.equal(buttonNode, button)
    assert.deepEqual(typed, ['Acme'])
    assert.deepEqual(pressed, ['button'])
    assert.equal(getComputedStyle(input).letterSpacing, '3px')
  })

  it('focuses its own control on a press of an addon, but not of a control inside it', async (t) => {
    let { container, act } = mount(
      t,
      <div>
        <div mix={inputGroup()}>
          <input name="first" aria-label="First" mix={inputGroup.control()} />
          <div mix={inputGroup.addon()}>
            <svg data-test="icon" width="16" height="16" />
            <span mix={inputGroup.text()}>https://</span>
            <button aria-label="Info" mix={inputGroup.button()}>
              i
            </button>
            <a href="#help">Help</a>
          </div>
        </div>
        <div mix={inputGroup()}>
          <textarea name="second" aria-label="Second" mix={inputGroup.control()} />
          <div mix={inputGroup.addon({ align: 'block-end' })}>
            <span mix={inputGroup.text()}>0/280</span>
          </div>
        </div>
      </div>,
    )
    let first = find(container, 'input[name="first"]', HTMLInputElement)
    let second = find(container, 'textarea[name="second"]', HTMLTextAreaElement)
    let [firstAddon, secondAddon] = container.querySelectorAll<HTMLElement>('[data-slot="input-group-addon"]')

    await act(() =>
      find(firstAddon, '[data-test="icon"]', SVGElement).dispatchEvent(new MouseEvent('click', { bubbles: true })),
    )
    assert.equal(document.activeElement, first)

    await act(() => secondAddon.click())
    assert.equal(document.activeElement, second, 'a textarea is a control too')

    let button = find(firstAddon, 'button', HTMLButtonElement)
    await act(() => {
      button.focus()
      button.click()
    })
    assert.equal(document.activeElement, button)

    let link = find(firstAddon, 'a', HTMLAnchorElement)
    await act(() => {
      link.focus()
      link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
    })
    assert.equal(document.activeElement, link)
  })

  it("leaves focus where it is when the caller's click listener prevents it", async (t) => {
    let { container, act } = mount(
      t,
      <div mix={inputGroup()}>
        <input name="q" aria-label="Search" mix={inputGroup.control()} />
        <div mix={[inputGroup.addon(), on('click', (event) => event.preventDefault())]}>
          <span mix={inputGroup.text()}>Search</span>
        </div>
      </div>,
    )

    await act(() => find(container, '[data-slot="input-group-addon"]', HTMLElement).click())

    assert.notEqual(document.activeElement, find(container, 'input', HTMLInputElement))
  })

  it('draws the ring and the border on the group while its control is focused, red when invalid', async (t) => {
    let { container, act } = mount(
      t,
      <div style={tokens} mix={reset}>
        <div mix={inputGroup()}>
          <input name="valid" aria-label="Valid" mix={inputGroup.control()} />
        </div>
        <div mix={inputGroup()}>
          <input name="invalid" aria-label="Invalid" aria-invalid={true} mix={inputGroup.control()} />
        </div>
      </div>,
    )
    let valid = find(container, 'input[name="valid"]', HTMLInputElement)
    let invalid = find(container, 'input[name="invalid"]', HTMLInputElement)

    assert.equal(getComputedStyle(group(container, 0)).borderTopColor, 'rgb(120, 120, 120)')
    assert.equal(getComputedStyle(group(container, 1)).borderTopColor, 'rgb(200, 0, 0)')
    assert.equal(getComputedStyle(valid).borderTopWidth, '0px', 'the control draws no border of its own')

    await act(() => valid.focus())
    assert.equal(getComputedStyle(group(container, 0)).borderTopColor, 'rgb(0, 0, 200)')
    assert.equal(getComputedStyle(group(container, 0)).outlineStyle, 'solid')
    assert.equal(getComputedStyle(group(container, 0)).outlineColor, 'rgb(0, 0, 200)')
    assert.equal(getComputedStyle(valid).outlineStyle, 'none', 'the ring moves to the group')

    await act(() => invalid.focus())
    assert.equal(getComputedStyle(group(container, 0)).outlineStyle, 'none')
    assert.equal(getComputedStyle(group(container, 1)).outlineColor, 'rgb(200, 0, 0)')
  })

  it('dims the whole group with a disabled control, and only the addons with data-disabled', async (t) => {
    let { container } = mount(
      t,
      <div style={tokens} mix={reset}>
        <div mix={inputGroup()}>
          <input aria-label="Enabled" mix={inputGroup.control()} />
          <div mix={inputGroup.addon()}>A</div>
        </div>
        <div mix={inputGroup()}>
          <input aria-label="Disabled" disabled mix={inputGroup.control()} />
          <div mix={inputGroup.addon()}>B</div>
        </div>
        <div data-disabled="true" mix={inputGroup()}>
          <input aria-label="Loading" mix={inputGroup.control()} />
          <div mix={inputGroup.addon()}>C</div>
        </div>
        <fieldset disabled>
          <div mix={inputGroup()}>
            <input aria-label="In a disabled fieldset" mix={inputGroup.control()} />
            <div mix={inputGroup.addon()}>D</div>
          </div>
        </fieldset>
        <div data-disabled="true" mix={inputGroup()}>
          <input aria-label="Loading and disabled" disabled mix={inputGroup.control()} />
          <div mix={inputGroup.addon()}>E</div>
        </div>
      </div>,
    )
    let opacities = (slot: string) =>
      [...container.querySelectorAll(`[data-slot="${slot}"]`)].map((part) => getComputedStyle(part).opacity)

    assert.deepEqual(opacities('input-group'), ['1', '0.5', '1', '0.5', '0.5'])
    assert.deepEqual(opacities('input-group-addon'), ['1', '1', '0.5', '1', '1'])
  })

  it("gives an outline and a ghost button the addon's muted text, as shadcn does", async (t) => {
    let { container } = mount(
      t,
      <div style={{ ...tokens, '--foreground': 'rgb(10, 10, 10)' }} mix={reset}>
        <div mix={inputGroup()}>
          <input aria-label="Coupon" mix={inputGroup.control()} />
          <div mix={inputGroup.addon()}>
            <button mix={inputGroup.button({ variant: 'outline' })}>Apply</button>
            <button mix={inputGroup.button()}>Clear</button>
          </div>
        </div>
      </div>,
    )
    let [outline, ghost] = container.querySelectorAll('button')

    assert.equal(getComputedStyle(outline).color, 'rgb(90, 90, 90)')
    assert.equal(getComputedStyle(ghost).color, 'rgb(90, 90, 90)')
  })

  it('keeps its size when a button variant first renders after it', async (t) => {
    let { container, act } = mount(t, <LateLink />)
    await act(() => container.querySelector('button')!.click())
    let link = container.querySelectorAll('button')[1]

    assert.equal(link.textContent, 'Details')
    assert.equal(getComputedStyle(link).fontSize, '14px')
    assert.equal(getComputedStyle(link).paddingInlineStart, '6px')
  })

  it("sizes its buttons as shadcn's: sm at Button's default height, the icon sizes square with 16px icons", async (t) => {
    let icon = (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12h14" />
      </svg>
    )
    let { container } = mount(
      t,
      <div style={tokens} mix={reset}>
        <div mix={inputGroup()}>
          <input aria-label="Search" mix={inputGroup.control()} />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <button mix={inputGroup.button({ size: 'xs' })}>Clear</button>
            <button mix={inputGroup.button({ size: 'sm' })}>Search</button>
            <button aria-label="Copy" mix={inputGroup.button({ size: 'icon-xs' })}>
              {icon}
            </button>
            <button aria-label="Send" mix={inputGroup.button({ size: 'icon-sm' })}>
              {icon}
            </button>
          </div>
        </div>
      </div>,
    )
    let [xs, sm, iconXs, iconSm] = container.querySelectorAll('button')

    assert.deepEqual(
      [xs, sm, iconXs, iconSm].map((button) => button.dataset.size),
      ['xs', 'sm', 'icon-xs', 'icon-sm'],
    )
    assert.equal(rect(xs).height, 24)
    assert.equal(rect(sm).height, 32)
    assert.deepEqual([rect(iconXs).width, rect(iconXs).height], [24, 24])
    assert.deepEqual([rect(iconSm).width, rect(iconSm).height], [32, 32])
    assert.deepEqual(
      [iconXs, iconSm].map((button) => rect(button.querySelector('svg')!).width),
      [16, 16],
    )
  })

  it('places each addon by its alignment, and mirrors the line in right-to-left text', async (t) => {
    let { container } = mount(
      t,
      <div style={tokens} mix={reset}>
        <div mix={inputGroup()}>
          <input aria-label="Both" mix={inputGroup.control()} />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>End</div>
          <div mix={inputGroup.addon()}>Start</div>
        </div>
        <div dir="rtl">
          <div mix={inputGroup()}>
            <input aria-label="Mirrored" mix={inputGroup.control()} />
            <div mix={inputGroup.addon({ align: 'inline-end' })}>End</div>
            <div mix={inputGroup.addon()}>Start</div>
          </div>
        </div>
        <div mix={inputGroup()}>
          <textarea aria-label="Stacked" mix={inputGroup.control()} />
          <div mix={inputGroup.addon({ align: 'block-end' })}>Below</div>
          <div mix={inputGroup.addon({ align: 'block-start' })}>Above</div>
        </div>
      </div>,
    )
    let parts = (index: number) => {
      let root = group(container, index)
      let [end, start] = root.querySelectorAll('[data-slot="input-group-addon"]')
      return {
        control: rect(root.querySelector('[data-slot="input-group-control"]')!),
        end: rect(end),
        start: rect(start),
      }
    }

    let ltr = parts(0)
    assert.ok(ltr.start.right <= ltr.control.left + 0.5, 'start addon before the input')
    assert.ok(ltr.end.left >= ltr.control.right - 0.5, 'end addon after the input')

    let rtl = parts(1)
    assert.ok(rtl.start.left >= rtl.control.right - 0.5, 'start addon on the right')
    assert.ok(rtl.end.right <= rtl.control.left + 0.5, 'end addon on the left')

    let stacked = parts(2)
    assert.ok(stacked.start.bottom <= stacked.control.top + 0.5, 'block-start addon above')
    assert.ok(stacked.end.top >= stacked.control.bottom - 0.5, 'block-end addon below')
    assert.equal(Math.round(stacked.control.width), Math.round(stacked.start.width), 'stacked parts share the width')
  })

  it('is as tall as a plain input without a shadow, and wraps its parts inside the box in a narrow container', async (t) => {
    let website = (
      <div mix={inputGroup()}>
        <input aria-label="Website" mix={inputGroup.control()} />
        <div mix={inputGroup.addon()}>
          <span mix={inputGroup.text()}>https://</span>
        </div>
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <button mix={inputGroup.button()}>Copy</button>
        </div>
      </div>
    )
    let { container } = mount(
      t,
      <div style={tokens} mix={reset}>
        {website}
        <div style={{ width: '120px' }}>{website}</div>
      </div>,
    )
    let wide = group(container, 0)
    let narrow = group(container, 1)
    let input = narrow.querySelector('input')!

    // Each part's box, padding included, stays inside the group's border, so nothing reaches past it on a narrow line.
    let outside = (root: HTMLElement) => {
      let box = rect(root)
      let [left, right] = [box.left + root.clientLeft, box.left + root.clientLeft + root.clientWidth]
      return [...root.children]
        .filter((part) => rect(part).left < left - 0.5 || rect(part).right > right + 0.5)
        .map((part) => part.getAttribute('data-slot'))
    }

    assert.equal(rect(wide).height, 32)
    assert.equal(getComputedStyle(wide).boxShadow, 'none')
    assert.deepEqual(outside(wide), [])
    assert.ok(rect(narrow).width <= 120.5, `${rect(narrow).width}`)
    assert.deepEqual(outside(narrow), [])
    assert.ok(narrow.scrollWidth <= narrow.clientWidth + 1, 'nothing overflows the group')
    assert.ok(
      rect(input).width >= 64 - 0.5 || rect(input).width >= narrow.clientWidth - 0.5,
      'the input keeps room to type in',
    )
  })

  it("takes presses as far as shadcn's Nova: 32px of input, and 6px of addon around its icon, text or button", async (t) => {
    let icon = <svg viewBox="0 0 24 24" aria-hidden="true" />
    let contents = [
      { name: 'an icon', part: icon, addon: 28 },
      { name: 'text', part: <span mix={inputGroup.text()}>CHF</span>, addon: 32 },
      { name: 'a small button', part: <button mix={inputGroup.button()}>Copy</button>, addon: 36 },
      { name: 'a larger button', part: <button mix={inputGroup.button({ size: 'sm' })}>Copy</button>, addon: 44 },
    ]
    let { container } = mount(
      t,
      <div style={tokens} mix={reset}>
        {contents.map(({ name, part }) => (
          <div mix={inputGroup()}>
            <input aria-label={name} mix={inputGroup.control()} />
            <div mix={inputGroup.addon({ align: 'inline-end' })}>{part}</div>
          </div>
        ))}
      </div>,
    )

    for (let [index, { name, addon }] of contents.entries()) {
      let root = group(container, index)
      let control = find(root, 'input', HTMLInputElement)
      let end = find(root, '[data-slot="input-group-addon"]', HTMLElement)
      let middle = (box: DOMRect) => box.top + box.height / 2

      assert.equal(rect(root).height, 32, `the group with ${name}`)
      assert.equal(rect(control).height, 32, `the input beside ${name}`)
      assert.equal(rect(end).height, addon, `the addon with ${name}`)
      assert.ok(Math.abs(middle(rect(end)) - middle(rect(root))) < 0.6, `${name} sits in the middle`)
      let { left, width, top, bottom } = rect(control)
      for (let y of [top + 1, bottom - 1])
        assert.equal(document.elementFromPoint(left + width / 2, y), control, `a press at ${y} beside ${name}`)
    }
  })

  it("keeps a time field at the group's height with a phone's larger text", async (t) => {
    let { container } = mount(
      t,
      <div style={tokens} mix={reset}>
        <div mix={inputGroup()}>
          <input
            type="time"
            step={1}
            defaultValue="10:30:00"
            aria-label="Start"
            mix={[inputGroup.control(), css({ '&:where(input)': { fontSize: '16px', lineHeight: '24px' } })]}
          />
        </div>
      </div>,
    )

    assert.equal(getComputedStyle(find(container, 'input', HTMLInputElement)).fontSize, '16px')
    assert.equal(rect(group(container)).height, 32)
  })

  it('keeps each button its own press where the parts wrap onto several lines', async (t) => {
    let { container } = mount(
      t,
      <div style={{ ...tokens, width: '110px' }} mix={reset}>
        <div mix={inputGroup()}>
          <input aria-label="Website" mix={inputGroup.control()} />
          <div mix={inputGroup.addon()}>
            <button mix={inputGroup.button()}>Protocol</button>
          </div>
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <button mix={inputGroup.button()}>Copy link</button>
          </div>
        </div>
      </div>,
    )
    let [first, last] = container.querySelectorAll('button')

    assert.ok(rect(first).bottom <= rect(last).top, 'the buttons sit on lines of their own')
    for (let button of [first, last]) {
      let { left, width, top, bottom } = rect(button)
      for (let y of [top + 1, bottom - 1])
        assert.equal(document.elementFromPoint(left + width / 2, y), button, `${button.textContent} at ${y}`)
    }
  })

  it('grows with larger text instead of cutting it off', async (t) => {
    let { container } = mount(
      t,
      <div style={{ ...tokens, '--text-sm': '32px', '--text-sm--line-height': '48px' }} mix={reset}>
        <div mix={inputGroup()}>
          <input aria-label="Amount" mix={inputGroup.control()} />
          <div mix={inputGroup.addon()}>
            <span mix={inputGroup.text()}>CHF</span>
          </div>
        </div>
      </div>,
    )
    let box = rect(group(container))
    let text = rect(find(container, '[data-slot="input-group-text"]', HTMLElement))

    assert.ok(text.top >= box.top && text.bottom <= box.bottom, `${text.height}px of text in ${box.height}px`)
  })

  it('keeps focus and its description links while the owner changes its value and error', async (t) => {
    let { container, act } = mount(t, <AmountWithError />)
    let input = find(container, 'input', HTMLInputElement)
    let references = () =>
      (input.getAttribute('aria-describedby') ?? '')
        .split(' ')
        .map((id) => document.getElementById(id)?.textContent ?? `missing ${id}`)

    await act(() => input.focus())
    assert.equal(input.getAttribute('aria-invalid'), 'true')
    assert.deepEqual(references(), ['Without VAT.', 'Enter an amount.'])

    await act(() => {
      input.value = '120'
      input.dispatchEvent(new Event('input', { bubbles: true }))
    })
    assert.equal(document.activeElement, input)
    assert.equal(input.getAttribute('aria-invalid'), 'false')
    assert.deepEqual(references(), ['Without VAT.'])
    assert.equal(find(container, 'input', HTMLInputElement), input, 'the same input element stays')

    await act(() => {
      input.value = ''
      input.dispatchEvent(new Event('input', { bubbles: true }))
    })
    assert.equal(document.activeElement, input)
    assert.deepEqual(references(), ['Without VAT.', 'Enter an amount.'])
  })

  it('submits and resets its form through its buttons, and sends the native value', async (t) => {
    let sent: string[] = []
    let { container, act } = mount(
      t,
      <form
        mix={on('submit', (event) => {
          event.preventDefault()
          sent = [...new FormData(event.currentTarget, event.submitter)].map(([name, value]) => `${name}=${value}`)
        })}
      >
        <div mix={inputGroup()}>
          <input name="q" aria-label="Search" defaultValue="0042" mix={inputGroup.control()} />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <button type="reset" mix={inputGroup.button()}>
              Clear
            </button>
            <button type="submit" name="intent" value="search" mix={inputGroup.button()}>
              Search
            </button>
          </div>
        </div>
      </form>,
    )
    let input = find(container, 'input', HTMLInputElement)
    let [reset, submit] = container.querySelectorAll('button')

    await act(() => {
      input.value = '0042-A'
      submit.click()
    })
    assert.deepEqual(sent, ['q=0042-A', 'intent=search'])

    await act(() => reset.click())
    assert.equal(input.value, '0042')
  })
})

describe('inputGroup mixins on plain elements', () => {
  it("hydrates the server's group in place and focuses its control on a press of the group's own box", async (t) => {
    let mounted = await mountMixins(
      t,
      <div aria-label="Amount" mix={inputGroup()}>
        <input name="amount" aria-label="Amount" mix={inputGroup.control()} />
      </div>,
      { server: true },
    )
    let control = find(mounted.container, 'input', HTMLInputElement)

    assert.equal(mounted.container.querySelectorAll('[data-slot="input-group"]').length, 1, 'one group after hydration')
    assert.equal(mounted.element.getAttribute('role'), 'group')
    assert.equal(control.getAttribute('data-slot'), 'input-group-control')

    await mounted.act(() => mounted.element.click())
    assert.equal(document.activeElement, control)
  })

  it('stops focusing the control once the caller takes inputGroup() off the element', async (t) => {
    let mounted = await mountMixins(
      t,
      <div mix={inputGroup()}>
        <input name="amount" aria-label="Amount" mix={inputGroup.control()} />
      </div>,
    )
    let control = find(mounted.container, 'input', HTMLInputElement)

    await mounted.update({
      element: (
        <div>
          <input name="amount" aria-label="Amount" mix={inputGroup.control()} />
        </div>
      ),
    })
    await mounted.act(() => mounted.element.click())

    assert.notEqual(document.activeElement, control)
    assert.equal(mounted.element.hasAttribute('role'), false)
    assert.equal(mounted.element.hasAttribute('data-slot'), false)
  })

  it('moves an addon when its alignment changes', async (t) => {
    let mounted = await mountMixins(t, <div mix={inputGroup.addon()}>$</div>, { server: true })

    assert.equal(mounted.element.getAttribute('data-align'), 'inline-start')
    await mounted.update({ element: <div mix={inputGroup.addon({ align: 'block-end' })}>$</div> })
    assert.equal(mounted.element.getAttribute('data-align'), 'block-end')
    assert.equal(mounted.element.getAttribute('role'), 'group')
  })

  it('lets a css() mixed in after each mixin change its look', async (t) => {
    let green = 'rgb(0, 120, 0)'
    let { container } = mount(
      t,
      <div style={tokens} mix={reset}>
        <div mix={[inputGroup(), css({ borderColor: green })]}>
          <input aria-label="Amount" mix={[inputGroup.control(), css({ paddingInlineStart: '11px' })]} />
          <div mix={[inputGroup.addon(), css({ color: green })]}>
            <span mix={[inputGroup.text(), css({ letterSpacing: '2px' })]}>CHF</span>
          </div>
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <button mix={[inputGroup.button(), css({ backgroundColor: green })]}>Copy</button>
          </div>
        </div>
      </div>,
    )

    assert.equal(getComputedStyle(group(container)).borderTopColor, green)
    assert.equal(getComputedStyle(find(container, 'input', HTMLInputElement)).paddingInlineStart, '11px')
    assert.equal(getComputedStyle(find(container, '[data-slot="input-group-addon"]', HTMLElement)).color, green)
    assert.equal(getComputedStyle(find(container, '[data-slot="input-group-text"]', HTMLElement)).letterSpacing, '2px')
    assert.equal(getComputedStyle(find(container, 'button', HTMLButtonElement)).backgroundColor, green)
  })

  it("gives a textarea Textarea's height and padding without its box, and no resize handle", async (t) => {
    let { container } = mount(
      t,
      <div style={tokens} mix={reset}>
        <div mix={inputGroup()}>
          <textarea name="comment" aria-label="Comment" mix={inputGroup.control()} />
        </div>
      </div>,
    )
    let style = getComputedStyle(find(container, 'textarea', HTMLTextAreaElement))

    assert.equal(style.minHeight, '64px')
    assert.equal(style.paddingTop, '8px')
    assert.equal(style.resize, 'none')
    assert.equal(style.borderTopWidth, '0px')
    assert.equal(style.backgroundColor, 'rgba(0, 0, 0, 0)')
  })
})
