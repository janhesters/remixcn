// A source pane: code as text in a Code Block, with a copy button that says
// whether the copy worked. The code arrives as a string prop, so it renders
// as text on the server and in the browser and never runs. An example's
// source shows with line numbers, colored by highlight.ts, which runs in both
// places, so the browser renders the server's lines.
import { clientEntry, css, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  splitTokenLines,
} from '../../../../registry/ui/code-block.tsx'
import { highlight } from './highlight.ts'

export interface SourcePaneProps {
  /** The pane's title, such as the file or the example's name. */
  title: string
  /** The text it shows and copies, exactly. */
  code: string
  /** What the copy button copies, for its name, such as "the ButtonForm source". */
  label: string
  /** Colors TypeScript and JSX, and numbers the lines. */
  highlighted?: boolean
}

// Long code scrolls inside the pane, so the page keeps its place.
const contentStyles = css({ maxHeight: '24rem' })

export const SourcePane = clientEntry(import.meta.url, function SourcePane(handle: Handle<SourcePaneProps>) {
  return () => {
    let { title, code, label, highlighted = false } = handle.props

    return (
      <CodeBlock data-docs-source="">
        <CodeBlockHeader>
          <CodeBlockTitle>{title}</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton
              value={code}
              aria-label={`Copy ${label}`}
              copiedLabel={`Copied ${label}`}
              failedLabel={`Couldn't copy ${label}`}
            />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent aria-label={title} lineNumbers={highlighted} mix={contentStyles}>
          {highlighted
            ? splitTokenLines(highlight(code)).map((line, index) => <CodeBlockLine key={index} tokens={line} />)
            : code}
        </CodeBlockContent>
      </CodeBlock>
    )
  }
})

/**
 * A copy button for a pane the server rendered as plain text: it copies the
 * text its Code Block shows, so the page carries the code once, not again
 * in the button's props.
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
      <CodeBlockCopyButton
        value={value}
        aria-label={`Copy ${label}`}
        copiedLabel={`Copied ${label}`}
        failedLabel={`Couldn't copy ${label}`}
        mix={read}
      />
    )
  }
})
