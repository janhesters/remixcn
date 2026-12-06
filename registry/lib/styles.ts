// RemixCN Style conventions: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { css } from 'remix/component'

// Remix gives every css() rule its own layer inside rmx, ordered by where the
// rule first renders, not by selector specificity. So compose a component's
// states into one css() call with mergeStyles: inside one rule, the more
// specific state selectors win as usual.

/** The style object css() takes. */
export type Styles = Parameters<typeof css>[0]

function isStyles(value: unknown): value is Styles {
  return typeof value === 'object' && value !== null
}

/** Merges style objects into a new one. Nested selectors merge too, and later declarations win. */
export function mergeStyles(...parts: Styles[]): Styles {
  let merged: Styles = {}

  for (let part of parts) {
    for (let [key, value] of Object.entries(part)) {
      let current = merged[key]
      merged[key] = isStyles(current) && isStyles(value) ? mergeStyles(current, value) : value
    }
  }

  return merged
}

/**
 * Draws the focus ring, an outline that stays visible in forced colors, when
 * `selector` matches: keyboard focus by default, or for example
 * `&:has(input:focus-visible)` for a group around a field.
 */
export function focusRing(selector = '&:focus-visible'): Styles {
  let styles: Styles = {}
  styles[selector] = { outline: '2px solid var(--ring)', outlineOffset: '2px' }
  return styles
}

export type RadiusStep = 'sm' | 'md' | 'lg' | 'xl'

/**
 * The corner radius of a part that R-1228 moved to another radius token, such
 * as Button from `--radius-md` to `--radius-lg`. It is `current` while
 * `--radius-<step>` keeps the theme's own value, and `former`, what the part
 * drew before, once an app sets `--radius-<step>` on the root or an ancestor,
 * so that override still reaches the part. An override equal to the theme's
 * value, such as 8px for `--radius-md` at the default `--radius`, draws
 * `current`. Without the former token at all, it is `current`.
 */
export function keptRadius(step: RadiusStep, current: string, former?: string): string {
  let token = `var(--radius-${step}, ${current})`
  let theme = `var(--theme-radius-${step}, ${token})`
  let drift = `max(${token} - ${theme}, ${theme} - ${token}) * 100000`
  return `clamp(calc(${current} - ${drift}), ${former ?? token}, calc(${current} + ${drift}))`
}

/** Marks a control whose aria-invalid is "true". Pair it with an error message in text. */
export const invalidState: Styles = {
  '&[aria-invalid="true"]': { borderColor: 'var(--destructive)' },
  '&[aria-invalid="true"]:focus-visible': { outlineColor: 'var(--destructive)' },
}

/** Dims a disabled control. The disabled attribute or aria-disabled tells assistive technology. */
export const disabledState: Styles = {
  '&:disabled, &[aria-disabled="true"]': { cursor: 'not-allowed', opacity: 0.5 },
}

/** Hides text visually but keeps it for screen readers. */
export const visuallyHidden: Styles = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  margin: '-1px',
  padding: 0,
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
  border: 0,
}

/** Animates the named properties with the motion tokens, which drop to 0s for reduced motion. */
export function transition(...properties: string[]): Styles {
  return {
    transitionProperty: properties.join(', '),
    transitionDuration: 'var(--duration-fast)',
    transitionTimingFunction: 'var(--ease-out)',
  }
}

/**
 * Sweeps a highlight across text that is still in progress, such as a file
 * name while it uploads or a status while a reply streams. The text keeps
 * 4.5:1 through the sweep on the page and on cards, and stays still for
 * reduced motion and plain in forced colors. Pass a selector, such as
 * ':where([data-state="uploading"]) &', to shimmer only while it matches.
 * --shimmer-color, --shimmer-duration and --shimmer-spread change the
 * highlight, the time of one sweep and its width.
 */
export function shimmer(selector = '&'): Styles {
  let spread = 'var(--shimmer-spread, calc(3ch + 40px))'
  // shadcn fades the text to a faint highlight, which drops it far below
  // 4.5:1. The highlight here sits halfway between --foreground and
  // --muted-foreground, which both reach 4.5:1 on the page and on cards, so
  // the whole sweep does too: it lightens dark text and darkens muted text.
  // Set --shimmer-color for text on another surface, such as a filled bubble.
  let highlight = 'var(--shimmer-color, color-mix(in oklab, var(--foreground), var(--muted-foreground)))'
  let edge = 'color-mix(in oklab, var(--remixcn-shimmer-highlight), currentColor 50%)'
  let sweep: Styles = {
    '--remixcn-shimmer-highlight': highlight,
    backgroundImage: `linear-gradient(110deg, currentColor calc(50% - ${spread}), ${edge} calc(50% - ${spread} * 0.5), var(--remixcn-shimmer-highlight) 50%, ${edge} calc(50% + ${spread} * 0.5), currentColor calc(50% + ${spread}))`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: `calc(200% + ${spread} * 2) 100%`,
    backgroundPosition: '0 0',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    animation: 'remixcn-shimmer var(--shimmer-duration, 2s) linear infinite',
  }
  let plain: Styles = { animation: 'none', backgroundImage: 'none', WebkitTextFillColor: 'currentColor' }

  return mergeStyles(
    selector === '&' ? sweep : nested(selector, sweep),
    nested(`${selector}:dir(rtl)`, { animationDirection: 'reverse' }),
    {
      '@media (prefers-reduced-motion: reduce)': nested(selector, plain),
      // Forced colors keep the text color but may drop the gradient, which would leave the text clear.
      '@media (forced-colors: active)': nested(selector, plain),
      '@keyframes remixcn-shimmer': { from: { backgroundPosition: '100% 0' }, to: { backgroundPosition: '0 0' } },
    },
  )
}

function nested(selector: string, styles: Styles): Styles {
  let wrapped: Styles = {}
  wrapped[selector] = styles
  return wrapped
}

/**
 * The edges scrollFade() fades: both block edges ('y', the default), both
 * inline edges ('x'), one of them alone ('top', 'bottom', 'start' or 'end'),
 * or none ('none').
 */
export type ScrollFadeEdges = 'y' | 'x' | 'top' | 'bottom' | 'start' | 'end' | 'none'

export interface ScrollFadeOptions {
  /** Fades only while this selector matches, such as '&[data-wrap]'. */
  selector?: string
  /**
   * How deep each edge fades: a number of spacing steps, as `p-4` counts
   * them, or any length or percentage. It sets --scroll-fade-size.
   */
  size?: number | string
}

type FadeEdge = 't' | 'b' | 's' | 'e'

const fadeEdges: Record<Exclude<ScrollFadeEdges, 'none'>, FadeEdge[]> = {
  y: ['t', 'b'],
  x: ['s', 'e'],
  top: ['t'],
  bottom: ['b'],
  start: ['s'],
  end: ['e'],
}

/** Puts styles under a selector, or straight in the rule for '&'. */
function scoped(selector: string, styles: Styles): Styles {
  return selector === '&' ? styles : nested(selector, styles)
}

const spacing = 'var(--spacing, 0.25rem)'
const fadeReveal = `var(--scroll-fade-reveal, calc(${spacing} * 24))`

function fadeDepth(edge: FadeEdge): string {
  return `var(--scroll-fade-${edge}-size, var(--scroll-fade-size, min(12%, calc(${spacing} * 10))))`
}

/** The gradient along one axis: transparent at each edge for as deep as that edge fades now. */
function fadeMask(direction: string, lead: FadeEdge, trail: FadeEdge): string {
  let gradient = `linear-gradient(${direction}, transparent 0, #000 var(--scroll-fade-${lead}, 0px), #000 calc(100% - var(--scroll-fade-${trail}, 0px)), transparent 100%)`
  return `var(--scroll-fade-mask, ${gradient})`
}

/**
 * Fades the edges of a scroll container while more content lies beyond them,
 * so readers see that it scrolls. Merge it into the css() of the element that
 * scrolls, the one with `overflow: auto`. With no overflow, nothing fades.
 *
 * Each edge follows the scroll with a scroll-driven animation and no script:
 * a start edge fades in as the content leaves it, an end edge clears as the
 * content reaches it, both over --scroll-fade-reveal (6rem), or over the
 * whole scroll when it's shorter. The inline edges
 * follow the text's direction. A mask dissolves the content itself, so it
 * works on any background: put the background and border on a wrapper.
 *
 * The depth is 12% of the container, at most 2.5rem. `size` or
 * --scroll-fade-size changes it, and --scroll-fade-t-size, -b-size, -s-size
 * and -e-size change one edge. scrollFade('none'), or --scroll-fade-mask set
 * to none, turns it off whatever the order of the rules.
 *
 * Content stays whole in browsers without scroll-driven animations, in forced
 * colors, and while the container or something in it has keyboard focus, so
 * no focus ring is faded or clipped. theme.css registers the edges'
 * properties, so they ease rather than jump halfway.
 */
export function scrollFade(edges: ScrollFadeEdges = 'y', options: ScrollFadeOptions = {}): Styles {
  let { selector = '&', size } = options
  let depth: Styles = {}
  if (size !== undefined) {
    depth['--scroll-fade-size'] = typeof size === 'number' ? `calc(${spacing} * ${size})` : size
  }

  if (edges === 'none') return scoped(selector, mergeStyles(depth, { '--scroll-fade-mask': 'none' }))

  let fading = fadeEdges[edges]
  let block = fading[0] === 't' || fading[0] === 'b'
  let timeline = block ? 'scroll(self y)' : 'scroll(self inline)'
  // An edge reached before the end of the scroll range is a start edge, which fades in.
  let isStart = (edge: FadeEdge) => edge === 't' || edge === 's'
  let fade: Styles = {
    // An edge that doesn't fade stays sharp, whatever an ancestor's fade sets.
    '--scroll-fade-t': '0px',
    '--scroll-fade-b': '0px',
    '--scroll-fade-s': '0px',
    '--scroll-fade-e': '0px',
    maskImage: block ? fadeMask('to bottom', 't', 'b') : fadeMask('to var(--remixcn-scroll-fade-end)', 's', 'e'),
    maskRepeat: 'no-repeat',
    animationName: fading.map((edge) => `remixcn-scroll-fade-${edge}`).join(', '),
    animationDuration: '1ms',
    animationTimingFunction: 'ease-in-out',
    animationFillMode: 'both',
    animationTimeline: fading.map(() => timeline).join(', '),
    animationRange: fading
      .map((edge) => (isStart(edge) ? `0 min(${fadeReveal}, 100%)` : `max(0%, 100% - ${fadeReveal}) 100%`))
      .join(', '),
    '&:focus-visible, &:has(:focus-visible)': { '--scroll-fade-mask': 'none' },
  }
  if (!block) {
    fade['--remixcn-scroll-fade-end'] = 'right'
    fade['&:dir(rtl)'] = { '--remixcn-scroll-fade-end': 'left' }
  }

  let keyframes: Styles = {}
  for (let edge of fading) {
    let from = isStart(edge) ? '0px' : fadeDepth(edge)
    let to = isStart(edge) ? fadeDepth(edge) : '0px'
    keyframes[`@keyframes remixcn-scroll-fade-${edge}`] = {
      from: { [`--scroll-fade-${edge}`]: from },
      to: { [`--scroll-fade-${edge}`]: to },
    }
  }

  return mergeStyles(scoped(selector, depth), keyframes, {
    '@supports (animation-timeline: scroll())': {
      '@media not (forced-colors: active)': scoped(selector, fade),
    },
  })
}

/** Mirrors a directional icon, such as a chevron that points onward, in right-to-left text. */
export const mirrorInRtl: Styles = {
  '&:dir(rtl)': { transform: 'scaleX(-1)' },
}

const inStackedField =
  ':where([data-slot="field"]:is([data-orientation="vertical"], [data-orientation="responsive"])) > &'
const inRowField = ':where([data-slot="field"][data-orientation="horizontal"]) > &'
const inResponsiveField = ':where([data-slot="field"][data-orientation="responsive"]) > &'
/**
 * The flex basis of a Field row's text and its control: half the row, less
 * half the field's gap. The two start equal, whatever padding the control
 * has, so the controls of several rows line up.
 */
export const fieldRowBasis = 'calc(50% - var(--spacing) * 1.5)'
const controlInRow = { width: 'auto', flex: `1 1 ${fieldRowBasis}`, minWidth: 'min(100%, 8rem)' }

/**
 * Lays a control out when it sits directly in a Field: full width while the
 * field stacks its parts, and in a row, a horizontal field or a responsive
 * one whose FieldGroup is 28rem wide or more, it shares the row evenly with
 * the label's text, so the controls of several rows line up, and moves to a
 * line of its own before it gets narrower than 8rem. Merge it into the control's own css(), as Input
 * does, so the field never styles its children from outside.
 */
export const fieldItem: Styles = {
  [inStackedField]: { width: '100%' },
  [inRowField]: controlInRow,
  '@container field-group (min-width: 28rem)': { [inResponsiveField]: controlInRow },
}

const inGroup = ':where([data-slot="button-group"])'
const inRow = ':where([data-slot="button-group"][data-orientation="horizontal"])'
const inColumn = ':where([data-slot="button-group"][data-orientation="vertical"])'
// A popup's content, such as a menu or a popover, renders in place after its
// trigger as a native popover in the top layer, so it's no part of the row.
const part = '[data-slot]:not([popover])'

/**
 * Joins a control to its neighbors when it sits directly in a ButtonGroup:
 * it drops the corners and the leading border it shares with another part,
 * an input grows into the room a wider group gives it and shrinks on a narrow
 * screen, and a focused part draws its ring above its neighbors. Only parts
 * with a data-slot attribute count as neighbors, and a popup's content, which
 * shows in the top layer, doesn't. Merge it into the control's
 * own css(), as Button does, so the group never styles its children from
 * outside. Logical corners follow right-to-left text.
 */
export const buttonGroupItem: Styles = {
  [`${inGroup} > &:focus-visible`]: { position: 'relative', zIndex: 1 },
  // shadcn's flex-1: a full-width input shares the row instead of wrapping below its neighbors.
  [`${inGroup} > &:where(input)`]: { flex: '1 1 0%', minWidth: 0 },
  [`${inRow} > &:has(~ ${part})`]: { borderStartEndRadius: 0, borderEndEndRadius: 0 },
  [`${inRow} > ${part} ~ &`]: { borderStartStartRadius: 0, borderEndStartRadius: 0, borderInlineStartWidth: 0 },
  [`${inColumn} > &:has(~ ${part})`]: { borderEndStartRadius: 0, borderEndEndRadius: 0 },
  [`${inColumn} > ${part} ~ &`]: { borderStartStartRadius: 0, borderStartEndRadius: 0, borderBlockStartWidth: 0 },
}
