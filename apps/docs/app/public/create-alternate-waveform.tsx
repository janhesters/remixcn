// The alternate canvas's waveform card, after the Live Waveform card of
// shadcn/create's preview block (MIT, Copyright (c) 2023 shadcn; SOURCES.md
// names the files). Upstream listens to the microphone; a preview never asks
// for it, so Listening draws a made-up voice instead, and Processing the
// same calm wave as upstream's. Bars sit still, at one frame of their wave,
// for a reader who asks for reduced motion.
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '../../../../registry/ui/button.tsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../../../registry/ui/card.tsx'

type Mode = 'static' | 'scrolling'

const barWidth = 3
const barGap = 2
const barHeight = 4
const historySize = 120
const fadeWidth = 24

/** Upstream's processing wave: three sines, strongest in the middle. One value from 0.05 to 1 per bar. */
export function processingBars(count: number, time: number, mode: Mode): number[] {
  let half = Math.max(1, Math.floor(count / 2))
  return Array.from({ length: count }, (_, index) => {
    let position = mode === 'static' ? (index - half) / half : (index - count / 2) / (count / 2)
    let weight = 1 - Math.abs(position) * 0.4
    let wave =
      mode === 'static'
        ? Math.sin(time * 1.5 + position * 3) * 0.25 +
          Math.sin(time * 0.8 - position * 2) * 0.2 +
          Math.cos(time * 2 + position) * 0.15
        : Math.sin(time * 1.5 + index * 0.15) * 0.25 +
          Math.sin(time * 0.8 - index * 0.1) * 0.2 +
          Math.cos(time * 2 + index * 0.05) * 0.15
    return Math.max(0.05, Math.min(1, (0.2 + wave) * weight))
  })
}

/** A made-up voice's loudness at a time: syllables that rise and fall, with a little grain. One value from 0.05 to 1. */
export function voiceLevel(time: number): number {
  let syllable = Math.max(0, Math.sin(time * 5.3)) * Math.max(0, Math.sin(time * 0.9 + 1))
  let grain = (Math.sin(time * 47.1) + Math.sin(time * 31.7)) * 0.08
  return Math.max(0.05, Math.min(1, 0.12 + syllable * 0.75 + grain))
}

const styles = {
  wave: css({ position: 'relative', width: '100%', height: '80px', color: 'gray' }),
  idleLine: css({
    position: 'absolute',
    insetInline: 0,
    top: '50%',
    borderBlockStart: '2px dotted color-mix(in oklab, var(--muted-foreground) 20%, transparent)',
  }),
  canvas: css({ display: 'block', width: '100%', height: '100%' }),
  footer: css({ flexWrap: 'wrap', gap: 'calc(var(--spacing) * 2)' }),
}

/**
 * A waveform with Listening, Processing and its mode: static bars around the
 * middle, or a history that scrolls in from the end. Processing runs from the
 * start, as upstream's does.
 */
export const LiveWaveformCard = clientEntry(import.meta.url, function LiveWaveformCard(handle: Handle) {
  let listening = false
  let processing = true
  let mode: Mode = 'static'
  let history: number[] = []
  let redraw = () => {}

  let draw = ref((node, signal) => {
    let canvas = node as HTMLCanvasElement
    let box = canvas.parentElement!
    let context = canvas.getContext('2d')
    if (!context) return
    let reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let frame = 0
    let started = performance.now()
    let lastSample = 0

    let paint = (now: number) => {
      let time = ((now - started) / 1000) * 1.8
      let count = Math.floor(width / (barWidth + barGap))
      context.clearRect(0, 0, width, height)
      let bars: number[] = []
      if (processing) bars = processingBars(count, time, mode)
      else if (listening && mode === 'static') {
        bars = Array.from({ length: count }, (_, index) => voiceLevel(time - Math.abs(index - count / 2) * 0.02))
      } else if (listening) {
        if (now - lastSample > 33 || reduced.matches) {
          lastSample = now
          history.push(voiceLevel(time))
          if (history.length > historySize) history.shift()
        }
        bars = history
      }
      let color = getComputedStyle(canvas).color || 'gray'
      let middle = height / 2
      for (let index = 0; index < count && index < bars.length; index++) {
        let value = mode === 'scrolling' && !processing ? bars[bars.length - 1 - index]! : bars[index]!
        let x =
          mode === 'scrolling' && !processing ? width - (index + 1) * (barWidth + barGap) : index * (barWidth + barGap)
        let tall = Math.max(barHeight, value * height * 0.8)
        context.globalAlpha = 0.4 + value * 0.6
        context.fillStyle = color
        context.beginPath()
        context.roundRect(x, middle - tall / 2, barWidth, tall, 1.5)
        context.fill()
      }
      if (width > 0) {
        let fade = Math.min(0.3, fadeWidth / width)
        let gradient = context.createLinearGradient(0, 0, width, 0)
        gradient.addColorStop(0, 'rgba(255,255,255,1)')
        gradient.addColorStop(fade, 'rgba(255,255,255,0)')
        gradient.addColorStop(1 - fade, 'rgba(255,255,255,0)')
        gradient.addColorStop(1, 'rgba(255,255,255,1)')
        context.globalCompositeOperation = 'destination-out'
        context.fillStyle = gradient
        context.fillRect(0, 0, width, height)
        context.globalCompositeOperation = 'source-over'
      }
      context.globalAlpha = 1
    }

    let loop = (now: number) => {
      paint(now)
      frame = !reduced.matches && (processing || listening) ? requestAnimationFrame(loop) : 0
    }

    redraw = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(loop)
    }

    let resize = new ResizeObserver(() => {
      let rect = box.getBoundingClientRect()
      let ratio = window.devicePixelRatio || 1
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      redraw()
    })
    resize.observe(box)
    reduced.addEventListener('change', redraw, { signal })
    signal.addEventListener(
      'abort',
      () => {
        resize.disconnect()
        cancelAnimationFrame(frame)
        redraw = () => {}
      },
      { once: true },
    )
  })

  let change = (apply: () => void) =>
    on<HTMLElement>('click', async () => {
      apply()
      await handle.update()
      redraw()
    })

  return () => {
    let state = listening ? 'Listening to a made-up voice' : processing ? 'Processing audio' : 'Audio waveform idle'
    return (
      <Card>
        <CardHeader>
          <CardTitle>Live Audio Waveform</CardTitle>
          <CardDescription>Real-time visualization of a made-up voice with audio reactivity</CardDescription>
        </CardHeader>
        <CardContent>
          <div
            role="img"
            aria-label={state}
            data-waveform-state={listening ? 'listening' : processing ? 'processing' : 'idle'}
            mix={styles.wave}
          >
            {!listening && !processing ? <div aria-hidden="true" mix={styles.idleLine} /> : null}
            <canvas aria-hidden="true" mix={[styles.canvas, draw]} />
          </div>
        </CardContent>
        <CardFooter mix={styles.footer}>
          <button
            aria-pressed={listening ? 'true' : 'false'}
            mix={[
              button({ variant: listening ? 'default' : 'outline', size: 'sm' }),
              change(() => {
                listening = !listening
                if (listening) processing = false
                history = []
              }),
            ]}
          >
            {listening ? 'Stop' : 'Start'} Listening
          </button>
          <button
            aria-pressed={processing ? 'true' : 'false'}
            mix={[
              button({ variant: processing ? 'default' : 'outline', size: 'sm' }),
              change(() => {
                processing = !processing
                if (processing) listening = false
              }),
            ]}
          >
            {processing ? 'Stop' : 'Start'} Processing
          </button>
          <button
            mix={[
              button({ variant: 'outline', size: 'sm' }),
              change(() => {
                mode = mode === 'static' ? 'scrolling' : 'static'
                history = []
              }),
            ]}
          >
            {mode === 'static' ? 'Static' : 'Scrolling'}
          </button>
        </CardFooter>
      </Card>
    )
  }
})
