import { css } from 'remix/component'
import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { progress } from './progress.tsx'

// Browser tests run without theme.css, so the frame sets the tokens the bar reads.
const tokens = {
  '--muted': 'rgb(10, 20, 30)',
  '--primary': 'rgb(200, 100, 0)',
  '--spacing': '4px',
  '--ease-in-out': 'ease-in-out',
}

const frame = (element: RemixNode) => <div style={{ width: '200px', ...tokens }}>{element}</div>

const bar = (value: number | null, props: Record<string, unknown> = {}) => (
  <div aria-label="Upload" {...props} mix={progress({ value })}>
    <div mix={progress.indicator()} />
  </div>
)

function read(element: HTMLElement) {
  let fill = element.querySelector<HTMLElement>('[data-slot="progress-indicator"]')!
  return {
    now: element.getAttribute('aria-valuenow'),
    text: element.getAttribute('aria-valuetext'),
    share: element.style.getPropertyValue('--progress-value'),
    status: ['indeterminate', 'progressing', 'complete'].find((name) => element.hasAttribute(`data-${name}`)),
    animation: getComputedStyle(fill).animationName,
  }
}

// The fill's width transitions with the motion tokens, so read its end state.
const settled = (element: HTMLElement) =>
  Promise.all(
    element
      .querySelector('[data-slot="progress-indicator"]')!
      .getAnimations()
      .map((a) => a.finished),
  )

describe('progress() on a plain element', () => {
  it("hydrates the server's bar with its role, value, track and fill", async (t) => {
    let mounted = await mountMixins(t, bar(25), { within: frame, server: true })
    let fill = mounted.element.querySelector<HTMLElement>('[data-slot="progress-indicator"]')!
    let style = getComputedStyle(mounted.element)

    assert.equal(mounted.container.querySelectorAll('[role="progressbar"]').length, 1, 'one bar after hydration')
    assert.equal(mounted.element.getAttribute('aria-label'), 'Upload')
    assert.deepEqual(read(mounted.element), {
      now: '25',
      text: '25%',
      share: '25%',
      status: 'progressing',
      animation: 'none',
    })
    assert.equal(style.backgroundColor, 'rgb(10, 20, 30)')
    assert.equal(style.height, '4px')
    assert.equal(fill.getBoundingClientRect().width, 50)
    assert.equal(getComputedStyle(fill).backgroundColor, 'rgb(200, 100, 0)')
  })

  it('follows a changing value through complete and indeterminate, and back', async (t) => {
    let mounted = await mountMixins(t, bar(20), { within: frame })

    await mounted.update({ element: bar(100) })
    await settled(mounted.element)
    assert.deepEqual(read(mounted.element), {
      now: '100',
      text: '100%',
      share: '100%',
      status: 'complete',
      animation: 'none',
    })
    assert.equal(mounted.element.querySelector('[data-slot="progress-indicator"]')!.getBoundingClientRect().width, 200)

    await mounted.update({ element: bar(null) })
    assert.deepEqual(read(mounted.element), {
      now: null,
      text: 'indeterminate progress',
      share: '',
      status: 'indeterminate',
      animation: 'remixcn-progress-indeterminate',
    })

    await mounted.update({ element: bar(50) })
    assert.deepEqual(read(mounted.element), {
      now: '50',
      text: '50%',
      share: '50%',
      status: 'progressing',
      animation: 'none',
    })
  })

  it("keeps the caller's style, aria-valuetext and later css()", async (t) => {
    let tall = css({ height: '8px' })
    let mounted = await mountMixins(
      t,
      <div
        aria-label="Steps"
        aria-valuetext="Step 1 of 4"
        style="--primary: rgb(0, 128, 0)"
        mix={[progress({ value: 1, max: 4 }), tall]}
      >
        <div mix={progress.indicator()} />
      </div>,
      { within: frame, server: true },
    )
    let fill = mounted.element.querySelector<HTMLElement>('[data-slot="progress-indicator"]')!

    assert.equal(mounted.element.getAttribute('aria-valuetext'), 'Step 1 of 4')
    assert.equal(mounted.element.style.getPropertyValue('--progress-value'), '25%')
    assert.equal(getComputedStyle(mounted.element).height, '8px')
    assert.equal(getComputedStyle(fill).backgroundColor, 'rgb(0, 128, 0)')
  })

  it('fills the track from the inline start, also in right-to-left text', async (t) => {
    let mounted = await mountMixins(t, bar(25), {
      within: (element) =>
        frame(
          <>
            {element}
            <div dir="rtl">{bar(25, { 'data-test': 'rtl' })}</div>
          </>,
        ),
    })
    let edges = (track: Element) => {
      let box = track.getBoundingClientRect()
      let fill = track.querySelector('[data-slot="progress-indicator"]')!.getBoundingClientRect()
      return { start: Math.round(fill.left - box.left), end: Math.round(box.right - fill.right), width: fill.width }
    }
    let ltr = edges(mounted.element)
    let rtl = edges(mounted.container.querySelector('[data-test="rtl"]')!)

    assert.equal(ltr.start, 0)
    assert.equal(rtl.end, 0)
    assert.equal(ltr.width, rtl.width)
  })

  it('takes its attributes away when it leaves a host that stays, and goes with an unmounted host', async (t) => {
    let mounted = await mountMixins(t, bar(40), { within: frame })

    await mounted.update({ element: <div aria-label="Upload" data-test="plain" /> })

    assert.equal(mounted.element.getAttribute('data-test'), 'plain')
    assert.equal(mounted.element.hasAttribute('role'), false)
    assert.equal(mounted.element.hasAttribute('aria-valuenow'), false)
    assert.equal(mounted.element.hasAttribute('data-progressing'), false)
    assert.equal(mounted.element.style.getPropertyValue('--progress-value'), '')

    await mounted.unmount()

    assert.equal(mounted.container.querySelector('[role="progressbar"]'), null)
  })
})
