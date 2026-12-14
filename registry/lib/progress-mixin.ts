// RemixCN Progress mixin: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createElement, createMixin, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { mergeStyles, transition } from '#remixcn/lib/styles.ts'

export type ProgressStatus = 'indeterminate' | 'progressing' | 'complete'

export interface ProgressOptions {
  /** The current value. The bar is indeterminate when it is null, or not a finite number. */
  value: number | null
  /** The value at the empty end. 0 by default. */
  min?: number
  /** The value at the full end. 100 by default. */
  max?: number
  /** Formats the value for aria-valuetext with Intl.NumberFormat. Without it, the value reads as a percentage of the range. */
  format?: Intl.NumberFormatOptions
  /** The locale that formats the value. The runtime's locale by default. */
  locale?: Intl.LocalesArgument
}

export interface ProgressMeasure {
  status: ProgressStatus
  /** The value clamped to the range, or null while indeterminate. */
  value: number | null
  /** The value's share of the range, from 0 to 100, or null while indeterminate. */
  percentage: number | null
  /** The text assistive technology reads. */
  text: string
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

/** Works out the status, the clamped value, the fill and the text, as Base UI's Progress root does. */
export function measureProgress({ value, min = 0, max = 100, format, locale }: ProgressOptions): ProgressMeasure {
  if (value === null || !Number.isFinite(value)) {
    return { status: 'indeterminate', value: null, percentage: null, text: 'indeterminate progress' }
  }

  let raw = ((value - min) * 100) / (max - min)
  let percentage = clamp(Number.isNaN(raw) ? 0 : raw, 0, 100)
  let clamped = clamp(value, min, max)
  let text = format
    ? new Intl.NumberFormat(locale, format).format(clamped)
    : new Intl.NumberFormat(locale, { style: 'percent' }).format(percentage / 100)

  return { status: clamped === max ? 'complete' : 'progressing', value: clamped, percentage, text }
}

type StyleProp = string | Record<string, unknown> | undefined

/** Puts the fill's share before the caller's style, in either form, so the caller's own declarations still win. */
function withShare(share: string | undefined, style: StyleProp): StyleProp {
  if (share === undefined) return style
  if (typeof style === 'string') return `--progress-value: ${share}; ${style}`
  return { '--progress-value': share, ...style }
}

const progressValues = createMixin<HTMLElement, [options: ProgressOptions]>((handle) => (options, props) => {
  let own = props as Record<string, unknown>
  let { status, value, percentage, text } = measureProgress(options)

  return createElement(handle.element, {
    role: 'progressbar',
    'aria-valuemin': options.min ?? 0,
    'aria-valuemax': options.max ?? 100,
    'aria-valuenow': value ?? undefined,
    'aria-valuetext': own['aria-valuetext'] ?? text,
    'data-indeterminate': status === 'indeterminate' ? '' : undefined,
    'data-progressing': status === 'progressing' ? '' : undefined,
    'data-complete': status === 'complete' ? '' : undefined,
    style: withShare(percentage === null ? undefined : `${percentage}%`, own.style as StyleProp),
  })
})

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const trackRule = css({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  width: '100%',
  height: space(1),
  overflowX: 'hidden',
  borderRadius: '9999px',
  backgroundColor: 'var(--muted)',
  // Forced colors drop the fill, so a border draws the track.
  '@media (forced-colors: active)': { border: '1px solid CanvasText' },
})

/**
 * The bar behind `progress()`: role="progressbar" with the range, the
 * clamped value, aria-valuetext and one of data-indeterminate,
 * data-progressing or data-complete, the track's look, and the value's
 * share of the range in `--progress-value`, which the indicator reads.
 */
export function progressMixin(options: ProgressOptions): MixInput<HTMLElement> {
  return [trackRule, attrs({ 'data-slot': 'progress' }), progressValues(options)]
}

// The indicator reacts to its bar's status from its own rule, so no rule
// depends on the order in which Remix first renders them.
const indeterminate = ':where([data-indeterminate]) > &'

const indicatorRule = css(
  mergeStyles(
    {
      position: 'relative',
      width: 'var(--progress-value, 0%)',
      height: '100%',
      backgroundColor: 'var(--primary)',
      // A system color, which forced colors keep, so the fill stays visible.
      '@media (forced-colors: active)': { backgroundColor: 'Highlight' },
      // Without a value, a short bar slides along the track from the inline start.
      [indeterminate]: {
        width: '40%',
        animation: 'remixcn-progress-indeterminate 1.5s var(--ease-in-out) infinite',
      },
      '@keyframes remixcn-progress-indeterminate': {
        from: { insetInlineStart: '-40%' },
        to: { insetInlineStart: '100%' },
      },
      // Reduced motion keeps it still: a full, faint bar, while aria-valuetext still says it's indeterminate.
      '@media (prefers-reduced-motion: reduce)': {
        [indeterminate]: { width: '100%', animation: 'none', opacity: 0.4 },
      },
    },
    transition('width'),
  ),
)

/** The fill behind `progress.indicator()`: as wide as its bar's `--progress-value`, sliding while the bar is indeterminate. */
export function progressIndicatorMixin(): MixInput<HTMLElement> {
  return [indicatorRule, attrs({ 'data-slot': 'progress-indicator' })]
}
