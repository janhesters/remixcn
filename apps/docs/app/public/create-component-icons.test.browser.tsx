import * as assert from 'remix/assert'
import { render } from 'remix/component/test'
import { describe, it } from 'remix/test'

import { iconLibraryOptions } from '../../../../packages/cli/src/preset.ts'
import { presetIconDrawing } from '../../../../packages/cli/src/preset-icons.ts'
import type { PresetIconRole } from '../../../../packages/cli/src/preset-icons.ts'
import { CheckIcon, ChevronDownIcon, Icon, LoaderIcon } from '../../../../registry/lib/icons.tsx'
import { Spinner } from '../../../../registry/ui/spinner.tsx'
import { componentIconAttribute, drawComponentIcons, followComponentIcons } from './create-component-icons.ts'

/** The libraries and glyphs the frame drew in an icon, in order. */
const drawnGlyphs = (svg: Element) =>
  [...svg.querySelectorAll(':scope > [data-preset-icon]')].map(
    (group) => `${group.getAttribute('data-preset-icon')}:${group.getAttribute('data-preset-icon-glyph')}`,
  )

const expectedGlyphs = (role: PresetIconRole) =>
  iconLibraryOptions.map(({ value }) => `${value}:${presetIconDrawing(role, value).glyph}`)

const settle = () => new Promise((resolve) => setTimeout(resolve, 0))

describe('the components’ own icons in Create’s frame', () => {
  it('draws an icons.tsx icon in every library beside its own drawing, and leaves any other SVG alone', (t) => {
    let { container, cleanup } = render(
      <div>
        <ChevronDownIcon />
        <Icon>
          <path d="M1 1h22" />
        </Icon>
      </div>,
    )
    t.after(cleanup)

    drawComponentIcons(container)
    drawComponentIcons(container)
    let [chevron, other] = container.querySelectorAll('svg')
    assert.equal(chevron!.getAttribute(componentIconAttribute), 'chevron-down')
    assert.deepEqual(drawnGlyphs(chevron!), expectedGlyphs('chevron-down'))
    assert.equal(chevron!.firstElementChild!.getAttribute('d'), 'm6 9 6 6 6-6')
    assert.equal(other!.hasAttribute(componentIconAttribute), false)
    assert.equal(other!.children.length, 1)
  })

  it('leaves Spinner its own ring, as an installed icon library does, and draws the same ring from icons.tsx', (t) => {
    let { container, cleanup } = render(
      <div>
        <Spinner />
        <LoaderIcon />
      </div>,
    )
    t.after(cleanup)

    drawComponentIcons(container)
    let [spinner, loader] = container.querySelectorAll('svg')
    assert.equal(spinner!.children.length, 1)
    assert.deepEqual(drawnGlyphs(loader!), expectedGlyphs('loader'))
  })

  it('starts once the frame hydrated, then follows the icons a page adds and a drawing a component changes', async (t) => {
    let root = document.documentElement
    let wasReady = root.getAttribute('data-ready')
    root.removeAttribute('data-ready')
    t.after(() => (wasReady === null ? root.removeAttribute('data-ready') : root.setAttribute('data-ready', wasReady)))
    let { container, cleanup } = render(<CheckIcon />)
    t.after(cleanup)
    let controller = new AbortController()
    t.after(() => controller.abort())

    followComponentIcons(container, controller.signal)
    await settle()
    let check = container.querySelector('svg')!
    assert.equal(check.hasAttribute(componentIconAttribute), false, 'nothing drawn before hydration')

    root.setAttribute('data-ready', 'true')
    await settle()
    assert.deepEqual(drawnGlyphs(check), expectedGlyphs('check'))

    let added = render(<ChevronDownIcon />)
    t.after(added.cleanup)
    container.append(added.container)
    await settle()
    assert.deepEqual(drawnGlyphs(added.container.querySelector('svg')!), expectedGlyphs('chevron-down'))

    check.firstElementChild!.setAttribute('d', 'm6 9 6 6 6-6')
    check.replaceChild(check.firstElementChild!.cloneNode(), check.firstElementChild!)
    await settle()
    assert.equal(check.getAttribute(componentIconAttribute), 'chevron-down')
    assert.deepEqual(drawnGlyphs(check), expectedGlyphs('chevron-down'))
  })
})
