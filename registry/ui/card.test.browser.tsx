import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './card.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

function box(container: HTMLElement, slot: string) {
  return container.querySelector(`[data-slot="${slot}"]`)!.getBoundingClientRect()
}

describe('Card in the browser', () => {
  it('puts the action in the end column, beside the title and the description', async (t) => {
    let { container } = mount(
      t,
      <div style={{ width: '320px', '--spacing': '4px' }}>
        <Card>
          <CardHeader>
            <CardTitle>Send a reminder</CardTitle>
            <CardDescription>Acme Labs gets an email with a link to pay.</CardDescription>
            <CardAction>
              <button type="button">Preview</button>
            </CardAction>
          </CardHeader>
        </Card>
      </div>,
    )
    let title = box(container, 'card-title')
    let description = box(container, 'card-description')
    let action = box(container, 'card-action')

    assert.ok(action.left >= title.right, `action at ${action.left}, title ends at ${title.right}`)
    assert.ok(action.left >= description.right)
    assert.equal(Math.round(action.top), Math.round(title.top))
    assert.equal(Math.round(box(container, 'card-header').right - action.right), 16)
  })

  it('spaces its parts by 1rem, or 0.75rem when small, and lays the footer along its bottom edge', async (t) => {
    let { container } = mount(
      t,
      <div style={{ width: '320px', '--spacing': '4px' }}>
        {(['default', 'sm'] as const).map((size) => (
          <Card key={size} size={size} data-test={size}>
            <CardHeader>
              <CardTitle>Scheduled reports</CardTitle>
            </CardHeader>
            <CardContent>Weekly snapshots.</CardContent>
            <CardFooter>
              <button type="button">Set up</button>
            </CardFooter>
          </Card>
        ))}
      </div>,
    )

    for (let [size, spacing] of [
      ['default', 16],
      ['sm', 12],
    ] as const) {
      let card = container.querySelector(`[data-test="${size}"]`)!
      let part = (slot: string) => card.querySelector(`[data-slot="${slot}"]`)!.getBoundingClientRect()
      let outer = card.getBoundingClientRect()
      let border = card.clientTop

      assert.equal(Math.round(part('card-header').top - outer.top - border), spacing, `${size} top`)
      assert.equal(Math.round(part('card-content').top - part('card-header').bottom), spacing, `${size} gap`)
      assert.equal(Math.round(outer.bottom - border - part('card-footer').bottom), 0, `${size} footer at the edge`)
      let button = card.querySelector('button')!.getBoundingClientRect()
      assert.equal(Math.round(button.left - part('card-footer').left), spacing, `${size} footer padding`)
    }
  })
})
