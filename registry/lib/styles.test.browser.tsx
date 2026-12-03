import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { keptRadius } from '#remixcn/lib/styles.ts'

// Browser tests run without theme.css, so the root gets the radius tokens as
// theme.css declares them, and an ancestor in between stands for an app's element.
function mount(t: TestContext, radius: string, { theme = true } = {}) {
  let root = document.createElement('div')
  root.style.setProperty('--radius', '10px')
  for (let [step, factor] of [
    ['sm', 0.6],
    ['md', 0.8],
    ['lg', 1],
    ['xl', 1.4],
  ] as const) {
    let value = `calc(var(--radius) * ${factor})`
    root.style.setProperty(`--radius-${step}`, value)
    if (theme) root.style.setProperty(`--theme-radius-${step}`, value)
  }
  let ancestor = root.appendChild(document.createElement('div'))
  let part = ancestor.appendChild(document.createElement('div'))
  part.style.borderTopLeftRadius = radius
  document.body.append(root)
  t.after(() => root.remove())

  let corner = () => getComputedStyle(part).borderTopLeftRadius
  return { root, ancestor, part, corner }
}

describe('keptRadius', () => {
  it("draws the current radius while the former token keeps the theme's value", (t) => {
    let { part, corner } = mount(t, keptRadius('md', 'var(--radius-lg)'))

    assert.notEqual(part.style.borderTopLeftRadius, '')
    assert.equal(corner(), '10px')
  })

  it("follows an app's override of the former token, larger or smaller, on the root or an ancestor", (t) => {
    let { root, ancestor, corner } = mount(t, keptRadius('md', 'var(--radius-lg)'))

    ancestor.style.setProperty('--radius-md', '25px')
    assert.equal(corner(), '25px')

    ancestor.style.setProperty('--radius-md', '0px')
    assert.equal(corner(), '0px')

    ancestor.style.removeProperty('--radius-md')
    root.style.setProperty('--radius-md', '3px')
    assert.equal(corner(), '3px')
  })

  it("draws the current radius for an override that equals the theme's value, on the root or an ancestor", (t) => {
    let { root, ancestor, corner } = mount(t, keptRadius('md', 'var(--radius-lg)'))

    ancestor.style.setProperty('--radius-md', '8px')
    assert.equal(corner(), '10px')

    ancestor.style.removeProperty('--radius-md')
    root.style.setProperty('--radius-md', '8px')
    assert.equal(corner(), '10px')
  })

  it('scales with --radius, and follows an override of the current token', (t) => {
    let { root, ancestor, corner } = mount(t, keptRadius('md', 'var(--radius-lg)'))

    root.style.setProperty('--radius', '16px')
    assert.equal(corner(), '16px')

    ancestor.style.setProperty('--radius-lg', '2px')
    assert.equal(corner(), '2px')
  })

  it('draws what the part drew before for an override, such as a capped radius', (t) => {
    let { ancestor, corner } = mount(t, keptRadius('md', 'min(var(--radius-md), 10px)', 'min(var(--radius-md), 8px)'))
    assert.equal(corner(), '8px')

    ancestor.style.setProperty('--radius-md', '25px')
    assert.equal(corner(), '8px')

    ancestor.style.setProperty('--radius-md', '5px')
    assert.equal(corner(), '5px')
  })

  it('reads each step of the scale', (t) => {
    let { ancestor, corner } = mount(t, keptRadius('xl', 'var(--radius-2xl, 18px)'))
    assert.equal(corner(), '18px')

    ancestor.style.setProperty('--radius-xl', '30px')
    assert.equal(corner(), '30px')
  })

  it('draws the current radius under a theme without the former values', (t) => {
    let { corner } = mount(t, keptRadius('sm', 'var(--radius-md)'), { theme: false })
    assert.equal(corner(), '8px')
  })

  it('draws the current radius when the former token is missing', (t) => {
    let { root, corner } = mount(t, keptRadius('md', 'var(--radius-lg)'))
    root.style.removeProperty('--radius-md')
    root.style.removeProperty('--theme-radius-md')

    assert.equal(corner(), '10px')
  })
})
