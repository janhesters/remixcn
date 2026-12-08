import type { Handle, RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { ModelEffortSelector, ModelSelector, exampleProviders } from './model-selector.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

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

function parts(container: ParentNode, index = 0) {
  let trigger = container.querySelectorAll<HTMLElement>('[aria-haspopup="menu"]')[index]
  let content = trigger && menuOf(trigger)
  assert.ok(trigger && content, 'no menu')
  return { trigger, content }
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

describe('Model Selector in the browser', () => {
  it('lets someone choose once it runs, after showing the starting choice disabled', async (t) => {
    let node = <ModelSelector providers={exampleProviders} name="model" defaultValue="gpt-5-mini" />
    let container = document.createElement('div')
    container.innerHTML = (await renderToString(node)).replace(/<head>[\s\S]*?<\/head>/, '')
    document.body.append(container)
    let { trigger } = parts(container)
    assert.ok((trigger as HTMLButtonElement).disabled)
    assert.equal(hidden(container, 'model'), 'gpt-5-mini')

    let { act, cleanup } = render(node, { container })
    t.after(() => {
      cleanup()
      container.remove()
    })
    await act(() => settle())

    assert.equal(parts(container).trigger, trigger, 'hydrated in place')
    assert.ok(!(trigger as HTMLButtonElement).disabled)
    await act(() => press(trigger))
    await act(() => settle())
    await act(() => press(item(container, 'GPT-5')))
    await act(() => settle())
    assert.equal(hidden(container, 'model'), 'gpt-5')
  })

  it('stays disabled once it runs while you disable it', async (t) => {
    let { container, act } = mount(t, <ModelSelector providers={exampleProviders} disabled />)
    await act(() => settle())

    assert.ok((parts(container).trigger as HTMLButtonElement).disabled)
  })

  it('shows and sends the model someone picks, tells you, and returns focus to its button', async (t) => {
    let picked: string[] = []
    let { container, act } = mount(
      t,
      <form>
        <ModelSelector providers={exampleProviders} name="model" onValueChange={(id) => void picked.push(id)} />
      </form>,
    )
    await act(() => settle())
    let { trigger, content } = parts(container)

    await act(() => press(trigger))
    await act(() => settle())
    assert.ok(content.matches(':popover-open'))
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')

    await act(() => press(item(container, 'Claude Haiku 4.5')))
    await act(() => settle())

    assert.deepEqual(picked, ['claude-haiku-4-5'])
    assert.equal(trigger.textContent, 'Model: Claude Haiku 4.5')
    assert.equal(hidden(container, 'model'), 'claude-haiku-4-5')
    assert.equal(new FormData(container.querySelector('form')!).get('model'), 'claude-haiku-4-5')
    assert.ok(!content.matches(':popover-open'))
    assert.equal(document.activeElement, trigger)
    assert.equal(item(container, 'Claude Haiku 4.5').getAttribute('aria-checked'), 'true')
    assert.equal(item(container, 'GPT-5').getAttribute('aria-checked'), 'false')
  })

  it('keeps the value you control until you change it', async (t) => {
    let asked: string[] = []
    let accept = false
    function Owner(handle: Handle) {
      let model = 'gpt-5'
      return () => (
        <ModelSelector
          providers={exampleProviders}
          name="model"
          value={model}
          onValueChange={(id) => {
            asked.push(id)
            if (!accept) return
            model = id
            void handle.update()
          }}
        />
      )
    }
    let { container, act } = mount(t, <Owner />)
    await act(() => settle())
    let { trigger } = parts(container)

    await act(() => press(trigger))
    await act(() => settle())
    await act(() => press(item(container, 'GPT-5 mini')))
    await act(() => settle())
    assert.deepEqual(asked, ['gpt-5-mini'])
    assert.equal(trigger.textContent, 'Model: GPT-5')
    assert.equal(hidden(container, 'model'), 'gpt-5')

    accept = true
    await act(() => press(trigger))
    await act(() => settle())
    await act(() => press(item(container, 'GPT-5 mini')))
    await act(() => settle())
    assert.equal(trigger.textContent, 'Model: GPT-5 mini')
    assert.equal(hidden(container, 'model'), 'gpt-5-mini')
  })

  it('keeps the model and the effort apart in two menus side by side', async (t) => {
    let { container, act } = mount(
      t,
      <div>
        <ModelSelector providers={exampleProviders} name="model" />
        <ModelEffortSelector name="effort" defaultValue="medium" />
      </div>,
    )
    await act(() => settle())
    let effort = parts(container, 1)

    await act(() => press(effort.trigger))
    await act(() => settle())
    await act(() => press(item(container, 'High')))
    await act(() => settle())

    assert.equal(effort.trigger.textContent, 'Effort High')
    assert.equal(hidden(container, 'effort'), 'high')
    assert.equal(hidden(container, 'model'), 'gpt-5')
    assert.equal(parts(container, 0).trigger.textContent, 'Model: GPT-5')
  })
})
