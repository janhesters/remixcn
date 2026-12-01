import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { TableWithActions } from './table-example.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(<div style={{ '--spacing': '4px' }}>{node}</div>)
  t.after(result.cleanup)
  return result
}

const frames = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)))

async function deleteFromKeyboard(container: HTMLElement, name: string) {
  let trigger = container.querySelector<HTMLButtonElement>(`button[aria-label="Actions for ${name}"]`)
  assert.ok(trigger, `no actions for ${name}`)
  trigger.focus()
  // Enter on a button clicks it without a pointer.
  trigger.click()
  await frames()
  let content = document.getElementById(trigger.getAttribute('aria-controls') ?? '')!
  let item = [...content.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')].find(
    (element) => element.textContent?.trim() === 'Delete',
  )!
  item.focus()
  item.click()
  await frames()
  await frames()
}

describe('Table examples in the browser', () => {
  it('With Actions keeps focus in the table as each product is deleted, the last one included', async (t) => {
    let { container } = mount(t, <TableWithActions />)
    await frames()
    let status = () => container.querySelector('[data-slot="table-actions-status"]')!.textContent

    for (let name of ['Wireless mouse', 'Mechanical keyboard', 'USB-C hub']) {
      await deleteFromKeyboard(container, name)
      assert.equal(status(), `Deleted ${name}.`)
      assert.ok(container.contains(document.activeElement), `focus is on ${document.activeElement?.outerHTML}`)
    }

    let empty = container.querySelector('[data-slot="table-actions-empty"] td')
    assert.equal(empty?.textContent, 'No products.')
    assert.equal(document.activeElement, empty)
  })
})
