import { css } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { getOpenLayers } from '#remixcn/lib/layer.ts'
import { mountMixins } from '../../test/mixin-mount.tsx'
import { dialog } from './dialog.tsx'
import { sheet } from './sheet.tsx'
import type { SheetSide } from './sheet.tsx'

// Browser tests run without theme.css, so the tokens the layout reads are set here.
const tokens = css({ '--spacing': '0.25rem', '--radius-md': '0.25rem', '--text-sm': '0.875rem' })

function mount(t: TestContext, node: RemixNode) {
  let result = render(<div mix={tokens}>{node}</div>)
  t.after(() => {
    result.cleanup()
    for (let layer of getOpenLayers(document)) layer.release()
  })
  return result
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

function button(name: string, root: ParentNode = document) {
  let found = [...root.querySelectorAll('button')].find((element) => element.textContent?.trim() === name)
  assert.ok(found instanceof HTMLButtonElement, `no button named ${name}`)
  return found
}

const sides: SheetSide[] = ['top', 'right', 'bottom', 'left']

function FiltersSheet(side: SheetSide, paragraphs: number) {
  return (
    <dialog.Context>
      <button mix={dialog.trigger()}>Filters</button>
      <dialog mix={sheet.content({ side })}>
        <div mix={sheet.header()}>
          <h2 mix={dialog.title()}>Filter invoices</h2>
          <p mix={dialog.description()}>Show only the invoices you need.</p>
        </div>
        {Array.from({ length: paragraphs }, (_, index) => (
          <p key={index}>Invoice note {index + 1}: paid on time, reminder sent once, archived after a year.</p>
        ))}
        <div mix={sheet.footer()}>
          <button mix={dialog.close()}>Done</button>
        </div>
        <button mix={sheet.close()}>Close</button>
      </dialog>
    </dialog.Context>
  )
}

describe('Sheet in the browser', () => {
  for (let side of sides) {
    it(`opens as a modal dialog on the ${side} edge, named by its title`, async (t) => {
      let { $, act } = mount(t, FiltersSheet(side, 1))
      let dialog = $('dialog') as HTMLDialogElement

      await act(() => button('Filters').click())
      await nextFrame()
      assert.ok(dialog.matches(':modal'))
      let rect = dialog.getBoundingClientRect()
      let edges = { top: rect.top, left: rect.left, bottom: innerHeight - rect.bottom, right: innerWidth - rect.right }
      assert.ok(Math.abs(edges[side]) < 1, `touches the ${side} edge: ${JSON.stringify(edges)}`)
      assert.equal(document.getElementById(dialog.getAttribute('aria-labelledby')!)?.textContent, 'Filter invoices')

      await act(() => button('Done').click())
      assert.equal(dialog.open, false)
    })
  }

  for (let side of sides) {
    it(`keeps the close button in view and the name in place while long content scrolls, on the ${side} edge`, async (t) => {
      let { $, act } = mount(t, FiltersSheet(side, 60))
      let dialog = $('dialog') as HTMLDialogElement

      await act(() => button('Filters').click())
      await nextFrame()
      assert.ok(dialog.scrollHeight > dialog.clientHeight, 'the content is longer than the sheet')
      let labelledBy = dialog.getAttribute('aria-labelledby')

      dialog.scrollTop = dialog.scrollHeight
      await nextFrame()
      let close = button('Close', dialog)
      let sheet = dialog.getBoundingClientRect()
      let corner = close.getBoundingClientRect()
      assert.ok(
        corner.top >= sheet.top && corner.bottom <= sheet.bottom,
        `the close button stays inside the visible sheet: ${corner.top}–${corner.bottom} in ${sheet.top}–${sheet.bottom}`,
      )
      let hit = document.elementFromPoint(corner.left + corner.width / 2, corner.top + corner.height / 2)
      assert.ok(close.contains(hit), 'nothing covers the close button')
      assert.equal(dialog.getAttribute('aria-labelledby'), labelledBy)

      await act(() => close.click())
      assert.equal(dialog.open, false)
    })
  }

  it('slides from its edge and fades as it opens', async (t) => {
    let { $, act } = mount(t, FiltersSheet('left', 1))
    let dialog = $('dialog') as HTMLDialogElement

    await act(() => button('Filters').click())
    let style = getComputedStyle(dialog)
    assert.ok(style.transitionProperty.includes('translate'), style.transitionProperty)
    assert.ok(style.transitionProperty.includes('opacity'), style.transitionProperty)
  })
})

describe('Sheet mixins on plain elements', () => {
  let within = (element: RemixNode) => <dialog.Context>{element}</dialog.Context>

  it('makes a plain dialog the sheet on its side, and moves it when the side changes', async (t) => {
    let mounted = await mountMixins<HTMLDialogElement>(
      t,
      <dialog mix={sheet.content({ side: 'left' })}>
        <h2 mix={dialog.title()}>Filters</h2>
      </dialog>,
      { within, server: true },
    )
    let { element } = mounted

    assert.equal(element.dataset.slot, 'sheet-content')
    assert.equal(element.dataset.side, 'left')
    assert.equal(element.hasAttribute('data-server-rendered'), false, 'the browser took it over')
    assert.equal(getComputedStyle(element).position, 'fixed')

    await mounted.update({
      element: (
        <dialog mix={sheet.content({ side: 'bottom' })}>
          <h2 mix={dialog.title()}>Filters</h2>
        </dialog>
      ),
    })
    assert.equal(mounted.element.dataset.side, 'bottom')
    assert.equal(getComputedStyle(mounted.element).insetBlockEnd, '0px')
  })

  it('makes a plain button the sticky corner close button, and a plain one again once removed', async (t) => {
    let mounted = await mountMixins<HTMLButtonElement>(t, <button mix={sheet.close()}>Close</button>, {
      within,
      server: true,
    })

    assert.equal(mounted.element.getAttribute('command'), 'close')
    assert.ok(mounted.element.hasAttribute('data-corner'))
    assert.equal(getComputedStyle(mounted.element).position, 'sticky')

    await mounted.update({ element: <button>Close</button> })
    assert.equal(mounted.element.hasAttribute('command'), false)
    assert.equal(getComputedStyle(mounted.element).position, 'static')
  })

  it('gives plain elements the header and footer looks, and only the first line leaves room for the close button', async (t) => {
    let mounted = await mountMixins<HTMLDivElement>(
      t,
      <div mix={sheet.header()}>
        <h2 mix={dialog.title()}>Filters</h2>
        <p mix={dialog.description()}>Show only the invoices you need.</p>
      </div>,
      {
        within: (element) => (
          <div mix={tokens}>
            <dialog.Context>
              <dialog open mix={sheet.content()}>
                {element}
                <div mix={sheet.footer()} />
                <button mix={sheet.close()}>Close</button>
              </dialog>
            </dialog.Context>
          </div>
        ),
      },
    )
    let { element } = mounted

    assert.equal(element.dataset.slot, 'sheet-header')
    assert.equal(getComputedStyle(element).padding, '16px')
    let room = element.clientWidth - 32
    assert.equal(element.querySelector('h2')!.offsetWidth, room - 32, 'the title wraps before the close button')
    assert.equal(element.querySelector('p')!.offsetWidth, room, 'the description takes the whole width')
    assert.equal(getComputedStyle(document.querySelector('[data-slot="sheet-footer"]')!).display, 'flex')
  })
})
