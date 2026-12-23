// RemixCN Input Group mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css, on } from 'remix/component'
import type { MixInput } from 'remix/component'

import {
  buttonGroupItem,
  disabledFill,
  fieldItem,
  focusRing,
  invalidLook,
  keptRadius,
  mergeStyles,
  moreContrast,
  transition,
} from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import type { ButtonOptions, ButtonSize, ButtonVariant } from '#remixcn/ui/button.tsx'
import { input } from '#remixcn/ui/input.tsx'

// The group draws one box around the native input or textarea you render and
// the addons beside it. The control keeps its own element, events, refs and
// form value: the group adds no form, no tab stop and no second control. The
// control drops its border and ring, and the group draws them while the
// control is focused or invalid. Each part lays itself out from its own rule,
// reacting to the group around it, so no rule order decides the look.

/** Where `inputGroup.addon()` sits beside or around the control. */
export type InputGroupAddonAlign = 'inline-start' | 'inline-end' | 'block-start' | 'block-end'
/** The sizes of `inputGroup.button()`. */
export type InputGroupButtonSize = 'xs' | 'sm' | 'icon-xs' | 'icon-sm'

/** Options of `inputGroup.addon()`. */
export interface InputGroupAddonOptions {
  /**
   * Where the addon sits: at the start of the line by default, at its end,
   * or above or below the control. Only the look moves: keyboard focus and
   * screen readers follow the order you write the parts in.
   */
  align?: InputGroupAddonAlign
}

/** Options of `inputGroup.button()`: button()'s, with the group's sizes. */
export interface InputGroupButtonOptions extends Omit<ButtonOptions, 'size'> {
  /** Extra small by default. The icon sizes make a square for an icon without text. */
  size?: InputGroupButtonSize
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const control = '[data-slot="input-group-control"]'
const groupSlot = '[data-slot="input-group"]'
const hasAddon = <A extends InputGroupAddonAlign>(align: A) =>
  `:where([data-slot="input-group"]:has(> [data-align="${align}"])) > &` as const

const groupRule = css(
  mergeStyles(
    {
      position: 'relative',
      display: 'flex',
      // A line too narrow for the addons and a usable control wraps inside
      // the box, so a narrow screen or large text never scrolls sideways.
      flexWrap: 'wrap',
      alignItems: 'center',
      width: '100%',
      minWidth: 0,
      minHeight: space(8),
      border: '1px solid var(--input)',
      borderRadius: keptRadius('md', 'var(--radius-lg)'),
      backgroundColor: 'light-dark(transparent, color-mix(in oklab, var(--input) 30%, transparent))',
      // An addon above or below the control stacks the parts.
      '&:has(> [data-align="block-start"], > [data-align="block-end"])': {
        flexDirection: 'column',
        flexWrap: 'nowrap',
        alignItems: 'stretch',
      },
      [`&:has(${control}:focus-visible)`]: { borderColor: 'var(--ring)' },
      // A caller marks any part invalid, usually the control.
      '&:has([data-slot][aria-invalid="true"])': { ...invalidLook, borderColor: 'var(--destructive)' },
      [`&:has([data-slot][aria-invalid="true"]):has(${control}:focus-visible)`]: { outlineColor: 'var(--destructive)' },
      // A disabled control dims and fills the whole box, addons included.
      [`&:has(${control}:disabled)`]: { opacity: 0.5, backgroundColor: disabledFill },
      // In a button group, the group grows into the room the row gives it, from 8rem so the row
      // wraps only on a narrow screen, and draws its ring above its neighbors.
      ':where([data-slot="button-group"]) > &': { flex: '1 1 8rem', width: 'auto' },
      [`:where([data-slot="button-group"]) > &:has(${control}:focus-visible)`]: { zIndex: 1 },
    },
    focusRing(`&:has(${control}:focus-visible)`),
    transition('color', 'background-color', 'border-color'),
    buttonGroupItem,
    fieldItem,
  ),
)

const addonBase: Styles = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: space(2),
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  fontWeight: 500,
  // A press on the addon focuses the control, as a press on the control's own box would.
  cursor: 'text',
  userSelect: 'none',
  '& > svg': { flexShrink: 0, width: '1rem', height: '1rem' },
  // data-disabled on the group dims the addons. A disabled control dims the whole group already,
  // so a group with both dims them once.
  [`:where(${groupSlot}[data-disabled="true"]:not(:has(${control}:disabled))) > &`]: { opacity: 0.5 },
}

// An addon on the line takes presses 0.375rem above and below what it holds, as
// in shadcn, whose group has a fixed height. The group here grows with its text
// instead, so a negative margin keeps that room from making it taller.
const addonOnLine: Styles = {
  paddingBlock: space(1.5),
  marginBlock: space(-0.75),
  '&:has(> :is([data-size="sm"], [data-size="icon-sm"]))': { marginBlock: space(-1.75) },
}

// order moves an addon to its side of the line; the CSS order values are shadcn's order-first and order-last.
const addonAligns: Record<InputGroupAddonAlign, Styles> = {
  // shadcn pulls an addon with a button or key toward the edge with a
  // negative margin, which lets its box reach past the group's border when it
  // ends a wrapped line. A smaller padding puts the button in the same place.
  'inline-start': {
    ...addonOnLine,
    order: '-9999',
    paddingInlineStart: space(2),
    '&:has(> button)': { paddingInlineStart: `calc(${space(2)} - 0.3rem)` },
    '&:has(> kbd)': { paddingInlineStart: `calc(${space(2)} - 0.15rem)` },
  },
  'inline-end': {
    ...addonOnLine,
    order: '9999',
    paddingInlineEnd: space(2),
    '&:has(> button)': { paddingInlineEnd: `calc(${space(2)} - 0.3rem)` },
    '&:has(> kbd)': { paddingInlineEnd: `calc(${space(2)} - 0.15rem)` },
  },
  'block-start': {
    order: '-9999',
    justifyContent: 'flex-start',
    flexWrap: 'wrap',
    width: '100%',
    paddingInline: space(2.5),
    paddingBlockStart: space(2),
    paddingBlockEnd: space(1.5),
  },
  'block-end': {
    order: '9999',
    justifyContent: 'flex-start',
    flexWrap: 'wrap',
    width: '100%',
    paddingInline: space(2.5),
    paddingBlockStart: space(1.5),
    paddingBlockEnd: space(2),
  },
}

const addonRules = Object.fromEntries(
  Object.entries(addonAligns).map(([align, styles]) => [align, css(mergeStyles(addonBase, styles))]),
) as Record<InputGroupAddonAlign, ReturnType<typeof css>>

// Elements that take a press themselves, so a press on them keeps its own meaning.
const interactive = 'a[href], button, input, select, textarea, label, summary, [contenteditable], [tabindex]'

const focusControl = on<HTMLElement, 'click'>('click', (event) => {
  if (event.defaultPrevented) return
  let box = event.currentTarget
  let target = event.target instanceof Element ? event.target.closest(interactive) : null
  if (target && box.contains(target)) return
  box.querySelector<HTMLElement>(control)?.focus()
})

function group(): MixInput<HTMLElement> {
  return [groupRule, attrs({ role: 'group', 'data-slot': 'input-group' }), focusControl]
}

function addon({ align = 'inline-start' }: InputGroupAddonOptions = {}): MixInput<HTMLElement> {
  return [addonRules[align], attrs({ role: 'group', 'data-slot': 'input-group-addon', 'data-align': align })]
}

const textRule = css({
  display: 'flex',
  alignItems: 'center',
  gap: space(2),
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& svg': { flexShrink: 0, width: '1rem', height: '1rem', pointerEvents: 'none' },
})

function text(): MixInput<HTMLElement> {
  return [textRule, attrs({ 'data-slot': 'input-group-text' })]
}

const buttonSizes: Record<InputGroupButtonSize, Styles> = {
  xs: {
    gap: space(1),
    // With text-sm's line, this keeps the button at its 1.5rem.
    paddingBlock: '1px',
    paddingInline: space(1.5),
    borderRadius: keptRadius('sm', 'calc(var(--radius) - 3px)'),
    '& > svg': { width: '0.875rem', height: '0.875rem' },
  },
  sm: {},
  'icon-xs': {
    borderRadius: keptRadius('sm', 'calc(var(--radius) - 3px)'),
    padding: 0,
    '& svg': { width: '1rem', height: '1rem' },
  },
  'icon-sm': { padding: 0 },
}

const buttonBase: Styles = {
  gap: space(2),
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  boxShadow: 'none',
}

// Button makes the rule of a variant and size the first time it renders them,
// and a later rule wins. One override rule for every group button could
// render before a new variant's and lose to it, so each variant and size gets
// its own, keyed by the button's attributes, which renders right after
// Button's rule for them.
const buttonRules = new Map<string, ReturnType<typeof css>>()

function buttonRule(variant: ButtonVariant, size: InputGroupButtonSize) {
  let key = `${variant} ${size}`
  let rule = buttonRules.get(key)
  if (!rule) {
    let styles: Styles = {}
    styles[`&:where([data-variant="${variant}"][data-size="${size}"])`] = mergeStyles(
      buttonBase,
      // An outline button takes the addon's muted text, as shadcn's does. The
      // stronger --input tint would drop it below 4.5:1 in dark mode.
      variant === 'outline' ? moreContrast({ color: 'var(--foreground)' }) : {},
      buttonSizes[size],
    )
    rule = css(styles)
    buttonRules.set(key, rule)
  }
  return rule
}

const buttonSizeOf: Record<InputGroupButtonSize, ButtonSize> = {
  xs: 'xs',
  sm: 'default',
  'icon-xs': 'icon-xs',
  'icon-sm': 'icon',
}

function groupButton({
  variant = 'ghost',
  size = 'xs',
  focusableWhenDisabled,
}: InputGroupButtonOptions = {}): MixInput<HTMLElement> {
  return [
    attrs({ 'data-size': size }),
    button({ variant, size: buttonSizeOf[size], focusableWhenDisabled }),
    buttonRule(variant, size),
  ]
}

// Above or below an addon, an input is as tall as its text and its padding.
const stackedInput: Styles = { height: space(8), minHeight: 'auto', marginBlock: 0 }

// The control drops its own box: the group draws the border, the background
// and the ring. A textarea keeps Textarea's height and padding, and grows
// with its text where the browser supports field-sizing.
const controlRule = css({
  flex: '1 1 0%',
  borderWidth: 0,
  borderRadius: 0,
  backgroundColor: 'transparent',
  boxShadow: 'none',
  '&:focus-visible': { outline: 'none' },
  '&[aria-invalid="true"]': { boxShadow: 'none' },
  '&:where(input)': {
    // As tall as the whole group, as in shadcn: the margin lays the input over the group's border.
    minHeight: space(8),
    marginBlock: '-1px',
    // The input keeps room to type in, and moves to its own line before it gets narrower.
    minWidth: 'min(100%, 4rem)',
    [hasAddon('inline-start')]: { paddingInlineStart: space(1.5) },
    [hasAddon('inline-end')]: { paddingInlineEnd: space(1.5) },
    // Each side by its own name: a browser that writes the rule back as text, as hydration
    // reads it, loses the start of a paddingBlock whose end another line sets.
    [hasAddon('block-start')]: { ...stackedInput, paddingBlockStart: space(1), paddingBlockEnd: space(3) },
    [hasAddon('block-end')]: { ...stackedInput, paddingBlockStart: space(3), paddingBlockEnd: space(1) },
  },
  '&:where(textarea)': {
    minHeight: space(16),
    paddingBlock: space(2),
    fieldSizing: 'content',
    resize: 'none',
    '&:disabled': { cursor: 'not-allowed' },
  },
})

function controlPart(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'input-group-control' }), input(), controlRule]
}

/**
 * Makes the element you render an input group, such as
 * `<div mix={inputGroup()}>`: one box around a native input or textarea and
 * the addons beside it, which draws the focus ring and the invalid border
 * while the control is focused or invalid. It defaults to role="group" and
 * adds no tab stop and no form, so the control keeps its own focus, events
 * and form value. Once it runs in the browser inside your client entry, a
 * press on the group or an addon, but not on a button, link or other control
 * in it, focuses the control; call preventDefault() in a click listener on
 * the part you press to keep focus where it is. A disabled control dims and
 * fills the whole group, and data-disabled="true" on the group dims the
 * addons while the control stays enabled. Name the group with aria-label or
 * aria-labelledby when the control's label doesn't cover it.
 *
 * `inputGroup.control()` gives the native `<input>` or `<textarea>` input()'s
 * look without its own box; every native attribute stays yours.
 * `inputGroup.addon(options?)` shows icons, text, keys or buttons beside the
 * control, with role="group" by default, at the line's `inline-start`, the
 * default `align`, or `inline-end`, or above or below the control with
 * `block-start` or `block-end`. Only the look moves: focus and screen readers
 * follow the order you write the parts in. Hide addon text that repeats the
 * control's label with aria-hidden, or name the addon. `inputGroup.text()`
 * gives a prefix, a unit or a count the addon's muted look.
 * `inputGroup.button(options?)` gives a native `<button>` button()'s look,
 * ghost and extra small by default, with type="button"; its options are
 * `variant`, `size` (`xs`, `sm`, `icon-xs` or `icon-sm`) and
 * `focusableWhenDisabled`.
 *
 * Each returns its look's rule first, so a `css()` made for your element and
 * mixed in after it wins.
 */
export const inputGroup = Object.assign(group, {
  addon,
  text,
  control: controlPart,
  button: groupButton,
})
