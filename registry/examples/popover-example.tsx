// RemixCN Popover examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { buttonVariants } from '#remixcn/ui/button.tsx'
import { Field, FieldGroup, FieldLabel } from '#remixcn/ui/field.tsx'
import { Input } from '#remixcn/ui/input.tsx'
import { Label } from '#remixcn/ui/label.tsx'
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  popoverOpenChangeType,
} from '#remixcn/ui/popover.tsx'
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
    <Popover>
      <PopoverTrigger mix={buttonVariants({ variant: 'outline' })}>Open popover</PopoverTrigger>
      <PopoverContent mix={width(20)}>
        <div mix={demoGrid(4)}>
          <PopoverHeader mix={demoHeader}>
            <PopoverTitle mix={demoTitle}>Dimensions</PopoverTitle>
            <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
          </PopoverHeader>
          <div mix={demoGrid(2)}>
            {fields.map(([name, label, value]) => (
              <div key={name} mix={demoRow}>
                <Label for={`${handle.id}-${name}`}>{label}</Label>
                <Input id={`${handle.id}-${name}`} defaultValue={value} mix={demoInput} />
              </div>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
})

const fitStyles = css({ width: 'fit-content' })

/** A simple popover with a header, title, and description. */
export const PopoverBasic = clientEntry(import.meta.url, function PopoverBasic() {
  return () => (
    <Popover>
      <PopoverTrigger mix={[buttonVariants({ variant: 'outline' }), fitStyles]}>Open Popover</PopoverTrigger>
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  )
})

const alignRowStyles = css({ display: 'flex', flexWrap: 'wrap', gap: space(6) })

/** The `align` prop aligns the popover to the start, center or end of its trigger. */
export const PopoverAlignments = clientEntry(import.meta.url, function PopoverAlignments() {
  return () => (
    <div mix={alignRowStyles}>
      {(['start', 'center', 'end'] as const).map((align) => (
        <Popover key={align}>
          <PopoverTrigger mix={buttonVariants({ variant: 'outline', size: 'sm' })}>
            {align[0].toUpperCase() + align.slice(1)}
          </PopoverTrigger>
          <PopoverContent align={align} mix={narrowStyles}>
            Aligned to {align}
          </PopoverContent>
        </Popover>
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
    <Popover>
      <PopoverTrigger mix={buttonVariants({ variant: 'outline' })}>Open Popover</PopoverTrigger>
      <PopoverContent align="start" mix={width(16)}>
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
        </PopoverHeader>
        <FieldGroup mix={formGroupStyles}>
          <Field orientation="horizontal" mix={oneRowStyles}>
            <FieldLabel for={`${handle.id}-width`} mix={halfStyles}>
              Width
            </FieldLabel>
            <Input id={`${handle.id}-width`} mix={rowInputStyles} defaultValue="100%" />
          </Field>
          <Field orientation="horizontal" mix={oneRowStyles}>
            <FieldLabel for={`${handle.id}-height`} mix={halfStyles}>
              Height
            </FieldLabel>
            <Input id={`${handle.id}-height`} mix={rowInputStyles} defaultValue="25px" />
          </Field>
        </FieldGroup>
      </PopoverContent>
    </Popover>
  )
})

const centeredRowStyles = css({ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: space(2) })
const rowsStyles = css({ display: 'grid', gap: space(4) })

const arabic = {
  title: 'الأبعاد',
  description: 'تعيين الأبعاد للطبقة.',
  'inline-start': 'بداية السطر',
  left: 'يسار',
  top: 'أعلى',
  bottom: 'أسفل',
  right: 'يمين',
  'inline-end': 'نهاية السطر',
}

const sideRows = [
  ['left', 'top', 'bottom', 'right'],
  ['inline-start', 'inline-end'],
] as const

/** In right-to-left text, inline start is on the right and inline end on the left. */
export const PopoverRtl = clientEntry(import.meta.url, function PopoverRtl() {
  return () => (
    <div dir="rtl" lang="ar" mix={rowsStyles}>
      {sideRows.map((row) => (
        <div key={row.join()} mix={centeredRowStyles}>
          {row.map((side) => (
            <Popover key={side}>
              <PopoverTrigger mix={buttonVariants({ variant: 'outline' })}>{arabic[side]}</PopoverTrigger>
              <PopoverContent side={side}>
                <PopoverHeader>
                  <PopoverTitle>{arabic.title}</PopoverTitle>
                  <PopoverDescription>{arabic.description}</PopoverDescription>
                </PopoverHeader>
              </PopoverContent>
            </Popover>
          ))}
        </div>
      ))}
    </div>
  )
})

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
            <Popover key={side}>
              <PopoverTrigger mix={buttonVariants({ variant: 'outline' })}>{side.replace('-', ' ')}</PopoverTrigger>
              <PopoverContent side={side} mix={narrowStyles}>
                <p mix={textStyles}>Popover on {side.replace('-', ' ')}</p>
              </PopoverContent>
            </Popover>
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
    <Popover>
      <PopoverTrigger openOnHover delay={200} closeDelay={150} mix={buttonVariants({ variant: 'outline' })}>
        Acme Labs
      </PopoverTrigger>
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle>Acme Labs</PopoverTitle>
          <PopoverDescription>2 open invoices, 1 overdue. Last paid on 12 November.</PopoverDescription>
        </PopoverHeader>
        <a href="#acme-invoices" mix={buttonVariants({ variant: 'outline', size: 'sm' })}>
          View invoices
        </a>
      </PopoverContent>
    </Popover>
  )
})

const reasonText: Record<PopoverOpenChangeReason, string> = {
  'trigger-press': 'the trigger',
  'trigger-hover': 'hovering the trigger',
  'close-press': 'the close button',
  'escape-key': 'Escape',
  'outside-press': 'a press outside',
  'focus-out': 'focus leaving it',
  'parent-dismissed': 'its parent closing',
  'trigger-removed': 'its trigger going away',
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
        <Popover open={open}>
          <PopoverTrigger mix={buttonVariants({ variant: 'outline' })}>Overdue invoices</PopoverTrigger>
          <PopoverContent
            align="start"
            mix={on(popoverOpenChangeType, (event) => {
              open = event.open
              last = `${event.open ? 'Opened' : 'Closed'} by ${reasonText[event.reason]}.`
              void handle.update()
            })}
          >
            <PopoverHeader>
              <PopoverTitle>3 overdue invoices</PopoverTitle>
              <PopoverDescription>INV-0042, INV-0047 and INV-0051 are past due.</PopoverDescription>
            </PopoverHeader>
            <PopoverClose mix={buttonVariants({ variant: 'outline', size: 'sm' })}>Close</PopoverClose>
          </PopoverContent>
        </Popover>
        <button
          type="button"
          mix={[
            buttonVariants({ variant: 'ghost' }),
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
    <Popover>
      <PopoverTrigger mix={buttonVariants({ variant: 'outline' })}>Filters</PopoverTrigger>
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle>Filters</PopoverTitle>
          <PopoverDescription>Show invoices that match.</PopoverDescription>
        </PopoverHeader>
        <div>
          <Popover>
            <PopoverTrigger mix={buttonVariants({ variant: 'outline', size: 'sm' })}>Customer</PopoverTrigger>
            <PopoverContent side="inline-end" align="start" mix={narrowStyles}>
              <PopoverTitle>Customer</PopoverTitle>
              <PopoverClose mix={buttonVariants({ variant: 'ghost', size: 'sm' })}>Acme Labs</PopoverClose>
              <PopoverClose mix={buttonVariants({ variant: 'ghost', size: 'sm' })}>Globex</PopoverClose>
            </PopoverContent>
          </Popover>
        </div>
      </PopoverContent>
    </Popover>
  )
})

/**
 * A modal popover: the page behind it can't be scrolled or used while it's
 * open, and focus stays in it and its trigger.
 */
export const PopoverModal = clientEntry(import.meta.url, function PopoverModal() {
  return () => (
    <Popover modal>
      <PopoverTrigger mix={buttonVariants({ variant: 'outline' })}>Void invoice</PopoverTrigger>
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle>Void INV-0042?</PopoverTitle>
          <PopoverDescription>Acme Labs won't be able to pay it anymore.</PopoverDescription>
        </PopoverHeader>
        <div mix={actionsStyles}>
          <PopoverClose mix={buttonVariants({ variant: 'outline', size: 'sm' })}>Keep</PopoverClose>
          <PopoverClose mix={buttonVariants({ variant: 'destructive', size: 'sm' })}>Void</PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  )
})
