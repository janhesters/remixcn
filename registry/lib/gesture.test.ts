import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { dragVelocity, resolveDragStart, VELOCITY_WINDOW } from './gesture.ts'

describe('resolveDragStart', () => {
  it('waits until the pointer moved the threshold, measured as a distance', () => {
    assert.deepEqual(resolveDragStart('both', 10, 6, 7), { start: false, axis: null, yield: false })
    assert.deepEqual(resolveDragStart('both', 10, 6, 8), { start: true, axis: null, yield: false })
  })

  it('starts at the press with a threshold of 0, and keeps a fixed axis there', () => {
    assert.deepEqual(resolveDragStart('both', 0, 0, 0), { start: true, axis: null, yield: false })
    assert.deepEqual(resolveDragStart('y', 0, 0, 0), { start: true, axis: 'y', yield: false })
  })

  it('lets go of a pointer that first moves farther across a fixed axis', () => {
    assert.deepEqual(resolveDragStart('x', 4, 2, 5), { start: false, axis: null, yield: true })
    assert.deepEqual(resolveDragStart('y', 4, -5, 2), { start: false, axis: null, yield: true })
    assert.deepEqual(resolveDragStart('x', 4, -5, 2), { start: true, axis: 'x', yield: false })
    // A diagonal counts as along.
    assert.deepEqual(resolveDragStart('y', 4, 3, -3), { start: true, axis: 'y', yield: false })
  })

  it("locks 'auto' to the axis it moved farther along, only once it moved", () => {
    assert.deepEqual(resolveDragStart('auto', 0, 0, 0), { start: false, axis: null, yield: false })
    assert.deepEqual(resolveDragStart('auto', 0, 0, -1), { start: true, axis: 'y', yield: false })
    assert.deepEqual(resolveDragStart('auto', 5, -6, 2), { start: true, axis: 'x', yield: false })
    assert.deepEqual(resolveDragStart('auto', 5, 4, 4), { start: true, axis: 'x', yield: false })
  })
})

describe('dragVelocity', () => {
  it('measures the recent samples in pixels per millisecond', () => {
    let samples = [
      { x: 0, y: 0, time: 0 },
      { x: 10, y: -5, time: 50 },
      { x: 30, y: -10, time: 100 },
    ]
    assert.deepEqual(dragVelocity(samples, 100), { x: 0.3, y: -0.1 })
  })

  it(`counts only the last ${VELOCITY_WINDOW} ms, so a pointer that rested reads 0`, () => {
    let samples = [
      { x: 0, y: 0, time: 0 },
      { x: 100, y: 0, time: 20 },
      { x: 120, y: 0, time: 140 },
    ]
    assert.deepEqual(dragVelocity(samples, 140), { x: 0, y: 0 })
    assert.deepEqual(dragVelocity(samples, 300), { x: 0, y: 0 })
    assert.deepEqual(dragVelocity(samples.slice(0, 2), 30), { x: 5, y: 0 })
  })

  it('reads 0 without two samples apart in time', () => {
    assert.deepEqual(dragVelocity([], 10), { x: 0, y: 0 })
    assert.deepEqual(
      dragVelocity(
        [
          { x: 0, y: 0, time: 5 },
          { x: 9, y: 9, time: 5 },
        ],
        5,
      ),
      { x: 0, y: 0 },
    )
  })
})
