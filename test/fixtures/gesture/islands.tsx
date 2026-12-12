// The client entries of the pointer drag fixture: plain elements that take
// the shared drag mixin, each listing the drag events it got, so the
// end-to-end tests can drive them with real mouse and touch input.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { drag, dragCancelType, dragEndType, dragMoveType, dragStartType } from '#remixcn/lib/gesture.ts'
import type { Drag, PointerDragEvent } from '#remixcn/lib/gesture.ts'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const padStyles = css({
  display: 'grid',
  placeItems: 'center',
  inlineSize: 'min(100%, 20rem)',
  blockSize: '8rem',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-lg)',
  background: 'var(--muted)',
  userSelect: 'none',
})
const outerStyles = css({
  display: 'grid',
  placeItems: 'center',
  inlineSize: 'min(100%, 20rem)',
  blockSize: '14rem',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-lg)',
  touchAction: 'pan-x',
  userSelect: 'none',
})
const innerStyles = css({
  inlineSize: '12rem',
  blockSize: '6rem',
  border: '1px dashed var(--border)',
  borderRadius: 'var(--radius-md)',
  background: 'var(--muted)',
  touchAction: 'pan-y',
})
const stackStyles = css({ display: 'grid', gap: space(3), justifyItems: 'start' })
const logStyles = css({ margin: 0, paddingInlineStart: space(5), fontFamily: 'var(--font-mono)' })
const buttonStyles = css({
  paddingInline: space(3),
  paddingBlock: space(1.5),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
  background: 'var(--background)',
  color: 'var(--foreground)',
  font: 'inherit',
})

const round = (value: number) => Math.round(value * 100) / 100

/** One line per drag event: its kind, pointer, axis and deltas, the capture on a move, a cancel's reason. */
function line(event: PointerDragEvent, host: HTMLElement) {
  let kind = event.type.replace('remixcn:drag-', '')
  let parts = [kind, event.pointerType, event.axis ?? 'free', round(event.deltaX), round(event.deltaY)]
  if (kind === 'move' && host.hasPointerCapture(event.pointerId)) parts.push('captured')
  if (kind === 'end') parts.push(`velocity ${round(event.velocityX)} ${round(event.velocityY)}`)
  if ('reason' in event) parts.push(String(event.reason))
  return parts.join(' ')
}

/** Listens for every drag event on the host and passes each one's line to `record`. */
function logDrags(record: (text: string) => void) {
  let log = (event: PointerDragEvent & { currentTarget: HTMLElement }) => record(line(event, event.currentTarget))
  return [
    on<HTMLElement, typeof dragStartType>(dragStartType, log),
    on<HTMLElement, typeof dragMoveType>(dragMoveType, log),
    on<HTMLElement, typeof dragEndType>(dragEndType, log),
    on<HTMLElement, typeof dragCancelType>(dragCancelType, log),
  ]
}

function DragLog(handle: Handle<{ label: string; lines: readonly string[] }>) {
  return () => (
    <ol aria-label={handle.props.label} data-log={handle.props.label} mix={logStyles}>
      {handle.props.lines.map((text, index) => (
        <li key={index}>{text}</li>
      ))}
    </ol>
  )
}

/**
 * A horizontal drag with a 6px threshold around a button that counts its
 * clicks. Escape cancels a drag through the helper's connect, as a widget
 * would, and a button removes the pad, also in the middle of a drag.
 */
export const DragPad = clientEntry(import.meta.url, function DragPad(handle: Handle) {
  let lines: string[] = []
  let clicks = 0
  let reached = 0
  let shown = true
  let record = (text: string) => {
    lines.push(text)
    handle.update()
  }
  let connect = (tracker: Drag, signal: AbortSignal) => {
    document.addEventListener('keydown', (event) => event.key === 'Escape' && tracker.cancel(), { signal })
  }

  return () => (
    <div
      mix={[
        stackStyles,
        on('click', () => {
          reached++
          handle.update()
        }),
      ]}
    >
      {shown ? (
        <div
          role="group"
          aria-label="Horizontal pad"
          data-pad="horizontal"
          style={{ touchAction: 'pan-y' }}
          mix={[padStyles, drag({ axis: 'x', threshold: 6, connect }), ...logDrags(record)]}
        >
          <button
            type="button"
            mix={[
              buttonStyles,
              on('click', () => {
                clicks++
                handle.update()
              }),
            ]}
          >
            Pressed {clicks} times
          </button>
        </div>
      ) : (
        <p>The pad is gone.</p>
      )}
      <button
        type="button"
        data-toggle-pad
        mix={[
          buttonStyles,
          on('click', () => {
            shown = !shown
            handle.update()
          }),
        ]}
      >
        {shown ? 'Remove the pad' : 'Show the pad'}
      </button>
      <p data-clicks>Clicks that reached the section: {reached}</p>
      <DragLog label="Horizontal pad log" lines={lines} />
    </div>
  )
})

/** A vertical drag around a horizontal one: a press goes to the inner pad unless it moves vertically first. */
export const NestedPads = clientEntry(import.meta.url, function NestedPads(handle: Handle) {
  let outer: string[] = []
  let inner: string[] = []
  let record = (lines: string[]) => (text: string) => {
    lines.push(text)
    handle.update()
  }

  return () => (
    <div mix={stackStyles}>
      <div
        role="group"
        aria-label="Vertical pad"
        data-pad="outer"
        mix={[outerStyles, drag({ axis: 'y', threshold: 6 }), ...logDrags(record(outer))]}
      >
        <div
          role="group"
          aria-label="Inner horizontal pad"
          data-pad="inner"
          mix={[innerStyles, drag({ axis: 'x', threshold: 6 }), ...logDrags(record(inner))]}
        />
      </div>
      <DragLog label="Vertical pad log" lines={outer} />
      <DragLog label="Inner pad log" lines={inner} />
    </div>
  )
})

/**
 * A native submit button with the default drag: a press that doesn't move
 * submits its form, as the browser would, and a drag that moves doesn't.
 * The form counts its submits and keeps the page where it is.
 */
export const DragForm = clientEntry(import.meta.url, function DragForm(handle: Handle) {
  let lines: string[] = []
  let submits = 0
  let record = (text: string) => {
    lines.push(text)
    handle.update()
  }

  return () => (
    <form
      aria-label="Submit form"
      mix={[
        stackStyles,
        on('submit', (event) => {
          event.preventDefault()
          submits++
          handle.update()
        }),
      ]}
    >
      <button type="submit" data-pad="submit" mix={[buttonStyles, drag(), ...logDrags(record)]}>
        Send
      </button>
      <p data-submits>Submits: {submits}</p>
      <DragLog label="Submit button log" lines={lines} />
    </form>
  )
})
