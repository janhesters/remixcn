import { css } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { Sidebar, sidebar, sidebarCookieName } from '#remixcn/ui/sidebar.tsx'

import { serverHtml } from '../../../test/mixin-mount.tsx'
import { Calendars } from './calendars.tsx'
import type { CalendarList } from './calendars.tsx'

const tokens = css({
  '--spacing': '0.25rem',
  '--radius-md': '0.25rem',
  '--radius-sm': '0.25rem',
  '--text-sm': '0.875rem',
  '--sidebar-border': 'rgb(0, 160, 0)',
  '--sidebar-primary': 'rgb(0, 0, 200)',
  '--sidebar-primary-foreground': 'rgb(255, 255, 255)',
})

const calendars: CalendarList[] = [
  { name: 'Mine', items: ['Personal', 'Work', 'Family'] },
  { name: 'Shared', items: ['Holidays', 'Birthdays', 'Deadlines'] },
]

const forgetState = () => (document.cookie = `${sidebarCookieName}=; path=/; max-age=0`)

const page = () => (
  <div mix={tokens}>
    <sidebar.Context>
      <div mix={sidebar.wrapper()}>
        <Sidebar collapsible="none">
          <div mix={sidebar.content()}>
            <Calendars calendars={calendars} />
          </div>
        </Sidebar>
      </div>
    </sidebar.Context>
  </div>
)

/** Hydrates the server's HTML in place, as the block's page does. */
async function mount(t: TestContext) {
  forgetState()
  let container = document.createElement('div')
  container.innerHTML = await serverHtml(page())
  document.body.append(container)
  let result = render(page(), { container })
  t.after(() => {
    result.cleanup()
    container.remove()
    forgetState()
  })
  return result
}

function box(container: ParentNode, name: string) {
  let found = [...container.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')].find(
    (input) => input.labels?.[0]?.textContent?.trim() === name,
  )
  assert.ok(found, `no check box named ${name}`)
  return found
}

describe("Sidebar 15's calendars", () => {
  it('renders each calendar as a native check box in a label row, the first two of each list checked, on the server', async () => {
    let html = new DOMParser().parseFromString(await serverHtml(page()), 'text/html')

    let rows = [...html.querySelectorAll('[data-slot="sidebar-menu-button"]')]
    assert.deepEqual(
      rows.map((row) => row.localName),
      ['label', 'label', 'label', 'label', 'label', 'label'],
    )
    // sidebar.menuButton() gives only a <button> a type, so the label keeps none.
    assert.ok(rows.every((row) => !row.hasAttribute('type')))
    assert.deepEqual(
      [...html.querySelectorAll('input[type="checkbox"]')].map((input) => [
        input.parentElement?.textContent?.trim(),
        input.hasAttribute('checked'),
      ]),
      [
        ['Personal', true],
        ['Work', true],
        ['Family', false],
        ['Holidays', true],
        ['Birthdays', true],
        ['Deadlines', false],
      ],
    )
  })

  it('turns a calendar on and off from its row, and paints the box with the sidebar tokens', async (t) => {
    let { container, act } = await mount(t)

    let family = box(container, 'Family')
    assert.equal(family.checked, false)
    assert.equal(getComputedStyle(family).backgroundColor, 'rgba(0, 0, 0, 0)')
    assert.equal(getComputedStyle(family).borderTopColor, 'rgb(0, 160, 0)')
    assert.equal(getComputedStyle(family, '::after').content, 'none')

    await act(() => family.closest('label')!.querySelector('span')!.click())
    assert.equal(family.checked, true)
    assert.equal(getComputedStyle(family).backgroundColor, 'rgb(0, 0, 200)')
    assert.equal(getComputedStyle(family).borderTopColor, 'rgb(0, 0, 200)')
    // The check is the box's own ::after, in the foreground token.
    assert.equal(getComputedStyle(family, '::after').backgroundColor, 'rgb(255, 255, 255)')

    await act(() => family.click())
    assert.equal(family.checked, false)
    // Each box keeps its own state: the others stay as the server rendered them.
    assert.equal(box(container, 'Personal').checked, true)
    assert.equal(box(container, 'Deadlines').checked, false)
  })
})
