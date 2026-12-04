// RemixCN Checkbox: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin, css, on, ref } from 'remix/component'
import type { Handle, Props } from 'remix/component'

import { CheckIcon, MinusIcon } from '#remixcn/lib/icons.tsx'
import { disabledState, invalidState, mergeStyles, transition } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'

export interface CheckboxProps extends Omit<
  Props<'input'>,
  'type' | 'role' | 'children' | 'indeterminate' | 'readonly' | 'readOnly'
> {
  /**
   * Shows the mixed state, such as a "select all" box over a partial
   * selection. It changes what the box shows and what assistive technology
   * announces, not what the form submits: that still follows `checked`.
   */
  indeterminate?: boolean
  /**
   * Keeps the box's state as it is: clicks, its label and Space change
   * nothing and fire no `change` event. It stays focusable, is announced as
   * read-only, and the form submits its value as usual. `disabled` wins when
   * both are set.
   */
  readOnly?: boolean
}

// The input draws the box, and the indicators sit on top of it in the same
// grid cell. The input stays a native checkbox, so labels, Space, forms, reset
// and validation work without JavaScript.
const rootStyles = css({
  display: 'inline-grid',
  placeItems: 'center',
  flexShrink: 0,
  verticalAlign: 'middle',
})

// Browsers ignore `readonly` on a checkbox, so a read-only box cancels the
// click that its own press, its label and Space all send: the browser then
// puts the old state back and fires no change or input event.
const keepState = on<HTMLInputElement, 'click'>('click', (event) => event.preventDefault())

// Nothing cancels those clicks before the browser runs the component, so a
// read-only box starts as a stand-in: a button with the checkbox role and the
// box's id, which takes focus and its label but has nothing to change, beside
// a hidden input that submits the box's value. Once the browser runs the
// component, it renders the native box in its place and hands it the focus.
// Outside a client entry the stand-in stays.
const standInKeys = new Set(['id', 'class', 'style', 'title', 'lang', 'dir', 'tabIndex'])

function standInProps(props: object) {
  return Object.fromEntries(
    Object.entries(props).filter(([key]) => standInKeys.has(key) || /^(aria|data)-/.test(key)),
  ) as Props<'button'>
}

// A checked stand-in looks like a checked box, also in forced colors, where
// the system draws no box for a button.
const standInState: Styles = {
  padding: 0,
  '&:where([aria-checked="true"], [aria-checked="mixed"])': {
    backgroundColor: 'var(--primary)',
    borderColor: 'var(--primary)',
  },
  '@media (forced-colors: active)': { '&:where(button)': { appearance: 'none', borderColor: 'CanvasText' } },
}

const boxStyles = css(
  mergeStyles(
    {
      gridArea: '1 / 1',
      appearance: 'none',
      width: '1rem',
      height: '1rem',
      margin: 0,
      border: '1px solid var(--input)',
      borderRadius: 'var(--radius-md)',
      backgroundColor: 'light-dark(transparent, color-mix(in oklch, var(--input) 30%, transparent))',
      '&:is(:checked, :indeterminate)': { backgroundColor: 'var(--primary)', borderColor: 'var(--primary)' },
    },
    invalidState,
    disabledState,
    transition('background-color', 'border-color'),
    // Forced colors draw the system's own checkbox, mixed state included.
    { '@media (forced-colors: active)': { appearance: 'auto' } },
    standInState,
  ),
)

// An indicator reacts to the state of the input before it, in its own rule.
function indicatorStyles(state: string, standIn: string) {
  let shown: Styles = {}
  shown[`:where(input${state}, [aria-checked="${standIn}"]) ~ &`] = { display: 'grid' }

  return css(
    mergeStyles(
      {
        gridArea: '1 / 1',
        display: 'none',
        pointerEvents: 'none',
        color: 'var(--primary-foreground)',
        '& svg': { width: '0.875rem', height: '0.875rem' },
      },
      shown,
      {
        ':where(input:disabled) ~ &': { opacity: 0.5 },
        '@media (forced-colors: active)': { ':where(input) ~ &': { display: 'none' } },
      },
    ),
  )
}

const checkedIndicatorStyles = indicatorStyles(':checked:not(:indeterminate)', 'true')
const mixedIndicatorStyles = indicatorStyles(':indeterminate', 'mixed')

// HTML has an indeterminate property but no attribute, so the server renders
// the checked value and the browser adds the mixed state once it runs.
const mixedState = createMixin<HTMLInputElement, [indeterminate: boolean]>((handle) => (indeterminate) => {
  handle.queueTask((input) => {
    input.indeterminate = indeterminate
  })
  return handle.element
})

/** A native checkbox in shadcn's style, with an optional mixed state. */
export function Checkbox(handle: Handle<CheckboxProps>) {
  let running = false
  let root: HTMLElement | undefined

  async function run() {
    if (running || handle.signal.aborted) return
    running = true
    let standIn = root?.querySelector('button[data-slot="checkbox"]')
    if (!standIn) return

    let focused = standIn === document.activeElement
    await handle.update()
    if (focused) root?.querySelector<HTMLInputElement>('input[data-slot="checkbox"]')?.focus()
  }

  return () => {
    let { indeterminate, readOnly, mix, ...props } = handle.props
    let readOnlyNow = Boolean(readOnly) && !props.disabled
    let standIn = readOnlyNow && !running
    let checked = Boolean(props.checked ?? props.defaultChecked)
    if (!running) handle.queueTask(run)

    return (
      <span data-slot="checkbox-root" mix={[rootStyles, ref((node) => (root = node))]}>
        {standIn ? (
          <button
            {...standInProps(props)}
            type="button"
            role="checkbox"
            data-slot="checkbox"
            data-readonly=""
            aria-checked={indeterminate ? 'mixed' : checked ? 'true' : 'false'}
            aria-readonly="true"
            mix={[boxStyles, mix as Props<'button'>['mix']]}
          />
        ) : (
          <input
            {...props}
            type="checkbox"
            data-slot="checkbox"
            data-readonly={readOnlyNow ? '' : undefined}
            aria-readonly={readOnlyNow ? 'true' : undefined}
            mix={[boxStyles, indeterminate !== undefined && mixedState(indeterminate), readOnlyNow && keepState, mix]}
          />
        )}
        <span data-slot="checkbox-indicator" mix={checkedIndicatorStyles}>
          <CheckIcon />
        </span>
        <span data-slot="checkbox-mixed-indicator" mix={mixedIndicatorStyles}>
          <MinusIcon />
        </span>
        {standIn && checked && props.name != null ? (
          <input
            type="hidden"
            data-slot="checkbox-read-only-value"
            name={props.name}
            value={props.value ?? props.defaultValue ?? 'on'}
            form={props.form}
          />
        ) : null}
      </span>
    )
  }
}
