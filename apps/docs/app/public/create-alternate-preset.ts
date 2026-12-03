// What the alternate canvas's cards share: the preset the frame shows, which
// a card that reads it follows as the editor sends new ones, the style rules
// some cards change under a style, the labels of a preset's fonts, and the
// line where a card says what an action did, since nothing leaves the frame.
import { ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { defaultPreset, fontOptions, parsePresetCode, styleOptions } from '../../../../packages/cli/src/preset.ts'
import type { PresetConfig } from '../../../../packages/cli/src/preset.ts'
import { presetAppliedType } from './create-canvas.tsx'

/** The preset the frame's root names, or the default one before the frame applied any. */
export function shownPreset(): PresetConfig {
  let code = typeof document === 'undefined' ? undefined : document.documentElement.dataset.preset
  let parsed = code ? parsePresetCode(code) : undefined
  return parsed?.ok ? parsed.config : defaultPreset
}

/**
 * Follows the preset the frame shows: `preset()` gives it, and `follow` is the
 * mixin that starts following once the card runs in the browser.
 */
export function followPreset(handle: Handle) {
  let config = defaultPreset
  let follow = ref((_node, signal) => {
    config = shownPreset()
    void handle.update()
    window.addEventListener(
      presetAppliedType,
      (event) => {
        config = (event as CustomEvent<PresetConfig>).detail
        void handle.update()
      },
      { signal },
    )
  })
  return { follow, preset: () => config }
}

/** css() keys that apply their rules under the styles they name, which the frame's root names. */
export const underLyraMira = ':root:is([data-preset-style="lyra"], [data-preset-style="mira"]) &'
export const underLyraMiraSera =
  ':root:is([data-preset-style="lyra"], [data-preset-style="mira"], [data-preset-style="sera"]) &'
export const underSera = ':root[data-preset-style="sera"] &'

const fontLabel = (value: string) => fontOptions.find((font) => font.value === value)?.label

/** The style's title, and the heading and body fonts' names, as upstream's style overview and specimen name them. */
export function presetLabels(config: PresetConfig) {
  let body = fontLabel(config.font) ?? 'Default'
  let heading = config.fontHeading === 'inherit' ? undefined : fontLabel(config.fontHeading)
  let distinctHeading = heading && heading !== body ? heading : undefined
  return {
    style: styleOptions.find((style) => style.value === config.style)?.label ?? config.style,
    body,
    /** The heading font's name when it differs from the body's. */
    heading: distinctHeading,
  }
}

/**
 * The method of every form on the canvas. A form outside a dialog with it sends nothing, and Remix's
 * runtime leaves it alone, so a submit before the card's script listens, or without scripting, stays
 * on the page too, as Enter in a field does.
 */
export const keptOnCard = 'dialog'
