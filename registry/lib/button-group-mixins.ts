// RemixCN Button Group mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createElement, createMixin, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { buttonGroupItem, keptRadius, mergeStyles } from '#remixcn/lib/styles.ts'

/** Which way a group lays out its parts, or a separator's line runs. */
export type ButtonGroupOrientation = 'horizontal' | 'vertical'

/** The options of `buttonGroup()`. */
export interface ButtonGroupOptions {
  /** Lays the parts out in a row, the default, or in a column. */
  orientation?: ButtonGroupOrientation
}

/** The options of `buttonGroup.separator()`. */
export interface ButtonGroupSeparatorOptions {
  /** Vertical by default, to divide a row of buttons. Use horizontal in a vertical group. */
  orientation?: ButtonGroupOrientation
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

// The group lays its parts out and never styles them: each part joins its
// neighbors with buttonGroupItem from its own css(), so it can't lose to the
// order in which Remix first renders the rules.
const groupBase = {
  display: 'flex',
  alignItems: 'stretch',
  width: 'fit-content',
  maxWidth: '100%',
  // Nested groups sit apart instead of joining.
  '&:has(> [data-slot="button-group"])': { gap: space(2) },
}

const groupRules: Record<ButtonGroupOrientation, ReturnType<typeof css>> = {
  // A row wraps when it can't fit, so a narrow screen or large text never scrolls sideways.
  horizontal: css(mergeStyles(groupBase, { flexWrap: 'wrap' })),
  vertical: css(mergeStyles(groupBase, { flexDirection: 'column' })),
}

// Only a generic element becomes a group, so a <nav> or <fieldset> keeps its own role.
const generic = new Set(['div', 'span'])

const groupAttributes = createMixin<HTMLElement, [orientation: ButtonGroupOrientation]>((handle, type) => {
  let role = generic.has(type) ? { role: 'group' } : null

  return (orientation) =>
    createElement(handle.element, {
      mix: attrs({ ...role, 'data-slot': 'button-group', 'data-orientation': orientation }),
    })
})

function group({ orientation = 'horizontal' }: ButtonGroupOptions = {}): MixInput<HTMLElement> {
  return [groupRules[orientation], groupAttributes(orientation)]
}

const textRule = css(
  mergeStyles(
    {
      display: 'flex',
      alignItems: 'center',
      gap: space(2),
      margin: 0,
      paddingInline: space(2.5),
      border: '1px solid var(--border)',
      borderRadius: keptRadius('md', 'var(--radius-lg)'),
      backgroundColor: 'var(--muted)',
      boxShadow: 'var(--shadow-xs)',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--text-sm--line-height)',
      fontWeight: 500,
      '& svg': { flexShrink: 0, pointerEvents: 'none', width: '1rem', height: '1rem' },
    },
    buttonGroupItem,
  ),
)

function text(): MixInput<HTMLElement> {
  return [textRule, attrs({ 'data-slot': 'button-group-text' })]
}

// A border, not a background, draws the line, so it stays visible in forced colors.
const separatorRule = css({
  flexShrink: 0,
  alignSelf: 'stretch',
  position: 'relative',
  margin: 0,
  border: 0,
  '&:where([data-orientation="vertical"])': {
    width: 0,
    height: 'auto',
    marginBlock: '1px',
    borderInlineStart: '1px solid var(--input)',
  },
  '&:where([data-orientation="horizontal"])': {
    width: 'auto',
    height: 0,
    marginInline: '1px',
    borderBlockStart: '1px solid var(--input)',
  },
})

function separator({ orientation = 'vertical' }: ButtonGroupSeparatorOptions = {}): MixInput<HTMLElement> {
  return [
    separatorRule,
    attrs({
      role: 'separator',
      'aria-orientation': orientation,
      'data-slot': 'button-group-separator',
      'data-orientation': orientation,
    }),
  ]
}

/**
 * Makes the element you render a button group, such as
 * `<div aria-label="Invoice actions" mix={buttonGroup()}>`, which joins the
 * buttons, inputs and text inside it into one control, in a row or, with
 * `orientation: 'vertical'`, a column. On a `<div>` or `<span>`, it defaults
 * to role="group"; another element, such as a `<nav>` of page links, keeps
 * its own role. It adds data-slot and data-orientation, which its parts join
 * on, and no tab stop and no form, so each part keeps its own focus and form
 * owner. Name it with aria-label or aria-labelledby.
 *
 * `buttonGroup.text()` gives an element the group text look, such as a unit
 * or a native `<label for="amount">` that keeps naming its field.
 * `buttonGroup.separator(options?)` divides two parts, such as the halves of
 * a split button, on an `<hr>`: vertical by default, `orientation:
 * 'horizontal'` in a column. Each returns its look's rule first, so a `css()`
 * made for your element and mixed in after it wins.
 */
export const buttonGroup = Object.assign(group, { text, separator })
