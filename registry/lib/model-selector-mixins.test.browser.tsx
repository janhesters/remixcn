import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { menu, onMenuValueChange } from '../ui/dropdown-menu.tsx'
import { modelSelector } from './model-selector-mixins.ts'

function wait(ms = 30) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/** Waits for the render, the positioning frame and the focus frame after it. */
async function settle(ms = 20) {
  await wait(ms)
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

/** A mouse press on `element`, as the browser sends it. */
function press(element: Element) {
  let rect = element.getBoundingClientRect()
  let at = { clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2 }
  let init = { bubbles: true, cancelable: true, composed: true, pointerId: 1, isPrimary: true, pointerType: 'mouse' }
  element.dispatchEvent(new PointerEvent('pointerdown', { ...init, ...at }))
  element.dispatchEvent(new PointerEvent('pointerup', { ...init, ...at }))
  element.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1, ...at }))
}

function key(key: string, target: Element = document.activeElement ?? document.body) {
  target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
}

/** The click Enter sends to a focused button. */
function keyClick(element: Element = document.activeElement ?? document.body) {
  element.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 0 }))
}

function menuOf(trigger: Element) {
  let found = document.getElementById(trigger.getAttribute('aria-controls') ?? '')
  assert.ok(found, 'no menu')
  return found
}

function item(trigger: Element, name: string) {
  let found = [...menuOf(trigger).querySelectorAll<HTMLElement>('[role="menuitemradio"]')].find(
    (element) => element.textContent?.trim() === name,
  )
  assert.ok(found, `no item ${name}`)
  return found
}

function hidden(container: ParentNode) {
  return container.querySelector<HTMLInputElement>('input[type="hidden"][name="model"]')?.value
}

const providers = [
  {
    name: 'OpenAI',
    models: [
      { id: 'gpt-5', name: 'GPT-5' },
      { id: 'gpt-5-mini', name: 'GPT-5 mini', disabled: true },
    ],
  },
  { name: 'Anthropic', models: [{ id: 'claude-sonnet-4-5', name: 'Claude Sonnet 4.5' }] },
]

interface PickerProps {
  children?: RemixNode
  /** Whether the menu is disabled, through its menu.Context. */
  disabled?: boolean
  /** Whether a listener on the form around the menu refuses each proposed choice. */
  refuse?: boolean
  picked?: string[]
}

/** The caller's side of a model menu: the choice it holds, its menu of choices and a hidden input for the form. */
function Picker(handle: Handle<PickerProps>) {
  let model = 'gpt-5'

  return () => (
    <form
      mix={onMenuValueChange((event) => {
        if (handle.props.refuse) event.preventDefault()
      })}
    >
      <menu.Context disabled={handle.props.disabled}>
        {handle.props.children}
        <div
          mix={[
            menu.content(),
            onMenuValueChange((event) => {
              handle.props.picked?.push(event.value)
              // A listener further out can still cancel the change, so take it once the event is over.
              queueMicrotask(() => {
                if (event.defaultPrevented) return
                model = event.value
                void handle.update()
              })
            }),
          ]}
        >
          {providers.map((provider, index) => [
            index > 0 ? <div key={`separator-${provider.name}`} role="separator" mix={menu.separator()} /> : null,
            <menu.RadioContext key={provider.name} value={model}>
              <div mix={menu.radioGroup()}>
                <div mix={menu.label()}>{provider.name}</div>
                {provider.models.map((option) => (
                  <button
                    key={option.id}
                    disabled={'disabled' in option}
                    mix={menu.radioItem({ value: option.id, closeOnClick: true })}
                  >
                    {option.name}
                  </button>
                ))}
              </div>
            </menu.RadioContext>,
          ])}
        </div>
      </menu.Context>
      <input type="hidden" name="model" value={model} />
    </form>
  )
}

const trigger = (
  <button mix={modelSelector.trigger()}>
    <span mix={modelSelector.value()}>
      <span mix={modelSelector.label({ hidden: true })}>Model: </span>
      GPT-5
    </span>
  </button>
)

describe('modelSelector on plain elements', () => {
  it("hydrates the server's disabled button in place, and lets someone pick once it runs", async (t) => {
    let picked: string[] = []
    let mount = await mountMixins<HTMLButtonElement>(t, trigger, {
      within: (element) => <Picker picked={picked}>{element}</Picker>,
      server: true,
    })
    let button = mount.container.querySelector('button')!
    await settle()

    assert.equal(mount.element, button, 'hydrated in place')
    assert.equal(mount.element.disabled, false)
    assert.equal(mount.element.getAttribute('aria-expanded'), 'false')

    await mount.act(() => press(mount.element))
    await settle()
    assert.ok(menuOf(mount.element).matches(':popover-open'))

    await mount.act(() => press(item(mount.element, 'Claude Sonnet 4.5')))
    await settle()
    assert.deepEqual(picked, ['claude-sonnet-4-5'])
    assert.equal(hidden(mount.container), 'claude-sonnet-4-5')
    assert.equal(item(mount.element, 'Claude Sonnet 4.5').getAttribute('aria-checked'), 'true')
    assert.equal(item(mount.element, 'GPT-5').getAttribute('aria-checked'), 'false')
    assert.ok(!menuOf(mount.element).matches(':popover-open'))
    assert.equal(document.activeElement, mount.element, 'focus back on the button')
  })

  it('opens from the keyboard, passes the provider labels, picks no disabled model, and picks with Enter', async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(t, trigger, { within: (element) => <Picker>{element}</Picker> })
    await settle()

    mount.element.focus()
    await mount.act(() => key('ArrowDown', mount.element))
    await settle()
    assert.equal(document.activeElement?.textContent, 'GPT-5')

    await mount.act(() => key('ArrowDown'))
    await settle()
    assert.equal(document.activeElement?.getAttribute('aria-disabled'), 'true', 'the keys reach the disabled model')
    await mount.act(() => keyClick())
    await settle()
    assert.equal(hidden(mount.container), 'gpt-5', 'and pick nothing there')

    await mount.act(() => key('ArrowDown'))
    await settle()
    assert.equal(document.activeElement?.textContent, 'Claude Sonnet 4.5', 'past the label')

    await mount.act(() => keyClick())
    await settle()
    assert.equal(hidden(mount.container), 'claude-sonnet-4-5')
    assert.equal(document.activeElement, mount.element)
  })

  it('keeps the current choice and the open menu when a listener around the menu refuses the change', async (t) => {
    let picked: string[] = []
    let mount = await mountMixins<HTMLButtonElement>(t, trigger, {
      within: (element) => (
        <Picker refuse picked={picked}>
          {element}
        </Picker>
      ),
    })
    await settle()

    await mount.act(() => press(mount.element))
    await settle()
    await mount.act(() => press(item(mount.element, 'Claude Sonnet 4.5')))
    await settle()

    assert.deepEqual(picked, ['claude-sonnet-4-5'])
    assert.equal(hidden(mount.container), 'gpt-5')
    assert.equal(item(mount.element, 'GPT-5').getAttribute('aria-checked'), 'true')
    assert.equal(item(mount.element, 'Claude Sonnet 4.5').getAttribute('aria-checked'), 'false')
    assert.ok(menuOf(mount.element).matches(':popover-open'))
  })

  it('stays disabled once it runs while you disable the button or its menu', async (t) => {
    let own = await mountMixins<HTMLButtonElement>(
      t,
      <button disabled mix={modelSelector.trigger()}>
        GPT-5
      </button>,
      { within: (element) => <Picker>{element}</Picker> },
    )
    let context = await mountMixins<HTMLButtonElement>(t, trigger, {
      within: (element) => <Picker disabled>{element}</Picker>,
    })
    await settle()

    assert.equal(own.element.disabled, true)
    assert.equal(context.element.disabled, true)
    await own.act(() => press(own.element))
    await settle()
    assert.ok(!menuOf(own.element).matches(':popover-open'))

    await own.update({ element: <button mix={modelSelector.trigger()}>GPT-5</button> })
    assert.equal(own.element.disabled, false, 'enabled once you stop disabling it')
  })

  it('keeps its text within a narrow line, wrapping between words', async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(t, trigger, {
      within: (element) => (
        <div mix={css({ width: '4rem' })}>
          <Picker>{element}</Picker>
        </div>
      ),
    })
    await settle()

    let line = mount.element.closest('form')!.getBoundingClientRect()
    assert.ok(mount.element.getBoundingClientRect().width <= line.width + 0.5)
    let value = mount.element.querySelector('span')!
    assert.equal(getComputedStyle(value).overflowWrap, 'break-word')
    let label = value.querySelector('span')!
    assert.equal(label.getBoundingClientRect().width <= 1, true, 'the Model label is said, not shown')
  })

  it('leaves the button when it unmounts, and the menu closes with it', async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(t, trigger, { within: (element) => <Picker>{element}</Picker> })
    await settle()
    await mount.act(() => press(mount.element))
    await settle()
    let content = menuOf(mount.element)
    assert.ok(content.matches(':popover-open'))

    await mount.unmount()
    await settle()
    assert.equal(mount.container.querySelector('button[aria-haspopup="menu"]'), null)
    assert.ok(!content.matches(':popover-open'))
  })
})
