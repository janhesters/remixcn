import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

// Runs after a file whose results fill the runner's window. Once a frame
// outside the window shows content, WebKit stops its animation frames, and
// Firefox slows them to one a second, so component tests crawl until the
// runner's progress timeout. Since @remix-run/test 1.2.1, Chromium runs the
// file in a frame first in the runner's page, WebKit in a frame of a page that
// shows only this file, and Firefox in a window of its own.
const frame = window.frameElement as HTMLIFrameElement | null
const runner = frame ? window.parent : undefined
const ownPage = runner === undefined || new URLSearchParams(runner.location.search).has('file')

/** Counts animation frames until `target`, or until `limitMs` passes. */
function countAnimationFrames(target: number, limitMs: number) {
  return new Promise<number>((resolve) => {
    let count = 0
    let timer = setTimeout(() => resolve(count), limitMs)
    let tick = () => {
      count++
      if (count < target) return void requestAnimationFrame(tick)
      clearTimeout(timer)
      resolve(count)
    }
    requestAnimationFrame(tick)
  })
}

describe('after a window of results', () => {
  it('follows results that fill the window, or runs in a page of its own', () => {
    if (ownPage) {
      let results = runner?.document.querySelectorAll('#test-root .rt-suite-details').length ?? 0
      assert.equal(results, 0, 'no earlier results share its page')
      return
    }
    let { height } = runner!.document.getElementById('test-root')!.getBoundingClientRect()

    assert.ok(height >= runner!.innerHeight, `the results take ${height}px of a ${runner!.innerHeight}px window`)
  })

  it('shows the whole frame or window', () => {
    assert.equal(document.visibilityState, 'visible')
    if (!frame) return assert.equal(window.top, window, 'a frame or a window of its own')
    let { top, bottom } = frame.getBoundingClientRect()

    assert.ok(
      top >= 0 && bottom <= runner!.innerHeight,
      `the frame spans ${top}px to ${bottom}px of a ${runner!.innerHeight}px window`,
    )
  })

  it('renders a control and gets 30 animation frames within 5 seconds', async (t) => {
    let button = document.createElement('button')
    button.textContent = 'Invented control'
    document.body.append(button)
    t.after(() => button.remove())

    assert.equal(await countAnimationFrames(30, 5_000), 30)
  })
})
