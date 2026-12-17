// RemixCN Separator mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createElement, createMixin, css } from 'remix/component'
import type { MixInput } from 'remix/component'

export type SeparatorOrientation = 'horizontal' | 'vertical'

export interface SeparatorOptions {
  /** A line across, the default, or a line down that divides parts of a row. */
  orientation?: SeparatorOrientation
  /** Hides a line that only decorates with aria-hidden="true", so assistive technology skips it. */
  decorative?: boolean
}

// A border, not a background, draws the line, so it stays visible in forced colors.
const separatorRule = css({
  flexShrink: 0,
  margin: 0,
  border: 0,
  '&:where([data-orientation="horizontal"])': { width: '100%', height: 0, borderBlockStart: '1px solid var(--border)' },
  '&:where([data-orientation="vertical"])': {
    width: 0,
    height: 'auto',
    alignSelf: 'stretch',
    borderInlineStart: '1px solid var(--border)',
  },
})

const separatorSemantics = createMixin<HTMLElement, [orientation: SeparatorOrientation, decorative: boolean]>(
  (handle, type) => (orientation, decorative, props) => {
    let next: Record<string, string> = { 'data-orientation': orientation }
    if (props['data-slot'] === undefined) next['data-slot'] = 'separator'

    if (decorative) {
      if (props['aria-hidden'] === undefined) next['aria-hidden'] = 'true'
    } else {
      // An <hr> is a separator already; any other element needs the role, unless you gave it one.
      let role = props.role ?? (type === 'hr' ? undefined : 'separator')
      if (role !== undefined && props.role === undefined) next.role = role
      let announced = role === 'separator' || (role === undefined && orientation === 'vertical')
      if (announced && props['aria-orientation'] === undefined) next['aria-orientation'] = orientation
    }

    return createElement(handle.element, next)
  },
)

/**
 * Gives the element you render a dividing line, such as `<hr mix={separator()} />`
 * or `<div mix={separator({ orientation: 'vertical' })} />`, with
 * data-slot="separator" and data-orientation. On any element but an `<hr>`,
 * which is a separator already, it adds role="separator" and
 * aria-orientation, as Base UI does. A role you give replaces it, and once the
 * element isn't a separator, such as with `role="none"`, it leaves out
 * aria-orientation. With `decorative`, it renders aria-hidden="true" and no
 * role, for a line that only decorates.
 *
 * It returns the line's rule first, so a `css()` made for your element and
 * mixed in after it wins.
 */
export function separator({
  orientation = 'horizontal',
  decorative = false,
}: SeparatorOptions = {}): MixInput<HTMLElement> {
  return [separatorRule, separatorSemantics(orientation, decorative)]
}
