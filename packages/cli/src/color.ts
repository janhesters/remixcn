// Color math for oklch() tokens: reading and writing them, converting them to
// sRGB, and WCAG contrast. Theme checks and preset resolution share it, and it
// runs in the browser too.

/** A gamma-encoded sRGB color with channels from 0 to 1. */
export interface Rgba {
  r: number
  g: number
  b: number
  alpha: number
}

/** An `oklch()` color: lightness and alpha from 0 to 1, chroma, and hue in degrees. */
export interface Oklch {
  l: number
  c: number
  h: number
  alpha: number
}

const oklchPattern = /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)\s*(?:\/\s*([\d.]+)(%?)\s*)?\)$/

function readNumber(value: string, percent: string, scale = 1) {
  return percent ? (Number(value) / 100) * scale : Number(value)
}

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const encode = (linear: number) => (linear <= 0.0031308 ? 12.92 * linear : 1.055 * linear ** (1 / 2.4) - 0.055)
const decode = (channel: number) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
const round = (value: number, digits: number) => Number(value.toFixed(digits))

/** Reads an `oklch()` color, the form RemixCN's tokens use, or throws. */
export function readOklch(text: string): Oklch {
  let match = oklchPattern.exec(text.trim())
  if (!match) throw new Error(`Can only measure oklch() colors, got "${text}"`)

  let [, lightness, lightnessPercent, chroma, hue, alpha = '1', alphaPercent] = match
  return {
    l: readNumber(lightness, lightnessPercent),
    c: Number(chroma),
    h: Number(hue),
    alpha: readNumber(alpha, alphaPercent),
  }
}

/** Writes an `oklch()` color as shadcn's tokens do, with an alpha in percent only when it's translucent. */
export function formatOklch({ l, c, h, alpha }: Oklch): string {
  let color = `${round(l, 3)} ${c} ${h}`
  return alpha < 1 ? `oklch(${color} / ${round(alpha * 100, 1)}%)` : `oklch(${color})`
}

/** Converts an oklch color to sRGB with Björn Ottosson's OKLab matrices. Out-of-gamut channels are clipped. */
export function oklchToRgba({ l, c, h, alpha }: Oklch): Rgba {
  let radians = (h * Math.PI) / 180
  let a = c * Math.cos(radians)
  let b = c * Math.sin(radians)

  let long = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  let medium = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  let short = (l - 0.0894841775 * a - 1.291485548 * b) ** 3

  return {
    r: encode(clamp(4.0767416621 * long - 3.3077115913 * medium + 0.2309699292 * short)),
    g: encode(clamp(-1.2684380046 * long + 2.6097574011 * medium - 0.3413193965 * short)),
    b: encode(clamp(-0.0041960863 * long - 0.7034186147 * medium + 1.707614701 * short)),
    alpha,
  }
}

/** Converts an `oklch()` color to sRGB. */
export function parseColor(text: string): Rgba {
  return oklchToRgba(readOklch(text))
}

function luminance({ r, g, b }: Rgba) {
  return 0.2126 * decode(r) + 0.7152 * decode(g) + 0.0722 * decode(b)
}

function blend(foreground: Rgba, background: Rgba): Rgba {
  let mix = (top: number, bottom: number) => top * foreground.alpha + bottom * (1 - foreground.alpha)
  return {
    r: mix(foreground.r, background.r),
    g: mix(foreground.g, background.g),
    b: mix(foreground.b, background.b),
    alpha: 1,
  }
}

/**
 * Measures WCAG 2 contrast. A translucent foreground is blended over the
 * background first, as browsers paint it.
 */
export function contrastRatio(foreground: Rgba, background: Rgba): number {
  let [lighter, darker] = [luminance(blend(foreground, background)), luminance(background)].sort((x, y) => y - x)
  return (lighter + 0.05) / (darker + 0.05)
}

function toBytes(color: Rgba, round: (value: number) => number): Rgba {
  let byte = (channel: number) => round(Number((channel * 255).toFixed(6))) / 255
  return { r: byte(color.r), g: byte(color.g), b: byte(color.b), alpha: 1 }
}

/**
 * Measures WCAG 2 contrast as any browser may paint it. Browsers paint 8-bit
 * sRGB, so a color can land up to one step away on each channel: Chromium
 * paints a pair whose exact colors reach 4.505:1 at 4.472:1. This takes the
 * worst steps, the lighter color's channels rounded down and the darker
 * color's up, after blending a translucent foreground.
 */
export function paintedContrast(foreground: Rgba, background: Rgba): number {
  let top = blend(foreground, background)
  let [lighter, darker] = luminance(top) >= luminance(background) ? [top, background] : [background, top]
  return contrastRatio(toBytes(lighter, Math.floor), toBytes(darker, Math.ceil))
}
