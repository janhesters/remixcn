import { renderToString } from 'remix/component/server'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { MenuValueChangeEvent } from '../ui/dropdown-menu.tsx'
import { ModelSelectorExample } from './model-selector.tsx'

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

/** The menu `trigger` opens: once the example runs, menus render in the body (#826), where its aria-controls names it. */
function menuOf(trigger: Element) {
  return document.getElementById(trigger.getAttribute('aria-controls') ?? '')
}

function trigger(container: ParentNode, index: number) {
  let found = container.querySelectorAll<HTMLButtonElement>('[aria-haspopup="menu"]')[index]
  assert.ok(found, 'no menu')
  return found
}

function item(container: ParentNode, name: string) {
  let menus = [...container.querySelectorAll('[aria-haspopup="menu"]')].map(menuOf)
  let items = menus.flatMap((menu) => [...(menu?.querySelectorAll<HTMLElement>('[role="menuitemradio"]') ?? [])])
  let found = items.find((element) => element.textContent?.trim() === name)
  assert.ok(found, `no item ${name}`)
  return found
}

function hidden(container: ParentNode, name: string) {
  return container.querySelector<HTMLInputElement>(`input[type="hidden"][name="${name}"]`)?.value
}

describe('ModelSelectorExample in the browser', () => {
  it("hydrates the server's disabled buttons in place, then shows, keeps and sends each pick", async (t) => {
    let node = <ModelSelectorExample />
    let container = document.createElement('div')
    container.innerHTML = (await renderToString(node)).replace(/<head>[\s\S]*?<\/head>/, '')
    document.body.append(container)
    let model = trigger(container, 0)
    assert.ok(model.disabled)

    let { act, cleanup } = render(node, { container })
    t.after(() => {
      cleanup()
      container.remove()
    })
    await act(() => settle())
    assert.equal(trigger(container, 0), model, 'hydrated in place')
    assert.ok(!model.disabled)

    await act(() => press(model))
    await act(() => settle())
    await act(() => press(item(container, 'Claude Haiku 4.5')))
    await act(() => settle())
    assert.equal(model.textContent, 'Model: Claude Haiku 4.5')
    assert.equal(hidden(container, 'model'), 'claude-haiku-4-5')
    assert.equal(document.activeElement, model)

    let effort = trigger(container, 1)
    await act(() => press(effort))
    await act(() => settle())
    await act(() => press(item(container, 'High')))
    await act(() => settle())
    assert.equal(effort.textContent, 'Effort High')
    assert.equal(hidden(container, 'effort'), 'high')
    assert.equal(hidden(container, 'model'), 'claude-haiku-4-5', 'the menus keep their choices apart')

    container.querySelector('textarea')!.value = 'Rename the button'
    await act(() => container.querySelector<HTMLButtonElement>('button[type="submit"]')!.click())
    await act(() => settle())
    assert.equal(
      container.querySelector('[role="status"]')?.textContent,
      'Sent “Rename the button” to Claude Haiku 4.5 with High effort.',
    )
    assert.equal(model.textContent, 'Model: Claude Haiku 4.5', 'a sent message keeps the choices')
  })

  it('keeps the shown, checked and sent choices when a listener around the form cancels each change', async (t) => {
    let { container, act, cleanup } = render(<ModelSelectorExample />)
    t.after(cleanup)
    let refused: string[] = []
    container.addEventListener(MenuValueChangeEvent.type, (event) => {
      event.preventDefault()
      refused.push((event as MenuValueChangeEvent).value)
    })
    await act(() => settle())

    let menus = [
      { index: 0, pick: 'Claude Haiku 4.5', kept: 'GPT-5', text: 'Model: GPT-5' },
      { index: 1, pick: 'High', kept: 'Medium', text: 'Effort Medium' },
    ]
    for (let { index, pick, kept, text } of menus) {
      let button = trigger(container, index)
      await act(() => press(button))
      await act(() => settle())
      await act(() => press(item(container, pick)))
      await act(() => settle())
      assert.equal(button.textContent, text)
      assert.equal(item(container, pick).getAttribute('aria-checked'), 'false')
      assert.equal(item(container, kept).getAttribute('aria-checked'), 'true')
      assert.ok(menuOf(button)?.matches(':popover-open'), 'the menu stays open')
    }
    assert.deepEqual(refused, ['claude-haiku-4-5', 'high'])

    container.querySelector('textarea')!.value = 'Rename the button'
    await act(() => container.querySelector<HTMLButtonElement>('button[type="submit"]')!.click())
    await act(() => settle())
    assert.equal(
      container.querySelector('[role="status"]')?.textContent,
      'Sent “Rename the button” to GPT-5 with Medium effort.',
    )
  })
})
