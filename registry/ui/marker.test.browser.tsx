import { css } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'

import { marker } from './marker.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

// Browser tests run without theme.css, so the container sets the tokens they measure.
const tokens = {
  width: '320px',
  '--spacing': '4px',
  '--text-sm': '14px',
  '--text-sm--line-height': '20px',
  '--border': 'rgb(200, 200, 200)',
  '--muted-foreground': 'rgb(100, 100, 100)',
  '--foreground': 'rgb(10, 10, 10)',
}

function slot(container: HTMLElement, name: string) {
  return container.querySelector(`[data-slot="${name}"]`) as HTMLElement
}

// Remix orders each css() rule by where the page first renders it, and keeps a
// rule it adopted from the server's HTML for the whole document, so this runs
// before any other test renders the look.
const shared = css({ color: 'rgb(1, 2, 3)' })

describe('marker() after a shared css() rendered first', () => {
  it('keeps its look over that rule, and gives way to the style attribute', async (t) => {
    rootTokens(t)
    let mounted = await mountMixins(
      t,
      <div mix={[marker(), shared]}>
        <span mix={marker.content()}>Restored</span>
      </div>,
      {
        within: (element) => (
          <>
            <p mix={shared}>Earlier note</p>
            {element}
            <div data-test="styled" style={{ color: 'rgb(1, 2, 3)' }} mix={marker()}>
              <span mix={marker.content()}>Invoice sent</span>
            </div>
          </>
        ),
        server: true,
      },
    )
    let styled = mounted.container.querySelector<HTMLElement>('[data-test="styled"]')!

    assert.equal(getComputedStyle(mounted.element).color, 'rgb(100, 100, 100)')
    assert.equal(getComputedStyle(styled).color, 'rgb(1, 2, 3)')
  })
})

describe('marker() in the browser', () => {
  it('draws a separator as two border lines around a centered label that wraps on a narrow screen', async (t) => {
    let label = 'Yesterday, after the release candidate shipped to every workspace'
    let { container } = mount(
      t,
      <div style={tokens}>
        <div mix={marker({ variant: 'separator' })}>
          <span mix={marker.content()}>{label}</span>
        </div>
      </div>,
    )
    let row = slot(container, 'marker')
    let content = slot(container, 'marker-content')
    let before = getComputedStyle(row, '::before')
    let after = getComputedStyle(row, '::after')

    for (let line of [before, after]) {
      assert.equal(line.borderTopWidth, '1px')
      assert.equal(line.borderTopColor, 'rgb(200, 200, 200)')
      // Each line keeps 1rem, so it stays visible beside a label that wraps.
      assert.ok(parseFloat(line.width) >= 16, `a line is ${line.width} wide`)
    }
    assert.equal(getComputedStyle(content).textAlign, 'center')
    assert.ok(content.getBoundingClientRect().height > 20, 'the label wraps')
    assert.ok(row.scrollWidth <= 320, `the marker is ${row.scrollWidth}px wide`)
  })

  it('draws the border variant under the row, and keeps the icon at 1rem beside wrapping text', async (t) => {
    let { container } = mount(
      t,
      <div style={tokens}>
        <div mix={marker({ variant: 'border' })}>
          <span mix={marker.icon()}>
            <svg viewBox="0 0 24 24" />
          </span>
          <span mix={marker.content()}>
            {'registry/examples/a-very-long-file-name-without-spaces-that-must-break.tsx'}
          </span>
        </div>
      </div>,
    )
    let row = slot(container, 'marker')
    let icon = slot(container, 'marker-icon').getBoundingClientRect()

    assert.equal(getComputedStyle(row).borderBottomWidth, '1px')
    assert.equal(getComputedStyle(row).paddingBottom, '8px')
    assert.equal(Math.round(icon.width), 16)
    assert.ok(row.scrollWidth <= 320)
  })

  it('underlines a link marker and drops the native box of a button marker', async (t) => {
    let { container } = mount(
      t,
      <div style={tokens}>
        <a href="#files" mix={marker()}>
          <span mix={marker.content()}>View the files</span>
        </a>
        <button type="button" mix={marker()}>
          <span mix={marker.content()}>Show the steps</span>
        </button>
      </div>,
    )
    let link = getComputedStyle(container.querySelector('a')!)
    let button = getComputedStyle(container.querySelector('button')!)

    assert.match(link.textDecorationLine, /underline/)
    assert.equal(link.color, 'rgb(100, 100, 100)')
    assert.equal(button.borderTopWidth, '0px')
    assert.equal(button.backgroundColor, 'rgba(0, 0, 0, 0)')
    assert.equal(button.cursor, 'pointer')
    assert.equal(button.textAlign, 'start')
  })
})

// The tokens the mixins read, on the plain elements mountMixins puts in the body.
function rootTokens(t: TestContext) {
  let root = document.documentElement.style
  for (let [name, value] of Object.entries(tokens)) if (name.startsWith('--')) root.setProperty(name, value)
  t.after(() => {
    for (let name of Object.keys(tokens)) if (name.startsWith('--')) root.removeProperty(name)
  })
}

describe('marker() on plain elements', () => {
  it("hydrates the server's status row in place, with a hidden icon and its text as the name", async (t) => {
    rootTokens(t)
    let mounted = await mountMixins(
      t,
      <div role="status" mix={marker()}>
        <span mix={marker.icon()}>
          <svg viewBox="0 0 24 24" />
        </span>
        <span mix={marker.content()}>Restored</span>
      </div>,
      { server: true },
    )
    let row = mounted.element

    assert.equal(mounted.container.querySelectorAll('[data-slot="marker"]').length, 1, 'one marker after hydration')
    assert.equal(row.getAttribute('role'), 'status')
    assert.equal(row.dataset.variant, 'default')
    assert.equal(getComputedStyle(row).display, 'flex')
    assert.equal(getComputedStyle(row).color, 'rgb(100, 100, 100)')
    assert.equal(row.querySelector('[data-slot="marker-icon"]')!.getAttribute('aria-hidden'), 'true')
    assert.equal(row.textContent, 'Restored')
  })

  it('follows a changed variant and role, and drops them when it leaves', async (t) => {
    rootTokens(t)
    let mounted = await mountMixins(
      t,
      <div mix={marker()}>
        <span mix={marker.content()}>Thinking</span>
      </div>,
    )
    assert.equal(getComputedStyle(mounted.element).borderBottomWidth, '0px')

    await mounted.update({
      element: (
        <div role="status" mix={marker({ variant: 'border' })}>
          <span mix={marker.content()}>Done</span>
        </div>
      ),
    })
    assert.equal(mounted.element.dataset.variant, 'border')
    assert.equal(mounted.element.getAttribute('role'), 'status')
    assert.equal(getComputedStyle(mounted.element).borderBottomWidth, '1px')
    assert.equal(mounted.element.textContent, 'Done')

    await mounted.update({
      element: (
        <div mix={marker({ variant: 'separator' })}>
          <span mix={marker.content()}>Today</span>
        </div>
      ),
    })
    assert.equal(mounted.element.dataset.variant, 'separator')
    assert.equal(mounted.element.hasAttribute('role'), false)
    assert.equal(getComputedStyle(mounted.element, '::before').borderTopWidth, '1px')

    await mounted.unmount()
    assert.equal(mounted.container.querySelector('[data-slot="marker"]'), null)
  })

  it("lets a css() mixed in after it win, on the row and on a native button's content", async (t) => {
    rootTokens(t)
    let mounted = await mountMixins(
      t,
      <button type="button" mix={[marker(), css({ color: 'rgb(1, 2, 3)' })]}>
        <span mix={[marker.content(), css({ fontWeight: 700 })]}>Show the steps</span>
      </button>,
    )

    assert.equal(mounted.element.getAttribute('type'), 'button')
    assert.equal(getComputedStyle(mounted.element).color, 'rgb(1, 2, 3)')
    assert.equal(getComputedStyle(mounted.element.querySelector('span')!).fontWeight, '700')
  })
})
