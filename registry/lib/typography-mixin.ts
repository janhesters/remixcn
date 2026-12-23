// RemixCN Typography mixin: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { keptRadius } from '#remixcn/lib/styles.ts'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: string) => ({ fontSize: `var(--text-${size})`, lineHeight: `var(--text-${size}--line-height)` })

// The native elements inside the scope that match, but no component part,
// which marks itself with data-slot, and nothing inside one, so a Code Block
// or a Card in the text keeps its own styles. A scope inside the scope isn't
// such a part: it styles its own text with the same rule.
const inText = <Selector extends string>(selector: Selector) =>
  `& :is(${selector}):not([data-slot], & [data-slot]:not(&) *)` as const

// Headings keep clear of a sticky header when a link scrolls to them.
const heading = { margin: 0, scrollMarginBlockStart: space(20), letterSpacing: '-0.025em', textWrap: 'balance' }
const cell = {
  paddingInline: space(4),
  paddingBlock: space(2),
  border: '1px solid var(--border)',
  textAlign: 'start',
  '&:where([data-align="center"])': { textAlign: 'center' },
  '&:where([data-align="end"])': { textAlign: 'end' },
}

// One rule for the whole scope, so every element's styles resolve by
// specificity inside it, never by which rule a page renders first: a lead is
// a paragraph too, and keeps a paragraph's space above it.
const typographyRule = css({
  [inText('h1')]: { ...heading, ...text('4xl'), fontWeight: 800 },
  [inText('h2')]: {
    ...heading,
    ...text('3xl'),
    fontWeight: 600,
    marginBlockStart: space(10),
    paddingBlockEnd: space(2),
    borderBlockEnd: '1px solid var(--border)',
    '&:first-child': { marginBlockStart: 0 },
  },
  [inText('h3')]: { ...heading, ...text('2xl'), fontWeight: 600, marginBlockStart: space(8) },
  [inText('h4')]: { ...heading, ...text('xl'), fontWeight: 600 },
  [inText('p')]: { margin: 0, lineHeight: space(7), '&:not(:first-child)': { marginBlockStart: space(6) } },
  [inText('[data-variant="lead"]')]: { ...text('xl'), color: 'var(--muted-foreground)' },
  [inText('[data-variant="large"]')]: { ...text('lg'), fontWeight: 600 },
  [inText('small')]: { fontSize: 'var(--text-sm)', lineHeight: 1, fontWeight: 500 },
  [inText('[data-variant="muted"]')]: { ...text('sm'), color: 'var(--muted-foreground)' },
  [inText('a')]: { color: 'var(--primary)', fontWeight: 500, textDecoration: 'underline', textUnderlineOffset: '4px' },
  [inText('blockquote')]: {
    marginBlock: `${space(6)} 0`,
    marginInline: 0,
    paddingInlineStart: space(6),
    borderInlineStart: '2px solid var(--border)',
    fontStyle: 'italic',
  },
  [inText('ul, ol')]: {
    marginBlock: space(6),
    marginInline: `${space(6)} 0`,
    padding: 0,
    listStyleType: 'disc',
  },
  [inText('ol')]: { listStyleType: 'decimal' },
  [inText(':is(ul, ol) > li')]: { marginBlockStart: space(2) },
  // Code in running text, but not a <pre>'s block of code.
  [inText(':not(pre) > code')]: {
    position: 'relative',
    paddingInline: '0.3rem',
    paddingBlock: '0.2rem',
    // Tailwind's plain `rounded`, which stays 4px whatever --radius is.
    borderRadius: keptRadius('sm', '0.25rem'),
    backgroundColor: 'var(--muted)',
    fontFamily: 'var(--font-mono)',
    ...text('sm'),
    fontWeight: 600,
    // A long name, such as a package path, breaks at 320px with text at 200% rather than widen the page.
    overflowWrap: 'anywhere',
  },
  // A wide table scrolls sideways inside a region instead of the page. The
  // region needs tabindex="0" and a name, so a keyboard can scroll it.
  [inText('[role="region"]')]: { marginBlock: space(6), width: '100%', overflowX: 'auto' },
  [inText('table')]: { width: '100%', borderCollapse: 'collapse' },
  [inText('caption')]: {
    ...text('sm'),
    paddingBlockEnd: space(2),
    color: 'var(--muted-foreground)',
    textAlign: 'start',
  },
  [inText('tr')]: {
    margin: 0,
    padding: 0,
    borderBlockStart: '1px solid var(--border)',
    '&:nth-child(even)': { backgroundColor: 'var(--muted)' },
  },
  [inText('th')]: { ...cell, fontWeight: 700 },
  [inText('td')]: cell,
})

/**
 * The scope behind the Typography recipe's typography(): shadcn's styles for
 * the native elements of long-form text inside the element you render, and
 * data-slot="typography" unless you set your own.
 */
export function typographyMixin(): MixInput<HTMLElement> {
  return [typographyRule, attrs({ 'data-slot': 'typography' })]
}
