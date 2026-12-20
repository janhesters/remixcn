// What the alternate canvas's cards share: the style rules some cards change
// under a style, the labels of a preset's fonts, and the line where a card
// says what an action did, since nothing leaves the frame. The preset itself
// comes from the frame's channel, `framePreset` in create-canvas.tsx.
import { fontOptions, styleOptions } from '../../../../packages/cli/src/preset.ts'
import type { PresetConfig } from '../../../../packages/cli/src/preset.ts'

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
