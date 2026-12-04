import * as examples from '../../../../../registry/examples/code-block-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'code-block',
  keywords: ['code', 'pre', 'terminal', 'log', 'diff', 'syntax highlighting', 'copy', 'line numbers'],
  usage: `import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from '#remixcn/ui/code-block.tsx'

<CodeBlock>
  <CodeBlockHeader>
    <CodeBlockTitle>Terminal</CodeBlockTitle>
    <CodeBlockActions>
      <CodeBlockCopyButton value={output} />
    </CodeBlockActions>
  </CodeBlockHeader>
  <CodeBlockContent>{output}</CodeBlockContent>
</CodeBlock>`,
  usageNotes: () => (
    <>
      <P>
        Code, terminal output, logs and diffs sit in a native <Code>{'<pre>'}</Code> and <Code>{'<code>'}</Code>.
        Anatomy: <Code>CodeBlock</Code> holds an optional <Code>CodeBlockHeader</Code> with a title and actions, the{' '}
        <Code>CodeBlockContent</Code> with a string or <Code>CodeBlockLine</Code>s, and an optional{' '}
        <Code>CodeBlockFooter</Code>. Without a header, <Code>CodeBlockActions</Code> floats at the top end.
      </P>
      <P>
        RemixCN adds no highlighter. Run the one you like, such as on the server or at build time, and pass its tokens
        to <Code>CodeBlockLine</Code>; <Code>splitTokenLines()</Code> splits a flat token list into lines.
      </P>
    </>
  ),
  examples: {
    lead: 'CodeBlockDemo',
    // The reference's order, for the examples it shows too.
    order: [
      'CodeBlockPlain',
      'CodeBlockWithHeader',
      'CodeBlockWithActions',
      'CodeBlockFloatingActions',
      'CodeBlockLineNumbers',
      'CodeBlockStartLine',
      'CodeBlockWrap',
      'CodeBlockHighlightedLines',
      'CodeBlockDiff',
      'CodeBlockHeight',
      'CodeBlockShowMore',
      'CodeBlockMaxHeight',
      'CodeBlockSmall',
      'CodeBlockDestructive',
      'CodeBlockTrace',
      'CodeBlockTabs',
      'CodeBlockMessage',
      'CodeBlockTypeset',
      'CodeBlockRtl',
      'CodeBlockHighlighted',
      'CodeBlockLanguages',
      'CodeBlockTerminalOutput',
      'CodeBlockStreaming',
      'CodeBlockMarkdown',
    ],
    // The reference's previews grow with their content (h-auto), so tabs and Show more stay where they are.
    alignStart: true,
    // The reference shows each example at max-w-md, and its demo at max-w-lg.
    widths: Object.fromEntries(
      Object.keys(examples)
        .filter((name) => name.startsWith('CodeBlock'))
        .map((name) => [name, name === 'CodeBlockDemo' ? '32rem' : '28rem']),
    ),
    module: examples,
    props: { CodeBlockInForm: { action: '/deployments' } },
    descriptions: {
      CodeBlockPlain: 'Code alone, in a block that scrolls sideways.',
      CodeBlockWrap: 'Long lines wrap, `wrap`.',
      CodeBlockLineNumbers: 'Line numbers that a selection leaves out, `lineNumbers`.',
      CodeBlockDestructive: 'An error, `variant="destructive"`, with its own copy button.',
      CodeBlockDiff: 'Added and removed lines, each a `CodeBlockLine` with its variant.',
      CodeBlockHighlightedLines: 'Lines picked out with the highlighted variant.',
      CodeBlockEmpty: 'An empty block keeps its height.',
      CodeBlockSmall: 'The default size and the small one, `size="sm"`, for tool output.',
      CodeBlockSmallDestructive: 'A small error.',
      CodeBlockWrapLineNumbers: 'Wrapped lines keep one number each.',
      CodeBlockStartLine: 'Numbers that start where an excerpt starts, `startLine`.',
      CodeBlockDiffWrap: 'A highlighted diff that wraps, from line 12.',
      CodeBlockSingleLine: 'One line with a header, an empty log, and one line alone.',
      CodeBlockSmallCombinations: 'The small size with a diff, line numbers and actions.',
    },
  },
  keyboard: [
    ['Tab', 'Reaches the actions and a block that scrolls.'],
    ['Arrow keys', 'Scroll a focused block that is wider or taller than its room.'],
    ['Enter, Space', 'Copy, on the copy button.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The copy button says Copied in a status only after the clipboard confirms, and says so when the browser refuses.
        Name it by what it copies when a page has several, such as “Copy error”.
      </li>
      <li>
        Added and removed lines show a + or − marker as well as a tint, so a diff never relies on color alone. The
        markers and line numbers are generated content, so a selection leaves them out.
      </li>
      <li>
        For a wrap toggle, keep the state yourself and say it with <Code>aria-pressed</Code>, as the Actions example
        does.
      </li>
    </List>
  ),
  forms: () => (
    <P>
      The copy button is <Code>type="button"</Code>: in a form it copies without sending it, as the In a form example
      shows.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      Every part but the copy button is static HTML: the code, the line numbers, the variants and the scrolling all
      work. The copy button is disabled until it runs inside your client entry, so it never looks ready while a click
      would do nothing.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Remix escapes every string, so markup in the code renders as text, and <Code>CodeBlockContent</Code> takes no{' '}
        <Code>innerHTML</Code>. The copy button copies its <Code>value</Code> exactly, line endings included.
      </li>
      <li>
        While code streams in, render each new value, disable the copy button, and set <Code>aria-busy="true"</Code> on
        the content until it's complete, as the Streaming example does.
      </li>
      <li>
        Cap the height with <Code>mix={'{css({ maxHeight: "12rem" })}'}</Code>; the content scrolls inside. In
        right-to-left text the header mirrors and the code still reads left to right.
      </li>
    </List>
  ),
  replaces: [
    [
      'class-variance-authority',
      'The `variant`, `size` and line `variant` props, read by each part’s own `css()` rule.',
    ],
  ],
  related: ['message', 'trace', 'button'],
})
