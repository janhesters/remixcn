import * as assert from 'remix/assert'
import { ref } from 'remix/component'
import type { Handle } from 'remix/component'
import { render } from 'remix/component/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { anchorPosition, positionFloating } from '#remixcn/lib/anchor-position.ts'
import type { AnchorPoint, FloatingOptions, VirtualAnchor } from '#remixcn/lib/anchor-position.ts'

import { openFrame } from '../../test/frame.ts'

function nextFrame(view: Window = window) {
  return new Promise((resolve) => view.requestAnimationFrame(() => view.requestAnimationFrame(resolve)))
}

function setup(t: TestContext, anchorStyle: string, document = globalThis.document) {
  let anchor = document.createElement('button')
  anchor.textContent = 'Anchor'
  anchor.style.cssText = `position: fixed; width: 40px; height: 20px; padding: 0; border: 0; ${anchorStyle}`
  let floating = document.createElement('div')
  floating.popover = 'manual'
  floating.style.cssText = 'width: 200px; height: 100px; padding: 0; border: 0'
  document.body.append(anchor, floating)
  floating.showPopover()
  t.after(() => {
    anchor.remove()
    floating.remove()
  })
  return { anchor, floating }
}

/**
 * Puts a dialog inside a small wrapper that clips its overflow, as a docs
 * preview does around a Sidebar's sheet. The anchor sits in a scroll container
 * inside the dialog, outside the wrapper's box, and the floating element is
 * a manual popover inside the dialog.
 */
function setupDialog(t: TestContext) {
  let wrapper = document.createElement('div')
  wrapper.style.cssText = 'position: fixed; left: 0; top: 0; width: 50px; height: 50px; overflow: hidden'
  let dialog = document.createElement('dialog')
  dialog.style.cssText =
    'position: absolute; inset: auto; left: 100px; top: 100px; margin: 0; padding: 0; border: 0; width: 200px; height: 150px'
  let scroller = document.createElement('div')
  scroller.style.cssText = 'height: 100px; overflow: auto'
  let anchor = document.createElement('button')
  anchor.textContent = 'Anchor'
  anchor.style.cssText = 'display: block; margin-top: 10px; width: 40px; height: 20px; padding: 0; border: 0'
  scroller.append(anchor, Object.assign(document.createElement('div'), { style: 'height: 400px' }))
  let floating = document.createElement('div')
  floating.popover = 'manual'
  floating.style.cssText = 'width: 100px; height: 50px; padding: 0; border: 0'
  dialog.append(scroller, floating)
  wrapper.append(dialog)
  document.body.append(wrapper)
  t.after(() => {
    if (dialog.open) dialog.close()
    wrapper.remove()
  })
  // Showing a dialog focuses the anchor, which scrolls the wrapper to it.
  let unscroll = () => wrapper.scrollTo(0, 0)
  return { anchor, dialog, floating, scroller, unscroll }
}

/**
 * Renders an anchor and a floating element inline in a bordered, scrollable
 * ancestor at 60px by 40px, on a page that scrolls. `ancestorStyle` may give the
 * ancestor's fixed descendants their containing block, such as a transform.
 * With `popover`, the floating element shows in the top layer instead.
 */
function setupInline(t: TestContext, ancestorStyle: string, { popover = false, document = globalThis.document } = {}) {
  let ancestor = document.createElement('div')
  ancestor.style.cssText = `position: absolute; left: 60px; top: 40px; width: 300px; height: 200px; margin: 0; padding: 0; border: 3px solid; overflow: auto; ${ancestorStyle}`
  let content = document.createElement('div')
  content.style.cssText = 'height: 600px; padding: 50px 0 0 20px'
  let anchor = document.createElement('button')
  anchor.textContent = 'Anchor'
  anchor.style.cssText = 'display: block; width: 40px; height: 20px; padding: 0; border: 0'
  let floating = document.createElement('div')
  if (popover) floating.popover = 'manual'
  floating.style.cssText = 'width: 100px; height: 50px; padding: 0; border: 0'
  content.append(anchor, floating)
  ancestor.append(content)
  let page = document.createElement('div')
  page.style.cssText = 'height: 3000px'
  document.body.append(ancestor, page)
  if (popover) floating.showPopover()
  let root = document.scrollingElement!
  t.after(() => {
    ancestor.remove()
    page.remove()
    root.scrollTop = 0
  })
  /** Where the floating element sits from the anchor's bottom-left corner. */
  let gap = () => {
    let from = anchor.getBoundingClientRect()
    let to = floating.getBoundingClientRect()
    return { x: Math.round(to.left - from.left), y: Math.round(to.top - from.bottom) }
  }
  return { ancestor, anchor, floating, root, gap }
}

/**
 * Gives the visual viewport the size and offsets a pinch zoom would, and fires
 * its resize event. Browser tests can't zoom the page itself.
 */
function pinchZoom(
  t: TestContext,
  geometry: { width: number; height: number; offsetLeft?: number; offsetTop?: number },
) {
  let viewport = window.visualViewport!
  let values = { offsetLeft: 0, offsetTop: 0, scale: innerWidth / geometry.width, ...geometry }
  for (let [key, value] of Object.entries(values)) {
    Object.defineProperty(viewport, key, { configurable: true, get: () => value })
  }
  t.after(() => {
    for (let key of Object.keys(values)) delete (viewport as unknown as Record<string, unknown>)[key]
  })
  viewport.dispatchEvent(new Event('resize'))
}

function start(
  t: TestContext,
  floating: HTMLElement,
  anchor: Element | AnchorPoint | VirtualAnchor,
  options: FloatingOptions,
) {
  let cleanup = positionFloating(floating, anchor, options)
  t.after(cleanup)
  return cleanup
}

function box(element: Element) {
  let { left, top, right, bottom } = element.getBoundingClientRect()
  return { left: Math.round(left), top: Math.round(top), right: Math.round(right), bottom: Math.round(bottom) }
}

for (let strategy of ['auto', 'measure'] as const) {
  describe(`positionFloating (${strategy === 'auto' ? 'CSS anchor positioning' : 'measurement fallback'})`, () => {
    it('places the floating element against the anchor and reports the placement', async (t) => {
      let { anchor, floating } = setup(t, 'left: 100px; top: 50px')
      start(t, floating, anchor, { strategy, align: 'start', sideOffset: 4 })
      await nextFrame()

      assert.deepEqual(box(floating), { left: 100, top: 74, right: 300, bottom: 174 })
      assert.equal(floating.dataset.side, 'bottom')
      assert.equal(floating.dataset.align, 'start')
      assert.equal(floating.style.getPropertyValue('--anchor-width'), '40px')
      assert.equal(floating.style.getPropertyValue('--available-height'), `${innerHeight - 5 - 74}px`)
      assert.equal(floating.style.getPropertyValue('--transform-origin'), '20px -4px')
      assert.equal(floating.style.getPropertyValue('--anchor-center-x'), '20px')
    })

    it('sets the anchor size before it measures, so a popup as wide as its anchor lands right at once', (t) => {
      let { anchor, floating } = setup(t, 'left: 100px; top: 50px')
      floating.style.width = 'var(--anchor-width)'
      start(t, floating, anchor, { strategy, align: 'end' })

      // Before any frame, so no observer has corrected it yet.
      assert.deepEqual(box(floating), { left: 100, top: 70, right: 140, bottom: 170 })
    })

    it('flips away from the edges it would cross, side first, then alignment', async (t) => {
      let { anchor, floating } = setup(t, `left: ${innerWidth - 50}px; top: ${innerHeight - 30}px`)
      start(t, floating, anchor, { strategy, align: 'start', collisionPadding: 0 })
      await nextFrame()

      assert.equal(floating.dataset.side, 'top')
      assert.equal(floating.dataset.align, 'end')
      assert.equal(box(floating).bottom, innerHeight - 30)
      assert.equal(box(floating).right, innerWidth - 10)
    })

    it('shifts along the edge when no placement fits', async (t) => {
      let { anchor, floating } = setup(t, 'left: 5px; top: 50px')
      start(t, floating, anchor, { strategy, collisionPadding: 0 })
      await nextFrame()

      assert.equal(floating.dataset.side, 'bottom')
      assert.equal(floating.dataset.align, 'center')
      assert.equal(box(floating).left, 0)
      // The anchor's center, inside the shifted floating element, for an arrow that points at it.
      assert.equal(floating.style.getPropertyValue('--anchor-center-x'), '25px')
    })

    it('mirrors start alignment in right-to-left text', async (t) => {
      let { anchor, floating } = setup(t, 'left: 300px; top: 50px')
      floating.dir = 'rtl'
      start(t, floating, anchor, { strategy, align: 'start' })
      await nextFrame()

      assert.equal(box(floating).right, 340)
    })

    it('places inline sides and alignment in right-to-left text, wherever the anchor is', async (t) => {
      // Firefox's CSS anchor positioning mirrors right-to-left placements to the wrong spot, often still on screen.
      for (let [left, side, align, expected] of [
        [300, 'inline-start', 'center', { left: 340, top: 10 }],
        [300, 'inline-end', 'center', { left: 100, top: 10 }],
        [400, 'bottom', 'start', { left: 240, top: 70 }],
      ] as const) {
        let wrapper = document.createElement('div')
        wrapper.dir = 'rtl'
        document.body.append(wrapper)
        t.after(() => wrapper.remove())
        let { anchor, floating } = setup(t, `left: ${left}px; top: 50px`)
        wrapper.append(anchor, floating)
        floating.showPopover()
        let stop = start(t, floating, anchor, { strategy, side, align })
        await nextFrame()

        assert.deepEqual(
          { left: box(floating).left, top: box(floating).top },
          expected,
          `${side} ${align} at ${left}px`,
        )
        stop()
      }
    })

    it('follows the anchor through nested scroll containers and hides when it scrolls away', async (t) => {
      let outer = document.createElement('div')
      outer.style.cssText = 'position: fixed; left: 0; top: 0; width: 300px; height: 150px; overflow: auto'
      let inner = document.createElement('div')
      inner.style.cssText = 'margin-top: 40px; height: 100px; overflow: auto'
      let anchor = document.createElement('button')
      anchor.style.cssText = 'display: block; margin-top: 20px; width: 40px; height: 20px; padding: 0; border: 0'
      inner.append(anchor, Object.assign(document.createElement('div'), { style: 'height: 400px' }))
      outer.append(inner, Object.assign(document.createElement('div'), { style: 'height: 400px' }))
      let floating = document.createElement('div')
      floating.popover = 'manual'
      floating.style.cssText = 'width: 100px; height: 50px; padding: 0; border: 0'
      document.body.append(outer, floating)
      floating.showPopover()
      t.after(() => {
        outer.remove()
        floating.remove()
      })
      start(t, floating, anchor, { strategy, align: 'start' })
      await nextFrame()
      assert.equal(box(floating).top, 80)

      inner.scrollTop = 10
      outer.scrollTop = 5
      await nextFrame()
      assert.equal(box(floating).top, 65)
      assert.equal(floating.hasAttribute('data-anchor-hidden'), false)

      inner.scrollTop = 60
      await nextFrame()
      assert.equal(floating.hasAttribute('data-anchor-hidden'), true)
      assert.equal(getComputedStyle(floating).visibility, 'hidden')

      inner.scrollTop = 0
      await nextFrame()
      assert.equal(floating.hasAttribute('data-anchor-hidden'), false)
      assert.equal(getComputedStyle(floating).visibility, 'visible')
    })

    it('repositions when the window resizes and the anchor changes size', async (t) => {
      // A window of its own to resize, running its own copy of the module.
      let frame = await openFrame<typeof import('#remixcn/lib/anchor-position.ts')>(
        t,
        new URL('./anchor-position.ts', import.meta.url),
        { width: 600, height: 400 },
      )
      let { anchor, floating } = setup(t, 'right: 10px; top: 50px', frame.document)
      t.after(frame.module.positionFloating(floating, anchor, { strategy, align: 'end' }))
      await nextFrame(frame.view)
      assert.equal(frame.view.innerWidth, 600)
      assert.equal(box(floating).right, 590)

      frame.element.style.width = '500px'
      await nextFrame(frame.view)
      await nextFrame(frame.view)
      assert.equal(frame.view.innerWidth, 500)
      assert.equal(box(floating).right, 490)

      anchor.style.width = '60px'
      await nextFrame(frame.view)
      await nextFrame(frame.view)
      assert.equal(floating.style.getPropertyValue('--anchor-width'), '60px')
    })

    // A scaled ancestor scales the side offset with the popup, from 4px to 3.2px on screen.
    for (let [ancestor, style, expected] of [
      ['a plain positioned ancestor', '', { x: 0, y: 4 }],
      ['a transformed ancestor', 'transform: translate(10px, 20px)', { x: 0, y: 4 }],
      ['a scaled ancestor', 'transform: scale(0.8)', { x: 0, y: 3 }],
      ['a contained ancestor', 'contain: paint', { x: 0, y: 4 }],
    ] as const) {
      it(`keeps an inline fixed popup at its gap inside ${ancestor}, through its scroll and the page's`, async (t) => {
        let { anchor, floating, root, gap, ...parts } = setupInline(t, style)
        let before = floating.getAttribute('style')
        let cleanup = start(t, floating, anchor, { strategy, align: 'start', sideOffset: 4 })
        await nextFrame()
        assert.deepEqual(gap(), expected)
        assert.equal(floating.dataset.side, 'bottom')

        parts.ancestor.scrollTop = 30
        await nextFrame()
        assert.deepEqual(gap(), expected)

        root.scrollTop = 25
        await nextFrame()
        assert.equal(root.scrollTop, 25)
        assert.deepEqual(gap(), expected)

        cleanup()
        assert.equal(floating.getAttribute('style'), before)
        assert.equal(anchor.style.getPropertyValue('anchor-name'), '')
      })
    }

    it('sizes an inline fixed popup as wide as its anchor inside a scaled ancestor, scaling the width once', async (t) => {
      let { anchor, floating, gap, ...parts } = setupInline(t, 'transform: scale(1.5, 0.75); transform-origin: 0 0')
      floating.style.width = 'var(--anchor-width)'
      start(t, floating, anchor, { strategy, align: 'start', sideOffset: 4 })
      await nextFrame()

      let anchorBox = box(anchor)
      assert.equal(anchorBox.right - anchorBox.left, 60)
      assert.deepEqual(
        { left: box(floating).left, right: box(floating).right },
        { left: anchorBox.left, right: anchorBox.right },
      )
      assert.equal(floating.style.getPropertyValue('--anchor-width'), '40px')
      assert.deepEqual(gap(), { x: 0, y: 3 })

      parts.ancestor.scrollTop = 30
      await nextFrame()
      assert.deepEqual(
        { left: box(floating).left, right: box(floating).right },
        { left: box(anchor).left, right: box(anchor).right },
      )
    })

    it('keeps an inline fixed popup at its gap when a translated static body with a margin contains it', async (t) => {
      let frame = await openFrame(t, new URL('./anchor-position.ts', import.meta.url), { width: 600, height: 400 })
      frame.document.body.style.cssText = 'margin: 12px; transform: translate(24px, 20px)'
      let { anchor, floating, root, gap } = setupInline(t, '', { document: frame.document })
      start(t, floating, anchor, { strategy, align: 'start', sideOffset: 4 })
      await nextFrame(frame.view)
      assert.deepEqual(gap(), { x: 0, y: 4 })

      root.scrollTop = 25
      await nextFrame(frame.view)
      assert.equal(root.scrollTop, 25)
      assert.deepEqual(gap(), { x: 0, y: 4 })
    })

    it('keeps viewport coordinates for a top-layer popup inside a transformed ancestor', async (t) => {
      let { anchor, floating, root, gap, ...parts } = setupInline(t, 'transform: translate(10px, 20px)', {
        popover: true,
      })
      start(t, floating, anchor, { strategy, align: 'start', sideOffset: 4 })
      await nextFrame()
      assert.deepEqual(gap(), { x: 0, y: 4 })

      parts.ancestor.scrollTop = 30
      root.scrollTop = 25
      await nextFrame()
      assert.deepEqual(gap(), { x: 0, y: 4 })
    })

    it('finds the containing block in the floating element’s own document', async (t) => {
      let frame = await openFrame(t, new URL('./anchor-position.ts', import.meta.url), { width: 600, height: 400 })
      let { anchor, floating, root, gap, ...parts } = setupInline(t, 'transform: translate(10px, 20px)', {
        document: frame.document,
      })
      start(t, floating, anchor, { strategy, align: 'start', sideOffset: 4 })
      await nextFrame(frame.view)
      assert.deepEqual(gap(), { x: 0, y: 4 })

      parts.ancestor.scrollTop = 30
      root.scrollTop = 25
      await nextFrame(frame.view)
      assert.deepEqual(gap(), { x: 0, y: 4 })
    })

    it('places the layout box inside a transformed ancestor, leaving the popup’s own transform to it', async (t) => {
      let { anchor, floating, gap } = setupInline(t, 'transform: translate(10px, 20px)')
      floating.style.transform = 'translate(7px, 9px)'
      start(t, floating, anchor, { strategy, align: 'start', sideOffset: 4 })
      await nextFrame()
      assert.deepEqual(gap(), { x: 7, y: 13 })
    })

    it('places the box without its own scale and translate, so opening motion never moves it', async (t) => {
      let { anchor, floating } = setup(t, 'left: 100px; top: 150px')
      floating.style.scale = '0.5'
      floating.style.translate = '0 -8px'
      floating.style.transformOrigin = 'var(--transform-origin)'
      start(t, floating, anchor, { strategy, align: 'start', sideOffset: 4 })
      await nextFrame()
      // An update in the middle of the motion, such as a scroll's, leaves the place it lands in.
      document.dispatchEvent(new Event('scroll'))
      await nextFrame()
      assert.equal(floating.dataset.side, 'bottom')
      assert.equal(floating.dataset.align, 'start')
      floating.style.scale = floating.style.translate = 'none'
      assert.deepEqual(box(floating), { left: 100, top: 174, right: 300, bottom: 274 })
    })

    it('falls below its anchor where neither side of it has room, and goes back beside it', async (t) => {
      let { anchor, floating } = setup(t, `left: ${innerWidth / 2 - 20}px; top: 100px`)
      floating.style.width = `${innerWidth / 2 + 20}px`
      start(t, floating, anchor, { strategy, side: 'left', fallbackAxisSide: 'end', sideOffset: 4 })
      await nextFrame()
      assert.equal(floating.dataset.side, 'bottom')
      assert.equal(box(floating).top, 124)
      assert.equal(floating.style.getPropertyValue('--available-width'), `${innerWidth - 10}px`)

      floating.style.width = '100px'
      await nextFrame()
      await nextFrame()
      assert.equal(floating.dataset.side, 'left')
      assert.equal(box(floating).right, innerWidth / 2 - 24)
    })

    it('places a popup again once the popup its anchor sits in has landed', async (t) => {
      let { anchor, floating } = setup(t, 'left: 100px; top: 150px')
      let parent = document.createElement('div')
      t.after(() => parent.remove())
      document.body.append(parent)
      parent.append(anchor)
      let motion = parent.animate([{ transform: 'translateX(50px)' }, { transform: 'translateX(50px)' }], 60_000)
      start(t, floating, anchor, { strategy, align: 'start' })
      await nextFrame()
      motion.cancel()
      parent.dispatchEvent(new AnimationEvent('animationend', { bubbles: true }))
      await nextFrame()
      assert.equal(box(floating).left, box(anchor).left)
    })

    it('keeps the collision padding when it shifts and when it flips', async (t) => {
      let shifted = setup(t, 'left: 0; top: 50px')
      start(t, shifted.floating, shifted.anchor, { strategy, collisionPadding: 8 })
      // 110px stay below the anchor: enough for the 4px gap and 100px popup, but not the 8px padding too.
      let flipped = setup(t, `left: 300px; top: ${innerHeight - 130}px`)
      start(t, flipped.floating, flipped.anchor, { strategy, sideOffset: 4, collisionPadding: 8 })
      await nextFrame()

      assert.equal(box(shifted.floating).left, 8)
      assert.equal(flipped.floating.dataset.side, 'top')
      assert.equal(box(flipped.floating).bottom, innerHeight - 134)
    })

    it('stays inside a boundary element', async (t) => {
      let boundary = document.createElement('div')
      boundary.style.cssText = 'position: fixed; left: 0; top: 0; width: 400px; height: 300px'
      document.body.append(boundary)
      t.after(() => boundary.remove())
      let { anchor, floating } = setup(t, 'left: 300px; top: 220px')
      start(t, floating, anchor, { strategy, boundary, align: 'start', collisionPadding: 0 })
      await nextFrame()

      assert.deepEqual(box(floating), { left: 140, top: 120, right: 340, bottom: 220 })
      assert.equal(floating.dataset.side, 'top')
      assert.equal(floating.dataset.align, 'end')
    })

    it('follows a boundary element that changes size', async (t) => {
      let boundary = document.createElement('div')
      boundary.style.cssText = 'position: fixed; left: 0; top: 0; width: 400px; height: 300px'
      document.body.append(boundary)
      t.after(() => boundary.remove())
      let { anchor, floating } = setup(t, 'left: 300px; top: 220px')
      start(t, floating, anchor, { strategy, boundary, align: 'start', collisionPadding: 0 })
      await nextFrame()
      assert.equal(box(floating).right, 340)

      boundary.style.width = '300px'
      await nextFrame()
      await nextFrame()
      assert.equal(box(floating).right, 300)
    })

    it("doesn't shift when shift is false, keeping the requested alignment", async (t) => {
      let { anchor, floating } = setup(t, 'left: 0; top: 100px')
      start(t, floating, anchor, { strategy, shift: false, collisionPadding: 0 })
      await nextFrame()

      assert.equal(box(floating).left, -80)
      assert.equal(floating.dataset.align, 'center')
    })

    it('reports the requested alignment for a shifted popup that may not flip its alignment', async (t) => {
      let edge = setup(t, `left: ${innerWidth - 40}px; top: 100px`)
      start(t, edge.floating, edge.anchor, { strategy, align: 'start', flip: false, collisionPadding: 0 })
      let centered = setup(t, 'left: 0; top: 200px')
      start(t, centered.floating, centered.anchor, { strategy, collisionPadding: 0 })
      await nextFrame()

      assert.deepEqual([box(edge.floating).left, edge.floating.dataset.align], [innerWidth - 200, 'start'])
      assert.deepEqual([box(centered.floating).left, centered.floating.dataset.align], [0, 'center'])
    })

    it('keeps the requested placement when neither shift nor flip is allowed', async (t) => {
      let { anchor, floating } = setup(t, `left: ${innerWidth - 40}px; top: 100px`)
      start(t, floating, anchor, { strategy, align: 'start', shift: false, flip: false, collisionPadding: 0 })
      await nextFrame()

      assert.equal(box(floating).left, innerWidth - 40)
      assert.equal(floating.dataset.side, 'bottom')
      assert.equal(floating.dataset.align, 'start')
    })

    it('stays in the visible part of a pinch-zoomed viewport and follows it as it pans', async (t) => {
      let { anchor, floating } = setup(t, 'left: 350px; top: 100px')
      start(t, floating, anchor, { strategy, collisionPadding: 0 })
      await nextFrame()
      assert.equal(box(floating).right, 470)

      pinchZoom(t, { width: 400, height: 300 })
      await nextFrame()
      assert.deepEqual(box(floating), { left: 200, top: 120, right: 400, bottom: 220 })

      pinchZoom(t, { width: 400, height: 300, offsetLeft: 200 })
      await nextFrame()
      assert.equal(box(floating).left, 270)

      pinchZoom(t, { width: 400, height: 300, offsetLeft: 400 })
      await nextFrame()
      assert.equal(floating.hasAttribute('data-anchor-hidden'), true, 'the anchor left the visible part')
    })

    it('shows a popup whose anchor sits in a modal dialog, which a wrapper outside it can’t clip', async (t) => {
      let { anchor, dialog, floating, scroller, unscroll } = setupDialog(t)
      dialog.showModal()
      floating.showPopover()
      unscroll()
      assert.deepEqual(box(anchor), { left: 100, top: 110, right: 140, bottom: 130 })
      start(t, floating, anchor, { strategy, align: 'start' })
      await nextFrame()
      assert.equal(floating.hasAttribute('data-anchor-hidden'), false)
      assert.equal(getComputedStyle(floating).visibility, 'visible')
      assert.deepEqual(box(floating), { left: 100, top: 130, right: 200, bottom: 180 })

      scroller.scrollTop = 60
      await nextFrame()
      assert.equal(floating.hasAttribute('data-anchor-hidden'), true)
      assert.equal(getComputedStyle(floating).visibility, 'hidden')

      scroller.scrollTop = 0
      dialog.style.overflow = 'auto'
      dialog.style.height = '20px'
      dialog.append(Object.assign(document.createElement('div'), { style: 'height: 400px' }))
      dialog.scrollTop = 60
      await nextFrame()
      assert.equal(floating.hasAttribute('data-anchor-hidden'), true, 'the scrolling dialog clips its anchor')

      dialog.scrollTop = 0
      await nextFrame()
      assert.equal(floating.hasAttribute('data-anchor-hidden'), false)
    })

    it('keeps the clipping of wrappers around a dialog or popover outside the top layer', async (t) => {
      let { anchor, dialog, floating, unscroll } = setupDialog(t)
      dialog.show()
      floating.showPopover()
      unscroll()
      assert.deepEqual(box(anchor), { left: 100, top: 110, right: 140, bottom: 130 })
      let stop = start(t, floating, anchor, { strategy })
      await nextFrame()
      assert.equal(floating.hasAttribute('data-anchor-hidden'), true, 'a nonmodal dialog stays clipped')
      stop()

      dialog.close()
      dialog.popover = 'manual'
      dialog.style.display = 'block'
      if (!floating.matches(':popover-open')) floating.showPopover()
      unscroll()
      stop = start(t, floating, anchor, { strategy })
      await nextFrame()
      assert.equal(dialog.matches(':popover-open, :modal'), false)
      assert.equal(floating.hasAttribute('data-anchor-hidden'), true, 'a closed popover stays clipped')
      stop()

      dialog.showPopover()
      if (!floating.matches(':popover-open')) floating.showPopover()
      unscroll()
      start(t, floating, anchor, { strategy })
      await nextFrame()
      assert.equal(floating.hasAttribute('data-anchor-hidden'), false, 'an open popover escapes the wrapper')
    })

    it('marks a detached anchor hidden', async (t) => {
      let { anchor, floating } = setup(t, 'left: 100px; top: 50px')
      floating.style.visibility = 'visible'
      start(t, floating, anchor, { strategy })
      await nextFrame()
      assert.equal(floating.style.visibility, 'visible')

      anchor.remove()
      await nextFrame()
      await nextFrame()
      assert.equal(floating.hasAttribute('data-anchor-hidden'), true)
      assert.equal(getComputedStyle(floating).visibility, 'hidden')
    })

    it('restores every style and attribute and stops listening on cleanup', async (t) => {
      let { anchor, floating } = setup(t, 'left: 100px; top: 50px; anchor-name: --mine')
      floating.style.setProperty('margin', '3px', 'important')
      floating.style.color = 'red'
      let anchorStyle = anchor.getAttribute('style')
      let floatingStyle = floating.getAttribute('style')
      let disconnect = t.mock.method(ResizeObserver.prototype, 'disconnect')

      let cleanup = start(t, floating, anchor, { strategy })
      await nextFrame()
      assert.notEqual(floating.getAttribute('style'), floatingStyle)
      cleanup()

      assert.equal(anchor.getAttribute('style'), anchorStyle)
      assert.equal(floating.getAttribute('style'), floatingStyle)
      assert.equal(floating.hasAttribute('data-side'), false)
      assert.equal(disconnect.mock.calls.length, 1)

      anchor.style.left = '200px'
      dispatchEvent(new Event('resize'))
      await nextFrame()
      assert.equal(floating.getAttribute('style'), floatingStyle)
    })
  })
}

describe('positionFloating strategy', () => {
  it('uses CSS anchor positioning for anchor elements where the browser supports it', async (t) => {
    let { anchor, floating } = setup(t, 'left: 100px; top: 50px')
    start(t, floating, anchor, { side: 'right', align: 'end' })

    assert.match(anchor.style.getPropertyValue('anchor-name'), /^--remixcn-anchor-\d+$/)
    assert.equal(floating.style.getPropertyValue('position-anchor'), anchor.style.getPropertyValue('anchor-name'))
    assert.equal(floating.style.getPropertyValue('position-area'), 'right span-top')
    assert.equal(
      floating.style.getPropertyValue('position-try-fallbacks'),
      'flip-inline, flip-block, flip-inline flip-block',
    )
    assert.equal(floating.style.getPropertyValue('top'), 'auto')
  })

  it('keeps the browser placement while it fits the padded bounds, and measures where it cannot', async (t) => {
    let padded = setup(t, 'left: 0; top: 50px')
    start(t, padded.floating, padded.anchor, { collisionPadding: 8 })
    let boundary = document.createElement('div')
    boundary.style.cssText = 'position: fixed; left: 0; top: 0; width: 400px; height: 300px'
    document.body.append(boundary)
    t.after(() => boundary.remove())
    let bounded = setup(t, 'left: 300px; top: 220px')
    start(t, bounded.floating, bounded.anchor, { boundary, align: 'start' })
    let unshifted = setup(t, 'left: 500px; top: 100px')
    start(t, unshifted.floating, unshifted.anchor, { shift: false, align: 'end', sideOffset: 3 })
    await nextFrame()

    assert.equal(padded.floating.style.getPropertyValue('position-area'), 'bottom')
    assert.equal(padded.floating.style.getPropertyValue('margin-left'), '8px')
    assert.equal(box(padded.floating).left, 8)
    assert.equal(bounded.floating.style.getPropertyValue('position-area'), 'none')
    assert.equal(bounded.floating.style.getPropertyValue('top'), '120px')
    assert.notEqual(unshifted.floating.style.getPropertyValue('position-area'), 'none')
    assert.deepEqual(box(unshifted.floating), { left: 340, top: 123, right: 540, bottom: 223 })
  })

  it('restores a start or end placement that the browser reads back in another order', async (t) => {
    for (let align of ['start', 'end'] as const) {
      let { anchor, floating } = setup(t, 'left: 100px; top: 50px')
      let before = floating.getAttribute('style')
      let cleanup = start(t, floating, anchor, { align })
      await nextFrame()
      cleanup()
      assert.equal(floating.getAttribute('style'), before)
    }
  })

  it('falls back to measuring where CSS anchor positioning is missing', async (t) => {
    t.mock.method(CSS, 'supports', () => false)
    let { anchor, floating } = setup(t, 'left: 100px; top: 50px')
    start(t, floating, anchor, { align: 'start' })

    assert.equal(anchor.style.getPropertyValue('anchor-name'), '')
    assert.equal(floating.style.getPropertyValue('top'), '70px')
    assert.equal(floating.style.getPropertyValue('left'), '100px')
  })

  it('keeps its own styles when the owner rewrites either style attribute, and restores the owner’s', async (t) => {
    for (let measured of [false, true]) {
      if (measured) t.mock.method(CSS, 'supports', () => false)
      let { anchor, floating } = setup(t, 'left: 100px; top: 50px')
      let cleanup = start(t, floating, anchor, { align: 'start' })
      await nextFrame()
      let placed = box(floating)
      let name = anchor.style.getPropertyValue('anchor-name')

      // An owner writes its style as a whole string, as Remix does for a style prop that changes.
      anchor.setAttribute('style', 'position: fixed; left: 100px; top: 50px; width: 40px; height: 20px; --owner: 2')
      floating.setAttribute('style', 'width: 200px; height: 100px; padding: 0; border: 0; --owner: 3')
      await nextFrame()
      assert.equal(anchor.style.getPropertyValue('anchor-name'), name, `${measured ? 'measured' : 'css'} anchor name`)
      assert.deepEqual(box(floating), placed, `${measured ? 'measured' : 'css'} place`)
      assert.equal(anchor.style.getPropertyValue('--owner'), '2')
      assert.equal(floating.style.getPropertyValue('--owner'), '3')

      cleanup()
      assert.equal(anchor.style.getPropertyValue('anchor-name'), '')
      assert.equal(floating.style.getPropertyValue('position'), '')
      assert.equal(floating.style.getPropertyValue('--owner'), '3', 'the owner’s own styles stay')
    }
  })

  it('shares an anchor between live positioners, keeps the owner’s name, and ends either first', async (t) => {
    for (let ending of ['first', 'second'] as const) {
      let { anchor, floating } = setup(t, 'left: 100px; top: 50px; anchor-name: --owner-name')
      let other = document.createElement('div')
      other.popover = 'manual'
      other.style.cssText = 'width: 120px; height: 40px; padding: 0; border: 0'
      document.body.append(other)
      other.showPopover()
      t.after(() => other.remove())

      // Positioners that undo each other's anchor name never let the page render: past 50 writes,
      // this observer ends both, so the test fails instead of hanging.
      let cleanups: Array<() => void> = []
      let writes = 0
      let guard = new MutationObserver((records) => {
        writes += records.length
        if (writes > 50) for (let cleanup of cleanups) cleanup()
      })
      guard.observe(anchor, { attributes: true, attributeFilter: ['style'] })
      t.after(() => guard.disconnect())
      cleanups.push(start(t, floating, anchor, { side: 'bottom' }), start(t, other, anchor, { side: 'top' }))
      await nextFrame()
      let names = () =>
        anchor.style
          .getPropertyValue('anchor-name')
          .split(',')
          .map((name) => name.trim())
      let mine = floating.style.getPropertyValue('position-anchor')
      let theirs = other.style.getPropertyValue('position-anchor')

      assert.ok(writes < 10, `${ending}: the anchor settled after ${writes} writes`)
      assert.deepEqual(names(), ['--owner-name', mine, theirs])
      assert.equal(box(floating).top, 70, `${ending}: below the anchor`)
      assert.equal(box(other).bottom, 50, `${ending}: above the anchor`)

      // An owner's rewrite keeps every live name and its own new one.
      anchor.setAttribute(
        'style',
        'position: fixed; left: 100px; top: 50px; width: 40px; height: 20px; anchor-name: --renamed',
      )
      await nextFrame()
      assert.ok(writes < 20, `${ending}: settled after the rewrite, ${writes} writes`)
      assert.deepEqual(names(), ['--renamed', mine, theirs])

      let [first, second] = ending === 'first' ? cleanups : [...cleanups].reverse()
      let staying = ending === 'first' ? theirs : mine
      first()
      await nextFrame()
      assert.deepEqual(names(), ['--renamed', staying], `${ending}: the other popup keeps its anchor`)
      second()
      assert.deepEqual(names(), ['--renamed'], `${ending}: only the owner’s name stays`)
    }
  })

  it('keeps the priority of the owner’s anchor name, so a competing stylesheet name never takes over', async (t) => {
    let sheet = document.createElement('style')
    sheet.textContent = '#important-anchor { anchor-name: --sheet !important; }'
    document.head.append(sheet)
    t.after(() => sheet.remove())
    let { anchor, floating } = setup(t, 'left: 100px; top: 50px')
    anchor.id = 'important-anchor'
    anchor.style.setProperty('anchor-name', '--mine', 'important')
    // The owner's own popup, anchored to its name with plain CSS.
    let owners = document.createElement('div')
    owners.style.cssText =
      'position: fixed; position-anchor: --mine; position-area: bottom; margin: 0; width: 30px; height: 10px'
    document.body.append(owners)
    t.after(() => owners.remove())
    await nextFrame()
    let before = box(owners)
    assert.deepEqual(before, { left: 105, top: 70, right: 135, bottom: 80 })

    let cleanup = start(t, floating, anchor, { side: 'right' })
    await nextFrame()
    assert.equal(anchor.style.getPropertyPriority('anchor-name'), 'important')
    assert.deepEqual(box(owners), before, 'the owner’s popup keeps its anchor while the helper adds its name')

    // The owner renames its anchor while the helper runs, still against the stylesheet.
    anchor.setAttribute(
      'style',
      'position: fixed; left: 100px; top: 50px; width: 40px; height: 20px; padding: 0; border: 0; anchor-name: --renamed !important',
    )
    owners.style.setProperty('position-anchor', '--renamed')
    await nextFrame()
    let helper = floating.style.getPropertyValue('position-anchor')
    assert.equal(anchor.style.getPropertyValue('anchor-name'), `--renamed, ${helper}`)
    assert.equal(anchor.style.getPropertyPriority('anchor-name'), 'important')
    assert.deepEqual(box(owners), before, 'the renamed anchor keeps the owner’s popup')

    cleanup()
    await nextFrame()
    assert.equal(anchor.style.getPropertyValue('anchor-name'), '--renamed')
    assert.equal(anchor.style.getPropertyPriority('anchor-name'), 'important')
    assert.deepEqual(box(owners), before, 'and after the helper ends')
  })

  it('gives back an owner’s anchor-name: none, so a stylesheet name stays where the owner wants it', async (t) => {
    let sheet = document.createElement('style')
    sheet.textContent = '.sheet-anchor { anchor-name: --sheet !important; }'
    document.head.append(sheet)
    t.after(() => sheet.remove())
    // The intended anchor, and the owner's popup anchored to its stylesheet name with plain CSS.
    let intended = document.createElement('button')
    intended.className = 'sheet-anchor'
    intended.style.cssText =
      'position: fixed; left: 100px; top: 150px; width: 40px; height: 20px; padding: 0; border: 0'
    let owners = document.createElement('div')
    owners.style.cssText =
      'position: fixed; position-anchor: --sheet; position-area: bottom; margin: 0; width: 30px; height: 10px'
    document.body.append(intended, owners)
    t.after(() => {
      intended.remove()
      owners.remove()
    })
    // A later button matches the same rule, but opts out inline, so the name stays on the first.
    let { anchor, floating } = setup(t, 'left: 450px; top: 300px')
    anchor.className = 'sheet-anchor'
    anchor.style.setProperty('anchor-name', 'none', 'important')
    await nextFrame()
    let before = box(owners)
    assert.deepEqual(before, { left: 105, top: 170, right: 135, bottom: 180 })

    let cleanup = start(t, floating, anchor, { side: 'right' })
    await nextFrame()
    assert.deepEqual(box(owners), before, 'while the helper names the later button')
    cleanup()
    await nextFrame()
    assert.equal(anchor.style.getPropertyValue('anchor-name'), 'none')
    assert.equal(anchor.style.getPropertyPriority('anchor-name'), 'important')
    assert.deepEqual(box(owners), before, 'after the helper ends')
  })

  it('sizes a popup as wide as its anchor before it measures it, so the first placement is right', async (t) => {
    for (let measured of [false, true]) {
      if (measured) t.mock.method(CSS, 'supports', () => false)
      let { anchor, floating } = setup(t, 'left: 300px; top: 300px')
      // As wide as the anchor once the helper says how wide that is; until then a popover stretches.
      floating.style.width = 'var(--anchor-width, auto)'
      start(t, floating, anchor, { side: 'top', align: 'start', sideOffset: 6 })

      // Before any observer measures again: the first placement already lines up with the anchor.
      let first = box(floating)
      assert.deepEqual(first, { left: 300, top: 194, right: 340, bottom: 294 }, measured ? 'measured' : 'css')
    }
  })

  it('places a popup that starts before it shows as it shows, before its first frame, at its full size', async (t) => {
    // Regression: a popover that mounted open, as one rendered through a portal does, was placed while
    // still hidden, sized to the room below its anchor, and stayed there instead of flipping (#824).
    // Regression: one placed only on the frame after it showed painted a frame away from its anchor; https://github.com/janhesters/remixcn/pull/831#pullrequestreview-6247693431
    for (let measured of [false, true]) {
      if (measured) t.mock.method(CSS, 'supports', () => false)
      let { anchor, floating } = setup(t, `left: 300px; top: ${innerHeight - 40}px`)
      floating.hidePopover()
      floating.style.maxHeight = 'var(--available-height, 100%)'
      start(t, floating, anchor, { side: 'bottom' })
      floating.showPopover()
      await Promise.resolve()

      let label = measured ? 'measured' : 'css'
      assert.equal(floating.dataset.side, 'top', label)
      assert.equal(box(floating).bottom, innerHeight - 40, label)
      assert.equal(floating.getBoundingClientRect().height, 100, label)
    }
  })

  it('places against a virtual anchor as it moves, hides with its element, and stops watching on cleanup', async (t) => {
    let { anchor, floating } = setup(t, 'left: 100px; top: 50px')
    let point = { x: 120, y: 60 }
    let watched: { update: () => void; signal: AbortSignal } | undefined
    let cleanup = start(
      t,
      floating,
      {
        contextElement: anchor,
        getBoundingClientRect: () => ({ ...point, width: 0, height: 0 }),
        watch: (update, signal) => (watched = { update, signal }),
      },
      { align: 'start' },
    )
    await nextFrame()
    assert.deepEqual(box(floating), { left: 120, top: 60, right: 320, bottom: 160 })
    assert.equal(floating.style.getPropertyValue('position-anchor'), '')

    point = { x: 150, y: 90 }
    watched!.update()
    await nextFrame()
    assert.deepEqual(box(floating), { left: 150, top: 90, right: 350, bottom: 190 })

    anchor.remove()
    dispatchEvent(new Event('resize'))
    await nextFrame()
    assert.equal(floating.hasAttribute('data-anchor-hidden'), true)

    assert.equal(watched!.signal.aborted, false)
    cleanup()
    assert.equal(watched!.signal.aborted, true)
  })

  it('anchors to pointer coordinates', async (t) => {
    let { floating } = setup(t, 'left: 0; top: 0')
    start(t, floating, { x: 120, y: 60 }, { align: 'start' })
    await nextFrame()

    assert.deepEqual(box(floating), { left: 120, top: 60, right: 320, bottom: 160 })
  })
})

describe('anchorPosition', () => {
  function Popup(handle: Handle<{ open: boolean; side: 'top' | 'bottom' }>) {
    let trigger: HTMLElement | null = null
    return () => (
      <div>
        <button
          type="button"
          style={{ position: 'fixed', left: '100px', top: '150px', width: '40px', height: '20px' }}
          mix={ref((node) => (trigger = node as HTMLElement))}
        >
          Open
        </button>
        <div
          popover="manual"
          style={{ width: '100px', height: '50px', padding: 0, border: 0 }}
          mix={anchorPosition({
            anchor: () => trigger,
            open: handle.props.open,
            side: handle.props.side,
            align: 'start',
          })}
        />
      </div>
    )
  }

  it('positions while open, restarts on option changes and cleans up when closed or removed', async (t) => {
    let { $, act, root, cleanup } = render(<Popup open side="bottom" />)
    t.after(cleanup)
    let popup = $('[popover]') as HTMLElement
    popup.showPopover()
    await nextFrame()
    assert.deepEqual(box(popup), { left: 100, top: 170, right: 200, bottom: 220 })

    await act(() => root.render(<Popup open side="top" />))
    await nextFrame()
    assert.equal(box(popup).bottom, 150)

    // Closed while the popover still shows, as while its exit plays, it stays where it was, also when the
    // placement changes, until the popover hides.
    await act(() => root.render(<Popup open={false} side="bottom" />))
    assert.equal(popup.dataset.side, 'top')
    assert.equal(box(popup).bottom, 150)
    popup.hidePopover()
    await new Promise((resolve) => setTimeout(resolve, 20))
    assert.equal(popup.hasAttribute('data-side'), false)
    assert.equal(popup.style.getPropertyValue('position-anchor'), '')

    popup.showPopover()
    await act(() => root.render(<Popup open side="top" />))
    assert.equal(popup.dataset.side, 'top')
    await act(() => root.render(<div />))
    assert.equal(popup.hasAttribute('data-side'), false)
  })

  function ScrollingPopup(handle: Handle<{ open: boolean }>) {
    let trigger: HTMLElement | null = null
    return () => (
      <div>
        <div
          data-scroller
          style={{ position: 'fixed', left: '0', top: '100px', width: '300px', height: '150px', overflow: 'auto' }}
        >
          <button
            type="button"
            style={{ display: 'block', marginTop: '20px', width: '40px', height: '20px' }}
            mix={ref((node) => (trigger = node as HTMLElement))}
          >
            Open
          </button>
          <div style={{ height: '1000px' }} />
        </div>
        <div
          popover="manual"
          style={{ width: '100px', height: '50px', padding: 0, border: 0, margin: 0 }}
          mix={anchorPosition({ anchor: () => trigger, open: handle.props.open, side: 'bottom', align: 'start' })}
        />
      </div>
    )
  }

  it('holds a popup that closes in the middle of its opening motion where it would have landed', async (t) => {
    let { $, act, root, cleanup } = render(<ScrollingPopup open />)
    t.after(cleanup)
    let popup = $('[popover]') as HTMLElement
    popup.showPopover()
    popup.style.scale = '0.8'
    popup.style.translate = '4px -8px'
    await nextFrame()
    await act(() => root.render(<ScrollingPopup open={false} />))
    popup.style.scale = popup.style.translate = 'none'
    assert.deepEqual(box(popup), { left: 5, top: 140, right: 105, bottom: 190 })
  })

  it('holds a popup that closed but still shows where it was while its anchor scrolls away, and follows again on a reopen', async (t) => {
    let { $, act, root, cleanup } = render(<ScrollingPopup open />)
    t.after(cleanup)
    let popup = $('[popover]') as HTMLElement
    let scroller = $('[data-scroller]') as HTMLElement
    popup.showPopover()
    await nextFrame()
    let placed = box(popup)
    assert.equal(placed.top, 140)

    await act(() => root.render(<ScrollingPopup open={false} />))
    scroller.scrollTop = 500
    await nextFrame()
    await nextFrame()
    assert.deepEqual(box(popup), placed)
    assert.equal(getComputedStyle(popup).visibility, 'visible')

    await act(() => root.render(<ScrollingPopup open />))
    scroller.scrollTop = 10
    await nextFrame()
    await nextFrame()
    assert.equal(box(popup).top, 130)
  })
})
