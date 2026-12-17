// RemixCN Alert Dialog: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css, on, ref } from 'remix/component'
import type { MixInput } from 'remix/component'

import { getTabbableElements } from '#remixcn/lib/focus-scope.ts'
import { mergeStyles } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'
import { centeredDialogStyles, dialog, dialogFooterBandStyles } from '#remixcn/ui/dialog.tsx'
import type { DialogSurfaceOptions } from '#remixcn/ui/dialog.tsx'

// An Alert Dialog is Dialog's alertdialog look. `<dialog.Context role="alertdialog">`
// makes it modal, keeps it open on presses outside it and gives the dialog its
// role; Escape and a dialog.close() button cancel, natively too. The action
// is a plain button, as in Base UI: your handler confirms, and your owner
// closes the dialog when the confirmation is done.

/** The width of an alert dialog and how its footer lays out its actions. */
export type AlertDialogSize = 'default' | 'sm'

/** The options of `alertDialog.content()`: its size and the focus options of `dialog.surface()`. */
export interface AlertDialogContentOptions extends DialogSurfaceOptions {
  /** `sm` keeps it narrow at every width and puts the two actions side by side (defaults to `default`). */
  size?: AlertDialogSize
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const sm = '@media (min-width: 40rem)'
const md = '@media (min-width: 48rem)'
const inContent = (size: AlertDialogSize) => `:where([data-slot="alert-dialog-content"][data-size="${size}"])`
const hasMedia = ':has([data-slot="alert-dialog-media"])'

/** Nests styles under a selector or at-rule, which a computed key alone can't type. */
function under(selector: string, styles: Styles): Styles {
  let nested: Styles = {}
  nested[selector] = styles
  return nested
}

// A mixin gets its arguments, then the host's props, so a call without options gets only the props.
function optionsOf<Options>(args: readonly unknown[]): Options {
  return (args.length > 1 ? (args[0] ?? {}) : {}) as Options
}

// shadcn's max-w-xs is 20rem, the whole width of a 320px screen, so it keeps a 1rem margin.
const contentRule = css(
  mergeStyles(centeredDialogStyles, {
    maxWidth: 'min(20rem, calc(100% - 2rem))',
    '--dialog-title-line-height': 'var(--text-base--line-height)',
    ...under(sm, { '&:where([data-size="default"])': { maxWidth: 'min(24rem, calc(100% - 2rem))' } }),
  }),
)

// The answer that changes nothing: the dialog's own first close button, which a look such as button()
// may have given another slot, else its first field or button.
function leastDestructive(element: HTMLDialogElement) {
  let own = `button[command="close"][commandfor="${CSS.escape(element.id)}"]:not([data-corner], :disabled)`
  let cancel = element.querySelector<HTMLElement>(own)
  return cancel ?? element.querySelector<HTMLElement>('[autofocus]') ?? getTabbableElements(element)[0] ?? null
}

const contentRole = createMixin<HTMLDialogElement, [options?: AlertDialogContentOptions]>((handle) => {
  let element: HTMLDialogElement | null = null
  let cancelFirst = () => (element ? leastDestructive(element) : null)

  return (...args) => {
    let { size = 'default', initialFocus, finalFocus } = optionsOf<AlertDialogContentOptions>(args)
    return (
      <handle.element
        data-size={size}
        mix={[
          attrs({ 'data-slot': 'alert-dialog-content' }),
          ref((node) => (element = node)),
          dialog.surface({ initialFocus: initialFocus ?? cancelFirst, finalFocus }),
        ]}
      />
    )
  }
})

/**
 * dialog.surface() with Alert Dialog's look, in the middle of the screen over
 * a dimmed page. Focus starts on its first dialog.close() button, the answer
 * that changes nothing; give that button `autofocus`, so the browser starts
 * there too before any script runs. Put it in `<dialog.Context role="alertdialog">`.
 */
function content(options?: AlertDialogContentOptions): MixInput<HTMLDialogElement> {
  return [contentRule, contentRole(options)]
}

// The title moves beside the media in a wide default alert dialog, and the
// description balances its lines. Neither is a property their own rules set.
const headerRule = css({
  display: 'grid',
  gridTemplateRows: 'auto 1fr',
  placeItems: 'center',
  gap: space(1.5),
  textAlign: 'center',
  '& > [data-slot="dialog-description"]': { textWrap: 'balance', ...under(md, { textWrap: 'pretty' }) },
  ...under(`&${hasMedia}`, { gridTemplateRows: 'auto auto 1fr', columnGap: space(4) }),
  ...under(
    sm,
    mergeStyles(
      under(`${inContent('default')} &`, { placeItems: 'start', textAlign: 'start' }),
      under(`${inContent('default')} &${hasMedia}`, { gridTemplateRows: 'auto 1fr' }),
      under(`${inContent('default')} &${hasMedia} > [data-slot="dialog-title"]`, { gridColumnStart: '2' }),
    ),
  ),
})

// Each styled role returns its rule first, so a css() you mix in after it wins.
const slot = (name: string) =>
  createMixin<HTMLElement>((handle) => () => <handle.element mix={attrs({ 'data-slot': name })} />)
const headerRole = slot('alert-dialog-header')

/** Groups the media, title and description. Centered, and aligned to the start in a wide default alert dialog. */
function header(): MixInput<HTMLElement> {
  return [headerRule, headerRole()]
}

// A column on a narrow screen, with the first action at the bottom. A small
// alert dialog puts both actions side by side, and a row ends at the end from 40rem.
const footerRule = css(
  mergeStyles(dialogFooterBandStyles, {
    display: 'flex',
    flexDirection: 'column-reverse',
    gap: space(2),
    ...under(`${inContent('sm')} &`, { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }),
    ...under(sm, { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-end' }),
  }),
)

const footerRole = slot('alert-dialog-footer')

/** Holds the cancel button and the action, in a muted band along the bottom. */
function footer(): MixInput<HTMLElement> {
  return [footerRule, footerRole()]
}

const mediaRule = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: space(10),
  height: space(10),
  marginBottom: space(2),
  borderRadius: 'var(--radius-md)',
  backgroundColor: 'var(--muted)',
  '& svg': { width: space(6), height: space(6) },
  ...under(sm, under(`${inContent('default')} &`, { gridRow: 'span 2' })),
})

const mediaRole = slot('alert-dialog-media')

/** Your icon or image above the title, or beside it in a wide default alert dialog. */
function media(): MixInput<HTMLElement> {
  return [mediaRule, mediaRole()]
}

/**
 * Makes your button the answer that confirms, as Base UI's plain Button: it
 * runs your click handlers and leaves the alert dialog open, so you decide
 * when it closes. A key held down before it had focus, such as the Enter
 * that opened the dialog, doesn't press it. Give it a look with `button()`.
 */
const action = createMixin<HTMLButtonElement>((handle) => {
  // Whether the key that is down was pressed on this button.
  let pressedHere = false

  return () => (
    <handle.element
      mix={[
        attrs({ 'data-slot': 'alert-dialog-action' }),
        on('keydown', (event) => {
          if (event.key !== 'Enter' && event.key !== ' ') return
          if (!event.repeat) pressedHere = true
          else if (!pressedHere) event.preventDefault()
        }),
        on('keyup', () => void (pressedHere = false)),
        on('blur', () => void (pressedHere = false)),
      ]}
    />
  )
})

/** Alert Dialog's look mixins, beside Dialog's Context and roles. */
export const alertDialog = {
  content,
  header,
  footer,
  media,
  action,
}
