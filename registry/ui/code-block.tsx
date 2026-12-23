// RemixCN Code Block: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css } from 'remix/component'
import type { Handle, MixInput, Props, RemixNode } from 'remix/component'

import { clipboardCopiedDuration, clipboardCopy } from '#remixcn/lib/clipboard.tsx'
import { destructiveText, focusRing, mergeStyles, moreContrast, scrollFade, transition } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'

export const codeBlockVariantNames = ['default', 'destructive'] as const
export const codeBlockSizes = ['default', 'sm'] as const
export const codeBlockLineVariantNames = ['default', 'added', 'removed', 'highlighted'] as const

export type CodeBlockVariant = (typeof codeBlockVariantNames)[number]
export type CodeBlockSize = (typeof codeBlockSizes)[number]
export type CodeBlockLineVariant = (typeof codeBlockLineVariantNames)[number]

/**
 * A piece of highlighted code: its text, and the color your highlighter gave
 * it. The text always renders as text. The color may be a hex color, a CSS
 * color function such as rgb() or oklch(), a named color, var(--token), or
 * light-dark() of two of those, so it follows data-theme. Any other value is
 * dropped, so a token can't add other styles or load a URL.
 */
export interface CodeBlockToken {
  text: string
  color?: string
}

export interface CodeBlockOptions {
  /** The tone: destructive for errors and failed output. */
  variant?: CodeBlockVariant
  /** sm has tighter padding and smaller text, for tool output. */
  size?: CodeBlockSize
}

// innerHTML is left out, so the code can't arrive as raw HTML.
export interface CodeBlockContentProps extends Omit<Props<'pre'>, 'innerHTML' | 'children'> {
  /** The code as a string, or CodeBlockLine parts for line variants and your own nodes. */
  children?: RemixNode
  /** Your highlighter's tokens for the whole code, split into lines as splitTokenLines() does. Takes the place of children. */
  tokens?: CodeBlockToken[]
  /** Wraps long lines instead of scrolling. */
  wrap?: boolean
  /** Numbers each line. A string child is split into lines. */
  lineNumbers?: boolean
  /** The number of the first line, when lineNumbers is set. */
  startLine?: number
}

export interface CodeBlockLineProps extends Omit<Props<'span'>, 'innerHTML'> {
  /** The state of the line. Added and removed lines show a + or − marker as well as a tint. */
  variant?: CodeBlockLineVariant
  /** The line's highlighted tokens, rendered as text spans. Takes the place of children. */
  tokens?: CodeBlockToken[]
}

export interface CodeBlockCopyOptions {
  /** The status, and the name of a button you named, after a copy. Defaults to "Copied". */
  copiedLabel?: string
  /** The status, and the name of a button you named, after a refusal. Defaults to "Couldn't copy". */
  failedLabel?: string
  /**
   * The result clears when this changes. Defaults to the text. For text that
   * grows, such as a streaming reply, pass a key that changes only when the
   * text starts over.
   */
  resetKey?: string | number
}

/** How long the button shows that it copied, in milliseconds. */
export const codeBlockCopiedDuration = clipboardCopiedDuration

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: 'xs' | 'sm'): Styles => ({
  fontSize: `var(--text-${size})`,
  lineHeight: `var(--text-${size}--line-height)`,
})

// Parts react to their block's data attributes from their own rule, so no
// rule depends on the order in which Remix first renders them.
const block = '[data-slot="code-block"]'
const small = `:where(${block}[data-size="sm"])`
const destructive = `:where(${block}[data-variant="destructive"])`
const floating = `:where(${block}) > &`
const numbered = ':where([data-slot="code-block-content"][data-numbered])'
const wrapped = ':where([data-slot="code-block-content"][data-wrap])'
const contentFocused = '&:has(> [data-slot="code-block-content"]:focus-visible)'

const rootBase = mergeStyles(
  {
    ...text('sm'),
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    minWidth: 0,
    overflow: 'hidden',
    borderRadius: 'var(--radius-lg)',
    '&:where([data-size="sm"])': text('xs'),
  },
  focusRing(contentFocused),
)

const rootVariants: Record<CodeBlockVariant, Styles> = {
  default: {
    border: '1px solid var(--input)',
    backgroundColor: 'light-dark(transparent, color-mix(in oklab, var(--input) 30%, transparent))',
    color: 'var(--foreground)',
    // With more contrast, --input is lighter in dark mode, so 30% would match
    // --muted and hide highlighted and added lines.
    ...moreContrast({
      backgroundColor: 'light-dark(transparent, color-mix(in oklab, var(--input) 15%, transparent))',
    }),
    [contentFocused]: { borderColor: 'var(--ring)' },
  },
  destructive: {
    border:
      '1px solid light-dark(color-mix(in oklab, var(--destructive) 30%, transparent), color-mix(in oklab, var(--destructive) 40%, transparent))',
    color: 'var(--destructive)',
  },
}

const rootRules: Record<CodeBlockVariant, ReturnType<typeof css>> = {
  default: css(mergeStyles(rootBase, rootVariants.default)),
  destructive: css(mergeStyles(rootBase, rootVariants.destructive)),
}

const headerRule = css({
  display: 'flex',
  minWidth: 0,
  flexShrink: 0,
  alignItems: 'center',
  gap: space(2),
  paddingInline: space(3),
  paddingBlockStart: space(3),
  color: 'var(--muted-foreground)',
  [`${destructive} &`]: { color: 'var(--destructive)' },
  [`${small} &`]: { paddingInline: space(2.5), paddingBlockStart: space(2.5) },
  // A link around the title may shrink too.
  '& > :has(> [data-slot="code-block-title"])': { minWidth: 0 },
})

const footerRule = css({
  display: 'flex',
  minWidth: 0,
  flexShrink: 0,
  alignItems: 'center',
  gap: space(2),
  paddingInline: space(3),
  paddingBlockEnd: space(3),
  color: 'var(--muted-foreground)',
  [`${small} &`]: { paddingInline: space(2.5), paddingBlockEnd: space(2.5) },
})

// shadcn truncates a long title. It wraps instead, so a narrow screen or large
// text still shows the whole file name.
const titleRule = css({
  ...text('sm'),
  minWidth: 0,
  fontFamily: 'var(--font-sans)',
  fontWeight: 500,
  color: 'var(--foreground)',
  overflowWrap: 'anywhere',
  [`${destructive} &`]: { color: 'var(--destructive)' },
  [`${small} &`]: text('xs'),
  '& svg': {
    display: 'inline-block',
    verticalAlign: 'middle',
    pointerEvents: 'none',
    width: '0.875rem',
    height: '0.875rem',
  },
  '& > svg': { marginInlineEnd: space(1.5) },
})

// Directly inside a block, without a header, the actions float at its top
// end. They show on hover and whenever focus is inside the block, and always
// on touch screens, so keyboard and touch users reach them too.
const actionsRule = css(
  mergeStyles(
    {
      display: 'flex',
      flexShrink: 0,
      alignItems: 'center',
      gap: space(1),
      marginBlock: space(-1),
      marginInlineStart: 'auto',
      marginInlineEnd: space(-1.5),
      [floating]: {
        position: 'absolute',
        zIndex: 10,
        insetBlockStart: space(2),
        insetInlineEnd: space(2),
        margin: 0,
        opacity: 0,
        // The buttons sit over the code, so the actions bring their own surface.
        borderRadius: 'var(--radius-md)',
        backgroundColor: 'var(--background)',
        boxShadow: '0 0 0 1px color-mix(in oklab, var(--foreground) 10%, transparent)',
      },
      [`${small} > &`]: { insetBlockStart: space(1.5), insetInlineEnd: space(1.5) },
      [`:where(${block}:hover, ${block}:focus-within) > &, ${floating}:has([data-copy-failed])`]: { opacity: 1 },
      '@media (hover: none), (pointer: coarse)': { [floating]: { opacity: 1 } },
    },
    transition('opacity'),
  ),
)

const contentRule = css(
  mergeStyles(
    {
      minWidth: 0,
      minHeight: 0,
      margin: 0,
      padding: space(3),
      overflow: 'auto',
      scrollbarWidth: 'thin',
      fontFamily: 'var(--font-mono)',
      fontSize: 'inherit',
      lineHeight: 1.625,
      textAlign: 'start',
      whiteSpace: 'pre',
      [`:where(${block}:has(> [data-slot="code-block-header"])) > &`]: { paddingBlockStart: space(2) },
      [`:where(${block}:has(> [data-slot="code-block-footer"])) > &`]: { paddingBlockEnd: space(2) },
      // A small block keeps its own padding above a footer, as in shadcn.
      [`${small} > &`]: { padding: space(2.5) },
      [`:where(${block}[data-size="sm"]:has(> [data-slot="code-block-header"])) > &`]: {
        paddingBlockStart: space(1.5),
      },
      '&[data-wrap]': { whiteSpace: 'pre-wrap', overflowWrap: 'break-word' },
      // The block draws the focus ring around the content.
      [`:where(${block}) > &:focus-visible`]: { outline: 'none' },
    },
    // Long lines scroll sideways, and wrapped ones down, so each fades along its axis.
    scrollFade('x'),
    scrollFade('y', { selector: '&[data-wrap]' }),
  ),
)

const codeRule = css({
  display: 'grid',
  minWidth: 'max-content',
  minHeight: '1lh',
  alignContent: 'start',
  font: 'inherit',
  [`${numbered} > &`]: { gridTemplateColumns: 'auto minmax(0, 1fr)' },
  [`${wrapped} > &`]: { minWidth: 0 },
})

const lineRule = css({
  position: 'relative',
  display: 'block',
  minHeight: '1lh',
  marginInline: space(-3),
  paddingInline: space(3),
  [`${small} &`]: { marginInline: space(-2.5), paddingInline: space(2.5) },
  '&::after': {
    position: 'absolute',
    insetBlockStart: 0,
    insetInlineStart: space(1),
    color: 'var(--muted-foreground)',
    userSelect: 'none',
  },
  [`${numbered} &`]: {
    gridColumn: 'span 2',
    display: 'grid',
    gridTemplateColumns: 'subgrid',
    columnGap: space(3),
    counterIncrement: 'line',
  },
  // The numbers are generated content, so a selection leaves them out, and
  // the empty alternative text hides them from screen readers.
  [`${numbered} &::before`]: {
    content: 'counter(line)',
    minWidth: space(6),
    textAlign: 'end',
    color: 'var(--muted-foreground)',
    userSelect: 'none',
  },
  '@supports (content: counter(line) / "")': { [`${numbered} &::before`]: { content: 'counter(line) / ""' } },
  '&[data-variant="highlighted"], &[data-variant="added"]': { backgroundColor: 'var(--muted)' },
  '&[data-variant="added"]::after': { content: '"+"' },
  '&[data-variant="removed"]': { backgroundColor: 'color-mix(in oklab, var(--destructive) 10%, transparent)' },
  '&[data-variant="removed"]::after': { content: '"\\2212"', ...destructiveText },
  // With more contrast, a fifth of the foreground mixes into the muted numbers, which keeps them at 4.5:1 on the red tint.
  ...moreContrast({
    [`${numbered} &[data-variant="removed"]::before`]: {
      color: 'color-mix(in oklab, var(--muted-foreground) 80%, var(--foreground))',
    },
  }),
  // Forced colors drop the tints, so a marked line keeps a bar at its start.
  '@media (forced-colors: active)': {
    '&:not([data-variant="default"])': {
      borderInlineStart: '0.25rem solid Highlight',
      paddingInlineStart: `calc(${space(3)} - 0.25rem)`,
    },
    // The bar takes the marker's gap, so the marker stays clear of the code.
    '&:not([data-variant="default"])::after': { insetInlineStart: 0 },
    [`${small} &:not([data-variant="default"])`]: { paddingInlineStart: `calc(${space(2.5)} - 0.25rem)` },
  },
})

const lineContentRule = css({ minWidth: 0 })

// An empty copy button draws Lucide's icon for its state, without a child.
function iconMask(shapes: string): string {
  let svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>${shapes}</svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") center / contain no-repeat`
}

const copyIcon = iconMask(
  "<rect width='14' height='14' x='8' y='8' rx='2' ry='2'/><path d='M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2'/>",
)
const checkIcon = iconMask("<path d='M20 6 9 17l-5-5'/>")
const failedIcon = iconMask(
  "<circle cx='12' cy='12' r='10'/><line x1='12' x2='12' y1='8' y2='12'/><line x1='12' x2='12.01' y1='16' y2='16'/>",
)

const copyRule = css({
  '&[data-copy-failed]': destructiveText,
  '&:empty::after': {
    content: '""',
    display: 'block',
    flexShrink: 0,
    width: '1rem',
    height: '1rem',
    backgroundColor: 'currentColor',
    mask: copyIcon,
    pointerEvents: 'none',
  },
  '&:empty[data-copied]::after': { mask: checkIcon },
  '&:empty[data-copy-failed]::after': { mask: failedIcon },
  // Button's small sizes draw their icons smaller.
  '&:empty:is([data-size="xs"], [data-size="icon-xs"])::after': { width: '0.75rem', height: '0.75rem' },
  '&:empty[data-size="sm"]::after': { width: '0.875rem', height: '0.875rem' },
  '@media (forced-colors: active)': {
    '&:empty::after': { backgroundColor: 'ButtonText' },
    '&:empty:disabled::after': { backgroundColor: 'GrayText' },
  },
})

const singleColor = [
  /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i,
  /^var\(--[\w-]+\)$/,
  // A color function holds no parentheses, quotes, semicolons or braces, so it can't end the declaration.
  /^(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([\w\s.,%/+-]*\)$/i,
  /^[a-z]+$/i,
]

function isSingleColor(value: string) {
  return singleColor.some((pattern) => pattern.test(value))
}

/** Returns the token color when it's a plain color, or undefined. */
function safeTokenColor(color: string | undefined) {
  let value = color?.trim()
  if (!value) return undefined
  if (isSingleColor(value)) return value

  let pair = /^light-dark\((.*)\)$/i.exec(value)?.[1]
  if (pair === undefined) return undefined

  // Splits at the comma outside the color functions.
  let depth = 0
  let split = -1
  for (let index = 0; index < pair.length; index++) {
    let character = pair[index]
    if (character === '(') depth++
    else if (character === ')') depth--
    else if (character === ',' && depth === 0) {
      if (split !== -1) return undefined
      split = index
    }
  }
  if (split === -1) return undefined

  let [light, dark] = [pair.slice(0, split).trim(), pair.slice(split + 1).trim()]
  return isSingleColor(light) && isSingleColor(dark) ? value : undefined
}

const lineEnding = /\r\n?/g

/**
 * Splits code into lines for CodeBlockLine. It reads Windows and old Mac line
 * endings too, and drops one trailing newline, which would render as an
 * extra empty line.
 */
export function splitCodeLines(code: string): string[] {
  return code.replace(lineEnding, '\n').replace(/\n$/, '').split('\n')
}

/**
 * Splits highlighted tokens into lines for CodeBlockLine's tokens prop. A
 * token that spans a newline becomes a piece on each line, in its color. It
 * reads the same line endings as splitCodeLines, also when a Windows line
 * ending is split across two tokens, and drops one trailing newline.
 */
export function splitTokenLines(tokens: CodeBlockToken[]): CodeBlockToken[][] {
  let line: CodeBlockToken[] = []
  let lines: CodeBlockToken[][] = [line]
  // A token that ends with a carriage return has already broken the line, so
  // a line feed that starts the next token completes that same break.
  let afterCarriageReturn = false

  for (let token of tokens) {
    if (token.text === '') continue
    let text = afterCarriageReturn && token.text.startsWith('\n') ? token.text.slice(1) : token.text
    afterCarriageReturn = token.text.endsWith('\r')

    let pieces = text.replace(lineEnding, '\n').split('\n')
    pieces.forEach((piece, index) => {
      if (index > 0) {
        line = []
        lines.push(line)
      }
      if (piece !== '') line.push({ ...token, text: piece })
    })
  }

  if (lines.length > 1 && line.length === 0) lines.pop()
  return lines
}

/** Drops innerHTML, which a caller could still pass without types, so code never arrives as raw HTML. */
function withoutRawHtml<T extends object>(props: T): T {
  let { innerHTML, ...rest } = props as T & { innerHTML?: unknown }
  void innerHTML
  return rest as T
}

function isEmpty(children: unknown) {
  return (
    children === undefined ||
    children === null ||
    children === false ||
    children === '' ||
    (Array.isArray(children) && children.length === 0)
  )
}

function root(options: CodeBlockOptions = {}): MixInput<HTMLElement> {
  let { variant = 'default', size = 'default' } = options
  return [rootRules[variant], attrs({ 'data-slot': 'code-block', 'data-variant': variant, 'data-size': size })]
}

/** A row above the content for a title and actions, such as a `<div>`. */
function header(): MixInput<HTMLElement> {
  return [headerRule, attrs({ 'data-slot': 'code-block-header' })]
}

/** A file name or a label, with an optional icon, such as a `<span>` or a heading. A long title wraps. */
function title(): MixInput<HTMLElement> {
  return [titleRule, attrs({ 'data-slot': 'code-block-title' })]
}

/** Holds buttons at the end of the header. Directly inside the block, without a header, it floats at the top end. */
function actions(): MixInput<HTMLElement> {
  return [actionsRule, attrs({ 'data-slot': 'code-block-actions' })]
}

/** A row below the content, such as for a Show more button. */
function footer(): MixInput<HTMLElement> {
  return [footerRule, attrs({ 'data-slot': 'code-block-footer' })]
}

/**
 * Makes the `<button>` you render copy `text` exactly, with `clipboardCopy()`
 * from `clipboard.tsx`: data-copied for two seconds once the browser confirms,
 * data-copy-failed on a refusal, and a live region that reads each result. An
 * empty button draws its icon itself.
 */
function copy(text: string, options: CodeBlockCopyOptions = {}): MixInput<HTMLButtonElement> {
  return [copyRule, attrs({ 'data-slot': 'code-block-copy-button' }), clipboardCopy({ ...options, text })]
}

/**
 * Gives your element, such as a `<div>`, the Code Block's surface:
 * `<div mix={codeBlock({ size: 'sm' })}>`. Its roles style the parts inside,
 * and `codeBlock.copy(text)` makes a `<button>` copy. Each look's rule comes
 * first, so your own `css()` after it wins.
 */
export const codeBlock = Object.assign(root, {
  header,
  title,
  actions,
  footer,
  copy,
})

/**
 * The pre and code that show the code, inside the element you give
 * `codeBlock()`. A string child renders as one text node, so it stays cheap
 * while output streams; with lineNumbers, it's split into lines. Your
 * highlighter's `tokens` render as one CodeBlockLine per line. Remix escapes
 * every string, so code renders as text and never runs. It's focusable, so
 * keyboard users can scroll it; pass tabIndex={-1} to remove the tab stop. It
 * always reads left to right.
 */
export function CodeBlockContent(handle: Handle<CodeBlockContentProps>) {
  return () => {
    let { children, tokens, wrap, lineNumbers, startLine = 1, style, mix, ...props } = withoutRawHtml(handle.props)
    let firstLine = Number.isFinite(startLine) ? Math.trunc(startLine) : 1
    let counter = lineNumbers ? `line ${firstLine - 1}` : undefined
    let merged =
      counter === undefined
        ? style
        : typeof style === 'string'
          ? `counter-reset: ${counter}; ${style}`
          : { counterReset: counter, ...style }

    let code = tokens
      ? splitTokenLines(tokens).map((line, index) => <CodeBlockLine key={index} tokens={line} />)
      : typeof children !== 'string'
        ? children
        : lineNumbers
          ? splitCodeLines(children).map((line, index) => <CodeBlockLine key={index}>{line}</CodeBlockLine>)
          : children.replace(lineEnding, '\n')

    return (
      <pre
        data-slot="code-block-content"
        data-wrap={wrap ? '' : undefined}
        data-numbered={lineNumbers ? '' : undefined}
        dir="ltr"
        tabIndex={0}
        {...props}
        style={merged}
        mix={[contentRule, mix]}
      >
        <code data-slot="code-block-code" mix={codeRule}>
          {code}
        </code>
      </pre>
    )
  }
}

/**
 * One line of code. Pass the line's highlighted tokens as tokens, or your own
 * nodes as children. Every line ends with a newline, which renders nothing, so
 * a copied selection keeps its line breaks and blank lines in every engine:
 * Firefox puts no break between the lines' boxes.
 */
export function CodeBlockLine(handle: Handle<CodeBlockLineProps>) {
  return () => {
    let { variant = 'default', tokens, children, mix, ...props } = withoutRawHtml(handle.props)
    let content = tokens
      ? tokens
          .filter((token) => token.text !== '')
          .map((token, index) => {
            let color = safeTokenColor(token.color)
            return (
              <span key={index} data-slot="code-block-token" style={color ? { color } : undefined}>
                {token.text}
              </span>
            )
          })
      : children

    return (
      <span data-slot="code-block-line" data-variant={variant} {...props} mix={[lineRule, mix]}>
        <span data-slot="code-block-line-content" mix={lineContentRule}>
          {isEmpty(content) ? null : content}
          {'\n'}
        </span>
      </span>
    )
  }
}
