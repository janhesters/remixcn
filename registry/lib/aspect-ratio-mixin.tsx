// RemixCN Aspect Ratio mixin: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css } from 'remix/component'
import type { MixInput, Props } from 'remix/component'

const aspectRatioRule = css({ position: 'relative', aspectRatio: 'var(--ratio)' })

type Style = Props<'div'>['style']

function withRatio(ratio: number, style: Style): Style {
  return typeof style === 'string' ? `--ratio: ${ratio}; ${style}` : { '--ratio': ratio, ...style }
}

// Adds --ratio to the host's own style, so a style the caller sets stays.
const ratioStyle = createMixin<HTMLElement, [ratio: number]>((handle) => (ratio, props) => (
  <handle.element style={withRatio(ratio, (props as Props<'div'>).style)} />
))

/**
 * The aspect-ratio look on the element you render: the native aspect-ratio
 * property read from `--ratio`, which it adds to the element's own style,
 * and data-slot="aspect-ratio". A ratio that isn't a positive number adds no
 * `--ratio`, so the content sizes the box. `aspectRatio()` in
 * `registry/ui/aspect-ratio.tsx` is its public entry.
 */
export function aspectRatioMixin(ratio: number): MixInput<HTMLElement> {
  let look: MixInput<HTMLElement> = [aspectRatioRule, attrs({ 'data-slot': 'aspect-ratio' })]
  return Number.isFinite(ratio) && ratio > 0 ? [...look, ratioStyle(ratio)] : look
}
