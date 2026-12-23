import { css, on } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import type { Within } from '../../test/mixin-mount.tsx'
import { kbd } from './kbd.tsx'

// The browser tests run without theme.css, so the container sets the tokens they measure.
const tokens = {
  '--muted': 'rgb(240, 240, 240)',
  '--muted-foreground': 'rgb(80, 80, 80)',
  '--background': 'rgb(255, 255, 255)',
  '--font-mono': 'monospace',
  '--spacing': '4px',
  '--radius-sm': '4px',
}

const themed: Within = (element) => <div style={tokens}>{element}</div>

describe('kbd() in the browser', () => {
  it("hydrates the server's nested keys in place", async (t) => {
    let mounted = await mountMixins<HTMLElement>(
      t,
      <kbd mix={kbd.group()}>
        <kbd mix={kbd()}>Ctrl</kbd>
        <span>+</span>
        <kbd mix={kbd()}>B</kbd>
      </kbd>,
      { within: themed, server: true },
    )

    assert.deepEqual(
      [...mounted.container.querySelectorAll('kbd')].map((element) => element.getAttribute('data-slot')),
      ['kbd-group', 'kbd', 'kbd'],
    )
    assert.equal(mounted.element.textContent, 'Ctrl+B')
    let key = mounted.element.querySelector<HTMLElement>('[data-slot="kbd"]')!
    assert.equal(getComputedStyle(key).backgroundColor, 'rgb(240, 240, 240)')
    assert.equal(getComputedStyle(key).color, 'rgb(80, 80, 80)')
  })

  it('gives the group the size of the text around it, so a + between its keys keeps the sentence size', async (t) => {
    let { element } = await mountMixins<HTMLElement>(
      t,
      <kbd mix={kbd.group()}>
        <kbd mix={kbd()}>Ctrl</kbd>
        <span>+</span>
      </kbd>,
      { within: (node) => <p style={{ ...tokens, fontSize: '20px' }}>{node}</p> },
    )

    assert.equal(getComputedStyle(element).fontSize, '20px')
    assert.equal(getComputedStyle(element.querySelector('span')!).fontSize, '20px')
  })

  it('lets a press on a key reach the button around it', async (t) => {
    let presses = 0
    let { element, act } = await mountMixins<HTMLButtonElement>(
      t,
      <button
        type="button"
        mix={on('click', () => {
          presses++
        })}
      >
        Save draft <kbd mix={kbd()}>S</kbd>
      </button>,
      { within: themed },
    )
    let key = element.querySelector('kbd')!
    let box = key.getBoundingClientRect()

    assert.equal(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2), element)
    await act(() => key.click())
    assert.equal(presses, 1)
  })

  it('takes the tooltip colors inside tooltip content', async (t) => {
    let { element } = await mountMixins<HTMLElement>(t, <kbd mix={kbd()}>S</kbd>, {
      within: (node) => (
        <div style={tokens} data-slot="tooltip-content">
          {node}
        </div>
      ),
    })

    assert.equal(getComputedStyle(element).color, 'rgb(255, 255, 255)')
  })

  it("follows an input group's corners as its addon's own child, and an app's --radius-sm once it sets one", async (t) => {
    let radii = { '--radius': '10px', '--radius-sm': '6px', '--theme-radius-sm': '6px' }
    let { container, element } = await mountMixins<HTMLElement>(
      t,
      <div data-slot="input-group-addon">
        <kbd id="single" mix={kbd()}>
          K
        </kbd>
        <kbd mix={kbd.group()}>
          <kbd id="grouped" mix={kbd()}>
            B
          </kbd>
        </kbd>
      </div>,
      {
        within: (node) => (
          <div style={{ ...tokens, ...radii }}>
            <kbd id="outside" mix={kbd()}>
              Esc
            </kbd>
            {node}
          </div>
        ),
      },
    )
    let corner = (id: string) => getComputedStyle(container.querySelector(`#${id}`)!).borderTopLeftRadius

    assert.deepEqual([corner('outside'), corner('single'), corner('grouped')], ['6px', '5px', '6px'])
    element.style.setProperty('--radius-sm', '12px')
    assert.deepEqual([corner('single'), corner('grouped')], ['12px', '12px'])
  })

  it('lets a css() mixed in after it change its look', async (t) => {
    let { element } = await mountMixins<HTMLElement>(t, <kbd mix={[kbd(), css({ fontWeight: 700 })]}>Esc</kbd>, {
      within: themed,
    })

    assert.equal(getComputedStyle(element).fontWeight, '700')
  })
})
