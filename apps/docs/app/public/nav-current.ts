// Which links of one navigation landmark mark the page on screen (#230), after
// shadcn/ui's sidebar: a link to the page, and a section's link on every page
// under it, such as Components on Accordion's page.

export interface NavLink {
  href: string
  /** Marks the link of a section, which stays current on every page under it. */
  section?: boolean
}

/** How a link marks the page on screen, as its aria-current value. */
export type CurrentState = 'page' | 'true'

/**
 * Each link's state, in the order the landmark lists them: the first link to
 * the page is the current page, and every other link to it, and the link of a
 * section it's under, is the current item of its list. So assistive
 * technology hears one current page per landmark, and both still show it.
 */
export function currentStates(links: readonly NavLink[], current: string): Array<CurrentState | undefined> {
  let first = links.findIndex((link) => link.href === current)
  return links.map((link, index) => {
    if (index === first) return 'page'
    if (link.href === current || (link.section && current.startsWith(link.href))) return 'true'
    return undefined
  })
}
