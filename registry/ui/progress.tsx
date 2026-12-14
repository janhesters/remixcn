// RemixCN Progress: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { MixInput } from 'remix/component'

import { progressIndicatorMixin, progressMixin } from '#remixcn/lib/progress-mixin.ts'
import type { ProgressOptions } from '#remixcn/lib/progress-mixin.ts'

export type { ProgressOptions, ProgressStatus } from '#remixcn/lib/progress-mixin.ts'

/**
 * Makes the element you render a progress bar and its track, such as
 * `<div aria-label="Upload" mix={progress({ value: 40 })}>`. It renders
 * role="progressbar" with aria-valuemin, aria-valuemax, aria-valuenow,
 * clamped to the range and left out while indeterminate, and aria-valuetext,
 * the value as a percentage, in `format` if you give one, or "indeterminate
 * progress". An aria-valuetext you write yourself, such as "Step 3 of 4",
 * stays. It sets data-indeterminate, data-progressing or data-complete, and
 * `--progress-value`, the value's share of the range, such as 40%.
 *
 * The name is yours: give the bar aria-label, or aria-labelledby that points
 * at a visible label. Put `progress.indicator()` on its one child.
 */
function root(options: ProgressOptions): MixInput<HTMLElement> {
  return progressMixin(options)
}

/**
 * The fill inside the bar, such as `<div mix={progress.indicator()} />`. It
 * is as wide as the bar's `--progress-value`, from the inline start, so it
 * fills from the right in right-to-left text, and a short bar slides along
 * the track while the bar is indeterminate. The status attributes stay on
 * the bar: style the fill by status under it, such as
 * `[data-complete] > [data-slot="progress-indicator"]`.
 */
function indicator(): MixInput<HTMLElement> {
  return progressIndicatorMixin()
}

/**
 * Shows how far a task has come, as a bar on the element you render:
 * `<div aria-label="Upload" mix={progress({ value: 40 })}><div mix={progress.indicator()} /></div>`.
 * A visible label and value are your own text beside it; hide a value that
 * repeats aria-valuetext with aria-hidden="true".
 *
 * Remix orders each `css()` rule by where the page first renders it. A rule
 * made for your element and mixed in after a role first renders after the
 * look's, so it wins, but a rule that another element rendered first loses.
 * To change the bar's color or height for sure, use the style attribute, a
 * rule in `@layer app`, or a token such as `--primary`.
 */
export const progress = Object.assign(root, {
  indicator,
})
