// RemixCN Input OTP mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and input-otp (MIT, Copyright (c) 2024 Guilherme Rodz).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css, on, ref } from 'remix/component'
import type { Handle, MixInput, Props, RemixNode } from 'remix/component'

import { ariaStateStrings } from '#remixcn/lib/aria.ts'
import { controllable, createRegistry, defineChangeEvent, registerPart } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, Registry } from '#remixcn/lib/state.ts'
import { indicator, keptRadius, mergeStyles, transition } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'

// The code lives in the one real text input you render with inputOTP.input(),
// with autocomplete="one-time-code", so the browser labels, autofills,
// pastes, validates, submits and resets it, and input methods, phones and
// screen readers work on it as on any text box. It lies over the slots with
// clear text. The slots, groups and separators you render only draw that
// value and its selection, from inputOTP.Context, which holds the code.
//
// Until the browser runs the input's mixin, the server's slots show the
// starting code under the clear input, which takes a plain focus ring.
// Without scripting, or when the script still doesn't run two seconds later,
// the input shows itself as a plain text box over the slots, so nobody types
// blind.
//
// inputOTP.root() is the box that holds the input and the slots. Without it,
// the input stays a plain text box in the page's flow and the slots hide.

/** Accepts digits only. Each pasted or typed character must match a pattern on its own. */
export const REGEXP_ONLY_DIGITS = '^\\d+$'
/** Accepts Latin letters only. */
export const REGEXP_ONLY_CHARS = '^[a-zA-Z]+$'
/** Accepts digits and Latin letters. */
export const REGEXP_ONLY_DIGITS_AND_CHARS = '^[a-zA-Z0-9]+$'

const patterns = new Map<string, RegExp>()

function compile(pattern: string) {
  let compiled = patterns.get(pattern)
  if (!compiled) {
    compiled = new RegExp(pattern)
    patterns.set(pattern, compiled)
  }
  return compiled
}

function lengthOf(maxLength: number) {
  return Number.isFinite(maxLength) ? Math.max(0, Math.floor(maxLength)) : 0
}

/**
 * Turns typed, pasted or composed text into a code: full-width characters
 * from an input method become the ones they show (NFKC), each character the
 * pattern refuses on its own is dropped, and the rest is cut at maxLength.
 * Leading zeroes stay, since a code is text.
 */
export function sanitizeOTP(text: string, { pattern, maxLength }: { pattern?: string; maxLength: number }): string {
  return allowedText(text, pattern).slice(0, lengthOf(maxLength))
}

function allowedText(text: string, pattern: string | undefined) {
  let normalized = text.normalize('NFKC')
  let allowed = pattern === undefined || pattern === '' ? undefined : compile(pattern)
  return allowed
    ? Array.from(normalized)
        .filter((char) => allowed.test(char))
        .join('')
    : normalized
}

// Events

/** What changed the code: typing, deleting, autofill or an input method, a paste, or a form reset. */
export type InputOTPChangeReason = 'input' | 'paste' | 'reset'

/**
 * Proposes a new code, from the input, each time the user changes it. It
 * bubbles, and `preventDefault()` keeps the current code, which the input
 * shows again. A controlled code shows the new value only once its `value`
 * prop does. It takes the place of input-otp's onChange.
 */
export const InputOTPChangeEvent = defineChangeEvent(
  'remixcn:input-otp-change',
  (value: string, reason: InputOTPChangeReason) => ({ value, reason }),
)
export type InputOTPChangeEvent = ChangeEventOf<typeof InputOTPChangeEvent>

/** Listens for InputOTPChangeEvent on the input or any element around it. */
export const onInputOTPChange = InputOTPChangeEvent.on

/**
 * Tells, from the input, that the code it shows reached maxLength, with the
 * input's value. It bubbles. The code is complete by then, so
 * `preventDefault()` changes nothing. It takes the place of input-otp's
 * onComplete.
 */
export const InputOTPCompleteEvent = defineChangeEvent('remixcn:input-otp-complete', (value: string) => ({ value }))
export type InputOTPCompleteEvent = ChangeEventOf<typeof InputOTPCompleteEvent>

/** Listens for InputOTPCompleteEvent on the input or any element around it. */
export const onInputOTPComplete = InputOTPCompleteEvent.on

// Context

export interface InputOTPContextProps {
  /** How many characters the code has. Typing, pasting and autofill stop there. The input writes it as maxlength. */
  maxLength: number
  /** The controlled code. The slots then show only this value, and ask for changes with InputOTPChangeEvent. */
  value?: string
  /**
   * The starting code when the Context owns it, and the code a form reset
   * returns to. A controlled code without one resets to its first value.
   * Until the input's script runs, a reset returns to the code it rendered.
   */
  defaultValue?: string
  /** One character per slot while the code is empty, and the input's native placeholder. */
  placeholder?: string
  /** Shows a dot, or this text, in each filled slot, and makes the input a password field. */
  mask?: boolean | string
  /** The input, slots, groups and separators. */
  children?: RemixNode
}

/** What one slot shows. */
export interface InputOTPSlotState {
  /** The character at this index, or null when the code doesn't reach it. */
  char: string | null
  /** The placeholder's character at this index while the code is empty. */
  placeholderChar: string | null
  /** Whether the input is focused and its selection or caret covers this slot. */
  isActive: boolean
  /** Whether the slot draws the blinking caret: it is active and empty. */
  hasFakeCaret: boolean
}

/** What inputOTP.Context shares with its parts, and with parts you build on it. */
export interface InputOTPState {
  /** How many characters the code has. */
  readonly maxLength: number
  /** The code. */
  readonly value: string
  /** What each slot shows, by index. */
  readonly slots: readonly InputOTPSlotState[]
  /** Whether the input has focus. */
  readonly focused: boolean
  /** The text a masked code shows in each filled slot. */
  readonly mask: string | undefined
  /** The placeholder, one character per slot. */
  readonly placeholder: string | undefined
}

type Selection = [number | null, number | null]

interface InputOTPInternals extends InputOTPState {
  /** The code a form reset returns to once the input's mixin runs. */
  readonly resetValue: string | undefined
  /** The slots, each with its index. */
  readonly slotParts: Registry<number>
  root: HTMLElement | null
  /** The raw text while an input method composes, shown as typed until it commits. */
  composing: string | undefined
  selection: Selection
  focused: boolean
  /** Proposes a code with InputOTPChangeEvent from `target`, and renders the parts again either way. */
  propose(next: string, reason: InputOTPChangeReason, target: EventTarget): boolean
  /** Renders the parts again. */
  render(): void
}

const internals = new WeakMap<InputOTPState, InputOTPInternals>()

interface ContextReader {
  readonly context: { get(component: any): unknown }
}

function inside(handle: ContextReader, part: string) {
  let state = handle.context.get(InputOTPContext) as InputOTPState | undefined
  if (!state) throw new Error(`${part} must sit inside inputOTP.Context`)
  return internals.get(state)!
}

/** Holds the code, its selection and focus, which the input and the slots share. It renders no element. */
function InputOTPContext(handle: Handle<InputOTPContextProps, InputOTPState>) {
  let reason: InputOTPChangeReason = 'input'
  let initialControlled = handle.props.value
  let max = () => lengthOf(handle.props.maxLength)
  let render = () => {
    if (!handle.signal.aborted) void handle.update()
  }

  let code = controllable<string>({
    value: () => handle.props.value,
    defaultValue: handle.props.defaultValue ?? '',
    change: (next) => new InputOTPChangeEvent(next, reason),
    update: render,
  })

  let state: InputOTPInternals = {
    get maxLength() {
      return max()
    },
    get value() {
      return code.value.slice(0, max())
    },
    get mask() {
      let { mask } = handle.props
      return mask === true ? '•' : mask || undefined
    },
    get placeholder() {
      return handle.props.placeholder
    },
    get resetValue() {
      return (handle.props.defaultValue ?? initialControlled)?.slice(0, max())
    },
    get slots() {
      let shown = state.composing ?? state.value
      let [start, end] = state.selection
      let { placeholder } = handle.props
      return Array.from({ length: max() }, (_, index): InputOTPSlotState => {
        let char = shown[index] ?? null
        let isActive =
          state.focused &&
          start !== null &&
          end !== null &&
          ((start === end && index === start) || (index >= start && index < end))
        return {
          char,
          placeholderChar: shown.length === 0 ? (placeholder?.[index] ?? null) : null,
          isActive,
          hasFakeCaret: isActive && char === null,
        }
      })
    },
    slotParts: createRegistry<number>({ signal: handle.signal }),
    root: null,
    composing: undefined,
    selection: [null, null],
    focused: false,
    propose(next, why, target) {
      reason = why
      let accepted = code.set(next, target)
      // A controlled or declined code renders too, so the input shows the code again.
      render()
      return accepted
    },
    render,
  }

  internals.set(state, state)
  handle.context.set(state)

  return () => handle.props.children
}

// Styles

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const rootSlot = '[data-slot="input-otp"]'
const codeInput = 'input[data-slot="input-otp-input"]'
const invalidCode = `:where(${rootSlot}:has(${codeInput}[aria-invalid="true"]))`

// input-otp's room for a password manager's badge, the distance from the
// slots' right edge where badges sit, and the badges it knows by their markup:
// LastPass, 1Password, Dashlane and Bitwarden.
const badgeSpace = 40
const badgeInset = 18
const knownBadges = [
  '[data-lastpass-icon-root]',
  'com-1password-button',
  '[data-dashlanecreated]',
  '[style$="2147483647 !important;"]',
].join(',')

// The inputs a known badge sits beside, as LastPass's icon does: its fields.
function badgeFields(known: Element) {
  let parent = known.parentElement
  if (!parent || parent === document.body) return []
  return [...parent.children].filter((child) => child instanceof HTMLInputElement)
}

// A known badge counts beside this input only. Others count where badges sit,
// 18px inside the slots' right edge, halfway down.
function hasBadge(box: HTMLElement, input: HTMLInputElement) {
  for (let known of document.querySelectorAll(knownBadges)) {
    if (badgeFields(known).includes(input)) return true
  }
  let rect = box.getBoundingClientRect()
  let hit = document.elementFromPoint(rect.right - badgeInset, rect.top + rect.height / 2)
  if (!hit || hit === input || box.contains(hit)) return false
  let known = hit.closest(knownBadges)
  return !known || badgeFields(known).length === 0
}

// The narrowest a slot gets, in rem, whatever font size a caller gives the slots.
const slotMinWidth = '0.875rem'

// The groups shrink their slots first. Once the slots reach their minimum,
// a group moves to the next line, which the input still covers, so the slots
// never leave the input and its presses.
const rootRule = css({
  position: 'relative',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  // The separator takes the room between two groups; only wrapped lines need a gap.
  gap: `${space(2)} 0`,
  width: 'fit-content',
  maxWidth: '100%',
  // Presses go through the slots to the input, which lies over them.
  pointerEvents: 'none',
  userSelect: 'none',
  cursor: 'text',
  [`&:has(${codeInput}:disabled)`]: { cursor: 'default', opacity: 0.5 },
})

// The look the input takes as a plain text box, without its script.
const fallbackLook: Styles = {
  paddingInline: space(2),
  border: '1px solid var(--input)',
  borderRadius: keptRadius('md', 'var(--radius-lg)'),
  backgroundColor: 'var(--background)',
  color: 'var(--foreground)',
  caretColor: 'var(--foreground)',
  fontFamily: 'var(--font-mono)',
  letterSpacing: '0.25em',
  textAlign: 'center',
}

const autofillHidden: Styles = {
  backgroundColor: 'transparent',
  color: 'transparent',
  WebkitTextFillColor: 'transparent',
  boxShadow: 'none',
  transition: 'background-color 600000s 0s, color 600000s 0s',
}

// Outside inputOTP.root() no box holds the input and the slots together, so
// the input stays in the page's flow as a plain text box and the slots,
// groups and separators hide, which keeps the input from covering the page.
const insideRoot = `:where(${rootSlot}) &`
const outsideRoot = `&:not(${rootSlot} *)`

const inputRule = css({
  '@keyframes remixcn-input-otp-fallback': { to: fallbackLook },
  ...fallbackLook,
  boxSizing: 'border-box',
  height: space(8),
  minWidth: 0,
  maxWidth: '100%',
  margin: 0,
  // 16px keeps phones from zooming in on focus.
  fontSize: 'max(1rem, 16px)',
  lineHeight: 1,
  '&::placeholder': { color: 'var(--muted-foreground)' },
  '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
  [insideRoot]: {
    position: 'absolute',
    // Above the slots, wherever you render it among them, so its fallback box covers them.
    zIndex: 20,
    inset: 0,
    width: '100%',
    height: '100%',
    maxWidth: 'none',
    padding: 0,
    border: 0,
    borderRadius: 0,
    backgroundColor: 'transparent',
    boxShadow: 'none',
    // The characters stay in the input, clear and squeezed to its start, as input-otp draws them.
    color: 'transparent',
    caretColor: 'transparent',
    fontFamily: 'monospace',
    fontVariantNumeric: 'tabular-nums',
    letterSpacing: '-0.5em',
    textAlign: 'start',
    cursor: 'text',
    pointerEvents: 'auto',
    '&::selection': { backgroundColor: 'transparent', color: 'transparent' },
    '&::placeholder': { color: 'transparent' },
    '&:-webkit-autofill': autofillHidden,
    '&:autofill': autofillHidden,
    // The root dims the whole code.
    '&:disabled': { opacity: 1 },
    // The active slot draws the ring once the mixin runs.
    '&:not([data-pending]):focus-visible': { outline: 'none' },
    // Forced colors repaint clear text, its selection and caret in system
    // colors, which would draw the squeezed code over the first slot. Opacity
    // stays, so the running input hides there; the slots still show the code.
    '@media (forced-colors: active)': { '&:not([data-pending])': { opacity: 0 } },
    // Keeps iOS from drawing the squeezed text and its selection handles over the slots.
    '@supports (-webkit-touch-callout: none)': { letterSpacing: '-0.6em', fontWeight: 100 },
    // input-otp's increase-width strategy. Password managers place their badge
    // at the input's right edge, whatever the text direction, so the input
    // reaches past the slots' right edge and clips what it adds: the badge
    // moves beside the last slot, and the slots, their ring and the layout keep
    // their size.
    '&[data-badge-space]': {
      right: 'auto',
      width: `calc(100% + ${badgeSpace}px)`,
      clipPath: `inset(0 ${badgeSpace}px 0 0)`,
    },
    '&[data-pending]': { animation: 'remixcn-input-otp-fallback 0s 2s forwards' },
    '@media (scripting: none)': {
      '&[data-pending]': mergeStyles(fallbackLook, { animation: 'none' }),
      '&[data-pending]::placeholder': { color: 'var(--muted-foreground)' },
    },
  },
})

// A group lays its slots out as grid columns from their narrowest width up
// to their own. So its narrowest and widest sizes come from the slots it
// holds, however many there are. It starts from the narrowest, which decides
// when it moves to the next line, and grows up to the widest.
const groupRule = css({
  display: 'grid',
  [outsideRoot]: { display: 'none' },
  gridAutoFlow: 'column',
  gridAutoColumns: `minmax(${slotMinWidth}, max-content)`,
  alignItems: 'center',
  flex: '1 1 0%',
  maxWidth: 'max-content',
  borderRadius: keptRadius('md', 'var(--radius-lg)'),
  // A light halo marks the group of an invalid code; the slots' borders and your error text say it too.
  [`&:has([aria-invalid="true"]), ${invalidCode} &`]: {
    boxShadow:
      '0 0 0 3px light-dark(color-mix(in oklab, var(--destructive) 20%, transparent), color-mix(in oklab, var(--destructive) 40%, transparent))',
  },
})

const activeSlot = '&[data-active="true"]'
const invalidSlot = `&[aria-invalid="true"], ${invalidCode} &`

const slotRule = css(
  mergeStyles(
    {
      '@keyframes remixcn-input-otp-caret-blink': {
        '0%, 70%, 100%': { opacity: 1 },
        '20%, 50%': { opacity: 0 },
      },
      position: 'relative',
      display: 'flex',
      [outsideRoot]: { display: 'none' },
      alignItems: 'center',
      justifyContent: 'center',
      width: space(8),
      height: space(8),
      // A narrow screen or large text narrows the group's columns, and the slots with them, before the group wraps.
      maxWidth: '100%',
      minWidth: 0,
      borderStyle: 'solid',
      borderColor: 'var(--input)',
      borderBlockWidth: '1px',
      borderInlineWidth: '0 1px',
      backgroundColor: 'light-dark(transparent, color-mix(in oklab, var(--input) 30%, transparent))',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--text-sm--line-height)',
      pointerEvents: 'none',
      // The slot draws its character, so it needs no child of yours.
      '&[data-char]::before': { content: 'attr(data-char)' },
      // A border, not a background, draws the caret, so it stays visible in forced colors.
      '&[data-caret]::after': {
        content: '""',
        position: 'absolute',
        insetBlock: 0,
        insetInlineStart: 'calc(50% - 0.5px)',
        marginBlock: 'auto',
        width: 0,
        height: '1rem',
        borderInlineStart: '1px solid var(--foreground)',
        animation: 'remixcn-input-otp-caret-blink 1.25s ease-out infinite',
      },
      '@media (prefers-reduced-motion: reduce)': { '&[data-caret]::after': { animation: 'none' } },
      '&:first-child': {
        borderInlineStartWidth: '1px',
        borderStartStartRadius: keptRadius('md', 'var(--radius-lg)'),
        borderEndStartRadius: keptRadius('md', 'var(--radius-lg)'),
      },
      '&:last-child': {
        borderStartEndRadius: keptRadius('md', 'var(--radius-lg)'),
        borderEndEndRadius: keptRadius('md', 'var(--radius-lg)'),
      },
      '&[data-placeholder]': { color: 'var(--muted-foreground)' },
      [activeSlot]: { zIndex: 10, borderColor: 'var(--ring)', outline: '2px solid var(--ring)', outlineOffset: 0 },
      [invalidSlot]: { borderColor: 'var(--destructive)' },
      [`${activeSlot}:is([aria-invalid="true"]), ${invalidCode} ${activeSlot}`]: {
        borderColor: 'var(--destructive)',
        outlineColor: 'var(--destructive)',
      },
    },
    transition('color', 'border-color', 'outline-color'),
  ),
)

const separatorRule = css(
  mergeStyles(
    { display: 'flex', flex: 'none', width: '1rem', height: '1rem', [outsideRoot]: { display: 'none' } },
    indicator('minus', { size: '1rem' }),
  ),
)

// The root

const rootRole = createMixin<HTMLElement>((handle) => {
  let state: InputOTPInternals | undefined

  let attach = ref<HTMLElement>((node, signal) => {
    let owner = state
    if (!owner) return
    owner.root = node
    signal.addEventListener('abort', () => owner.root === node && (owner.root = null))
  })

  return () => {
    state = inside(handle, 'inputOTP.root()')
    return <handle.element data-slot="input-otp" mix={attach} />
  }
})

/**
 * Makes your element, such as a `<div>`, the box the input lies over: it
 * lays out the groups and separators, wraps them on a narrow screen and dims
 * a disabled code. Render the input and the slots inside it. Without a root,
 * the input stays a plain text box and the slots, groups and separators hide.
 */
function root(): MixInput<HTMLElement> {
  return [rootRule, rootRole()]
}

// The input

export interface InputOTPInputOptions {
  /** Changes pasted text before the pattern filters it, such as removing a prefix. */
  pasteTransformer?: (text: string) => string
  /**
   * The message for a code shorter than minlength where the browser doesn't
   * check it, such as Chromium after a filtered paste. Translate it with your
   * app's language. By default: Enter at least <minLength> characters.
   */
  tooShortMessage?: string
  /**
   * What the input does about a password manager's badge, as input-otp's
   * prop of the same name. With increase-width, the default, the input
   * reaches 40px past the slots' right edge once it finds its own badge
   * and that room is free, so the badge sits beside the last slot instead
   * of over it. none leaves the input the size of the slots.
   */
  pushPasswordManagerStrategy?: 'increase-width' | 'none'
}

type Direction = 'forward' | 'backward' | 'none'

const inputRole = createMixin<HTMLInputElement, [options: InputOTPInputOptions]>((handle) => {
  let otp!: InputOTPInternals
  // The mixin's lifetime, which the handle gives only during setup, render and lifecycle callbacks.
  let disposed = handle.signal
  let options: InputOTPInputOptions = {}
  let pattern: string | undefined
  let input: HTMLInputElement | undefined
  let running = false
  // Set while a committed composition waits to be cleaned up.
  let commitTimer: ReturnType<typeof setTimeout> | undefined
  disposed.addEventListener('abort', () => clearTimeout(commitTimer), { once: true })
  let previous: [number | null, number | null, Direction] = [null, null, 'none']
  // The code the last completion check saw.
  let checked: string | undefined
  let ownEvents = new WeakSet<Event>()
  // What the mixin's own edit is for, while the browser fires its input event.
  let editing: InputOTPChangeReason | undefined
  // The custom validity message checkLength set, if any.
  let lengthError: string | undefined
  // The code the input first renders as its native value: the Context's
  // current code, controlled or not, so the server's input submits what its
  // slots show. It stays, so no later render moves the browser's reset value,
  // and once the mixin runs a reset returns to the Context's reset value.
  let rendered: string | undefined
  // Whether a password manager's badge was found, whether the room beside
  // the slots is free for it, and the searches a focus started.
  let badge = false
  let badgeRoom = false
  let badgeSearchDone = false
  let badgeSearches: Array<ReturnType<typeof setTimeout>> = []
  disposed.addEventListener('abort', () => stopBadgeSearch(), { once: true })

  function maxLength() {
    return otp.maxLength
  }

  function sanitize(text: string) {
    return sanitizeOTP(text, { pattern, maxLength: maxLength() })
  }

  /**
   * Mirrors the input's selection into the slots, as input-otp does: a caret
   * inside a full or partly filled code selects the character beside it, so
   * typing replaces it and the arrow keys step from slot to slot. A caret at
   * the end of a code that isn't full stays, so typing adds a character.
   */
  function syncSelection() {
    let before = `${otp.selection}`
    if (!input || document.activeElement !== input) {
      otp.selection = [null, null]
      return before !== `${otp.selection}`
    }

    let { selectionStart: s, selectionEnd: e, selectionDirection: direction, value } = input
    let max = maxLength()
    let start = -1
    let end = -1
    let nextDirection: Direction | undefined

    if (value.length !== 0 && s !== null && e !== null && s === e) {
      let inserting = s === value.length && value.length < max
      if (!inserting) {
        if (s === 0) {
          start = 0
          end = 1
          nextDirection = 'forward'
        } else if (s === max) {
          start = s - 1
          end = s
          nextDirection = 'backward'
        } else if (max > 1 && value.length > 1) {
          let offset = 0
          if (previous[0] !== null && previous[1] !== null) {
            nextDirection = s < previous[1] ? 'backward' : 'forward'
            let wasInserting = previous[0] === previous[1] && previous[0] < max
            if (nextDirection === 'backward' && !wasInserting) offset = -1
          }
          start = offset + s
          end = offset + s + 1
        }
      }
      if (start !== -1 && end !== -1 && start !== end) input.setSelectionRange(start, end, nextDirection)
    }

    let mirrored: Selection = start !== -1 ? [start, end] : [s, e]
    otp.selection = mirrored
    previous = [mirrored[0], mirrored[1], nextDirection ?? (direction as Direction) ?? 'none']
    return before !== `${otp.selection}`
  }

  function refresh() {
    if (syncSelection()) otp.render()
  }

  /** Writes the shown code into the input, which a declined change, a reset or a new value prop may have left behind. */
  function syncInput() {
    let current = otp.value
    if (!input || otp.composing !== undefined || input.value === current) return
    let wasFocused = document.activeElement === input
    input.value = current
    if (wasFocused) {
      input.setSelectionRange(current.length, current.length)
      syncSelection()
    }
  }

  /**
   * Proposes a new code: an uncontrolled code keeps it unless a listener
   * declines it, and a controlled code returns to its value prop unless its
   * owner renders the new one.
   */
  function change(next: string, reason: InputOTPChangeReason) {
    otp.composing = undefined
    if (next === otp.value || !input) {
      refresh()
      return
    }
    syncSelection()
    otp.propose(next, reason, input)
  }

  /**
   * Replaces part of the input's text through the browser's editing, as a
   * keystroke or paste would, instead of writing the value: the browser fires
   * input, and change once the user leaves, adds an undo step, and Firefox and
   * Safari keep checking minLength. The input event it fires applies the code.
   * Returns false when the input isn't focused or the browser can't edit it.
   */
  function edit(from: number, to: number, text: string) {
    if (!input || document.activeElement !== input) return false
    input.setSelectionRange(from, to)
    try {
      return document.execCommand(text === '' ? 'delete' : 'insertText', false, text)
    } catch {
      return false
    }
  }

  /** Replaces the whole text with a clean code, through the browser's editing where it can. */
  function rewrite(next: string, reason: InputOTPChangeReason, caret = next.length) {
    if (!input) return
    let raw = input.value
    editing = reason
    let edited = edit(0, raw.length, next)
    editing = undefined
    if (!edited) input.value = next
    if (document.activeElement === input) input.setSelectionRange(caret, caret)
    change(next, reason)
  }

  // Characters the pattern refuses never reach the input, so what the user
  // types stays the user's own edit, which the browser validates.
  function onBeforeInput(event: InputEvent) {
    if (!input || event.defaultPrevented || event.isComposing || otp.composing !== undefined) return
    if (event.inputType !== 'insertText' && event.inputType !== 'insertReplacementText') return
    let data = event.data ?? event.dataTransfer?.getData('text/plain') ?? null
    if (data === null) return
    let kept = allowedText(data, pattern)
    if (kept === data) return
    event.preventDefault()
    if (kept === '') return
    let start = input.selectionStart ?? input.value.length
    let end = input.selectionEnd ?? start
    if (!edit(start, end, kept)) rewrite(sanitize(input.value.slice(0, start) + kept + input.value.slice(end)), 'input')
  }

  function onInput(event: Event) {
    if (!input || ownEvents.has(event)) return
    // Firefox ends a composition with compositionend and then this input
    // event. The input method is done by then, so the commit is cleaned up at
    // once, before anything else can read the text it left.
    if (commitTimer !== undefined && !(event as InputEvent).isComposing) return finishCommit()
    if (otp.composing !== undefined || (event as InputEvent).isComposing) {
      otp.composing = input.value.slice(0, maxLength())
      otp.render()
      return
    }
    let reason = editing ?? ((event as InputEvent).inputType === 'insertFromPaste' ? 'paste' : 'input')
    let raw = input.value
    let next = sanitize(raw)
    if (next === raw) return change(next, reason)
    // Something got past the pattern, such as dropped text or autofill. The
    // refused characters leave, and the caret stays after the ones before it.
    rewrite(next, reason, sanitize(raw.slice(0, input.selectionEnd ?? raw.length)).length)
  }

  function onCompositionStart() {
    if (input) otp.composing = input.value.slice(0, maxLength())
  }

  // An edit while the input method ends its composition can disturb it, so
  // the committed text is cleaned up in the next task, or in the input event
  // Firefox sends after compositionend, whichever comes first. Until then the
  // slots keep showing it, and no render writes the old code back over it.
  function onCompositionEnd() {
    if (!input) return
    let raw = input.value
    let next = sanitize(raw)
    if (next === raw) {
      otp.composing = undefined
      return change(next, 'input')
    }
    otp.composing = raw.slice(0, maxLength())
    clearTimeout(commitTimer)
    commitTimer = setTimeout(finishCommit)
  }

  function finishCommit() {
    clearTimeout(commitTimer)
    commitTimer = undefined
    if (disposed.aborted || !input) return
    otp.composing = undefined
    let value = input.value
    let clean = sanitize(value)
    if (clean === value) change(clean, 'input')
    else rewrite(clean, 'input')
  }

  function onPaste(event: ClipboardEvent) {
    if (!input || event.defaultPrevented || !event.clipboardData || input.readOnly || input.disabled) return
    let text = event.clipboardData.getData('text/plain')
    let { pasteTransformer } = options
    let pasted = allowedText(pasteTransformer ? pasteTransformer(text) : text, pattern)

    let max = maxLength()
    let value = input.value
    let start = input.selectionStart ?? value.length
    let end = input.selectionEnd ?? start
    let room = Math.max(0, max - (value.length - (end - start)))
    // Text the browser can paste as it is stays the user's own edit, which
    // every browser validates, so the browser pastes it.
    if (pasted === text && pasted.length <= room) return
    event.preventDefault()
    if (pasted === '') return

    // A whole code replaces the one there; a part goes where the selection is, cut to the room left.
    let [from, to, insert] =
      pasted.length >= max ? [0, value.length, pasted.slice(0, max)] : [start, end, pasted.slice(0, room)]
    let next = value.slice(0, from) + insert + value.slice(to)
    if (next !== value) {
      editing = 'paste'
      let edited = edit(from, to, insert)
      editing = undefined
      if (!edited) {
        input.value = next
        change(next, 'paste')
        let native = new InputEvent('input', { bubbles: true, inputType: 'insertFromPaste', data: insert })
        ownEvents.add(native)
        input.dispatchEvent(native)
      }
    }
    let caret = Math.min(next.length, max - 1)
    input.setSelectionRange(caret, next.length)
    refresh()
  }

  /**
   * Browsers check minLength only on text the user typed or pasted. Chromium
   * counts the mixin's own edits, such as a filtered paste or a committed
   * input method's text, as a script's, so a code too short to pass would.
   * There the mixin reports it as a custom validity error.
   */
  function checkLength() {
    if (!input) return
    let min = input.minLength
    let length = input.value.length
    let short = min > 0 && length > 0 && length < min && !input.validity.tooShort
    let message = short ? (options.tooShortMessage ?? `Enter at least ${min} characters.`) : undefined
    if (message === lengthError) return
    input.setCustomValidity(message ?? '')
    lengthError = message
  }

  function strategy() {
    return options.pushPasswordManagerStrategy ?? 'increase-width'
  }

  function findBadge() {
    let box = otp.root
    if (!box || !input || badge || strategy() === 'none' || !hasBadge(box, input)) return
    badge = true
    stopBadgeSearch()
    watchBadgeRoom()
  }

  /**
   * The room changes with the window, the slots' size and the size of each
   * box that clips them, so those are watched as they change, before the
   * next paint. Anything else that moves the code is caught within a second,
   * as in input-otp.
   */
  function watchBadgeRoom() {
    let box = otp.root
    if (!box) return
    window.addEventListener('resize', checkBadgeRoom, { signal: disposed })
    let resized = new ResizeObserver(checkBadgeRoom)
    for (let element of [document.documentElement, box, ...clippingBoxes()]) resized.observe(element)
    let timer = setInterval(checkBadgeRoom, 1000)
    disposed.addEventListener(
      'abort',
      () => {
        clearInterval(timer)
        resized.disconnect()
      },
      { once: true },
    )
    checkBadgeRoom()
  }

  /** The box and its ancestors up to the body that clip or scroll what overflows them. */
  function clippingBoxes() {
    let found: HTMLElement[] = []
    for (let element = otp.root; element && element !== document.body; element = element.parentElement) {
      let style = getComputedStyle(element)
      if (style.overflowX !== 'visible' || /paint|strict|content/.test(style.contain)) found.push(element)
    }
    return found
  }

  /**
   * The room is free when 40px past the slots' right edge stay in the window
   * and in every box that clips or scrolls (input-otp 1.5.0 checks the
   * nearest), each measured unscrolled, so the input's own overflow never
   * counts as room and nothing scrolls sideways.
   */
  function hasBadgeRoom() {
    let box = otp.root
    if (!box) return false
    let right = box.getBoundingClientRect().right
    if (right + window.scrollX + badgeSpace > document.documentElement.clientWidth) return false
    return clippingBoxes().every((element) => {
      let start = element.getBoundingClientRect().left + element.clientLeft
      return right - start + element.scrollLeft + badgeSpace <= element.clientWidth
    })
  }

  function checkBadgeRoom() {
    badgeRoom = hasBadgeRoom()
    syncBadgeSpace()
  }

  // The room's one owner. It acts at once, so no painted frame overflows.
  function syncBadgeSpace() {
    input?.toggleAttribute('data-badge-space', running && badge && badgeRoom && strategy() !== 'none')
  }

  // As in input-otp, a focus looks for a badge at once, after 2 and after 5
  // seconds, since managers add theirs late, and stops looking after 6.
  function startBadgeSearch() {
    stopBadgeSearch()
    if (badge || badgeSearchDone || strategy() === 'none') return
    badgeSearches = [0, 2000, 5000].map((delay) => setTimeout(findBadge, delay))
    badgeSearches.push(setTimeout(() => (badgeSearchDone = true), 6000))
  }

  function stopBadgeSearch() {
    badgeSearches.forEach(clearTimeout)
    badgeSearches = []
  }

  function onFocus() {
    startBadgeSearch()
    if (!input) return
    let start = Math.min(input.value.length, Math.max(maxLength() - 1, 0))
    input.setSelectionRange(start, input.value.length)
    otp.focused = true
    syncSelection()
    otp.render()
  }

  function onBlur() {
    stopBadgeSearch()
    otp.focused = false
    syncSelection()
    otp.render()
  }

  // A press on a filled slot selects its character; a press after the code puts the caret at its end.
  function onClick(event: MouseEvent) {
    if (!input || event.detail > 1 || event.defaultPrevented) return
    let pressed = otp.slotParts.entries().find(({ node }) => {
      let rect = node.getBoundingClientRect()
      return (
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom
      )
    })
    if (!pressed) return
    let index = pressed.item
    if (!Number.isInteger(index)) return
    let target = input
    let value = target.value
    let select = () => {
      let length = target.value.length
      let max = maxLength()
      if (index < length) target.setSelectionRange(index, index + 1, 'forward')
      else if (length < max) target.setSelectionRange(length, length)
      else target.setSelectionRange(max - 1, max, 'backward')
      refresh()
    }
    select()
    // WebKit places the caret by the pointer after the click's listeners
    // ran, so the slot's selection comes again once the click is done,
    // unless the user has typed or left since.
    let timer = setTimeout(() => {
      if (document.activeElement === target && target.value === value) select()
    })
    disposed.addEventListener('abort', () => clearTimeout(timer), { once: true })
  }

  // A form reset returns the input to its default value. The code follows
  // once the reset has finished, and tells a controlled owner. A listener may
  // cancel the reset after this one runs, so the mixin checks afterwards.
  function onReset(event: Event) {
    let form = input?.form
    if (!form || event.target !== form) return
    let timer = setTimeout(() => {
      if (disposed.aborted || event.defaultPrevented || !input) return
      // The browser has put the default value back, which the code returns to.
      let next = otp.resetValue ?? ''
      if (input.value !== next) input.value = next
      change(next, 'reset')
      syncInput()
    })
    disposed.addEventListener('abort', () => clearTimeout(timer), { once: true })
  }

  function onSelectionChange() {
    if (!input) return
    let active = document.activeElement === input
    if (active !== otp.focused) {
      otp.focused = active
      otp.render()
    }
    refresh()
  }

  function afterRender() {
    syncInput()
    syncBadgeSpace()
    checkLength()
    let current = otp.value
    let max = maxLength()
    if (checked !== undefined && current !== checked && checked.length < max && current.length === max && input) {
      input.dispatchEvent(new InputOTPCompleteEvent(input.value))
    }
    checked = current
  }

  // Runs once in the browser, after the first commit: it takes over the
  // input, and a code typed before then becomes the Context's.
  function start() {
    if (running) return
    running = true
    document.addEventListener('selectionchange', onSelectionChange, { capture: true, signal: disposed })
    document.addEventListener('reset', onReset, { capture: true, signal: disposed })
    checked = otp.value
    otp.focused = document.activeElement === input
    if (otp.focused) startBadgeSearch()
    if (input && input.value !== otp.value) {
      let typed = sanitize(input.value)
      if (typed !== input.value) rewrite(typed, 'input')
      else change(typed, 'input')
    }
    syncSelection()
    checkLength()
    otp.render()
  }

  let behavior = [
    ref<HTMLInputElement>((node, signal) => {
      input = node
      signal.addEventListener('abort', () => {
        if (input !== node) return
        input = undefined
        if (otp.focused) {
          otp.focused = false
          otp.selection = [null, null]
          otp.render()
        }
      })
    }),
    on<HTMLInputElement, 'beforeinput'>('beforeinput', onBeforeInput),
    on<HTMLInputElement, 'input'>('input', onInput),
    on<HTMLInputElement, 'compositionstart'>('compositionstart', onCompositionStart),
    on<HTMLInputElement, 'compositionend'>('compositionend', onCompositionEnd),
    on<HTMLInputElement, 'paste'>('paste', onPaste),
    on<HTMLInputElement, 'focus'>('focus', onFocus),
    on<HTMLInputElement, 'blur'>('blur', onBlur),
    on<HTMLInputElement, 'click'>('click', onClick),
    on<HTMLInputElement, 'keyup'>('keyup', refresh),
    on<HTMLInputElement, 'select'>('select', refresh),
  ]

  return (nextOptions, props) => {
    otp = inside(handle, 'inputOTP.input()')
    options = nextOptions
    pattern = props.pattern
    handle.queueTask(running ? afterRender : start)

    let max = otp.maxLength
    rendered ??= otp.value
    let keyboard = pattern === undefined || pattern === REGEXP_ONLY_DIGITS ? 'numeric' : 'text'
    // A browser-owned attribute stays out of the props when unset, since an undefined prop removes it on every render.
    let owned = {
      ...(otp.mask ? { type: 'password' } : {}),
      ...(rendered !== '' ? { defaultValue: rendered } : {}),
      ...(otp.placeholder !== undefined ? { placeholder: otp.placeholder } : {}),
    } as Props<'input'>

    return (
      <handle.element
        {...owned}
        data-slot="input-otp-input"
        data-pending={running ? undefined : 'true'}
        maxLength={max}
        inputMode={props.inputMode ?? keyboard}
        autocomplete={props.autocomplete ?? 'one-time-code'}
        autocapitalize={props.autocapitalize ?? 'off'}
        spellcheck={props.spellcheck ?? 'false'}
        mix={behavior}
      />
    )
  }
})

/**
 * Makes your native `<input>` the code's one real input. Write its `name`,
 * `id`, label, `pattern`, `required`, `minLength`, `disabled`, `form` and
 * ARIA yourself; the Context writes `maxlength`, the value, the placeholder
 * and, for a mask, `type="password"`, and the mixin adds
 * `autocomplete="one-time-code"`, `spellcheck="false"`,
 * `autocapitalize="off"` and a keyboard for the pattern unless you write
 * your own. Typed, pasted and composed characters your `pattern` refuses
 * are dropped. A boolean aria-* state, such as aria-invalid={true}, is
 * written as "true" or "false".
 */
function input(options: InputOTPInputOptions = {}): MixInput<HTMLInputElement> {
  return [inputRule, inputRole(options), ariaStateStrings()]
}

// Groups, slots and separators

const groupRole = attrs({ 'data-slot': 'input-otp-group', 'aria-hidden': 'true' })

/** Makes your `<div>` a joined row of slots, such as the halves of a six-digit code. It's hidden from assistive technology. */
function group(): MixInput<HTMLElement> {
  return [groupRule, groupRole, ariaStateStrings()]
}

const slotRole = createMixin<HTMLElement, [index: number]>((handle) => (index) => {
  let otp = inside(handle, 'inputOTP.slot()')
  let slot = otp.slots[index]
  let char = slot?.char ?? null
  let placeholder = char === null ? (slot?.placeholderChar ?? null) : null
  let shown = char !== null ? (otp.mask ?? char) : placeholder

  return (
    <handle.element
      data-index={index}
      data-active={slot?.isActive ? 'true' : 'false'}
      data-char={shown ?? undefined}
      data-placeholder={placeholder === null ? undefined : 'true'}
      data-caret={slot?.hasFakeCaret ? 'true' : undefined}
      aria-hidden="true"
      mix={registerPart(otp.slotParts, index)}
    />
  )
})

/**
 * Makes your empty `<div>` the slot that draws the character at `index`, its
 * selection and the blinking caret. A press on it selects its character.
 * aria-invalid="true" draws it red, as on shadcn's slot; aria-invalid on the
 * input draws every slot red and tells assistive technology too.
 */
function slot(index: number): MixInput<HTMLElement> {
  return [slotRule, attrs({ 'data-slot': 'input-otp-slot' }), slotRole(index), ariaStateStrings()]
}

const separatorRole = attrs({ 'data-slot': 'input-otp-separator', 'aria-hidden': 'true' })

/** Makes your empty `<div>` the dash between groups. It's hidden from assistive technology. */
function separator(): MixInput<HTMLElement> {
  return [separatorRule, separatorRole]
}

/**
 * shadcn's Input OTP on one native text input you render, such as
 * `<inputOTP.Context maxLength={6}><div mix={inputOTP.root()}><input name="code" mix={inputOTP.input()} />…</div></inputOTP.Context>`.
 */
export const inputOTP = {
  Context: InputOTPContext,
  root,
  input,
  group,
  slot,
  separator,
}
