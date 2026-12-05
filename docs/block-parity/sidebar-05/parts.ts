// The parts of Sidebar 05 the capture measures, by the selector that finds
// each on shadcn's page and on RemixCN's. Matching names compare.
export type Side = 'shadcn' | 'remixcn'

const shared = {
  wrapper: '[data-slot=sidebar-wrapper]',
  gap: '[data-slot=sidebar-gap]',
  container: '[data-slot=sidebar-container]',
  inner: '[data-slot=sidebar-inner]',
  header: '[data-slot=sidebar-header]',
  logoButton: '[data-slot=sidebar-header] a[data-slot=sidebar-menu-button]',
  logoBox: '[data-slot=sidebar-header] a[data-slot=sidebar-menu-button] > :first-child',
  logoIcon: '[data-slot=sidebar-header] a[data-slot=sidebar-menu-button] > :first-child > svg',
  logoText: '[data-slot=sidebar-header] a[data-slot=sidebar-menu-button] > :nth-child(2)',
  logoTitle: '[data-slot=sidebar-header] a[data-slot=sidebar-menu-button] > :nth-child(2) > :first-child',
  logoVersion: '[data-slot=sidebar-header] a[data-slot=sidebar-menu-button] > :nth-child(2) > :nth-child(2)',
  searchForm: '[data-slot=sidebar-header] form',
  searchGroup: '[data-slot=sidebar-header] form [data-slot=sidebar-group]',
  input: '[data-slot=sidebar-input]',
  searchIcon: '[data-slot=sidebar-header] [data-slot=sidebar-group-content] > svg',
  content: '[data-slot=sidebar-content]',
  group: '[data-slot=sidebar-content] > [data-slot=sidebar-group]',
  menu: '[data-slot=sidebar-content] [data-slot=sidebar-menu]',
  item: '[data-slot=sidebar-content] [data-slot=sidebar-menu-item]',
  sub: '[data-slot=sidebar-menu-sub]',
  subItem: '[data-slot=sidebar-menu-sub-item]',
  subButton: '[data-slot=sidebar-menu-sub-button]:not([data-active=true], [data-active=""])',
  activeSubButton: '[data-slot=sidebar-menu-sub-button]:is([data-active=true], [data-active=""])',
  rail: '[data-slot=sidebar-rail]',
  inset: '[data-slot=sidebar-inset]',
  insetHeader: '[data-slot=sidebar-inset] > header',
  sidebarTrigger: '[data-slot=sidebar-trigger]',
  sidebarTriggerIcon: '[data-slot=sidebar-trigger] svg',
  separator: '[data-slot=sidebar-inset] > header > [data-slot=separator]',
  breadcrumbList: '[data-slot=breadcrumb-list]',
  breadcrumbLink: '[data-slot=breadcrumb-link]',
  breadcrumbSeparator: '[data-slot=breadcrumb-separator]',
  breadcrumbSeparatorIcon: '[data-slot=breadcrumb-separator] svg',
  breadcrumbPage: '[data-slot=breadcrumb-page]',
  body: '[data-slot=sidebar-inset] > div',
  tile: '[data-slot=sidebar-inset] > div > div:first-child > div',
  contentPanel: '[data-slot=sidebar-inset] > div > div:last-child',
}

/** Each section's trigger: Base UI's collapsible trigger on shadcn's page, a native summary on RemixCN's. */
export const sections: Record<Side, string> = {
  shadcn: '[data-slot=sidebar-content] [data-slot=collapsible-trigger]',
  remixcn: '[data-slot=sidebar-content] summary',
}

export const parts: Record<Side, Record<string, string>> = {
  shadcn: {
    ...shared,
    trigger: `${sections.shadcn}[aria-expanded=false]`,
    openTrigger: `${sections.shadcn}[aria-expanded=true]`,
    triggerIcon: `${sections.shadcn}[aria-expanded=false] svg`,
    openTriggerIcon: `${sections.shadcn}[aria-expanded=true] svg`,
    sectionPanel: '[data-slot=collapsible-content]',
  },
  remixcn: {
    ...shared,
    trigger: 'details:not([open]) > summary',
    openTrigger: 'details[open] > summary',
    triggerIcon: 'details:not([open]) > summary svg',
    openTriggerIcon: 'details[open] > summary svg',
    sectionPanel: 'details[open] > [data-slot=sidebar-menu-sub]',
  },
}
