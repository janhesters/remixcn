import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { getOpenLayers } from '#remixcn/lib/layer.ts'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'
import { command, getCommandState, onCommandSelect, onCommandValueChange } from './command.tsx'
import type { CommandContextProps } from './command.tsx'
import { dialog, onDialogChange } from './dialog.tsx'
import type { DialogChangeEvent, DialogContextProps } from './dialog.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(() => {
    result.cleanup()
    for (let layer of getOpenLayers(document)) layer.release()
  })
  return result
}

/** Lets Remix's queued tasks, updates and observers run. */
async function settle() {
  for (let round = 0; round < 4; round++) await new Promise((resolve) => setTimeout(resolve, 0))
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

async function type(input: HTMLInputElement, text: string) {
  input.focus({ preventScroll: true })
  input.value = text
  input.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: text }))
  await settle()
}

function press(target: Element, key: string, init: KeyboardEventInit = {}) {
  let event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init })
  target.dispatchEvent(event)
  return event
}

async function pressAndSettle(target: Element, key: string, init: KeyboardEventInit = {}) {
  let event = press(target, key, init)
  await settle()
  return event
}

/** The options that show, in the order they appear on screen. */
function shown(root: ParentNode = document) {
  return [...root.querySelectorAll<HTMLElement>('[role=option]')]
    .filter((option) => option.getClientRects().length > 0)
    .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)
    .map((option) => option.textContent?.trim())
}

function highlighted(input: HTMLInputElement) {
  let id = input.getAttribute('aria-activedescendant')
  if (!id) return null
  let option = document.getElementById(id)
  assert.ok(option, `aria-activedescendant points at ${id}, which isn't in the document`)
  assert.equal(option.getAttribute('aria-selected'), 'true')
  assert.ok(option.hasAttribute('data-selected'))
  assert.equal(option.hidden, false, 'the highlighted option shows')
  let shows =
    option.getClientRects().length > 0 &&
    getComputedStyle(option).visibility === 'visible' &&
    option.closest('[inert]') === null
  assert.ok(shows, `the highlighted option ${option.textContent} is on screen and not inert`)
  return option.textContent?.trim() ?? ''
}

type PaletteProps = Omit<CommandContextProps, 'children'> & {
  onSelect?: (value: string) => void
  onValueChange?: (value: string, event: Event) => void
  extra?: RemixNode
}

function Palette(handle: Handle<PaletteProps>) {
  return () => {
    let { onSelect, onValueChange, extra, ...props } = handle.props
    return (
      <command.Context {...props}>
        <div
          mix={[
            command.root(),
            onCommandSelect((event) => onSelect?.(event.value)),
            onCommandValueChange((event) => onValueChange?.(event.value, event)),
          ]}
        >
          <div mix={command.inputGroup()}>
            <svg aria-hidden="true" viewBox="0 0 24 24" />
            <input placeholder="Type a command or search…" mix={command.input()} />
          </div>
          <div mix={command.list()}>
            <p mix={command.empty()}>No results found.</p>
            <div mix={command.group({ heading: 'Suggestions' })}>
              <div mix={command.item()}>Calendar</div>
              <div mix={command.item()}>Search emoji</div>
              <div mix={command.item({ disabled: true })}>Calculator</div>
            </div>
            <div mix={command.separator()} />
            <div mix={command.group({ heading: 'Settings' })}>
              <div mix={command.item({ keywords: ['account'] })}>
                <span>Profile</span>
                <span mix={command.shortcut()}>⌘P</span>
              </div>
              <div mix={command.item()}>Billing</div>
              <div mix={command.item()}>Settings</div>
            </div>
            {extra}
          </div>
        </div>
      </command.Context>
    )
  }
}

function setup(t: TestContext, node: RemixNode = <Palette />) {
  let result = mount(t, node)
  let input = result.$('input') as HTMLInputElement
  return { ...result, input }
}

describe('command', () => {
  it('turns the input on and lights up the first item once it runs', async (t) => {
    let { input, $ } = setup(t)
    await settle()

    assert.equal(input.disabled, false)
    assert.equal(highlighted(input), 'Calendar')
    assert.equal(input.getAttribute('aria-label'), 'Command menu')
    assert.equal(input.getAttribute('aria-controls'), $('[role=listbox]')?.id)
    assert.equal(($('[data-slot=command-empty]') as HTMLElement).hidden, true)
  })

  it('filters the items as you type and hides groups and separators without a match', async (t) => {
    let { input, $, $$ } = setup(t)
    await settle()

    await type(input, 'cal')
    assert.deepEqual(shown(), ['Calendar', 'Calculator'])
    assert.equal(highlighted(input), 'Calendar')
    let [suggestions, settings] = [...$$('[data-slot=command-group]')] as HTMLElement[]
    assert.equal(suggestions!.hidden, false)
    assert.equal(settings!.hidden, true)
    assert.equal(($('[data-slot=command-separator]') as HTMLElement).hidden, true)

    await type(input, '')
    assert.deepEqual(shown(), ['Calendar', 'Search emoji', 'Calculator', 'Profile⌘P', 'Billing', 'Settings'])
    assert.equal(($('[data-slot=command-separator]') as HTMLElement).hidden, false)
  })

  it('shows the best match first, and the group with the best match first, and the keys follow', async (t) => {
    let { input } = setup(
      t,
      <command.Context>
        <input mix={command.input()} />
        <div mix={command.list()}>
          <div mix={command.group({ heading: 'Archive' })}>
            <div mix={command.item()}>Old invoices</div>
            <div mix={command.item()}>Vendors</div>
          </div>
          <div mix={command.group({ heading: 'Billing' })}>
            <div mix={command.item()}>Draft an invoice</div>
            <div mix={command.item()}>Invoices</div>
          </div>
        </div>
      </command.Context>,
    )
    await settle()

    await type(input, 'invoice')
    assert.deepEqual(shown(), ['Invoices', 'Draft an invoice', 'Old invoices'])
    let place = (label: string) => {
      let option = [...document.querySelectorAll('[role=option]')].find((element) => element.textContent === label)!
      return `${option.getAttribute('aria-posinset')} of ${option.getAttribute('aria-setsize')}`
    }
    assert.deepEqual(
      ['Invoices', 'Draft an invoice', 'Old invoices'].map(place),
      ['1 of 2', '2 of 2', '1 of 1'],
      'assistive technology hears the order on screen',
    )
    assert.equal(highlighted(input), 'Invoices', 'the best match lights up')
    await pressAndSettle(input, 'ArrowDown')
    assert.equal(highlighted(input), 'Draft an invoice')
    await pressAndSettle(input, 'ArrowDown')
    assert.equal(highlighted(input), 'Old invoices')

    await type(input, '')
    assert.deepEqual(shown(), ['Old invoices', 'Vendors', 'Draft an invoice', 'Invoices'], 'your order comes back')
    assert.equal(place('Invoices'), 'null of null')
  })

  it('keeps your order among equal matches, also after you reorder the items', async (t) => {
    let order = ['Billing plan', 'Billing address', 'Billing history']
    function Reorderable(handle: Handle) {
      return () => (
        <command.Context>
          <input mix={command.input()} />
          <div mix={command.list()}>
            {order.map((label) => (
              <div key={label} mix={command.item()}>
                {label}
              </div>
            ))}
          </div>
          <button
            type="button"
            mix={on('click', () => {
              order = [...order].reverse()
              void handle.update()
            })}
          >
            Reverse
          </button>
        </command.Context>
      )
    }
    let { input, $ } = setup(t, <Reorderable />)
    await settle()

    await type(input, 'billing')
    assert.deepEqual(shown(), ['Billing plan', 'Billing address', 'Billing history'])
    ;($('button') as HTMLButtonElement).click()
    await settle()
    assert.deepEqual(shown(), ['Billing history', 'Billing address', 'Billing plan'])
  })

  it('shows the empty state when nothing matches, says it in a status, and then Enter runs nothing', async (t) => {
    let selected: string[] = []
    let { input, $ } = setup(t, <Palette onSelect={(value) => selected.push(value)} />)
    await settle()
    let empty = $('[data-slot=command-empty]') as HTMLElement

    await type(input, 'zzz')
    assert.deepEqual(shown(), [])
    assert.equal(empty.hidden, false)
    assert.equal(empty.textContent, 'No results found.')
    assert.equal(empty.getAttribute('aria-hidden'), 'true', 'a listbox holds only options')
    let status = document.querySelector('[data-slot=command-status]') as HTMLElement
    assert.equal(status.getAttribute('role'), 'status')
    assert.equal(status.textContent, 'No results found.', 'the status says it instead')
    assert.equal(status.closest('[role=listbox]'), null, 'outside the listbox')
    assert.equal(highlighted(input), null)
    assert.equal(press(input, 'Enter').defaultPrevented, true)
    await settle()
    assert.deepEqual(selected, [])

    await type(input, 'bill')
    assert.equal(empty.hidden, true)
    assert.equal(status.textContent, '')
    assert.equal(highlighted(input), 'Billing')
  })

  it('matches keywords and takes your filter', async (t) => {
    let { input } = setup(t)
    await settle()
    await type(input, 'account')
    assert.deepEqual(shown(), ['Profile⌘P'])

    let custom = setup(
      t,
      <div data-testid="custom">
        <Palette filter={(value, search) => (value.toLowerCase().endsWith(search) ? 1 : 0)} />
      </div>,
    )
    await settle()
    let field = custom.$('[data-testid=custom] input') as HTMLInputElement
    await type(field, 's')
    assert.deepEqual(shown(custom.$('[data-testid=custom]')!), ['Settings'], 'only what your filter scores')
  })

  it('leaves the filtering to you with shouldFilter={false}', async (t) => {
    let all = ['Calendar', 'Calculator', 'Billing']
    function Remote(handle: Handle) {
      let search = ''
      return () => {
        let matches = all.filter((label) => label.toLowerCase().includes(search))
        return (
          <command.Context shouldFilter={false}>
            <input
              mix={[
                command.input(),
                on('input', (event) => {
                  search = (event.currentTarget as HTMLInputElement).value
                  void handle.update()
                }),
              ]}
            />
            <div mix={command.list()}>
              <p mix={command.empty()}>Nothing found.</p>
              {matches.map((label) => (
                <div key={label} mix={command.item({ value: label })}>
                  {label}
                </div>
              ))}
            </div>
          </command.Context>
        )
      }
    }
    let { input, $ } = setup(t, <Remote />)
    await settle()

    await type(input, 'b')
    assert.deepEqual(shown(), ['Billing'])
    assert.equal(highlighted(input), 'Billing')
    await type(input, 'q')
    assert.deepEqual(shown(), [])
    assert.equal(($('[data-slot=command-empty]') as HTMLElement).hidden, false)
    assert.equal(highlighted(input), null)
  })

  it('moves the highlight with the arrow keys, Home and End, past disabled items', async (t) => {
    let { input } = setup(t)
    await settle()

    assert.equal((await pressAndSettle(input, 'ArrowDown')).defaultPrevented, true)
    assert.equal(highlighted(input), 'Search emoji')
    await pressAndSettle(input, 'ArrowDown')
    assert.equal(highlighted(input), 'Profile⌘P', 'skips the disabled Calculator')
    await pressAndSettle(input, 'End')
    assert.equal(highlighted(input), 'Settings')
    await pressAndSettle(input, 'ArrowDown')
    assert.equal(highlighted(input), 'Settings', "doesn't wrap unless asked")
    await pressAndSettle(input, 'Home')
    assert.equal(highlighted(input), 'Calendar')
    await pressAndSettle(input, 'ArrowUp')
    assert.equal(highlighted(input), 'Calendar')
    assert.equal(press(input, 'ArrowLeft').defaultPrevented, false, 'left and right move the caret')
    assert.equal(press(input, 'ArrowRight').defaultPrevented, false)
  })

  it('wraps around with loop', async (t) => {
    let { input } = setup(t, <Palette loop />)
    await settle()

    await pressAndSettle(input, 'ArrowUp')
    assert.equal(highlighted(input), 'Settings')
    await pressAndSettle(input, 'ArrowDown')
    assert.equal(highlighted(input), 'Calendar')
  })

  it('takes Ctrl+N, Ctrl+J, Ctrl+P and Ctrl+K, Meta with an arrow for the ends, and Alt with an arrow for the groups', async (t) => {
    let { input } = setup(t)
    await settle()

    await pressAndSettle(input, 'n', { ctrlKey: true })
    assert.equal(highlighted(input), 'Search emoji')
    await pressAndSettle(input, 'j', { ctrlKey: true })
    assert.equal(highlighted(input), 'Profile⌘P')
    await pressAndSettle(input, 'p', { ctrlKey: true })
    assert.equal(highlighted(input), 'Search emoji')
    await pressAndSettle(input, 'k', { ctrlKey: true })
    assert.equal(highlighted(input), 'Calendar')
    await pressAndSettle(input, 'ArrowDown', { metaKey: true })
    assert.equal(highlighted(input), 'Settings')
    await pressAndSettle(input, 'ArrowUp', { metaKey: true })
    assert.equal(highlighted(input), 'Calendar')
    await pressAndSettle(input, 'ArrowDown', { altKey: true })
    assert.equal(highlighted(input), 'Profile⌘P', 'the first item of the next group')
    await pressAndSettle(input, 'ArrowUp', { altKey: true })
    assert.equal(highlighted(input), 'Calendar', 'the first item of the group before')
  })

  it('leaves Ctrl+N to the browser with vimBindings={false}', async (t) => {
    let { input } = setup(t, <Palette vimBindings={false} />)
    await settle()
    assert.equal(press(input, 'n', { ctrlKey: true }).defaultPrevented, false)
    await settle()
    assert.equal(highlighted(input), 'Calendar')
  })

  it('selects the highlighted item on Enter with its value and the key, and keeps a form around it from sending', async (t) => {
    let selected: string[] = []
    let causes: string[] = []
    let submitted = 0
    let { input } = setup(
      t,
      <form
        mix={on('submit', (event) => {
          submitted++
          event.preventDefault()
        })}
      >
        <div
          mix={onCommandSelect((event) => {
            let lit = document.getElementById(input.getAttribute('aria-activedescendant')!)
            assert.equal(event.target, lit)
            causes.push(event.cause.type)
          })}
        >
          <Palette onSelect={(value) => selected.push(value)} />
        </div>
      </form>,
    )
    await settle()

    await pressAndSettle(input, 'End')
    assert.equal(press(input, 'Enter').defaultPrevented, true)
    await settle()
    assert.deepEqual(selected, ['Settings'])
    assert.deepEqual(causes, ['keydown'], 'the event bubbles from the item with what picked it')
    assert.equal(submitted, 0)

    press(input, 'Enter', { isComposing: true })
    await settle()
    assert.deepEqual(selected, ['Settings'], 'Enter that ends a composition runs nothing')
  })

  it('selects an item on click, but not a disabled one, and lets a click handler before it cancel', async (t) => {
    let selected: string[] = []
    let { $$ } = setup(
      t,
      <Palette
        onSelect={(value) => selected.push(value)}
        extra={<div mix={[on('click', (event) => event.preventDefault()), command.item()]}>Canceled</div>}
      />,
    )
    await settle()
    let options = [...$$('[role=option]')] as HTMLElement[]
    let byText = (label: string) => options.find((option) => option.textContent?.trim() === label)!

    byText('Billing').click()
    byText('Calculator').click()
    byText('Canceled').click()
    await settle()
    assert.deepEqual(selected, ['Billing'])
  })

  it("lets a keydown handler before the input's mixin cancel its keys", async (t) => {
    let selected: string[] = []
    let { input } = setup(
      t,
      <command.Context>
        <input mix={[on('keydown', (event) => event.preventDefault()), command.input()]} />
        <div mix={[command.list(), onCommandSelect((event) => void selected.push(event.value))]}>
          <div mix={command.item()}>Calendar</div>
          <div mix={command.item()}>Billing</div>
        </div>
      </command.Context>,
    )
    await settle()

    await pressAndSettle(input, 'ArrowDown')
    await pressAndSettle(input, 'Enter')
    assert.equal(highlighted(input), 'Calendar')
    assert.deepEqual(selected, [])
  })

  it('lights up the item under a moving pointer, unless asked not to', async (t) => {
    let { input, $$ } = setup(t)
    await settle()
    let billing = [...$$('[role=option]')].find((option) => option.textContent === 'Billing')!

    billing.dispatchEvent(new PointerEvent('pointermove', { bubbles: true }))
    await settle()
    assert.equal(highlighted(input), 'Billing')
  })

  it('keeps the highlight still under the pointer with disablePointerSelection', async (t) => {
    let { input, $$ } = setup(t, <Palette disablePointerSelection />)
    await settle()
    let billing = [...$$('[role=option]')].find((option) => option.textContent === 'Billing')!
    billing.dispatchEvent(new PointerEvent('pointermove', { bubbles: true }))
    await settle()
    assert.equal(highlighted(input), 'Calendar')
  })

  it('keeps focus in the input on a press in the list, and a press on the search icon focuses it', async (t) => {
    let { input, $ } = setup(t)
    await settle()
    input.focus()

    let pressed = new MouseEvent('mousedown', { bubbles: true, cancelable: true })
    $('[role=option]')!.dispatchEvent(pressed)
    assert.equal(pressed.defaultPrevented, true)

    input.blur()
    let onIcon = new MouseEvent('mousedown', { bubbles: true, cancelable: true })
    $('[data-slot=command-input-group] svg')!.dispatchEvent(onIcon)
    assert.equal(onIcon.defaultPrevented, true)
    assert.equal(document.activeElement, input)
  })

  it('leaves a press in the list to the browser while the input has no focus, and takes the same keys in the list', async (t) => {
    let ran: string[] = []
    let { $ } = setup(t, <Palette onSelect={(value) => ran.push(value)} />)
    await settle()
    let list = $('[role=listbox]') as HTMLElement
    let current = () => document.getElementById(list.getAttribute('aria-activedescendant') ?? '')?.textContent

    let pressed = new MouseEvent('mousedown', { bubbles: true, cancelable: true })
    $('[role=option]')!.dispatchEvent(pressed)
    assert.equal(pressed.defaultPrevented, false)

    list.focus()
    assert.equal(document.activeElement, list)
    assert.equal(list.tabIndex, -1, 'Tab stops only at the input')
    assert.equal(current(), 'Calendar')
    let steps: [key: string, init: KeyboardEventInit, text: string][] = [
      ['ArrowDown', {}, 'Search emoji'],
      ['ArrowDown', {}, 'Profile⌘P'],
      ['ArrowUp', {}, 'Search emoji'],
      ['End', {}, 'Settings'],
      ['Home', {}, 'Calendar'],
      ['n', { ctrlKey: true }, 'Search emoji'],
      ['ArrowDown', { altKey: true }, 'Profile⌘P'],
      ['b', {}, 'Profile⌘P'],
      [' ', {}, 'Profile⌘P'],
    ]
    for (let [key, init, text] of steps) {
      await pressAndSettle(list, key, init)
      assert.equal(current(), text, key)
    }
    assert.deepEqual(ran, [])
    await pressAndSettle(list, 'Enter')
    assert.deepEqual(ran, ['Profile'])
  })

  it('marks the list while the input has focus, so the highlighted item carries the ring', async (t) => {
    let { input, $ } = setup(t)
    await settle()
    let list = $('[role=listbox]') as HTMLElement

    assert.equal(list.hasAttribute('data-input-focused'), false)
    input.focus()
    await settle()
    assert.equal(list.hasAttribute('data-input-focused'), true)
    input.blur()
    await settle()
    assert.equal(list.hasAttribute('data-input-focused'), false)
  })

  it('reports the highlight, and follows a value you control', async (t) => {
    let changes: string[] = []
    let value = 'Billing'
    let accept = true
    function Controlled(handle: Handle) {
      return () => (
        <Palette
          value={value}
          onValueChange={(next) => {
            changes.push(next)
            if (!accept) return
            value = next
            void handle.update()
          }}
        />
      )
    }
    let { input } = setup(t, <Controlled />)
    await settle()

    assert.equal(highlighted(input), 'Billing')
    await pressAndSettle(input, 'ArrowDown')
    assert.equal(highlighted(input), 'Settings')
    accept = false
    await pressAndSettle(input, 'ArrowUp')
    assert.deepEqual(changes, ['Settings', 'Billing'])
    assert.equal(highlighted(input), 'Settings', 'an owner that declines keeps its value')
  })

  it('keeps its own highlight when a listener cancels the change', async (t) => {
    let { input } = setup(
      t,
      <Palette defaultValue="Billing" onValueChange={(_value, event) => event.preventDefault()} />,
    )
    await settle()

    assert.equal(highlighted(input), 'Billing')
    assert.equal((await pressAndSettle(input, 'ArrowDown')).defaultPrevented, true)
    assert.equal(highlighted(input), 'Billing')
  })

  it('filters by a search you control', async (t) => {
    let search = 'set'
    let reported: string[] = []
    function Controlled(handle: Handle) {
      return () => (
        <command.Context>
          <input
            value={search}
            mix={[
              command.input(),
              on('input', (event) => {
                let next = (event.currentTarget as HTMLInputElement).value
                reported.push(next)
                search = next
                void handle.update()
              }),
            ]}
          />
          <div mix={command.list()}>
            <div mix={command.item()}>Calendar</div>
            <div mix={command.item()}>Settings</div>
          </div>
        </command.Context>
      )
    }
    let { input } = setup(t, <Controlled />)
    await settle()

    assert.equal(input.value, 'set')
    assert.deepEqual(shown(), ['Settings'])
    await type(input, 'cal')
    assert.deepEqual(reported, ['cal'])
    assert.deepEqual(shown(), ['Calendar'])
    assert.equal(highlighted(input), 'Calendar')
  })

  it('follows a form reset, and an owner of the search hears it and may keep its own', async (t) => {
    let reported: string[] = []
    let { input, $ } = setup(
      t,
      <form>
        <div data-testid="own">
          <Palette />
        </div>
        <command.Context>
          <input
            value="set"
            data-testid="controlled"
            mix={[
              command.input(),
              on('input', (event) => void reported.push((event.currentTarget as HTMLInputElement).value)),
            ]}
          />
          <div mix={command.list()}>
            <div mix={command.item()}>Settings</div>
          </div>
        </command.Context>
      </form>,
    )
    await settle()
    let controlled = $('[data-testid=controlled]') as HTMLInputElement
    let own = $('[data-testid=own]') as HTMLElement

    await type(input, 'bil')
    assert.deepEqual(shown(own), ['Billing'])
    ;($('form') as HTMLFormElement).reset()
    await settle()
    await settle()
    assert.equal(input.value, '')
    assert.equal(shown(own).length, 6, 'the reset search shows every item again')
    assert.equal(highlighted(input), 'Calendar')
    assert.deepEqual(reported, [''], 'the owner hears the reset as an input event')
    assert.equal(controlled.value, 'set', 'an owner that keeps its search keeps it in the input')
  })

  it('keeps the highlight on a live item while items come, go and change during a search', async (t) => {
    let labels = ['Invoice 1001', 'Invoice 1002', 'Invoice 1003']
    let disabled = new Set<string>()
    let rerender = () => {}
    function Live(handle: Handle) {
      rerender = () => void handle.update()
      return () => (
        <command.Context>
          <input mix={command.input()} />
          <div mix={command.list()}>
            <p mix={command.empty()}>No invoices.</p>
            {labels.map((label) => (
              <div key={label} mix={command.item({ disabled: disabled.has(label) })}>
                {label}
              </div>
            ))}
          </div>
        </command.Context>
      )
    }
    let { input } = setup(t, <Live />)
    await settle()

    await type(input, 'invoice')
    await pressAndSettle(input, 'ArrowDown')
    assert.equal(highlighted(input), 'Invoice 1002')

    labels = ['Invoice 1000', ...labels, 'Receipt 7']
    rerender()
    await settle()
    assert.deepEqual(shown(), ['Invoice 1000', 'Invoice 1001', 'Invoice 1002', 'Invoice 1003'])
    assert.equal(highlighted(input), 'Invoice 1002', 'new items leave the highlight where it is')

    labels = labels.filter((label) => label !== 'Invoice 1002')
    rerender()
    await settle()
    assert.equal(highlighted(input), 'Invoice 1000', 'a removed item hands the highlight to the first')

    disabled.add('Invoice 1000')
    rerender()
    await settle()
    assert.equal(highlighted(input), 'Invoice 1001', 'a disabled item hands it on too')

    labels = []
    rerender()
    await settle()
    assert.equal(highlighted(input), null)
    assert.equal(input.hasAttribute('aria-activedescendant'), false)
  })

  it('never highlights or runs an item your styles or a hidden ancestor hide', async (t) => {
    let selected: string[] = []
    let { input, $$ } = setup(
      t,
      <command.Context>
        <input mix={command.input()} />
        <div mix={[command.list(), onCommandSelect((event) => void selected.push(event.value))]}>
          <div style={{ display: 'none' }} mix={command.item()}>
            Alpha
          </div>
          <div hidden>
            <div mix={command.item()}>Inside a hidden box</div>
          </div>
          <div mix={command.item()}>Beta</div>
          <div mix={command.item()}>Gamma</div>
          <div mix={command.item()}>Delta</div>
        </div>
      </command.Context>,
    )
    await settle()
    let option = (label: string) =>
      [...$$('[role=option]')].find((element) => element.textContent === label) as HTMLElement

    assert.equal(highlighted(input), 'Beta')
    await pressAndSettle(input, 'Home')
    assert.equal(highlighted(input), 'Beta', 'Home skips what the page hides')
    await pressAndSettle(input, 'End')
    assert.equal(highlighted(input), 'Delta')

    option('Delta').style.display = 'none'
    await settle()
    await nextFrame()
    assert.equal(highlighted(input), 'Beta', 'the highlight leaves an item that stops showing')

    option('Beta').style.visibility = 'hidden'
    await settle()
    await nextFrame()
    assert.equal(highlighted(input), 'Gamma', 'the highlight leaves an item that turns invisible')
    await pressAndSettle(input, 'Enter')
    assert.deepEqual(selected, ['Gamma'])
  })

  it('moves the highlight off items that turn inert or invisible, inside or around the command, without a key', async (t) => {
    let style = document.createElement('style')
    style.textContent = '.gone { visibility: hidden }'
    document.head.append(style)
    t.after(() => style.remove())
    let { input, $, $$ } = setup(
      t,
      <div data-testid="around">
        <command.Context>
          <input mix={command.input()} />
          <div mix={command.list()}>
            <div mix={command.group({ heading: 'Suggestions' })}>
              <div mix={command.item()}>Calendar</div>
              <div mix={command.item()}>Calculator</div>
            </div>
            <div mix={command.group({ heading: 'Settings' })}>
              <div mix={command.item()}>Profile</div>
              <div mix={command.item()}>Billing</div>
            </div>
          </div>
        </command.Context>
      </div>,
    )
    await settle()
    let [suggestions] = [...$$('[data-slot=command-group]')] as HTMLElement[]
    let around = $('[data-testid=around]') as HTMLElement
    let settled = async () => {
      await settle()
      await nextFrame()
      await settle()
    }

    assert.equal(highlighted(input), 'Calendar')
    suggestions!.inert = true
    await settled()
    assert.equal(highlighted(input), 'Profile', 'an inert group gives up the highlight')

    ;[...$$('[role=option]')].find((option) => option.textContent === 'Profile')!.classList.add('gone')
    await settled()
    assert.equal(highlighted(input), 'Billing', 'a class that hides the item moves it on')

    around.inert = true
    await settled()
    assert.equal(highlighted(input), null, 'nothing is highlighted while the whole command is inert')
    around.inert = false
    await settled()
    assert.equal(highlighted(input), 'Billing', 'the same item lights up again')
  })

  it('lights up a result again when you replace the filter during a search', async (t) => {
    let selected: string[] = []
    let filter = (value: string) => (value === 'Alpha' ? 1 : 0)
    let rerender = () => {}
    function Swapping(handle: Handle) {
      rerender = () => void handle.update()
      return () => (
        <command.Context filter={filter}>
          <input mix={command.input()} />
          <div mix={[command.list(), onCommandSelect((event) => void selected.push(event.value))]}>
            <div mix={command.item()}>Alpha</div>
            <div mix={command.item()}>Beta</div>
          </div>
        </command.Context>
      )
    }
    let { input } = setup(t, <Swapping />)
    await settle()

    await type(input, 'a')
    assert.deepEqual(shown(), ['Alpha'])
    assert.equal(highlighted(input), 'Alpha')

    filter = (value: string) => (value === 'Beta' ? 1 : 0)
    rerender()
    await settle()
    assert.deepEqual(shown(), ['Beta'])
    assert.equal(highlighted(input), 'Beta')
    await pressAndSettle(input, 'Enter')
    assert.deepEqual(selected, ['Beta'])
  })

  it('scrolls only its own list, never the page, also when it mounts below the fold', async (t) => {
    let pages = () => {
      let tops: number[] = []
      for (let view: Window = window; ; view = view.parent) {
        tops.push(view.document.scrollingElement!.scrollTop)
        if (view === view.parent) return tops
      }
    }
    let before = pages()
    let { input, $ } = setup(
      t,
      <div>
        <div style={{ height: '4000px' }}>Above the command</div>
        <command.Context>
          <input mix={command.input()} />
          <div mix={command.list()}>
            {Array.from({ length: 40 }, (_, index) => (
              <div key={index} mix={command.item()}>{`Invoice ${1000 + index}`}</div>
            ))}
          </div>
        </command.Context>
      </div>,
    )
    await settle()
    await nextFrame()
    assert.deepEqual(pages(), before, 'mounting moves nothing on the page')

    let list = $('[role=listbox]') as HTMLElement
    await type(input, 'invoice 10')
    await pressAndSettle(input, 'End')
    assert.ok(list.scrollTop > 0, 'the list scrolls to the last item')
    assert.deepEqual(pages(), before, 'the keys scroll the list, not the page')
  })

  it('moves the highlight off an item the search hides', async (t) => {
    let { input } = setup(t)
    await settle()
    await pressAndSettle(input, 'End')
    assert.equal(highlighted(input), 'Settings')

    await type(input, 'bil')
    assert.equal(highlighted(input), 'Billing')
  })

  it('keeps several commands apart', async (t) => {
    let { $$ } = setup(
      t,
      <div>
        <Palette />
        <Palette />
      </div>,
    )
    await settle()
    let [first, second] = [...$$('input')] as HTMLInputElement[]
    let [firstRoot, secondRoot] = [...$$('[data-slot=command]')]

    await type(first!, 'bill')
    await pressAndSettle(second!, 'End')
    assert.deepEqual(shown(firstRoot), ['Billing'])
    assert.equal(shown(secondRoot).length, 6)
    assert.equal(highlighted(first!), 'Billing')
    assert.equal(highlighted(second!), 'Settings')
    assert.notEqual(first!.getAttribute('aria-controls'), second!.getAttribute('aria-controls'))
    let ids = [...$$('[role=option]')].map((option) => option.id)
    assert.equal(new Set(ids).size, 12, 'every option has an id of its own')
  })

  it('stops reporting once it leaves, and takes its status along', async (t) => {
    let changes: string[] = []
    let { input, root, act } = setup(t, <Palette onValueChange={(value) => changes.push(value)} />)
    await settle()
    let count = changes.length

    await act(() => root.render(<div />))
    input.dispatchEvent(new InputEvent('input', { bubbles: true }))
    press(input, 'ArrowDown')
    await settle()
    assert.equal(changes.length, count)
    assert.equal(document.querySelector('[data-slot=command-status]'), null)
  })

  it('reads the value from the text without the shortcut, and from text your own component renders', async (t) => {
    let selected: string[] = []
    function Label() {
      return () => <span>Reports</span>
    }
    let { input, $$ } = setup(
      t,
      <command.Context>
        <input mix={command.input()} />
        <div mix={[command.list(), onCommandSelect((event) => void selected.push(event.value))]}>
          <div mix={command.item()}>
            <span>Profile</span>
            <span mix={command.shortcut()}>⌘P</span>
          </div>
          <div mix={command.item()}>
            <Label />
          </div>
        </div>
      </command.Context>,
    )
    await settle()

    let [profile, reports] = [...$$('[role=option]')]
    assert.equal(profile!.getAttribute('data-value'), 'Profile')
    assert.equal(reports!.getAttribute('data-value'), 'Reports')
    await type(input, 'rep')
    assert.deepEqual(shown(), ['Reports'])
    await pressAndSettle(input, 'Enter')
    assert.deepEqual(selected, ['Reports'])
  })

  it('keeps forced items and separators that always render', async (t) => {
    let { input, $, $$ } = setup(
      t,
      <command.Context>
        <input mix={command.input()} />
        <div mix={command.list()}>
          <p mix={command.empty()}>No results found.</p>
          <div mix={command.item()}>Calendar</div>
          <div mix={command.separator({ alwaysRender: true })} />
          <div mix={command.item({ forceMount: true })}>Create a new command</div>
          <div mix={command.group({ heading: 'Help', forceMount: true })}>
            <div mix={command.item()}>Shortcuts</div>
          </div>
        </div>
      </command.Context>,
    )
    await settle()

    await type(input, 'zzz')
    assert.deepEqual(shown(), ['Create a new command', 'Shortcuts'])
    assert.equal(($('[data-slot=command-separator]') as HTMLElement).hidden, false)
    assert.equal(($$('[data-slot=command-group]')[0] as HTMLElement).hidden, false)
    assert.equal(highlighted(input), 'Create a new command')
  })

  it('shows the check of a checked item and tells assistive technology', async (t) => {
    let { $$ } = setup(
      t,
      <command.Context>
        <input mix={command.input()} />
        <div mix={command.list()}>
          <div mix={command.item({ checked: true })}>Remix</div>
          <div mix={command.item({ checked: false })}>Astro</div>
          <div mix={command.item()}>Hono</div>
        </div>
      </command.Context>,
    )
    await settle()
    let [remix, astro, hono] = [...$$('[role=option]')] as HTMLElement[]
    let check = (option: Element) => getComputedStyle(option, '::after')

    assert.equal(remix!.getAttribute('aria-checked'), 'true')
    assert.equal(astro!.getAttribute('aria-checked'), 'false')
    assert.equal(hono!.hasAttribute('aria-checked'), false)
    assert.notEqual(check(remix!).opacity, '0', 'the checked item draws its check')
    assert.ok(check(astro!).content === 'none' || check(astro!).opacity === '0', 'an unchecked item draws none')
  })

  it('scrolls the highlighted item into view', async (t) => {
    let { input, $, $$ } = setup(
      t,
      <command.Context>
        <input mix={command.input()} />
        <div mix={command.list()}>
          {Array.from({ length: 40 }, (_, index) => (
            <div key={index} mix={command.item()}>{`Invoice ${1000 + index}`}</div>
          ))}
        </div>
      </command.Context>,
    )
    await settle()
    let list = $('[role=listbox]') as HTMLElement
    let last = $$('[role=option]')[39] as HTMLElement

    await pressAndSettle(input, 'End')
    let box = list.getBoundingClientRect()
    let item = last.getBoundingClientRect()
    assert.ok(list.scrollTop > 0)
    assert.ok(
      item.bottom <= box.bottom + 1 && item.top >= box.top - 1,
      `${item.top}–${item.bottom} in ${box.top}–${box.bottom}`,
    )
  })

  it('names each group by its heading, which it draws for the eye', async (t) => {
    let { $$ } = setup(t)
    await settle()
    let [suggestions] = [...$$('[data-slot=command-group]')] as HTMLElement[]

    assert.equal(suggestions!.getAttribute('role'), 'group')
    assert.equal(suggestions!.getAttribute('aria-label'), 'Suggestions')
    let heading = getComputedStyle(suggestions!, '::before')
    assert.notEqual(heading.content, 'none')
    assert.ok(parseFloat(heading.height) > 0, 'the heading takes its room above the items')
  })

  it('shares its state with parts you build on it', async (t) => {
    function Count(handle: Handle) {
      return () => {
        let state = getCommandState(handle, 'Count')
        return <p data-testid="count">{state.ready ? `${state.count} for “${state.search}”, ${state.value}` : ''}</p>
      }
    }
    let { input, $ } = setup(t, <Palette extra={<Count />} />)
    await settle()

    await type(input, 'bil')
    assert.equal($('[data-testid=count]')?.textContent, '1 for “bil”, Billing')
  })

  it('names the input and the list as you ask', async (t) => {
    let { input, $ } = setup(t, <Palette label="Search invoices" />)
    assert.equal(input.getAttribute('aria-label'), 'Search invoices')
    assert.equal($('[role=listbox]')?.getAttribute('aria-label'), 'Suggestions')
  })

  it('takes the names you write on the input and the list', async (t) => {
    let { input, $ } = setup(
      t,
      <command.Context>
        <input aria-label="Find a customer" mix={command.input()} />
        <div aria-label="Customers" mix={command.list()} />
      </command.Context>,
    )
    assert.equal(input.getAttribute('aria-label'), 'Find a customer')
    assert.equal($('[role=listbox]')?.getAttribute('aria-label'), 'Customers')
  })
})

describe('command mixins on plain elements', () => {
  let within = (element: RemixNode) => (
    <command.Context>
      <input mix={command.input()} />
      <ul mix={command.list()}>{element}</ul>
    </command.Context>
  )

  it('renders an item on the server as an option with its value, and hydrates it in place', async (t) => {
    let html = await serverHtml(<li mix={command.item({ value: 'invoice' })}>Open invoice</li>, within)
    assert.match(html, /<li[^>]*role="option"/)
    assert.match(html, /data-value="invoice"/)
    assert.match(html, /aria-selected="false"/)

    let mounted = await mountMixins<HTMLLIElement>(t, <li mix={command.item({ value: 'invoice' })}>Open invoice</li>, {
      within,
      server: true,
    })
    await settle()
    assert.equal(mounted.element.tagName, 'LI')
    assert.equal(mounted.element.getAttribute('aria-selected'), 'true', 'the first item lights up once it runs')
  })

  it('dispatches CommandSelectEvent from the host and follows new options', async (t) => {
    let seen: string[] = []
    let mounted = await mountMixins(
      t,
      <li mix={[command.item({ value: 'draft' }), onCommandSelect((event) => void seen.push(event.value))]}>Draft</li>,
      { within },
    )
    await settle()

    mounted.element.click()
    await mounted.update({
      element: (
        <li mix={[command.item({ value: 'sent' }), onCommandSelect((event) => void seen.push(event.value))]}>Draft</li>
      ),
    })
    await settle()
    mounted.element.click()
    assert.deepEqual(seen, ['draft', 'sent'])
    assert.equal(mounted.element.getAttribute('data-value'), 'sent')
  })

  it('takes a removed item out of the list and the highlight', async (t) => {
    let mounted = await mountMixins(t, <li mix={command.item()}>Calendar</li>, { within })
    await settle()
    let input = document.querySelector('input[role=combobox]') as HTMLInputElement
    assert.equal(highlighted(input), 'Calendar')

    await mounted.unmount()
    await settle()
    assert.equal(highlighted(input), null)
  })

  it('makes a group and a separator of the elements you choose', async (t) => {
    let group = await mountMixins(t, <li mix={command.group({ heading: 'Recent', value: 'recent' })} />, { within })
    assert.equal(group.element.getAttribute('role'), 'group')
    assert.equal(group.element.getAttribute('aria-label'), 'Recent')
    assert.equal(group.element.dataset.heading, 'Recent')
    assert.equal(group.element.dataset.value, 'recent')

    let line = await mountMixins(t, <hr mix={command.separator()} />, {
      within: (element) => <command.Context>{element}</command.Context>,
    })
    assert.equal(line.element.getAttribute('aria-hidden'), 'true')
    assert.equal(line.element.dataset.slot, 'command-separator')
  })

  it('takes a group name of your own over the heading', async (t) => {
    let group = await mountMixins(t, <li aria-label="Recently opened" mix={command.group({ heading: 'Recent' })} />, {
      within,
    })
    assert.equal(group.element.getAttribute('aria-label'), 'Recently opened')
  })

  it('lets your css() follow the root, and an input alone draws its own box', async (t) => {
    let narrow = css({ maxWidth: '30rem' })
    let rooted = await mountMixins(
      t,
      <div style={{ '--spacing': '0.25rem' }} mix={[command.root(), narrow]}>
        <input mix={command.input()} />
      </div>,
      { within: (element) => <command.Context>{element}</command.Context> },
    )
    assert.equal(getComputedStyle(rooted.element).maxWidth, '480px')
    assert.equal(rooted.element.dataset.slot, 'command')
    let field = rooted.element.querySelector('input')!
    assert.equal(getComputedStyle(field).minHeight, '32px')
  })
})

type DialogPaletteProps = Omit<DialogContextProps, 'children'> & {
  onSelect?: (value: string) => void
  onChange?: (event: DialogChangeEvent) => void
}

const hidden = css(visuallyHidden)

function DialogPalette(handle: Handle<DialogPaletteProps>) {
  return () => {
    let { onSelect, onChange, ...props } = handle.props
    return (
      <dialog.Context {...props}>
        {props.open === undefined ? (
          <button type="button" mix={dialog.trigger()}>
            Open the palette
          </button>
        ) : null}
        <dialog mix={[command.dialog(), onDialogChange((event) => onChange?.(event))]}>
          <div mix={[dialog.header(), hidden]}>
            <h2 mix={dialog.title()}>Command Palette</h2>
            <p mix={dialog.description()}>Search for a command to run...</p>
          </div>
          <command.Context>
            <div mix={[command.root(), onCommandSelect((event) => onSelect?.(event.value))]}>
              <div mix={command.inputGroup()}>
                <input placeholder="Type a command or search…" mix={command.input()} />
              </div>
              <div mix={command.list()}>
                <p mix={command.empty()}>No results found.</p>
                <div mix={command.group({ heading: 'Suggestions' })}>
                  <div mix={command.item()}>Calendar</div>
                  <div mix={command.item()}>Billing</div>
                </div>
              </div>
            </div>
          </command.Context>
        </dialog>
      </dialog.Context>
    )
  }
}

function Opener(handle: Handle<{ cancelClose?: boolean; closeOnSelect?: boolean }>) {
  let open = false
  return () => (
    <div>
      <button
        type="button"
        mix={on('click', () => {
          open = true
          void handle.update()
        })}
      >
        Open the palette
      </button>
      <DialogPalette
        open={open}
        onChange={(event) => {
          if (!event.open && handle.props.cancelClose) return event.preventDefault()
          open = event.open
          void handle.update()
        }}
        onSelect={() => {
          if (!handle.props.closeOnSelect) return
          open = false
          void handle.update()
        }}
      />
    </div>
  )
}

async function opened() {
  await settle()
  await nextFrame()
  await settle()
}

async function open(t: TestContext, node: RemixNode = <Opener />) {
  let result = mount(t, node)
  await settle()
  let trigger = result.$('button') as HTMLButtonElement
  trigger.focus()
  trigger.click()
  await opened()
  let surface = document.querySelector('dialog') as HTMLDialogElement
  let input = surface.querySelector('input') as HTMLInputElement
  return { ...result, trigger, surface, input }
}

describe('command.dialog()', () => {
  it('opens modally with the input focused and named by the title', async (t) => {
    let { surface, input } = await open(t)

    assert.equal(surface.open, true)
    assert.ok(surface.matches(':modal'))
    assert.equal(surface.hasAttribute('data-command-dialog'), true)
    assert.equal(document.activeElement, input)
    assert.equal(input.disabled, false)
    assert.equal(highlighted(input), 'Calendar')
    let title = surface.querySelector('h2') as HTMLElement
    assert.equal(surface.getAttribute('aria-labelledby'), title.id)
    assert.equal(input.getAttribute('aria-labelledby'), title.id)
  })

  it('opens from dialog.trigger() and returns focus to it on Escape', async (t) => {
    let { surface, input, trigger } = await open(t, <DialogPalette />)

    assert.equal(document.activeElement, input)
    await type(input, 'bil')
    press(input, 'Escape')
    await opened()
    assert.equal(surface.open, false)
    assert.equal(document.activeElement, trigger)
  })

  it('focuses the input after a touch too, each time it opens', async (t) => {
    let { $ } = mount(t, <DialogPalette />)
    await settle()
    let trigger = $('button') as HTMLButtonElement
    let surface = document.querySelector('dialog') as HTMLDialogElement

    for (let round = 0; round < 2; round++) {
      trigger.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch' }))
      trigger.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }))
      await opened()
      assert.equal(surface.open, true)
      assert.equal(document.activeElement, surface.querySelector('input'))
      press(document.activeElement!, 'Escape')
      await opened()
    }
  })

  it('stays open when the owner cancels the close', async (t) => {
    let { surface, input } = await open(t, <Opener cancelClose />)

    press(input, 'Escape')
    await opened()
    assert.equal(surface.open, true)
  })

  it('closes from an item the owner wires to close it, and returns focus', async (t) => {
    let { surface, input, trigger } = await open(t, <Opener closeOnSelect />)

    await pressAndSettle(input, 'ArrowDown')
    await pressAndSettle(input, 'Enter')
    await opened()
    assert.equal(surface.open, false)
    assert.equal(document.activeElement, trigger)
  })

  it('starts afresh each time it opens', async (t) => {
    let { surface, input, trigger } = await open(t, <DialogPalette />)
    await type(input, 'bil')
    press(input, 'Escape')
    await opened()

    trigger.click()
    await opened()
    let fresh = surface.querySelector('input') as HTMLInputElement
    assert.equal(surface.open, true)
    assert.equal(fresh.value, '')
    assert.deepEqual(shown(surface), ['Calendar', 'Billing'])
    assert.equal(highlighted(fresh), 'Calendar')
    assert.equal(document.activeElement, fresh)
  })

  it('focuses the input of a dialog that starts open', async (t) => {
    mount(t, <DialogPalette defaultOpen />)
    await opened()

    assert.equal(document.activeElement?.getAttribute('role'), 'combobox')
  })
})
