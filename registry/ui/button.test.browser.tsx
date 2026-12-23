import { css, on, ref } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { button } from './button.tsx'
import { Spinner } from './spinner.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

function named(container: HTMLElement, name: string) {
  let found = [...container.querySelectorAll('button')].find((element) => element.textContent?.trim() === name)
  assert.ok(found instanceof HTMLButtonElement, `no button named ${name}`)
  return found
}

/** Records each submission of the form, with the data the browser would send, and keeps the page in place. */
function recordSubmissions(form: HTMLFormElement) {
  let submissions: Array<Record<string, string>> = []
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    let data = new FormData(form, event.submitter)
    submissions.push(Object.fromEntries([...data].map(([name, value]) => [name, String(value)])))
  })
  return submissions
}

describe('Button in the browser', () => {
  it("draws a small size's icons smaller, but keeps a spinner at its own size", async (t) => {
    let { container } = mount(
      t,
      <div>
        <button mix={button({ size: 'sm' })}>
          <svg data-icon="inline-start" viewBox="0 0 24 24" aria-hidden="true" />
          Save
        </button>
        <button disabled mix={button({ size: 'sm' })}>
          <Spinner decorative data-icon="inline-start" />
          Saving
        </button>
        <button disabled mix={button({ size: 'xs' })}>
          <Spinner decorative data-icon="inline-start" />
          Saving
        </button>
      </div>,
    )
    let [icon, small, extraSmall] = container.querySelectorAll('svg')

    assert.equal(icon.getBoundingClientRect().width, 14)
    assert.equal(small.getBoundingClientRect().width, 16)
    assert.equal(extraSmall.getBoundingClientRect().width, 16)
  })

  it("takes its page's line height at the small size, stays 28px tall on one line, and grows for a long label", async (t) => {
    let { container } = mount(
      t,
      <div style={{ '--spacing': '4px', width: '8rem' }}>
        <button mix={button({ size: 'sm' })}>Save</button>
        <button mix={button({ size: 'sm' })}>Save this invoice and send it to the customer</button>
      </div>,
    )
    let page = container.firstElementChild as HTMLElement
    let [short, long] = container.querySelectorAll('button')
    let lineHeight = (element: Element) => Math.round(parseFloat(getComputedStyle(element).lineHeight) * 100) / 100

    page.style.lineHeight = '1.5'
    assert.equal(lineHeight(short), 19.2)
    assert.equal(short.getBoundingClientRect().height, 28)

    // shadcn's docs pages set 1.75, so its small button shows 22.4px there.
    page.style.lineHeight = '1.75'
    assert.equal(lineHeight(short), 22.4)
    assert.equal(short.getBoundingClientRect().height, 28)

    assert.ok(long.getBoundingClientRect().height > 28)
    assert.ok(long.scrollWidth <= long.clientWidth)
    assert.ok(long.getBoundingClientRect().width <= page.clientWidth)
  })

  it('leaves the cursor to the browser: the default one over a button, the pointer over a link', async (t) => {
    let { container } = mount(
      t,
      <div>
        <button mix={button()}>Save</button>
        <a href="#invoices" mix={button()}>
          Invoices
        </a>
      </div>,
    )

    assert.equal(getComputedStyle(container.querySelector('button')!).cursor, 'default')
    assert.ok(['pointer', 'auto'].includes(getComputedStyle(container.querySelector('a')!).cursor))
  })

  it("fills an open outline button in light, and keeps its resting fill in dark, as shadcn's does", async (t) => {
    let { container } = mount(
      t,
      <div style={{ '--muted': 'rgb(0, 128, 0)', '--background': 'rgb(255, 255, 255)', '--input': 'rgb(0, 0, 255)' }}>
        <button mix={button({ variant: 'outline' })}>Closed</button>
        <button aria-expanded="true" mix={button({ variant: 'outline' })}>
          Open
        </button>
      </div>,
    )
    let page = container.firstElementChild as HTMLElement
    let fills = () =>
      [...container.querySelectorAll('button')].map((element) => getComputedStyle(element).backgroundColor)

    page.style.colorScheme = 'light'
    assert.deepEqual(fills(), ['rgb(255, 255, 255)', 'rgb(0, 128, 0)'])

    page.style.colorScheme = 'dark'
    let [closed, opened] = fills()
    assert.equal(opened, closed)
  })

  it("runs the caller's events, refs and mixins on the native button", async (t) => {
    let clicks = 0
    let node: HTMLButtonElement | undefined
    let { container, act } = mount(
      t,
      <button
        mix={[
          button(),
          ref((element) => (node = element)),
          on('click', () => void clicks++),
          css({ letterSpacing: '3px' }),
        ]}
      >
        Remind
      </button>,
    )
    let element = named(container, 'Remind')

    await act(() => element.click())

    assert.equal(node, element)
    assert.equal(clicks, 1)
    assert.equal(getComputedStyle(element).letterSpacing, '3px')
  })

  it('never submits its form unless it is a submit button, which sends its name and value', async (t) => {
    let { container, act } = mount(
      t,
      <form>
        <input name="customer" value="Acme Labs" />
        <button mix={button()}>Preview</button>
        <button type="submit" name="intent" value="send" mix={button()}>
          Send
        </button>
      </form>,
    )
    let submissions = recordSubmissions(container.querySelector('form')!)

    await act(() => named(container, 'Preview').click())
    assert.deepEqual(submissions, [])

    await act(() => named(container, 'Send').click())
    assert.deepEqual(submissions, [{ customer: 'Acme Labs', intent: 'send' }])
  })

  it('keeps submitter overrides on the native button', async (t) => {
    let { container } = mount(
      t,
      <form action="/reminders" method="post">
        <button type="submit" formAction="/reminders/schedule" formMethod="get" formNoValidate mix={button()}>
          Schedule
        </button>
      </form>,
    )
    let schedule = named(container, 'Schedule')

    assert.equal(new URL(schedule.formAction).pathname, '/reminders/schedule')
    assert.equal(schedule.formMethod, 'get')
    assert.equal(schedule.formNoValidate, true)
  })

  it('resets its form when it is a reset button', async (t) => {
    let { container, act } = mount(
      t,
      <form>
        <input name="note" defaultValue="Pay by Friday" />
        <button type="reset" mix={button()}>
          Clear
        </button>
      </form>,
    )
    let note = container.querySelector('input')!
    note.value = 'Changed'

    await act(() => named(container, 'Clear').click())

    assert.equal(note.value, 'Pay by Friday')
  })

  it('reads changing props on every render', async (t) => {
    let { container, root } = mount(t, <button mix={button()}>Save</button>)
    let element = named(container, 'Save')
    let defaultClass = element.className

    root.render(
      <button type="submit" disabled mix={button({ variant: 'outline', size: 'sm' })}>
        Saved
      </button>,
    )
    root.flush()

    assert.equal(named(container, 'Saved'), element)
    assert.equal(element.dataset.variant, 'outline')
    assert.equal(element.dataset.size, 'sm')
    assert.equal(element.type, 'submit')
    assert.equal(element.disabled, true)
    assert.notEqual(element.className, defaultClass)
  })

  it('ignores clicks while natively disabled', async (t) => {
    let clicks = 0
    let { container, act } = mount(
      t,
      <button disabled mix={[button(), on('click', () => void clicks++)]}>
        Archive
      </button>,
    )

    await act(() => named(container, 'Archive').click())

    assert.equal(clicks, 0)
  })

  it("keeps focus while disabled once hydrated, and cancels clicks before the caller's capturing and bubbling handlers until enabled again", async (t) => {
    let clicks = 0
    let form = (disabled: boolean) => (
      <form>
        <button
          type="submit"
          disabled={disabled}
          mix={[
            button({ focusableWhenDisabled: true }),
            on('click', () => void clicks++),
            on('click', () => void clicks++, true),
          ]}
        >
          Save
        </button>
      </form>
    )
    let { container, root, act } = mount(t, form(false))
    let submissions = recordSubmissions(container.querySelector('form')!)
    let save = named(container, 'Save')
    save.focus()

    await act(() => root.render(form(true)))

    assert.equal(document.activeElement, save)
    assert.equal(save.disabled, false)
    assert.equal(save.getAttribute('aria-disabled'), 'true')

    await act(() => save.click())
    assert.equal(clicks, 0)
    assert.deepEqual(submissions, [])

    await act(() => root.render(form(false)))
    await act(() => save.click())

    assert.equal(save.hasAttribute('aria-disabled'), false)
    assert.equal(clicks, 2)
    assert.equal(submissions.length, 1)
  })

  it('cancels clicks while you mark it aria-disabled yourself', async (t) => {
    let clicks = 0
    let { container, act } = mount(
      t,
      <form>
        <button type="submit" aria-disabled="true" mix={[button(), on('click', () => void clicks++)]}>
          Pay
        </button>
      </form>,
    )
    let submissions = recordSubmissions(container.querySelector('form')!)
    await act(() => {})

    await act(() => named(container, 'Pay').click())

    assert.equal(named(container, 'Pay').disabled, false)
    assert.equal(clicks, 0)
    assert.deepEqual(submissions, [])
  })

  it('keeps focus when you mark a focused button aria-disabled', async (t) => {
    let pay = (ariaDisabled: boolean) => (
      <button type="submit" aria-disabled={ariaDisabled ? 'true' : undefined} mix={button()}>
        Pay
      </button>
    )
    let { container, root, act } = mount(t, pay(false))
    let element = named(container, 'Pay')
    element.focus()
    // The browser drops focus from a disabled element only when it next renders,
    // so watch the attribute: even a passing native disabled would drop it there.
    let changes: MutationRecord[] = []
    let observer = new MutationObserver((records) => changes.push(...records))
    observer.observe(element, { attributeFilter: ['disabled'] })

    await act(() => root.render(pay(true)))

    changes.push(...observer.takeRecords())
    observer.disconnect()
    assert.equal(changes.length, 0)
    assert.equal(document.activeElement, element)
    assert.equal(element.getAttribute('aria-disabled'), 'true')
  })

  it('keeps the state of each instance apart', async (t) => {
    let clicks: string[] = []
    let { container, act } = mount(
      t,
      <div>
        <button disabled mix={[button({ focusableWhenDisabled: true }), on('click', () => void clicks.push('first'))]}>
          First
        </button>
        <button mix={[button({ focusableWhenDisabled: true }), on('click', () => void clicks.push('second'))]}>
          Second
        </button>
      </div>,
    )
    await act(() => {})

    await act(() => named(container, 'First').click())
    await act(() => named(container, 'Second').click())

    assert.equal(named(container, 'First').getAttribute('aria-disabled'), 'true')
    assert.equal(named(container, 'Second').hasAttribute('aria-disabled'), false)
    assert.deepEqual(clicks, ['second'])
  })

  it("ends the caller's ref signal when the button is removed", async (t) => {
    let signal: AbortSignal | undefined
    let { cleanup } = mount(
      t,
      <button mix={[button(), ref((_element, refSignal) => (signal = refSignal))]}>Close</button>,
    )

    assert.equal(signal?.aborted, false)
    cleanup()

    assert.equal(signal?.aborted, true)
  })

  it("leaves a native link's click to the browser, so it follows its href", async (t) => {
    let { container } = mount(
      t,
      <a href="#invoices" mix={button({ variant: 'link' })}>
        Invoices
      </a>,
    )
    let link = container.querySelector('a')!
    // A document listener runs after the link's own: it records whether they
    // cancelled the click, then stops the navigation, which the e2e test covers.
    let cancelled: boolean | undefined
    let record = (event: Event) => {
      cancelled = event.defaultPrevented
      event.preventDefault()
    }
    document.addEventListener('click', record)
    t.after(() => document.removeEventListener('click', record))

    link.click()

    assert.equal(cancelled, false)
    assert.equal(link.getAttribute('href'), '#invoices')
  })

  it('hydrates a disabled button from the server, then keeps focus with aria-disabled', async (t) => {
    let clicks = 0
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button type="submit" disabled mix={[button({ focusableWhenDisabled: true }), on('click', () => void clicks++)]}>
        Saving
      </button>,
      { server: true, within: (element) => <form>{element}</form> },
    )
    let submissions = recordSubmissions(mount.element.form!)
    await mount.act(() => {})

    mount.element.focus()
    await mount.act(() => mount.element.click())

    assert.equal(mount.element.disabled, false)
    assert.equal(mount.element.getAttribute('aria-disabled'), 'true')
    assert.equal(document.activeElement, mount.element)
    assert.equal(clicks, 0)
    assert.deepEqual(submissions, [])
  })

  it('gives a link the look on update, and blocks it only while you mark it aria-disabled', async (t) => {
    let link = (variant: 'link' | 'outline', disabled = false) => (
      <a href="#invoices" aria-disabled={disabled ? 'true' : undefined} mix={button({ variant })}>
        Invoices
      </a>
    )
    let mount = await mountMixins<HTMLAnchorElement>(t, link('link'))
    let linkClass = mount.element.className
    await mount.update({ element: link('outline', true) })
    // dispatchEvent() returns false once a listener canceled the click, which then never navigates.
    let followed = mount.element.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))

    assert.equal(mount.element.dataset.variant, 'outline')
    assert.notEqual(mount.element.className, linkClass)
    assert.equal(followed, false)
  })

  it("lets a caller's css() after it win, also when both rules first render on the same element", async (t) => {
    let pill = css({ borderRadius: '9999px', paddingInline: '1.5rem' })
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button mix={[button({ variant: 'secondary', size: 'icon-lg' }), pill]}>Archive</button>,
    )
    let style = getComputedStyle(mount.element)

    assert.equal(style.borderTopLeftRadius, '9999px')
    assert.equal(style.paddingInlineStart, '24px')
  })
})
