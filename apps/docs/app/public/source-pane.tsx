// Source panes: code as text in a Code Block, with a copy button that says
// whether the copy worked. Code is colored by highlight.ts, which runs on the
// server and in the browser alike, so the browser renders the server's
// lines. Each colored piece is a span that names its tone, and one rule per
// pane gives the tones their colors, so a piece costs a few bytes of HTML.
import { clientEntry, css, ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { mergeStyles, moreContrast, visuallyHidden } from '../../../../registry/lib/styles.ts'
import { button } from '../../../../registry/ui/button.tsx'
import { codeBlock, CodeBlockContent, CodeBlockLine } from '../../../../registry/ui/code-block.tsx'
import { highlightColors, tokenize } from './highlight.ts'
import type { Language, ToneToken } from './highlight.ts'

/** Colors the tones of the pieces inside an element, for a pane or a peek that shows colored code. */
export const toneRule = css(
  Object.fromEntries(
    Object.entries(highlightColors).map(([tone, color]) => [`& [data-tone="${tone}"]`, { color }]),
  ) as Parameters<typeof css>[0],
)

/** The pieces of code as nodes: a colored piece as a span that names its tone, the rest as text. */
export function toneNodes(tokens: ToneToken[]): RemixNode[] {
  return tokens.map((token, index) =>
    token.tone ? (
      <span key={index} data-tone={token.tone}>
        {token.text}
      </span>
    ) : (
      token.text
    ),
  )
}

/**
 * Colored code without line numbers, as one box: Code Block lays out the
 * children of its code as rows, one per line it numbers, so the pieces share
 * one row and the code's own newlines break it.
 */
export function ToneText(handle: Handle<{ tokens: ToneToken[] }>) {
  return () => <span>{toneNodes(handle.props.tokens)}</span>
}

/**
 * Colored code in lines, as CodeBlockLine numbers them. It reads Windows line
 * endings too, and drops one trailing newline, as splitTokenLines does.
 */
export function toneLines(code: string, language: Language): ToneToken[][] {
  let line: ToneToken[] = []
  let lines: ToneToken[][] = [line]
  for (let token of tokenize(code.replace(/\r\n?/g, '\n'), language)) {
    token.text.split('\n').forEach((piece, index) => {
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

export interface SourcePaneProps {
  /** The pane's title, such as the example's name. */
  title: string
  /** The text it shows and copies, exactly. */
  code: string
  /** What the copy button copies, for its name, such as "the ButtonForm source". */
  label: string
  /** The code's language, TSX unless it says otherwise. */
  language?: Language
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

/** The colors of the code box in an example's frame, as shadcn's docs draw it (#1482). */
export const codeSurface = 'light-dark(oklch(0.98 0 0), oklch(0.2 0 0))'
export const codeForeground = 'light-dark(var(--foreground), oklch(0.708 0 0))'

/**
 * Numbered lines, marked with data-docs-line, in the pane and its closed
 * peek alike. The numbers keep their place while a long line scrolls, and
 * they're generated content, so a selection leaves them out.
 */
export const numberedLines = css({
  counterReset: 'line',
  '& [data-docs-line]': {
    display: 'block',
    minHeight: '1lh',
    // Code without a tone, in the color shadcn's highlighter gives it.
    color: 'light-dark(#24292e, #e1e4e8)',
    margin: 0,
    paddingBlock: '1px',
    paddingInline: 0,
    counterIncrement: 'line',
  },
  '& [data-docs-line]::before': mergeStyles(
    {
      content: 'counter(line)',
      position: 'sticky',
      insetInlineStart: 0,
      display: 'inline-block',
      boxSizing: 'border-box',
      width: space(16),
      paddingInlineEnd: space(6),
      textAlign: 'end',
      color: 'light-dark(oklch(0.56 0 0), oklch(0.72 0 0))',
      backgroundColor: codeSurface,
      userSelect: 'none',
    },
    moreContrast({ color: 'var(--muted-foreground)' }),
  ),
  // The empty alternative text hides the numbers from screen readers.
  '@supports (content: counter(line) / "")': { '& [data-docs-line]::before': { content: 'counter(line) / ""' } },
})

const contentFocused = '&:has(> [data-slot="code-block-content"]:focus-visible)'
const paneStyles = {
  // The frame around it draws the border and the corners, and cuts off what
  // reaches past it, so the focus ring stays inside.
  root: css({
    border: 0,
    borderRadius: 0,
    backgroundColor: 'transparent',
    color: codeForeground,
    [contentFocused]: { outlineOffset: '-2px', borderRadius: '0 0 var(--radius-2xl) var(--radius-2xl)' },
  }),
  title: css(visuallyHidden),
  // Long code scrolls inside the pane, so the page keeps its place.
  content: css({
    maxHeight: '18rem',
    paddingBlock: space(3.5),
    paddingInline: 0,
    lineHeight: 1.75,
    scrollbarWidth: 'none',
    maskImage: 'none',
  }),
  copy: css({
    position: 'absolute',
    insetBlockStart: space(3),
    insetInlineEnd: space(4),
    zIndex: 10,
    backgroundColor: codeSurface,
    color: codeForeground,
    '&:hover': { backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' },
  }),
}

/**
 * An example's source in the code box of its frame, colored, with its lines
 * numbered. Its title is there for screen readers and the page's Markdown
 * twin, since the box shows none, as shadcn's doesn't. Its copy button
 * copies the code it gets, exactly, which numbered lines can't give back.
 */
export const SourcePane = clientEntry(import.meta.url, function SourcePane(handle: Handle<SourcePaneProps>) {
  return () => {
    let { title, code, label, language = 'tsx' } = handle.props

    return (
      <div data-docs-source="" data-language={language} mix={[codeBlock(), paneStyles.root]}>
        <span mix={[codeBlock.title(), paneStyles.title]}>{title}</span>
        <button
          aria-label={`Copy ${label}`}
          mix={[
            button({ variant: 'ghost', size: 'icon-sm' }),
            paneStyles.copy,
            codeBlock.copy(code, { copiedLabel: `Copied ${label}`, failedLabel: `Couldn't copy ${label}` }),
          ]}
        />
        <CodeBlockContent aria-label={title} lineNumbers mix={[paneStyles.content, numberedLines, toneRule]}>
          {toneLines(code, language).map((line, index) => (
            <CodeBlockLine key={index} data-docs-line="">
              {toneNodes(line)}
            </CodeBlockLine>
          ))}
        </CodeBlockContent>
      </div>
    )
  }
})

/**
 * A copy button for a pane the server rendered: it copies the text its Code
 * Block shows, so the page carries the code once, not again in the button's
 * props. Colored pieces are text too, so it copies the code exactly.
 */
export const CopyShownCode = clientEntry(import.meta.url, function CopyShownCode(handle: Handle<{ label: string }>) {
  let value = ''

  let read = ref<HTMLButtonElement>((node) => {
    let code = node.closest('[data-slot="code-block"]')?.querySelector('[data-slot="code-block-code"]')
    value = code?.textContent ?? ''
    void handle.update()
  })

  return () => {
    let { label } = handle.props
    return (
      <button
        aria-label={`Copy ${label}`}
        mix={[
          button({ variant: 'ghost', size: 'icon-xs' }),
          read,
          codeBlock.copy(value, { copiedLabel: `Copied ${label}`, failedLabel: `Couldn't copy ${label}` }),
        ]}
      />
    )
  }
})
