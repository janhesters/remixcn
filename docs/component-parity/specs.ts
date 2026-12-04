// What the capture compares for each component: its two pages, its example
// inventory in the reference's order, and the parts it measures. A batch adds
// its components here.
import { batch253 } from './batches/253/specs.ts'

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
/**
 * The examples' own root: the element that holds two or more of the given
 * parts side by side, such as a row of badges, or else the outermost part,
 * such as a lone avatar or a group.
 */
const holding = (...slots: string[]) => {
  let part = `:is(${slots.map((slot) => `[data-slot="${slot}"]`).join(', ')})`
  return `:has(> ${part} ~ ${part}), ${part}:not(${part} *)`
}

// Hover Card, Popover, Tooltip and Toast (#252) show their popups and toasts
// outside the trigger, so the capture measures each example's triggers at rest
// and batches/252/interactions.ts opens and closes them.
const overlayParts = {
  root: ':scope',
  icon: 'svg',
}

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
  {
    name: 'avatar',
    shadcnPath: '/docs/components/base/avatar',
    remixcnPath: '/docs/components/avatar/',
    root: holding('avatar', 'avatar-group', 'dropdown-menu-trigger'),
    parts: {
      row: ':scope',
      avatar: '[data-slot="avatar"]',
      image: '[data-slot="avatar-image"]',
      fallback: '[data-slot="avatar-fallback"]',
      badge: '[data-slot="avatar-badge"]',
      count: '[data-slot="avatar-group-count"]',
      icon: 'svg',
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('AvatarDemo') },
      { id: 'basic', title: 'Basic', shadcn: shadcnPreview('basic'), remixcn: remixcnPreview('AvatarBasic') },
      { id: 'badge', title: 'Badge', shadcn: shadcnPreview('badge'), remixcn: remixcnPreview('AvatarWithBadge') },
      {
        id: 'badge-with-icon',
        title: 'Badge with Icon',
        shadcn: shadcnPreview('badge-with-icon'),
        remixcn: remixcnPreview('AvatarBadgeWithIcon'),
      },
      {
        id: 'avatar-group',
        title: 'Avatar Group',
        shadcn: shadcnPreview('avatar-group'),
        remixcn: remixcnPreview('AvatarGroupExample'),
      },
      {
        id: 'avatar-group-count',
        title: 'Avatar Group Count',
        shadcn: shadcnPreview('avatar-group-count'),
        remixcn: remixcnPreview('AvatarGroupCountExample'),
      },
      {
        id: 'avatar-group-with-icon',
        title: 'Avatar Group with Icon',
        shadcn: shadcnPreview('avatar-group-with-icon'),
        remixcn: remixcnPreview('AvatarGroupWithIcon'),
      },
      { id: 'sizes', title: 'Sizes', shadcn: shadcnPreview('sizes'), remixcn: remixcnPreview('AvatarSizes') },
      {
        id: 'dropdown',
        title: 'Dropdown',
        shadcn: shadcnPreview('dropdown'),
        remixcn: remixcnPreview('AvatarDropdown'),
      },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('AvatarRtl') },
      { id: 'fallbacks', title: 'Fallbacks', remixcn: remixcnPreview('AvatarFallbacks') },
      { id: 'picker', title: 'Picker', remixcn: remixcnPreview('AvatarPicker') },
    ],
  },
  {
    name: 'badge',
    shadcnPath: '/docs/components/base/badge',
    remixcnPath: '/docs/components/badge/',
    root: holding('badge'),
    parts: { row: ':scope', badge: '[data-slot="badge"]', icon: '[data-slot="badge"] svg' },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('BadgeDemo') },
      {
        id: 'variants',
        title: 'Variants',
        shadcn: shadcnPreview('variants'),
        remixcn: remixcnPreview('BadgeVariants'),
      },
      {
        id: 'with-icon',
        title: 'With Icon',
        shadcn: shadcnPreview('with-icon'),
        remixcn: remixcnPreview('BadgeWithIcons'),
      },
      {
        id: 'with-spinner',
        title: 'With Spinner',
        shadcn: shadcnPreview('with-spinner'),
        remixcn: remixcnPreview('BadgeWithSpinner'),
      },
      { id: 'link', title: 'Link', shadcn: shadcnPreview('link'), remixcn: remixcnPreview('BadgeAsLink') },
      {
        id: 'custom-colors',
        title: 'Custom Colors',
        shadcn: shadcnPreview('custom-colors'),
        remixcn: remixcnPreview('BadgeCustomColors'),
      },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('BadgeRtl') },
      { id: 'long-text', title: 'Long text', remixcn: remixcnPreview('BadgeLongText') },
      { id: 'invalid', title: 'Invalid', remixcn: remixcnPreview('BadgeInvalid') },
    ],
  },
  {
    name: 'breadcrumb',
    shadcnPath: '/docs/components/base/breadcrumb',
    remixcnPath: '/docs/components/breadcrumb/',
    root: '[data-slot="breadcrumb"]',
    parts: {
      list: '[data-slot="breadcrumb-list"]',
      item: '[data-slot="breadcrumb-item"]',
      link: '[data-slot="breadcrumb-link"]',
      separator: '[data-slot="breadcrumb-separator"]',
      separatorIcon: '[data-slot="breadcrumb-separator"] svg',
      ellipsis: '[data-slot="breadcrumb-ellipsis"]',
      page: '[data-slot="breadcrumb-page"]',
      button: 'button',
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('BreadcrumbDemo') },
      { id: 'basic', title: 'Basic', shadcn: shadcnPreview('basic'), remixcn: remixcnPreview('BreadcrumbBasic') },
      {
        id: 'custom-separator',
        title: 'Custom separator',
        shadcn: shadcnPreview('custom-separator'),
        remixcn: remixcnPreview('BreadcrumbCustomSeparator'),
      },
      {
        id: 'dropdown',
        title: 'Dropdown',
        shadcn: shadcnPreview('dropdown'),
        remixcn: remixcnPreview('BreadcrumbDropdown'),
      },
      {
        id: 'collapsed',
        title: 'Collapsed',
        shadcn: shadcnPreview('collapsed'),
        remixcn: remixcnPreview('BreadcrumbCollapsed'),
      },
      {
        id: 'link-component',
        title: 'Link component',
        shadcn: shadcnPreview('link-component'),
        remixcn: remixcnPreview('BreadcrumbWithLinkVariants'),
      },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('BreadcrumbRtl') },
    ],
  },
  {
    name: 'kbd',
    shadcnPath: '/docs/components/base/kbd',
    remixcnPath: '/docs/components/kbd/',
    root: holding('kbd', 'kbd-group', 'button-group', 'button', 'input-group'),
    parts: {
      holder: ':scope',
      group: '[data-slot="kbd-group"]',
      kbd: '[data-slot="kbd"]',
      icon: '[data-slot="kbd"] svg',
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('KbdDemo') },
      { id: 'group', title: 'Group', shadcn: shadcnPreview('group'), remixcn: remixcnPreview('KbdCombinations') },
      { id: 'button', title: 'Button', shadcn: shadcnPreview('button'), remixcn: remixcnPreview('KbdButton') },
      { id: 'tooltip', title: 'Tooltip', shadcn: shadcnPreview('tooltip'), remixcn: remixcnPreview('KbdTooltip') },
      {
        id: 'input-group',
        title: 'Input Group',
        shadcn: shadcnPreview('input-group'),
        remixcn: remixcnPreview('KbdInputGroup'),
      },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('KbdRtl') },
      { id: 'basic', title: 'Basic', remixcn: remixcnPreview('KbdBasic') },
      { id: 'with-icons', title: 'With icons', remixcn: remixcnPreview('KbdWithIcons') },
      { id: 'in-controls', title: 'In controls', remixcn: remixcnPreview('KbdInControls') },
      { id: 'with-samp', title: 'With samp', remixcn: remixcnPreview('KbdWithSamp') },
    ],
  },
  {
    name: 'item',
    shadcnPath: '/docs/components/base/item',
    remixcnPath: '/docs/components/item/',
    root: holding('item', 'item-group', 'dropdown-menu-trigger'),
    parts: {
      holder: ':scope',
      item: '[data-slot="item"]',
      media: '[data-slot="item-media"]',
      mediaIcon: '[data-slot="item-media"] svg',
      content: '[data-slot="item-content"]',
      title: '[data-slot="item-title"]',
      description: '[data-slot="item-description"]',
      actions: '[data-slot="item-actions"]',
      button: '[data-slot="item-actions"] [data-slot="button"]',
      header: '[data-slot="item-header"]',
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('ItemDemo') },
      {
        id: 'variant',
        title: 'Variant',
        shadcn: shadcnPreview('variant'),
        remixcn: remixcnPreview('ItemVariantExample'),
      },
      { id: 'size', title: 'Size', shadcn: shadcnPreview('size'), remixcn: remixcnPreview('ItemSizeExample') },
      { id: 'icon', title: 'Icon', shadcn: shadcnPreview('icon'), remixcn: remixcnPreview('ItemIcon') },
      { id: 'avatar', title: 'Avatar', shadcn: shadcnPreview('avatar'), remixcn: remixcnPreview('ItemAvatar') },
      { id: 'image', title: 'Image', shadcn: shadcnPreview('image'), remixcn: remixcnPreview('ItemImage') },
      { id: 'group', title: 'Group', shadcn: shadcnPreview('group'), remixcn: remixcnPreview('ItemGroupWithActions') },
      {
        id: 'header',
        title: 'Header',
        shadcn: shadcnPreview('header'),
        remixcn: remixcnPreview('ItemHeaderExample'),
      },
      { id: 'link', title: 'Link', shadcn: shadcnPreview('link'), remixcn: remixcnPreview('ItemLink') },
      { id: 'dropdown', title: 'Dropdown', shadcn: shadcnPreview('dropdown'), remixcn: remixcnPreview('ItemDropdown') },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('ItemRtl') },
      { id: 'variants-and-sizes', title: 'Variants and sizes', remixcn: remixcnPreview('ItemVariantsAndSizes') },
      { id: 'with-media', title: 'With media', remixcn: remixcnPreview('ItemWithMedia') },
      { id: 'group-of-links', title: 'Group of links', remixcn: remixcnPreview('ItemGroupOfLinks') },
      {
        id: 'with-header-and-footer',
        title: 'With header and footer',
        remixcn: remixcnPreview('ItemWithHeaderAndFooter'),
      },
    ],
  },
  {
    name: 'card',
    shadcnPath: '/docs/components/base/card',
    remixcnPath: '/docs/components/card/',
    root: '[data-slot="card"]',
    parts: {
      root: ':scope',
      header: '[data-slot="card-header"]',
      title: '[data-slot="card-title"]',
      description: '[data-slot="card-description"]',
      action: '[data-slot="card-action"]',
      content: '[data-slot="card-content"]',
      footer: '[data-slot="card-footer"]',
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('CardDemo') },
      { id: 'size', title: 'Size', shadcn: shadcnPreview('size'), remixcn: remixcnPreview('CardSmall') },
      {
        id: 'spacing',
        title: 'Spacing',
        shadcn: shadcnPreview('spacing'),
        remixcn: remixcnPreview('CardSpacing'),
      },
      {
        id: 'edge-to-edge',
        title: 'Edge to edge',
        shadcn: { selector: '.preview:has(.overflow-y-scroll)', heading: 'spacing' },
        remixcn: remixcnPreview('CardEdgeToEdge'),
      },
      { id: 'image', title: 'Image', shadcn: shadcnPreview('image'), remixcn: remixcnPreview('CardImage') },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('CardRtl') },
      { id: 'with-form', title: 'With form', remixcn: remixcnPreview('CardWithForm') },
      { id: 'sizes', title: 'Sizes', remixcn: remixcnPreview('CardSizes') },
      { id: 'with-image', title: 'With image', remixcn: remixcnPreview('CardWithImage') },
      { id: 'custom-spacing', title: 'Custom spacing', remixcn: remixcnPreview('CardCustomSpacing') },
    ],
  },
  {
    name: 'empty',
    shadcnPath: '/docs/components/base/empty',
    remixcnPath: '/docs/components/empty/',
    root: '[data-slot="empty"]',
    parts: {
      root: ':scope',
      header: '[data-slot="empty-header"]',
      media: '[data-slot="empty-icon"]',
      icon: '[data-slot="empty-icon"] svg',
      title: '[data-slot="empty-title"]',
      description: '[data-slot="empty-description"]',
      content: '[data-slot="empty-content"]',
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('EmptyDemo') },
      {
        id: 'outline',
        title: 'Outline',
        shadcn: shadcnPreview('outline'),
        remixcn: remixcnPreview('EmptyOutline'),
      },
      {
        id: 'background',
        title: 'Background',
        shadcn: shadcnPreview('background'),
        remixcn: remixcnPreview('EmptyBackground'),
      },
      { id: 'avatar', title: 'Avatar', shadcn: shadcnPreview('avatar'), remixcn: remixcnPreview('EmptyAvatar') },
      {
        id: 'avatar-group',
        title: 'Avatar Group',
        shadcn: shadcnPreview('avatar-group'),
        remixcn: remixcnPreview('EmptyAvatarGroup'),
      },
      {
        id: 'input-group',
        title: 'InputGroup',
        shadcn: shadcnPreview('inputgroup'),
        remixcn: remixcnPreview('EmptyInputGroup'),
      },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('EmptyRtl') },
      { id: 'basic', title: 'Basic', remixcn: remixcnPreview('EmptyBasic') },
      {
        id: 'outline-and-background',
        title: 'Outline and background',
        remixcn: remixcnPreview('EmptyOutlineAndBackground'),
      },
      { id: 'with-avatars', title: 'With avatars', remixcn: remixcnPreview('EmptyWithAvatars') },
      { id: 'with-search', title: 'With search', remixcn: remixcnPreview('EmptyWithSearch') },
      { id: 'loading', title: 'Loading', remixcn: remixcnPreview('EmptyLoading') },
    ],
  },
  {
    name: 'separator',
    shadcnPath: '/docs/components/base/separator',
    remixcnPath: '/docs/components/separator/',
    root: '[data-slot="separator"]',
    parts: { root: ':scope' },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('SeparatorDemo') },
      {
        id: 'vertical',
        title: 'Vertical',
        shadcn: shadcnPreview('vertical'),
        remixcn: remixcnPreview('SeparatorVertical'),
      },
      { id: 'menu', title: 'Menu', shadcn: shadcnPreview('menu'), remixcn: remixcnPreview('SeparatorMenu') },
      { id: 'list', title: 'List', shadcn: shadcnPreview('list'), remixcn: remixcnPreview('SeparatorList') },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('SeparatorRtl') },
      { id: 'horizontal', title: 'Horizontal', remixcn: remixcnPreview('SeparatorHorizontal') },
      { id: 'vertical-menu', title: 'Vertical menu', remixcn: remixcnPreview('SeparatorVerticalMenu') },
      { id: 'in-list', title: 'In list', remixcn: remixcnPreview('SeparatorInList') },
    ],
  },
  {
    name: 'skeleton',
    shadcnPath: '/docs/components/base/skeleton',
    remixcnPath: '/docs/components/skeleton/',
    root: '[data-slot="skeleton"]',
    parts: { root: ':scope' },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('SkeletonDemo') },
      { id: 'avatar', title: 'Avatar', shadcn: shadcnPreview('avatar'), remixcn: remixcnPreview('SkeletonAvatar') },
      { id: 'card', title: 'Card', shadcn: shadcnPreview('card'), remixcn: remixcnPreview('SkeletonCard') },
      { id: 'text', title: 'Text', shadcn: shadcnPreview('text'), remixcn: remixcnPreview('SkeletonText') },
      { id: 'form', title: 'Form', shadcn: shadcnPreview('form'), remixcn: remixcnPreview('SkeletonForm') },
      { id: 'table', title: 'Table', shadcn: shadcnPreview('table'), remixcn: remixcnPreview('SkeletonTable') },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('SkeletonRtl') },
      { id: 'reload', title: 'Reload', remixcn: remixcnPreview('SkeletonReload') },
    ],
  },
  {
    name: 'spinner',
    shadcnPath: '/docs/components/base/spinner',
    remixcnPath: '/docs/components/spinner/',
    root: '[data-slot="spinner"], [role="status"][aria-label]',
    parts: { root: ':scope' },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('SpinnerDemo') },
      {
        id: 'customization',
        title: 'Customization',
        shadcn: shadcnPreview('customization'),
        remixcn: remixcnPreview('SpinnerCustom'),
      },
      { id: 'size', title: 'Size', shadcn: shadcnPreview('size'), remixcn: remixcnPreview('SpinnerSizes') },
      { id: 'button', title: 'Button', shadcn: shadcnPreview('button'), remixcn: remixcnPreview('SpinnerInButtons') },
      { id: 'badge', title: 'Badge', shadcn: shadcnPreview('badge'), remixcn: remixcnPreview('SpinnerInBadges') },
      {
        id: 'input-group',
        title: 'Input Group',
        shadcn: shadcnPreview('input-group'),
        remixcn: remixcnPreview('SpinnerInputGroup'),
      },
      { id: 'empty', title: 'Empty', shadcn: shadcnPreview('empty'), remixcn: remixcnPreview('SpinnerEmpty') },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('SpinnerRtl') },
      { id: 'in-field', title: 'In field', remixcn: remixcnPreview('SpinnerInField') },
    ],
  },
  ...batch253,
  {
    name: 'hover-card',
    shadcnPath: '/docs/components/base/hover-card',
    remixcnPath: '/docs/components/hover-card/',
    root: '[data-slot="hover-card-trigger"], [data-slot="button"]',
    parts: overlayParts,
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('HoverCardBasic') },
      {
        id: 'basic',
        title: 'Basic',
        shadcn: shadcnPreview('basic'),
        remixcn: remixcnPreview('HoverCardBasic'),
        note: "The reference's Basic is its lead preview's demo, and RemixCN's Basic is its lead.",
      },
      { id: 'sides', title: 'Sides', shadcn: shadcnPreview('sides'), remixcn: remixcnPreview('HoverCardSides') },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('HoverCardRtl') },
      { id: 'delays', title: 'Delays', remixcn: remixcnPreview('HoverCardDelays') },
    ],
  },
  {
    name: 'popover',
    shadcnPath: '/docs/components/base/popover',
    remixcnPath: '/docs/components/popover/',
    root: '[data-slot="popover-trigger"], [data-slot="button"]',
    parts: overlayParts,
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('PopoverDemo') },
      { id: 'basic', title: 'Basic', shadcn: shadcnPreview('basic'), remixcn: remixcnPreview('PopoverBasic') },
      { id: 'align', title: 'Align', shadcn: shadcnPreview('align'), remixcn: remixcnPreview('PopoverAlignments') },
      {
        id: 'with-form',
        title: 'With Form',
        shadcn: shadcnPreview('with-form'),
        remixcn: remixcnPreview('PopoverWithForm'),
      },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('PopoverRtl') },
      { id: 'sides', title: 'Sides', remixcn: remixcnPreview('PopoverSides') },
      { id: 'open-on-hover', title: 'Open on hover', remixcn: remixcnPreview('PopoverOpenOnHover') },
      { id: 'controlled', title: 'Controlled', remixcn: remixcnPreview('PopoverControlled') },
      { id: 'nested', title: 'Nested', remixcn: remixcnPreview('PopoverNested') },
      { id: 'modal', title: 'Modal', remixcn: remixcnPreview('PopoverModal') },
    ],
  },
  {
    name: 'tooltip',
    shadcnPath: '/docs/components/base/tooltip',
    remixcnPath: '/docs/components/tooltip/',
    root: '[data-slot="tooltip-trigger"], [data-slot="button"]',
    parts: overlayParts,
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('TooltipBasic') },
      { id: 'side', title: 'Side', shadcn: shadcnPreview('side'), remixcn: remixcnPreview('TooltipSides') },
      {
        id: 'keyboard',
        title: 'With Keyboard Shortcut',
        shadcn: shadcnPreview('with-keyboard-shortcut'),
        remixcn: remixcnPreview('TooltipWithKeyboard'),
      },
      {
        id: 'disabled',
        title: 'Disabled Button',
        shadcn: shadcnPreview('disabled-button'),
        remixcn: remixcnPreview('TooltipDisabled'),
      },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('TooltipRtl') },
      ...[
        ['with-icon', 'With icon', 'TooltipWithIcon'],
        ['long-content', 'Long content', 'TooltipLongContent'],
        ['on-link', 'On a link', 'TooltipOnLink'],
        ['formatted', 'Formatted', 'TooltipFormatted'],
        ['toolbar', 'Toolbar', 'TooltipToolbar'],
      ].map(([id, title, name]) => ({ id: id!, title: title!, remixcn: remixcnPreview(name!) })),
    ],
  },
  {
    name: 'toast',
    shadcnPath: '/docs/components/base/toast',
    remixcnPath: '/docs/components/toast/',
    root: '[data-slot="button"]',
    parts: { root: ':scope' },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('ToastBasic') },
      { id: 'types', title: 'Types', shadcn: shadcnPreview('types'), remixcn: remixcnPreview('ToastTypes') },
      { id: 'promise', title: 'Promise', shadcn: shadcnPreview('promise'), remixcn: remixcnPreview('ToastPromise') },
      ...[
        ['with-action', 'With action', 'ToastWithAction'],
        ['persistent', 'Persistent', 'ToastPersistent'],
        ['deduplicated', 'Deduplicated', 'ToastDeduplicated'],
        ['close-all', 'Close all', 'ToastCloseAll'],
        ['own-provider', 'Own provider', 'ToastOwnProvider'],
        ['right-to-left', 'Right to left', 'ToastRightToLeft'],
      ].map(([id, title, name]) => ({ id: id!, title: title!, remixcn: remixcnPreview(name!) })),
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

// Batch #247: Checkbox, Radio Group, Switch, Label and Field. Their examples
// are forms rather than one component, so the root is the example's own
// element in either preview.
const exampleRoot = ':scope[data-align] > *, :scope > [data-docs-canvas] > *'
const fieldParts = {
  field: '[data-slot="field"]',
  label: 'label',
  description: '[data-slot="field-description"], p',
}

specs.push(
  {
    name: 'checkbox',
    shadcnPath: '/docs/components/base/checkbox',
    remixcnPath: '/docs/components/checkbox/',
    root: exampleRoot,
    parts: {
      root: ':scope',
      control: '[data-slot="checkbox"]',
      indicator: '[data-slot="checkbox-indicator"]',
      icon: '[data-slot="checkbox-indicator"] svg',
      ...fieldParts,
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnLead() },
      {
        id: 'invalid',
        title: 'Invalid State',
        shadcn: shadcnPreview('invalid-state'),
        remixcn: remixcnPreview('CheckboxInvalid'),
      },
      { id: 'basic', title: 'Basic', shadcn: shadcnPreview('basic'), remixcn: remixcnPreview('CheckboxBasic') },
      {
        id: 'description',
        title: 'Description',
        shadcn: shadcnPreview('description'),
        remixcn: remixcnPreview('CheckboxWithDescription'),
      },
      {
        id: 'disabled',
        title: 'Disabled',
        shadcn: shadcnPreview('disabled'),
        remixcn: remixcnPreview('CheckboxDisabled'),
      },
      { id: 'group', title: 'Group', shadcn: shadcnPreview('group'), remixcn: remixcnPreview('CheckboxGroup') },
      { id: 'table', title: 'Table', shadcn: shadcnPreview('table'), remixcn: remixcnPreview('CheckboxSelectAll') },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('CheckboxRtl') },
      { id: 'with-title', title: 'With title', remixcn: remixcnPreview('CheckboxWithTitle') },
    ],
  },
  {
    name: 'radio-group',
    shadcnPath: '/docs/components/base/radio-group',
    remixcnPath: '/docs/components/radio-group/',
    root: exampleRoot,
    parts: {
      root: ':scope',
      group: '[data-slot="radio-group"]',
      control: '[data-slot="radio-group-item"]',
      indicator: '[data-slot="radio-group-indicator"]',
      ...fieldParts,
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnLead() },
      {
        id: 'description',
        title: 'Description',
        shadcn: shadcnPreview('description'),
        remixcn: remixcnPreview('RadioGroupWithDescriptions'),
      },
      {
        id: 'choice-card',
        title: 'Choice Card',
        shadcn: shadcnPreview('choice-card'),
        remixcn: remixcnPreview('RadioGroupChoiceCard'),
      },
      {
        id: 'fieldset',
        title: 'Fieldset',
        shadcn: shadcnPreview('fieldset'),
        remixcn: remixcnPreview('RadioGroupWithFieldset'),
      },
      {
        id: 'disabled',
        title: 'Disabled',
        shadcn: shadcnPreview('disabled'),
        remixcn: remixcnPreview('RadioGroupDisabled'),
      },
      {
        id: 'invalid',
        title: 'Invalid',
        shadcn: shadcnPreview('invalid'),
        remixcn: remixcnPreview('RadioGroupInvalid'),
      },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('RadioGroupRtl') },
      { id: 'grid', title: 'Grid', remixcn: remixcnPreview('RadioGroupGrid') },
      { id: 'controlled', title: 'Controlled', remixcn: remixcnPreview('RadioGroupControlled') },
    ],
  },
  {
    name: 'switch',
    shadcnPath: '/docs/components/base/switch',
    remixcnPath: '/docs/components/switch/',
    root: exampleRoot,
    parts: {
      root: ':scope',
      control: '[data-slot="switch"]',
      thumb: '[data-slot="switch-thumb"]',
      ...fieldParts,
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnLead() },
      {
        id: 'description',
        title: 'Description',
        shadcn: shadcnPreview('description'),
        remixcn: remixcnPreview('SwitchWithDescription'),
      },
      {
        id: 'choice-card',
        title: 'Choice Card',
        shadcn: shadcnPreview('choice-card'),
        remixcn: remixcnPreview('SwitchChoiceCard'),
      },
      {
        id: 'disabled',
        title: 'Disabled',
        shadcn: shadcnPreview('disabled'),
        remixcn: remixcnPreview('SwitchDisabled'),
      },
      { id: 'invalid', title: 'Invalid', shadcn: shadcnPreview('invalid'), remixcn: remixcnPreview('SwitchInvalid') },
      { id: 'size', title: 'Size', shadcn: shadcnPreview('size'), remixcn: remixcnPreview('SwitchSizes') },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('SwitchRtl') },
      { id: 'with-label', title: 'With label', remixcn: remixcnPreview('SwitchWithLabel') },
      { id: 'controlled', title: 'Controlled', remixcn: remixcnPreview('SwitchControlled') },
    ],
  },
  {
    name: 'label',
    shadcnPath: '/docs/components/base/label',
    remixcnPath: '/docs/components/label/',
    root: exampleRoot,
    parts: {
      root: ':scope',
      label: '[data-slot="label"], [data-slot="field-label"], label',
      control: 'input, textarea, button, [role="checkbox"], [role="combobox"]',
      field: '[data-slot="field"]',
      description: '[data-slot="field-description"]',
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnLead() },
      {
        id: 'label-in-field',
        title: 'Label in Field',
        shadcn: shadcnPreview('label-in-field'),
        remixcn: remixcnPreview('LabelInField'),
      },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('LabelRtl') },
      { id: 'with-input', title: 'With input', remixcn: remixcnPreview('LabelWithInput') },
      { id: 'disabled', title: 'Disabled', remixcn: remixcnPreview('LabelDisabled') },
      { id: 'with-textarea', title: 'With textarea', remixcn: remixcnPreview('LabelWithTextarea') },
    ],
  },
  {
    name: 'field',
    shadcnPath: '/docs/components/base/field',
    remixcnPath: '/docs/components/field/',
    root: exampleRoot,
    parts: {
      root: ':scope',
      fieldSet: '[data-slot="field-set"]',
      legend: '[data-slot="field-legend"]',
      group: '[data-slot="field-group"]',
      field: '[data-slot="field"]',
      label: '[data-slot="field-label"]',
      description: '[data-slot="field-description"]',
      separator: '[data-slot="field-separator"]',
      control:
        'input:not([type="hidden"]):not([aria-hidden="true"]), textarea, [role="combobox"], select, [role="checkbox"], [role="radio"], [role="switch"]',
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnLead() },
      { id: 'input', title: 'Input', shadcn: shadcnPreview('input'), remixcn: remixcnPreview('FieldInputs') },
      {
        id: 'textarea',
        title: 'Textarea',
        shadcn: shadcnPreview('textarea'),
        remixcn: remixcnPreview('FieldTextareas'),
      },
      { id: 'select', title: 'Select', shadcn: shadcnPreview('select'), remixcn: remixcnPreview('FieldNativeSelects') },
      { id: 'slider', title: 'Slider', shadcn: shadcnPreview('slider'), remixcn: remixcnPreview('FieldSliders') },
      {
        id: 'fieldset',
        title: 'Fieldset',
        shadcn: shadcnPreview('fieldset-1'),
        remixcn: remixcnPreview('FieldFieldset'),
      },
      {
        id: 'checkbox',
        title: 'Checkbox',
        shadcn: shadcnPreview('checkbox'),
        remixcn: remixcnPreview('FieldCheckboxes'),
      },
      { id: 'radio', title: 'Radio', shadcn: shadcnPreview('radio'), remixcn: remixcnPreview('FieldRadios') },
      { id: 'switch', title: 'Switch', shadcn: shadcnPreview('switch'), remixcn: remixcnPreview('FieldSwitches') },
      {
        id: 'choice-card',
        title: 'Choice Card',
        shadcn: shadcnPreview('choice-card'),
        remixcn: remixcnPreview('FieldChoiceCard'),
      },
      {
        id: 'field-group',
        title: 'Field Group',
        shadcn: shadcnPreview('field-group'),
        remixcn: remixcnPreview('FieldGroupExample'),
      },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl'), remixcn: remixcnPreview('FieldRtl') },
      {
        id: 'responsive',
        title: 'Responsive Layout',
        shadcn: shadcnPreview('responsive-layout'),
        remixcn: remixcnPreview('FieldResponsive'),
      },
      { id: 'horizontal', title: 'Horizontal', remixcn: remixcnPreview('FieldHorizontal') },
      { id: 'sign-in', title: 'Sign in', remixcn: remixcnPreview('FieldSignIn') },
      { id: 'invoice-form', title: 'Invoice form', remixcn: remixcnPreview('FieldInvoiceForm') },
      { id: 'recipients', title: 'Recipients', remixcn: remixcnPreview('FieldRecipients') },
    ],
  },
)

// Batch #242: Button, Button Group, Toggle and Toggle Group. Their examples
// hold several of the component side by side, so the root is the example's
// own element in either preview, and the lead is each page's first preview.
const batch242Root = ':scope[data-align] > *, :scope > [data-docs-canvas] > *'
const batch242Lead: Locate = { selector: '[data-docs-preview]' }
const batch242Example = (id: string, title: string, heading: string, name: string, note?: string): ExampleSpec => ({
  id,
  title,
  shadcn: shadcnPreview(heading),
  remixcn: remixcnPreview(name),
  ...(note ? { note } : {}),
})
const batch242Own = (id: string, title: string, name: string): ExampleSpec => ({
  id,
  title,
  remixcn: remixcnPreview(name),
  note: 'RemixCN only.',
})

specs.push(
  {
    name: 'button',
    shadcnPath: '/docs/components/base/button',
    remixcnPath: '/docs/components/button/',
    root: batch242Root,
    parts: {
      root: ':scope',
      button: '[data-slot="button"]',
      icon: '[data-slot="button"] svg',
      link: 'a[data-slot="button"], a',
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: batch242Lead },
      batch242Example('size', 'Size', 'size', 'ButtonSize'),
      batch242Example('default', 'Default', 'default', 'ButtonDefault'),
      batch242Example('outline', 'Outline', 'outline', 'ButtonOutline'),
      batch242Example('secondary', 'Secondary', 'secondary', 'ButtonSecondary'),
      batch242Example('ghost', 'Ghost', 'ghost', 'ButtonGhost'),
      batch242Example('destructive', 'Destructive', 'destructive', 'ButtonDestructive'),
      batch242Example('link', 'Link', 'link', 'ButtonLink'),
      batch242Example('icon', 'Icon', 'icon', 'ButtonIcon'),
      batch242Example('with-icon', 'With Icon', 'with-icon', 'ButtonWithIcon'),
      batch242Example('rounded', 'Rounded', 'rounded', 'ButtonRounded'),
      batch242Example('spinner', 'Spinner', 'spinner', 'ButtonSpinner'),
      batch242Example('button-group', 'Button Group', 'button-group', 'ButtonInGroup'),
      batch242Example('as-link', 'As Link', 'as-link', 'ButtonLogin'),
      batch242Example('rtl', 'RTL', 'rtl', 'ButtonRtl'),
      batch242Own('variants-and-sizes', 'Variants and sizes', 'ButtonVariantsAndSizes'),
      batch242Own('icon-only', 'Icon only', 'ButtonIconOnly'),
      batch242Own('links', 'As link', 'ButtonAsLink'),
      batch242Own('with-icons', 'With icons', 'ButtonWithIcons'),
      batch242Own('loading', 'Loading', 'ButtonLoading'),
      batch242Own('invalid', 'Invalid', 'ButtonInvalid'),
      batch242Own('disabled', 'Disabled', 'ButtonDisabled'),
      batch242Own('form', 'Form', 'ButtonForm'),
      batch242Own('overrides', 'Overrides', 'ButtonOverrides'),
    ],
  },
  {
    name: 'button-group',
    shadcnPath: '/docs/components/base/button-group',
    remixcnPath: '/docs/components/button-group/',
    root: batch242Root,
    parts: {
      root: ':scope',
      group: '[data-slot="button-group"]',
      button: '[data-slot="button"]',
      icon: '[data-slot="button"] svg',
      separator: '[data-slot="button-group-separator"]',
      text: '[data-slot="button-group-text"]',
      input: 'input:not([type="hidden"]), [data-slot="input-group"]',
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: batch242Lead },
      batch242Example('orientation', 'Orientation', 'orientation', 'ButtonGroupOrientation'),
      batch242Example('size', 'Size', 'size', 'ButtonGroupSize'),
      batch242Example('nested', 'Nested', 'nested', 'ButtonGroupNested'),
      batch242Example('separator', 'Separator', 'separator', 'ButtonGroupSeparated'),
      batch242Example('split', 'Split', 'split', 'ButtonGroupSplit'),
      batch242Example('input', 'Input', 'input', 'ButtonGroupWithInput'),
      batch242Example('input-group', 'Input Group', 'input-group', 'ButtonGroupInputGroup'),
      batch242Example('dropdown-menu', 'Dropdown Menu', 'dropdown-menu', 'ButtonGroupDropdown'),
      batch242Example('select', 'Select', 'select', 'ButtonGroupSelect'),
      batch242Example('popover', 'Popover', 'popover', 'ButtonGroupPopover'),
      batch242Example('rtl', 'RTL', 'rtl', 'ButtonGroupRtl'),
      batch242Own('basic', 'Basic', 'ButtonGroupBasic'),
      batch242Own('vertical', 'Vertical', 'ButtonGroupVertical'),
      batch242Own('with-text', 'With text', 'ButtonGroupWithText'),
      batch242Own('with-icons', 'With icons', 'ButtonGroupWithIcons'),
      batch242Own('sizes', 'Sizes', 'ButtonGroupSizes'),
      batch242Own('with-count', 'With count', 'ButtonGroupWithCount'),
      batch242Own('pagination', 'Pagination', 'ButtonGroupPagination'),
      batch242Own('labelled', 'Labelled', 'ButtonGroupLabelled'),
      batch242Own('stepper', 'Stepper', 'ButtonGroupStepper'),
    ],
  },
  {
    name: 'toggle',
    shadcnPath: '/docs/components/base/toggle',
    remixcnPath: '/docs/components/toggle/',
    root: batch242Root,
    parts: {
      root: ':scope',
      toggle: '[data-slot="toggle"]',
      icon: '[data-slot="toggle"] svg',
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: batch242Lead },
      batch242Example('outline', 'Outline', 'outline', 'ToggleOutline'),
      batch242Example('with-text', 'With Text', 'with-text', 'ToggleWithText'),
      batch242Example('size', 'Size', 'size', 'ToggleSizes'),
      batch242Example('disabled', 'Disabled', 'disabled', 'ToggleDisabled'),
      batch242Example('rtl', 'RTL', 'rtl', 'ToggleRtl'),
      batch242Own('basic', 'Basic', 'ToggleBasic'),
      batch242Own('with-icon', 'With icon', 'ToggleWithIcon'),
      batch242Own('formatting', 'Formatting', 'ToggleFormatting'),
    ],
  },
  {
    name: 'toggle-group',
    shadcnPath: '/docs/components/base/toggle-group',
    remixcnPath: '/docs/components/toggle-group/',
    root: batch242Root,
    parts: {
      root: ':scope',
      group: '[data-slot="toggle-group"]',
      item: '[data-slot="toggle-group-item"]',
      pressed: '[data-slot="toggle-group-item"][aria-pressed="true"]',
      icon: '[data-slot="toggle-group-item"] svg',
    },
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: batch242Lead },
      batch242Example('outline', 'Outline', 'outline', 'ToggleGroupOutline'),
      batch242Example('size', 'Size', 'size', 'ToggleGroupSizes'),
      batch242Example('spacing', 'Spacing', 'spacing', 'ToggleGroupSpacing'),
      batch242Example('vertical', 'Vertical', 'vertical', 'ToggleGroupVertical'),
      batch242Example('disabled', 'Disabled', 'disabled', 'ToggleGroupDisabled'),
      batch242Example('custom', 'Custom', 'custom', 'ToggleGroupCustom'),
      batch242Example('rtl', 'RTL', 'rtl', 'ToggleGroupRtl'),
      batch242Own('basic', 'Basic', 'ToggleGroupBasic'),
      batch242Own('joined', 'Joined', 'ToggleGroupJoined'),
      batch242Own('filter', 'Filter', 'ToggleGroupFilter'),
    ],
  },
)
