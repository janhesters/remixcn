import { renderToString } from 'remix/component/server'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { getOpenLayers } from '#remixcn/lib/layer.ts'
import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'
import type { Within } from '../../test/mixin-mount.tsx'
import { onSelectChange, onSelectOpenChange, select } from './select.tsx'
import type { SelectChangeEvent, SelectContentOptions, SelectContextProps, SelectOpenChangeEvent } from './select.tsx'

// Browser tests run without theme.css, so the tokens the layout reads are set here.
const tokens = '--spacing: 0.25rem; --text-sm: 0.875rem; --text-sm--line-height: 1.25rem; --radius-md: 6px;'

// The list renders through a portal once it runs (#827). The wrapper is its destination, so it reads the tokens and a
// query of the container finds it; the tests of where it goes mount without one.
function mount(t: TestContext, node: RemixNode, container?: HTMLElement) {
  let result = render(
    <div style={tokens} data-portal-container>
      {node}
    </div>,
    container ? { container } : undefined,
  )
  t.after(() => {
    result.cleanup()
    for (let layer of getOpenLayers(document)) layer.release()
  })
  return result
}

function wait(ms = 0) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/** Lets the renders, tasks and the positioning frame run. */
async function settle() {
  for (let round = 0; round < 4; round++) await wait()
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  await wait()
}

function center(element: Element) {
  let rect = element.getBoundingClientRect()
  return { clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2 }
}

/** A mouse press on `element`, as the browser sends it. */
async function press(element: Element, pointerType = 'mouse') {
  let at = center(element)
  let init = {
    bubbles: true,
    cancelable: true,
    composed: true,
    pointerId: 1,
    isPrimary: true,
    pointerType,
    button: 0,
    ...at,
  }
  element.dispatchEvent(new PointerEvent('pointerdown', init))
  element.dispatchEvent(new PointerEvent('pointerup', init))
  element.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1, ...at }))
  await settle()
}

async function key(target: Element, name: string, init: KeyboardEventInit = {}) {
  let event = new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true, ...init })
  target.dispatchEvent(event)
  await settle()
  return event
}

async function type(target: Element, text: string) {
  for (let character of text) await key(target, character)
}

function parts(root: ParentNode = document) {
  let trigger = root.querySelector<HTMLButtonElement>('[data-slot="select-trigger"]')!
  let native = root.querySelector<HTMLSelectElement>('select')!
  let content = root.querySelector<HTMLElement>('[data-slot="select-content"]')!
  // The content is the listbox.
  return { trigger, native, content, list: content }
}

function isOpen(content: HTMLElement) {
  return content.matches(':popover-open')
}

/** Makes the popups' fades last seconds, so a test sees a closing popup still on the page. */
function slowExit(t: TestContext) {
  let root = document.documentElement
  root.style.setProperty('--duration-fast', '3s')
  t.after(() => root.style.removeProperty('--duration-fast'))
}

/** Whether the popup closed but still shows, fading out. */
function isClosing(content: HTMLElement) {
  return content.matches(':popover-open') && content.hasAttribute('data-closed')
}

/** Ends a popup's fade, in or out, at once. A close during the fade in would only reverse it. */
async function finishFade(content: HTMLElement) {
  for (let animation of content.getAnimations()) animation.finish()
  await settle()
}

/** The highlighted item's text, after checking the trigger points at it and it shows. */
function highlighted(trigger: HTMLElement) {
  let id = trigger.getAttribute('aria-activedescendant')
  if (!id) return null
  let option = document.getElementById(id)
  assert.ok(option, `aria-activedescendant points at ${id}, which isn't in the document`)
  assert.ok(option.hasAttribute('data-highlighted'))
  assert.ok(option.getClientRects().length > 0, `${option.textContent} shows`)
  return option.textContent?.trim() ?? ''
}

function item(root: ParentNode, text: string) {
  let found = [...root.querySelectorAll<HTMLElement>('[role="option"]')].find(
    (option) => option.textContent?.trim() === text,
  )
  assert.ok(found, `no item ${text}`)
  return found
}

function valueText(trigger: HTMLElement) {
  return trigger.querySelector('[data-slot="select-value"]')?.textContent?.trim()
}

const fruits = ['Apple', 'Banana', 'Blueberry', 'Grapes', 'Pineapple']

interface Listeners {
  onChange?: (event: SelectChangeEvent) => void
  onOpen?: (event: SelectOpenChangeEvent) => void
}

type PlainProps = Omit<SelectContextProps, 'children'> &
  Listeners & {
    label?: string
    triggerId?: string
    placeholder?: string
    content?: SelectContentOptions
    children?: RemixNode
  }

/** A select as the docs show it, with the caller's items in its list. */
function Plain(handle: Handle<PlainProps>) {
  return () => {
    let {
      label,
      triggerId,
      placeholder,
      content = { alignItemWithTrigger: false },
      onChange,
      onOpen,
      children,
      ...props
    } = handle.props
    return (
      <select.Context {...props}>
        <button
          id={triggerId}
          aria-label={triggerId ? undefined : label}
          mix={[select.trigger(), ...(onChange ? [onSelectChange(onChange)] : [])]}
        >
          <span mix={select.value({ placeholder })} />
        </button>
        <select.Portal>
          <div mix={[select.content(content), ...(onOpen ? [onSelectOpenChange(onOpen)] : [])]}>
            <div mix={select.scrollButton({ direction: 'up' })} />
            {children}
            <div mix={select.scrollButton({ direction: 'down' })} />
          </div>
        </select.Portal>
        <select mix={select.hiddenInput()}>
          <select.Options />
        </select>
      </select.Context>
    )
  }
}

type FruitProps = Omit<PlainProps, 'children' | 'label' | 'placeholder'> & { extra?: RemixNode }

function Fruit(handle: Handle<FruitProps>) {
  return () => {
    let { extra, ...props } = handle.props
    return (
      <Plain name="fruit" label="Fruit" placeholder="Select a fruit" {...props}>
        <div mix={select.group()}>
          <div mix={select.label()}>Fruits</div>
          {fruits.map((fruit) => (
            <div key={fruit} mix={select.item({ value: fruit.toLowerCase(), disabled: fruit === 'Grapes' })}>
              {fruit}
            </div>
          ))}
        </div>
        {extra}
      </Plain>
    )
  }
}

function formValues(form: HTMLFormElement, name = 'fruit') {
  return new FormData(form).getAll(name)
}

/** Mounts without a marked wrapper, so the list goes where an app's would. */
function mountInPage(t: TestContext, node: RemixNode) {
  let result = render(<div style={tokens}>{node}</div>)
  t.after(() => {
    result.cleanup()
    for (let layer of getOpenLayers(document)) layer.release()
  })
  return result
}

/** Whether a press at the element's center reaches it, as it doesn't under an inert page. */
function pressable(element: HTMLElement) {
  let { clientX, clientY } = center(element)
  let hit = document.elementFromPoint(clientX, clientY)
  return Boolean(hit && element.contains(hit) && !hit.closest('[inert]'))
}

function Season(handle: Handle<{ children?: RemixNode }, { name: string }>) {
  handle.context.set({ name: 'Kiwi' })
  return () => handle.props.children
}

/** An item's text from a provider around the select, which the list keeps through the portal. */
function SeasonName(handle: Handle) {
  return () => <span data-slot="season">{(handle.context.get(Season) as { name: string }).name}</span>
}

describe('Select', () => {
  it('turns the native select into a hidden value holder and shows the trigger once it runs', async (t) => {
    let { container } = mount(
      t,
      <form>
        <label for="fruit">Fruit</label>
        <Fruit triggerId="fruit" defaultValue="banana" />
        <p id="fruit-help">Pick one.</p>
      </form>,
    )
    await settle()
    let { trigger, native } = parts(container)

    assert.equal(trigger.hasAttribute('data-pending'), false)
    assert.ok(trigger.getClientRects().length > 0)
    assert.equal(trigger.id, 'fruit')
    assert.notEqual(native.id, 'fruit')
    assert.equal(native.getAttribute('aria-hidden'), 'true')
    assert.equal(native.tabIndex, -1)
    assert.equal(container.querySelector('label')?.control, trigger, 'the label names the trigger')
    assert.equal(valueText(trigger), 'Banana')
    assert.deepEqual(formValues(container.querySelector('form')!), ['banana'])
  })

  it('opens on a press, highlights the chosen item, and chooses another with a click', async (t) => {
    let changes: Array<[unknown, string]> = []
    let { container } = mount(
      t,
      <form>
        <Fruit defaultValue="banana" onChange={(event) => void changes.push([event.value, event.reason])} />
      </form>,
    )
    await settle()
    let { trigger, content, native } = parts(container)
    let form = container.querySelector('form')!
    let events: string[] = []
    form.addEventListener('input', () => events.push(`input ${formValues(form)}`))
    form.addEventListener('change', () => events.push(`change ${formValues(form)}`))

    await press(trigger)
    assert.ok(isOpen(content))
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
    assert.equal(document.activeElement, trigger)
    assert.equal(highlighted(trigger), 'Banana')
    assert.equal(item(container, 'Banana').getAttribute('aria-selected'), 'true')

    item(container, 'Pineapple').click()
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(valueText(trigger), 'Pineapple')
    assert.equal(native.value, 'pineapple')
    assert.deepEqual(changes, [['pineapple', 'item-press']])
    assert.deepEqual(events, ['input pineapple', 'change pineapple'])
    assert.equal(document.activeElement, trigger)
  })

  it('commits a choice by pointer and by keyboard at once, while the list still fades out', async (t) => {
    slowExit(t)
    let changes: unknown[] = []
    let { container } = mount(
      t,
      <form>
        <Fruit defaultValue="banana" onChange={(event) => void changes.push(event.value)} />
      </form>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let form = container.querySelector('form')!
    let seen: Array<[FormDataEntryValue[], boolean]> = []
    form.addEventListener('change', () => seen.push([formValues(form), isOpen(content)]))

    await press(trigger)
    await finishFade(content)
    item(container, 'Pineapple').click()
    await settle()
    assert.deepEqual(seen, [[['pineapple'], true]], 'the change listener reads the new value while the list shows')
    assert.ok(isClosing(content), 'the list is still fading out')
    assert.equal(valueText(trigger), 'Pineapple')
    assert.deepEqual(formValues(form), ['pineapple'])

    // Opening again during the fade keeps the list, and choosing the chosen item again changes nothing.
    await press(trigger)
    assert.ok(isOpen(content) && !isClosing(content))
    item(container, 'Pineapple').click()
    await settle()
    assert.equal(seen.length, 1)
    assert.deepEqual(changes, ['pineapple'])

    await press(trigger)
    await finishFade(content)
    await key(trigger, 'ArrowUp')
    assert.equal(highlighted(trigger), 'Blueberry')
    await key(trigger, 'Enter')
    assert.deepEqual(seen.at(-1), [['blueberry'], true])
    assert.ok(isClosing(content))
    assert.equal(valueText(trigger), 'Blueberry')
    assert.deepEqual(changes, ['pineapple', 'blueberry'])

    await finishFade(content)
    assert.equal(isOpen(content), false, 'the list hides once its fade ends')
    assert.equal(content.hasAttribute('inert'), false)
    assert.equal(document.activeElement, trigger)
  })

  it('moves the highlight with the keyboard and chooses with Enter', async (t) => {
    let { container } = mount(t, <Fruit />)
    await settle()
    let { trigger, content } = parts(container)
    trigger.focus()

    await key(trigger, 'ArrowDown')
    assert.ok(isOpen(content))
    assert.equal(highlighted(trigger), 'Apple')
    await key(trigger, 'ArrowDown')
    assert.equal(highlighted(trigger), 'Banana')
    await key(trigger, 'End')
    assert.equal(highlighted(trigger), 'Pineapple')
    await key(trigger, 'ArrowUp')
    assert.equal(highlighted(trigger), 'Blueberry', 'the disabled Grapes is skipped')
    await key(trigger, 'Home')
    assert.equal(highlighted(trigger), 'Apple')
    await key(trigger, 'ArrowUp')
    assert.equal(highlighted(trigger), 'Apple', 'the list doesn’t wrap')

    await key(trigger, 'ArrowDown')
    await key(trigger, 'Enter')
    assert.equal(isOpen(content), false)
    assert.equal(valueText(trigger), 'Banana')
    assert.equal(trigger.hasAttribute('aria-activedescendant'), false)
  })

  it('opens with Space, Enter, Home and End, and chooses with Space', async (t) => {
    let { container } = mount(t, <Fruit defaultValue="blueberry" />)
    await settle()
    let { trigger, content } = parts(container)
    trigger.focus()

    await key(trigger, ' ')
    assert.equal(highlighted(trigger), 'Blueberry')
    await key(trigger, 'ArrowDown')
    await key(trigger, ' ')
    assert.equal(isOpen(content), false)
    assert.equal(valueText(trigger), 'Pineapple')

    await key(trigger, 'Home')
    assert.equal(highlighted(trigger), 'Apple')
    await key(trigger, 'Escape')
    await key(trigger, 'End')
    assert.equal(highlighted(trigger), 'Pineapple')
    await key(trigger, 'Escape')
    await key(trigger, 'Enter')
    assert.equal(highlighted(trigger), 'Pineapple')
  })

  it('closes on Escape, and on Tab with focus moving on, without changing the value', async (t) => {
    let changes: unknown[] = []
    let { container } = mount(
      t,
      <div>
        <button type="button">Before</button>
        <Fruit defaultValue="apple" onChange={(event) => void changes.push(event.value)} />
        <button type="button">After</button>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let [before, after] = container.querySelectorAll<HTMLButtonElement>('button[type="button"]:not([role])')
    trigger.focus()

    await key(trigger, 'ArrowDown')
    await key(trigger, 'ArrowDown')
    assert.equal(highlighted(trigger), 'Banana')
    let escape = await key(trigger, 'Escape')
    assert.ok(escape.defaultPrevented)
    assert.equal(isOpen(content), false)
    assert.equal(valueText(trigger), 'Apple')

    // The open list keeps the page inert, so the select moves focus on itself once the page is back.
    await key(trigger, 'ArrowDown')
    assert.ok(after.closest('[inert]'))
    await key(trigger, 'Tab')
    await wait(10)
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, after)
    assert.equal(after.closest('[inert]'), null)

    trigger.focus()
    await key(trigger, 'ArrowDown')
    await key(trigger, 'Tab', { shiftKey: true })
    await wait(10)
    assert.equal(document.activeElement, before)
    assert.equal(valueText(trigger), 'Apple')
    assert.deepEqual(changes, [])
  })

  it('leaves Tab to the browser when the select isn’t modal', async (t) => {
    let { container } = mount(t, <Fruit modal={false} />)
    await settle()
    let { trigger, content } = parts(container)
    trigger.focus()

    await key(trigger, 'ArrowDown')
    assert.equal(document.querySelector('[inert]'), null)
    let tab = await key(trigger, 'Tab')
    assert.equal(tab.defaultPrevented, false)
    assert.equal(isOpen(content), false)
  })

  it('finds items by typing, in the open list and on the closed trigger', async (t) => {
    let { container } = mount(t, <Fruit />)
    await settle()
    let { trigger, content } = parts(container)
    trigger.focus()

    // Closed, typing chooses, as a native select does.
    await type(trigger, 'b')
    assert.equal(isOpen(content), false)
    assert.equal(valueText(trigger), 'Banana')
    await type(trigger, 'b')
    assert.equal(valueText(trigger), 'Blueberry', 'the same letter again cycles')
    await wait(600)

    await key(trigger, 'ArrowDown')
    await type(trigger, 'pi')
    assert.equal(highlighted(trigger), 'Pineapple')
    await wait(600)
    await type(trigger, 'g')
    assert.equal(highlighted(trigger), 'Pineapple', 'the disabled Grapes never lights up')
  })

  it('keeps a typed word across the renders its letters cause on the closed trigger', async (t) => {
    let { container } = mount(t, <Fruit />)
    await settle()
    let { trigger } = parts(container)
    trigger.focus()

    await key(trigger, 'b')
    assert.equal(valueText(trigger), 'Banana')
    await wait(100)
    await key(trigger, 'l')
    assert.equal(valueText(trigger), 'Blueberry', 'b, then l, finds Blueberry')
  })

  it('keeps disabled items and the items of a disabled group from being chosen', async (t) => {
    let { container } = mount(
      t,
      <Fruit
        extra={
          <div mix={select.group({ disabled: true })}>
            <div mix={select.label()}>Sold out</div>
            <div mix={select.item({ value: 'mango' })}>Mango</div>
          </div>
        }
      />,
    )
    await settle()
    let { trigger } = parts(container)

    await press(trigger)
    item(container, 'Grapes').click()
    item(container, 'Mango').click()
    await settle()
    assert.equal(valueText(trigger), 'Select a fruit')
    assert.equal(item(container, 'Mango').getAttribute('aria-disabled'), 'true')
    await key(trigger, 'End')
    assert.equal(highlighted(trigger), 'Pineapple')
    let mango = [...parts(container).native.options].find((option) => option.value === 'mango')!
    assert.ok(mango.disabled)
  })

  it('shows the placeholder until a choice, and an item without a value clears it', async (t) => {
    let { container } = mount(
      t,
      <form>
        <Plain name="theme" label="Theme">
          <div mix={select.item({ value: null })}>Select a theme</div>
          <div mix={select.item({ value: 'light' })}>Light</div>
          <div mix={select.item({ value: 'dark' })}>Dark</div>
        </Plain>
      </form>,
    )
    await settle()
    let { trigger } = parts(container)
    let form = container.querySelector('form')!

    assert.ok(trigger.hasAttribute('data-placeholder'))
    assert.equal(valueText(trigger), 'Select a theme')
    assert.deepEqual(formValues(form, 'theme'), [''])

    await press(trigger)
    item(container, 'Dark').click()
    await settle()
    assert.equal(trigger.hasAttribute('data-placeholder'), false)
    assert.deepEqual(formValues(form, 'theme'), ['dark'])

    await press(trigger)
    item(container, 'Select a theme').click()
    await settle()
    assert.ok(trigger.hasAttribute('data-placeholder'))
    assert.deepEqual(formValues(form, 'theme'), [''])
  })

  it('asks a controlled owner, and shows only the value it renders, also to the form’s listeners', async (t) => {
    let calls: Array<[unknown, SelectChangeEvent['reason']]> = []
    let heard: string[] = []
    let accept = false
    function Controlled(handle: Handle) {
      let value = 'apple'
      return () => (
        <form>
          <Fruit
            value={value}
            onChange={(event) => {
              calls.push([event.value, event.reason])
              if (!accept) return
              value = event.value ?? ''
              void handle.update()
            }}
          />
        </form>
      )
    }
    let { container } = mount(t, <Controlled />)
    await settle()
    let { trigger, native } = parts(container)
    let form = container.querySelector('form')!
    for (let type of ['input', 'change']) {
      form.addEventListener(type, () => heard.push(`${type} ${formValues(form).join()} ${valueText(trigger)}`))
    }

    await press(trigger)
    item(container, 'Banana').click()
    await settle()
    assert.equal(valueText(trigger), 'Apple', 'the owner declined')
    assert.equal(native.value, 'apple')
    assert.deepEqual(heard, [], 'the form never heard of the declined choice')

    accept = true
    await press(trigger)
    item(container, 'Blueberry').click()
    await settle()
    assert.equal(valueText(trigger), 'Blueberry')
    assert.equal(native.value, 'blueberry')
    assert.deepEqual(heard, ['input blueberry Blueberry', 'change blueberry Blueberry'])
    assert.deepEqual(calls, [
      ['banana', 'item-press'],
      ['blueberry', 'item-press'],
    ])
  })

  it('cancels a change from its change event', async (t) => {
    let { container } = mount(t, <Fruit defaultValue="apple" onChange={(event) => event.preventDefault()} />)
    await settle()
    let { trigger, native } = parts(container)

    await press(trigger)
    item(container, 'Banana').click()
    await settle()
    assert.equal(valueText(trigger), 'Apple')
    assert.equal(native.value, 'apple')
  })

  it('returns to the default value on a form reset', async (t) => {
    let changes: unknown[] = []
    let { container } = mount(
      t,
      <form>
        <Fruit defaultValue="banana" onChange={(event) => void changes.push([event.value, event.reason])} />
        <button type="reset">Reset</button>
      </form>,
    )
    await settle()
    let { trigger } = parts(container)
    let form = container.querySelector('form')!

    await press(trigger)
    item(container, 'Apple').click()
    await settle()
    assert.deepEqual(formValues(form), ['apple'])

    container.querySelector<HTMLButtonElement>('button[type="reset"]')!.click()
    await wait(20)
    await settle()
    assert.equal(valueText(trigger), 'Banana')
    assert.deepEqual(formValues(form), ['banana'])
    assert.deepEqual(changes, [
      ['apple', 'item-press'],
      ['banana', 'reset'],
    ])
  })

  it('submits a chosen item of a disabled group, which the list never offers again', async (t) => {
    let { container } = mount(
      t,
      <form>
        <Fruit
          defaultValue="mango"
          extra={
            <div mix={select.group({ disabled: true })}>
              <div mix={select.label()}>Sold out</div>
              <div mix={select.item({ value: 'mango' })}>Mango</div>
              <div mix={select.item({ value: 'papaya' })}>Papaya</div>
            </div>
          }
        />
      </form>,
    )
    await settle()
    let { trigger, native } = parts(container)
    let form = container.querySelector('form')!

    assert.equal(valueText(trigger), 'Mango')
    assert.deepEqual(formValues(form), ['mango'])
    let papaya = [...native.options].find((option) => option.value === 'papaya')!
    assert.ok(papaya.disabled, 'the rest of the group stays off')
  })

  it('returns to a default value without an item on a form reset, also a changed one', async (t) => {
    let setDefault: (value: string) => void = () => {}
    function Host(handle: Handle) {
      let defaultValue = 'kiwi'
      setDefault = (value) => {
        defaultValue = value
        void handle.update()
      }
      return () => (
        <form>
          <Fruit defaultValue={defaultValue} />
          <button type="reset">Reset</button>
        </form>
      )
    }
    let { container } = mount(t, <Host />)
    await settle()
    let { trigger } = parts(container)
    let form = container.querySelector('form')!
    let reset = async () => {
      form.reset()
      await wait(20)
      await settle()
    }

    assert.deepEqual(formValues(form), ['kiwi'])
    await press(trigger)
    item(container, 'Apple').click()
    await settle()
    assert.deepEqual(formValues(form), ['apple'])
    await reset()
    assert.equal(valueText(trigger), 'kiwi')
    assert.deepEqual(formValues(form), ['kiwi'])

    setDefault('lime')
    await settle()
    assert.deepEqual(formValues(form), ['kiwi'], 'a new default doesn’t change the choice')
    await reset()
    assert.equal(valueText(trigger), 'lime')
    assert.deepEqual(formValues(form), ['lime'])
  })

  it('follows an item that a component of yours updates on its own', async (t) => {
    let rename: (label: string) => void = () => {}
    function Items(handle: Handle) {
      let label = 'Banana'
      rename = (next) => {
        label = next
        void handle.update()
      }
      return () => [
        <div key="apple" mix={select.item({ value: 'apple' })}>
          Apple
        </div>,
        <div key="banana" mix={select.item({ value: 'banana' })}>
          {label}
        </div>,
      ]
    }
    let { container } = mount(
      t,
      <Plain name="fruit" defaultValue="banana" label="Fruit">
        <Items />
      </Plain>,
    )
    await settle()
    let { trigger, native } = parts(container)
    assert.equal(valueText(trigger), 'Banana')

    rename('Ripe banana')
    await settle()
    assert.equal(valueText(trigger), 'Ripe banana')
    assert.equal(native.selectedOptions[0]?.textContent, 'Ripe banana')
  })

  it('follows items that a component of yours mounts later, on its own', async (t) => {
    let load: () => void = () => {}
    function LoadedItems(handle: Handle) {
      let loaded = false
      load = () => {
        loaded = true
        void handle.update()
      }
      return () =>
        loaded ? (
          <div mix={select.group()}>
            <div mix={select.label()}>Fruits</div>
            <div mix={select.item({ value: 'apple' })}>Apple</div>
            <div mix={select.item({ value: 'banana' })}>Banana</div>
          </div>
        ) : null
    }
    let { container } = mount(
      t,
      <Plain name="fruit" defaultValue="banana" label="Fruit">
        <LoadedItems />
      </Plain>,
    )
    await settle()
    let { trigger, native } = parts(container)
    assert.equal(valueText(trigger), 'banana', 'the raw value, until its item loads')

    load()
    await settle()
    assert.equal(valueText(trigger), 'Banana')
    assert.deepEqual(
      [...native.options].map((option) => `${option.value}:${option.textContent}`),
      [':', 'apple:Apple', 'banana:Banana'],
    )
    assert.equal(native.querySelector('optgroup')?.label, 'Fruits')
    assert.equal(native.value, 'banana')
  })

  it('chooses several items in a multiple select, which stays open', async (t) => {
    let { container } = mount(
      t,
      <form>
        <Fruit multiple defaultValue={['blueberry']} />
      </form>,
    )
    await settle()
    let { trigger, content, native, list } = parts(container)
    let form = container.querySelector('form')!

    assert.ok(native.multiple)
    assert.equal(list.getAttribute('aria-multiselectable'), 'true')
    await press(trigger)
    item(container, 'Apple').click()
    await settle()
    assert.ok(isOpen(content))
    await key(trigger, 'End')
    await key(trigger, 'Enter')
    assert.ok(isOpen(content))
    assert.deepEqual(formValues(form), ['apple', 'blueberry', 'pineapple'])
    assert.equal(valueText(trigger), 'Apple, Blueberry, Pineapple')

    item(container, 'Blueberry').click()
    await settle()
    assert.deepEqual(formValues(form), ['apple', 'pineapple'])
    assert.equal(item(container, 'Blueberry').getAttribute('aria-selected'), 'false')
  })

  it('follows items that come and go, also while the list is open', async (t) => {
    let set: (next: string[]) => void = () => {}
    function Dynamic(handle: Handle) {
      let names = ['Apple', 'Banana', 'Cherry']
      set = (next) => {
        names = next
        void handle.update()
      }
      return () => (
        <Plain name="fruit" defaultValue="banana" label="Fruit">
          {names.map((name) => (
            <div key={name} mix={select.item({ value: name.toLowerCase() })}>
              {name}
            </div>
          ))}
        </Plain>
      )
    }
    let { container } = mount(t, <Dynamic />)
    await settle()
    let { trigger, native } = parts(container)

    trigger.focus()
    await key(trigger, 'ArrowDown')
    await key(trigger, 'ArrowDown')
    assert.equal(highlighted(trigger), 'Cherry')

    set(['Apple', 'Banana', 'Date'])
    await settle()
    assert.equal(highlighted(trigger), 'Banana', 'the highlight moves back to the chosen item')
    assert.deepEqual(
      [...native.options].map((option) => option.value),
      ['', 'apple', 'banana', 'date'],
    )
    await key(trigger, 'End')
    assert.equal(highlighted(trigger), 'Date')

    // The chosen item goes: the value stays, and the form keeps submitting it.
    set(['Apple', 'Date'])
    await settle()
    assert.equal(valueText(trigger), 'banana')
    assert.equal(native.value, 'banana')
    assert.equal(item(container, 'Apple').getAttribute('aria-selected'), 'false')
  })

  it('keeps the server’s choice through hydration when nobody changed it', async (t) => {
    let changes: unknown[] = []
    let node = (
      <div style={tokens}>
        <Fruit defaultValue="banana" onChange={(event) => void changes.push(event.value)} />
      </div>
    )
    let container = document.createElement('div')
    container.innerHTML = (await renderToString(node)).replace(/<head>[\s\S]*?<\/head>/, '')
    document.body.append(container)

    let { cleanup } = render(node, { container })
    t.after(cleanup)
    await settle()
    await settle()
    let { trigger, native } = parts(container)

    assert.equal(native.value, 'banana')
    assert.equal(valueText(trigger), 'Banana')
    assert.equal(trigger.hasAttribute('data-pending'), false)
    assert.deepEqual(changes, [])
  })

  it('hands a failed required check to the trigger', async (t) => {
    let { container } = mount(
      t,
      <form>
        <Fruit required />
        <button>Submit</button>
      </form>,
    )
    await settle()
    let { trigger, native } = parts(container)
    let form = container.querySelector('form')!

    assert.equal(trigger.getAttribute('aria-required'), 'true')
    assert.equal(form.checkValidity(), false)
    native.dispatchEvent(new Event('invalid', { cancelable: true }))
    native.focus()
    await settle()
    assert.equal(document.activeElement, trigger, 'focus goes on to the trigger')
    assert.equal(trigger.getAttribute('aria-invalid'), 'true')
    let box = native.getBoundingClientRect()
    let target = trigger.getBoundingClientRect()
    assert.ok(
      Math.abs(box.left - target.left) < 1 && Math.abs(box.top - target.top) < 1,
      'the select sits over the trigger',
    )

    await press(trigger)
    item(container, 'Apple').click()
    await settle()
    assert.equal(trigger.hasAttribute('aria-invalid'), false)
    assert.ok(form.checkValidity())
  })

  describe('with a required controlled value', () => {
    type Answer = 'ignore' | 'cancel' | 'accept'

    function mountRequired(t: TestContext) {
      let heard: string[] = []
      let state = { answer: 'accept' as Answer }
      function Controlled(handle: Handle) {
        let value: string | null = null
        return () => (
          <form>
            <Fruit
              required
              value={value}
              onChange={(event) => {
                if (state.answer === 'cancel') return event.preventDefault()
                if (state.answer === 'ignore') return
                value = event.value
                void handle.update()
              }}
            />
          </form>
        )
      }
      let { container } = mount(t, <Controlled />)
      let form = container.querySelector('form')!
      form.addEventListener('submit', (event) => event.preventDefault())
      for (let type of ['invalid', 'input', 'change']) {
        form.addEventListener(type, (event) => heard.push(`${type} ${(event.target as HTMLSelectElement).value}`), true)
      }
      async function choose(text: string, answer: Answer) {
        state.answer = answer
        let { trigger } = parts(container)
        await press(trigger)
        item(container, text).click()
        await settle()
      }
      async function submit() {
        form.requestSubmit()
        await settle()
      }
      return { container, form, heard, choose, submit }
    }

    it('clears the failed check once the owner accepts a choice, without failing again', async (t) => {
      let { container, form, heard, choose, submit } = mountRequired(t)
      await settle()
      let { trigger, native } = parts(container)

      await submit()
      assert.deepEqual(heard, ['invalid '])
      assert.equal(trigger.getAttribute('aria-invalid'), 'true')

      await choose('Banana', 'accept')
      assert.deepEqual(heard, ['invalid ', 'input banana', 'change banana'])
      assert.equal(native.value, 'banana')
      assert.equal(valueText(trigger), 'Banana')
      assert.equal(trigger.hasAttribute('aria-invalid'), false)
      assert.ok(native.validity.valid)
      assert.deepEqual(formValues(form), ['banana'])
    })

    it('stays invalid through an ignored or canceled choice, and fails once per later submit', async (t) => {
      let { container, form, heard, choose, submit } = mountRequired(t)
      await settle()
      let { trigger, native } = parts(container)

      await submit()
      await choose('Banana', 'ignore')
      await choose('Apple', 'cancel')
      assert.deepEqual(heard, ['invalid '], 'a choice the owner kept out tells the form nothing')
      assert.equal(native.value, '')
      assert.equal(valueText(trigger), 'Select a fruit')
      assert.equal(trigger.getAttribute('aria-invalid'), 'true')

      await submit()
      assert.deepEqual(heard, ['invalid ', 'invalid '])
      assert.equal(trigger.getAttribute('aria-invalid'), 'true')

      await choose('Blueberry', 'accept')
      assert.deepEqual(heard, ['invalid ', 'invalid ', 'input blueberry', 'change blueberry'])
      assert.equal(trigger.hasAttribute('aria-invalid'), false)
      assert.deepEqual(formValues(form), ['blueberry'])
    })
  })

  it('submits one value from one control', async (t) => {
    let { container } = mount(
      t,
      <form>
        <Fruit defaultValue="apple" />
        <Fruit defaultValue="banana" />
      </form>,
    )
    await settle()
    let form = container.querySelector('form')!

    assert.deepEqual(formValues(form), ['apple', 'banana'])
    assert.equal(container.querySelectorAll('[name]').length, 2)
    let [first, second] = container.querySelectorAll<HTMLElement>('[data-slot="select-trigger"]')
    await press(first)
    assert.equal(getOpenLayers(document).length, 1)
    item(container, 'Blueberry').click()
    await settle()
    assert.deepEqual(formValues(form), ['blueberry', 'banana'])
    assert.equal(valueText(second), 'Banana')
  })

  it('keeps the highlighted item of a long list in view without scrolling the page', async (t) => {
    let numbers = Array.from({ length: 60 }, (_, index) => `Item ${index}`)
    let { container } = mount(
      t,
      <Plain name="item" label="Item" placeholder="Pick an item">
        <div mix={select.group()}>
          {numbers.map((name) => (
            <div key={name} mix={select.item({ value: name })}>
              {name}
            </div>
          ))}
        </div>
      </Plain>,
    )
    await settle()
    let { trigger, list, content } = parts(container)
    let pageScroll = document.scrollingElement!.scrollTop

    trigger.focus()
    await key(trigger, 'ArrowDown')
    assert.ok(list.scrollHeight > list.clientHeight, 'the list scrolls')
    let down = content.querySelector<HTMLElement>('[data-slot="select-scroll-down-button"]')!
    let up = content.querySelector<HTMLElement>('[data-slot="select-scroll-up-button"]')!
    assert.ok(down.hasAttribute('data-visible'))
    assert.equal(up.hasAttribute('data-visible'), false)

    await key(trigger, 'End')
    assert.equal(highlighted(trigger), 'Item 59')
    let rect = item(container, 'Item 59').getBoundingClientRect()
    let box = list.getBoundingClientRect()
    assert.ok(rect.bottom <= box.bottom + 1 && rect.top >= box.top - 1, 'the last item shows')
    assert.ok(up.hasAttribute('data-visible'))
    assert.equal(down.hasAttribute('data-visible'), false)
    assert.equal(document.scrollingElement!.scrollTop, pageScroll)
  })

  it('lines the chosen item up with the value, and opens beside the trigger near an edge', async (t) => {
    let { container } = mount(
      t,
      <div style="padding: 200px 40px;">
        <Fruit defaultValue="blueberry" content={{}} />
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)

    await press(trigger)
    assert.equal(content.getAttribute('data-side'), 'none')
    let blueberry = item(container, 'Blueberry')
    let box = blueberry.getBoundingClientRect()
    let textLeft = box.left + parseFloat(getComputedStyle(blueberry).paddingInlineStart)
    let value = trigger.querySelector('[data-slot="select-value"]')!.getBoundingClientRect()
    assert.ok(Math.abs(textLeft - value.left) <= 1, `text at ${textLeft}, value at ${value.left}`)
    let triggerBox = trigger.getBoundingClientRect()
    let middle = (box.top + box.bottom) / 2
    assert.ok(Math.abs(middle - (triggerBox.top + triggerBox.bottom) / 2) <= 1)
    await key(trigger, 'Escape')

    // A touch opens it beside the trigger.
    await press(trigger, 'touch')
    assert.equal(content.getAttribute('data-side'), 'bottom')
  })

  it('highlights no item after a tap with nothing chosen, and the first after a key', async (t) => {
    let { container } = mount(t, <Fruit />)
    await settle()
    let { trigger } = parts(container)

    await press(trigger, 'touch')
    assert.equal(trigger.getAttribute('aria-activedescendant'), null)
    await key(trigger, 'ArrowDown')
    assert.equal(trigger.getAttribute('aria-activedescendant'), item(container, 'Apple').id)
  })

  it('opens beside the trigger when lining up doesn’t fit', async (t) => {
    let { container } = mount(
      t,
      <div style="position: fixed; top: 4px; left: 20px;">
        <Fruit defaultValue="pineapple" content={{}} />
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)

    await press(trigger)
    assert.ok(isOpen(content))
    assert.equal(content.getAttribute('data-side'), 'bottom')
    assert.ok(content.getBoundingClientRect().top >= trigger.getBoundingClientRect().bottom)
  })

  it('chooses with a press on the trigger dragged onto an item', async (t) => {
    let { container } = mount(t, <Fruit />)
    await settle()
    let { trigger, content } = parts(container)

    let start = center(trigger)
    trigger.dispatchEvent(
      new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerType: 'mouse', button: 0, ...start }),
    )
    await settle()
    assert.ok(isOpen(content))
    let target = item(container, 'Banana')
    let end = center(target)
    target.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerType: 'mouse', ...end }))
    target.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerType: 'mouse', ...end }))
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(valueText(trigger), 'Banana')
  })

  it('times a press by when the user pressed and let go, not by when a busy page handles it', async (t) => {
    let { container } = mount(
      t,
      <div style="padding: 200px 40px;">
        <Fruit defaultValue="blueberry" content={{}} />
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let at = center(trigger)
    let init = { bubbles: true, cancelable: true, pointerType: 'mouse', button: 0, ...at }
    function pressUntil(release: () => Promise<void>) {
      trigger.dispatchEvent(new PointerEvent('pointerdown', init))
      return release()
    }
    function letGo(up: PointerEvent) {
      document.elementFromPoint(at.clientX, at.clientY)!.dispatchEvent(up)
    }

    // A quick click whose release the page handles 400ms late, as a busy page does, leaves the list open.
    await pressUntil(async () => {
      let up = new PointerEvent('pointerup', init)
      await settle()
      while (performance.now() - up.timeStamp < 400);
      letGo(up)
    })
    await settle()
    assert.ok(isOpen(content), 'the list stays open after a quick click')
    await key(trigger, 'Escape')
    await settle()

    // A quick click on a page busy 400ms opening the list, whose release only then happens, leaves it open too.
    document.addEventListener(
      'pointerdown',
      () => {
        let until = performance.now() + 400
        while (performance.now() < until);
      },
      { once: true },
    )
    await pressUntil(async () => {
      await settle()
      letGo(new PointerEvent('pointerup', init))
    })
    await settle()
    assert.ok(isOpen(content), 'the list stays open after a quick click on a busy page')
    await key(trigger, 'Escape')

    // A press held 400ms and let go over the lined-up item chooses it.
    await pressUntil(async () => {
      await settle()
      await wait(400)
      letGo(new PointerEvent('pointerup', init))
    })
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(valueText(trigger), 'Blueberry')
  })

  it('highlights an item under the pointer, and lets a label focus the trigger without opening it', async (t) => {
    let { container } = mount(
      t,
      <div>
        <label for="pick">Fruit</label>
        <Fruit triggerId="pick" />
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)

    container.querySelector('label')!.click()
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)

    await press(trigger)
    item(container, 'Blueberry').dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerType: 'mouse' }))
    await settle()
    assert.equal(highlighted(trigger), 'Blueberry')
  })

  it('closes on a press outside and gives focus back to the trigger', async (t) => {
    let { container } = mount(
      t,
      <div>
        <Fruit />
        <p>Outside</p>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)

    await press(trigger)
    assert.ok(isOpen(content))
    assert.ok(container.querySelector('p')!.closest('[inert]'), 'a modal select keeps the page still')
    await press(document.body)
    await wait(10)
    assert.equal(isOpen(content), false)
    assert.equal(container.querySelector('p')!.closest('[inert]'), null)
    assert.equal(document.activeElement, trigger)
  })

  // Regression: a tap outside left the keyboard's focus mark on the trigger; https://github.com/janhesters/remixcn/issues/1659
  it('draws the ring after a key, not after a tap outside, whoever closes the list', async (t) => {
    let answer: 'close' | 'cancel' | 'later' = 'cancel'
    let setOpen: (open: boolean) => void = () => {}
    function Owner(handle: Handle) {
      let open = false
      setOpen = (next) => {
        open = next
        void handle.update()
      }
      return () => (
        <Fruit
          open={open}
          modal={false}
          onOpen={(event) => {
            if (event.open || answer === 'close') return setOpen(event.open)
            if (answer === 'cancel') event.preventDefault()
          }}
        />
      )
    }
    let { container } = mount(
      t,
      <div>
        <Owner />
        <button data-other="">Other</button>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let other = container.querySelector<HTMLElement>('[data-other]')!
    // The browser's own ring stands in for the theme's, which this lane doesn't load.
    let hidden = () => getComputedStyle(trigger).outlineStyle === 'none'
    let reopen = async () => {
      trigger.focus({ focusVisible: true } as FocusOptions)
      await key(trigger, 'Enter')
      await key(trigger, 'ArrowDown')
      assert.ok(isOpen(content))
    }

    await reopen()
    await press(document.body, 'touch')
    assert.ok(isOpen(content), 'the owner canceled the close')
    await key(trigger, 'Escape')
    assert.ok(isOpen(content))
    answer = 'close'
    await key(trigger, 'Escape')
    assert.equal(isOpen(content), false)
    assert.equal(hidden(), false, 'Escape after a canceled tap')

    await reopen()
    await press(document.body, 'touch')
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)
    assert.equal(hidden(), true, 'a tap outside')
    await key(trigger, 'Shift')
    assert.equal(hidden(), false, 'the next key')

    answer = 'later'
    await reopen()
    await press(document.body, 'touch')
    assert.ok(isOpen(content), 'the owner decides later')
    setOpen(false)
    await settle()
    assert.equal(hidden(), true, 'the owner closed it after the tap')

    await reopen()
    await press(document.body, 'touch')
    await key(trigger, 'ArrowDown')
    setOpen(false)
    await settle()
    assert.equal(hidden(), false, 'a key came after the tap')

    answer = 'close'
    await reopen()
    other.focus()
    await press(document.body, 'touch')
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, other, 'focus on another control stays')
    trigger.focus({ focusVisible: true } as FocusOptions)
    assert.equal(hidden(), false, 'the keyboard comes back')
  })

  it('reports open changes and lets a controlled owner keep it closed', async (t) => {
    let reasons: string[] = []
    let { container } = mount(
      t,
      <Fruit open={false} onOpen={(event) => void reasons.push(`${event.open} ${event.reason}`)} />,
    )
    await settle()
    let { trigger, content } = parts(container)

    await press(trigger)
    trigger.focus()
    await key(trigger, 'ArrowDown')
    assert.equal(isOpen(content), false)
    assert.deepEqual(reasons, ['true trigger-press', 'true trigger-press'])
  })

  it('ignores the user while disabled, and closes when it turns off', async (t) => {
    let toggle: (disabled: boolean) => void = () => {}
    function Toggle(handle: Handle) {
      let disabled = false
      toggle = (next) => {
        disabled = next
        void handle.update()
      }
      return () => <Fruit disabled={disabled} />
    }
    let { container } = mount(t, <Toggle />)
    await settle()
    let { trigger, content, native } = parts(container)

    await press(trigger)
    assert.ok(isOpen(content))
    toggle(true)
    await settle()
    assert.equal(isOpen(content), false)
    assert.ok(trigger.disabled)
    assert.ok(native.disabled)
    await press(trigger)
    assert.equal(isOpen(content), false)
  })

  it('cleans up its layer, scroll lock and listeners when it goes away', async (t) => {
    let show: (shown: boolean) => void = () => {}
    function Host(handle: Handle) {
      let shown = true
      show = (next) => {
        shown = next
        void handle.update()
      }
      return () => (shown ? <Fruit /> : <p>Gone</p>)
    }
    let { container } = mount(t, <Host />)
    await settle()
    let { trigger } = parts(container)

    await press(trigger)
    assert.equal(getOpenLayers(document).length, 1)
    assert.equal(getComputedStyle(document.documentElement).overflowY, 'hidden')
    show(false)
    await settle()
    assert.equal(getOpenLayers(document).length, 0)
    assert.notEqual(getComputedStyle(document.documentElement).overflowY, 'hidden')
    assert.equal(document.querySelector('[inert]'), null)
  })

  it('names a group by a label that a component of yours renders', async (t) => {
    function Heading() {
      return () => <div mix={select.label()}>Citrus</div>
    }
    let { container } = mount(
      t,
      <Plain name="citrus" label="Citrus" content={{}}>
        <div mix={select.group()}>
          <Heading />
          <div mix={select.item({ value: 'lemon' })}>Lemon</div>
        </div>
      </Plain>,
    )
    await settle()
    let group = container.querySelector('[role="group"]')!
    let label = container.querySelector('[data-slot="select-label"]')!

    assert.equal(group.getAttribute('aria-labelledby'), label.id)
    assert.equal(container.querySelector('optgroup')?.label, 'Citrus')
  })

  it('names the list after the trigger’s label', async (t) => {
    let { container } = mount(
      t,
      <div>
        <label for="named">Favorite fruit</label>
        <Fruit triggerId="named" />
      </div>,
    )
    await settle()
    let { trigger, list } = parts(container)

    await press(trigger)
    let labelledBy = list.getAttribute('aria-labelledby')
    assert.ok(labelledBy)
    assert.equal(document.getElementById(labelledBy)?.textContent, 'Favorite fruit')
  })
  it('renders the list at the end of the body once it runs, with its context, keys and focus', async (t) => {
    let { container, cleanup } = mountInPage(
      t,
      <div>
        <label for="season-fruit">Fruit</label>
        <Season>
          <Fruit
            triggerId="season-fruit"
            extra={
              <div mix={select.item({ value: 'kiwi' })}>
                <SeasonName />
              </div>
            }
          />
        </Season>
      </div>,
    )
    await settle()
    let { trigger, native } = parts(container)
    let content = document.querySelector<HTMLElement>('[data-slot="select-content"]')!
    let list = document.getElementById(trigger.getAttribute('aria-controls')!)!

    assert.equal(content.parentElement, document.body)
    assert.equal(container.contains(content), false)
    assert.ok(content.contains(list))
    assert.ok(container.contains(trigger) && container.contains(native), 'the trigger and the native select stay')
    assert.equal(container.querySelector('label')?.control, trigger)
    assert.equal(list.getAttribute('aria-labelledby'), null, 'named once it opens')

    trigger.focus()
    await key(trigger, 'ArrowDown')
    assert.ok(isOpen(content))
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
    assert.equal(document.activeElement, trigger)
    assert.equal(document.getElementById(list.getAttribute('aria-labelledby')!)?.textContent, 'Fruit')
    assert.equal(highlighted(trigger), 'Apple')
    await key(trigger, 'End')
    assert.equal(highlighted(trigger), 'Kiwi', 'the item reads the provider around the select')
    await key(trigger, 'Enter')
    assert.equal(isOpen(content), false)
    assert.equal(valueText(trigger), 'Kiwi')
    assert.equal(native.value, 'kiwi')
    assert.equal(document.activeElement, trigger)

    await key(trigger, 'ArrowDown')
    assert.ok(isOpen(content))
    assert.equal(highlighted(trigger), 'Kiwi')
    await key(trigger, 'Escape')
    assert.equal(isOpen(content), false)
    assert.equal(trigger.getAttribute('aria-expanded'), 'false')
    assert.equal(document.activeElement, trigger)
    assert.equal(native.value, 'kiwi')

    cleanup()
    assert.equal(content.isConnected, false, 'the list goes with the select')
  })

  it('renders the list inside the modal dialog around it, where presses and keys reach it', async (t) => {
    let { container } = mountInPage(
      t,
      <dialog aria-label="Order">
        <Fruit defaultValue="banana" />
        <button type="button">After</button>
      </dialog>,
    )
    let dialog = container.querySelector('dialog')!
    dialog.showModal()
    t.after(() => dialog.close())
    await settle()
    let { trigger, native, content } = parts(container)

    assert.equal(dialog.lastElementChild, content, 'at the end of the dialog')
    await press(trigger)
    assert.ok(isOpen(content))
    assert.ok(pressable(item(dialog, 'Apple')), 'the item takes presses')
    await press(item(dialog, 'Apple'))
    assert.equal(isOpen(content), false)
    assert.equal(native.value, 'apple')
    assert.equal(document.activeElement, trigger)

    await key(trigger, 'ArrowDown')
    assert.equal(highlighted(trigger), 'Apple')
    await key(trigger, 'Escape')
    assert.equal(isOpen(content), false)
    assert.ok(dialog.open, 'Escape closes only the list')
    assert.equal(document.activeElement, trigger)

    await key(trigger, 'ArrowDown')
    await key(trigger, 'Tab')
    await wait(10)
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, dialog.querySelector('button:not([data-slot])'), 'Tab moves on in the dialog')
  })

  it('renders the list at the end of its form, which gets one value and resets it', async (t) => {
    let { container } = mountInPage(
      t,
      <form>
        <Fruit defaultValue="apple" />
        <input name="note" defaultValue="ripe" />
      </form>,
    )
    await settle()
    let form = container.querySelector('form')!
    let { trigger, content } = parts(container)

    assert.equal(content.parentElement, form)
    assert.equal(form.lastElementChild, content)
    await press(trigger)
    await press(item(form, 'Banana'))
    assert.deepEqual(
      [...new FormData(form)],
      [
        ['fruit', 'banana'],
        ['note', 'ripe'],
      ],
    )
    form.reset()
    await settle()
    assert.equal(valueText(trigger), 'Apple')
    assert.deepEqual(formValues(form), ['apple'])
  })
})

describe('Select’s mixins on plain elements', () => {
  /** A Context with a list, a native select and, unless the element is one, a trigger, around the mounted element. */
  function around(
    props: Omit<SelectContextProps, 'children'> = {},
    place: 'list' | 'trigger' | 'native' = 'list',
    listeners: Listeners = {},
  ): Within {
    return (element) => (
      <div style={tokens} data-portal-container>
        <select.Context name="pick" {...props}>
          {place === 'trigger' ? (
            element
          ) : (
            <button
              aria-label="Pick"
              mix={[select.trigger(), ...(listeners.onChange ? [onSelectChange(listeners.onChange)] : [])]}
            >
              <span mix={select.value({ placeholder: 'None' })} />
            </button>
          )}
          <select.Portal>
            <div
              mix={[
                select.content({ alignItemWithTrigger: false }),
                ...(listeners.onOpen ? [onSelectOpenChange(listeners.onOpen)] : []),
              ]}
            >
              {place === 'list' ? element : null}
              <div mix={select.item({ value: 'a' })}>Ay</div>
            </div>
          </select.Portal>
          {place === 'native' ? (
            element
          ) : (
            <select mix={select.hiddenInput()}>
              <select.Options />
            </select>
          )}
        </select.Context>
      </div>
    )
  }

  function nativeOptions() {
    return [...document.querySelector<HTMLSelectElement>('select[data-slot="select-native"]')!.options].map(
      (option) => `${option.value}:${option.textContent}`,
    )
  }

  it('makes a plain element an option that follows its options and leaves the native select when removed', async (t) => {
    let mounted = await mountMixins(t, <li mix={select.item({ value: 'b' })}>Bee</li>, {
      within: around({ defaultValue: 'b' }),
    })
    await settle()

    assert.equal(mounted.element.getAttribute('role'), 'option')
    assert.equal(mounted.element.getAttribute('aria-selected'), 'true')
    assert.ok(mounted.element.id)
    assert.deepEqual(nativeOptions(), [':None', 'b:Bee', 'a:Ay'])

    await mounted.update({ element: <li mix={select.item({ value: 'c', disabled: true })}>See</li> })
    await settle()
    assert.equal(mounted.element.getAttribute('aria-selected'), 'false')
    assert.equal(mounted.element.getAttribute('aria-disabled'), 'true')
    assert.deepEqual(nativeOptions(), [':None', 'c:See', 'a:Ay', 'b:b'], 'the chosen value stays without its item')

    await mounted.unmount()
    await settle()
    assert.equal(document.querySelectorAll('[role="option"]').length, 1)
    assert.deepEqual(nativeOptions(), [':None', 'a:Ay', 'b:b'])
  })

  it('renders a trigger on the server that waits, then opens and announces each open change, which a listener can cancel', async (t) => {
    let opens: string[] = []
    let cancel = false
    let within = around({}, 'trigger', {
      onOpen(event) {
        opens.push(`${event.open} ${event.reason}`)
        if (cancel) event.preventDefault()
      },
    })
    let trigger = <button aria-label="Pick" mix={select.trigger({ size: 'sm' })} />
    let html = await serverHtml(trigger, within)
    assert.match(html, /data-pending=""/)
    assert.match(html, /role="combobox"/)
    assert.match(html, /data-size="sm"/)

    let mounted = await mountMixins<HTMLButtonElement>(t, trigger, { within, server: true })
    await settle()
    let button = mounted.element
    let content = document.querySelector<HTMLElement>('[data-slot="select-content"]')!
    assert.equal(button.hasAttribute('data-pending'), false)
    assert.equal(button.type, 'button')

    await press(button)
    assert.ok(isOpen(content))
    assert.equal(button.getAttribute('aria-expanded'), 'true')
    await key(button, 'Escape')
    assert.equal(isOpen(content), false)

    cancel = true
    await press(button)
    assert.equal(isOpen(content), false, 'the canceled open keeps it closed')
    assert.deepEqual(opens, ['true trigger-press', 'false escape-key', 'true trigger-press'])
  })

  it('announces a proposed value with a cancelable event that bubbles from the trigger', async (t) => {
    let heard: Array<[string | null, string]> = []
    let within = around({ defaultValue: 'a' }, 'list', {
      onChange(event) {
        heard.push([event.value, event.reason])
        if (event.value === 'b') event.preventDefault()
      },
    })
    await mountMixins(t, <div mix={select.item({ value: 'b' })}>Bee</div>, { within })
    await settle()
    let trigger = document.querySelector<HTMLButtonElement>('[data-slot="select-trigger"]')!

    await press(trigger)
    item(document, 'Bee').click()
    await settle()
    assert.equal(valueText(trigger), 'Ay', 'the canceled choice changes nothing')
    assert.deepEqual(heard, [['b', 'item-press']])
  })

  it('turns a plain native select into the hidden value holder once the select runs', async (t) => {
    let native = (
      <select mix={select.hiddenInput()}>
        <select.Options />
      </select>
    )
    let within = around({ required: true, defaultValue: 'a' }, 'native')
    let html = await serverHtml(native, within)
    assert.match(html, /<select[^>]*name="pick"/)
    assert.match(html, /<select[^>]*required/)

    let mounted = await mountMixins<HTMLSelectElement>(t, native, { within, server: true })
    await settle()
    assert.equal(mounted.element.tabIndex, -1)
    assert.equal(mounted.element.getAttribute('aria-hidden'), 'true')
    assert.equal(mounted.element.value, 'a')
    mounted.element.focus()
    await settle()
    assert.equal(document.activeElement?.getAttribute('data-slot'), 'select-trigger', 'focus goes on to the trigger')
  })

  it('shows the chosen item’s content in a plain span, the placeholder without one, and leaves content you render', async (t) => {
    let mounted = await mountMixins(t, <span mix={select.value({ placeholder: 'Nothing' })} />, {
      within: (element) => (
        <select.Context>
          <button aria-label="Pick" mix={select.trigger()}>
            {element}
          </button>
          <div mix={select.content()}>
            <div mix={select.item({ value: 'a' })}>
              <b>Ay</b>
            </div>
          </div>
          <select mix={select.hiddenInput()}>
            <select.Options />
          </select>
        </select.Context>
      ),
    })
    await settle()
    assert.equal(mounted.element.textContent, 'Nothing')
    assert.ok(mounted.element.hasAttribute('data-placeholder'))

    await press(document.querySelector('[data-slot="select-trigger"]')!)
    item(document, 'Ay').click()
    await settle()
    assert.equal(mounted.element.innerHTML, '<b>Ay</b>')
    assert.equal(mounted.element.hasAttribute('data-placeholder'), false)

    await mounted.update({ element: <span mix={select.value()}>Mine</span> })
    await settle()
    assert.equal(mounted.element.textContent, 'Mine')
  })

  /** A Context with a trigger and its native select around the mounted list. */
  const aroundList: Within = (element) => (
    <div style={`${tokens} padding-block: 160px;`}>
      <select.Context name="pick" defaultValue="a">
        <button aria-label="Pick" mix={select.trigger()}>
          <span mix={select.value()} />
        </button>
        {element}
        <select mix={select.hiddenInput()}>
          <select.Options />
        </select>
      </select.Context>
    </div>
  )

  it('makes a plain list the listbox, a popover the trigger controls, which follows its options and takes its layer along when it leaves', async (t) => {
    let list = (side: 'top' | 'bottom') => (
      <ul mix={select.content({ alignItemWithTrigger: false, side })}>
        <li mix={select.item({ value: 'a' })}>Ay</li>
      </ul>
    )
    let html = await serverHtml(list('bottom'), aroundList)
    assert.match(html, /<ul[^>]*role="listbox"/)
    assert.match(html, /<ul[^>]*data-slot="select-content"/)

    let mounted = await mountMixins(t, list('bottom'), { within: aroundList, server: true })
    await settle()
    let trigger = document.querySelector<HTMLButtonElement>('[data-slot="select-trigger"]')!
    assert.equal(trigger.getAttribute('aria-controls'), mounted.element.id)
    assert.equal(isOpen(mounted.element), false)

    await press(trigger)
    assert.ok(isOpen(mounted.element))
    assert.equal(mounted.element.getAttribute('data-side'), 'bottom')
    assert.ok(mounted.element.getBoundingClientRect().top >= trigger.getBoundingClientRect().bottom)
    await key(trigger, 'Escape')
    await finishFade(mounted.element)

    await mounted.update({ element: list('top') })
    await settle()
    await press(trigger)
    assert.equal(mounted.element.getAttribute('data-side'), 'top')
    assert.ok(mounted.element.getBoundingClientRect().bottom <= trigger.getBoundingClientRect().top)

    await mounted.unmount()
    await settle()
    assert.equal(getOpenLayers(document).length, 0, 'a list that leaves takes its layer along')
    assert.notEqual(getComputedStyle(document.documentElement).overflowY, 'hidden', 'and its scroll lock')
  })

  it('makes plain elements a group its label names, which follow a changed or removed label', async (t) => {
    let group = (label?: string, disabled = false) => (
      <section mix={select.group({ disabled })}>
        {label ? <h4 mix={select.label()}>{label}</h4> : null}
        <p mix={select.item({ value: 'b' })}>Bee</p>
      </section>
    )
    let optgroups = () =>
      [...document.querySelectorAll('select[data-slot="select-native"] optgroup')].map((element) => [
        element.getAttribute('label'),
        element.hasAttribute('disabled'),
        [...element.querySelectorAll('option')].map((option) => option.value),
      ])

    let mounted = await mountMixins(t, group('Bugs'), { within: around() })
    await settle()
    let heading = () => mounted.element.querySelector('h4')
    assert.equal(mounted.element.getAttribute('role'), 'group')
    assert.ok(heading()!.id)
    assert.equal(mounted.element.getAttribute('aria-labelledby'), heading()!.id)
    assert.equal(heading()!.hasAttribute('aria-hidden'), false)
    assert.deepEqual(optgroups(), [['Bugs', false, ['b']]])

    await mounted.update({ element: group('Insects') })
    await settle()
    assert.equal(mounted.element.getAttribute('aria-labelledby'), heading()!.id)
    assert.deepEqual(optgroups(), [['Insects', false, ['b']]])

    await mounted.update({ element: group(undefined, true) })
    await settle()
    assert.equal(mounted.element.hasAttribute('aria-labelledby'), false)
    assert.equal(mounted.element.getAttribute('aria-disabled'), 'true')
    assert.deepEqual(optgroups(), [], 'a group without a label is no optgroup')
    assert.equal(item(document, 'Bee').getAttribute('aria-disabled'), 'true')
  })

  it('hides a plain label outside a group from assistive technology, and a plain separator always', async (t) => {
    let label = await mountMixins(t, <h4 mix={select.label()}>Loose</h4>, { within: around() })
    await settle()
    assert.equal(label.element.getAttribute('aria-hidden'), 'true')
    assert.equal(label.element.getAttribute('data-slot'), 'select-label')
    await label.unmount()

    let separator = <hr mix={select.separator()} />
    assert.match(
      await serverHtml(separator, around()),
      /<hr[^>]*aria-hidden="true"[^>]*data-slot="select-separator"|<hr[^>]*data-slot="select-separator"[^>]*aria-hidden="true"/,
    )
    let line = await mountMixins(t, separator, { within: around() })
    await settle()
    assert.equal(line.element.getAttribute('aria-hidden'), 'true')
    assert.equal(line.element.getAttribute('data-slot'), 'select-separator')
  })

  it('makes plain elements scroll buttons that show while the list scrolls their way, follow their direction and stop when removed', async (t) => {
    let within: Within = (element) => (
      <div style={tokens}>
        <select.Context name="pick">
          <button aria-label="Pick" mix={select.trigger()}>
            <span mix={select.value()} />
          </button>
          <div style="max-height: 120px" mix={select.content({ alignItemWithTrigger: false })}>
            {element}
            {Array.from({ length: 30 }, (_, index) => (
              <div key={index} mix={select.item({ value: `v${index}` })}>
                Value {index}
              </div>
            ))}
          </div>
          <select mix={select.hiddenInput()}>
            <select.Options />
          </select>
        </select.Context>
      </div>
    )
    let mounted = await mountMixins(t, <span mix={select.scrollButton({ direction: 'down' })} />, { within })
    await settle()
    let trigger = document.querySelector<HTMLButtonElement>('[data-slot="select-trigger"]')!
    let list = document.querySelector<HTMLElement>('[data-slot="select-content"]')!
    assert.equal(mounted.element.getAttribute('aria-hidden'), 'true')
    assert.equal(mounted.element.getAttribute('data-slot'), 'select-scroll-down-button')

    await press(trigger)
    assert.ok(isOpen(list))
    assert.ok(list.scrollHeight > list.clientHeight, 'the list scrolls')
    assert.ok(mounted.element.hasAttribute('data-visible'), 'the list can scroll down')

    mounted.element.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }))
    await wait(160)
    assert.ok(list.scrollTop > 0, 'resting on it scrolls the list')

    await mounted.update({ element: <span mix={select.scrollButton({ direction: 'up' })} /> })
    await settle()
    let stopped = list.scrollTop
    await wait(160)
    assert.equal(list.scrollTop, stopped, 'a changed direction stops the scrolling')
    assert.equal(mounted.element.getAttribute('data-slot'), 'select-scroll-up-button')
    list.dispatchEvent(new Event('scroll'))
    await settle()
    assert.ok(mounted.element.hasAttribute('data-visible'), 'the list can scroll back up')

    mounted.element.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }))
    await wait(60)
    await mounted.update({ element: <span /> })
    await settle()
    let left = list.scrollTop
    await wait(160)
    assert.equal(list.scrollTop, left, 'removing the mixin stops the scrolling')
    assert.equal(mounted.element.hasAttribute('data-slot'), false)
  })
})
