import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { computePosition } from '#remixcn/lib/anchor-position.ts'

const viewport = { x: 0, y: 0, width: 800, height: 400 }
const floating = { width: 200, height: 100 }
// A 40×20 anchor in the middle of the viewport.
const anchor = { x: 380, y: 190, width: 40, height: 20 }

function place(anchorRect = anchor, options: Parameters<typeof computePosition>[3] = {}) {
  let { x, y, side, align } = computePosition(anchorRect, floating, viewport, { collisionPadding: 0, ...options })
  return { x, y, side, align }
}

describe('computePosition', () => {
  it('centers below the anchor by default', () => {
    assert.deepEqual(place(), { x: 300, y: 210, side: 'bottom', align: 'center' })
  })

  it('aligns to the start and end edges, mirrored in right-to-left text', () => {
    assert.equal(place(anchor, { align: 'start' }).x, 380)
    assert.equal(place(anchor, { align: 'end' }).x, 220)
    assert.equal(place(anchor, { align: 'start', dir: 'rtl' }).x, 220)
    assert.equal(place(anchor, { align: 'end', dir: 'rtl' }).x, 380)
  })

  it('places on each side and resolves inline sides by direction', () => {
    assert.deepEqual(place(anchor, { side: 'top' }), { x: 300, y: 90, side: 'top', align: 'center' })
    assert.deepEqual(place(anchor, { side: 'right', align: 'start' }), {
      x: 420,
      y: 190,
      side: 'right',
      align: 'start',
    })
    assert.deepEqual(place(anchor, { side: 'left', align: 'end' }), { x: 180, y: 110, side: 'left', align: 'end' })
    assert.equal(place(anchor, { side: 'inline-start' }).side, 'left')
    assert.equal(place(anchor, { side: 'inline-start', dir: 'rtl' }).side, 'right')
    assert.equal(place(anchor, { side: 'inline-end', dir: 'rtl' }).side, 'left')
  })

  it('adds the side and align offsets', () => {
    assert.deepEqual(place(anchor, { sideOffset: 8, alignOffset: 4, align: 'start' }), {
      x: 384,
      y: 218,
      side: 'bottom',
      align: 'start',
    })
    assert.equal(place(anchor, { alignOffset: 4, align: 'end' }).x, 216)
    assert.equal(place(anchor, { alignOffset: 4, align: 'start', dir: 'rtl' }).x, 216)
    assert.equal(place(anchor, { side: 'top', sideOffset: 8 }).y, 82)
  })

  it('flips to the opposite side when the preferred side overflows', () => {
    let nearBottom = { x: 380, y: 340, width: 40, height: 20 }

    assert.deepEqual(place(nearBottom), { x: 300, y: 240, side: 'top', align: 'center' })
    assert.equal(place(nearBottom, { flip: false }).side, 'bottom')
  })

  it('flips the alignment before shifting when the aligned edge overflows', () => {
    assert.deepEqual(place({ x: 700, y: 190, width: 40, height: 20 }, { align: 'start' }), {
      x: 540,
      y: 210,
      side: 'bottom',
      align: 'end',
    })
    assert.deepEqual(place({ x: 750, y: 370, width: 40, height: 20 }, { align: 'start' }), {
      x: 590,
      y: 270,
      side: 'top',
      align: 'end',
    })
    assert.equal(place({ x: 700, y: 190, width: 40, height: 20 }, { align: 'start', flip: false }).x, 600)
  })

  it('keeps the side that overflows less when neither fits', () => {
    let tall = { width: 200, height: 300 }
    let nearTop = { x: 380, y: 120, width: 40, height: 20 }
    let result = computePosition(nearTop, tall, viewport, { side: 'top', collisionPadding: 0 })

    assert.equal(result.side, 'bottom')
    assert.equal(computePosition(nearTop, tall, viewport, { side: 'bottom', collisionPadding: 0 }).side, 'bottom')
  })

  it('keeps its side when it must only shift along the edge, however much room the other side has', () => {
    let low = { x: 60, y: 250, width: 40, height: 20 }
    let wide = { width: 780, height: 50 }

    let { x, y, side } = computePosition(low, wide, viewport, { align: 'start', collisionPadding: 5 })
    assert.deepEqual({ x, y, side }, { x: 15, y: 270, side: 'bottom' })
  })

  it('shifts along the edge to stay inside the padded boundary', () => {
    let nearRight = { x: 760, y: 190, width: 40, height: 20 }
    let nearLeft = { x: 0, y: 190, width: 40, height: 20 }

    assert.equal(place(nearRight, { align: 'start', collisionPadding: 8 }).x, 592)
    assert.equal(place(nearLeft, { collisionPadding: 8 }).x, 8)
    assert.equal(place(nearLeft, { shift: false }).x, -80)
  })

  it('flips within a boundary smaller than the viewport', () => {
    let boundary = { x: 0, y: 0, width: 800, height: 300 }
    let result = computePosition({ x: 380, y: 200, width: 40, height: 20 }, floating, boundary, {
      collisionPadding: 0,
    })

    assert.equal(result.side, 'top')
  })

  it('leaves the axis with fallbackAxisSide once neither side has room, shifted into view', () => {
    let phone = { x: 0, y: 0, width: 300, height: 400 }
    let fall = (
      options: Parameters<typeof computePosition>[3],
      anchorRect = { x: 100, y: 190, width: 40, height: 20 },
    ) => {
      let { x, y, side, align } = computePosition(anchorRect, floating, phone, { collisionPadding: 0, ...options })
      return { x, y, side, align }
    }
    let low = { x: 70, y: 340, width: 40, height: 20 }

    assert.deepEqual(fall({ side: 'left', fallbackAxisSide: 'end' }), {
      x: 20,
      y: 210,
      side: 'bottom',
      align: 'center',
    })
    assert.equal(fall({ side: 'left', fallbackAxisSide: 'start' }).side, 'top')
    assert.deepEqual(fall({ side: 'right', fallbackAxisSide: 'end' }, low), {
      x: 0,
      y: 240,
      side: 'top',
      align: 'center',
    })
    // It stays without the option, without flipping, and while one side still has room.
    assert.equal(fall({ side: 'left' }).side, 'right')
    assert.equal(fall({ side: 'left', fallbackAxisSide: 'end', flip: false }).side, 'left')
    assert.equal(
      fall({ side: 'left', fallbackAxisSide: 'end' }, { x: 60, y: 190, width: 40, height: 20 }).side,
      'right',
    )
  })

  it('goes beside the anchor when neither above nor below has room, the end side first', () => {
    let short = { x: 0, y: 0, width: 800, height: 150 }
    let beside = (dir: 'ltr' | 'rtl', width = 800) =>
      computePosition(
        { x: 380, y: 60, width: 40, height: 20 },
        floating,
        { ...short, width },
        {
          collisionPadding: 0,
          fallbackAxisSide: 'end',
          dir,
        },
      ).side

    assert.equal(beside('ltr'), 'right')
    assert.equal(beside('rtl'), 'left')
    assert.equal(beside('ltr', 500), 'left')
  })

  describe('with shiftOver, as a context menu at its opening point', () => {
    // The menu and phone of #1591: 192×276 opened 150px from the right edge of 390×844.
    let phone = { x: 0, y: 0, width: 390, height: 844 }
    let menu = { width: 192, height: 276 }
    let open = (x: number, y: number, options: Parameters<typeof computePosition>[3] = {}, size = menu) =>
      computePosition({ x, y, width: 0, height: 0 }, size, phone, {
        side: 'inline-end',
        align: 'start',
        alignOffset: 4,
        shiftOver: true,
        ...options,
      })
    let at = (...args: Parameters<typeof open>) => {
      let { x, y, side, align } = open(...args)
      return { x, y, side, align }
    }

    it('keeps its side and moves only as far as the padding asks', () => {
      assert.deepEqual(at(100, 100), { x: 100, y: 104, side: 'right', align: 'start' })
      assert.deepEqual(at(240, 100), { x: 193, y: 104, side: 'right', align: 'start' })
      assert.equal(at(240, 100, { collisionPadding: 20 }).x, 178)
      assert.deepEqual(at(150, 100, { dir: 'rtl' }), { x: 5, y: 104, side: 'left', align: 'start' })
      assert.deepEqual(at(350, 100, { dir: 'rtl' }), { x: 158, y: 104, side: 'left', align: 'start' })
    })

    it('opens above the point near the bottom, and shifts over it where neither end fits', () => {
      assert.deepEqual(at(380, 834), { x: 193, y: 554, side: 'right', align: 'end' })
      assert.deepEqual(at(240, 422, {}, { width: 192, height: 800 }), { x: 193, y: 39, side: 'right', align: 'start' })
    })

    it('shifts back over the point from an explicit side above or below it', () => {
      assert.deepEqual(at(60, 700, { side: 'bottom' }), { x: 64, y: 563, side: 'bottom', align: 'start' })
      assert.deepEqual(at(60, 100, { side: 'top' }), { x: 64, y: 5, side: 'top', align: 'start' })
    })

    it('has the whole padded boundary to itself, however little is left beside the point', () => {
      let { availableWidth, availableHeight } = open(380, 100)
      assert.deepEqual({ availableWidth, availableHeight }, { availableWidth: 380, availableHeight: 834 })
    })

    it('flips as before without shift', () => {
      assert.deepEqual(at(240, 100, { shift: false }), { x: 48, y: 104, side: 'left', align: 'start' })
    })
  })

  it('reports the room left on the resolved side', () => {
    let result = computePosition(anchor, floating, viewport, { collisionPadding: 10, sideOffset: 5 })

    assert.equal(result.availableHeight, 400 - 10 - 215)
    assert.equal(result.availableWidth, 780)
    let side = computePosition(anchor, floating, viewport, { side: 'right', collisionPadding: 10 })
    assert.equal(side.availableWidth, 800 - 10 - 420)
    assert.equal(side.availableHeight, 380)
  })

  it('anchors to a point', () => {
    assert.deepEqual(place({ x: 100, y: 50, width: 0, height: 0 }, { align: 'start' }), {
      x: 100,
      y: 50,
      side: 'bottom',
      align: 'start',
    })
  })
})
