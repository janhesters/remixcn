import { createRoot, css, on, ref } from 'remix/component'
import type { Handle, MixValue, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'
import { onSliderChange, slider, SliderChangeEvent, SliderError } from './slider.tsx'
import type { SliderCommitEvent, SliderContextProps } from './slider.tsx'

// 212px wide with a 12px thumb leaves 200px of travel, so 2px is one percent.
const frame = 'width: 212px; height: 240px; padding: 0; font-size: 16px; --spacing: 0.25rem'

interface SliderProps extends Omit<SliderContextProps, 'children'> {
  'aria-label'?: string
  'aria-labelledby'?: string
  /** One name per thumb; a thumb without one takes the slider's own label. */
  thumbLabels?: string[]
  name?: string
  form?: string
  /** The first thumb's id. */
  id?: string
  mix?: MixValue<HTMLDivElement>
}

/**
 * A slider as a caller composes it: the Context, a root with its track and
 * range, and one native input per value, named as the caller names them.
 */
function Slider(handle: Handle<SliderProps>) {
  return () => {
    let {
      'aria-label': label,
      'aria-labelledby': labelledBy,
      thumbLabels,
      name,
      form,
      id,
      mix,
      ...context
    } = handle.props
    let source = context.value ?? context.defaultValue ?? 0
    let count = typeof source === 'number' ? 1 : source.length
    let multiple = count > 1

    return (
      <slider.Context {...context}>
        <div
          aria-label={multiple ? label : undefined}
          aria-labelledby={multiple ? labelledBy : undefined}
          mix={[slider.root(), mix]}
        >
          <div mix={slider.track()}>
            <div mix={slider.range()} />
          </div>
          {Array.from({ length: count }, (_, index) => (
            <input
              key={index}
              type="range"
              id={index === 0 ? id : undefined}
              name={name}
              form={form}
              aria-label={thumbLabels?.[index] ?? label}
              aria-labelledby={thumbLabels?.[index] ? undefined : labelledBy}
              mix={slider.thumb(index)}
            />
          ))}
        </div>
      </slider.Context>
    )
  }
}

function mount(t: TestContext, node: RemixNode) {
  let result = render(<div style={frame}>{node}</div>)
  t.after(result.cleanup)
  return result
}

function thumbs(container: HTMLElement) {
  return [...container.querySelectorAll<HTMLInputElement>('input[data-slot="slider-thumb"]')]
}

function slot(container: HTMLElement, name: string) {
  let element = container.querySelector<HTMLElement>(`[data-slot="${name}"]`)
  assert.ok(element, `no ${name}`)
  return element
}

/** Records what the slider tells its ancestors, in order. */
function record(container: HTMLElement) {
  let log: string[] = []
  container.addEventListener(SliderChangeEvent.type, (event) => {
    let change = event as SliderChangeEvent
    log.push(`change ${change.reason} ${change.index} [${change.values.join(', ')}]`)
  })
  container.addEventListener('remixcn:slider-commit', (event) => {
    let commit = event as SliderCommitEvent
    log.push(`commit ${commit.reason} ${commit.index} [${commit.values.join(', ')}]`)
  })
  container.addEventListener('input', (event) => log.push(`input ${(event.target as HTMLInputElement).value}`))
  container.addEventListener('change', (event) => log.push(`native change ${(event.target as HTMLInputElement).value}`))
  return log
}

function press(input: HTMLInputElement, key: string, init: KeyboardEventInit = {}) {
  let event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init })
  input.dispatchEvent(event)
  return event
}

/** Where a value sits on screen, for a pointer event. */
function at(container: HTMLElement, fraction: number, axis: 'x' | 'y' = 'x') {
  let rect = slot(container, 'slider').getBoundingClientRect()
  if (axis === 'y')
    return { clientX: rect.left + rect.width / 2, clientY: rect.bottom - 6 - fraction * (rect.height - 12) }
  return { clientX: rect.left + 6 + fraction * (rect.width - 12), clientY: rect.top + rect.height / 2 }
}

/** A pointer event as a mouse with its main button down sends it, or a touch with `pointerType`. */
function pointer(
  target: Element,
  type: string,
  position: { clientX: number; clientY: number },
  init: PointerEventInit = {},
) {
  target.dispatchEvent(
    new PointerEvent(type, {
      bubbles: true,
      cancelable: true,
      pointerId: 7,
      pointerType: 'mouse',
      isPrimary: true,
      button: type === 'pointermove' ? -1 : 0,
      buttons: type === 'pointerup' || type === 'pointercancel' ? 0 : 1,
      ...position,
      ...init,
    }),
  )
}

function values(container: HTMLElement) {
  return thumbs(container).map((input) => input.value)
}

describe('Slider keyboard', () => {
  it('moves by a step with the arrows, a large step with Page Up, Page Down and Shift, and to the ends with Home and End', async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Volume" defaultValue={50} />)
    let [thumb] = thumbs(container)
    let moves: Array<[string, KeyboardEventInit, string]> = [
      ['ArrowRight', {}, '51'],
      ['ArrowUp', {}, '52'],
      ['ArrowLeft', {}, '51'],
      ['ArrowDown', {}, '50'],
      ['PageUp', {}, '60'],
      ['PageDown', {}, '50'],
      ['ArrowUp', { shiftKey: true }, '60'],
      ['ArrowLeft', { shiftKey: true }, '50'],
      ['End', {}, '100'],
      ['Home', {}, '0'],
    ]

    for (let [key, init, expected] of moves) {
      let event = press(thumb, key, init)
      await act(() => {})
      assert.equal(thumb.value, expected, `${key} ${JSON.stringify(init)}`)
      assert.equal(event.defaultPrevented, true)
    }
  })

  it('fires input and change on the thumb, then a change and a commit with every value, once per key', async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Window" defaultValue={[20, 60]} />)
    let log = record(container)

    await act(() => press(thumbs(container)[1], 'ArrowRight'))

    assert.deepEqual(log, ['change keyboard 1 [20, 61]', 'input 61', 'native change 61', 'commit keyboard 1 [20, 61]'])
  })

  it('stays put and tells no one at an end, but keeps the key from scrolling the page', async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Volume" defaultValue={100} />)
    let log = record(container)

    let event = press(thumbs(container)[0], 'PageUp')
    await act(() => {})

    assert.equal(event.defaultPrevented, true)
    assert.deepEqual(log, [])
  })

  it('leaves other keys and shortcuts to the browser', async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Volume" defaultValue={50} />)

    for (let [key, init] of [
      ['Tab', {}],
      ['a', {}],
      ['ArrowRight', { altKey: true }],
      ['Home', { metaKey: true }],
    ] as const) {
      let event = press(thumbs(container)[0], key, init)
      await act(() => {})
      assert.equal(event.defaultPrevented, false, key)
    }
    assert.deepEqual(values(container), ['50'])
  })

  it('keeps fractional steps exact', async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Temperature" defaultValue={0.7} max={1} step={0.1} />)
    let [thumb] = thumbs(container)

    await act(() => press(thumb, 'ArrowRight'))
    assert.equal(thumb.value, '0.8')
    await act(() => press(thumb, 'ArrowRight'))
    await act(() => press(thumb, 'ArrowRight'))
    assert.equal(thumb.value, '1')
    await act(() => press(thumb, 'PageDown'))
    assert.equal(thumb.value, '0.9')
  })

  it('reverses the left and right arrows in right-to-left text, but not up and down', async (t) => {
    let { container, act } = mount(
      t,
      <div dir="rtl">
        <Slider aria-label="Volume" defaultValue={50} />
      </div>,
    )
    let [thumb] = thumbs(container)

    await act(() => press(thumb, 'ArrowRight'))
    assert.equal(thumb.value, '49')
    await act(() => press(thumb, 'ArrowLeft'))
    await act(() => press(thumb, 'ArrowLeft'))
    assert.equal(thumb.value, '51')
    await act(() => press(thumb, 'ArrowUp'))
    assert.equal(thumb.value, '52')
  })

  it('moves a vertical thumb up with the up and right arrows, also in right-to-left text', async (t) => {
    let { container, act } = mount(
      t,
      <div dir="rtl">
        <Slider aria-label="Bass" orientation="vertical" defaultValue={50} />
      </div>,
    )
    let [thumb] = thumbs(container)

    await act(() => press(thumb, 'ArrowUp'))
    await act(() => press(thumb, 'ArrowRight'))
    assert.equal(thumb.value, '52')
    await act(() => press(thumb, 'ArrowLeft'))
    assert.equal(thumb.value, '51')
  })

  it("stops a thumb at its neighbour, minus the minimum steps, and keeps each thumb's input and name", async (t) => {
    let { container, act } = mount(
      t,
      <Slider
        thumbLabels={['Minimum price', 'Maximum price']}
        defaultValue={[200, 300]}
        max={1000}
        step={10}
        minStepsBetweenValues={5}
      />,
    )
    let [low, high] = thumbs(container)

    await act(() => press(low, 'End'))
    assert.deepEqual(values(container), ['250', '300'])
    await act(() => press(low, 'PageUp'))
    assert.deepEqual(values(container), ['250', '300'])
    await act(() => press(high, 'Home'))
    assert.deepEqual(values(container), ['250', '300'])
    await act(() => press(high, 'End'))
    assert.deepEqual(values(container), ['250', '1000'])

    assert.deepEqual(thumbs(container), [low, high])
    assert.deepEqual(
      [low, high].map((input) => input.getAttribute('aria-label')),
      ['Minimum price', 'Maximum price'],
    )
  })

  it('ignores keys while disabled', async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Volume" defaultValue={50} disabled />)
    let log = record(container)

    await act(() => press(thumbs(container)[0], 'ArrowRight'))

    assert.deepEqual(values(container), ['50'])
    assert.deepEqual(log, [])
  })
})

describe('Slider pointer', () => {
  it('moves the nearest thumb to a pressed spot on the track, focuses it, and commits on release', async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Window" defaultValue={[20, 60]} />)
    let log = record(container)
    let control = slot(container, 'slider')

    await act(() => pointer(control, 'pointerdown', at(container, 0.7)))
    assert.deepEqual(values(container), ['20', '70'])
    assert.equal(document.activeElement, thumbs(container)[1])
    assert.equal(slot(container, 'slider').hasAttribute('data-dragging'), true)
    assert.equal(thumbs(container)[1].hasAttribute('data-dragging'), true)

    await act(() => pointer(control, 'pointerup', at(container, 0.7)))
    assert.equal(slot(container, 'slider').hasAttribute('data-dragging'), false)
    assert.deepEqual(log, [
      'change track-press 1 [20, 70]',
      'input 70',
      'native change 70',
      'commit track-press 1 [20, 70]',
    ])
  })

  it('drags a thumb, snapping to steps, and commits once when the drag ends', async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Volume" defaultValue={20} step={10} />)
    let log = record(container)
    let control = slot(container, 'slider')

    await act(() => pointer(thumbs(container)[0], 'pointerdown', at(container, 0.2)))
    await act(() => pointer(control, 'pointermove', at(container, 0.33)))
    await act(() => pointer(control, 'pointermove', at(container, 0.36)))
    await act(() => pointer(control, 'pointermove', at(container, 1.4)))
    await act(() => pointer(control, 'pointerup', at(container, 1.4)))

    assert.deepEqual(values(container), ['100'])
    assert.deepEqual(log, [
      'change drag 0 [30]',
      'input 30',
      'change drag 0 [40]',
      'input 40',
      'change drag 0 [100]',
      'input 100',
      'native change 100',
      'commit drag 0 [100]',
    ])
  })

  it('pushes the neighbour of a dragged thumb by default, keeps it there on the way back, and commits both', async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Window" defaultValue={[20, 60]} minStepsBetweenValues={5} />)
    let log = record(container)
    let control = slot(container, 'slider')

    await act(() => pointer(control, 'pointerdown', at(container, 0.2)))
    await act(() => pointer(control, 'pointermove', at(container, 0.9)))
    assert.deepEqual(values(container), ['90', '95'])
    await act(() => pointer(control, 'pointermove', at(container, 0.3)))
    await act(() => pointer(control, 'pointerup', at(container, 0.3)))

    assert.deepEqual(values(container), ['30', '95'])
    assert.equal(document.activeElement, thumbs(container)[0])
    assert.deepEqual(log, [
      'change drag 0 [90, 95]',
      'input 90',
      'input 95',
      'change drag 0 [30, 95]',
      'input 30',
      'native change 30',
      'native change 95',
      'commit drag 0 [30, 95]',
    ])
  })

  it('pushes the other way, and every thumb in turn on a slider with more than two', async (t) => {
    let { container, act } = mount(
      t,
      <Slider aria-label="Window" defaultValue={[10, 40, 70]} minStepsBetweenValues={5} />,
    )
    let control = slot(container, 'slider')

    await act(() => pointer(control, 'pointerdown', at(container, 0.1)))
    await act(() => pointer(control, 'pointermove', at(container, 1.2)))
    await act(() => pointer(control, 'pointerup', at(container, 1.2)))
    assert.deepEqual(values(container), ['90', '95', '100'])

    await act(() => pointer(control, 'pointerdown', at(container, 1)))
    await act(() => pointer(control, 'pointermove', at(container, 0)))
    await act(() => pointer(control, 'pointerup', at(container, 0)))
    assert.deepEqual(values(container), ['0', '5', '10'])
  })

  it("stops a dragged thumb at its neighbour with thumbCollisionBehavior 'none'", async (t) => {
    let { container, act } = mount(
      t,
      <Slider aria-label="Window" defaultValue={[20, 60]} minStepsBetweenValues={5} thumbCollisionBehavior="none" />,
    )
    let control = slot(container, 'slider')

    await act(() => pointer(control, 'pointerdown', at(container, 0.2)))
    await act(() => pointer(control, 'pointermove', at(container, 0.9)))
    await act(() => pointer(control, 'pointerup', at(container, 0.9)))

    assert.deepEqual(values(container), ['55', '60'])
  })

  it('returns every thumb a canceled drag pushed to where it started, and commits nothing', async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Window" defaultValue={[20, 60]} />)
    let log = record(container)
    let control = slot(container, 'slider')

    await act(() => pointer(control, 'pointerdown', at(container, 0.2), { pointerType: 'touch' }))
    await act(() => pointer(control, 'pointermove', at(container, 0.8), { pointerType: 'touch' }))
    assert.deepEqual(values(container), ['80', '80'])
    await act(() => pointer(control, 'pointercancel', at(container, 0.8), { pointerType: 'touch' }))

    assert.deepEqual(values(container), ['20', '60'])
    assert.deepEqual(log.slice(-3), ['change cancel 0 [20, 60]', 'input 20', 'input 60'])
    assert.ok(!log.some((entry) => entry.startsWith('commit') || entry.startsWith('native change')), log.join('; '))
  })

  it('returns a canceled drag to its start within the range the app narrowed during the drag', async (t) => {
    let { container, root, act } = mount(t, <Slider aria-label="Window" defaultValue={[20, 60]} />)
    let log = record(container)
    let control = slot(container, 'slider')

    await act(() => pointer(control, 'pointerdown', at(container, 0.2), { pointerType: 'touch' }))
    await act(() => pointer(control, 'pointermove', at(container, 0.3), { pointerType: 'touch' }))
    assert.deepEqual(values(container), ['30', '60'])
    await act(() => {
      root.render(
        <div style={frame}>
          <Slider aria-label="Window" defaultValue={[20, 60]} max={50} />
        </div>,
      )
    })
    assert.deepEqual(values(container), ['30', '50'])
    await act(() => pointer(control, 'pointercancel', at(container, 0.3), { pointerType: 'touch' }))

    assert.deepEqual(values(container), ['20', '50'], 'the thumbs')
    assert.deepEqual(log.slice(-2), ['change cancel 0 [20, 50]', 'input 20'], log.join('; '))
    assert.ok(!log.some((entry) => entry.startsWith('commit') || entry.startsWith('native change')), log.join('; '))
  })

  it('leaves the keys to stop at a neighbour after a push, so both thumbs still move from the keyboard', async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Window" defaultValue={[25, 50]} />)
    let control = slot(container, 'slider')

    await act(() => pointer(control, 'pointerdown', at(container, 0.25)))
    await act(() => pointer(control, 'pointermove', at(container, 0.8)))
    await act(() => pointer(control, 'pointerup', at(container, 0.8)))
    assert.deepEqual(values(container), ['80', '80'])

    let [lower, upper] = thumbs(container)
    await act(() => press(lower, 'ArrowRight'))
    assert.deepEqual(values(container), ['80', '80'])
    await act(() => press(lower, 'PageDown'))
    await act(() => press(lower, 'End'))
    assert.deepEqual(values(container), ['80', '80'])
    await act(() => press(lower, 'ArrowLeft'))
    assert.deepEqual(values(container), ['79', '80'])
    await act(() => press(upper, 'Home'))
    assert.deepEqual(values(container), ['79', '79'])
    await act(() => press(upper, 'PageUp'))
    await act(() => press(upper, 'End'))
    assert.deepEqual(values(container), ['79', '100'])
  })

  it('lets the pointer pick which of two thumbs on the same value moves', async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Window" defaultValue={[100, 100]} />)
    let control = slot(container, 'slider')

    await act(() => pointer(control, 'pointerdown', at(container, 1)))
    assert.deepEqual(values(container), ['100', '100'])
    await act(() => pointer(control, 'pointermove', at(container, 0.8)))
    await act(() => pointer(control, 'pointerup', at(container, 0.8)))
    assert.deepEqual(values(container), ['80', '100'])
    assert.equal(document.activeElement, thumbs(container)[0])

    await act(() => pointer(control, 'pointerdown', at(container, 0.8)))
    await act(() => pointer(control, 'pointermove', at(container, 0.9)))
    await act(() => pointer(control, 'pointerup', at(container, 0.9)))
    assert.deepEqual(values(container), ['90', '100'])
  })

  it('returns to where the drag started when the browser cancels it, and commits nothing', async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Volume" defaultValue={30} />)
    let log = record(container)
    let control = slot(container, 'slider')

    await act(() => pointer(control, 'pointerdown', at(container, 0.5), { pointerType: 'touch' }))
    await act(() => pointer(control, 'pointermove', at(container, 0.6), { pointerType: 'touch' }))
    await act(() => pointer(control, 'pointercancel', at(container, 0.6), { pointerType: 'touch' }))
    await act(() => pointer(control, 'pointerup', at(container, 0.6), { pointerType: 'touch' }))

    assert.deepEqual(values(container), ['30'])
    assert.deepEqual(log, [
      'change track-press 0 [50]',
      'input 50',
      'change drag 0 [60]',
      'input 60',
      'change cancel 0 [30]',
      'input 30',
    ])
    assert.equal(slot(container, 'slider').hasAttribute('data-dragging'), false)
  })

  it('reads a right-to-left track from the right and a vertical track from the bottom', async (t) => {
    let { container, act } = mount(
      t,
      <div dir="rtl">
        <Slider aria-label="Volume" defaultValue={50} />
      </div>,
    )
    let control = slot(container, 'slider')
    await act(() => pointer(control, 'pointerdown', at(container, 0.1)))
    await act(() => pointer(control, 'pointerup', at(container, 0.1)))
    assert.deepEqual(values(container), ['90'])

    let vertical = mount(t, <Slider aria-label="Bass" orientation="vertical" defaultValue={50} />)
    let verticalControl = slot(vertical.container, 'slider')
    await vertical.act(() => pointer(verticalControl, 'pointerdown', at(vertical.container, 0.75, 'y')))
    await vertical.act(() => pointer(verticalControl, 'pointerup', at(vertical.container, 0.75, 'y')))
    assert.deepEqual(values(vertical.container), ['75'])
  })

  it('takes presses on a band of at least 24px across the track, around the 12px thumbs', async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Volume" defaultValue={50} />)
    let control = slot(container, 'slider')
    let band = control.getBoundingClientRect()
    let input = thumbs(container)[0].getBoundingClientRect()
    let edge = { clientX: at(container, 0.8).clientX, clientY: band.top + 1 }

    assert.equal(band.height, 24)
    assert.equal(input.height, 12)
    assert.equal(input.top - band.top, 6)
    assert.equal(document.elementFromPoint(edge.clientX, edge.clientY), control)
    await act(() => pointer(control, 'pointerdown', edge))
    await act(() => pointer(control, 'pointerup', edge))
    assert.deepEqual(values(container), ['80'])

    let vertical = mount(t, <Slider aria-label="Bass" orientation="vertical" defaultValue={50} />)
    let verticalBand = slot(vertical.container, 'slider').getBoundingClientRect()
    let verticalInput = thumbs(vertical.container)[0].getBoundingClientRect()
    assert.equal(verticalBand.width, 24)
    assert.equal(verticalInput.width, 12)
    assert.equal(verticalInput.left - verticalBand.left, 6)
  })

  it('takes a thumb up to 13px from its center without moving it, and keeps that distance while dragging', async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Volume" defaultValue={50} />)
    let control = slot(container, 'slider')
    let center = at(container, 0.5)
    let near = { clientX: center.clientX + 12, clientY: center.clientY - 12 }

    await act(() => pointer(control, 'pointerdown', near))
    assert.deepEqual(values(container), ['50'])
    assert.equal(document.activeElement, thumbs(container)[0])
    await act(() => pointer(control, 'pointermove', { ...near, clientX: near.clientX + 20 }))
    assert.deepEqual(values(container), ['60'])
    await act(() => pointer(control, 'pointerup', { ...near, clientX: near.clientX + 20 }))

    // Past that square, a press moves the thumb to the pointer.
    let past = { ...at(container, 0.6), clientX: at(container, 0.6).clientX + 14 }
    await act(() => pointer(control, 'pointerdown', past))
    await act(() => pointer(control, 'pointerup', past))
    assert.deepEqual(values(container), ['67'])
  })

  it('takes a vertical and a right-to-left thumb off its center too', async (t) => {
    let vertical = mount(t, <Slider aria-label="Bass" orientation="vertical" defaultValue={50} />)
    let bass = slot(vertical.container, 'slider')
    let travel = bass.getBoundingClientRect().height - 12
    let above = at(vertical.container, 0.5, 'y')
    above.clientY -= 10
    await vertical.act(() => pointer(bass, 'pointerdown', above))
    assert.deepEqual(values(vertical.container), ['50'])
    let up = { ...above, clientY: above.clientY - travel / 4 }
    await vertical.act(() => pointer(bass, 'pointermove', up))
    await vertical.act(() => pointer(bass, 'pointerup', up))
    assert.deepEqual(values(vertical.container), ['75'])

    let rtl = mount(
      t,
      <div dir="rtl">
        <Slider aria-label="Volume" defaultValue={20} />
      </div>,
    )
    let volume = slot(rtl.container, 'slider')
    let beside = at(rtl.container, 0.8)
    beside.clientX += 10
    await rtl.act(() => pointer(volume, 'pointerdown', beside))
    assert.deepEqual(values(rtl.container), ['20'])
    let left = { ...beside, clientX: beside.clientX - 20 }
    await rtl.act(() => pointer(volume, 'pointermove', left))
    await rtl.act(() => pointer(volume, 'pointerup', left))
    assert.deepEqual(values(rtl.container), ['30'])
  })

  it('reaches past the end of the track only where a thumb sits there', async (t) => {
    let { container } = mount(
      t,
      <div style="padding: 20px">
        <Slider aria-label="Volume" defaultValue={100} />
      </div>,
    )
    let control = slot(container, 'slider')
    let rect = control.getBoundingClientRect()
    let middle = rect.top + rect.height / 2

    assert.equal(document.elementFromPoint(rect.right + 5, middle), control)
    assert.equal(document.elementFromPoint(rect.right + 5, middle - 12.5), control)
    assert.notEqual(document.elementFromPoint(rect.right + 9, middle), control)
    assert.notEqual(document.elementFromPoint(rect.left - 5, middle), control)
  })

  it('marks the thumb a press would take while the mouse rests near it, and not on a disabled slider', async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Window" defaultValue={[20, 60]} />)
    let control = slot(container, 'slider')
    let hovered = () => thumbs(container).map((input) => input.hasAttribute('data-hover'))
    let near = { ...at(container, 0.6), clientX: at(container, 0.6).clientX + 12 }

    await act(() => pointer(control, 'pointermove', near, { buttons: 0 }))
    assert.deepEqual(hovered(), [false, true])
    await act(() => pointer(control, 'pointermove', at(container, 0.4), { buttons: 0 }))
    assert.deepEqual(hovered(), [false, false])
    await act(() => pointer(control, 'pointermove', near, { buttons: 0 }))
    await act(() => pointer(control, 'pointerleave', near, { buttons: 0 }))
    assert.deepEqual(hovered(), [false, false])

    let disabled = mount(t, <Slider aria-label="Volume" defaultValue={60} disabled />)
    let still = slot(disabled.container, 'slider')
    await disabled.act(() => pointer(still, 'pointermove', at(disabled.container, 0.6), { buttons: 0 }))
    assert.equal(thumbs(disabled.container)[0].hasAttribute('data-hover'), false)
    assert.equal(getComputedStyle(still).cursor, 'default')
  })

  it('holds a touch that starts on a thumb or the track, and leaves one beside them to the page', async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Volume" defaultValue={50} />)
    let control = slot(container, 'slider')
    // Desktop engines have no TouchEvent to construct, so a plain event stands in for the touchstart after the press.
    let held = async (target: Element, spot: { clientX: number; clientY: number }) => {
      let touch = new Event('touchstart', { bubbles: true, cancelable: true })
      await act(() => pointer(target, 'pointerdown', spot, { pointerType: 'touch' }))
      target.dispatchEvent(touch)
      await act(() => pointer(control, 'pointercancel', spot, { pointerType: 'touch' }))
      return touch.defaultPrevented
    }
    let beside = { ...at(container, 0.8), clientY: at(container, 0.8).clientY - 9 }

    assert.equal(await held(thumbs(container)[0], at(container, 0.5)), true)
    assert.equal(await held(slot(container, 'slider-track'), at(container, 0.8)), true)
    assert.equal(await held(control, beside), false)
  })

  it('ignores other mouse buttons and a disabled slider', async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Volume" defaultValue={50} />)
    await act(() => pointer(slot(container, 'slider'), 'pointerdown', at(container, 0.9), { button: 2 }))
    assert.deepEqual(values(container), ['50'])

    let disabled = mount(t, <Slider aria-label="Volume" defaultValue={50} disabled />)
    await disabled.act(() => pointer(slot(disabled.container, 'slider'), 'pointerdown', at(disabled.container, 0.9)))
    assert.deepEqual(values(disabled.container), ['50'])
  })

  it('drops a drag when the slider is removed, so a late pointer event changes and commits nothing', async (t) => {
    let changes: string[] = []
    let { container, root, act } = mount(t, <Slider aria-label="Volume" defaultValue={30} />)
    container.addEventListener('remixcn:slider-change', (event) => changes.push((event as SliderChangeEvent).reason))
    container.addEventListener('remixcn:slider-commit', (event) =>
      changes.push(`commit ${(event as SliderCommitEvent).reason}`),
    )
    let control = slot(container, 'slider')

    let far = at(container, 0.9)

    await act(() => pointer(control, 'pointerdown', at(container, 0.5)))
    root.render(<div style={frame} />)
    root.flush()
    assert.equal(control.isConnected, false)

    // A listener left behind would still run, and fail without its slider.
    let errors: string[] = []
    let onError = (event: ErrorEvent) => {
      event.preventDefault()
      errors.push(event.message)
    }
    window.addEventListener('error', onError)
    pointer(control, 'pointermove', far)
    pointer(control, 'pointerup', far)
    container.append(control)
    pointer(control, 'pointermove', far)
    pointer(control, 'pointerup', far)
    control.remove()
    window.removeEventListener('error', onError)

    assert.deepEqual(changes, ['track-press'])
    assert.deepEqual(errors, [])
  })

  it('cancels a drag when the slider becomes disabled', async (t) => {
    let { container, root, act } = mount(t, <Slider aria-label="Volume" defaultValue={30} />)
    let log = record(container)
    let control = slot(container, 'slider')

    await act(() => pointer(control, 'pointerdown', at(container, 0.5)))
    await act(() => {
      root.render(
        <div style={frame}>
          <Slider aria-label="Volume" defaultValue={30} disabled />
        </div>,
      )
    })
    await act(() => pointer(control, 'pointerup', at(container, 0.5)))

    assert.deepEqual(values(container), ['30'])
    assert.deepEqual(log.slice(-2), ['change cancel 0 [30]', 'input 30'])
    assert.equal(
      log.some((entry) => entry.startsWith('commit')),
      false,
    )
  })

  it("ends a drag whose thumb the owner removes, and keeps the owner's new value", async (t) => {
    let setValue!: (next: number[]) => void
    function Owner(handle: Handle) {
      let value = [20, 60]
      setValue = (next) => {
        value = next
        handle.update()
      }
      return () => (
        <div mix={onSliderChange((event) => setValue([...event.values]))}>
          <Slider aria-label="Window" value={value} />
        </div>
      )
    }
    let { container, act } = mount(t, <Owner />)
    let log = record(container)
    let control = slot(container, 'slider')

    await act(() => pointer(control, 'pointerdown', at(container, 0.7)))
    assert.deepEqual(values(container), ['20', '70'])
    log.length = 0
    await act(() => setValue([30]))
    await act(() => pointer(control, 'pointermove', at(container, 0.9)))
    await act(() => pointer(control, 'pointerup', at(container, 0.9)))

    assert.deepEqual(values(container), ['30'])
    assert.deepEqual(log, [])
    assert.equal(slot(container, 'slider').hasAttribute('data-dragging'), false)
  })

  it('takes no pointer or key input inside a disabled fieldset', async (t) => {
    let { container, act } = mount(
      t,
      <fieldset disabled>
        <Slider aria-label="Volume" defaultValue={40} />
      </fieldset>,
    )
    let log = record(container)
    let [thumb] = thumbs(container)

    await act(() => pointer(slot(container, 'slider'), 'pointerdown', at(container, 0.9)))
    await act(() => pointer(slot(container, 'slider'), 'pointerup', at(container, 0.9)))
    await act(() => press(thumb, 'End'))

    assert.equal(thumb.matches(':disabled'), true)
    assert.equal(getComputedStyle(slot(container, 'slider')).opacity, '0.5')
    assert.deepEqual(values(container), ['40'])
    assert.deepEqual(log, [])
  })

  it('cancels a drag when its fieldset becomes disabled, and commits nothing', async (t) => {
    let { container, act } = mount(
      t,
      <fieldset>
        <Slider aria-label="Volume" defaultValue={40} />
      </fieldset>,
    )
    let log = record(container)
    let control = slot(container, 'slider')

    await act(() => pointer(control, 'pointerdown', at(container, 0.5)))
    container.querySelector('fieldset')!.disabled = true
    await act(() => pointer(control, 'pointermove', at(container, 0.9)))
    await act(() => pointer(control, 'pointerup', at(container, 0.9)))

    assert.deepEqual(values(container), ['40'])
    assert.deepEqual(log, ['change track-press 0 [50]', 'input 50', 'change cancel 0 [40]', 'input 40'])
    assert.equal(slot(container, 'slider').hasAttribute('data-dragging'), false)
  })
})

describe('Slider values', () => {
  it('shows only its value prop when controlled, and follows the owner that renders the change', async (t) => {
    function Controlled(handle: Handle<{ follow: boolean }>) {
      let value = [20, 60]
      return () => (
        <div
          mix={onSliderChange((event) => {
            if (!handle.props.follow) return
            value = [...event.values]
            handle.update()
          })}
        >
          <output>{value.join(', ')}</output>
          <Slider aria-label="Window" value={value} />
        </div>
      )
    }

    let following = mount(t, <Controlled follow />)
    await following.act(() => press(thumbs(following.container)[0], 'ArrowRight'))
    assert.deepEqual(values(following.container), ['21', '60'])
    assert.equal(following.container.querySelector('output')?.textContent, '21, 60')

    let fixed = mount(t, <Controlled follow={false} />)
    let log = record(fixed.container)
    await fixed.act(() => press(thumbs(fixed.container)[0], 'ArrowRight'))
    await fixed.act(() => pointer(slot(fixed.container, 'slider'), 'pointerdown', at(fixed.container, 0.9)))
    await fixed.act(() => pointer(slot(fixed.container, 'slider'), 'pointerup', at(fixed.container, 0.9)))
    assert.deepEqual(values(fixed.container), ['20', '60'])
    assert.deepEqual(
      log.filter((entry) => entry.startsWith('change')),
      ['change keyboard 0 [21, 60]', 'change track-press 1 [20, 90]'],
    )
  })

  it('follows new props: a new controlled value, a changed range, and more thumbs', async (t) => {
    let { container, root, act } = mount(t, <Slider aria-label="Window" value={[20, 60]} />)
    let [first] = thumbs(container)
    let show = (node: RemixNode) =>
      act(() => {
        root.render(<div style={frame}>{node}</div>)
      })

    await show(<Slider aria-label="Window" value={[30, 70]} />)
    assert.deepEqual(values(container), ['30', '70'])

    await show(<Slider aria-label="Window" value={[25, 70]} max={50} step={20} />)
    assert.deepEqual(values(container), ['20', '40'])
    assert.equal(thumbs(container)[0].max, '50')

    await show(<Slider aria-label="Window" thumbLabels={['Start', 'Middle', 'End']} value={[10, 40, 90]} />)
    assert.deepEqual(values(container), ['10', '40', '90'])
    assert.equal(thumbs(container)[0], first)
    assert.deepEqual(
      thumbs(container).map((input) => input.getAttribute('aria-label')),
      ['Start', 'Middle', 'End'],
    )
  })

  it('keeps its own value across renders, and clamps it to a changed range', async (t) => {
    let { container, root, act } = mount(t, <Slider aria-label="Volume" defaultValue={50} />)
    await act(() => press(thumbs(container)[0], 'End'))

    await act(() => {
      root.render(
        <div style={frame}>
          <Slider aria-label="Volume" defaultValue={10} max={80} />
        </div>,
      )
    })

    assert.deepEqual(values(container), ['80'])
  })

  it('keeps the clamped value as its own once the range opens again', async (t) => {
    let { container, root, act } = mount(t, <Slider aria-label="Volume" defaultValue={80} />)
    let show = (max: number) =>
      act(() => {
        root.render(
          <div style={frame}>
            <Slider aria-label="Volume" defaultValue={80} max={max} />
          </div>,
        )
      })

    await show(50)
    assert.deepEqual(values(container), ['50'])
    await show(100)
    assert.deepEqual(values(container), ['50'])
  })

  it('adopts a value that assistive technology sets on a thumb, inside its bounds', async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Window" defaultValue={[20, 60]} />)
    let log = record(container)
    let [low] = thumbs(container)

    await act(() => {
      low.value = '95'
      low.dispatchEvent(new Event('input', { bubbles: true }))
      low.dispatchEvent(new Event('change', { bubbles: true }))
    })

    assert.deepEqual(values(container), ['60', '60'])
    assert.deepEqual(log, ['change input 0 [60, 60]', 'input 60', 'commit input 0 [60, 60]', 'native change 60'])
  })

  it('commits nothing for a value assistive technology sets when a listener cancels its change', async (t) => {
    let { container, act } = mount(
      t,
      <Slider
        aria-label="Volume"
        defaultValue={75}
        mix={onSliderChange((event) => {
          if (event.reason === 'input') event.preventDefault()
        })}
      />,
    )
    let log = record(container)
    let [volume] = thumbs(container)

    await act(() => {
      volume!.value = '100'
      volume!.dispatchEvent(new Event('input', { bubbles: true }))
      volume!.dispatchEvent(new Event('change', { bubbles: true }))
    })

    assert.deepEqual(values(container), ['75'])
    assert.deepEqual(log, ['change input 0 [100]', 'input 75', 'native change 75'])
  })

  it("tells assistive technology each thumb's bounds, which follow its neighbours", async (t) => {
    let { container, act } = mount(t, <Slider aria-label="Window" defaultValue={[25, 50]} minStepsBetweenValues={5} />)
    let bounds = () =>
      thumbs(container).map((input) => [input.getAttribute('aria-valuemin'), input.getAttribute('aria-valuemax')])

    assert.deepEqual(bounds(), [
      [null, '45'],
      ['30', null],
    ])
    await act(() => press(thumbs(container)[1], 'End'))
    assert.deepEqual(bounds(), [
      [null, '95'],
      ['30', null],
    ])
    assert.deepEqual(
      thumbs(container).map((input) => [input.min, input.max]),
      [
        ['0', '100'],
        ['0', '100'],
      ],
    )
  })

  it('keeps separate values for separate sliders', async (t) => {
    let { container, act } = mount(
      t,
      <div>
        <Slider aria-label="Bass" defaultValue={50} />
        <Slider aria-label="Treble" defaultValue={50} />
      </div>,
    )

    await act(() => press(thumbs(container)[0], 'ArrowRight'))
    await act(() => press(thumbs(container)[1], 'Home'))

    assert.deepEqual(values(container), ['51', '0'])
  })

  it('reports a developer error for an invalid range', (t) => {
    let container = document.createElement('div')
    document.body.append(container)
    let root = createRoot(container)
    let errors: unknown[] = []
    root.addEventListener('error', (event) => errors.push(event.error))
    t.after(() => {
      root.dispose()
      container.remove()
    })

    root.render(<Slider aria-label="Volume" step={0} />)
    root.flush()

    assert.equal(errors.length, 1)
    assert.ok(errors[0] instanceof SliderError)
    assert.match((errors[0] as Error).message, /^Slider: step must be a positive finite number, got 0$/)
  })
})

describe('Slider in a form', () => {
  it('submits one value per thumb under its name, from the lowest, and nothing while disabled', async (t) => {
    let { container, act } = mount(
      t,
      <form>
        <Slider name="price" thumbLabels={['Minimum', 'Maximum']} defaultValue={[800, 200]} max={1000} step={10} />
        <Slider name="quiet" aria-label="Quiet hours" defaultValue={[22, 6]} max={24} disabled />
      </form>,
    )
    let form = container.querySelector('form')!

    assert.deepEqual(new FormData(form).getAll('price'), ['200', '800'])
    assert.deepEqual(new FormData(form).getAll('quiet'), [])

    await act(() => press(thumbs(container)[0], 'PageUp'))
    assert.deepEqual(new FormData(form).getAll('price'), ['300', '800'])
  })

  it('returns to its default value on reset and tells its listeners', async (t) => {
    let { container, act } = mount(
      t,
      <form>
        <Slider name="volume" aria-label="Volume" defaultValue={40} />
      </form>,
    )
    let log = record(container)
    let form = container.querySelector('form')!

    await act(() => press(thumbs(container)[0], 'End'))
    log.length = 0
    form.reset()
    await act(() => new Promise((resolve) => setTimeout(resolve, 10)))

    assert.deepEqual(values(container), ['40'])
    assert.deepEqual(new FormData(form).getAll('volume'), ['40'])
    assert.deepEqual(log, ['change reset -1 [40]'])
  })

  it('keeps its value when a listener cancels the reset', async (t) => {
    let { container, act } = mount(
      t,
      <form mix={on('reset', (event) => event.preventDefault())}>
        <Slider name="volume" aria-label="Volume" defaultValue={40} />
      </form>,
    )
    let log = record(container)

    await act(() => press(thumbs(container)[0], 'End'))
    log.length = 0
    container.querySelector('form')!.reset()
    await act(() => new Promise((resolve) => setTimeout(resolve, 10)))

    assert.deepEqual(values(container), ['100'])
    assert.deepEqual(log, [])
  })

  it('asks a controlled owner to return to the value it first rendered on reset', async (t) => {
    function Controlled(handle: Handle<{ follow: boolean }>) {
      let value = 70
      return () => (
        <form
          mix={onSliderChange((event) => {
            if (!handle.props.follow) return
            value = event.values[0]
            handle.update()
          })}
        >
          <Slider name="volume" aria-label="Volume" value={value} />
        </form>
      )
    }
    let wait = () => new Promise((resolve) => setTimeout(resolve, 10))

    let following = mount(t, <Controlled follow />)
    let log = record(following.container)
    await following.act(() => press(thumbs(following.container)[0], 'End'))
    following.container.querySelector('form')!.reset()
    await following.act(wait)
    assert.deepEqual(values(following.container), ['70'])
    assert.deepEqual(log.at(-1), 'change reset -1 [70]')

    let fixed = mount(t, <Controlled follow={false} />)
    let [thumb] = thumbs(fixed.container)
    thumb.defaultValue = '10'
    fixed.container.querySelector('form')!.reset()
    await fixed.act(wait)
    assert.deepEqual(values(fixed.container), ['70'])
  })

  it('submits a value that belongs to another form by its form attribute', async (t) => {
    let { container } = mount(
      t,
      <div>
        <form id="filters" />
        <Slider name="price" form="filters" aria-label="Price" defaultValue={30} />
      </div>,
    )

    assert.deepEqual(new FormData(container.querySelector('form')!).getAll('price'), ['30'])
  })
})

describe('slider.root()', () => {
  it("runs the caller's mixins on the root, and hears changes through onSliderChange", async (t) => {
    let node: HTMLElement | undefined
    let heard: number[][] = []
    let { container, act } = mount(
      t,
      <Slider
        aria-label="Volume"
        defaultValue={50}
        mix={[
          css({ maxWidth: '10rem' }),
          ref((element) => (node = element)),
          on('focusin', () => {
            heard.push([])
          }),
          onSliderChange((event) => {
            heard.push([...event.values])
          }),
        ]}
      />,
    )
    let root = slot(container, 'slider')

    thumbs(container)[0].focus()
    await act(() => press(thumbs(container)[0], 'ArrowRight'))

    assert.equal(node, root)
    assert.equal(getComputedStyle(root).maxWidth, '160px')
    assert.deepEqual(heard, [[], [51]])
  })

  it('keeps the values when a listener cancels the change, and commits nothing', async (t) => {
    let { container, act } = mount(
      t,
      <Slider
        aria-label="Window"
        defaultValue={[20, 60]}
        mix={onSliderChange((event) => {
          if (event.values[1]! > 70) event.preventDefault()
        })}
      />,
    )
    let log = record(container)
    let [low, high] = thumbs(container)

    await act(() => press(high, 'End'))
    await act(() => pointer(slot(container, 'slider'), 'pointerdown', at(container, 0.9)))
    await act(() => pointer(slot(container, 'slider'), 'pointerup', at(container, 0.9)))
    assert.deepEqual(values(container), ['20', '60'])

    await act(() => press(low, 'ArrowRight'))
    assert.deepEqual(values(container), ['21', '60'])
    assert.deepEqual(
      log.filter((entry) => entry.startsWith('commit')),
      ['commit keyboard 0 [21, 60]'],
    )
  })
})

/** The parts of a slider of 0 to 100 around one mounted element. */
function inSlider(props: Omit<SliderContextProps, 'children'>, part: 'root' | 'thumb') {
  return (element: RemixNode) => (
    <div style={frame}>
      <slider.Context {...props}>
        {part === 'root' ? (
          element
        ) : (
          <div mix={slider.root()}>
            <div mix={slider.track()}>
              <div mix={slider.range()} />
            </div>
            {element}
          </div>
        )}
      </slider.Context>
    </div>
  )
}

describe('slider.thumb() on a plain input', () => {
  it('renders a native range input on the server with its value, range, bounds and value text', async () => {
    let html = await serverHtml(
      <input type="range" name="high" aria-label="Maximum" mix={slider.thumb(1)} />,
      (element) => (
        <slider.Context
          defaultValue={[20, 60]}
          max={80}
          step={10}
          minStepsBetweenValues={1}
          format={{ style: 'percent' }}
          locale="en-US"
        >
          {element}
        </slider.Context>
      ),
    )
    let input = new DOMParser().parseFromString(html, 'text/html').querySelector('input')!

    assert.equal(input.type, 'range')
    assert.equal(input.getAttribute('value'), '60')
    assert.deepEqual([input.min, input.max, input.step], ['0', '80', '10'])
    assert.equal(input.getAttribute('aria-valuemin'), '30')
    assert.equal(input.getAttribute('aria-valuemax'), null)
    assert.equal(input.getAttribute('aria-valuetext'), '6,000%')
    assert.equal(input.dataset.slot, 'slider-thumb')
    assert.equal(input.dataset.index, '1')
    assert.equal(input.name, 'high')
  })

  it('moves its own value from the keyboard, and announces it from the input without a root', async (t) => {
    let mounted = await mountMixins<HTMLInputElement>(
      t,
      <input type="range" aria-label="Volume" mix={slider.thumb()} />,
      {
        within: (element) => <slider.Context defaultValue={30}>{element}</slider.Context>,
      },
    )
    let log = record(mounted.container)

    await mounted.act(() => press(mounted.element, 'ArrowUp'))

    assert.equal(mounted.element.value, '31')
    assert.deepEqual(log, ['change keyboard 0 [31]', 'input 31', 'native change 31', 'commit keyboard 0 [31]'])
  })

  it('follows a new index: it takes that value, its bounds and its keys', async (t) => {
    let within = inSlider({ defaultValue: [20, 60], minStepsBetweenValues: 5 }, 'thumb')
    let mounted = await mountMixins<HTMLInputElement>(
      t,
      <input type="range" aria-label="Thumb" mix={slider.thumb(0)} />,
      {
        within,
      },
    )
    assert.deepEqual([mounted.element.value, mounted.element.getAttribute('aria-valuemax')], ['20', '55'])

    let input = mounted.element
    await mounted.update({ element: <input type="range" aria-label="Thumb" mix={slider.thumb(1)} /> })
    assert.equal(mounted.element, input)
    assert.deepEqual(
      [input.value, input.dataset.index, input.getAttribute('aria-valuemin'), input.getAttribute('aria-valuemax')],
      ['60', '1', '25', null],
    )
    await mounted.act(() => press(input, 'End'))
    assert.equal(input.value, '100')
  })

  it('stops taking keys once it leaves the slider', async (t) => {
    let mounted = await mountMixins<HTMLInputElement>(
      t,
      <input type="range" aria-label="Volume" mix={slider.thumb()} />,
      {
        within: inSlider({ defaultValue: 50 }, 'thumb'),
      },
    )
    let input = mounted.element
    await mounted.unmount()

    let event = press(input, 'End')
    assert.equal(event.defaultPrevented, false)
    assert.equal(input.isConnected, false)
  })

  it('keeps a value the user set before the script ran, and announces and commits it once it runs', async (t) => {
    let element = <input type="range" name="volume" aria-label="Volume" mix={slider.thumb()} />
    let within = inSlider({ defaultValue: 40 }, 'thumb')
    let container = document.createElement('div')
    container.innerHTML = await serverHtml(element, within)
    document.body.append(container)
    t.after(() => container.remove())
    container.querySelector('input')!.value = '70'
    let log = record(container)

    let result = render(within(element), { container })
    t.after(result.cleanup)
    await result.act(() => {})

    assert.equal(container.querySelector('input')!.value, '70')
    assert.match(slot(container, 'slider').getAttribute('style') ?? '', /--slider-end: 0\.7/)
    // Remix replays the input and change of a control edited before hydration.
    assert.deepEqual(log, ['change input 0 [70]', 'input 70', 'commit input 0 [70]', 'native change 70'])
  })
  it('commits nothing for a value the user set before the script ran when a listener cancels its change', async (t) => {
    let element = <input type="range" name="volume" aria-label="Volume" mix={slider.thumb()} />
    let within = (node: RemixNode) => (
      <div
        mix={onSliderChange((event) => {
          if (event.reason === 'input') event.preventDefault()
        })}
      >
        {inSlider({ defaultValue: 75 }, 'thumb')(node)}
      </div>
    )
    let container = document.createElement('div')
    container.innerHTML = await serverHtml(element, within)
    document.body.append(container)
    t.after(() => container.remove())
    container.querySelector('input')!.value = '100'
    let log = record(container)

    let result = render(within(element), { container })
    t.after(result.cleanup)
    await result.act(() => {})

    assert.equal(container.querySelector('input')!.value, '75')
    assert.equal(
      log.some((entry) => entry.startsWith('commit')),
      false,
      log.join('; '),
    )
  })
})

describe('slider.root() on a plain element', () => {
  it("renders its slot, orientation and the range it fills on the server, after the caller's style", async () => {
    let html = await serverHtml(<div style="max-width: 10rem" mix={slider.root()} />, (element) => (
      <slider.Context defaultValue={[20, 60]} orientation="vertical" disabled>
        {element}
      </slider.Context>
    ))
    let root = new DOMParser().parseFromString(html, 'text/html').querySelector('div')!

    assert.equal(root.dataset.slot, 'slider')
    assert.equal(root.dataset.orientation, 'vertical')
    assert.equal(root.hasAttribute('data-disabled'), true)
    assert.equal(
      root.getAttribute('style'),
      'max-width: 10rem; --slider-first: 0.2; --slider-start: 0.2; --slider-end: 0.6',
    )
  })

  it('stops its drag when it is removed mid-drag, without a change or a commit', async (t) => {
    let mounted = await mountMixins(t, <div mix={slider.root()} />, {
      within: (element) => (
        <div style={frame}>
          <slider.Context defaultValue={30}>
            {element}
            <input type="range" aria-label="Volume" mix={slider.thumb()} />
          </slider.Context>
        </div>
      ),
    })
    let root = mounted.element
    let log = record(mounted.container)
    let rect = root.getBoundingClientRect()
    let spot = (fraction: number) => ({ clientX: rect.left + 6 + fraction * (rect.width - 12), clientY: rect.top + 12 })

    await mounted.act(() => pointer(root, 'pointerdown', spot(0.5)))
    assert.deepEqual(
      log.filter((entry) => entry.startsWith('change')),
      ['change track-press 0 [50]'],
    )
    await mounted.unmount()
    log.length = 0
    pointer(document.body, 'pointermove', spot(0.9))
    pointer(document.body, 'pointerup', spot(0.9))
    await mounted.act(() => {})

    assert.deepEqual(log, [])
  })
})

describe('slider.track() and slider.range() on plain elements', () => {
  it('render their slots, orientation and whether the range fills from the start', async () => {
    let single = await serverHtml(
      <div mix={slider.track()}>
        <div mix={slider.range()} />
      </div>,
      (element) => (
        <slider.Context defaultValue={40} orientation="vertical">
          {element}
        </slider.Context>
      ),
    )
    let several = await serverHtml(<div mix={slider.range()} />, (element) => (
      <slider.Context defaultValue={[10, 40]}>{element}</slider.Context>
    ))
    let parse = (html: string) => new DOMParser().parseFromString(html, 'text/html')

    let track = parse(single).querySelector<HTMLElement>('[data-slot="slider-track"]')!
    let range = parse(single).querySelector<HTMLElement>('[data-slot="slider-range"]')!
    assert.equal(track.dataset.orientation, 'vertical')
    assert.equal(range.dataset.orientation, 'vertical')
    assert.equal(range.hasAttribute('data-from-start'), true)
    assert.equal(parse(several).querySelector('[data-slot="slider-range"]')!.hasAttribute('data-from-start'), false)
  })
})
