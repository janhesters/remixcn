// RemixCN Attachment: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createElement, createMixin, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { imageStatus, imageStatusAttribute } from '#remixcn/lib/image-status.ts'
import type { ImageStatus } from '#remixcn/lib/image-status.ts'
import { defineChangeEvent } from '#remixcn/lib/state.ts'
import type { ChangeEventOf } from '#remixcn/lib/state.ts'
import {
  destructiveText,
  focusRing,
  mergeStyles,
  moreContrast,
  scrollFade,
  shimmer,
  transition,
} from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import type { ButtonOptions } from '#remixcn/ui/button.tsx'

export const attachmentStates = ['idle', 'uploading', 'processing', 'error', 'done'] as const
export const attachmentSizes = ['default', 'sm', 'xs'] as const
export const attachmentOrientations = ['horizontal', 'vertical'] as const

export type AttachmentState = (typeof attachmentStates)[number]
export type AttachmentSize = (typeof attachmentSizes)[number]
export type AttachmentOrientation = (typeof attachmentOrientations)[number]
export type AttachmentMediaVariant = 'icon' | 'image'
export type { ImageStatus }

export interface AttachmentOptions {
  /**
   * Where the file is in its upload: idle has a dashed border, uploading and
   * processing shimmer the title, and error turns red. Say the state in the
   * description too, since a color or a border isn't enough.
   */
  state?: AttachmentState
  /** The padding, the text size and the media size. */
  size?: AttachmentSize
  /** Puts the media beside the content, or above it. */
  orientation?: AttachmentOrientation
}

export interface AttachmentMediaOptions {
  /** icon sizes an icon or a spinner; image crops an image to a square. */
  variant?: AttachmentMediaVariant
}

export interface AttachmentImageOptions {
  /**
   * A local file to preview, such as one from a file input. The image shows
   * it through an object URL, which it releases when the file changes or the
   * mixin is removed. It takes the place of src and srcSet, and shows only in
   * the browser.
   */
  file?: Blob
}

/**
 * Says that an attachment's image started loading, loaded or failed, read
 * from the image itself. It bubbles from the `<img>`. The status is the
 * browser's, so canceling it changes nothing.
 */
export const AttachmentStatusEvent = defineChangeEvent('remixcn:attachment-status', (status: ImageStatus) => ({
  status,
}))
export type AttachmentStatusEvent = ChangeEventOf<typeof AttachmentStatusEvent>

/** Listens for AttachmentStatusEvent on the element it's mixed into and inside it, such as the attachment or its image. */
export const onAttachmentStatus = AttachmentStatusEvent.on

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: 'xs' | 'sm'): Styles => ({
  fontSize: `var(--text-${size})`,
  lineHeight: `var(--text-${size}--line-height)`,
})
// Parts react to their attachment's attributes from their own rule, so no
// rule depends on the order in which Remix first renders them.
const attachmentSlot = '[data-slot="attachment"]'
const failed = `:where(${attachmentSlot}[data-state="error"])`
const settled = `:where(${attachmentSlot}[data-state="idle"], ${attachmentSlot}[data-state="done"])`
const busy = `:where(${attachmentSlot}[data-state="uploading"], ${attachmentSlot}[data-state="processing"])`
const small = `:where(${attachmentSlot}[data-size="sm"])`
const extraSmall = `:where(${attachmentSlot}[data-size="xs"])`
const vertical = `:where(${attachmentSlot}[data-orientation="vertical"])`
const overImage = `:where(${attachmentSlot}[data-orientation="vertical"]:has(> [data-slot="attachment-media"][data-variant="image"]))`
const withContent = '&:has(> [data-slot="attachment-content"])'
const withMedia = '&:has(> [data-slot="attachment-media"])'
const withTrigger = '&:has(> [data-slot="attachment-trigger"])'
const triggerFocused = '&:has(> [data-slot="attachment-trigger"]:focus-visible)'

const groupRule = css(
  mergeStyles(
    {
      display: 'flex',
      gap: space(3),
      minWidth: 0,
      paddingBlock: space(1),
      overflowX: 'auto',
      overscrollBehaviorX: 'contain',
      scrollSnapType: 'x mandatory',
      scrollPaddingInline: space(1),
      scrollbarWidth: 'thin',
    },
    scrollFade('x'),
  ),
)

function group(): MixInput<HTMLElement> {
  return [groupRule, attrs({ 'data-slot': 'attachment-group' })]
}

// The media's padding comes last, so it wins over the content's where both apply, as in shadcn.
const sizes: Record<AttachmentSize, Styles> = {
  default: {
    ...text('sm'),
    gap: space(2),
    [withContent]: { padding: `${space(2)} ${space(2.5)}` },
    [withMedia]: { padding: space(2) },
  },
  sm: {
    ...text('xs'),
    gap: space(2.5),
    [withContent]: { padding: `${space(1.5)} ${space(2)}` },
    [withMedia]: { padding: space(1.5) },
  },
  xs: {
    ...text('xs'),
    gap: space(1.5),
    borderRadius: 'var(--radius-lg)',
    [withContent]: { padding: `${space(1)} ${space(1.5)}` },
    [withMedia]: { padding: space(1) },
  },
}

const orientations: Record<AttachmentOrientation, Styles> = {
  horizontal: { alignItems: 'center', minWidth: 'min(100%, 10rem)' },
  vertical: { flexDirection: 'column', width: '6rem', [withContent]: { width: '7.5rem' } },
}

const rootBase = mergeStyles(
  {
    position: 'relative',
    display: 'flex',
    flexWrap: 'wrap',
    flexShrink: 0,
    width: 'fit-content',
    maxWidth: '100%',
    minWidth: 0,
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-xl)',
    backgroundColor: 'var(--card)',
    color: 'var(--card-foreground)',
    '&[data-state="idle"]': { borderStyle: 'dashed' },
    '&[data-state="error"]': { borderColor: 'color-mix(in oklab, var(--destructive) 30%, transparent)' },
    [`${withTrigger}:hover`]: { backgroundColor: 'color-mix(in oklab, var(--muted) 50%, transparent)' },
    // In a group, each attachment keeps its width and is a snap point.
    ':where([data-slot="attachment-group"]) > &': { flex: 'none', scrollSnapAlign: 'start' },
  },
  // The trigger covers the card, so the card draws its ring.
  focusRing(triggerFocused),
  // A group clips at its first and last card, so the ring goes inside the card there.
  { [`:where([data-slot="attachment-group"]) > ${triggerFocused}`]: { outlineOffset: '-2px' } },
  transition('background-color', 'border-color'),
)

const rootRules = new Map<string, ReturnType<typeof css>>()

function rootRule(size: AttachmentSize, orientation: AttachmentOrientation) {
  let key = `${size} ${orientation}`
  let rule = rootRules.get(key)
  if (!rule) {
    rule = css(mergeStyles(rootBase, sizes[size], orientations[orientation]))
    rootRules.set(key, rule)
  }
  return rule
}

function root({
  state = 'done',
  size = 'default',
  orientation = 'horizontal',
}: AttachmentOptions = {}): MixInput<HTMLElement> {
  return [
    rootRule(size, orientation),
    attrs({ 'data-slot': 'attachment', 'data-state': state, 'data-size': size, 'data-orientation': orientation }),
  ]
}

const mediaRule = css({
  position: 'relative',
  display: 'flex',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  width: space(10),
  aspectRatio: '1',
  overflow: 'hidden',
  borderRadius: 'var(--radius-lg)',
  backgroundColor: 'var(--muted)',
  color: 'var(--foreground)',
  '& svg': { pointerEvents: 'none', width: '1rem', height: '1rem' },
  [`${small} > &`]: { width: space(8) },
  [`${extraSmall} > &`]: { width: space(7), borderRadius: 'var(--radius-md)' },
  [`${extraSmall} > & svg`]: { width: '0.875rem', height: '0.875rem' },
  [`${vertical} > &`]: { width: '100%' },
  [`${vertical} > & svg`]: { width: '1.5rem', height: '1.5rem' },
  [`${failed} > &`]: {
    backgroundColor: 'color-mix(in oklab, var(--destructive) 10%, transparent)',
    ...destructiveText,
  },
  // An image covers the icon behind it, which shows when the image fails.
  '& > img': { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' },
  // An image dims until its upload is done.
  '&[data-variant="image"]': { opacity: 0.6 },
  [`${settled} > &[data-variant="image"]`]: { opacity: 1 },
})

function media({ variant = 'icon' }: AttachmentMediaOptions = {}): MixInput<HTMLElement> {
  return [mediaRule, attrs({ 'data-slot': 'attachment-media', 'data-variant': variant })]
}

const imageRule = css({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  // Without JavaScript, a broken image would draw its alt text over the icon.
  color: 'transparent',
  // A failed image hides, so the icon behind it shows.
  '&[data-image-status="error"]': { display: 'none' },
})

/** Shows a local file through an object URL, made in the browser and released when the file changes or the mixin goes. */
const filePreview = createMixin<HTMLImageElement, [file: Blob | undefined]>(
  (handle) => {
    let file: Blob | undefined
    let url: string | undefined
    // URLs the image no longer shows, released once it shows the new one, or when the mixin goes first.
    let replaced = new Set<string>()

    let release = (old: string) => {
      if (replaced.delete(old)) URL.revokeObjectURL(old)
    }

    handle.addEventListener('remove', () => {
      for (let old of replaced) release(old)
      if (url) URL.revokeObjectURL(url)
      file = undefined
      url = undefined
    })

    return (next) => {
      if (next !== file) {
        let previous = url
        file = next
        url = next ? URL.createObjectURL(next) : undefined
        if (previous) {
          replaced.add(previous)
          handle.queueTask(() => release(previous))
        }
      }
      return url ? createElement(handle.element, { src: url, srcSet: undefined }) : handle.element
    }
  },
  { ssr: false },
)

const announce = (next: ImageStatus, image: HTMLImageElement) =>
  // A listener a parent's mixin adds starts after the image's own, so the
  // status goes out once the commit is over, and only while it's still current.
  queueMicrotask(() => {
    if (image.getAttribute(imageStatusAttribute) === next) image.dispatchEvent(new AttachmentStatusEvent(next))
  })

function image({ file }: AttachmentImageOptions = {}): MixInput<HTMLImageElement> {
  return [
    imageRule,
    attrs({ 'data-slot': 'attachment-image' }),
    filePreview(file),
    imageStatus({ onStatusChange: announce }),
  ]
}

const contentRule = css({
  flex: '1 1 0%',
  maxWidth: '100%',
  // Too narrow a card, such as with large text, wraps the content onto a
  // line of its own instead of squeezing it to a few letters a line.
  minWidth: 'min(100%, 6rem)',
  lineHeight: 1.25,
  [`${vertical} > &`]: { paddingInline: space(1) },
  // A card sized by its content counts that percentage minimum as nothing, so a short name's actions would wrap
  // below it. This empty line counts the 6rem there, and never gets wider than the content.
  '&::before': { content: '""', display: 'block', width: '6rem', maxWidth: '100%' },
})

function content(): MixInput<HTMLElement> {
  return [contentRule, attrs({ 'data-slot': 'attachment-content' })]
}

const titleRule = css(
  mergeStyles(
    {
      display: 'block',
      maxWidth: '100%',
      minWidth: 0,
      fontWeight: 500,
      // shadcn truncates a long name. It wraps instead, so the whole name
      // shows and the actions beside it stay in view.
      overflowWrap: 'anywhere',
    },
    shimmer(`${busy} &`),
  ),
)

function title(): MixInput<HTMLElement> {
  return [titleRule, attrs({ 'data-slot': 'attachment-title' })]
}

const descriptionRule = css({
  display: 'block',
  maxWidth: '100%',
  minWidth: 0,
  marginBlockStart: space(0.5),
  ...text('xs'),
  color: 'var(--muted-foreground)',
  overflowWrap: 'anywhere',
  [`${failed} &`]: {
    color: 'color-mix(in oklab, var(--destructive) 80%, transparent)',
    ...moreContrast({ color: 'color-mix(in oklab, var(--destructive) 75%, var(--foreground))' }),
  },
})

function description(): MixInput<HTMLElement> {
  return [descriptionRule, attrs({ 'data-slot': 'attachment-description' })]
}

const actionsRule = css({
  position: 'relative',
  // Above the trigger, so each action stays its own control.
  zIndex: 20,
  display: 'flex',
  flexShrink: 0,
  alignItems: 'center',
  [`${vertical} > &`]: {
    position: 'absolute',
    insetBlockStart: space(3),
    insetInlineEnd: space(3),
    gap: space(1),
  },
  // Over an image, the buttons bring their own surface, so they stay visible.
  [`${overImage} > &`]: { borderRadius: 'var(--radius-md)', backgroundColor: 'var(--card)' },
})

function actions(): MixInput<HTMLElement> {
  return [actionsRule, attrs({ 'data-slot': 'attachment-actions' })]
}

function action({
  variant = 'ghost',
  size = 'icon-xs',
  focusableWhenDisabled,
}: ButtonOptions = {}): MixInput<HTMLElement> {
  // Its own slot goes first, so it stays the action's and not the button's.
  return [attrs({ 'data-slot': 'attachment-action' }), button({ variant, size, focusableWhenDisabled })]
}

const triggerRule = css({
  position: 'absolute',
  inset: 0,
  zIndex: 10,
  margin: 0,
  padding: 0,
  border: 0,
  // Square, as in shadcn, so the card's corners take a press too.
  borderRadius: 0,
  backgroundColor: 'transparent',
  // The attachment draws the ring around the whole card.
  [`:where(${attachmentSlot}) > &:focus-visible`]: { outline: 'none' },
})

const triggerBehavior = createMixin<HTMLElement>((handle, type) => {
  // Only a native button submits by default, so only it gets type="button".
  let defaults = type === 'button' ? { type: 'button' } : null
  return () => createElement(handle.element, { mix: attrs({ ...defaults, 'data-slot': 'attachment-trigger' }) })
})

function trigger(): MixInput<HTMLElement> {
  return [triggerRule, triggerBehavior()]
}

const safeProtocols = new Set(['http:', 'https:', 'blob:'])

/**
 * Returns a URL for a link or an image when it's a web, blob or relative URL,
 * and undefined for anything else, such as javascript:, data: or file: URLs,
 * which could run script or show other content.
 */
export function safeAttachmentUrl(value: string | null | undefined): string | undefined {
  if (!value?.trim()) return undefined
  try {
    // A relative URL resolves against a base that is always safe.
    let url = new URL(value, 'https://remixcn.invalid/')
    return safeProtocols.has(url.protocol) ? value : undefined
  } catch {
    return undefined
  }
}

/**
 * Makes the element you render an attachment: a file or an image attached to
 * a message or a form, with its media, name and details, and actions such as
 * Remove, such as
 * `<div mix={attachment({ size: 'sm' })}><img src={url} alt="" mix={attachment.image()} /><span mix={attachment.title()}>invoice.pdf</span></div>`.
 * Its options are `state`, `size` and `orientation`, which it writes as
 * data-state, data-size and data-orientation, so each part reacts in CSS.
 * Its name and details are your text, which Remix escapes, so a file name
 * can't add markup.
 *
 * `attachment.group()` lays attachments out in a row that scrolls sideways
 * and snaps to each one. Keyboard users reach an attachment by tabbing to its
 * trigger or actions; for a row without controls, make the row itself
 * reachable with tabIndex={0}, role="group" and an aria-label.
 *
 * `attachment.media({ variant })` holds an icon, a spinner or an image at the
 * start, or above the content when it's vertical: icon sizes an icon, image
 * crops an image to a square and dims it until the upload is done.
 * `attachment.image()` goes on your native `<img>` inside it, beside an icon:
 * the server's HTML shows the image, and once your client entry runs, it
 * writes data-image-status on it, and a failed image hides so the icon shows.
 * Each status goes out as AttachmentStatusEvent, which `onAttachmentStatus()`
 * listens for. With `file`, it previews a local file, such as one from a file
 * input, in the browser.
 *
 * `attachment.content()` holds `attachment.title()`, the file's name, which
 * shimmers while it uploads or processes, and `attachment.description()`,
 * details such as the size or why it failed. `attachment.actions()` holds the
 * actions at the end, or over the top end of a vertical attachment.
 * `attachment.action()` makes a native `<button>` one of them, such as Remove
 * or Download: shadcn's ghost icon button, which takes Button's options and
 * gets type="button", so it never submits a form unless you say so:
 * `<button aria-label="Remove report.pdf" mix={attachment.action()}>`. Name
 * each one with an aria-label that names the file too.
 *
 * `attachment.trigger()` makes an element that covers the card, under the
 * actions, such as a native link that opens the file,
 * `<a href={url} aria-label="Open report.pdf" mix={attachment.trigger()} />`,
 * or a `<button>`, which it gives type="button". It has no text, so name it
 * with an aria-label, and pass a URL from a user through safeAttachmentUrl.
 * The card draws its focus ring.
 *
 * Each returns its look's rule first, so a `css()` made for your element and
 * mixed in after it wins, and a data-slot you set yourself stays.
 */
export const attachment = Object.assign(root, {
  group,
  media,
  image,
  content,
  title,
  description,
  actions,
  action,
  trigger,
})
