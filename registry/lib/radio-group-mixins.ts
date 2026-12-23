// RemixCN Radio Group mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createElement, createMixin, css, on } from 'remix/component'
import type { MixInput } from 'remix/component'

import {
  checkedInCard,
  disabledState,
  indicator,
  invalidChecked,
  invalidState,
  mergeStyles,
  pressArea,
  pressEdges,
} from '#remixcn/lib/styles.ts'

/** The options of `radioGroup()`. */
export interface RadioGroupOptions {
  /**
   * The value its owner keeps, for a group the owner controls. Write the same
   * value as `checked` on the radios: after each change, the group checks the
   * radio of this value again, so an owner that keeps the old value wins.
   */
  value?: string
  /**
   * Keeps the selection as it is once the script runs: clicks, labels, Space
   * and the arrow keys select nothing and fire no `change` event. The arrow
   * keys still move focus between the radios, the group says
   * aria-readonly="true", and the form submits the selected value as usual.
   */
  readOnly?: boolean
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const bareRadio = '[data-slot="radio-group-item"]'
const columnGap = pressEdges('block', space(2))

// One column that may shrink below its content, so long labels reflow on narrow
// screens. Radios without a row of their own share its gap, half each, with one
// class's weight, so a caller's pressGap() for another layout wins.
const groupRule = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: space(2),
  width: '100%',
  minWidth: 0,
  margin: 0,
  padding: 0,
  border: 0,
  [`& > :where(${bareRadio}:has(+ ${bareRadio}, + * ${bareRadio}))`]: columnGap.before,
  [`& > :where(:is(${bareRadio}, :has(${bareRadio})) + ${bareRadio})`]: columnGap.after,
})

const groups = new WeakSet<Element>()

function groupOf(radio: Element): Element | null {
  for (let node = radio.parentElement; node; node = node.parentElement) {
    if (groups.has(node)) return node
  }
  return null
}

function radiosOf(group: Element): HTMLInputElement[] {
  return [...group.querySelectorAll<HTMLInputElement>('input[type="radio"]')].filter(
    (radio) => groupOf(radio) === group,
  )
}

function ownRadio(group: Element, target: EventTarget | null): HTMLInputElement | null {
  return target instanceof HTMLInputElement && target.type === 'radio' && groupOf(target) === group ? target : null
}

function takesFocus(radio: HTMLInputElement) {
  return (
    !radio.matches(':disabled') &&
    !radio.closest('[inert]') &&
    radio.getClientRects().length > 0 &&
    getComputedStyle(radio).visibility === 'visible'
  )
}

const steps: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }

// Browsers ignore `readonly` on a radio, so a read-only group cancels the
// click that a press, a label or Space sends one of its radios: the browser
// then puts the old selection back and fires no change event. The browser's
// arrow keys select the radio they reach, so the group moves focus itself,
// through its radios that can take it, wrapping at the ends, with left and
// right mirrored in right-to-left text. Both listen while the event captures
// through the group, so a caller that stops it on a radio can't skip them.
const groupBehavior = createMixin<HTMLElement, [options: RadioGroupOptions]>((handle) => {
  let options: RadioGroupOptions = {}

  // A click unchecks the selected radio before anyone decides. Remix restores
  // only the clicked radio of a controlled group, so when the owner keeps the
  // old value, the group checks the radio of its value again. A microtask
  // leaves room for an owner that accepts the change to render first.
  function restore(group: HTMLElement) {
    queueMicrotask(() => {
      let { value } = options
      if (value === undefined) return
      for (let radio of radiosOf(group)) radio.checked = radio.value === value
    })
  }

  let host: Element | undefined
  handle.addEventListener('insert', ({ node }) => {
    host = node
    groups.add(node)
  })
  handle.addEventListener('remove', () => {
    if (host) groups.delete(host)
  })

  return (next) => {
    options = next
    let readOnly = next.readOnly ? 'true' : undefined

    return createElement(handle.element, {
      'aria-readonly': readOnly,
      'data-readonly': readOnly ? '' : undefined,
      mix: [
        attrs({ role: 'radiogroup', 'data-slot': 'radio-group' }),
        on<HTMLElement, 'change'>('change', (event) => {
          if (ownRadio(event.currentTarget, event.target)) restore(event.currentTarget)
        }),
        on<HTMLElement, 'click'>(
          'click',
          (event) => {
            if (options.readOnly && ownRadio(event.currentTarget, event.target)) event.preventDefault()
          },
          true,
        ),
        on<HTMLElement, 'keydown'>(
          'keydown',
          (event) => {
            let group = event.currentTarget
            let radio = ownRadio(group, event.target)
            let step = steps[event.key]
            if (!options.readOnly || !radio || step === undefined) return

            event.preventDefault()
            if (event.altKey || event.ctrlKey || event.metaKey) return
            let horizontal = event.key === 'ArrowLeft' || event.key === 'ArrowRight'
            if (horizontal && getComputedStyle(radio).direction === 'rtl') step = -step
            let radios = radiosOf(group).filter(takesFocus)
            let index = radios.indexOf(radio)
            radios[(index + step + radios.length) % radios.length]?.focus()
          },
          true,
        ),
      ],
    })
  }
})

/**
 * Makes the element you render a radio group, such as `<div role="radiogroup"
 * aria-label="Plan" mix={radioGroup()}>` or a `<fieldset>` with a legend,
 * around native radios that share one name. The browser groups the radios
 * by their name: the arrow keys move the selection, Tab enters at the
 * selected radio, and forms submit and reset the value without JavaScript.
 *
 * It lays the radios out in one column, defaults to role="radiogroup" and
 * data-slot="radio-group", and returns its look's rule first, so a `css()`
 * mixed in after it wins. With `value`, a group its owner controls checks
 * the radio of that value again after each change. With `readOnly`, it keeps
 * the selection once the script runs and says aria-readonly="true".
 */
export function radioGroupMixin(options: RadioGroupOptions = {}): MixInput<HTMLElement> {
  return [groupRule, groupBehavior(options)]
}

// Two radios are close enough for their areas to overlap in the group's gap
// only when the row before the gap holds one line.
const oneLine = '[data-slot="radio-group"] > :not(:has([data-slot="field-content"] > * + *))'
const aboveGap = `:where(${oneLine}:not(:last-child)) &::before`
const belowGap = `:where(${oneLine} + *) &::before`

// How far an area reaches into the gap: to its middle. A field's row is as
// tall as its label's line, so there the middle is a little further away.
const halfGap = `calc(${space(-1)} - var(--row-slack) - 1px)`

const radioRule = css(
  mergeStyles(
    {
      appearance: 'none',
      flexShrink: 0,
      verticalAlign: 'middle',
      boxSizing: 'border-box',
      width: '1rem',
      height: '1rem',
      margin: 0,
      padding: 0,
      border: '1px solid var(--input)',
      borderRadius: '9999px',
      backgroundColor: 'light-dark(transparent, color-mix(in oklch, var(--input) 30%, transparent))',
      '&:checked': { backgroundColor: 'var(--primary)', borderColor: 'var(--primary)' },
      '&:focus-visible': { borderColor: 'var(--ring)' },
    },
    pressArea,
    // Two one-line radios share the gap between them, half each, so a press
    // selects the nearer one. Chromium rounds a box's edge out to a whole pixel
    // for presses but not a clip's, so the clip keeps the lower area off the upper.
    // Its overhang takes a press exactly on the line, which Firefox drops at 0.
    {
      '&::before': { '--row-slack': '0rem' },
      ':where([data-slot="field"]) > &::before': { '--row-slack': 'max(0rem, (var(--text-sm) * 1.375 - 1rem) / 2)' },
      [aboveGap]: { insetBlockEnd: halfGap },
      [belowGap]: { insetBlockStart: halfGap, '--press-clip-block-start': '-0.02px' },
    },
    checkedInCard,
    indicator('dot', { when: '&:checked', color: 'var(--primary-foreground)' }),
    invalidState,
    invalidChecked,
    disabledState,
    // A radio locked before its script runs looks as it will once it runs.
    { '&[data-locked]': { opacity: 1, cursor: 'default' } },
    // Forced colors paint every background with the canvas, so the ring is
    // the border in the text color, checked or not, grayed while disabled,
    // and indicator() draws the dot as a border in the text color. WebKit
    // keeps an author's colors there, so the checked radio names the system
    // colors itself, and its dot stays clear of the primary fill.
    {
      '@media (forced-colors: active)': {
        '&, &:focus-visible': { borderColor: 'CanvasText' },
        '&:checked': { backgroundColor: 'Canvas', borderColor: 'CanvasText' },
        '&:disabled': { borderColor: 'GrayText' },
        '&[data-locked]': { borderColor: 'CanvasText' },
      },
    },
  ),
)

/**
 * The elements `radio()` styles: a native radio, or a caller's
 * `<button type="button" role="radio">` that stands in for an option of a
 * read-only group whose checked radio is disabled.
 */
export type RadioHost = HTMLInputElement | HTMLButtonElement

/** The options of `radio()`. */
export interface RadioOptions {
  /**
   * Marks a radio of a read-only group, which `radioGroup({ readOnly: true })`
   * keeps once the script runs. Before that, nothing can stop the browser's
   * clicks and arrow keys, so a radio that isn't checked renders disabled,
   * without the disabled look: the checked radio keeps the group's Tab stop
   * and submits the value, and no other radio can take the selection.
   */
  readOnly?: boolean
}

// The server and the browser's first render, which hydrates the server's
// HTML, lock a read-only radio that isn't checked. Once it's in the page,
// its script runs, the group keeps the selection, and the radio renders as
// its caller wrote it.
const readOnlyLock = createMixin<RadioHost, [options: RadioOptions]>((handle) => {
  let running = false
  handle.addEventListener('insert', () => {
    running = true
    handle.update()
  })

  return ({ readOnly }, props) => {
    let checked = props.checked ?? props.defaultChecked
    if (!readOnly || running || checked || props.disabled) return handle.element
    return createElement(handle.element, { disabled: true, 'data-locked': '' })
  }
})

/**
 * Gives the native `<input type="radio">` you render shadcn's radio look: a
 * 1rem ring, filled with the primary color and a dot while checked, dimmed
 * while disabled, and with the destructive border while aria-invalid="true".
 * It keeps the native radio, so its label, keys, name, form and validation
 * are the browser's. It adds data-slot="radio-group-item", and type="radio"
 * when the element has none. With `readOnly`, a radio of a read-only group
 * that isn't checked stays disabled until its script runs.
 */
export function radioMixin<Host extends RadioHost = HTMLInputElement>(options: RadioOptions = {}): MixInput<Host> {
  return [radioRule, attrs({ type: 'radio', 'data-slot': 'radio-group-item' }), readOnlyLock(options)]
}
