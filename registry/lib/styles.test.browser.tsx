import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { directionOf, indicator, keptRadius, mergeStyles, scrollFade } from '#remixcn/lib/styles.ts'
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

interface Host {
  tag?: 'input' | 'span'
  type?: 'checkbox' | 'radio'
  styles: Parameters<typeof css>[0]
  dir?: 'ltr' | 'rtl'
  checked?: boolean
}

/** A plain host, such as a native checkbox with `appearance: none` or an empty span, with the indicator's styles. */
function mountHost(t: TestContext, { tag = 'input', type = 'checkbox', styles, dir = 'ltr', checked }: Host) {
  let base = {
    appearance: 'none',
    margin: 0,
    padding: 0,
    border: 0,
    width: '32px',
    height: '20px',
    color: 'rgb(1, 2, 3)',
  }
  let rule = css(mergeStyles(base, styles))
  let result = render(
    <div dir={dir}>
      {tag === 'input' ? (
        <input type={type} aria-label="Paid" defaultChecked={checked} mix={rule} />
      ) : (
        <span aria-hidden="true" mix={rule} />
      )}
    </div>,
  )
  t.after(result.cleanup)
  let host = result.container.querySelector(tag) as HTMLElement
  let mark = () => getComputedStyle(host, '::after')
  let place = () => {
    let style = mark()
    return { left: style.left, right: style.right, margin: style.marginLeft, width: style.width, height: style.height }
  }
  return { host, mark, place }
}

const drawn = (style: CSSStyleDeclaration) => style.content !== 'none' && style.content !== 'normal'
const masked = (style: CSSStyleDeclaration) => (style.maskImage || style.webkitMaskImage).includes('data:image/svg+xml')

describe('indicator', () => {
  it('draws a check only while its state matches, centered and in the text color', (t) => {
    let { host, mark, place } = mountHost(t, { styles: indicator('check', { when: '&:checked' }) })
    assert.equal(drawn(mark()), false)

    ;(host as HTMLInputElement).click()
    assert.equal(drawn(mark()), true)
    assert.equal(masked(mark()), true)
    assert.equal(mark().backgroundColor, 'rgb(1, 2, 3)')
    assert.deepEqual(place(), { left: '0px', right: '0px', margin: '9px', width: '14px', height: '14px' })
    assert.equal(mark().pointerEvents, 'none')
    assert.equal(getComputedStyle(host).position, 'relative')
  })

  it('always draws a mark without a state, at its size and color', (t) => {
    let { mark, place } = mountHost(t, {
      tag: 'span',
      styles: { display: 'inline-block', ...indicator('dot', { size: '8px', color: 'rgb(9, 8, 7)' }) },
    })

    assert.equal(drawn(mark()), true)
    assert.equal(masked(mark()), false)
    assert.equal(mark().backgroundColor, 'rgb(9, 8, 7)')
    assert.equal(mark().borderTopLeftRadius, '9999px')
    assert.deepEqual(place(), { left: '0px', right: '0px', margin: '12px', width: '8px', height: '8px' })
  })

  it('draws a mark for each state of a list', (t) => {
    let { host, mark } = mountHost(t, {
      tag: 'span',
      styles: {
        display: 'inline-block',
        ...indicator('minus', { when: '&[data-state="mixed"], &[data-state="some"]' }),
      },
    })

    for (let [state, shows] of [
      ['mixed', true],
      ['some', true],
      ['none', false],
    ] as const) {
      host.dataset.state = state
      assert.equal(drawn(mark()), shows, state)
    }
  })

  it("draws the later of two marks where both states match, as a mixed state's minus over a check", (t) => {
    let { host, mark } = mountHost(t, {
      checked: true,
      styles: mergeStyles(indicator('check', { when: '&:checked' }), indicator('minus', { when: '&:indeterminate' })),
    })
    let check = mark().maskImage || mark().webkitMaskImage

    ;(host as HTMLInputElement).indeterminate = true
    let minus = mark().maskImage || mark().webkitMaskImage
    assert.notEqual(minus, check)
    assert.match(decodeURIComponent(minus), /M5 12h14/)

    ;(host as HTMLInputElement).indeterminate = false
    ;(host as HTMLInputElement).checked = false
    assert.equal(drawn(mark()), false)
  })

  it('draws on a plain sibling of the native control', (t) => {
    let rule = css(
      mergeStyles(
        { display: 'inline-block', width: '16px', height: '16px' },
        indicator('dot', { when: ':where(input:checked) ~ &' }),
      ),
    )
    let result = render(
      <label>
        <input type="radio" name="delivery" value="email" />
        <span aria-hidden="true" mix={rule} />
        Email
      </label>,
    )
    t.after(result.cleanup)
    let input = result.container.querySelector('input') as HTMLInputElement
    let mark = () => getComputedStyle(result.container.querySelector('span') as HTMLElement, '::after')

    assert.equal(drawn(mark()), false)
    input.click()
    assert.equal(drawn(mark()), true)
  })

  it('moves a thumb from the inline start to the inline end, mirrored in right-to-left text', (t) => {
    for (let dir of ['ltr', 'rtl'] as const) {
      let { host, place } = mountHost(t, { dir, styles: indicator('thumb', { when: '&:checked', size: '16px' }) })
      let start: 'left' | 'right' = dir === 'ltr' ? 'left' : 'right'

      assert.equal(place()[start], '0px', dir)
      ;(host as HTMLInputElement).click()
      assert.equal(place()[start], '16px', dir)
    }
  })

  it('places a chevron at the inline end and turns it while its state matches', (t) => {
    for (let dir of ['ltr', 'rtl'] as const) {
      let { host, mark, place } = mountHost(t, {
        tag: 'span',
        dir,
        styles: {
          display: 'inline-block',
          width: '100px',
          ...indicator('chevron', { when: '&[data-open]', place: { inlineEnd: '10px' } }),
        },
      })

      assert.equal(place()[dir === 'ltr' ? 'right' : 'left'], '10px', dir)
      assert.equal(mark().rotate, 'none', dir)
      host.dataset.open = ''
      assert.equal(mark().rotate, '180deg', dir)
    }
  })

  it('points a chevron toward the inline end or start, mirrored in right-to-left text, and turns it back with its state', (t) => {
    for (let dir of ['ltr', 'rtl'] as const) {
      let onward = dir === 'ltr' ? '-90deg' : '90deg'
      let back = dir === 'ltr' ? '90deg' : '-90deg'
      let end = mountHost(t, {
        tag: 'span',
        dir,
        styles: { display: 'inline-block', ...indicator('chevron', { points: 'inline-end', when: '&[data-open]' }) },
      })
      let start = mountHost(t, {
        tag: 'span',
        dir,
        styles: {
          display: 'inline-block',
          width: '100px',
          ...indicator('chevron', { points: 'inline-start', place: { inlineStart: '6px' } }),
        },
      })

      assert.equal(end.mark().rotate, onward, dir)
      assert.equal(end.mark().transitionProperty, 'rotate', dir)
      end.host.dataset.open = ''
      assert.equal(end.mark().rotate, dir === 'ltr' ? '90deg' : '-90deg', dir)
      assert.equal(start.mark().rotate, back, dir)
      assert.equal(start.place()[dir === 'ltr' ? 'left' : 'right'], '6px', dir)
      // A chevron without a state never turns, so a direction change flips it at once.
      assert.equal(start.mark().transitionProperty, 'all', dir)
    }
  })

  it("keeps the native control's name, keys and size", (t) => {
    let { host } = mountHost(t, { styles: indicator('check', { when: '&:checked' }) })
    let input = host as HTMLInputElement

    assert.equal(input.getAttribute('aria-label'), 'Paid')
    assert.equal(input.tabIndex, 0)
    let box = input.getBoundingClientRect()
    assert.deepEqual([box.width, box.height], [32, 20])
  })
})

describe('directionOf', () => {
  // Plain elements, as an app writes them: dir and lang on the host or an ancestor.
  function mountTree(t: TestContext, html: string) {
    let root = document.createElement('div')
    root.innerHTML = html
    document.body.append(root)
    t.after(() => root.remove())
    return (selector: string) => root.querySelector(selector)!
  }

  it('reads left to right without any dir, as the document starts', (t) => {
    let find = mountTree(t, '<p><span id="plain">Invoices</span></p>')

    assert.equal(directionOf(find('#plain')), 'ltr')
  })

  it("reads the host's own dir, and a dir on any ancestor", (t) => {
    let find = mountTree(
      t,
      '<p id="host" dir="rtl" lang="ar">الفواتير</p><section dir="rtl" lang="ar"><div><span id="deep">شكرا</span></div></section>',
    )

    assert.equal(directionOf(find('#host')), 'rtl')
    assert.equal(directionOf(find('#deep')), 'rtl')
  })

  it('reads the nearest dir, so a nested subtree keeps its own direction', (t) => {
    let find = mountTree(
      t,
      '<div dir="rtl" lang="ar"><span id="outer">أ</span><div dir="ltr" lang="en"><span id="inner">A</span></div></div>',
    )

    assert.deepEqual([directionOf(find('#outer')), directionOf(find('#inner'))], ['rtl', 'ltr'])
  })

  it('follows a dir that changes, and a direction style, as :dir() selectors do', (t) => {
    let find = mountTree(t, '<div id="section" dir="ltr"><span id="text">Total</span></div><b id="styled">x</b>')
    let section = find('#section') as HTMLElement
    let styled = find('#styled') as HTMLElement

    section.dir = 'rtl'
    assert.equal(directionOf(find('#text')), 'rtl')
    assert.equal(find('#text').matches(':dir(rtl)'), true)
    section.removeAttribute('dir')
    assert.equal(directionOf(find('#text')), 'ltr')

    styled.style.direction = 'rtl'
    assert.equal(directionOf(styled), 'rtl')
  })

  it('reads an element inside a shadow tree from its host', (t) => {
    let find = mountTree(t, '<div id="host" dir="rtl"></div>')
    let shadow = find('#host').attachShadow({ mode: 'open' })
    shadow.innerHTML = '<span>داخل</span>'

    assert.equal(directionOf(shadow.querySelector('span')!), 'rtl')
  })
})

describe('shared @layer rmx cascade', () => {
  it('updates dynamic css() rules, cleans up removed styles, and lets later caller rules and @layer app win', async (t) => {
    let sheet = document.createElement('style')
    sheet.textContent = '@layer theme, base, rmx, app; @layer app { .app-override { padding-left: 19px; } }'
    document.head.append(sheet)
    t.after(() => sheet.remove())

    let setTone!: (tone: 'warm' | 'cool' | 'none') => Promise<void>
    let baseRule = css({ paddingLeft: '6px', marginTop: '4px' })
    let callerRule = css({ marginTop: '12px' })

    function Box(handle: Handle) {
      let tone: 'warm' | 'cool' | 'none' = 'warm'
      setTone = async (next) => {
        tone = next
        await handle.update()
      }
      return () => (
        <div
          id="cascade-box"
          className="app-override"
          mix={[
            baseRule,
            callerRule,
            tone === 'warm'
              ? css({ borderTopWidth: '3px', borderTopStyle: 'solid' })
              : tone === 'cool'
                ? css({ borderTopWidth: '7px', borderTopStyle: 'solid' })
                : undefined,
          ]}
        >
          Box
        </div>
      )
    }

    let result = render(<Box />)
    t.after(result.cleanup)
    let box = result.$('#cascade-box') as HTMLElement

    assert.equal(getComputedStyle(box).marginTop, '12px', 'later equal-specificity css() rule wins inside @layer rmx')
    assert.equal(getComputedStyle(box).paddingLeft, '19px', '@layer app beats @layer rmx')
    assert.equal(getComputedStyle(box).borderTopWidth, '3px')

    await result.act(() => setTone('cool'))
    assert.equal(getComputedStyle(box).borderTopWidth, '7px', 'dynamic css() update applies')

    await result.act(() => setTone('none'))
    assert.equal(getComputedStyle(box).borderTopWidth, '0px', 'removed dynamic css() rule cleans up')
  })

  it('keeps computed styles identical between SSR output and client hydration', async (t) => {
    let base = css({ letterSpacing: '2px', paddingRight: '10px' })
    let override = css({ paddingRight: '22px' })
    let tree = (
      <div id="ssr-parity" mix={[base, override]}>
        Parity
      </div>
    )

    let html = await renderToString(tree)
    let styleMatches = [...html.matchAll(/<style data-rmx-style="([^"]+)">([\s\S]*?)<\/style>/g)]
    assert.ok(styleMatches.length >= 2, 'server emits style tags for each css() rule')
    let injectedStyles: HTMLStyleElement[] = []
    for (let [, selector, content] of styleMatches) {
      let style = document.createElement('style')
      style.setAttribute('data-rmx-style', selector!)
      style.textContent = content!
      document.head.append(style)
      injectedStyles.push(style)
    }
    t.after(() => {
      for (let style of injectedStyles) style.remove()
    })

    let container = document.createElement('div')
    container.innerHTML = html.replace(/<head>[\s\S]*?<\/head>/, '')
    document.body.append(container)

    let ssrEl = container.querySelector('#ssr-parity') as HTMLElement
    let before = {
      letterSpacing: getComputedStyle(ssrEl).letterSpacing,
      paddingRight: getComputedStyle(ssrEl).paddingRight,
    }
    assert.deepEqual(before, { letterSpacing: '2px', paddingRight: '22px' })

    let hydrated = render(tree, { container })
    t.after(hydrated.cleanup)
    let after = {
      letterSpacing: getComputedStyle(ssrEl).letterSpacing,
      paddingRight: getComputedStyle(ssrEl).paddingRight,
    }
    assert.deepEqual(after, before, 'hydration preserves SSR computed styles')
  })
})
