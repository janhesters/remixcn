// Measures colors as the browser paints them, for contrast checks in
// end-to-end tests: a canvas resolves every color syntax, translucent
// backgrounds and all, to sRGB bytes.
import type { FrameLocator, Page } from 'playwright'
import * as assert from 'remix/assert'

/** Paints each element's background and text on a canvas, as the browser composites them, and returns sRGB bytes. */
export function paintColors(page: Page | FrameLocator, selector: string) {
  return page.locator(selector).evaluateAll((elements) => {
    let canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1
    let context = canvas.getContext('2d', { willReadFrequently: true })!
    let paint = (color: string) => {
      // A canvas that can't parse a color keeps its previous fill, so fail instead of measuring that.
      context.fillStyle = '#010203'
      context.fillStyle = color
      if (context.fillStyle === '#010203') throw new Error(`The canvas can't paint ${color}`)
      context.fillRect(0, 0, 1, 1)
    }
    let read = () => [...context.getImageData(0, 0, 1, 1).data]
    let isOpaque = (color: string) => {
      context.clearRect(0, 0, 1, 1)
      paint(color)
      return read()[3] === 255
    }

    return elements.map((element) => {
      let layers: string[] = []
      for (let node: Element | null = element; node; node = node.parentElement) {
        let background = getComputedStyle(node).backgroundColor
        layers.unshift(background)
        if (isOpaque(background)) break
      }
      context.clearRect(0, 0, 1, 1)
      for (let layer of layers) paint(layer)
      let background = read()
      paint(getComputedStyle(element).color)
      return {
        label: `${element.getAttribute('data-slot')}: ${element.textContent?.trim().slice(0, 30)}`,
        background,
        text: read(),
      }
    })
  })
}

/** Turns the sRGB bytes paintColors returns into a color for contrastRatio. */
export const toRgba = ([r, g, b]: number[]) => ({ r: r / 255, g: g / 255, b: b / 255, alpha: 1 })

/** A color to measure: the first element `selector` finds, and the property that holds it. */
export interface ColorTarget {
  selector: string
  property: string
}

/**
 * How far an element's painted color is from an expected one, in sRGB bytes.
 * Both paint over black and over white, so a translucent color counts by its
 * color and its alpha.
 */
function colorDistance(page: Page, { selector, property }: ColorTarget, expected: string) {
  return page
    .locator(selector)
    .first()
    .evaluate(
      (element, { property, expected }) => {
        let canvas = document.createElement('canvas')
        canvas.width = canvas.height = 1
        let context = canvas.getContext('2d', { willReadFrequently: true })!
        // An element resolves what a canvas may not parse, such as color-mix().
        let probe = document.createElement('span')
        probe.style.color = expected
        document.body.append(probe)
        let reference = getComputedStyle(probe).color
        probe.remove()
        let paint = (color: string) =>
          ['#000000', '#ffffff'].flatMap((surface) => {
            context.fillStyle = surface
            context.fillRect(0, 0, 1, 1)
            context.fillStyle = '#010203'
            context.fillStyle = color
            if (context.fillStyle === '#010203') throw new Error(`The canvas can't paint ${color}`)
            context.fillRect(0, 0, 1, 1)
            let [r, g, b] = context.getImageData(0, 0, 1, 1).data
            return [r, g, b]
          })
        let actual = getComputedStyle(element).getPropertyValue(property)
        let wanted = paint(reference)
        return { actual, distance: Math.max(...paint(actual).map((byte, index) => Math.abs(byte - wanted[index]))) }
      },
      { property, expected },
    )
}

/** Checks that the first element `selector` finds paints `expected`, within a byte per channel. */
export async function assertColor(page: Page, target: ColorTarget, expected: string, message: string) {
  let { actual, distance } = await colorDistance(page, target, expected)
  assert.ok(distance <= 1, `${message}: ${actual}, not ${expected}`)
}
