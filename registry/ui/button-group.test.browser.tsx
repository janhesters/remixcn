import { css, on, ref } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { buttonGroupItem } from '#remixcn/lib/styles.ts'

import { mountMixins } from '../../test/mixin-mount.tsx'

import { button } from './button.tsx'
import { buttonGroup } from './button-group.tsx'
import { popover } from './popover.tsx'

// Browser tests run without theme.css, so give the tokens these tests measure a value.
function mount(t: TestContext, node: RemixNode, { dir = 'ltr' } = {}) {
  let container = document.createElement('div')
  container.dir = dir
  container.style.setProperty('--radius-lg', '6px')
  container.style.setProperty('--spacing', '4px')
  container.style.setProperty('--input', 'rgb(128, 128, 128)')
  document.body.append(container)

  let result = render(node, { container })
  t.after(result.cleanup)
  return result
}

function corners(element: Element) {
  let style = getComputedStyle(element)
  return {
    topLeft: style.borderTopLeftRadius,
    topRight: style.borderTopRightRadius,
    bottomRight: style.borderBottomRightRadius,
    bottomLeft: style.borderBottomLeftRadius,
  }
}

function borders(element: Element) {
  let style = getComputedStyle(element)
  return { top: style.borderTopWidth, right: style.borderRightWidth, left: style.borderLeftWidth }
}

const rounded = '6px'
const square = '0px'

describe('Button Group in the browser', () => {
  it('adds no tab stop, so Tab moves from part to part', async (t) => {
    let { container } = mount(
      t,
      <div aria-label="Invoice actions" mix={buttonGroup()}>
        <button mix={button({ variant: 'outline' })}>Archive</button>
        <input data-slot="input" aria-label="Note" />
        <button mix={button({ variant: 'outline' })}>Report</button>
      </div>,
    )
    let group = container.querySelector('[role="group"]') as HTMLElement

    group.focus()

    assert.notEqual(document.activeElement, group)
    assert.equal(group.tabIndex, -1)
    assert.deepEqual(
      [...group.children].map((part) => (part as HTMLElement).tabIndex),
      [0, 0, 0],
    )
  })

  it('leaves each part with its own form owner', async (t) => {
    let { container, act } = mount(
      t,
      <div>
        <form id="reminder">
          <div aria-label="Reminder" mix={buttonGroup()}>
            <input data-slot="input" name="days" defaultValue="14" aria-label="Days" />
            <button type="submit" name="intent" value="schedule" mix={button()}>
              Schedule
            </button>
            <button type="submit" form="archive" name="intent" value="archive" mix={button()}>
              Archive
            </button>
          </div>
        </form>
        <form id="archive" />
      </div>,
    )
    let [reminder, archive] = container.querySelectorAll('form')
    let sent: string[] = []
    for (let form of [reminder, archive]) {
      form.addEventListener('submit', (event) => {
        event.preventDefault()
        sent.push(`${form.id}: ${new URLSearchParams(new FormData(form, event.submitter) as never)}`)
      })
    }
    let [schedule, archiveButton] = container.querySelectorAll('button')

    assert.equal(schedule.form, reminder)
    assert.equal(archiveButton.form, archive)

    await act(() => schedule.click())
    await act(() => archiveButton.click())

    assert.deepEqual(sent, ['reminder: days=14&intent=schedule', 'archive: intent=archive'])
  })

  it("runs the caller's events, refs and mixins on the group element", async (t) => {
    let node: HTMLElement | undefined
    let clicked: string[] = []
    let { container, act } = mount(
      t,
      <div
        aria-label="Zoom"
        mix={[
          buttonGroup(),
          ref((element) => (node = element)),
          on('click', (event) => void clicked.push((event.target as HTMLElement).textContent ?? '')),
          css({ columnGap: '3px' }),
        ]}
      >
        <button mix={button()}>In</button>
        <button mix={button()}>Out</button>
      </div>,
    )
    let group = container.querySelector('[role="group"]') as HTMLElement

    await act(() => container.querySelector('button')!.click())

    assert.equal(node, group)
    assert.deepEqual(clicked, ['In'])
    assert.equal(getComputedStyle(group).columnGap, '3px')
  })

  it('joins a row: only the outer corners stay round, and neighbors share one border', async (t) => {
    let { container } = mount(
      t,
      <div aria-label="Pages" mix={buttonGroup()}>
        <button mix={button({ variant: 'outline' })}>Previous</button>
        <button mix={button({ variant: 'outline' })}>1</button>
        <button mix={button({ variant: 'outline' })}>Next</button>
      </div>,
    )
    let [first, middle, last] = container.querySelectorAll('button')

    assert.deepEqual(corners(first), { topLeft: rounded, topRight: square, bottomRight: square, bottomLeft: rounded })
    assert.deepEqual(corners(middle), { topLeft: square, topRight: square, bottomRight: square, bottomLeft: square })
    assert.deepEqual(corners(last), { topLeft: square, topRight: rounded, bottomRight: rounded, bottomLeft: square })
    assert.deepEqual(borders(first), { top: '1px', right: '1px', left: '1px' })
    assert.deepEqual(borders(middle), { top: '1px', right: '1px', left: '0px' })
  })

  it('mirrors the joins in right-to-left text', async (t) => {
    let { container } = mount(
      t,
      <div aria-label="Pages" mix={buttonGroup()}>
        <button mix={button({ variant: 'outline' })}>Previous</button>
        <button mix={button({ variant: 'outline' })}>Next</button>
      </div>,
      { dir: 'rtl' },
    )
    let [first, last] = container.querySelectorAll('button')

    assert.deepEqual(corners(first), { topLeft: square, topRight: rounded, bottomRight: rounded, bottomLeft: square })
    assert.deepEqual(borders(last), { top: '1px', right: '0px', left: '1px' })
  })

  it('joins a column from top to bottom', async (t) => {
    let { container } = mount(
      t,
      <div aria-label="Zoom" mix={buttonGroup({ orientation: 'vertical' })}>
        <button aria-label="Zoom in" mix={button({ variant: 'outline', size: 'icon' })}>
          +
        </button>
        <button aria-label="Zoom out" mix={button({ variant: 'outline', size: 'icon' })}>
          -
        </button>
      </div>,
    )
    let group = container.querySelector('[role="group"]')!
    let [top, bottom] = container.querySelectorAll('button')

    assert.equal(getComputedStyle(group).flexDirection, 'column')
    assert.deepEqual(corners(top), { topLeft: rounded, topRight: rounded, bottomRight: square, bottomLeft: square })
    assert.deepEqual(corners(bottom), { topLeft: square, topRight: square, bottomRight: rounded, bottomLeft: rounded })
    assert.equal(borders(bottom).top, '0px')
  })

  it('joins text, inputs and separators as parts, and ignores elements without a data-slot', async (t) => {
    let { container } = mount(
      t,
      <div aria-label="Amount" mix={buttonGroup()}>
        <div mix={buttonGroup.text()}>CHF</div>
        {/* A native input joins and grows once its own css() merges buttonGroupItem. */}
        <input data-slot="input" aria-label="Amount" mix={css(buttonGroupItem)} />
        <button mix={button({ variant: 'secondary' })}>Pay</button>
        <hr mix={buttonGroup.separator()} />
        <button aria-label="More payment options" mix={button({ variant: 'secondary', size: 'icon' })}>
          ⋯
        </button>
        <input type="hidden" name="currency" value="CHF" />
      </div>,
    )
    let text = container.querySelector('[data-slot="button-group-text"]')!
    let input = container.querySelector('input[data-slot]')!
    let separator = container.querySelector('[role="separator"]')!
    let more = container.querySelector('[aria-label="More payment options"]')!

    assert.deepEqual(corners(text), { topLeft: rounded, topRight: square, bottomRight: square, bottomLeft: rounded })
    assert.equal(getComputedStyle(input).flexGrow, '1')
    assert.equal(getComputedStyle(separator).borderLeftWidth, '1px')
    assert.equal(getComputedStyle(separator).width, '0px')
    assert.deepEqual(corners(more), { topLeft: square, topRight: rounded, bottomRight: rounded, bottomLeft: square })
  })

  it("keeps a trigger's outer corners when its popup's content renders after it", async (t) => {
    let { container } = mount(
      t,
      <div aria-label="Follow" mix={buttonGroup()}>
        <button mix={button({ variant: 'outline' })}>Follow</button>
        <button aria-label="More options" mix={button({ variant: 'outline' })}>
          ⋯
        </button>
        <div data-slot="dropdown-menu-content" popover="manual">
          Mute
        </div>
      </div>,
    )
    let [follow, more] = container.querySelectorAll('button')

    assert.deepEqual(corners(follow), { topLeft: rounded, topRight: square, bottomRight: square, bottomLeft: rounded })
    assert.deepEqual(corners(more), { topLeft: square, topRight: rounded, bottomRight: rounded, bottomLeft: square })
  })

  // Regression: Button Group's Popover example drew square end corners, since its trigger joined the hidden portal
  // anchor after it; https://github.com/janhesters/remixcn/issues/1490
  it("keeps the last part's outer corners when only hidden elements follow it", async (t) => {
    let { container } = mount(
      t,
      <div>
        <div mix={buttonGroup()}>
          <button mix={button({ variant: 'outline' })}>Copilot</button>
          <popover.Context>
            <button mix={[button({ variant: 'outline' }), popover.trigger()]}>Open</button>
            <popover.Portal>
              <div aria-label="Task" mix={popover.content()} />
            </popover.Portal>
          </popover.Context>
        </div>
        <div mix={buttonGroup()}>
          <input data-slot="input" aria-label="Amount" />
          <button mix={button({ variant: 'outline' })}>CHF</button>
          <select data-slot="select-native" data-running="" aria-hidden="true" tabindex={-1} />
        </div>
      </div>,
    )

    // The popover's content has moved out of the group, and its hidden anchor stays.
    assert.ok(container.querySelector('[role="group"] > [data-slot="portal-anchor"]'))
    for (let group of container.querySelectorAll('[role="group"]')) {
      assert.deepEqual(corners([...group.querySelectorAll('button')].at(-1)!), {
        topLeft: square,
        topRight: rounded,
        bottomRight: rounded,
        bottomLeft: square,
      })
    }
  })

  it('keeps a full-width input in the row beside its neighbors', async (t) => {
    let { container } = mount(
      t,
      <div style={{ width: '320px' }}>
        <div aria-label="Search" mix={buttonGroup()}>
          <input data-slot="input" aria-label="Query" style={{ width: '100%' }} mix={css(buttonGroupItem)} />
          <button mix={button({ variant: 'outline' })}>Search</button>
        </div>
      </div>,
    )
    let input = container.querySelector('input')!
    let search = container.querySelector('button')!

    assert.equal(search.getBoundingClientRect().top, input.getBoundingClientRect().top)
    assert.ok(search.getBoundingClientRect().right <= 320.5, 'the button stays inside the group')
  })

  it('spaces nested groups apart instead of joining them', async (t) => {
    let { container } = mount(
      t,
      <div aria-label="Editor" mix={buttonGroup()}>
        <div aria-label="History" mix={buttonGroup()}>
          <button mix={button({ variant: 'outline' })}>Undo</button>
          <button mix={button({ variant: 'outline' })}>Redo</button>
        </div>
        <div aria-label="Zoom" mix={buttonGroup()}>
          <button mix={button({ variant: 'outline' })}>Fit</button>
        </div>
      </div>,
    )
    let [outer] = container.querySelectorAll('[role="group"]')
    let fit = [...container.querySelectorAll('button')].at(-1)!

    assert.equal(getComputedStyle(outer).columnGap, '8px')
    assert.deepEqual(corners(fit), { topLeft: rounded, topRight: rounded, bottomRight: rounded, bottomLeft: rounded })
  })
})

// The tokens the mixins read, on the plain elements mountMixins puts in the body.
function tokens(t: TestContext) {
  let root = document.documentElement.style
  root.setProperty('--input', 'rgb(128, 128, 128)')
  root.setProperty('--radius-lg', '6px')
  t.after(() => {
    root.removeProperty('--input')
    root.removeProperty('--radius-lg')
  })
}

describe('buttonGroup() on plain elements', () => {
  it("hydrates the server's group in place, a named group that adds no tab stop", async (t) => {
    let mounted = await mountMixins(
      t,
      <div aria-label="Invoice actions" mix={buttonGroup()}>
        <button>Archive</button>
        <button>Report</button>
      </div>,
      { server: true },
    )
    let group = mounted.element

    assert.equal(mounted.container.querySelectorAll('[role="group"]').length, 1, 'one group after hydration')
    assert.equal(group.getAttribute('role'), 'group')
    assert.equal(group.getAttribute('aria-label'), 'Invoice actions')
    assert.equal(group.getAttribute('data-slot'), 'button-group')
    assert.equal(group.tabIndex, -1)
    assert.equal(getComputedStyle(group).display, 'flex')
    assert.equal(getComputedStyle(group).flexWrap, 'wrap')
  })

  it('follows a changed orientation and leaves a nav its landmark role', async (t) => {
    let mounted = await mountMixins(
      t,
      <div aria-label="Zoom" mix={buttonGroup()}>
        <button>In</button>
      </div>,
    )

    await mounted.update({
      element: (
        <div aria-label="Zoom" mix={buttonGroup({ orientation: 'vertical' })}>
          <button>In</button>
        </div>
      ),
    })
    assert.equal(mounted.element.getAttribute('data-orientation'), 'vertical')
    assert.equal(getComputedStyle(mounted.element).flexDirection, 'column')

    await mounted.update({
      element: (
        <nav aria-label="Pages" mix={buttonGroup()}>
          <a href="#page-1">1</a>
        </nav>
      ),
    })
    assert.equal(mounted.element.tagName, 'NAV')
    assert.equal(mounted.element.hasAttribute('role'), false)
    assert.equal(mounted.element.getAttribute('data-orientation'), 'horizontal')
  })

  it("lets a css() mixed in after it win, and leaves with the caller's element", async (t) => {
    let mounted = await mountMixins(
      t,
      <div aria-label="Zoom" mix={[buttonGroup(), css({ columnGap: '3px' })]}>
        <button>In</button>
      </div>,
    )

    assert.equal(getComputedStyle(mounted.element).columnGap, '3px')

    await mounted.unmount()
    assert.equal(mounted.container.querySelector('[data-slot="button-group"]'), null)
  })
})

describe('buttonGroup.separator() on a plain hr', () => {
  it("hydrates the server's separator, drawn with a border, and turns horizontal for a column", async (t) => {
    tokens(t)
    let mounted = await mountMixins(t, <hr mix={buttonGroup.separator()} />, { server: true })
    let separator = mounted.element

    assert.equal(separator.getAttribute('role'), 'separator')
    assert.equal(separator.getAttribute('aria-orientation'), 'vertical')
    assert.equal(getComputedStyle(separator).borderLeftWidth, '1px')
    assert.equal(getComputedStyle(separator).borderTopWidth, '0px')

    await mounted.update({ element: <hr mix={buttonGroup.separator({ orientation: 'horizontal' })} /> })
    assert.equal(separator.getAttribute('aria-orientation'), 'horizontal')
    assert.equal(getComputedStyle(separator).borderTopWidth, '1px')
    assert.equal(getComputedStyle(separator).borderLeftWidth, '0px')
  })
})

describe('buttonGroup.text() on a plain label', () => {
  it("hydrates the server's label, which still names and focuses its control", async (t) => {
    tokens(t)
    let mounted = await mountMixins<HTMLLabelElement>(
      t,
      <label for="button-group-test-amount" mix={buttonGroup.text()}>
        CHF
      </label>,
      { server: true },
    )
    let control = document.createElement('input')
    control.id = 'button-group-test-amount'
    mounted.container.append(control)

    assert.equal(mounted.element.getAttribute('data-slot'), 'button-group-text')
    assert.equal(getComputedStyle(mounted.element).borderTopLeftRadius, '6px')
    assert.deepEqual(
      [...control.labels!].map((element) => element.textContent?.trim()),
      ['CHF'],
    )
    await mounted.act(() => mounted.element.click())
    assert.equal(document.activeElement, control)
  })
})
