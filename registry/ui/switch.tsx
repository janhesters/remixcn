// RemixCN Switch: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { readOnlyCheck } from '#remixcn/lib/read-only.tsx'
import { indicator, invalidState, mergeStyles, pressArea, transition } from '#remixcn/lib/styles.ts'
import { uncheckedEntry } from '#remixcn/lib/unchecked-value.ts'

export type SwitchSize = 'sm' | 'default'

export interface SwitchControlOptions {
  /** The track's size: shadcn's default, or the smaller `sm`. */
  size?: SwitchSize
  /**
   * Keeps the switch's state as it is: clicks, its label and Space change
   * nothing and fire no `change` event. It stays focusable and is announced
   * as read-only. Until the browser runs it, and outside a client entry, the
   * server renders the switch disabled, so nothing can change it before
   * then. A disabled switch submits nothing, so give the name to a hidden
   * input you render beside it, with the switch's value while it's on, and
   * leave the switch without a name. `disabled` wins when both are set.
   */
  readOnly?: boolean
  /**
   * The value the form submits under the switch's name while it's off, as
   * Base UI's `uncheckedValue` does. A native switch submits nothing then, so
   * without it your action can't tell an off switch from a missing one. An
   * empty string is a value too. The switch's state when the form submits
   * decides, and the usual rules apply: a disabled or unnamed switch submits
   * nothing either way. It runs in the browser only.
   */
  uncheckedValue?: string
}

// shadcn's track is 32px by 18.4px with a 16px thumb, or 24px by 14px with a 12px thumb.
const sizes: Record<SwitchSize, { width: string; height: string; thumb: string }> = {
  default: { width: '2rem', height: '1.15rem', thumb: '1rem' },
  sm: { width: '1.5rem', height: '0.875rem', thumb: '0.75rem' },
}

// The input is the track, and draws the thumb in its own ::after, at the
// inline end while it's on, mirrored in right-to-left text, while its ::before
// widens the area that takes a press. It stays a native
// checkbox with the switch role, so labels, Space, forms, reset and
// validation work without JavaScript. A read-only switch that the server
// renders disabled keeps the enabled look.
function trackRule(size: SwitchSize) {
  return css(
    mergeStyles(
      {
        appearance: 'none',
        display: 'inline-block',
        flexShrink: 0,
        verticalAlign: 'middle',
        width: sizes[size].width,
        height: sizes[size].height,
        margin: 0,
        padding: 0,
        border: '1px solid transparent',
        borderRadius: '9999px',
        backgroundColor: 'light-dark(var(--input), color-mix(in oklch, var(--input) 80%, transparent))',
        color: 'light-dark(var(--background), var(--foreground))',
        '&:checked': {
          backgroundColor: 'var(--primary)',
          color: 'light-dark(var(--background), var(--primary-foreground))',
        },
        '&:focus-visible': { borderColor: 'var(--ring)' },
        '&:disabled:not([data-readonly]), &[aria-disabled="true"]': { cursor: 'not-allowed', opacity: 0.5 },
      },
      pressArea,
      invalidState,
      transition('background-color', 'border-color'),
      indicator('thumb', { when: '&:checked', size: sizes[size].thumb }),
      // Forced colors drop the fill, so the track keeps a border, highlighted
      // once checked, and the thumb's position and outline show the state.
      {
        '@media (forced-colors: active)': {
          '&, &:focus-visible': { borderColor: 'CanvasText' },
          '&:checked': { borderColor: 'Highlight' },
        },
      },
    ),
  )
}

const tracks: Record<SwitchSize, ReturnType<typeof css>> = { default: trackRule('default'), sm: trackRule('sm') }

/**
 * Draws the native checkbox you render as shadcn's switch, a track with its
 * thumb, and gives it the switch role, data-slot="switch" and data-size, such
 * as `<label><input type="checkbox" name="reminders" mix={switchControl()} /> Send reminders</label>`.
 * Its name, value, checked state, required, disabled, reset and validation
 * stay the browser's own, and so do its label and Space. The options set the
 * size, a read-only switch and the value it submits while off. Your own
 * attributes, events and mixins stay as they are.
 */
export function switchControl({
  size = 'default',
  readOnly = false,
  uncheckedValue,
}: SwitchControlOptions = {}): MixInput<HTMLInputElement> {
  return [
    tracks[size],
    attrs({ role: 'switch', 'data-slot': 'switch', 'data-size': size }),
    uncheckedEntry(uncheckedValue),
    readOnlyCheck(readOnly),
  ]
}
