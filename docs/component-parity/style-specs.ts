// What the recorded style comparison (#1476) measures in each component's main
// demo: its parts at rest, the parts it opens, and the parts a focused control
// draws its ring on. Pages, demos and most parts come from specs.ts; this file
// adds what the style comparison needs beyond them.
import { specs } from './specs.ts'
import type { Locate } from './specs.ts'

export type Side = 'shadcn' | 'remixcn'

/**
 * Where a part is: a selector for both sites, or one for each. The first match
 * that shows counts. A trailing ::before, ::after or ::backdrop measures that
 * pseudo-element, since RemixCN draws many marks without an element.
 */
export type Part = string | Record<Side, string>

export interface OpenState {
  name: string
  /** What opens it, from the demo's own controls, the first that shows. A key goes to whatever has focus. */
  steps: ({ click: Part } | { hover: Part } | { contextMenu: Part } | { press: string })[]
  /** The parts it shows, anywhere on the page. The first one tells when it's open. */
  parts: Record<string, Part>
  /** What closes it when Escape doesn't, such as a toast's close button. */
  close?: Part
  /** Only on these viewports, such as a sidebar's sheet on a phone. */
  viewports?: ('desktop' | 'mobile')[]
}

export interface StyleSpec {
  name: string
  shadcnPath: string
  remixcnPath: string
  preview: Record<Side, Locate>
  /** The style shadcn's page renders its demo in. The capture checks it against the page. */
  style: 'base-nova' | 'base-rhea' | 'new-york-v4'
  /** Why the reference isn't the component's own Base UI page, with its evidence. */
  note?: string
  /** The parts at rest, from inside the demo. */
  parts: Record<string, Part>
  /** Parts whose ring a focused control inside or beside them draws: the measured part, by the control that takes focus. Null when another part stands for it. */
  focusWithin: Record<string, Part | null>
  states: OpenState[]
}

const slot = (...names: string[]) => names.map((name) => `[data-slot="${name}"]`).join(', ')
const both = (shadcn: string, remixcn: string): Part => ({ shadcn, remixcn })

/** The parts a menu shows: shadcn and RemixCN name them alike, by the menu's own prefix. */
const menuParts = (prefix: string): Record<string, Part> => ({
  popup: slot(`${prefix}-content`),
  item: slot(`${prefix}-item`),
})
const highlighted = (prefix: string): Record<string, Part> => ({
  'highlighted item': both(`[data-slot^="${prefix}"][data-highlighted]`, `[data-slot^="${prefix}"]:focus`),
})
const menu = (prefix: string, trigger: Part, extra: Record<string, Part> = {}): OpenState[] => [
  { name: 'open', steps: [{ click: trigger }], parts: { ...menuParts(prefix), ...extra } },
]
const dialogParts = (prefix: string): Record<string, Part> => ({
  popup: slot(`${prefix}-content`),
  overlay: both(slot(`${prefix}-overlay`), `${slot(`${prefix}-content`)}::backdrop`),
  header: slot(`${prefix}-header`),
  title: both(slot(`${prefix}-title`), `${slot(`${prefix}-content`)} :is(${slot(`${prefix}-title`, 'dialog-title')})`),
  description: both(
    slot(`${prefix}-description`),
    `${slot(`${prefix}-content`)} :is(${slot(`${prefix}-description`, 'dialog-description')})`,
  ),
  footer: slot(`${prefix}-footer`),
})
/** A control inside an open popup, such as a dialog's button. */
const within = (popup: string, inner: string): Part => `:is(${slot(popup)}) :is(${inner})`

const firstButton = 'button'
const calendarParts: Record<string, Part> = {
  calendar: slot('calendar'),
  previous: both('[data-slot="calendar"] button[aria-label*="Previous"]', slot('calendar-previous')),
  caption: both('[data-slot="calendar"] [role="status"]', slot('calendar-caption-label')),
  weekday: both('[data-slot="calendar"] th', slot('calendar-weekday')),
  day: both('[data-slot="calendar"] td button', '[data-slot="calendar-day"] button'),
}

interface Extra {
  style?: StyleSpec['style']
  note?: string
  /** Adds or replaces parts; null leaves a part of specs.ts out, since this demo shows it on neither site. */
  parts?: Record<string, Part | null>
  focusWithin?: Record<string, Part | null>
  states?: OpenState[]
}

const extras: Record<string, Extra> = {
  accordion: {
    parts: { icon: both(`${slot('accordion-trigger')} svg`, `${slot('accordion-trigger')}::after`) },
  },
  alert: { parts: { action: null, icon: '[data-slot="alert"] > svg' } },
  'alert-dialog': {
    parts: { icon: null },
    states: [
      {
        name: 'open',
        steps: [{ click: firstButton }],
        parts: {
          ...dialogParts('alert-dialog'),
          cancel: within('alert-dialog-footer', 'button:first-of-type'),
          action: within('alert-dialog-footer', 'button:last-of-type'),
        },
      },
    ],
  },
  attachment: {
    style: 'base-rhea',
    parts: { root: slot('attachment-group'), icon: `[data-variant="icon"] svg` },
  },
  avatar: { parts: { fallback: null, icon: null, row: null, group: slot('avatar-group') } },
  badge: { parts: { row: null, icon: null } },
  breadcrumb: {
    parts: {
      separatorIcon: null,
      separator: null,
      'separator mark': both(`${slot('breadcrumb-separator')} svg`, `${slot('breadcrumb-separator')}::after`),
    },
    states: menu('dropdown-menu', firstButton),
  },
  bubble: { style: 'base-rhea' },
  button: { parts: { link: null, root: null } },
  'button-group': {
    parts: {
      separator: null,
      text: null,
      input: null,
      'back button': 'button[aria-label="Go Back"]',
      icon: '[aria-haspopup="menu"] svg',
    },
    states: menu('dropdown-menu', '[aria-haspopup="menu"]', { separator: slot('dropdown-menu-separator') }),
  },
  calendar: { parts: { root: null, card: null, ...calendarParts, dropdown: '[data-slot="calendar"] select' } },
  card: {
    parts: { label: slot('label'), input: slot('input'), button: `${slot('card-footer')} button` },
  },
  carousel: {
    parts: {
      root: null,
      previous: both(slot('carousel-previous'), 'button[aria-label="Previous slide"]'),
      next: both(slot('carousel-next'), 'button[aria-label="Next slide"]'),
    },
  },
  chart: {
    parts: {
      tooltip: null,
      legend: null,
      card: slot('card'),
      header: slot('card-header'),
      title: slot('card-title'),
      description: slot('card-description'),
      toggle: `${slot('card-header')} button`,
      tick: both('.recharts-cartesian-axis-tick-value', '[data-slot="chart-tick"] text'),
      bar: both('.recharts-bar-rectangle path', '[data-slot="chart-bar"] path'),
    },
    states: [
      {
        name: 'tooltip',
        steps: [{ hover: slot('chart') }],
        parts: { tooltip: both('.recharts-tooltip-wrapper > div', slot('chart-tooltip-content')) },
      },
    ],
  },
  checkbox: {
    parts: {
      indicator: null,
      icon: null,
      root: slot('field-group'),
      checked: both('[data-slot="checkbox"][data-checked]', '[data-slot="checkbox"]:checked'),
      mark: both(`${slot('checkbox-indicator')} svg`, '[data-slot="checkbox"]:checked::after'),
      disabled: both('[data-slot="checkbox"][data-disabled]', '[data-slot="checkbox"]:disabled'),
      card: 'label:has([data-slot="field"])',
    },
  },
  'code-block': { style: 'base-rhea' },
  collapsible: {
    parts: { panel: null },
    states: [
      { name: 'open', steps: [{ click: 'button[aria-expanded]' }], parts: { panel: slot('collapsible-content') } },
    ],
  },
  combobox: {
    parts: {
      root: slot('input-group'),
      clear: null,
      chip: null,
      icon: both('svg', `${slot('combobox-toggle')}::after`),
    },
    focusWithin: { root: 'input[role="combobox"]' },
    states: [
      {
        name: 'open',
        steps: [{ click: slot('input-group-button', 'combobox-toggle') }],
        parts: { popup: slot('combobox-content'), list: slot('combobox-list'), item: slot('combobox-item') },
      },
      {
        name: 'highlighted',
        steps: [{ click: 'input[role="combobox"]' }, { press: 'ArrowDown' }],
        parts: {
          'highlighted item': both(
            '[data-slot="combobox-item"][data-highlighted]',
            '[data-slot="combobox-item"][data-highlighted], [data-slot="combobox-item"][data-active]',
          ),
        },
      },
    ],
  },
  command: {
    parts: {
      heading: both('[cmdk-group-heading]', '[data-slot="command-group"]::before'),
      field: both('[data-slot="command-input-wrapper"] [data-slot="input-group"]', slot('command-input-group')),
      inputWrapper: null,
      icon: both('[data-slot="input-group-addon"] svg', '[data-slot="command-input-group"] > svg'),
      'selected item': '[data-slot="command-item"][aria-selected="true"]',
    },
  },
  'context-menu': {
    states: [
      {
        name: 'open',
        steps: [{ contextMenu: slot('context-menu-trigger') }],
        parts: {
          ...menuParts('context-menu'),
          shortcut: slot('context-menu-shortcut'),
          separator: slot('context-menu-separator'),
          submenu: slot('context-menu-sub-trigger'),
        },
      },
    ],
  },
  'data-table': {
    states: [
      {
        name: 'open',
        steps: [{ click: 'button:has-text("Columns")' }],
        parts: { popup: slot('dropdown-menu-content'), item: slot('dropdown-menu-checkbox-item') },
      },
    ],
  },
  'date-picker': {
    parts: { root: null, label: null, group: null, trigger: firstButton },
    states: [
      { name: 'open', steps: [{ click: firstButton }], parts: { popup: slot('popover-content'), ...calendarParts } },
    ],
  },
  dialog: {
    parts: { root: null, trigger: firstButton },
    states: [
      {
        name: 'open',
        steps: [{ click: firstButton }],
        parts: {
          ...dialogParts('dialog'),
          label: within('dialog-content', 'label'),
          input: within('dialog-content', 'input'),
          cancel: within('dialog-footer', 'button:first-of-type'),
          submit: within('dialog-footer', 'button:last-of-type'),
          close: both(
            '[data-slot="dialog-content"] > [data-slot="dialog-close"]:last-child, [data-slot="dialog-content"] > button:last-child',
            '[data-slot="dialog-content"] button:has(svg)',
          ),
        },
      },
    ],
  },
  direction: { parts: { root: null, card: slot('card'), content: slot('card-content'), footer: slot('card-footer') } },
  drawer: {
    style: 'base-rhea',
    parts: { root: null, trigger: firstButton },
    states: [
      {
        name: 'open',
        steps: [{ click: firstButton }],
        parts: {
          popup: slot('drawer-popup'),
          overlay: both(slot('drawer-overlay'), '[data-slot="drawer-popup"]::backdrop'),
          content: slot('drawer-content'),
          header: slot('drawer-header'),
          title: slot('drawer-title'),
          description: slot('drawer-description'),
          footer: slot('drawer-footer'),
        },
      },
    ],
  },
  'dropdown-menu': {
    parts: { icon: null },
    states: [
      ...menu('dropdown-menu', firstButton, {
        label: slot('dropdown-menu-label'),
        separator: slot('dropdown-menu-separator'),
        shortcut: slot('dropdown-menu-shortcut'),
        submenu: slot('dropdown-menu-sub-trigger'),
      }),
      {
        name: 'highlighted',
        steps: [{ click: firstButton }, { press: 'ArrowDown' }],
        parts: highlighted('dropdown-menu'),
      },
    ],
  },
  empty: { parts: { button: slot('button') } },
  field: {
    parts: {
      input: slot('input'),
      select: slot('select-trigger'),
      checkbox: slot('checkbox'),
      textarea: slot('textarea'),
      button: 'button[type="submit"]',
      control: null,
    },
  },
  'hover-card': {
    parts: { icon: null },
    states: [{ name: 'open', steps: [{ hover: firstButton }], parts: { popup: slot('hover-card-content') } }],
  },
  input: {
    parts: { root: null, button: null, badge: null, group: null },
  },
  'input-group': {
    parts: { root: null, group: slot('input-group'), button: null, kbd: null, label: null, description: null },
    focusWithin: { group: slot('input-group-control') },
  },
  'input-otp': {
    parts: { root: null, otp: null, separator: null, label: null, description: null, button: null },
    focusWithin: { slot: both('input[data-slot="input-otp"]', slot('input-otp-input')) },
  },
  item: { parts: { holder: null, header: null, icon: `${slot('item-actions')} > svg` } },
  kbd: { parts: { holder: null, icon: null } },
  label: {
    parts: { root: null, control: slot('checkbox'), field: null, description: null },
  },
  marker: { style: 'base-rhea' },
  menubar: {
    states: [
      {
        name: 'open',
        steps: [{ click: slot('menubar-trigger') }],
        parts: {
          ...menuParts('menubar'),
          separator: slot('menubar-separator'),
          shortcut: slot('menubar-shortcut'),
          submenu: slot('menubar-sub-trigger'),
          'open trigger': '[data-slot="menubar-trigger"][aria-expanded="true"]',
        },
      },
    ],
  },
  message: { style: 'base-rhea', parts: { header: null } },
  'message-scroller': {
    style: 'base-rhea',
    parts: {
      root: null,
      viewport: null,
      content: null,
      item: null,
      button: null,
      card: slot('card'),
      header: slot('card-header'),
      title: slot('card-title'),
      reset: `${slot('card-action')} button`,
      body: slot('card-content'),
      empty: slot('empty'),
      media: slot('empty-icon'),
      composer: slot('input-group'),
      add: 'button[aria-label="Add files"]',
      send: 'button[type="submit"]',
    },
    states: menu('dropdown-menu', 'button[aria-label="Add files"]'),
  },
  'native-select': {
    parts: { icon: '[data-slot="native-select-icon"]' },
  },
  'navigation-menu': {
    parts: { icon: both(`${slot('navigation-menu-trigger')} svg`, `${slot('navigation-menu-trigger')}::after`) },
    states: [
      {
        name: 'open',
        steps: [{ click: slot('navigation-menu-trigger') }],
        parts: {
          popup: both('[data-base-ui-portal] nav', slot('navigation-menu-viewport')),
          content: slot('navigation-menu-content'),
          link: `[data-slot="navigation-menu-content"] [data-slot="navigation-menu-link"]`,
          'open trigger': '[data-slot="navigation-menu-trigger"][aria-expanded="true"]',
        },
      },
    ],
  },
  pagination: {
    parts: {
      icon: both(
        `${slot('pagination-content')} > li:last-child svg`,
        `${slot('pagination-content')} > li:last-child > a::after`,
      ),
    },
  },
  popover: {
    parts: { icon: null },
    states: [
      {
        name: 'open',
        steps: [{ click: firstButton }],
        parts: {
          popup: slot('popover-content'),
          title: within('popover-content', 'h1, h2, h3, h4, [data-slot="popover-title"]'),
          description: within('popover-content', 'p'),
          label: within('popover-content', 'label'),
          input: within('popover-content', 'input'),
        },
      },
    ],
  },
  progress: { parts: { track: both(slot('progress-track'), slot('progress')), root: null, label: null, value: null } },
  questionnaire: { parts: {} },
  'radio-group': {
    parts: {
      root: slot('radio-group'),
      group: null,
      field: null,
      description: null,
      checked: both('[data-slot="radio-group-item"][data-checked]', '[data-slot="radio-group-item"]:checked'),
      mark: both('[data-slot="radio-group-indicator"] > span', '[data-slot="radio-group-item"]:checked::after'),
    },
    // Only the checked radio is in the tab order.
    focusWithin: { control: null },
  },
  resizable: { parts: { root: null } },
  'scroll-area': {
    parts: {
      root: null,
      area: slot('scroll-area'),
      title: 'h4',
      separator: both(slot('separator'), 'hr'),
    },
  },
  select: {
    parts: { icon: both('svg', `${slot('select-trigger')}::after`) },
    states: [
      {
        name: 'open',
        steps: [{ click: slot('select-trigger') }],
        parts: { popup: slot('select-content'), label: slot('select-label'), item: slot('select-item') },
      },
      {
        name: 'highlighted',
        steps: [{ click: slot('select-trigger') }, { press: 'ArrowDown' }],
        parts: {
          'highlighted item': both(
            '[data-slot="select-item"][data-highlighted]',
            '[data-slot="select-item"][data-highlighted], [data-slot="select-item"][data-active], [data-slot="select-item"]:focus',
          ),
        },
      },
    ],
  },
  sheet: {
    parts: { root: null, trigger: firstButton },
    states: [
      {
        name: 'open',
        steps: [{ click: firstButton }],
        parts: {
          ...dialogParts('sheet'),
          label: within('sheet-content', 'label'),
          input: within('sheet-content', 'input'),
          submit: within('sheet-footer', 'button:first-of-type'),
          close: both(
            '[data-slot="sheet-content"] > button:last-of-type',
            '[data-slot="sheet-content"] > button:has(svg)',
          ),
        },
      },
    ],
  },
  slider: {
    // RemixCN's thumb is a native range input's own, which carries every style of it.
    parts: {
      control: null,
      thumb: both(slot('slider-thumb'), `${slot('slider-thumb')}::-webkit-slider-thumb`),
    },
    focusWithin: { thumb: 'input[type="range"]' },
  },
  table: {
    parts: { root: null, trigger: null, row: 'tbody [data-slot="table-row"]', head: 'thead [data-slot="table-head"]' },
  },
  switch: {
    parts: {
      thumb: both(slot('switch-thumb'), `${slot('switch')}::after`),
      root: null,
      field: null,
      description: null,
    },
  },
  tabs: { parts: { icon: null } },
  textarea: { parts: { root: null, textarea: slot('textarea'), label: null, description: null, button: null } },
  toast: {
    states: [
      {
        name: 'open',
        steps: [{ click: firstButton }],
        parts: {
          toast: slot('toast'),
          title: slot('toast-title'),
          description: slot('toast-description'),
          action: slot('toast-action'),
        },
        close: slot('toast-close'),
      },
    ],
  },
  toggle: { parts: { root: null, toggle: slot('toggle') } },
  'toggle-group': { parts: { root: null, group: slot('toggle-group'), pressed: null } },
  tooltip: {
    parts: { icon: null },
    states: [{ name: 'open', steps: [{ hover: firstButton }], parts: { popup: slot('tooltip-content') } }],
  },
  typography: { parts: { h4: null, code: null, small: null, root: null } },
  trace: {
    style: 'base-rhea',
    parts: {
      description: null,
      root: slot('trace'),
      trigger: slot('trace-collapsible-trigger', 'trace-trigger'),
      panel: slot('trace-collapsible-content', 'trace-content'),
    },
  },
}

const sidebarPart = (name: string, more = '') =>
  both(`[data-sidebar="${name}"]${more}`, `[data-slot="sidebar-${name}"]${more}`)

const sidebar: StyleSpec = {
  name: 'sidebar',
  shadcnPath: '/view/base-nova/sidebar-demo',
  remixcnPath: '/docs/components/sidebar/',
  preview: { shadcn: { selector: 'body' }, remixcn: { selector: '[data-docs-lead] [data-docs-preview]' } },
  style: 'base-nova',
  note: "shadcn's Sidebar page shows its demo in a scaled frame, and as an image on a phone, so this measures the frame's own page.",
  parts: {
    sidebar: slot('sidebar-inner'),
    header: slot('sidebar-header'),
    'team switcher': sidebarPart('menu-button', '[data-size="lg"]'),
    group: slot('sidebar-group'),
    'group label': slot('sidebar-group-label'),
    'menu button': sidebarPart('menu-button', '[data-size="default"]'),
    'submenu button': sidebarPart('menu-sub-button'),
    footer: slot('sidebar-footer'),
    inset: slot('sidebar-inset'),
    trigger: both(slot('sidebar-trigger'), '[data-slot="sidebar-inset"] button'),
  },
  focusWithin: {},
  states: [
    {
      name: 'sheet',
      viewports: ['mobile'],
      steps: [{ click: both(slot('sidebar-trigger'), '[data-slot="sidebar-inset"] button') }],
      parts: { popup: both('[data-slot="sidebar"][data-mobile="true"]', 'dialog[open]') },
    },
  ],
}

const leadOf = (name: string) => {
  let spec = specs.find((candidate) => candidate.name === name)!
  let { shadcn, remixcn } = spec.examples.find((example) => example.id === 'lead')!
  if (!shadcn || !remixcn) throw new Error(`${name} has no main demo on both sites`)
  return { spec, preview: { shadcn, remixcn } }
}

function styleSpec(name: string, source = name): StyleSpec {
  let { spec, preview } = leadOf(source)
  let extra = extras[name] ?? {}
  let merged: Record<string, Part | null> = {
    ...Object.fromEntries(
      // A root that starts from the preview is the docs' own wrapper, not a part of the component.
      Object.entries(spec.parts)
        .map(([part, selector]) => [part, selector === ':scope' ? spec.root : selector])
        .filter(([part, selector]) => part in (extra.parts ?? {}) || !selector.startsWith(':scope')),
    ),
    ...extra.parts,
  }
  for (let [part, selector] of Object.entries(merged)) {
    if (JSON.stringify(selector)?.includes(':scope'))
      throw new Error(`${name}'s ${part} needs a selector from inside its demo`)
  }
  let note =
    extra.note ??
    (extra.style === 'base-rhea'
      ? `shadcn's page renders this demo in Rhea, not in Nova. Nova's own source is https://ui.shadcn.com/r/styles/base-nova/${name}.json.`
      : undefined)
  return {
    name,
    shadcnPath: spec.shadcnPath,
    remixcnPath: spec.remixcnPath,
    preview,
    style: extra.style ?? 'base-nova',
    ...(note && { note }),
    parts: Object.fromEntries(Object.entries(merged).filter((entry): entry is [string, Part] => entry[1] !== null)),
    focusWithin: extra.focusWithin ?? {},
    states: extra.states ?? [],
  }
}

/** Every component of the inventory, in its order. */
export const styleSpecs: StyleSpec[] = [
  ...specs.filter((spec) => !spec.name.startsWith('typography-')).map((spec) => styleSpec(spec.name)),
  sidebar,
  {
    ...styleSpec('typography', 'typography-demo'),
    style: 'new-york-v4' as const,
    note: "shadcn's Base UI Typography page redirects to Typeset, which shows no demo. Its former demo still renders alone in the New York style, so this measures that page.",
  },
].sort((left, right) => (left.name < right.name ? -1 : 1))

/** RemixCN's pages without a component of their own at shadcn, which the comparison leaves out. */
export const companions = {
  form: "Form is RemixCN's recipe for shadcn's Forms guide, which has no component page or main demo to measure.",
  sonner:
    "shadcn's Sonner page redirects to Toast, which the comparison measures. RemixCN's Sonner keeps Sonner's names on top of Toast.",
}
