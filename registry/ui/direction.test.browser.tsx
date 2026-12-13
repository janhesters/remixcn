import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { directionOf as stylesDirectionOf } from '#remixcn/lib/styles.ts'
import { DirectionNested, DirectionSwitch } from '../examples/direction-example.tsx'
import { directionOf } from './direction.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

/** Waits until the check holds, reading it every 10ms, and fails after 5 seconds. */
async function until(check: () => boolean, what: string) {
  let end = performance.now() + 5_000
  while (!check()) {
    if (performance.now() > end) throw new Error(`Timed out: ${what}`)
    await new Promise((resolve) => setTimeout(resolve, 10))
  }
}

/** Each breadcrumb chevron's turn: -90deg points right, onward in left-to-right text, and 90deg left. */
function separators(container: HTMLElement) {
  return [...container.querySelectorAll('[data-slot="breadcrumb-separator"]')].map(
    (separator) => getComputedStyle(separator, '::after').rotate,
  )
}

describe('Direction in the browser', () => {
  it('passes on the one browser reader of the shared styles', () => {
    assert.equal(directionOf, stylesDirectionOf)
  })

  it('gives nested authored subtrees their own direction, which directionOf and :dir() read', (t) => {
    let { container } = mount(t, <DirectionNested />)
    let [arabic, english] = [...container.querySelectorAll('[data-slot="card-title"]')]

    assert.deepEqual([directionOf(arabic!), directionOf(english!)], ['rtl', 'ltr'])
    assert.deepEqual(
      [arabic!.closest('[lang]')?.getAttribute('lang'), english!.closest('[lang]')?.getAttribute('lang')],
      ['ar', 'en'],
    )
    assert.deepEqual(separators(container), ['90deg', '90deg', '-90deg', '-90deg'])
  })

  it('switches the locale, dir and lang together, and reads the new direction after it renders', async (t) => {
    let { container, act } = mount(t, <DirectionSwitch />)
    let button = container.querySelector('button')!
    let title = () => container.querySelector('[data-slot="card-title"]')!
    let status = container.querySelector('[role="status"]')!
    assert.deepEqual([directionOf(title()), title().textContent, status.textContent], ['ltr', 'Invoice INV-0042', ''])

    await act(() => button.click())

    assert.deepEqual([directionOf(title()), title().textContent], ['rtl', 'الفاتورة INV-0042'])
    assert.equal(title().closest('[lang]')?.getAttribute('lang'), 'ar')
    assert.equal(button.getAttribute('aria-pressed'), 'true')
    assert.equal(separators(container)[0], '90deg')
    // The switch reads the direction once its new dir has rendered, then shows it.
    await until(() => status.textContent === 'directionOf() reads rtl', 'the status names rtl')

    await act(() => button.click())
    await until(() => status.textContent === 'directionOf() reads ltr', 'the status names ltr')

    assert.deepEqual(
      [directionOf(title()), title().textContent, status.textContent],
      ['ltr', 'Invoice INV-0042', 'directionOf() reads ltr'],
    )
  })
})
