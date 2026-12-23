// RemixCN Input: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { ariaStateStrings } from '#remixcn/lib/aria.ts'
import {
  buttonGroupItem,
  disabledField,
  fieldItem,
  invalidState,
  keptRadius,
  mergeStyles,
  transition,
} from '#remixcn/lib/styles.ts'

/**
 * The native types input() suits. Checkboxes, radios, ranges and buttons
 * have their own entries, and a hidden input needs no styles.
 */
export type InputType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'search'
  | 'tel'
  | 'url'
  | 'date'
  | 'datetime-local'
  | 'month'
  | 'time'
  | 'week'
  | 'file'
  | 'color'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

// The control's colors read the theme, and light-dark() tints the dark scheme as shadcn's dark: classes do.
const inputRule = css(
  mergeStyles(
    {
      display: 'block',
      width: '100%',
      minWidth: 0,
      minHeight: space(8),
      margin: 0,
      paddingInline: space(2.5),
      // The browser centers the text, so every type fits the minimum height without padding, and larger text grows it.
      paddingBlock: 0,
      // These two start at the top edge instead: a file's button and name, and a color's swatch.
      '&:where([type="file"])': { paddingBlockStart: space(1) },
      '&:where([type="color"])': { paddingBlock: space(1) },
      border: '1px solid var(--input)',
      borderRadius: keptRadius('md', 'var(--radius-lg)'),
      backgroundColor: 'light-dark(transparent, color-mix(in oklab, var(--input) 30%, transparent))',
      // 16px text keeps phones from zooming in on focus; wider screens use the smaller size.
      fontSize: 'var(--text-base)',
      lineHeight: 'var(--text-base--line-height)',
      '@media (min-width: 48rem)': { fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)' },
      '&::placeholder': { color: 'var(--muted-foreground)', opacity: 1 },
      '&::file-selector-button': {
        display: 'inline-flex',
        height: space(6),
        marginInlineEnd: space(1),
        // Firefox sets the button lower on the line, which would push the input past 2rem.
        marginBlockEnd: `calc(${space(1)} * -1)`,
        padding: 0,
        border: 0,
        backgroundColor: 'transparent',
        color: 'var(--foreground)',
        fontSize: 'var(--text-sm)',
        fontWeight: 500,
      },
      '&:focus-visible': { borderColor: 'var(--ring)' },
    },
    transition('color', 'background-color', 'border-color'),
    invalidState,
    disabledField,
    buttonGroupItem,
    fieldItem,
  ),
)

/**
 * Gives the native `<input>` you render shadcn's input look and
 * data-slot="input", such as
 * `<input name="email" type="email" required mix={input()} />`. Every native
 * attribute stays yours: name, type, value or defaultValue, required,
 * readOnly, disabled, autocomplete, list, form and the rest. So the browser
 * validates, autofills, suggests, submits and resets it, also before any
 * script runs. A boolean aria-* state, such as aria-invalid={true}, is
 * written as "true" or "false".
 *
 * It returns the look's rule first, so a `css()` made for your element and
 * mixed in after it wins.
 */
export function input(): MixInput<HTMLElement> {
  return [inputRule, attrs({ 'data-slot': 'input' }), ariaStateStrings()]
}
