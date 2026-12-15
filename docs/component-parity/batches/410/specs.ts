// The #410 sweep's capture specs for the components whose batches compared
// them with scripts of their own: Calendar, Carousel, Data Table, Date
// Picker, Dialog, Direction, Drawer, Resizable, Scroll Area, Sheet and Table.
// Each example maps the reference's heading to RemixCN's example by export
// name, so one run compares them all on the same build as the rest. The
// overlays' triggers are measured at rest; their batches' records hold the
// open popups. Sidebar's reference shows its demo in a frame, which the block
// sweep compares as Sidebar 07, so it keeps its own record. shadcn's Typography
// page redirects, so each Typography example is compared with its standalone
// view, as #256 did: one spec per view, named typography-<view>.
import type { ComponentSpec, ExampleSpec, Locate } from '../../specs.ts'

const shadcnPreview = (heading?: string): Locate => ({ selector: '.preview', heading })
const remixcnPreview = (name: string): Locate => ({ selector: `[data-docs-example="${name}"] [data-docs-preview]` })

// The example's own root on either site: the first rendered child of shadcn's
// .preview, or the child of RemixCN's canvas.
const exampleRoot =
  ':scope > [data-docs-canvas] > *, :scope:not([data-docs-preview]) > :not(noscript, script, style, template, link, meta)'

/** A reference example and its RemixCN counterpart. */
const pair = (id: string, title: string, heading: string | undefined, name: string): ExampleSpec => ({
  id,
  title,
  shadcn: shadcnPreview(heading),
  remixcn: remixcnPreview(name),
})

/** A RemixCN example without a reference counterpart. */
const own = (id: string, title: string, name: string): ExampleSpec => ({ id, title, remixcn: remixcnPreview(name) })

/** A reference example RemixCN doesn't have. */
const missing = (id: string, title: string, heading: string): ExampleSpec => ({
  id,
  title,
  shadcn: shadcnPreview(heading),
})

const slots = (...names: string[]) =>
  Object.fromEntries(names.map((name) => [name.replace(/^.*-(?=[a-z]+$)/, ''), `[data-slot="${name}"]`]))

const component = (name: string, parts: Record<string, string>, examples: ExampleSpec[]): ComponentSpec => ({
  name,
  shadcnPath: `/docs/components/base/${name}`,
  remixcnPath: `/docs/components/${name}/`,
  root: exampleRoot,
  parts: { root: ':scope', ...parts },
  examples,
})

const triggers = { trigger: '[data-slot="button"], [data-slot$="-trigger"]' }

export const batch410: ComponentSpec[] = [
  component('calendar', { ...slots('calendar', 'card'), day: 'button[data-day], [data-slot="calendar-day"] button' }, [
    pair('lead', 'Lead preview', undefined, 'CalendarDemo'),
    missing('persian', 'Persian / Hijri / Jalali Calendar', 'persian--hijri--jalali-calendar'),
    pair('basic', 'Basic', 'basic', 'CalendarBasic'),
    pair('range', 'Range Calendar', 'range-calendar', 'CalendarRange'),
    pair('caption', 'Month and Year Selector', 'month-and-year-selector', 'CalendarCaption'),
    pair('presets', 'Presets', 'presets', 'CalendarWithPresets'),
    pair('time', 'Date and Time Picker', 'date-and-time-picker', 'CalendarWithTime'),
    pair('booked', 'Booked dates', 'booked-dates', 'CalendarBookedDates'),
    pair('cell-size', 'Custom Cell Size', 'custom-cell-size', 'CalendarCustomDays'),
    pair('week-numbers', 'Week Numbers', 'week-numbers', 'CalendarWeekNumbers'),
    pair('rtl', 'RTL', 'rtl', 'CalendarRtl'),
    own('single', 'Single', 'CalendarSingle'),
    own('multiple', 'Multiple', 'CalendarMultiple'),
    own('range-months', 'Range, two months', 'CalendarRangeMultipleMonths'),
    own('in-card', 'In card', 'CalendarInCard'),
    own('in-popover', 'In popover', 'CalendarInPopover'),
  ]),
  component(
    'carousel',
    { ...slots('carousel', 'carousel-item', 'card'), previous: '[data-slot="carousel-previous"]' },
    [
      pair('lead', 'Lead preview', undefined, 'CarouselBasic'),
      pair('sizes', 'Sizes', 'sizes', 'CarouselSizes'),
      pair('spacing', 'Spacing', 'spacing', 'CarouselSpacing'),
      pair('orientation', 'Orientation', 'orientation', 'CarouselVertical'),
      pair('api', 'API', 'api', 'CarouselWithApi'),
      pair('plugins', 'Plugins', 'plugins', 'CarouselAutoplay'),
      pair('rtl', 'RTL', 'rtl', 'CarouselRightToLeft'),
      own('loop', 'Loop', 'CarouselLoop'),
      own('invoices', 'Invoices', 'CarouselInvoices'),
    ],
  ),
  component('data-table', { ...slots('input', 'table', 'table-head', 'table-cell', 'checkbox'), ...triggers }, [
    pair('lead', 'Lead preview', undefined, 'DataTableDemo'),
    pair('rtl', 'RTL', 'rtl', 'DataTableRtl'),
    own('controlled', 'Controlled', 'DataTableControlled'),
    own('server', 'Server', 'DataTableServer'),
    own('states', 'States', 'DataTableStates'),
  ]),
  component('date-picker', { ...slots('field-label', 'input-group'), ...triggers }, [
    pair('lead', 'Lead preview', undefined, 'DatePickerDemo'),
    pair('basic', 'Basic', 'basic', 'DatePickerBasic'),
    pair('range', 'Range Picker', 'range-picker', 'DatePickerRange'),
    pair('birth', 'Date of Birth', 'date-of-birth', 'DatePickerDateOfBirth'),
    pair('input', 'Input', 'input', 'DatePickerInput'),
    pair('time', 'Time Picker', 'time-picker', 'DatePickerTime'),
    missing('natural', 'Natural Language Picker', 'natural-language-picker'),
    pair('rtl', 'RTL', 'rtl', 'DatePickerRtl'),
  ]),
  component('dialog', triggers, [
    pair('lead', 'Lead preview', undefined, 'DialogWithForm'),
    pair('custom-close', 'Custom Close Button', 'custom-close-button', 'DialogCustomCloseButton'),
    pair('no-close', 'No Close Button', 'no-close-button', 'DialogNoCloseButton'),
    pair('sticky-footer', 'Sticky Footer', 'sticky-footer', 'DialogWithStickyFooter'),
    pair('scrollable', 'Scrollable Content', 'scrollable-content', 'DialogScrollableContent'),
    pair('rtl', 'RTL', 'rtl', 'DialogRtl'),
    own('choices', 'With choices', 'DialogWithChoices'),
    own('non-modal', 'Non-modal', 'DialogNonModal'),
    own('controlled', 'Controlled', 'DialogControlled'),
  ]),
  component(
    'direction',
    {
      ...slots('card', 'card-header', 'card-title', 'card-description', 'label', 'input'),
      button: '[data-slot="button"]',
    },
    [
      pair('lead', 'Lead preview', undefined, 'DirectionDemo'),
      own('nested', 'Nested', 'DirectionNested'),
      own('switch', 'Switch', 'DirectionSwitch'),
    ],
  ),
  component('drawer', triggers, [
    pair('lead', 'Lead preview', undefined, 'DrawerDemo'),
    pair('position', 'Position', 'position', 'DrawerSides'),
    pair('swipe-handle', 'Swipe Handle', 'swipe-handle', 'DrawerWithSwipeHandle'),
    pair('nested', 'Nested', 'nested', 'DrawerNested'),
    pair('non-modal', 'Non-modal', 'non-modal', 'DrawerNonModal'),
    pair('snap-points', 'Snap Points', 'snap-points', 'DrawerSnapPoints'),
    pair('responsive', 'Responsive', 'responsive', 'DrawerResponsive'),
    own('scrollable', 'Scrollable content', 'DrawerScrollableContent'),
    own('custom-size', 'Custom size', 'DrawerCustomSize'),
    own('form', 'With form', 'DrawerWithForm'),
    own('controlled', 'Controlled', 'DrawerControlled'),
  ]),
  component('resizable', slots('resizable-panel-group', 'resizable-panel', 'resizable-handle'), [
    pair('lead', 'Lead preview', undefined, 'ResizableNested'),
    pair('vertical', 'Vertical', 'vertical', 'ResizableVertical'),
    pair('handle', 'Handle', 'handle', 'ResizableWithHandle'),
    pair('rtl', 'RTL', 'rtl', 'ResizableRightToLeft'),
    own('horizontal', 'Horizontal', 'ResizableHorizontal'),
    own('controlled', 'Controlled', 'ResizableControlled'),
    own('collapsible', 'Collapsible', 'ResizableCollapsible'),
  ]),
  component('scroll-area', slots('scroll-area', 'scroll-area-viewport', 'separator'), [
    pair('lead', 'Lead preview', undefined, 'ScrollAreaVertical'),
    pair('horizontal', 'Horizontal', 'horizontal', 'ScrollAreaHorizontal'),
    pair('rtl', 'RTL', 'rtl', 'ScrollAreaRightToLeft'),
    own('both', 'Both axes', 'ScrollAreaBothAxes'),
  ]),
  component('sheet', triggers, [
    pair('lead', 'Lead preview', undefined, 'SheetWithForm'),
    pair('side', 'Side', 'side', 'SheetSides'),
    pair('no-close', 'No Close Button', 'no-close-button', 'SheetNoCloseButton'),
    pair('rtl', 'RTL', 'rtl', 'SheetRtl'),
    own('long', 'Long content', 'SheetLongContent'),
  ]),
  component('table', { ...slots('table', 'table-head', 'table-cell', 'table-caption'), ...triggers }, [
    pair('lead', 'Lead preview', undefined, 'TableDemo'),
    pair('footer', 'Footer', 'footer', 'TableWithFooter'),
    pair('actions', 'Actions', 'actions', 'TableWithActions'),
    pair('rtl', 'RTL', 'rtl', 'TableRtl'),
    own('simple', 'Simple', 'TableSimple'),
    own('badges', 'With badges', 'TableWithBadges'),
    own('select', 'With select', 'TableWithSelect'),
    own('input', 'With input', 'TableWithInput'),
    own('scrolling', 'Scrolling', 'TableScrolling'),
  ]),
]

/**
 * Each standalone Typography view of shadcn's, with the RemixCN example that shows it and, for a view of one
 * element, that element inside the example's typography() scope. #1233 dropped the examples of one element
 * each, so the headings example holds h1 to h4, the demo the paragraph, quote and list, the table example its
 * scrolling region, and TypographyText the lead, large, small, muted and inline code.
 */
const typographyViews: Array<[view: string, example: string, element?: string]> = [
  ['demo', 'TypographyDemo'],
  ['h1', 'TypographyHeadings', 'h1'],
  ['h2', 'TypographyHeadings', 'h2'],
  ['h3', 'TypographyHeadings', 'h3'],
  ['h4', 'TypographyHeadings', 'h4'],
  ['p', 'TypographyDemo', 'p:not([data-variant])'],
  ['blockquote', 'TypographyDemo', 'blockquote'],
  ['table', 'TypographyTable', '[role="region"]'],
  ['list', 'TypographyDemo', 'ul'],
  ['inline-code', 'TypographyText', 'code'],
  ['lead', 'TypographyText', '[data-variant="lead"]'],
  ['large', 'TypographyText', '[data-variant="large"]'],
  ['small', 'TypographyText', 'small'],
  ['muted', 'TypographyText', '[data-variant="muted"]'],
]

/**
 * The view's root: shadcn's preview child, as `exampleRoot` finds it, and in RemixCN's canvas the view's
 * element inside the scope, so the parts below measure the same element on both sites. Each branch matches
 * only on its own site, since RemixCN's preview has a canvas and shadcn's has no data-docs-preview.
 */
const typographyRoot = (element?: string) =>
  element === undefined
    ? exampleRoot
    : `:scope > [data-docs-canvas] [data-slot="typography"] ${element}, ` +
      ':scope:not([data-docs-preview]) > :not(noscript, script, style, template, link, meta)'

export const typography410: ComponentSpec[] = typographyViews.map(([view, example, element]) => ({
  name: `typography-${view}`,
  shadcnPath: `/view/new-york-v4/typography-${view}`,
  remixcnPath: '/docs/components/typography/',
  root: typographyRoot(element),
  parts: {
    root: ':scope',
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    h4: 'h4',
    p: 'p',
    blockquote: 'blockquote',
    list: 'ul',
    item: 'li',
    table: 'table',
    head: 'th',
    cell: 'td',
    code: 'code',
    small: 'small',
  },
  examples: [
    {
      id: 'lead',
      title: `typography-${view}`,
      shadcn: { selector: 'body > div.bg-background' },
      remixcn: remixcnPreview(example),
    },
  ],
}))
