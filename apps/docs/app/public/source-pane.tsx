// Source panes: code as text in a Code Block, with a copy button that says
// whether the copy worked. Code is colored by highlight.ts, which runs on the
// server and in the browser alike, so the browser renders the server's
// lines. Each colored piece is a span that names its tone, and one rule per
// pane gives the tones their colors, so a piece costs a few bytes of HTML.
import { clientEntry, css, ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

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

// Long code scrolls inside the pane, so the page keeps its place.
const contentStyles = css({ maxHeight: '24rem' })

/**
 * An example's source, colored, with its lines numbered. Its copy button
 * copies the code it gets, exactly, which numbered lines can't give back.
 */
export const SourcePane = clientEntry(import.meta.url, function SourcePane(handle: Handle<SourcePaneProps>) {
  return () => {
    let { title, code, label, language = 'tsx' } = handle.props

    return (
      <div data-docs-source="" data-language={language} mix={codeBlock()}>
        <div mix={codeBlock.header()}>
          <span mix={codeBlock.title()}>{title}</span>
          <div mix={codeBlock.actions()}>
            <button
              aria-label={`Copy ${label}`}
              mix={[
                button({ variant: 'ghost', size: 'icon-xs' }),
                codeBlock.copy(code, { copiedLabel: `Copied ${label}`, failedLabel: `Couldn't copy ${label}` }),
              ]}
            />
          </div>
        </div>
        <CodeBlockContent aria-label={title} lineNumbers mix={[contentStyles, toneRule]}>
          {toneLines(code, language).map((line, index) => (
            <CodeBlockLine key={index}>{toneNodes(line)}</CodeBlockLine>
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
