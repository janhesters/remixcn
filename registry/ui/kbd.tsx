// RemixCN Kbd: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { keptRadius } from '#remixcn/lib/styles.ts'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const kbdRule = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: space(1),
  width: 'fit-content',
  minWidth: space(5),
  minHeight: space(5),
  paddingInline: space(1),
  borderRadius: 'var(--radius-sm)',
  backgroundColor: 'var(--muted)',
  color: 'var(--muted-foreground)',
  fontFamily: 'var(--font-sans)',
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--text-xs--line-height)',
  fontWeight: 500,
  // A key is a label, not a target: presses go through to the button around it.
  pointerEvents: 'none',
  userSelect: 'none',
  '& svg': { width: '0.75rem', height: '0.75rem' },
  // Inside a tooltip, which uses the foreground color as its background.
  ':where([data-slot="tooltip-content"]) &': {
    backgroundColor:
      'light-dark(color-mix(in oklab, var(--background) 20%, transparent), color-mix(in oklab, var(--background) 10%, transparent))',
    color: 'var(--background)',
  },
  // In an input group's addon, a key's corners follow the field's, 5px less than its own.
  ':where([data-slot="input-group-addon"]) > &': { borderRadius: keptRadius('sm', 'calc(var(--radius) - 5px)') },
  // Forced colors drop the background, so a border keeps the key's outline.
  '@media (forced-colors: active)': { border: '1px solid' },
})

// A kbd takes the browser's monospace font at a smaller size. As Tailwind's reset
// does for shadcn, the group takes the theme's mono font at the text's size, so a
// separator such as + between its keys keeps the size of the sentence.
const kbdGroupRule = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: space(1),
  fontFamily: 'var(--font-mono)',
  fontSize: '1em',
})

/**
 * Gives the outer `<kbd>` of a key combination, such as Ctrl + B, the group's
 * layout and data-slot="kbd-group": HTML marks up a combination as kbd
 * elements inside a kbd.
 */
function group(): MixInput<HTMLElement> {
  return [kbdGroupRule, attrs({ 'data-slot': 'kbd-group' })]
}

/**
 * Gives the native `<kbd>` you render shadcn's key look and data-slot="kbd",
 * such as `<kbd mix={kbd()}>Esc</kbd>`. Group the keys of a combination in an
 * outer kbd with `kbd.group()`:
 * `<kbd mix={kbd.group()}><kbd mix={kbd()}>Ctrl</kbd><span>+</span><kbd mix={kbd()}>B</kbd></kbd>`.
 *
 * It returns the look's rule first, so a `css()` made for your element and
 * mixed in after it wins.
 */
export function kbd(): MixInput<HTMLElement> {
  return [kbdRule, attrs({ 'data-slot': 'kbd' })]
}

kbd.group = group
