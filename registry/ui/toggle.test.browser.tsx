import { on } from 'remix/component'
import type { Handle } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'

import { onToggleChange, toggle, ToggleChangeEvent } from './toggle.tsx'

function pressed(button: Element | null) {
  return button?.getAttribute('aria-pressed')
}

describe('toggle() in the browser', () => {
  it('flips aria-pressed on each click and reports the new state in a bubbling change event', async (t) => {
    let changes: boolean[] = []
    let mount = await mountMixins<HTMLButtonElement>(t, <button aria-label="Bold" mix={toggle()} />, {
      within: (element) => <div mix={onToggleChange((event) => void changes.push(event.pressed))}>{element}</div>,
    })
    let button = mount.element

    await mount.act(() => button.click())
    assert.equal(pressed(button), 'true')
    assert.equal(button.dataset.state, 'on')

    await mount.act(() => button.click())
    assert.equal(pressed(button), 'false')
    assert.deepEqual(changes, [true, false])
  })

  it("starts from the server's pressed state and toggles once it hydrates", async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button aria-label="Italic" mix={toggle({ defaultPressed: true, variant: 'outline' })} />,
      { server: true },
    )
    let button = mount.element

    assert.deepEqual([pressed(button), button.dataset.variant, button.type], ['true', 'outline', 'button'])

    await mount.act(() => button.click())
    assert.equal(pressed(button), 'false')
  })

  it('keeps its state when a listener cancels the change', async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button aria-label="Bookmark" mix={[toggle(), onToggleChange((event) => event.preventDefault())]} />,
    )

    await mount.act(() => mount.element.click())

    assert.equal(pressed(mount.element), 'false')
  })

  it('keeps its state when a click handler earlier in mix cancels the press, and runs later handlers', async (t) => {
    let clicks = 0
    let { $$, act, cleanup } = render(
      <div>
        <button aria-label="Strike" mix={[on('click', (event) => event.preventDefault()), toggle()]} />
        <button aria-label="Code" mix={[toggle(), on('click', () => void clicks++)]} />
      </div>,
    )
    t.after(cleanup)
    let [strike, code] = [...$$('button')]

    await act(() => {
      strike.click()
      code.click()
    })

    assert.equal(pressed(strike), 'false')
    assert.deepEqual([pressed(code), clicks], ['true', 1])
  })

  it('follows a controlled pressed option: its owner decides after each change event', async (t) => {
    function Formatting(handle: Handle) {
      let bold = false
      return () => (
        <div>
          <button
            aria-label="Bold"
            mix={[
              toggle({ pressed: bold }),
              onToggleChange((event) => {
                bold = event.pressed
                void handle.update()
              }),
            ]}
          />
          <button aria-label="Locked" mix={toggle({ pressed: false })} />
        </div>
      )
    }
    let { $$, act, cleanup } = render(<Formatting />)
    t.after(cleanup)
    let [bold, locked] = [...$$('button')]

    await act(() => {
      bold.click()
      locked.click()
    })

    assert.equal(pressed(bold), 'true')
    assert.equal(pressed(locked), 'false')
  })

  it('updates when its options change, without a new setup', async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button aria-label="Underline" mix={toggle({ pressed: false })} />,
    )
    let button = mount.element

    await mount.update({
      element: (
        <button aria-label="Underline" disabled mix={toggle({ pressed: true, variant: 'outline', size: 'sm' })} />
      ),
    })

    assert.equal(mount.element, button)
    assert.equal(pressed(button), 'true')
    assert.deepEqual([button.dataset.variant, button.dataset.size, button.disabled], ['outline', 'sm', true])
  })

  it('never submits a surrounding form and leaves no value in it', async (t) => {
    let submits = 0
    let { $, act, cleanup } = render(
      <form
        mix={on('submit', (event) => {
          event.preventDefault()
          submits++
        })}
      >
        <button name="bold" value="yes" aria-label="Bold" mix={toggle()} />
      </form>,
    )
    t.after(cleanup)

    await act(() => ($('button') as HTMLButtonElement).click())

    assert.equal(submits, 0)
    assert.deepEqual([...new FormData($('form') as HTMLFormElement)], [])
  })

  it('ignores clicks while aria-disabled', async (t) => {
    let changes = 0
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button aria-label="Strike" aria-disabled="true" mix={[toggle(), onToggleChange(() => void changes++)]} />,
    )

    await mount.act(() => mount.element.click())

    assert.deepEqual([pressed(mount.element), changes], ['false', 0])
  })

  it('works as many independent toggles', async (t) => {
    let { $$, act, cleanup } = render(
      <div>
        <button aria-label="One" mix={toggle()} />
        <button aria-label="Two" mix={toggle({ defaultPressed: true })} />
        <button aria-label="Three" mix={toggle()} />
      </div>,
    )
    t.after(cleanup)
    let buttons = [...$$('button')]

    await act(() => buttons[0].click())

    assert.deepEqual(buttons.map(pressed), ['true', 'true', 'false'])
  })

  it('stops handling clicks once its button is removed, or once the mixin leaves a button that stays', async (t) => {
    let changes = 0
    let removed = await mountMixins<HTMLButtonElement>(t, <button aria-label="Bold" mix={toggle()} />)
    let gone = removed.element
    gone.addEventListener(ToggleChangeEvent.type, () => changes++)
    await removed.unmount()
    gone.click()

    let kept = await mountMixins<HTMLButtonElement>(t, <button aria-label="Italic" mix={toggle()} />)
    let button = kept.element
    button.addEventListener(ToggleChangeEvent.type, () => changes++)
    await kept.update({ element: <button aria-label="Italic" /> })
    await kept.act(() => button.click())

    assert.equal(changes, 0)
    assert.equal(button.hasAttribute('aria-pressed'), false)
  })

  // The bar for readers who ask for more contrast needs that setting, so test/controls.test.e2e.ts checks it.
  it('shows the pressed state by its fill, and takes the fill off again on release', async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(t, <button aria-label="Bold" mix={toggle()} />, {
      within: (element) => (
        <div style={{ '--muted': 'rgb(245, 245, 245)', '--foreground': 'rgb(0, 0, 0)', '--duration-fast': '0s' }}>
          {element}
        </div>
      ),
    })
    let look = () => {
      let { backgroundColor, boxShadow } = getComputedStyle(mount.element)
      return [backgroundColor, boxShadow]
    }
    assert.deepEqual(look(), ['rgba(0, 0, 0, 0)', 'none'])

    await mount.act(() => mount.element.click())
    assert.deepEqual(look(), ['rgb(245, 245, 245)', 'none'])

    await mount.act(() => mount.element.click())
    assert.deepEqual(look(), ['rgba(0, 0, 0, 0)', 'none'])
  })

  it('exposes its change event class for listeners that check the type', () => {
    let event = new ToggleChangeEvent(true)

    assert.deepEqual(
      [event.type, event.pressed, event.bubbles, event.cancelable],
      ['remixcn:toggle-change', true, true, true],
    )
  })
})
