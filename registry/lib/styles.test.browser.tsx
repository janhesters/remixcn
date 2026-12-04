import { css } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { keptRadius, mergeStyles, scrollFade } from '#remixcn/lib/styles.ts'
import type { ScrollFadeEdges, ScrollFadeOptions } from '#remixcn/lib/styles.ts'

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

// Browser tests run without theme.css, so the page registers the fade's
// properties as theme.css does, once for the whole file.
const registered = document.createElement('style')
registered.textContent = ['t', 'b', 's', 'e']
  .map(
    (edge) => `@property --scroll-fade-${edge} { syntax: "<length-percentage>"; inherits: false; initial-value: 0px; }`,
  )
  .concat('@property --scroll-fade-mask { syntax: "*"; inherits: false; }')
  .join('\n')
document.head.append(registered)

const scrollTimelines = CSS.supports('animation-timeline: scroll()')

interface Scroller {
  edges?: ScrollFadeEdges
  options?: ScrollFadeOptions
  axis?: 'x' | 'y'
  dir?: 'ltr' | 'rtl'
  overflow?: boolean
  extra?: Parameters<typeof css>[0]
  children?: RemixNode
}

/** A 200px box whose content runs 1000px along the axis, or fits. */
function mountScroller(
  t: TestContext,
  { edges, options, axis = 'y', dir = 'ltr', overflow = true, extra = {}, children }: Scroller,
) {
  let length = overflow ? '1000px' : '100px'
  let rule = css(
    mergeStyles(
      { '--spacing': '0.25rem', width: '200px', height: '200px', overflow: 'auto', scrollbarWidth: 'none' },
      scrollFade(edges, options),
      extra,
    ),
  )
  let result = render(
    <div dir={dir} mix={rule}>
      <div style={axis === 'y' ? { height: length, width: '100%' } : { width: length, height: '100%' }}>{children}</div>
    </div>,
  )
  t.after(result.cleanup)
  let scroller = result.container.firstElementChild as HTMLElement
  return scroller
}

/** Waits for the frames in which a scroll moves its scroll-driven animations. */
async function frames(count = 2) {
  for (let frame = 0; frame < count; frame++) await new Promise(requestAnimationFrame)
}

/** How deep each edge fades now, as computed. */
function fades(scroller: HTMLElement) {
  let style = getComputedStyle(scroller)
  let read = (edge: string) => style.getPropertyValue(`--scroll-fade-${edge}`).trim()
  return { top: read('t'), bottom: read('b'), start: read('s'), end: read('e') }
}

async function scrollTo(scroller: HTMLElement, place: 'start' | 'middle' | 'end', axis: 'x' | 'y', dir = 'ltr') {
  let range = axis === 'y' ? scroller.scrollHeight - scroller.clientHeight : scroller.scrollWidth - scroller.clientWidth
  let along = place === 'start' ? 0 : place === 'middle' ? range / 2 : range
  if (axis === 'y') scroller.scrollTop = along
  else scroller.scrollLeft = dir === 'rtl' ? -along : along
  await frames()
}

describe('scrollFade', () => {
  it('fades the block edges with more content beyond them: the bottom at the start, both midway, the top at the end', async (t) => {
    if (!scrollTimelines) return assert.equal(getComputedStyle(mountScroller(t, {})).maskImage, 'none')
    let scroller = mountScroller(t, { options: { size: '20px' } })

    await scrollTo(scroller, 'start', 'y')
    assert.deepEqual(fades(scroller), { top: '0px', bottom: '20px', start: '0px', end: '0px' })
    await scrollTo(scroller, 'middle', 'y')
    assert.deepEqual(fades(scroller), { top: '20px', bottom: '20px', start: '0px', end: '0px' })
    await scrollTo(scroller, 'end', 'y')
    assert.deepEqual(fades(scroller), { top: '20px', bottom: '0px', start: '0px', end: '0px' })
    assert.match(
      getComputedStyle(scroller).maskImage,
      /^linear-gradient\((to bottom, )?(transparent|rgba\(0, 0, 0, 0\))/,
    )
  })

  it('fades the inline edges in the direction of the text', async (t) => {
    if (!scrollTimelines)
      return assert.equal(getComputedStyle(mountScroller(t, { edges: 'x', axis: 'x' })).maskImage, 'none')

    for (let dir of ['ltr', 'rtl'] as const) {
      let scroller = mountScroller(t, { edges: 'x', axis: 'x', dir, options: { size: '20px' } })
      await scrollTo(scroller, 'start', 'x', dir)
      assert.deepEqual(fades(scroller), { top: '0px', bottom: '0px', start: '0px', end: '20px' }, dir)
      await scrollTo(scroller, 'middle', 'x', dir)
      assert.deepEqual(fades(scroller), { top: '0px', bottom: '0px', start: '20px', end: '20px' }, dir)
      await scrollTo(scroller, 'end', 'x', dir)
      assert.deepEqual(fades(scroller), { top: '0px', bottom: '0px', start: '20px', end: '0px' }, dir)
      // The gradient runs from the start edge toward the end edge.
      assert.match(getComputedStyle(scroller).maskImage, dir === 'ltr' ? /to right/ : /to left/, dir)
    }
  })

  it('eases an edge in over the reveal distance as the content leaves it', async (t) => {
    if (!scrollTimelines) return assert.equal(getComputedStyle(mountScroller(t, {})).maskImage, 'none')
    let scroller = mountScroller(t, { options: { size: '20px' }, extra: { '--scroll-fade-reveal': '100px' } })

    scroller.scrollTop = 50
    await frames()
    let top = parseFloat(fades(scroller).top)
    assert.ok(top > 0 && top < 20, `top fades ${top}px halfway through the reveal`)
  })

  it('fades only the edge it names', async (t) => {
    if (!scrollTimelines) return assert.equal(getComputedStyle(mountScroller(t, { edges: 'top' })).maskImage, 'none')
    let cases = [
      ['top', 'y', { top: '20px', bottom: '0px', start: '0px', end: '0px' }],
      ['bottom', 'y', { top: '0px', bottom: '20px', start: '0px', end: '0px' }],
      ['start', 'x', { top: '0px', bottom: '0px', start: '20px', end: '0px' }],
      ['end', 'x', { top: '0px', bottom: '0px', start: '0px', end: '20px' }],
    ] as const

    for (let [edges, axis, midway] of cases) {
      let scroller = mountScroller(t, { edges, axis, options: { size: '20px' } })
      await scrollTo(scroller, 'middle', axis)
      assert.deepEqual(fades(scroller), midway, edges)
    }
  })

  it('takes a size in spacing steps or as a length, and a size for one edge', async (t) => {
    if (!scrollTimelines) return assert.equal(getComputedStyle(mountScroller(t, {})).maskImage, 'none')
    let steps = mountScroller(t, { options: { size: 6 } })
    let edge = mountScroller(t, { options: { size: '1rem' }, extra: { '--scroll-fade-b-size': '30px' } })

    await scrollTo(steps, 'middle', 'y')
    await scrollTo(edge, 'middle', 'y')
    assert.deepEqual([fades(steps).top, fades(steps).bottom], ['24px', '24px'])
    assert.deepEqual([fades(edge).top, fades(edge).bottom], ['16px', '30px'])
  })

  it('fades nothing without overflow, and nothing once turned off', async (t) => {
    let fits = mountScroller(t, { overflow: false })
    let off = mountScroller(t, { extra: scrollFade('none') })
    await scrollTo(off, 'middle', 'y')
    await frames()

    assert.deepEqual(fades(fits), { top: '0px', bottom: '0px', start: '0px', end: '0px' })
    assert.equal(getComputedStyle(off).maskImage, 'none')
  })

  it('shows the content whole while something in it has keyboard focus', async (t) => {
    if (!scrollTimelines) return assert.equal(getComputedStyle(mountScroller(t, {})).maskImage, 'none')
    let scroller = mountScroller(t, { children: <input aria-label="Name" /> })
    let input = scroller.querySelector('input') as HTMLInputElement
    assert.notEqual(getComputedStyle(scroller).maskImage, 'none')

    input.focus()
    assert.equal(getComputedStyle(scroller).maskImage, 'none')
    input.blur()
    assert.notEqual(getComputedStyle(scroller).maskImage, 'none')
  })

  it('keeps the content whole where scroll-driven animations are missing', (t) => {
    let scroller = mountScroller(t, {})
    assert.equal(getComputedStyle(scroller).maskImage === 'none', !scrollTimelines)
  })
})
