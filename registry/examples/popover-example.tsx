// RemixCN Popover examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { label } from '#remixcn/ui/label.tsx'
import { onPopoverOpenChange, popover } from '#remixcn/ui/popover.tsx'
import type { PopoverOpenChangeReason } from '#remixcn/ui/popover.tsx'

// Each example is a client entry, so its popovers run in the browser. Until
// then, and without JavaScript, a trigger opens its popover natively.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })
const stackStyles = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  justifyItems: 'start',
  gap: space(2),
})
const hintStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})
const width = (rem: number) => css({ width: `${rem}rem` })
const narrowStyles = width(10)
const textStyles = css({ margin: 0 })

const demoGrid = (steps: number) => css({ display: 'grid', gap: space(steps) })
const demoHeader = css({ gap: space(2) })
const demoTitle = css({ lineHeight: 1 })
const demoRow = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  alignItems: 'center',
  gap: space(4),
})
const demoInput = css({ gridColumn: 'span 2', height: space(8) })

/** A popover with the dimensions of a layer, each in a field. */
export const PopoverDemo = clientEntry(import.meta.url, function PopoverDemo(handle: Handle) {
  let fields = [
    ['width', 'Width', '100%'],
    ['max-width', 'Max. width', '300px'],
    ['height', 'Height', '25px'],
    ['max-height', 'Max. height', 'none'],
  ] as const

  return () => (
    <popover.Context>
      <button mix={[button({ variant: 'outline' }), popover.trigger()]}>Open popover</button>
      <popover.Portal>
        <div mix={[popover.content(), width(20)]}>
          <div mix={demoGrid(4)}>
            <div mix={[popover.header(), demoHeader]}>
              <h2 mix={[popover.title(), demoTitle]}>Dimensions</h2>
              <p mix={popover.description()}>Set the dimensions for the layer.</p>
            </div>
            <div mix={demoGrid(2)}>
              {fields.map(([name, title, value]) => (
                <div key={name} mix={demoRow}>
                  <label for={`${handle.id}-${name}`} mix={label()}>
                    {title}
                  </label>
                  <input id={`${handle.id}-${name}`} defaultValue={value} mix={[input(), demoInput]} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </popover.Portal>
    </popover.Context>
  )
})

const fitStyles = css({ width: 'fit-content' })

/** A simple popover with a header, title, and description. */
export const PopoverBasic = clientEntry(import.meta.url, function PopoverBasic() {
  return () => (
    <popover.Context>
      <button mix={[button({ variant: 'outline' }), fitStyles, popover.trigger()]}>Open Popover</button>
      <popover.Portal>
        <div mix={popover.content({ align: 'start' })}>
          <div mix={popover.header()}>
            <h2 mix={popover.title()}>Dimensions</h2>
            <p mix={popover.description()}>Set the dimensions for the layer.</p>
          </div>
        </div>
      </popover.Portal>
    </popover.Context>
  )
})

const alignRowStyles = css({ display: 'flex', flexWrap: 'wrap', gap: space(6) })

/** The `align` prop aligns the popover to the start, center or end of its trigger. */
export const PopoverAlignments = clientEntry(import.meta.url, function PopoverAlignments() {
  return () => (
    <div mix={alignRowStyles}>
      {(['start', 'center', 'end'] as const).map((align) => (
        <popover.Context key={align}>
          <button mix={[button({ variant: 'outline', size: 'sm' }), popover.trigger()]}>
            {align[0].toUpperCase() + align.slice(1)}
          </button>
          <popover.Portal>
            <div mix={[popover.content({ align }), narrowStyles]}>Aligned to {align}</div>
          </popover.Portal>
        </popover.Context>
      ))}
    </div>
  )
})

const formGroupStyles = css({ gap: space(4) })
// The reference's 16rem popover fits each label and its input on one row: the
// label asks for half the row and the input for all of it, and both shrink in
// proportion, so the label takes about a third. A Field row would wrap its
// parts onto lines of their own below 8rem, so this row keeps them on one, and
// each one-word label stays as wide as its word, also with text at 200%.
const oneRowStyles = css({ flexWrap: 'nowrap' })
const halfStyles = css({ flex: '0 1 50%', minWidth: 'max-content' })
const rowInputStyles = css({ flex: '0 1 100%', minWidth: 0 })

/**
 * A popover with form fields inside. They keep what you type while it's
 * closed, because the popover stays in the document.
 */
export const PopoverWithForm = clientEntry(import.meta.url, function PopoverWithForm(handle: Handle) {
  return () => (
    <popover.Context>
      <button mix={[button({ variant: 'outline' }), popover.trigger()]}>Open Popover</button>
      <popover.Portal>
        <div mix={[popover.content({ align: 'start' }), width(16)]}>
          <div mix={popover.header()}>
            <h2 mix={popover.title()}>Dimensions</h2>
            <p mix={popover.description()}>Set the dimensions for the layer.</p>
          </div>
          <div mix={[field.group(), formGroupStyles]}>
            <div mix={[field({ orientation: 'horizontal' }), oneRowStyles]}>
              <label for={`${handle.id}-width`} mix={[field.label(), halfStyles]}>
                Width
              </label>
              <input id={`${handle.id}-width`} mix={[input(), rowInputStyles]} defaultValue="100%" />
            </div>
            <div mix={[field({ orientation: 'horizontal' }), oneRowStyles]}>
              <label for={`${handle.id}-height`} mix={[field.label(), halfStyles]}>
                Height
              </label>
              <input id={`${handle.id}-height`} mix={[input(), rowInputStyles]} defaultValue="25px" />
            </div>
          </div>
        </div>
      </popover.Portal>
    </popover.Context>
  )
})

const centeredRowStyles = css({ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: space(2) })
const rowsStyles = css({ display: 'grid', gap: space(4) })

const sideRows = [
  ['left', 'top', 'bottom', 'right'],
  ['inline-start', 'inline-end'],
] as const

/** In right-to-left text, inline start is on the right and inline end on the left. */
export const PopoverRtl = clientEntry(
  import.meta.url,
  function PopoverRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        title: 'الأبعاد',
        description: 'تعيين الأبعاد للطبقة.',
        'inline-start': 'بداية السطر',
        left: 'يسار',
        top: 'أعلى',
        bottom: 'أسفل',
        right: 'يمين',
        'inline-end': 'نهاية السطر',
      },
      he: {
        title: 'מימדים',
        description: 'הגדר את המימדים לשכבה.',
        'inline-start': 'תחילת השורה',
        left: 'שמאל',
        top: 'למעלה',
        bottom: 'למטה',
        right: 'ימין',
        'inline-end': 'סוף השורה',
      },
      en: {
        title: 'Dimensions',
        description: 'Set the dimensions for the layer.',
        'inline-start': 'Inline Start',
        left: 'Left',
        top: 'Top',
        bottom: 'Bottom',
        right: 'Right',
        'inline-end': 'Inline End',
      },
    }

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]

      return (
        <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={rowsStyles}>
          {sideRows.map((row) => (
            <div key={row.join()} mix={centeredRowStyles}>
              {row.map((side) => (
                <popover.Context key={side}>
                  <button mix={[button({ variant: 'outline' }), popover.trigger()]}>{text[side]}</button>
                  <popover.Portal>
                    <div mix={popover.content({ side })}>
                      <div mix={popover.header()}>
                        <h2 mix={popover.title()}>{text.title}</h2>
                        <p mix={popover.description()}>{text.description}</p>
                      </div>
                    </div>
                  </popover.Portal>
                </popover.Context>
              ))}
            </div>
          ))}
        </div>
      )
    }
  },
)

const sides = [
  ['inline-start', 'left', 'top'],
  ['bottom', 'right', 'inline-end'],
] as const

/** Every side, in left-to-right text. Inline start and end follow the text direction. */
export const PopoverSides = clientEntry(import.meta.url, function PopoverSides() {
  return () => (
    <div mix={stackStyles}>
      {sides.map((row) => (
        <div key={row.join()} mix={rowStyles}>
          {row.map((side) => (
            <popover.Context key={side}>
              <button mix={[button({ variant: 'outline' }), popover.trigger()]}>{side.replace('-', ' ')}</button>
              <popover.Portal>
                <div mix={[popover.content({ side }), narrowStyles]}>
                  <p mix={textStyles}>Popover on {side.replace('-', ' ')}</p>
                </div>
              </popover.Portal>
            </popover.Context>
          ))}
        </div>
      ))}
    </div>
  )
})

const actionsStyles = css({ display: 'flex', justifyContent: 'flex-end', gap: space(2) })

/**
 * Opens when the pointer rests on its trigger for `delay`, stays open while
 * the pointer moves into it, and closes `closeDelay` after the pointer has
 * left both. Hover leaves focus where it is; a click or Enter opens it as
 * usual, and keeps one that hover opened.
 */
export const PopoverOpenOnHover = clientEntry(import.meta.url, function PopoverOpenOnHover() {
  return () => (
    <popover.Context>
      <button
        mix={[button({ variant: 'outline' }), popover.trigger({ openOnHover: true, delay: 200, closeDelay: 150 })]}
      >
        Acme Labs
      </button>
      <popover.Portal>
        <div mix={popover.content({ align: 'start' })}>
          <div mix={popover.header()}>
            <h2 mix={popover.title()}>Acme Labs</h2>
            <p mix={popover.description()}>2 open invoices, 1 overdue. Last paid on 12 November.</p>
          </div>
          <a href="#acme-invoices" mix={button({ variant: 'outline', size: 'sm' })}>
            View invoices
          </a>
        </div>
      </popover.Portal>
    </popover.Context>
  )
})

const reasonText: Record<PopoverOpenChangeReason, string> = {
  'trigger-press': 'the trigger',
  'trigger-hover': 'hovering the trigger',
  'trigger-focus': 'focusing the trigger',
  'close-press': 'the close button',
  'escape-key': 'Escape',
  'outside-press': 'a press outside',
  'focus-out': 'focus leaving it',
  'parent-dismissed': 'its parent closing',
  'trigger-removed': 'its trigger going away',
  none: 'something else',
}

/**
 * A popover you control: its open prop follows your state, which the
 * open-change event updates, and another button opens it too.
 */
export const PopoverControlled = clientEntry(import.meta.url, function PopoverControlled(handle: Handle) {
  let open = false
  let last = ''

  return () => (
    <div mix={stackStyles}>
      <div mix={rowStyles}>
        <popover.Context open={open}>
          <button mix={[button({ variant: 'outline' }), popover.trigger()]}>Overdue invoices</button>
          <popover.Portal>
            <div
              mix={[
                popover.content({ align: 'start' }),
                onPopoverOpenChange((event) => {
                  open = event.open
                  last = `${event.open ? 'Opened' : 'Closed'} by ${reasonText[event.reason]}.`
                  void handle.update()
                }),
              ]}
            >
              <div mix={popover.header()}>
                <h2 mix={popover.title()}>3 overdue invoices</h2>
                <p mix={popover.description()}>INV-0042, INV-0047 and INV-0051 are past due.</p>
              </div>
              <button mix={[button({ variant: 'outline', size: 'sm' }), popover.close()]}>Close</button>
            </div>
          </popover.Portal>
        </popover.Context>
        <button
          type="button"
          mix={[
            button({ variant: 'ghost' }),
            on('click', () => {
              open = true
              last = 'Opened by the other button.'
              void handle.update()
            }),
          ]}
        >
          Show overdue
        </button>
      </div>
      <p role="status" mix={hintStyles}>
        {last}
      </p>
    </div>
  )
})

/**
 * A popover inside another. Presses and focus in the inner one keep the outer
 * one open, and Escape closes the inner one first.
 */
export const PopoverNested = clientEntry(import.meta.url, function PopoverNested() {
  return () => (
    <popover.Context>
      <button mix={[button({ variant: 'outline' }), popover.trigger()]}>Filters</button>
      <popover.Portal>
        <div mix={popover.content({ align: 'start' })}>
          <div mix={popover.header()}>
            <h2 mix={popover.title()}>Filters</h2>
            <p mix={popover.description()}>Show invoices that match.</p>
          </div>
          <div>
            <popover.Context>
              <button mix={[button({ variant: 'outline', size: 'sm' }), popover.trigger()]}>Customer</button>
              <popover.Portal>
                <div mix={[popover.content({ side: 'inline-end', align: 'start' }), narrowStyles]}>
                  <h2 mix={popover.title()}>Customer</h2>
                  <button mix={[button({ variant: 'ghost', size: 'sm' }), popover.close()]}>Acme Labs</button>
                  <button mix={[button({ variant: 'ghost', size: 'sm' }), popover.close()]}>Globex</button>
                </div>
              </popover.Portal>
            </popover.Context>
          </div>
        </div>
      </popover.Portal>
    </popover.Context>
  )
})

/**
 * A modal popover: the page behind it can't be scrolled or used while it's
 * open, and focus stays in it and its trigger.
 */
export const PopoverModal = clientEntry(import.meta.url, function PopoverModal() {
  return () => (
    <popover.Context modal>
      <button mix={[button({ variant: 'outline' }), popover.trigger()]}>Void invoice</button>
      <popover.Portal>
        <div mix={popover.content({ align: 'start' })}>
          <div mix={popover.header()}>
            <h2 mix={popover.title()}>Void INV-0042?</h2>
            <p mix={popover.description()}>Acme Labs won't be able to pay it anymore.</p>
          </div>
          <div mix={actionsStyles}>
            <button mix={[button({ variant: 'outline', size: 'sm' }), popover.close()]}>Keep</button>
            <button mix={[button({ variant: 'destructive', size: 'sm' }), popover.close()]}>Void</button>
          </div>
        </div>
      </popover.Portal>
    </popover.Context>
  )
})
