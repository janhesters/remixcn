// RemixCN Avatar: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createElement, createMixin, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { imageRootAttribute, imageStatus, imageStatusAttribute } from '#remixcn/lib/image-status.ts'
import type { ImageStatus } from '#remixcn/lib/image-status.ts'
import { defineChangeEvent } from '#remixcn/lib/state.ts'
import type { ChangeEventOf } from '#remixcn/lib/state.ts'

export type AvatarSize = 'default' | 'sm' | 'lg'
export type { ImageStatus }

export interface AvatarOptions {
  /** 2rem by default, 1.5rem when small, or 2.5rem when large. */
  size?: AvatarSize
}

export interface AvatarFallbackOptions {
  /**
   * Waits this many milliseconds before the fallback shows, so a fast image
   * doesn't flash it first. CSS runs the wait, so it holds without JavaScript
   * too.
   */
  delay?: number
}

/**
 * Says that an avatar's image started loading, loaded or failed, read from
 * the image itself. It bubbles from the `<img>`. The status is the browser's,
 * so canceling it changes nothing.
 */
export const AvatarStatusEvent = defineChangeEvent('remixcn:avatar-status', (status: ImageStatus) => ({ status }))
export type AvatarStatusEvent = ChangeEventOf<typeof AvatarStatusEvent>

/** Listens for AvatarStatusEvent on the element it's mixed into and inside it, such as the avatar or its image. */
export const onAvatarStatus = AvatarStatusEvent.on

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const inGroup = ':where([data-slot="avatar-group"]) >'
const groupItem = {
  // Avatars in a group overlap, each with a ring in the page color.
  [`${inGroup} &`]: { boxShadow: '0 0 0 2px var(--background)' },
  [`${inGroup} &:not(:first-child)`]: { marginInlineStart: space(-2) },
}
// The fallback sits under the image, so without a script a broken image shows it.
const imageLoaded = `:where([${imageRootAttribute}][${imageStatusAttribute}="loaded"]) > &` as const

const avatarRule = css({
  position: 'relative',
  display: 'flex',
  flexShrink: 0,
  width: space(8),
  height: space(8),
  borderRadius: '9999px',
  userSelect: 'none',
  '&:where([data-size="sm"])': { width: space(6), height: space(6) },
  '&:where([data-size="lg"])': { width: space(10), height: space(10) },
  // A faint edge, so a light photo keeps its shape on a light page. A border
  // instead of shadcn's blend mode, so it follows data-theme and forced colors.
  '&::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    border: '1px solid color-mix(in oklab, var(--foreground) 10%, transparent)',
    borderRadius: 'inherit',
    pointerEvents: 'none',
  },
  ...groupItem,
})

function root({ size = 'default' }: AvatarOptions = {}): MixInput<HTMLElement> {
  return [avatarRule, attrs({ 'data-slot': 'avatar', 'data-size': size, [imageRootAttribute]: '' })]
}

const imageRule = css({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  aspectRatio: '1',
  overflow: 'hidden',
  objectFit: 'cover',
  borderRadius: '9999px',
  // A broken image's alt text would cover the fallback.
  color: 'transparent',
  // While it loads, the fallback names the avatar, so the image waits unseen.
  '&[data-image-status="loading"]': { visibility: 'hidden' },
  '&[data-image-status="error"]': { display: 'none' },
})

const announce = (next: ImageStatus, image: HTMLImageElement) =>
  // A listener a parent's mixin adds starts after the image's own, so the
  // status goes out once the commit is over, and only while it's still current.
  queueMicrotask(() => {
    if (image.getAttribute(imageStatusAttribute) === next) image.dispatchEvent(new AvatarStatusEvent(next))
  })

// The fallback names the avatar until the image loaded, so each avatar reads one name.
const namedOnceLoaded = createMixin<HTMLImageElement>((handle) => {
  let loaded = false
  let stop: AbortController | undefined
  let read = (event: Event) => {
    loaded = (event as AvatarStatusEvent).status === 'loaded'
    void handle.update()
  }
  handle.addEventListener('insert', ({ node }) => {
    stop?.abort()
    stop = new AbortController()
    node.addEventListener(AvatarStatusEvent.type, read, { signal: stop.signal })
  })
  handle.addEventListener('remove', () => {
    stop?.abort()
    loaded = false
  })

  return () => (loaded ? handle.element : createElement(handle.element, { 'aria-hidden': 'true' }))
})

function image(): MixInput<HTMLImageElement> {
  return [
    imageRule,
    attrs({ 'data-slot': 'avatar-image' }),
    imageStatus({ onStatusChange: announce }),
    namedOnceLoaded(),
  ]
}

const fallbackRule = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '100%',
  borderRadius: '9999px',
  backgroundColor: 'var(--muted)',
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  ':where([data-slot="avatar"][data-size="sm"]) > &': {
    fontSize: 'var(--text-xs)',
    lineHeight: 'var(--text-xs--line-height)',
  },
  [imageLoaded]: { display: 'none' },
  // A fallback that shows again starts its wait again.
  '&[data-delayed]': { animationName: 'remixcn-avatar-fallback-delay', animationTimingFunction: 'step-end' },
  '@keyframes remixcn-avatar-fallback-delay': { '0%, 100%': { visibility: 'hidden' } },
})

const delayRules = new Map<number, ReturnType<typeof css>>()

function delayRule(delay: number) {
  let rule = delayRules.get(delay)
  if (!rule) {
    rule = css({ animationDuration: `${delay}ms` })
    delayRules.set(delay, rule)
  }
  return rule
}

function fallback({ delay = 0 }: AvatarFallbackOptions = {}): MixInput<HTMLElement> {
  if (delay <= 0) return [fallbackRule, attrs({ 'data-slot': 'avatar-fallback' })]
  return [fallbackRule, delayRule(delay), attrs({ 'data-slot': 'avatar-fallback', 'data-delayed': '' })]
}

const badgeRule = css({
  position: 'absolute',
  insetInlineEnd: 0,
  insetBlockEnd: 0,
  zIndex: 10,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: space(2.5),
  height: space(2.5),
  // Forced colors drop the fill but draw a transparent border, so the dot stays visible.
  border: '1px solid transparent',
  borderRadius: '9999px',
  backgroundColor: 'var(--primary)',
  color: 'var(--primary-foreground)',
  boxShadow: '0 0 0 2px var(--background)',
  userSelect: 'none',
  '& > svg': { width: space(2), height: space(2) },
  ':where([data-slot="avatar"][data-size="sm"]) > &': {
    width: space(2),
    height: space(2),
    '& > svg': { display: 'none' },
  },
  ':where([data-slot="avatar"][data-size="lg"]) > &': { width: space(3), height: space(3) },
})

function badge(): MixInput<HTMLElement> {
  return [badgeRule, attrs({ 'data-slot': 'avatar-badge' })]
}

const groupRule = css({ display: 'flex', flexWrap: 'wrap', rowGap: space(1) })

function group(): MixInput<HTMLElement> {
  return [groupRule, attrs({ 'data-slot': 'avatar-group' })]
}

const groupSize = <Size extends AvatarSize>(size: Size) =>
  `:where([data-slot="avatar-group"]:has([data-slot="avatar"][data-size="${size}"])) > &` as const

const countRule = css({
  position: 'relative',
  display: 'flex',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  width: space(8),
  height: space(8),
  border: '1px solid transparent',
  borderRadius: '9999px',
  backgroundColor: 'var(--muted)',
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& > svg': { width: '1rem', height: '1rem' },
  [groupSize('lg')]: { width: space(10), height: space(10), '& > svg': { width: '1.25rem', height: '1.25rem' } },
  [groupSize('sm')]: { width: space(6), height: space(6), '& > svg': { width: '0.75rem', height: '0.75rem' } },
  ...groupItem,
})

function groupCount(): MixInput<HTMLElement> {
  return [countRule, attrs({ 'data-slot': 'avatar-group-count' })]
}

/**
 * Makes the `<span>` you render an avatar: a person or an entity shown as an
 * image, with a fallback such as their initials. Its box has a fixed size, so
 * nothing moves when the image arrives:
 * `<span mix={avatar({ size: 'lg' })}><img src={photo} alt="Ada" mix={avatar.image()} /><span mix={avatar.fallback()}>AL</span></span>`.
 * It adds data-slot, data-size and data-image-root, which takes the image's
 * status, so CSS picks what shows and no Context or render is needed.
 *
 * `avatar.image()` goes on your native `<img>`. Its src and alt stay yours,
 * and the server renders it over the fallback, so the browser loads it at
 * once, also without JavaScript. It stays aria-hidden until it's known to
 * have loaded. Once your client entry runs, it reads the image's status from
 * the element, also from before the script ran or after its src changes, and
 * writes data-image-status on the image and the avatar: a loaded image hides
 * the fallback, and a failed one hides itself. Each status goes out as
 * AvatarStatusEvent, which `onAvatarStatus()` listens for.
 *
 * `avatar.fallback()`, such as initials or an icon, sits under the image, so
 * it shows while the image loads, when it fails, or when there is none.
 * `delay` waits before it shows, so a fast image doesn't flash it first.
 *
 * `avatar.badge()` makes a dot in the corner, such as a presence status: say
 * what it means in text too, with role="img" and an aria-label such as
 * "Online". `avatar.group()` overlaps avatars in a row, and
 * `avatar.groupCount()` counts the ones it leaves out, such as +3, at the
 * size of the group's avatars.
 *
 * Each returns its look's rule first, so a `css()` made for your element and
 * mixed in after it wins, and a data-slot you set yourself stays.
 */
export const avatar = Object.assign(root, {
  image,
  fallback,
  badge,
  group,
  groupCount,
})
