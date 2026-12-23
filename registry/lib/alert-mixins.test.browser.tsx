import { css } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { alert } from './alert-mixins.ts'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

function box(container: HTMLElement, slot: string) {
  return container.querySelector(`[data-slot="${slot}"]`)!.getBoundingClientRect()
}

/** The box sizing of theme.css, which these tests run without. */
const borderBox = css({ '& *': { boxSizing: 'border-box' } })

function alertWithAction(
  width: string,
  {
    icon = true,
    dir = 'ltr',
    actionWidth = 'auto',
  }: { icon?: boolean; dir?: 'ltr' | 'rtl'; actionWidth?: string } = {},
) {
  return (
    <div dir={dir} style={{ width, '--spacing': '4px', '--border': 'black', fontSize: '14px' }} mix={borderBox}>
      <section mix={alert()}>
        {icon ? <svg width="16" height="16" aria-hidden="true" /> : null}
        <h3 mix={alert.title()}>Bank feed disconnected</h3>
        <p mix={alert.description()}>New payments won't match their invoices until you reconnect.</p>
        <div mix={alert.action()}>
          <button type="button" style={{ width: actionWidth, height: '24px' }}>
            Reconnect
          </button>
        </div>
      </section>
    </div>
  )
}

describe('alert() in the browser', () => {
  it('puts the action in the end corner when the alert has room, and keeps the text clear of it', async (t) => {
    let { container } = mount(t, alertWithAction('480px'))
    let title = box(container, 'alert-title')
    let description = box(container, 'alert-description')
    let action = box(container, 'alert-action')

    assert.ok(action.top < title.bottom, 'the action sits beside the title')
    assert.ok(action.left >= description.right, 'the text stops before the action')
  })

  for (let dir of ['ltr', 'rtl'] as const)
    for (let icon of [false, true])
      it(`leaves the text shadcn's room beside a small action, ${dir}, ${icon ? 'with' : 'without'} an icon`, async (t) => {
        let { container } = mount(t, alertWithAction('448px', { icon, dir, actionWidth: '58px' }))
        let alertBox = box(container, 'alert')
        let action = box(container, 'alert-action')
        let fromStart = (inner: DOMRect) => (dir === 'ltr' ? inner.left - alertBox.left : alertBox.right - inner.right)
        let toEnd = (inner: DOMRect) => (dir === 'ltr' ? alertBox.right - inner.right : inner.left - alertBox.left)

        // The 1px border, then shadcn's 10px at the start and 72px at the end, and 24px for the icon with its space.
        for (let part of [box(container, 'alert-title'), box(container, 'alert-description')]) {
          assert.equal(Math.round(fromStart(part)), icon ? 35 : 11)
          assert.equal(Math.round(toEnd(part)), 73)
        }
        assert.equal(Math.round(action.width), 58)
        assert.equal(Math.round(toEnd(action)), 9)
        assert.equal(Math.round(action.top - alertBox.top), 9)
      })

  for (let dir of ['ltr', 'rtl'] as const)
    it(`gives a wide action its room and keeps the text clear of it, ${dir}`, async (t) => {
      let { container } = mount(t, alertWithAction('448px', { dir, actionWidth: '180px' }))
      let alertBox = box(container, 'alert')
      let action = box(container, 'alert-action')

      assert.equal(Math.round(action.width), 180)
      assert.equal(Math.round(dir === 'ltr' ? alertBox.right - action.right : action.left - alertBox.left), 9)
      for (let slot of ['alert-title', 'alert-description']) {
        let part = box(container, slot)
        assert.equal(Math.round(dir === 'ltr' ? action.left - part.right : part.left - action.right), 6, slot)
      }
    })

  it("keeps the action beside the text at the width of shadcn's alert on a phone", async (t) => {
    let { container } = mount(t, alertWithAction('292px', { icon: false, actionWidth: '58px' }))
    let action = box(container, 'alert-action')

    assert.ok(action.top < box(container, 'alert-title').bottom, 'the action sits beside the title')
    assert.ok(action.left >= box(container, 'alert-description').right, 'the text stops before the action')
  })

  it('moves the action under the text in a narrow alert, so the text keeps its width', async (t) => {
    let { container } = mount(t, alertWithAction('240px'))
    let title = box(container, 'alert-title')
    let description = box(container, 'alert-description')
    let action = box(container, 'alert-action')

    assert.ok(action.top >= description.bottom, `action at ${action.top}, text ends at ${description.bottom}`)
    assert.equal(Math.round(action.left), Math.round(title.left))
    let alertBox = box(container, 'alert')
    // Only the alert's padding and the icon column sit beside the text.
    assert.ok(alertBox.right - title.right <= 17, `${alertBox.right - title.right}px after the title`)
  })

  it('keeps the title and the description full width in a narrow alert without an icon', async (t) => {
    let { container } = mount(t, alertWithAction('240px', { icon: false }))
    let alertBox = box(container, 'alert')
    let title = box(container, 'alert-title')
    let description = box(container, 'alert-description')
    let action = box(container, 'alert-action')

    assert.ok(
      title.bottom <= description.top,
      `title ends at ${title.bottom}, description starts at ${description.top}`,
    )
    assert.ok(description.bottom <= action.top, `description ends at ${description.bottom}, action at ${action.top}`)
    for (let part of [title, description, action]) assert.equal(Math.round(part.left), Math.round(title.left))
    // Only the alert's padding sits beside the text.
    assert.ok(alertBox.right - title.right <= 11, `${alertBox.right - title.right}px after the title`)
  })

  it('breaks a long word instead of letting it run out of the alert', async (t) => {
    let { container } = mount(
      t,
      <div style={{ width: '120px' }}>
        <div mix={alert()}>
          <h3 mix={alert.title()}>Reminderschedulingfailedagain</h3>
        </div>
      </div>,
    )
    let title = container.querySelector('[data-slot="alert-title"]')!

    assert.ok(title.scrollWidth <= title.clientWidth)
  })

  it("gives a heading and a paragraph the alert's text style, without their own margins or sizes", async (t) => {
    let { container } = mount(t, alertWithAction('480px'))
    let title = getComputedStyle(container.querySelector('h3')!)
    let description = getComputedStyle(container.querySelector('p')!)

    assert.equal(title.marginBlockStart, '0px')
    assert.equal(title.fontSize, '14px')
    assert.equal(title.fontWeight, '500')
    assert.equal(description.marginBlockStart, '0px')
    assert.equal(description.marginBlockEnd, '0px')
  })

  it("hydrates the server's alert in place and keeps the caller's role", async (t) => {
    let mounted = await mountMixins(
      t,
      <div role="alert" style={{ '--destructive': 'rgb(200, 0, 0)' }} mix={alert({ variant: 'destructive' })}>
        Payment failed.
      </div>,
      { server: true },
    )

    assert.equal(mounted.container.querySelectorAll('[data-slot="alert"]').length, 1, 'one alert after hydration')
    assert.equal(mounted.element.getAttribute('role'), 'alert')
    assert.equal(mounted.element.getAttribute('data-variant'), 'destructive')
    assert.equal(getComputedStyle(mounted.element).color, 'rgb(200, 0, 0)')
  })

  it('follows its variant when the caller changes it', async (t) => {
    let view = (variant: 'default' | 'destructive') => (
      <div
        role="alert"
        style={{ '--destructive': 'rgb(200, 0, 0)', '--card-foreground': 'rgb(0, 0, 0)' }}
        mix={alert({ variant })}
      >
        Payment failed.
      </div>
    )
    let mounted = await mountMixins(t, view('default'))

    assert.equal(getComputedStyle(mounted.element).color, 'rgb(0, 0, 0)')
    await mounted.update({ element: view('destructive') })
    assert.equal(mounted.element.getAttribute('data-variant'), 'destructive')
    assert.equal(getComputedStyle(mounted.element).color, 'rgb(200, 0, 0)')
    await mounted.update({ element: view('default') })
    assert.equal(mounted.element.getAttribute('data-variant'), 'default')
    assert.equal(getComputedStyle(mounted.element).color, 'rgb(0, 0, 0)')
  })

  it('lets a css() mixed in after it change its look', async (t) => {
    let { element } = await mountMixins(t, <div mix={[alert(), css({ backgroundColor: 'rgb(1, 2, 3)' })]} />)

    assert.equal(getComputedStyle(element).backgroundColor, 'rgb(1, 2, 3)')
  })

  it('takes its slot and styles off the element when the caller removes the mixin, and leaves the element', async (t) => {
    let mounted = await mountMixins(
      t,
      <p id="notice" role="status" mix={alert()}>
        Saved.
      </p>,
    )
    let host = mounted.element

    assert.equal(getComputedStyle(host).display, 'grid')
    await mounted.update({
      element: (
        <p id="notice" role="status">
          Saved.
        </p>
      ),
    })
    assert.equal(mounted.element, host)
    assert.equal(host.hasAttribute('data-slot'), false)
    assert.equal(host.hasAttribute('data-variant'), false)
    assert.equal(getComputedStyle(host).display, 'block')
    assert.equal(host.getAttribute('role'), 'status')
  })
})
