import * as assert from 'remix/assert'
import { createMixin, css } from 'remix/component'
import type { Handle } from 'remix/component'
import { render } from 'remix/component/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { createPopupExit, finishAnimations, topLayer } from '#remixcn/lib/top-layer.ts'
import type { TopLayerOptions } from '#remixcn/lib/top-layer.ts'

function wait(ms = 30) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

const isShown = (element: Element) => element.matches(':popover-open')

// Opacity and translate each take their own time: 60ms and 240ms.
const exitStyles = css({
  transitionProperty: 'opacity, translate',
  transitionDuration: '60ms, 240ms',
  transitionTimingFunction: 'linear',
  '&[data-closed]': { opacity: 0, translate: '0 8px' },
})

interface Control {
  set(open: boolean): Promise<void>
  exited: number
  /** Runs in a task the render queues before the popup's own, so after the render and before the close starts. */
  afterRender?: () => void
}

const beforeTopLayer = createMixin<HTMLElement, [control: Pick<Control, 'afterRender'>]>((handle) => (control) => {
  handle.queueTask(() => control.afterRender?.())
  return handle.element
})

type Exit = TopLayerOptions['exit']

function Popup(handle: Handle<{ control: Control; exit?: Exit; styles?: ReturnType<typeof css> }>) {
  let open = false
  handle.props.control.set = async (next) => {
    open = next
    await handle.update()
  }
  return () => {
    let { control, exit, styles = exitStyles } = handle.props
    return (
      <div
        popover="manual"
        data-testid="popup"
        data-closed={open ? undefined : ''}
        mix={[
          styles,
          beforeTopLayer(control),
          topLayer({
            open,
            exit,
            onExited: () => {
              control.exited++
            },
          }),
        ]}
      >
        <button type="button">Inside</button>
      </div>
    )
  }
}

function mount(t: TestContext, props: { exit?: Exit; styles?: ReturnType<typeof css> } = {}) {
  let control: Control = { set: async () => {}, exited: 0 }
  let result = render(<Popup control={control} {...props} />)
  t.after(result.cleanup)
  let popup = result.container.querySelector<HTMLElement>('[data-testid="popup"]')!
  return { control, popup }
}

describe('topLayer', () => {
  it('keeps a popup the browser opened at rest as it takes it over, and plays the motion of the next opening', async (t) => {
    let set: (open: boolean | null) => Promise<void> = async () => {}
    // Another part measures the popup while it's hidden, so the browser takes the show for a new opening.
    let measured: string[] = []
    let control = { afterRender: () => void measured.push(getComputedStyle(popup).display) }
    let rest = { opacity: 1, transition: 'opacity 240ms linear', '@starting-style': { opacity: 0 } }
    function Taken(handle: Handle) {
      let open: boolean | null = null
      set = async (next) => {
        open = next
        await handle.update()
      }
      return () => (
        <div
          popover={open === null ? 'auto' : 'manual'}
          data-testid="popup"
          mix={[css(rest), beforeTopLayer(control), topLayer({ open, exit: false })]}
        />
      )
    }
    let result = render(<Taken />)
    t.after(result.cleanup)
    let popup = result.container.querySelector<HTMLElement>('[data-testid="popup"]')!
    popup.showPopover()
    for (let animation of popup.getAnimations()) animation.finish()
    await wait()

    await set(true)
    await wait(0)
    assert.ok(isShown(popup) && measured.at(-1) === 'none')
    assert.equal(getComputedStyle(popup).opacity, '1', 'still in view, without fading in again')

    await set(false)
    await wait()
    await set(true)
    await wait(0)
    assert.equal(popup.getAnimations().length, 1, 'the next opening fades in')
  })

  it('hides at once and completes once without motion, as with reduced motion, and with no animation at all', async (t) => {
    let reduced = mount(t, { styles: css({ transition: 'opacity 0s', '&[data-closed]': { opacity: 0 } }) })
    let exit = createPopupExit()
    let still = mount(t, { exit, styles: css({}) })
    for (let { control, popup } of [reduced, still]) {
      await control.set(true)
      assert.equal(isShown(popup), true)
      await control.set(false)
      assert.equal(isShown(popup), false, 'hidden in the same update')
      assert.equal(popup.hasAttribute('inert'), false)
      assert.equal(control.exited, 1)
    }
    exit.finish()
    await wait(30)
    assert.equal(still.control.exited, 1, 'a later finish completes nothing')

    let done = 0
    let element = document.createElement('div')
    element.popover = 'manual'
    document.body.append(element)
    t.after(() => element.remove())
    element.showPopover()
    exit.close(element, () => done++)
    exit.finish()
    assert.equal(done, 1)
  })

  it('stays shown and out of reach until every property finished on its own timing', async (t) => {
    let { control, popup } = mount(t)
    await control.set(true)
    await wait(300)

    await control.set(false)
    assert.equal(isShown(popup), true, 'shown while its exit plays')
    assert.equal(popup.hasAttribute('inert'), true, 'out of reach while it exits')
    let properties = popup.getAnimations().map((animation) => (animation as CSSTransition).transitionProperty)
    assert.deepEqual(properties.sort(), ['opacity', 'translate'], 'each property started at the close')

    await wait(140)
    assert.equal(isShown(popup), true, 'the slower translate still runs after the opacity ended')
    assert.equal(control.exited, 0)

    await wait(200)
    assert.equal(isShown(popup), false)
    assert.equal(popup.hasAttribute('inert'), false)
    assert.equal(control.exited, 1)
  })

  it('keeps a popup reopened during its exit, and the old close hides nothing once it would have ended', async (t) => {
    let { control, popup } = mount(t)
    await control.set(true)
    await wait(300)

    await control.set(false)
    await wait(30)
    await control.set(true)
    assert.equal(isShown(popup), true)
    assert.equal(popup.hasAttribute('inert'), false, 'reachable again at once')

    await wait(400)
    assert.equal(isShown(popup), true, 'the first close never hides it')
    assert.equal(control.exited, 0)

    await control.set(false)
    await wait(400)
    assert.equal(isShown(popup), false, 'the next close does')
    assert.equal(control.exited, 1)
  })

  it('hides at once with exit false, and when its owner finishes the exit early', async (t) => {
    let instant = mount(t, { exit: false })
    await instant.control.set(true)
    await wait(300)
    await instant.control.set(false)
    assert.equal(isShown(instant.popup), false)

    let exit = createPopupExit()
    let owned = mount(t, { exit })
    await owned.control.set(true)
    await wait(300)
    await owned.control.set(false)
    assert.equal(exit.closing, true)
    exit.finish()
    assert.equal(isShown(owned.popup), false)
    assert.equal(owned.popup.hasAttribute('inert'), false)
    assert.equal(owned.control.exited, 1)
  })

  it('decides its exit once per close, as the close starts, from the closing popover and the state then', async (t) => {
    let state = { animate: true }
    let calls: HTMLElement[] = []
    let { control, popup } = mount(t, {
      exit: (node) => {
        calls.push(node)
        return state.animate
      },
    })
    await control.set(true)
    await control.set(true)
    assert.equal(calls.length, 0, 'idle on render and open')
    await wait(300)

    await control.set(false)
    assert.equal(calls.length, 1)
    assert.equal(calls[0], popup, 'given the closing popover itself')
    assert.equal(isShown(popup), true, 'an animated result plays the exit')
    assert.equal(popup.hasAttribute('inert'), true)
    let properties = popup.getAnimations().map((animation) => (animation as CSSTransition).transitionProperty)
    assert.deepEqual(properties.sort(), ['opacity', 'translate'])
    await control.set(false)
    assert.equal(calls.length, 1, 'a render during the exit decides nothing again')
    await wait(140)
    assert.equal(isShown(popup), true, 'the slower translate still runs')
    await wait(200)
    assert.equal(isShown(popup), false)
    assert.equal(control.exited, 1)

    await control.set(true)
    await wait(300)
    // The state changes after the render that closes it, and the decision still reads it.
    control.afterRender = () => (state.animate = false)
    await control.set(false)
    assert.equal(calls.length, 2)
    assert.equal(calls[1], popup, 'given the closing popover itself')
    assert.equal(isShown(popup), false, 'an instant result hides in the same task')
    assert.equal(popup.hasAttribute('inert'), false)
    assert.equal(control.exited, 2)
  })

  it('completes an exit ended early once, also when its animations settle later, and a reopen leaves nothing stale', async (t) => {
    let exit = createPopupExit()
    let { control, popup } = mount(t, { exit })
    await control.set(true)
    await wait(300)

    await control.set(false)
    exit.finish()
    exit.finish()
    assert.equal(isShown(popup), false)
    assert.equal(control.exited, 1)
    await wait(400)
    assert.equal(control.exited, 1, 'the animations that settled later complete nothing')

    await control.set(true)
    await wait(300)
    await control.set(false)
    await wait(30)
    await control.set(true)
    exit.finish()
    await wait(400)
    assert.equal(isShown(popup), true, 'the reopened popup stays')
    assert.equal(control.exited, 1, 'the superseded close never completes')

    await control.set(false)
    await wait(400)
    assert.equal(isShown(popup), false, 'a later close completes on its own')
    assert.equal(control.exited, 2)
  })

  it('leaves alone a popup that closes while not shown, and one the browser hid during its exit', async (t) => {
    let { control, popup } = mount(t)
    await control.set(false)
    assert.equal(control.exited, 0)

    await control.set(true)
    await wait(300)
    await control.set(false)
    popup.hidePopover()
    await control.set(false)
    assert.equal(popup.hasAttribute('inert'), false)
  })
})

describe('finishAnimations', () => {
  it('waits for finite animations only, and returns nothing without one', async (t) => {
    let element = document.createElement('div')
    document.body.append(element)
    t.after(() => element.remove())
    assert.equal(finishAnimations([element]), undefined)

    let spin = element.animate([{ rotate: '0deg' }, { rotate: '360deg' }], { duration: 50, iterations: Infinity })
    t.after(() => spin.cancel())
    assert.equal(finishAnimations([element]), undefined, 'an infinite animation never holds a close')

    let fade = element.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 60 })
    let done = false
    void finishAnimations([element])!.then(() => (done = true))
    await wait(20)
    assert.equal(done, false)
    await wait(100)
    assert.equal(done, true)
    assert.equal(fade.playState, 'finished')
  })
})
