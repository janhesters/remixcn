// RemixCN Style conventions: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Indicator paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { css } from 'remix/component'

// Remix puts every css() rule in the shared @layer rmx layer (or its own
// rmx.<class> sublayer in Remix 3.0–3.4), ordered by where the rule first
// renders. Compose a component's states into one css() call with mergeStyles:
// inside one rule, the more specific state selectors win as usual on every
// Remix 3 release.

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

/**
 * Applies `styles` only for readers who ask for more contrast, as theme.css
 * does with its stronger tokens. Put it after the declarations it replaces.
 */
export function moreContrast(styles: Styles): Styles {
  return { '@media (prefers-contrast: more)': styles }
}

/**
 * Destructive text on its own tint, such as a destructive button's label. With
 * more contrast, a quarter of the foreground mixes in, which keeps it at 4.5:1.
 */
export const destructiveText: Styles = {
  color: 'var(--destructive)',
  ...moreContrast({ color: 'color-mix(in oklab, var(--destructive) 75%, var(--foreground))' }),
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

/**
 * How an invalid control looks: a destructive border and a soft 3px ring
 * around it. In dark, the border is half as strong, and whole for readers who
 * ask for more contrast. Forced colors drop the ring and keep the border.
 * invalidState draws it on the control itself; a wrapper around a control puts
 * it under its own selector, such as `&:has([aria-invalid="true"])`.
 */
export const invalidLook: Styles = {
  borderColor: 'light-dark(var(--destructive), color-mix(in oklab, var(--destructive) 50%, transparent))',
  boxShadow:
    '0 0 0 3px light-dark(color-mix(in oklab, var(--destructive) 20%, transparent), color-mix(in oklab, var(--destructive) 40%, transparent))',
  ...moreContrast({ borderColor: 'var(--destructive)' }),
}

const invalidFocus: Styles = { '&[aria-invalid="true"]:focus-visible': { outlineColor: 'var(--destructive)' } }

/** Marks a control whose aria-invalid is "true". Pair it with an error message in text. */
export const invalidState: Styles = { '&[aria-invalid="true"]': invalidLook, ...invalidFocus }

/**
 * The border of a checkbox or radio that is checked and invalid: shadcn's
 * primary color in light, beside the ring, and the invalid border in dark and
 * for readers who ask for more contrast. Merge it after invalidState.
 */
export const invalidChecked: Styles = {
  '&:where([aria-invalid="true"]):checked': {
    borderColor: 'light-dark(var(--primary), color-mix(in oklab, var(--destructive) 50%, transparent))',
    ...moreContrast({ borderColor: 'var(--destructive)' }),
  },
}

/** Marks an invalid part that takes no ring, such as a badge or a toggle, with its border alone. */
export const invalidBorder: Styles = {
  '&[aria-invalid="true"]': { borderColor: 'var(--destructive)' },
  ...invalidFocus,
}

const whileDisabled = '&:where(:disabled, [aria-disabled="true"])'

/**
 * Dims a disabled control, under the default cursor. The disabled attribute or
 * aria-disabled tells assistive technology.
 */
export const disabledState: Styles = {
  [whileDisabled]: { cursor: 'default', opacity: 0.5 },
}

/** The fill of a disabled text field, which its dimming then halves. */
export const disabledFill =
  'light-dark(color-mix(in oklab, var(--input) 50%, transparent), color-mix(in oklab, var(--input) 80%, transparent))'

/** Dims and fills a disabled text field, such as an input. Buttons and menu items take disabledState, without the fill. */
export const disabledField: Styles = mergeStyles(disabledState, {
  [whileDisabled]: { backgroundColor: disabledFill },
})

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

/** Animates a control's named properties with the motion tokens, which drop to 0s for reduced motion. */
export function transition(...properties: string[]): Styles {
  return {
    transitionProperty: properties.join(', '),
    transitionDuration: 'var(--duration-fast)',
    transitionTimingFunction: 'var(--ease-in-out)',
  }
}

/** Two thirds of --duration-fast, 100ms by default, for what moves quicker than a control, such as a popup. */
export const durationQuick = 'calc(var(--duration-fast) * 2 / 3)'

/** Animates a popup or dialog in and out: quicker than transition(), and slowing down as it lands. */
export function popupTransition(...properties: string[]): Styles {
  return {
    transitionProperty: properties.join(', '),
    transitionDuration: durationQuick,
    transitionTimingFunction: 'var(--ease-out)',
  }
}

/**
 * Opens and closes a popup as shadcn's do: it fades and grows from 95% out of
 * its trigger, 8px closer to it, and fades and shrinks as it closes. `closed`
 * matches it while it closes. A popup placed with anchor-position.ts tells
 * which side it's on and where its trigger is, and that helper measures it
 * without this motion. With reduced motion it shows and hides at once.
 */
export function popupMotion(closed = '&[data-closed]', duration: string = durationQuick): Styles {
  let away = { opacity: 0, scale: '0.95' }
  return {
    transformOrigin: 'var(--transform-origin)',
    // Transitions, so a popup that reopens while it closes turns around where it is.
    transitionProperty: 'opacity, scale',
    transitionDuration: duration,
    transitionTimingFunction: 'ease',
    '@starting-style': away,
    ...({ [closed]: away } as Styles),
    // Only the way in slides, so it's an animation, which runs as the popup shows.
    animationName: 'remixcn-popup-slide',
    animationDuration: duration,
    animationTimingFunction: 'ease',
    '@keyframes remixcn-popup-slide': { from: { translate: 'var(--popup-slide)' } },
    '--popup-slide': 'none',
    '&[data-side="top"]': { '--popup-slide': '0 0.5rem' },
    '&[data-side="bottom"]': { '--popup-slide': '0 -0.5rem' },
    '&[data-side="left"]': { '--popup-slide': '0.5rem 0' },
    '&[data-side="right"]': { '--popup-slide': '-0.5rem 0' },
  }
}

/**
 * Sweeps a highlight across text that is still in progress, such as a file
 * name while it uploads or a status while a reply streams. The highlight is
 * shadcn's, made from the text's own color. For readers who ask for more
 * contrast, the text keeps 4.5:1 through the sweep on the page and on cards.
 * It stays still for reduced motion and plain in forced colors. Pass a
 * selector, such as ':where([data-state="uploading"]) &', to shimmer only
 * while it matches. --shimmer-color, --shimmer-duration and --shimmer-spread
 * change the highlight, the time of one sweep and its width.
 */
export function shimmer(selector = '&'): Styles {
  let spread = 'var(--shimmer-spread, calc(3ch + 40px))'
  // shadcn's highlight: in light, a fifth of the text's color, far below 4.5:1, and in dark, a brighter one.
  let highlight =
    'var(--shimmer-color, light-dark(oklch(from currentColor l c h / calc(alpha * 0.2)), oklch(from currentColor max(0.8, calc(l + 0.4)) c h / calc(alpha + 0.4))))'
  // Halfway between --foreground and --muted-foreground, which both reach
  // 4.5:1 on the page and on cards, so the whole sweep does too. Set
  // --shimmer-color for text on another surface, such as a filled bubble.
  let strongHighlight = 'var(--shimmer-color, color-mix(in oklab, var(--foreground), var(--muted-foreground)))'
  let edge = 'color-mix(in oklab, var(--remixcn-shimmer-highlight), currentColor 50%)'
  let sweep: Styles = {
    '--remixcn-shimmer-highlight': strongHighlight,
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
      // A browser that can't compute the highlight would paint no text at all, so it keeps the stronger one.
      '@media not (prefers-contrast: more)': {
        '@supports (color: oklch(from currentColor l c h))': nested(selector, {
          '--remixcn-shimmer-highlight': highlight,
        }),
      },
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

// How far a press area reaches past the control's padding box, as an inset.
const pressReach = { block: `calc(${spacing} * -2)`, inline: `calc(${spacing} * -3)` }

// Past the area on each side, apart from one that pressEdges() trims.
function pressClip(end: 'left' | 'right', start: 'left' | 'right') {
  let sides = { [end]: 'inline-end', [start]: 'inline-start' } as Record<'left' | 'right', string>
  let past = (side: string) => `var(--press-clip-${side}, -1px)`
  return `inset(${past('block-start')} ${past(sides.right)} ${past('block-end')} ${past(sides.left)})`
}

const pressControl = ':is([data-slot="checkbox"], [data-slot="radio-group-item"], [data-slot="switch"])'

/**
 * Widens the area that takes a press, a tap or the pointer around a small
 * control, such as a 16px checkbox, by shadcn's 12px to each side and 8px
 * above and below its padding box. It's the control's own ::before, which
 * paints nothing and moves nothing, so it works without JavaScript and leaves
 * ::after to indicator(). Where two areas overlap, the later control takes the
 * press, so the container of bare controls that sit closer than that shares
 * the gap between them with pressGap().
 */
export const pressArea: Styles = {
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    insetBlockStart: `var(--press-block-start, ${pressReach.block})`,
    insetBlockEnd: `var(--press-block-end, ${pressReach.block})`,
    insetInlineStart: `var(--press-inline-start, ${pressReach.inline})`,
    insetInlineEnd: `var(--press-inline-end, ${pressReach.inline})`,
    clipPath: pressClip('right', 'left'),
  },
  '&:where(:dir(rtl))::before': { clipPath: pressClip('left', 'right') },
}

/**
 * How two press areas meet in the middle of a gap along one axis: the edge
 * each one keeps there, 1px further from the control's padding box than from
 * its border. Chromium rounds a box's edge out to a whole pixel for presses
 * but not a clip's, so the clip keeps the two areas apart at any position. Its
 * overhang takes a press exactly on the line, which Firefox drops at 0.
 */
export function pressEdges(axis: 'block' | 'inline', gap: string): Record<'before' | 'after', Record<string, string>> {
  let half = `max(${pressReach[axis]}, calc(${gap} / -2 - 1px))`
  let edge = (side: 'start' | 'end') => ({
    [`--press-${axis}-${side}`]: half,
    [`--press-clip-${axis}-${side}`]: '-0.02px',
  })
  return { before: edge('end'), after: edge('start') }
}

/**
 * Shares the gap between bare checkboxes, radios and switches that sit close
 * together, half each, so a press changes the nearer one, while the areas keep
 * their full reach on the outer sides. Give it to the element that lays them
 * out, with its gap: `inline` for a row and `block` for a column, such as
 * `css({ display: 'flex', gap: '0.5rem', ...pressGap('inline', '0.5rem') })`.
 * A child that holds such controls, such as a radio group in a row, shares the
 * gap too. CSS can't tell how an element lays out its children, so the caller
 * names the axis; radioGroup()'s own column needs none.
 */
export function pressGap(axis: 'block' | 'inline', gap: string): Styles {
  let { before, after } = pressEdges(axis, gap)
  let other = axis === 'block' ? 'inline' : 'block'
  let reset = (side: 'start' | 'end') => ({
    [`--press-${other}-${side}`]: 'initial',
    [`--press-clip-${other}-${side}`]: 'initial',
  })
  return {
    [`& > :has(+ ${pressControl}, + * ${pressControl})`]: { ...before, ...reset('end') },
    [`& > :is(${pressControl}, :has(${pressControl})) + *`]: { ...after, ...reset('start') },
  }
}

/**
 * The border of a checked box or radio with keyboard focus in a choice card:
 * it stays the primary color, as in shadcn, while the card draws a ring too.
 */
export const checkedInCard: Styles = {
  ':where([data-slot="field-label"]:has(> [data-slot="field"])) &:where(:focus-visible):checked': {
    borderColor: 'var(--primary)',
  },
}

/** The marks indicator() draws: shadcn's check, radio dot, mixed-state minus, select chevron and switch thumb. */
export type IndicatorMark = 'check' | 'dot' | 'minus' | 'chevron' | 'thumb'

export interface IndicatorOptions {
  /**
   * The state the mark draws, as a selector on the host, such as '&:checked'
   * on a native checkbox, '&[aria-checked="mixed"]' or
   * ':where(input:checked) ~ &' on a sibling of the input. The check, dot and
   * minus show only while it matches, a chevron points up, and a thumb sits
   * at the inline end. A list joins several states. Without it, a check, dot,
   * minus or chevron always shows, and a thumb stays at the start.
   */
  when?: string
  /** The width and height of the mark, or the thumb's diameter. */
  size?: string
  /** The mark's color, which forced colors replace with the text color. Defaults to the host's text color. */
  color?: string
  /**
   * Where the mark sits: in the middle of the host, or at its inline end, as
   * a select's chevron does, or its inline start, as a pager's back arrow
   * does, this far in. A thumb always starts at the inline start.
   */
  place?: 'center' | { inlineEnd: string } | { inlineStart: string }
  /**
   * Which way a chevron points: down, as a select's does, or toward the
   * inline end or start, as a breadcrumb's separator or a pager's arrows do,
   * so it mirrors in right-to-left text. Its state turns it the other way.
   */
  points?: ChevronDirection
}

/** Which way a chevron points: down, or toward the inline end or start of the text. */
export type ChevronDirection = 'down' | 'inline-end' | 'inline-start'

const indicatorPaths: Record<Exclude<IndicatorMark, 'dot' | 'thumb'>, string> = {
  check: 'M20 6 9 17l-5-5',
  minus: 'M5 12h14',
  chevron: 'm6 9 6 6 6-6',
}

const indicatorSizes: Record<IndicatorMark, string> = {
  check: '0.875rem',
  dot: '0.5rem',
  minus: '0.875rem',
  chevron: '1rem',
  thumb: '1rem',
}

/** Lucide's stroke path as a CSS mask, so the mark takes any color the host gives it. */
function strokeMask(path: string): string {
  let svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='${path}'/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") center / contain no-repeat`
}

/** Adds a pseudo-element to every selector of a list, such as '&:checked, &[aria-checked="true"]'. */
function withPseudo(selector: string, pseudo: string): string {
  let parts: string[] = []
  let depth = 0
  let start = 0
  for (let index = 0; index < selector.length; index++) {
    let char = selector[index]
    if (char === '(' || char === '[') depth++
    else if (char === ')' || char === ']') depth--
    else if (char === ',' && depth === 0) {
      parts.push(selector.slice(start, index))
      start = index + 1
    }
  }
  parts.push(selector.slice(start))
  return parts.map((part) => `${part.trim()}${pseudo}`).join(', ')
}

// Forced colors paint every background with the canvas, so there each mark is
// drawn with borders in the text color, which they keep: a check as an L
// turned 45 degrees, a chevron as a V, a minus as a line and a dot or thumb as
// a disc. Each sets every property another mark's would, so the later of two
// marks on one host draws alone.
function forcedMark(mark: IndicatorMark, size: string): Styles {
  let line = `max(2px, calc(${size} / 8))`
  let shape = (width: string, height: string, borderWidth: string, turned: boolean, shift = '0') => ({
    mask: 'none',
    backgroundColor: 'transparent',
    boxSizing: 'border-box',
    width,
    height,
    borderStyle: 'solid',
    borderColor: 'CanvasText',
    borderWidth,
    borderRadius: turned ? 0 : '9999px',
    translate: `0 ${shift}`,
    rotate: turned ? '45deg' : '0deg',
  })
  let scaled = (factor: number) => `calc(${size} * ${factor})`

  if (mark === 'check') return shape(scaled(0.375), scaled(0.625), `0 ${line} ${line} 0`, true, scaled(-0.06))
  if (mark === 'chevron') return shape(scaled(0.45), scaled(0.45), `0 ${line} ${line} 0`, true, scaled(-0.1))
  if (mark === 'minus') return mergeStyles(shape(scaled(0.6), line, `${line} 0 0`, false), { borderRadius: 0 })
  return shape(size, size, `calc(${size} / 2)`, false)
}

/**
 * Draws a status mark on the element it styles, without an icon child: a
 * check, a radio's dot, a mixed state's minus, a select's chevron or a
 * switch's thumb. Merge it into the css() of the host, such as a native
 * checkbox with `appearance: none` or an aria-hidden span beside one, so the
 * caller's control keeps its name, keys and size.
 *
 * The mark is the host's ::after, over its middle, and takes no pointer
 * events. The host gets `position: relative`, which a later style can change
 * to another position. A check, minus or chevron is Lucide's path as a mask,
 * and a dot or thumb a disc, in the host's text color or `color`. In forced
 * colors each mark is drawn with borders in the system's text color, so a
 * selected or mixed state still shows. Several marks on one host each draw
 * only in their own `when`, and the later one wins where two match, as a
 * mixed state's minus over a check.
 */
export function indicator(mark: IndicatorMark, options: IndicatorOptions = {}): Styles {
  let { when, size = indicatorSizes[mark], color = 'currentColor', place = 'center', points = 'down' } = options
  // A chevron and a thumb always show, and their state turns or moves them.
  let moves = mark === 'chevron' || mark === 'thumb'
  let shown = moves || when === undefined ? '&::after' : withPseudo(when, '::after')
  let changed = moves && when !== undefined ? withPseudo(when, '::after') : undefined

  let placed: Styles =
    mark === 'thumb'
      ? { insetInlineStart: 0 }
      : place === 'center'
        ? { insetInline: 0, marginInline: 'auto' }
        : 'inlineStart' in place
          ? { insetInlineStart: place.inlineStart }
          : { insetInlineEnd: place.inlineEnd }
  let drawing: Styles =
    mark === 'dot' || mark === 'thumb'
      ? { mask: 'none', borderRadius: '9999px' }
      : { mask: strokeMask(indicatorPaths[mark]), borderRadius: 0 }
  let box = mergeStyles(
    {
      content: '""',
      position: 'absolute',
      insetBlock: 0,
      marginBlock: 'auto',
      boxSizing: 'border-box',
      width: size,
      height: size,
      border: 0,
      pointerEvents: 'none',
      backgroundColor: color,
    },
    placed,
    drawing,
    // A chevron turns only with its state, never when the text's direction flips it.
    mark === 'thumb'
      ? transition('inset-inline-start')
      : mark === 'chevron' && when !== undefined
        ? transition('rotate')
        : {},
  )

  let drawn = mergeStyles({ position: 'relative' }, nested(shown, box))
  let forced = nested(shown, forcedMark(mark, size))
  if (changed && mark === 'thumb') {
    drawn = mergeStyles(drawn, nested(changed, { insetInlineStart: `calc(100% - ${size})` }))
  } else if (mark === 'chevron' && points !== 'down') {
    let turns = sidewaysChevron(points, size, when)
    drawn = mergeStyles(drawn, turns.drawn)
    forced = mergeStyles(forced, turns.forced)
  } else if (changed) {
    drawn = mergeStyles(drawn, nested(changed, { rotate: '180deg' }))
    forced = mergeStyles(forced, nested(changed, { rotate: '225deg', translate: `0 calc(${size} * 0.1)` }))
  }

  return mergeStyles(drawn, { '@media (forced-colors: active)': forced })
}

/**
 * Turns a chevron toward the inline end or start, the other way in
 * right-to-left text, and half a turn more while its state matches. In forced
 * colors, its border drawing turns the same way and shifts back from its tip,
 * so it stays centered.
 */
function sidewaysChevron(points: Exclude<ChevronDirection, 'down'>, size: string, when?: string) {
  let quarter = points === 'inline-end' ? -90 : 90
  let shift = (sign: number) => `calc(${size} * ${sign * 0.1}) 0`
  // Each turn as the left-to-right angle, its mirror for right-to-left text, and the forced drawing's shift.
  let turn = (angle: number) => ({
    ltr: { rotate: `${angle}deg` },
    rtl: { rotate: `${-angle}deg` },
    forcedLtr: { rotate: `${45 + angle}deg`, translate: shift(angle === -90 || angle === 270 ? -1 : 1) },
    forcedRtl: { rotate: `${45 - angle}deg`, translate: shift(angle === -90 || angle === 270 ? 1 : -1) },
  })
  let at = turn(quarter)
  let drawn: Styles = { '&::after': at.ltr, '&:dir(rtl)::after': at.rtl }
  let forced: Styles = { '&::after': at.forcedLtr, '&:dir(rtl)::after': at.forcedRtl }
  if (when !== undefined) {
    let back = turn(quarter + 180)
    drawn = mergeStyles(drawn, nested(withPseudo(when, '::after'), back.ltr))
    drawn = mergeStyles(drawn, nested(withPseudo(when, ':dir(rtl)::after'), back.rtl))
    forced = mergeStyles(forced, nested(withPseudo(when, '::after'), back.forcedLtr))
    forced = mergeStyles(forced, nested(withPseudo(when, ':dir(rtl)::after'), back.forcedRtl))
  }
  return { drawn, forced }
}

/** Mirrors a directional icon, such as a chevron that points onward, in right-to-left text. */
export const mirrorInRtl: Styles = {
  '&:dir(rtl)': { transform: 'scaleX(-1)' },
}

/** A text direction: left to right or right to left. */
export type Direction = 'ltr' | 'rtl'

/**
 * Reads the direction the browser uses for an element, from its own dir
 * attribute or direction style or those of its ancestors. Call it in the
 * browser, such as in an event handler that maps arrow keys to onward and
 * back. Styles follow the direction without it, through logical properties
 * and :dir().
 */
export function directionOf(element: Element): Direction {
  let view = element.ownerDocument.defaultView
  return view?.getComputedStyle(element).direction === 'rtl' ? 'rtl' : 'ltr'
}

const inStackedField =
  ':where([data-slot="field"]:is([data-orientation="vertical"], [data-orientation="responsive"])) > &'
const inRowField = ':where([data-slot="field"][data-orientation="horizontal"]) > &'
const inResponsiveField = ':where([data-slot="field"][data-orientation="responsive"]) > &'
/**
 * The flex basis of a Field row's text and its control: half the row, less
 * 6px, which leaves room for the field's 8px gap. The two start equal and grow
 * alike, whatever padding the control has, so the controls of several rows
 * line up.
 */
export const fieldRowBasis = 'calc(50% - var(--spacing) * 1.5)'
const controlInRow = { width: 'auto', flex: `1 1 ${fieldRowBasis}`, minWidth: 'min(100%, 8rem)' }

/**
 * Lays a control out when it sits directly in a Field: full width while the
 * field stacks its parts, and in a row, a horizontal field or a responsive
 * one whose field.group() is 28rem wide or more, it shares the row evenly with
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
// Neither is the hidden anchor a portaled popup leaves there, nor the native
// select a running Select or Combobox moves out of sight.
const part = '[data-slot]:not([popover], [hidden], [data-running])'

/**
 * Joins a control to its neighbors when it sits directly in a button group:
 * it drops the corners and the leading border it shares with another part,
 * an input grows into the room a wider group gives it and shrinks on a narrow
 * screen, and a focused part draws its ring above its neighbors. Only parts
 * with a data-slot attribute count as neighbors, and a popup's content, which
 * shows in the top layer, and a hidden element don't. Merge it into the control's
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
