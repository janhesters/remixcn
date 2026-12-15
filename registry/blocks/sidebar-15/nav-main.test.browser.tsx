import { css } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { Sidebar, sidebar, sidebarCookieName } from '#remixcn/ui/sidebar.tsx'

import { HomeIcon, InboxIcon, SparkleIcon } from './icons.tsx'
import { NavMain } from './nav-main.tsx'
import type { NavItem } from './nav-main.tsx'

const tokens = css({
  '--spacing': '0.25rem',
  '--radius-md': '0.25rem',
  '--text-xs': '0.75rem',
  '--text-sm': '0.875rem',
  '--sidebar-foreground': 'rgb(10, 10, 10)',
  '--sidebar-accent-foreground': 'rgb(200, 0, 0)',
})

const items: NavItem[] = [
  { title: 'Ask AI', url: '#ask', icon: SparkleIcon },
  { title: 'Home', url: '#home', icon: HomeIcon, isActive: true, badge: '3' },
  { title: 'Inbox', url: '#inbox', icon: InboxIcon, badge: '10' },
]

const forgetState = () => (document.cookie = `${sidebarCookieName}=; path=/; max-age=0`)

function mount(t: TestContext) {
  forgetState()
  let result = render(
    <div mix={tokens}>
      <sidebar.Context>
        <div mix={sidebar.wrapper()}>
          <Sidebar collapsible="none">
            <div mix={sidebar.content()}>
              <NavMain items={items} />
            </div>
          </Sidebar>
        </div>
      </sidebar.Context>
    </div>,
  )
  t.after(() => {
    result.cleanup()
    forgetState()
  })
  return result.container
}

function row(container: ParentNode, name: string) {
  let found = [...container.querySelectorAll<HTMLElement>('[data-slot="sidebar-menu-item"]')].find(
    (item) => item.querySelector('a')?.textContent?.trim() === name,
  )
  assert.ok(found, `no row named ${name}`)
  return found
}

const badgeOf = (item: HTMLElement) => item.querySelector<HTMLElement>('[data-slot="sidebar-menu-badge"]')

describe("Sidebar 15's main navigation", () => {
  it("shows a row's badge at its end, outside the link's name, and none on a row without one", async (t) => {
    let container = mount(t)

    let inbox = row(container, 'Inbox')
    let badge = badgeOf(inbox)
    assert.ok(badge, 'Inbox shows no badge')
    assert.equal(badge.textContent, '10')
    assert.equal(inbox.querySelector('a')!.textContent?.trim(), 'Inbox')
    assert.equal(badgeOf(row(container, 'Ask AI')), null)

    let link = inbox.querySelector('a')!.getBoundingClientRect()
    let box = badge.getBoundingClientRect()
    assert.ok(box.right <= link.right + 0.5 && box.right >= link.right - 8, `the badge ends at ${box.right}px`)
    assert.ok(box.top >= link.top && box.bottom <= link.bottom, 'the badge sits inside the row')
    // A press on the count reaches the row's link, as it does on Sidebar 15's other badges.
    let pressed = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)
    assert.equal(pressed?.closest('a'), inbox.querySelector('a'))
  })

  it('keeps the current page marked beside its badge, and the badges out of the tab order', async (t) => {
    let container = mount(t)

    let home = row(container, 'Home')
    assert.equal(home.querySelector('a')!.getAttribute('aria-current'), 'page')
    assert.equal(row(container, 'Inbox').querySelector('a')!.getAttribute('aria-current'), null)
    assert.ok(badgeOf(home), 'Home shows no badge')
    assert.equal(getComputedStyle(badgeOf(home)!).color, 'rgb(200, 0, 0)')
    assert.equal(getComputedStyle(badgeOf(row(container, 'Inbox'))!).color, 'rgb(10, 10, 10)')

    let stops = [...container.querySelectorAll<HTMLElement>('a[href], button, [tabindex]')].filter(
      (element) => element.tabIndex >= 0,
    )
    assert.deepEqual(
      stops.map((element) => element.textContent?.trim()),
      ['Ask AI', 'Home', 'Inbox'],
    )
  })
})
