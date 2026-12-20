// RemixCN Button: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin, css } from 'remix/component'

import { cx } from '#remixcn/lib/cx.ts'

const buttonCss = css({
  borderRadius: 'var(--radius)',
  background: 'var(--primary)',
  color: 'var(--primary-foreground)',
  paddingInline: '1rem',
})

export interface ButtonOptions {
  variant?: 'default' | 'outline'
}

const buttonLook = createMixin<HTMLElement, [variant: NonNullable<ButtonOptions['variant']>]>(
  (handle) => (variant, props) => (
    <handle.element class={cx(props.class, 'button', variant === 'outline' && 'button-outline')} mix={buttonCss} />
  ),
)

/** Gives the element you render the button look, in the default or outline variant, after its own class names. */
export function button({ variant = 'default' }: ButtonOptions = {}) {
  return buttonLook(variant)
}
