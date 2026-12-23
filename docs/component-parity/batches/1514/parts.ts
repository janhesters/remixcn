// The parts of a data table every side has, and real presses at their edges,
// which table.ts and default-fonts.ts share.
import type { Locator, Page } from 'playwright'

export const settle = (page: Page) => page.waitForTimeout(100)
export const menuOf = (page: Page) => page.locator('[data-slot="dropdown-menu-content"]:visible')

/** Closes the open menu, and says whether there was one. */
export async function closeMenu(page: Page) {
  let open = (await menuOf(page).count()) > 0
  if (open) {
    await page.keyboard.press('Escape')
    await menuOf(page).waitFor({ state: 'hidden' })
    await settle(page)
  }
  return open
}

/** Runs in the page: names the parts every side has, wherever its markup keeps them. */
export function mark(root: Element) {
  for (let element of root.querySelectorAll('[data-part]')) element.removeAttribute('data-part')
  let name = (element: Element | null | undefined, part: string) => element?.setAttribute('data-part', part)
  let table = root.querySelector('table')!
  let frame: Element = table
  while (frame !== root && getComputedStyle(frame).borderTopWidth === '0px') frame = frame.parentElement!
  if (frame !== root) name(frame, 'frame')
  table.parentElement!.setAttribute('data-scrolls', '')
  let own = [...root.querySelectorAll('button, a')].filter((element) => !element.closest('table, [popover]'))
  let before = own.filter((element) => element.compareDocumentPosition(table) & Node.DOCUMENT_POSITION_FOLLOWING)
  let after = own.filter((element) => !before.includes(element))
  let filter = root.querySelector('input:not([type="checkbox"])')
  if (filter) {
    name(filter, 'filter')
    name(filter.parentElement, 'toolbar')
    name(before[0], 'columns')
    name(root.querySelector('th:nth-child(3) button'), 'sort')
    let [previous, next] = after.slice(-2)
    name(previous, 'previous')
    name(next, 'next')
    let footer: Element = next!
    while (!/5/.test(footer.textContent!)) footer = footer.parentElement!
    name(footer, 'footer')
    name(root.querySelector('thead [data-slot="checkbox"]'), 'select all')
    name(root.querySelector('tbody [data-slot="checkbox"]'), 'select row')
  }
  name(root.querySelector('tbody tr:first-child > :last-child button'), 'row actions')
}

/** Presses the edges of a control and just past them, and says which presses count. */
export async function pressEdges(page: Page, target: Locator, touch: boolean, worked: () => Promise<boolean>) {
  let box = (await target.boundingBox())!
  let [middle, center] = [box.x + box.width / 2, box.y + box.height / 2]
  let points = {
    top: [middle, box.y + 1.5],
    bottom: [middle, box.y + box.height - 1.5],
    left: [box.x + 1.5, center],
    right: [box.x + box.width - 1.5, center],
    'past the bottom': [middle, box.y + box.height + 2],
  }
  let counted: string[] = []
  for (let [name, [x, y]] of Object.entries(points)) {
    await (touch ? page.touchscreen.tap(x!, y!) : page.mouse.click(x!, y!))
    await settle(page)
    if (await worked()) counted.push(name)
  }
  return counted.join(', ') || 'none'
}
