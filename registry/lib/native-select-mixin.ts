// RemixCN Native Select mixin: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createElement, createMixin, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { ariaStateStrings } from '#remixcn/lib/aria.ts'
import { disabledState, fieldItem, invalidState, keptRadius, mergeStyles, transition } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'

export type NativeSelectSize = 'sm' | 'default'

export interface NativeSelectOptionOptions {
  /** Whether the form starts on this option, shows it without a script and resets to it. False by default. */
  selected?: boolean
}

export interface NativeSelectOptions {
  /** The height: 2rem by default, or 1.75rem. The native size attribute stays yours. */
  size?: NativeSelectSize
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

// A select draws no ::after, so the chevron is two diagonal strokes on its
// own background: Lucide's chevron-down, m6 9 6 6 6-6 on a 24-unit grid, at
// 1rem. Each stroke is the diagonal of a square 8 units wide, as wide as
// Lucide's stroke of 2 units, with a soft edge for anti-aliasing. Gradients
// read the theme's tokens, where an image couldn't.
const unit = 'calc(1rem / 24)'
const chevronInset = space(2.5)
const stroke = (angle: number) =>
  `linear-gradient(${angle}deg, transparent calc(41.16% - 0.4px), var(--muted-foreground) calc(41.16% + 0.4px), var(--muted-foreground) calc(58.84% - 0.4px), transparent calc(58.84% + 0.4px))`
// The falling stroke ends 11 units before the inline end of the 24-unit box, the rising one 5.
const strokeAt = (edge: 'left' | 'right', units: number) => `${edge} calc(${chevronInset} + ${unit} * ${units}) center`

const chevron: Styles = {
  backgroundImage: `${stroke(45)}, ${stroke(135)}`,
  backgroundSize: `calc(${unit} * 8) calc(${unit} * 8)`,
  backgroundRepeat: 'no-repeat',
  backgroundOrigin: 'border-box',
  backgroundPosition: `${strokeAt('right', 11)}, ${strokeAt('right', 5)}`,
  '&:dir(rtl)': { backgroundPosition: `${strokeAt('left', 5)}, ${strokeAt('left', 11)}` },
  // A multiple select, or one with a visible size, is a list box, without a menu to point at.
  '&[multiple], &[size]:not([size="0"], [size="1"])': { backgroundImage: 'none', paddingInlineEnd: space(2.5) },
  // Forced colors drop gradients, so there the browser draws its own arrow in the system's colors.
  '@media (forced-colors: active)': { appearance: 'auto' },
}

// The select's colors read the theme, and light-dark() tints the dark scheme as shadcn's dark: classes do.
const selectRule = css(
  mergeStyles(
    {
      display: 'block',
      width: 'fit-content',
      maxWidth: '100%',
      minWidth: 0,
      minHeight: space(8),
      margin: 0,
      paddingBlock: space(1),
      paddingInlineStart: space(2.5),
      paddingInlineEnd: space(8),
      appearance: 'none',
      border: '1px solid var(--input)',
      borderRadius: keptRadius('md', 'var(--radius-lg)'),
      backgroundColor: 'light-dark(transparent, color-mix(in oklab, var(--input) 30%, transparent))',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--text-sm--line-height)',
      userSelect: 'none',
      '&:where([data-size="sm"])': {
        minHeight: space(7),
        paddingBlock: space(0.5),
        borderRadius: keptRadius('md', 'min(var(--radius-md), 10px)'),
      },
      // A tap leaves no hover behind.
      '@media (hover: hover)': {
        '&:hover:not(:disabled)': {
          backgroundColor: 'light-dark(transparent, color-mix(in oklab, var(--input) 50%, transparent))',
        },
      },
      '&:focus-visible': { borderColor: 'var(--ring)' },
      // Options take the system colors, so the browser's list of them stays readable in either scheme.
      '& option, & optgroup': { backgroundColor: 'Canvas', color: 'CanvasText' },
    },
    chevron,
    transition('color', 'background-color', 'border-color'),
    invalidState,
    disabledState,
    fieldItem,
  ),
)

/**
 * The native select look on the `<select>` you render: shadcn's border,
 * radius, sizes and states, its chevron, data-slot="native-select" and
 * data-size, and boolean aria-* states written as "true" or "false".
 * `nativeSelect()` in `registry/ui/native-select.tsx` is its public entry.
 */
export function nativeSelectMixin({ size = 'default' }: NativeSelectOptions = {}): MixInput<HTMLElement> {
  return [selectRule, attrs({ 'data-slot': 'native-select', 'data-size': size }), ariaStateStrings()]
}

const onServer = typeof document === 'undefined'

const startingChoice = createMixin<HTMLOptionElement, [selected: boolean]>((handle) => (selected) => {
  if (onServer) return selected ? createElement(handle.element, { selected: true }) : handle.element
  handle.queueTask((node) => {
    if (node.defaultSelected !== selected) node.defaultSelected = selected
  })
  return handle.element
})

/**
 * Marks whether an `<option>` is the one its form starts on. The server
 * writes `selected`, so the browser shows, submits and resets to it without
 * a script, on every Remix 3 release. In the browser it changes only the
 * option's reset default, `defaultSelected`, and only when that differs, so
 * hydration keeps a choice made before the script ran, and a later render,
 * such as a refused form's values, moves the reset default with it.
 * `nativeSelect.option()` in `registry/ui/native-select.tsx` is its public
 * entry.
 */
export function nativeSelectOptionMixin({
  selected = false,
}: NativeSelectOptionOptions = {}): MixInput<HTMLOptionElement> {
  return startingChoice(selected)
}
