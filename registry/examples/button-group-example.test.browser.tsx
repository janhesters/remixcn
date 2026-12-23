import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { ButtonGroupInputGroup, ButtonGroupNested, ButtonGroupSelect } from './button-group-example.tsx'

/** Renders an example as wide as a phone's preview. Browser tests run without theme.css, so its spacing is set here. */
function mount(t: TestContext, node: RemixNode, width: string) {
  let container = document.createElement('div')
  container.style.cssText = `--spacing: 0.25rem; width: ${width}; line-height: 1.5`
  document.body.append(container)
  let result = render(node, { container })
  t.after(result.cleanup)
  return container
}

describe('Button Group examples with a field, on a phone', () => {
  for (let [title, Example, name] of [
    ['Nested', ButtonGroupNested, 'Add'],
    ['Input Group', ButtonGroupInputGroup, 'Add'],
    ['Select', ButtonGroupSelect, 'Send'],
  ] as const) {
    it(`keep the ${title} example's field and button on one row, and wrap once the field gets too narrow`, async (t) => {
      let tops = (container: HTMLElement) =>
        [
          container.querySelector('input:not([type="hidden"])')!,
          container.querySelector(`[aria-label="${name}"]`)!,
        ].map((element) => element.getBoundingClientRect())

      let [field, action] = tops(mount(t, <Example />, '15rem')) as [DOMRect, DOMRect]
      assert.ok(field.top < action.bottom && action.top < field.bottom, 'they share a row at 240px')

      ;[field, action] = tops(mount(t, <Example />, '10rem')) as [DOMRect, DOMRect]
      assert.ok(field.top >= action.bottom || action.top >= field.bottom, 'they wrap at 160px')
    })
  }
})
