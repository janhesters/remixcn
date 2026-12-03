// What the capture compares for each component: its two pages, its example
// inventory in the reference's order, and the parts it measures. A batch adds
// its components here.

/**
 * Where an example's preview sits: the first match of `selector` after the
 * heading with `heading` as its id and before the next heading of the same or
 * a higher level, or the first match on the page without `heading`.
 */
export interface Locate {
  selector: string
  heading?: string
}

export interface ExampleSpec {
  id: string
  title: string
  /** The reference's preview, or none when RemixCN's example has no counterpart. */
  shadcn?: Locate
  /** RemixCN's preview, or none when it lacks the reference's example. */
  remixcn?: Locate
  note?: string
}

export interface ComponentSpec {
  name: string
  shadcnPath: string
  remixcnPath: string
  /** The component's own root, inside each preview. */
  root: string
  /** Measured parts, by name, from inside the root. The first match counts. */
  parts: Record<string, string>
  /** The controls a pointer and the keyboard open and close, such as accordion triggers, from inside the root. */
  trigger?: string
  /** What a trigger opens, from inside the root. */
  panel?: string
  /** Whether the root is the one item a trigger opens, as a collapsible is, rather than the root's child that holds the trigger. */
  wholeItem?: boolean
  examples: ExampleSpec[]
}

const shadcnPreview = (heading?: string): Locate => ({ selector: '.preview', heading })
const remixcnPreview = (name: string): Locate => ({ selector: `[data-docs-example="${name}"] [data-docs-preview]` })
/** The page's lead preview, whichever example leads it, so a baseline of an earlier site compares the lead it shipped. */
const remixcnLead = (): Locate => ({ selector: '[data-docs-lead] [data-docs-preview]' })

export const specs: ComponentSpec[] = [
  {
    name: 'accordion',
    shadcnPath: '/docs/components/base/accordion',
    remixcnPath: '/docs/components/accordion/',
    root: '[data-slot="accordion"]',
    parts: {
      root: ':scope',
      item: '[data-slot="accordion-item"]',
      trigger: '[data-slot="accordion-trigger"]',
      icon: '[data-slot="accordion-trigger"] svg',
      panel: '[data-slot="accordion-content"]',
    },
    trigger: '[data-slot="accordion-trigger"]',
    panel: '[data-slot="accordion-content"]',
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('AccordionBasic') },
      {
        id: 'basic',
        title: 'Basic',
        shadcn: shadcnPreview('basic'),
        remixcn: remixcnPreview('AccordionBasic'),
        note: "RemixCN's Basic example is its lead preview.",
      },
      {
        id: 'multiple',
        title: 'Multiple',
        shadcn: shadcnPreview('multiple'),
        remixcn: remixcnPreview('AccordionMultiple'),
      },
      {
        id: 'disabled',
        title: 'Disabled',
        shadcn: shadcnPreview('disabled'),
        remixcn: remixcnPreview('AccordionWithDisabled'),
      },
      {
        id: 'borders',
        title: 'Borders',
        shadcn: shadcnPreview('borders'),
        remixcn: remixcnPreview('AccordionWithBorders'),
      },
      { id: 'card', title: 'Card', shadcn: shadcnPreview('card') },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl') },
      { id: 'rich-content', title: 'Rich content', remixcn: remixcnPreview('AccordionRichContent') },
      { id: 'controlled', title: 'Controlled', remixcn: remixcnPreview('AccordionControlled') },
      { id: 'hidden-until-found', title: 'Hidden until found', remixcn: remixcnPreview('AccordionHiddenUntilFound') },
    ],
  },
  {
    name: 'attachment',
    shadcnPath: '/docs/components/base/attachment',
    remixcnPath: '/docs/components/attachment/',
    root: '[data-slot="attachment-group"], [data-slot="attachment"], form',
    parts: {
      root: ':scope',
      attachment: '[data-slot="attachment"]',
      media: '[data-slot="attachment-media"]',
      content: '[data-slot="attachment-content"]',
      title: '[data-slot="attachment-title"]',
      description: '[data-slot="attachment-description"]',
      action: '[data-slot="attachment-action"]',
      icon: '[data-slot="attachment-media"] svg',
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('AttachmentDemo') },
      { id: 'image', title: 'Image', shadcn: shadcnPreview('image'), remixcn: remixcnPreview('AttachmentImages') },
      { id: 'states', title: 'States', shadcn: shadcnPreview('states'), remixcn: remixcnPreview('AttachmentStates') },
      { id: 'sizes', title: 'Sizes', shadcn: shadcnPreview('sizes'), remixcn: remixcnPreview('AttachmentSizes') },
      {
        id: 'group',
        title: 'Group',
        shadcn: shadcnPreview('group'),
        remixcn: remixcnPreview('AttachmentScrollableGroup'),
      },
      {
        id: 'trigger',
        title: 'Trigger',
        shadcn: shadcnPreview('trigger'),
        remixcn: remixcnPreview('AttachmentTriggers'),
      },
      { id: 'files', title: 'Files', remixcn: remixcnPreview('AttachmentFiles') },
      { id: 'content-only', title: 'Content only', remixcn: remixcnPreview('AttachmentContentOnly') },
      { id: 'image-picker', title: 'Image picker', remixcn: remixcnPreview('AttachmentImagePicker') },
      { id: 'untrusted', title: 'Untrusted', remixcn: remixcnPreview('AttachmentUntrusted') },
      { id: 'composer', title: 'Composer', remixcn: remixcnPreview('AttachmentComposer') },
      { id: 'upload', title: 'Upload', remixcn: remixcnPreview('AttachmentUpload') },
      { id: 'rtl', title: 'Right to left', remixcn: remixcnPreview('AttachmentRtl') },
    ],
  },
  {
    name: 'bubble',
    shadcnPath: '/docs/components/base/bubble',
    remixcnPath: '/docs/components/bubble/',
    root: '[data-slot="bubble-group"], [data-slot="bubble"]',
    parts: {
      root: ':scope',
      bubble: '[data-slot="bubble"]',
      content: '[data-slot="bubble-content"], [data-slot="bubble"] > :first-child',
      reactions: '[data-slot="bubble-reactions"]',
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('BubbleDemo') },
      {
        id: 'variants',
        title: 'Variants',
        shadcn: shadcnPreview('variants'),
        remixcn: remixcnPreview('BubbleVariants'),
      },
      {
        id: 'alignment',
        title: 'Alignment',
        shadcn: shadcnPreview('alignment'),
        remixcn: remixcnPreview('BubbleAlignment'),
      },
      {
        id: 'group',
        title: 'Bubble Group',
        shadcn: shadcnPreview('bubble-group'),
        remixcn: remixcnPreview('BubbleGrouped'),
      },
      {
        id: 'links-and-buttons',
        title: 'Links and Buttons',
        shadcn: shadcnPreview('links-and-buttons'),
        remixcn: remixcnPreview('BubbleLinksAndButtons'),
      },
      {
        id: 'reactions',
        title: 'Reactions',
        shadcn: shadcnPreview('reactions'),
        remixcn: remixcnPreview('BubbleWithReactions'),
      },
      {
        id: 'show-more',
        title: 'Show More / Collapsible',
        shadcn: shadcnPreview('show-more--collapsible'),
        remixcn: remixcnPreview('BubbleShowMore'),
      },
      { id: 'tooltip', title: 'Tooltip', shadcn: shadcnPreview('tooltip'), remixcn: remixcnPreview('BubbleTooltip') },
      { id: 'popover', title: 'Popover', shadcn: shadcnPreview('popover'), remixcn: remixcnPreview('BubblePopover') },
      { id: 'sizes', title: 'Sizes', remixcn: remixcnPreview('BubbleSizes') },
      { id: 'reaction-buttons', title: 'Reaction buttons', remixcn: remixcnPreview('BubbleReactionButtons') },
      { id: 'rtl', title: 'Right to left', remixcn: remixcnPreview('BubbleRtl') },
    ],
  },
  {
    name: 'marker',
    shadcnPath: '/docs/components/base/marker',
    remixcnPath: '/docs/components/marker/',
    root: '[data-slot="marker"], [data-slot="marker-content"]',
    parts: {
      root: ':scope',
      icon: '[data-slot="marker-icon"]',
      svg: '[data-slot="marker-icon"] svg',
      content: '[data-slot="marker-content"]',
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('MarkerDemo') },
      {
        id: 'variants',
        title: 'Variants',
        shadcn: shadcnPreview('variants'),
        remixcn: remixcnPreview('MarkerVariants'),
      },
      { id: 'status', title: 'Status', shadcn: shadcnPreview('status'), remixcn: remixcnPreview('MarkerStatus') },
      { id: 'shimmer', title: 'Shimmer', shadcn: shadcnPreview('shimmer'), remixcn: remixcnPreview('MarkerShimmer') },
      {
        id: 'separator',
        title: 'Separator',
        shadcn: shadcnPreview('separator'),
        remixcn: remixcnPreview('MarkerSeparator'),
      },
      { id: 'border', title: 'Border', shadcn: shadcnPreview('border'), remixcn: remixcnPreview('MarkerBorder') },
      {
        id: 'with-icon',
        title: 'With Icon',
        shadcn: shadcnPreview('with-icon'),
        remixcn: remixcnPreview('MarkerWithIcon'),
      },
      {
        id: 'links-and-buttons',
        title: 'Links and Buttons',
        shadcn: shadcnPreview('links-and-buttons'),
        remixcn: remixcnPreview('MarkerLinksAndButtons'),
      },
      { id: 'rtl', title: 'Right to left', remixcn: remixcnPreview('MarkerRtl') },
    ],
  },
  {
    name: 'message',
    shadcnPath: '/docs/components/base/message',
    remixcnPath: '/docs/components/message/',
    root: '[data-slot="message-group"], [data-slot="message"]',
    parts: {
      root: ':scope',
      message: '[data-slot="message"]',
      avatar: '[data-slot="message-avatar"]',
      content: '[data-slot="message-content"]',
      header: '[data-slot="message-header"]',
      footer: '[data-slot="message-footer"]',
      bubble: '[data-slot="bubble"]',
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('MessageDemo') },
      { id: 'avatar', title: 'Avatar', shadcn: shadcnPreview('avatar'), remixcn: remixcnPreview('MessageWithAvatar') },
      { id: 'group', title: 'Group', shadcn: shadcnPreview('group'), remixcn: remixcnPreview('MessageGroupExample') },
      {
        id: 'header-and-footer',
        title: 'Header and Footer',
        shadcn: shadcnPreview('header-and-footer'),
        remixcn: remixcnPreview('MessageHeaderFooter'),
      },
      { id: 'actions', title: 'Actions', shadcn: shadcnPreview('actions'), remixcn: remixcnPreview('MessageActions') },
      {
        id: 'attachment',
        title: 'Attachment',
        shadcn: shadcnPreview('attachment'),
        remixcn: remixcnPreview('MessageAttachment'),
      },
      { id: 'default', title: 'Default', remixcn: remixcnPreview('MessageDefault') },
      { id: 'group-chat', title: 'Group chat', remixcn: remixcnPreview('MessageGroupChat') },
      { id: 'status', title: 'Status', remixcn: remixcnPreview('MessageStatus') },
      { id: 'untrusted', title: 'Untrusted', remixcn: remixcnPreview('MessageUntrusted') },
      { id: 'rtl', title: 'Right to left', remixcn: remixcnPreview('MessageRtl') },
    ],
  },
  {
    name: 'message-scroller',
    shadcnPath: '/docs/components/base/message-scroller',
    remixcnPath: '/docs/components/message-scroller/',
    root: '[data-slot="message-scroller"], [data-slot="empty"]',
    parts: {
      root: ':scope',
      viewport: '[data-slot="message-scroller-viewport"]',
      content: '[data-slot="message-scroller-content"]',
      item: '[data-slot="message-scroller-item"]',
      button: '[data-slot="message-scroller-button"]',
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('MessageScrollerDemo') },
      {
        id: 'anchoring',
        title: 'Anchoring Turns',
        shadcn: shadcnPreview('anchoring-turns'),
        remixcn: remixcnPreview('MessageScrollerAnchoring'),
      },
      {
        id: 'group-chat',
        title: 'Group Chat',
        shadcn: shadcnPreview('group-chat'),
        remixcn: remixcnPreview('MessageScrollerGroupChat'),
      },
      {
        id: 'previous-context',
        title: 'Keeping Context Visible',
        shadcn: shadcnPreview('keeping-context-visible'),
        remixcn: remixcnPreview('MessageScrollerPreviousContext'),
      },
      {
        id: 'streaming',
        title: 'Following the Live Edge',
        shadcn: shadcnPreview('following-the-live-edge'),
        remixcn: remixcnPreview('MessageScrollerStreaming'),
      },
      {
        id: 'opening-position',
        title: 'Opening Saved Threads',
        shadcn: shadcnPreview('opening-saved-threads'),
        remixcn: remixcnPreview('MessageScrollerOpeningPosition'),
      },
      {
        id: 'load-history',
        title: 'Loading Earlier Messages',
        shadcn: shadcnPreview('loading-earlier-messages'),
        remixcn: remixcnPreview('MessageScrollerLoadHistory'),
      },
      {
        id: 'animation',
        title: 'Animating New Messages',
        shadcn: shadcnPreview('animating-new-messages'),
        remixcn: remixcnPreview('MessageScrollerAnimation'),
      },
      {
        id: 'commands',
        title: 'Jumping to Messages',
        shadcn: shadcnPreview('jumping-to-messages'),
        remixcn: remixcnPreview('MessageScrollerCommands'),
      },
      {
        id: 'visibility',
        title: "Tracking the Reader's Position",
        shadcn: shadcnPreview('tracking-the-readers-position'),
        remixcn: remixcnPreview('MessageScrollerVisibility'),
      },
      {
        id: 'scrollable',
        title: 'Reading Scroll State',
        shadcn: shadcnPreview('reading-scroll-state'),
        remixcn: remixcnPreview('MessageScrollerScrollable'),
      },
      { id: 'rtl', title: 'Right to left', remixcn: remixcnPreview('MessageScrollerRightToLeft') },
    ],
  },
]

// Batch #248: Collapsible, Tabs and Pagination. Tabs and Pagination open no
// panel, so the capture measures them at rest, and the batch's own script,
// batches/248/interactions.ts, drives their keys, pointer and links.
specs.push(
  {
    name: 'collapsible',
    shadcnPath: '/docs/components/base/collapsible',
    remixcnPath: '/docs/components/collapsible/',
    root: '[data-slot="collapsible"]',
    // shadcn renders its triggers as a Button, whose data-slot is button's, so they're found by aria-expanded.
    parts: {
      root: ':scope',
      trigger: 'button[aria-expanded]',
      icon: 'button[aria-expanded] svg',
      panel: '[data-slot="collapsible-content"]',
    },
    trigger: 'button[aria-expanded]',
    panel: '[data-slot="collapsible-content"]',
    wholeItem: true,
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnLead() },
      { id: 'basic', title: 'Basic', shadcn: shadcnPreview('basic'), remixcn: remixcnPreview('CollapsibleBasic') },
      {
        id: 'settings',
        title: 'Settings Panel',
        shadcn: shadcnPreview('settings-panel'),
        remixcn: remixcnPreview('CollapsibleSettings'),
      },
      {
        id: 'file-tree',
        title: 'File Tree',
        shadcn: shadcnPreview('file-tree'),
        remixcn: remixcnPreview('CollapsibleFileTree'),
      },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('CollapsibleRtl') },
      { id: 'recovery-keys', title: 'Recovery keys', remixcn: remixcnPreview('CollapsibleRecoveryKeys') },
    ],
  },
  {
    name: 'tabs',
    shadcnPath: '/docs/components/base/tabs',
    remixcnPath: '/docs/components/tabs/',
    root: '[data-slot="tabs"]',
    parts: {
      root: ':scope',
      list: '[data-slot="tabs-list"]',
      selected: '[data-slot="tabs-trigger"][aria-selected="true"]',
      tab: '[data-slot="tabs-trigger"][aria-selected="false"]',
      icon: '[data-slot="tabs-trigger"] svg',
      panel: '[data-slot="tabs-content"]',
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnLead() },
      { id: 'line', title: 'Line', shadcn: shadcnPreview('line'), remixcn: remixcnPreview('TabsLine') },
      { id: 'vertical', title: 'Vertical', shadcn: shadcnPreview('vertical'), remixcn: remixcnPreview('TabsVertical') },
      { id: 'disabled', title: 'Disabled', shadcn: shadcnPreview('disabled'), remixcn: remixcnPreview('TabsDisabled') },
      { id: 'icons', title: 'Icons', shadcn: shadcnPreview('icons'), remixcn: remixcnPreview('TabsWithIcons') },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('TabsRtl') },
      { id: 'basic', title: 'Basic', remixcn: remixcnPreview('TabsBasic') },
      { id: 'variants-alignment', title: 'Variants alignment', remixcn: remixcnPreview('TabsVariantsAlignment') },
      { id: 'icon-only', title: 'Icon only', remixcn: remixcnPreview('TabsIconOnly') },
      { id: 'multiple', title: 'Multiple', remixcn: remixcnPreview('TabsMultiple') },
      { id: 'with-content', title: 'With content', remixcn: remixcnPreview('TabsWithContent') },
      { id: 'line-with-content', title: 'Line with content', remixcn: remixcnPreview('TabsLineWithContent') },
      { id: 'automatic', title: 'Automatic', remixcn: remixcnPreview('TabsAutomatic') },
      {
        id: 'with-input-and-button',
        title: 'With input and button',
        remixcn: remixcnPreview('TabsWithInputAndButton'),
      },
    ],
  },
  {
    name: 'pagination',
    shadcnPath: '/docs/components/base/pagination',
    remixcnPath: '/docs/components/pagination/',
    root: '[data-slot="pagination"]',
    parts: {
      root: ':scope',
      content: '[data-slot="pagination-content"]',
      previous: '[data-slot="pagination-link"]:has([data-icon="inline-start"])',
      link: '[data-slot="pagination-link"]:not([aria-current]):not(:has(svg))',
      current: '[data-slot="pagination-link"][aria-current="page"]',
      ellipsis: '[data-slot="pagination-ellipsis"]',
      next: '[data-slot="pagination-link"]:has([data-icon="inline-end"])',
      icon: '[data-slot="pagination-link"] svg',
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnLead() },
      { id: 'simple', title: 'Simple', shadcn: shadcnPreview('simple'), remixcn: remixcnPreview('PaginationSimple') },
      {
        id: 'icons-only',
        title: 'Icons Only',
        shadcn: shadcnPreview('icons-only'),
        remixcn: remixcnPreview('PaginationWithRows'),
      },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('PaginationRtl') },
    ],
  },
)
