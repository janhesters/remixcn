// RemixCN Model Selector mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createElement, createMixin, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { moreContrast, visuallyHidden } from '#remixcn/lib/styles.ts'
import { menu } from '#remixcn/ui/dropdown-menu.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'

/** One choice of a menu, such as a model or an effort. */
export interface ModelSelectorChoice {
  /** Your ID for it, such as gpt-5. The form sends it. */
  id: string
  /** The name people read, such as GPT-5. */
  name: string
}

/**
 * The choice `value` names, or the first one when it names none, as in the
 * shadcn example: an ID that isn't among the choices shows the first.
 */
export function modelSelectorChoice<Choice extends ModelSelectorChoice>(
  choices: readonly Choice[],
  value: string | undefined,
): Choice | undefined {
  return choices.find((choice) => choice.id === value) ?? choices[0]
}

export interface ModelSelectorLabelOptions {
  /** Says the label only to screen readers, such as "Model: " before the chosen model. */
  hidden?: boolean
}

// Until the script runs, a choice couldn't reach the hidden input the form sends, so the button only shows the
// starting choice. A disabled button doesn't open its menu natively either.
const waitForScript = createMixin<HTMLButtonElement>((handle) => {
  let running = false
  handle.addEventListener('insert', () => {
    handle.queueTask(() => {
      running = true
      void handle.update()
    })
  })
  return () => createElement(handle.element, running ? {} : { disabled: true })
})

const triggerRule = css({ maxWidth: '100%' })
// One text that may shrink to the button and wraps between words first: with anywhere, a flex item's minimum is one
// letter, so a narrow line broke "GPT-5" into letters.
const valueRule = css({ minWidth: 0, overflowWrap: 'break-word' })
const hiddenRule = css(visuallyHidden)
// The muted color misses 4.5:1 on a dark outline button, so the label takes the button's color for readers who ask for
// more contrast.
const labelRule = css({
  color: 'var(--muted-foreground)',
  fontWeight: 400,
  ...moreContrast({ color: 'inherit' }),
})

/**
 * Makes the `<button>` you render a menu's trigger inside `menu.Context`: a
 * small outline Input Group button, as in the shadcn example, that never
 * grows wider than its line. Put the current choice in it with
 * `modelSelector.value()`, and a `ChevronDownIcon` with
 * `data-icon="inline-end"` after it. It's disabled until the script runs,
 * so it shows the choice your hidden input sends.
 */
function trigger(): MixInput<HTMLButtonElement> {
  return [inputGroup.button({ size: 'sm', variant: 'outline' }), triggerRule, waitForScript(), menu.trigger()]
}

/** The text of the trigger, such as its label and the chosen model's name: it shrinks with the button and wraps between words. */
function value(): MixInput<HTMLElement> {
  return valueRule
}

/**
 * The label before the choice, in `modelSelector.value()`: shown, such as
 * "Effort" before "Medium", or with `{ hidden: true }` said only to screen
 * readers, such as "Model: " before "GPT-5".
 */
function label({ hidden = false }: ModelSelectorLabelOptions = {}): MixInput<HTMLElement> {
  return hidden ? hiddenRule : labelRule
}

/**
 * The looks of shadcn's Model Selector example on the elements you render,
 * beside Dropdown Menu's roles: `modelSelector.trigger()` on the button that
 * opens the menu, with `modelSelector.value()` and `modelSelector.label()`
 * for its text. The menu itself is `menu.content()`, with a
 * `menu.RadioContext`, `menu.radioGroup()`, `menu.label()` and
 * `menu.radioItem()` per group of choices.
 */
export const modelSelector = {
  trigger,
  value,
  label,
}
