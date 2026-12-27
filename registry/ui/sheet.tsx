// RemixCN Sheet: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { mergeStyles } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'
import { dialog, dialogSurfaceStyles } from '#remixcn/ui/dialog.tsx'
import type { DialogSurfaceOptions } from '#remixcn/ui/dialog.tsx'

// A Sheet is Dialog's look along an edge of the screen, for content that
// complements the page, such as filters or details. Everything a Dialog
// does, it does: modal or not, controlled or not, nested, with the same
// focus, Escape and outside-press rules, from dialog.Context and its roles.

/** The edge of the screen a sheet slides in from. */
export type SheetSide = 'top' | 'right' | 'bottom' | 'left'

/** The options of `sheet.content()`: its side and the focus options of `dialog.surface()`. */
export interface SheetContentOptions extends DialogSurfaceOptions {
  /** The edge the sheet slides in from (defaults to `right`). Physical, so `right` stays right in right-to-left text. */
  side?: SheetSide
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const border = '1px solid var(--border)'

// The panel scrolls when its content is taller than the screen. A scroll
// region of your own inside it, as in the examples, keeps the header and
// footer in place instead. Its layout stays while it closes: only display and
// the slide belong to [open], which goes as the exit starts.
const panel: Styles = mergeStyles(dialogSurfaceStyles, {
  transitionProperty: 'opacity, translate, display, overlay',
  transitionDuration: 'var(--duration-normal)',
  transitionTimingFunction: 'var(--ease-in-out)',
  position: 'fixed',
  margin: 0,
  padding: 0,
  border: 0,
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  backgroundColor: 'var(--popover)',
  backgroundClip: 'padding-box',
  color: 'var(--popover-foreground)',
  boxShadow: 'var(--shadow-lg)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '--dialog-title-line-height': 'var(--text-base--line-height)',
  // shadcn's sheet overlay fades for 150ms, half as long again as its dialog's.
  '&::backdrop': { transitionDuration: 'var(--duration-fast)', transitionTimingFunction: 'var(--ease-in-out)' },
  flexDirection: 'column',
  gap: space(4),
  '&[open]': { display: 'flex', translate: 'none' },
})

const sideStyles: Record<SheetSide, Styles> = {
  top: {
    inset: '0 0 auto 0',
    width: '100%',
    maxWidth: '100%',
    height: 'auto',
    maxHeight: '100%',
    borderBottom: border,
  },
  right: {
    inset: '0 0 0 auto',
    width: '75%',
    maxWidth: '100%',
    height: '100%',
    maxHeight: '100%',
    borderLeft: border,
    '@media (min-width: 40rem)': { maxWidth: '24rem' },
  },
  bottom: {
    inset: 'auto 0 0 0',
    width: '100%',
    maxWidth: '100%',
    height: 'auto',
    maxHeight: '100%',
    borderTop: border,
  },
  left: {
    inset: '0 auto 0 0',
    width: '75%',
    maxWidth: '100%',
    height: '100%',
    maxHeight: '100%',
    borderRight: border,
    '@media (min-width: 40rem)': { maxWidth: '24rem' },
  },
}

// Where each side starts and ends its slide: 2.5rem past its edge.
const offsets: Record<SheetSide, string> = {
  top: '0 -2.5rem',
  right: '2.5rem 0',
  bottom: '0 2.5rem',
  left: '-2.5rem 0',
}

// One css() rule per side, so the side's position and slide merge with the panel.
const contentRules = Object.fromEntries(
  (Object.keys(sideStyles) as SheetSide[]).map((side) => [
    side,
    css(
      mergeStyles(panel, sideStyles[side], {
        translate: offsets[side],
        '@starting-style': { '&[open]': { translate: offsets[side] } },
      }),
    ),
  ]),
) as Record<SheetSide, ReturnType<typeof css>>

// A mixin gets its arguments, then the host's props, so a call without options gets only the props.
function optionsOf<Options>(args: readonly unknown[]): Options {
  return (args.length > 1 ? (args[0] ?? {}) : {}) as Options
}

const contentRole = createMixin<HTMLDialogElement, [options?: SheetContentOptions]>((handle) => (...args) => {
  let { side = 'right', initialFocus, finalFocus } = optionsOf<SheetContentOptions>(args)
  return (
    <handle.element
      data-side={side}
      mix={[attrs({ 'data-slot': 'sheet-content' }), dialog.surface({ initialFocus, finalFocus })]}
    />
  )
})

/**
 * dialog.surface() with Sheet's look: a native <dialog> along one edge of
 * the screen, over a dimmed page. Put a header with dialog.title() and
 * dialog.description() in it, so the sheet has a name and a description.
 */
function content(options?: SheetContentOptions): MixInput<HTMLDialogElement> {
  return [contentRules[options?.side ?? 'right'], contentRole(options)]
}

// The close button comes last, so Tab reaches it after the content, but it
// shows first in the panel's column and sticks to the top corner while the
// panel scrolls, on the panel's own background, so text doesn't show through.
// Its negative margin takes back the room it would push the header down by:
// its top margin, the 1.75rem of an icon-sm button and the panel's gap. Matching &[data-corner]
// and rendering after dialog.close({ corner: true }) keeps it winning inside
// Remix 3.5's shared @layer rmx as well as pre-3.5 sublayers.
const closeRule = css({
  '&[data-corner]': {
    backgroundColor: 'var(--popover)',
    '@media (hover: hover)': {
      '&:hover:not(:disabled, [aria-disabled="true"])': {
        backgroundColor: 'light-dark(var(--muted), color-mix(in oklab, var(--muted) 50%, var(--popover)))',
      },
    },
    order: -1,
    position: 'sticky',
    insetBlockStart: space(3),
    insetInlineEnd: 'auto',
    zIndex: 1,
    flexShrink: 0,
    alignSelf: 'flex-end',
    marginBlockStart: space(3),
    marginBlockEnd: space(-14),
    marginInlineEnd: space(3),
  },
})

/**
 * Makes your button the sheet's close button in its top end corner, natively
 * too before any script runs. Write it last, with its name, such as
 * `<XIcon label="Close" />`, and give it a look with `button()`.
 */
function close(): MixInput<HTMLButtonElement> {
  return [dialog.close({ corner: true }), closeRule]
}

// The close button sits over the end of the header's first line, so that line's
// element, usually the title, wraps before it. What follows starts below the
// button and takes the whole width, as in shadcn's.
const headerRule = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(0.5),
  padding: space(4),
  color: 'var(--foreground)',
  ':where(:has(> [data-corner]) > & > :first-child)': { maxInlineSize: `calc(100% - ${space(8)})` },
})

// Each styled role returns its rule first, so a css() you mix in after it wins.
const slot = (name: string) =>
  createMixin<HTMLElement>((handle) => () => <handle.element mix={attrs({ 'data-slot': name })} />)
const headerRole = slot('sheet-header')

/** Groups the title and description at the top of the sheet. */
function header(): MixInput<HTMLElement> {
  return [headerRule, headerRole()]
}

const footerRule = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(2),
  marginTop: 'auto',
  padding: space(4),
})

const footerRole = slot('sheet-footer')

/** Holds the sheet's actions at the bottom, or after the content when it scrolls. */
function footer(): MixInput<HTMLElement> {
  return [footerRule, footerRole()]
}

/** Sheet's look mixins, beside Dialog's Context and roles. */
export const sheet = {
  content,
  header,
  footer,
  close,
}
