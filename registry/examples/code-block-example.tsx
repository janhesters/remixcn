// RemixCN Code Block examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { ChevronDownIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { transition } from '#remixcn/lib/styles.ts'
import { bubble } from '#remixcn/ui/bubble.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { codeBlock, CodeBlockContent, CodeBlockLine, splitCodeLines, splitTokenLines } from '#remixcn/ui/code-block.tsx'
import type { CodeBlockLineVariant, CodeBlockToken } from '#remixcn/ui/code-block.tsx'
import { message } from '#remixcn/ui/message.tsx'
import { tabs } from '#remixcn/ui/tabs.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { trace, traceStatusWords } from '#remixcn/ui/trace.tsx'
import { typography } from '#remixcn/components/typography.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4) })
const fieldStyles = css({ display: 'grid', gap: space(1.5), fontSize: 'var(--text-sm)' })
const inputStyles = css({
  minWidth: 0,
  minHeight: space(9),
  paddingInline: space(3),
  border: '1px solid var(--input)',
  borderRadius: 'var(--radius-md)',
  backgroundColor: 'transparent',
  color: 'inherit',
  font: 'inherit',
})

export function TerminalIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" x2="20" y1="19" y2="19" />
    </Icon>
  )
}

export function FileCodeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M10 12.5 8 15l2 2.5" />
      <path d="m14 12.5 2 2.5-2 2.5" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" />
    </Icon>
  )
}

export function WrapTextIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <line x1="3" x2="21" y1="6" y2="6" />
      <path d="M3 12h15a3 3 0 1 1 0 6h-4" />
      <polyline points="16 16 14 18 16 20" />
      <line x1="3" x2="10" y1="18" y2="18" />
    </Icon>
  )
}

export function DownloadIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </Icon>
  )
}

export function RotateCcwIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </Icon>
  )
}

const install = `$ bun add remix@3.0.0
bun add v1.4.2

installed remix@3.0.0

1 package installed [812.00ms]`

const build = `$ bun run build
$ remix build
✓ Compiled 48 modules in 1.9s

Route             Size
/                 4.2 kB
/invoices         7.8 kB
/invoices/:id     3.1 kB`

const error = `TypeError: Cannot read properties of undefined (reading 'amount')
    at openTotal (app/invoices/total.ts:4:38)
    at Array.reduce (<anonymous>)
    at loader (app/routes/invoices.tsx:12:18)`

const source = `import { createRouter } from 'remix/router'

import { listInvoices } from './invoices.ts'

let router = createRouter()

router.get('/invoices', async ({ url }) => {
  let status = url.searchParams.get('status') ?? 'open'
  let invoices = await listInvoices({ status })

  return Response.json(invoices)
})

export { router }`

const middle = `  let overdue = invoices.filter((invoice) => invoice.dueDate < today)
  let reminders = overdue.map((invoice) => ({
    to: invoice.customer.email,
    subject: \`Invoice \${invoice.number} is overdue\`,
  }))

  return reminders
}`

const log = Array.from(
  { length: 40 },
  (_, index) => `[${String(index + 1).padStart(2, '0')}] GET /invoices 200 in ${12 + ((index * 7) % 40)}ms`,
).join('\n')

const diff: Array<{ variant: CodeBlockLineVariant; text: string }> = [
  { variant: 'default', text: 'export function formatTotal(cents: number) {' },
  { variant: 'removed', text: '  return `$${cents / 100}`' },
  { variant: 'added', text: "  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })" },
  { variant: 'added', text: '    .format(cents / 100)' },
  { variant: 'default', text: '}' },
]

// Output from a tool you don't control. It renders as text, and copying it never runs it.
const untrusted = `<script>alert("owned")</script>
<img src=x onerror="alert('owned')">
</code></pre><b>Not bold</b> &amp; not an entity`

// Colors from your own highlighter, such as GitHub's light and dark themes.
// light-dark() picks one by the color scheme, so data-theme reaches them too.
// The light keyword red is darker than GitHub's, so it keeps 4.5:1 on a
// removed line's red tint.
const tone = {
  keyword: 'light-dark(#a40e26, #ff7b72)',
  name: 'light-dark(#8250df, #d2a8ff)',
  string: 'light-dark(#0a3069, #a5d6ff)',
  number: 'light-dark(#0550ae, #79c0ff)',
  comment: 'light-dark(#57606a, #8b949e)',
}

const token = (color?: keyof typeof tone) => (text: string) => ({ text, color: color && tone[color] })
const [keyword, name, string, number, comment, plain] = [
  token('keyword'),
  token('name'),
  token('string'),
  token('number'),
  token('comment'),
  token(),
]

/** What a highlighter you run, such as on the server, might return for a small function. */
export const highlighted: CodeBlockToken[] = [
  comment('// Totals the open invoices of one customer, in cents.\n'),
  keyword('export function '),
  name('openTotal'),
  plain('(invoices: Invoice[], customer: '),
  keyword('string'),
  plain(') {\n  '),
  keyword('let '),
  plain('open = invoices.'),
  name('filter'),
  plain('((invoice) =>\n    invoice.customer === customer && invoice.status === '),
  string("'open'"),
  plain(',\n  )\n\n  '),
  keyword('return '),
  plain('open.'),
  name('reduce'),
  plain('((sum, invoice) => sum + invoice.amount, '),
  number('0'),
  plain(')\n}'),
]

function lines(code: string) {
  return splitCodeLines(code).map((line, index) => <CodeBlockLine key={index}>{line}</CodeBlockLine>)
}

export function CodeBlockPlain() {
  return () => (
    <div mix={codeBlock()}>
      <CodeBlockContent>{build}</CodeBlockContent>
    </div>
  )
}

/** The same output twice: the first block scrolls sideways, and the second one wraps. */
export function CodeBlockWrap() {
  return () => (
    <div mix={stackStyles}>
      <div mix={codeBlock()}>
        <CodeBlockContent>{error}</CodeBlockContent>
      </div>
      <div mix={codeBlock()}>
        <CodeBlockContent wrap>{error}</CodeBlockContent>
      </div>
    </div>
  )
}

export function CodeBlockLineNumbers() {
  return () => (
    <div mix={codeBlock()}>
      <CodeBlockContent lineNumbers>{source}</CodeBlockContent>
    </div>
  )
}

/** A header with a title and a copy button. */
export const CodeBlockWithHeader = clientEntry(import.meta.url, function CodeBlockWithHeader() {
  return () => (
    <div mix={codeBlock()}>
      <div mix={codeBlock.header()}>
        <span mix={codeBlock.title()}>
          <TerminalIcon />
          Terminal
        </span>
        <div mix={codeBlock.actions()}>
          <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(install)]} />
        </div>
      </div>
      <CodeBlockContent>{install}</CodeBlockContent>
    </div>
  )
})

const pressedStyles = css({ '&[aria-pressed="true"]': { color: 'var(--foreground)' } })

function download(code: string, filename: string) {
  let url = URL.createObjectURL(new Blob([code], { type: 'text/plain' }))
  let link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 0)
}

const lint = `$ bun run lint
app/routes/invoices.ts
  18:22  error  'invoices' is possibly 'undefined'. Add a guard before calling filter  typescript(no-unsafe-call)
  42:7   warning  'overdue' is assigned a value but never used  eslint(no-unused-vars)

2 problems (1 error, 1 warning)`

/** The lead: a file with line numbers and highlighted lines, and a wrap toggle, a download and a copy. */
export const CodeBlockDemo = clientEntry(import.meta.url, function CodeBlockDemo(handle: Handle) {
  let wrap = false

  return () => (
    <div mix={codeBlock()}>
      <div mix={codeBlock.header()}>
        <span mix={codeBlock.title()}>
          <FileCodeIcon />
          app/routes/invoices.ts
        </span>
        <div mix={codeBlock.actions()}>
          <WrapButton wrap={wrap} onToggle={() => ((wrap = !wrap), void handle.update())} />
          <button
            aria-label="Download"
            mix={[button({ variant: 'ghost', size: 'icon-xs' }), on('click', () => download(source, 'invoices.ts'))]}
          >
            <DownloadIcon />
          </button>
          <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(source)]} />
        </div>
      </div>
      <CodeBlockContent wrap={wrap} lineNumbers>
        {splitCodeLines(source).map((line, index) => (
          <CodeBlockLine key={index} variant={index >= 4 && index <= 8 ? 'highlighted' : 'default'}>
            {line}
          </CodeBlockLine>
        ))}
      </CodeBlockContent>
    </div>
  )
})

/** A wrap toggle that says its state with aria-pressed. */
function WrapButton(handle: Handle<{ wrap: boolean; onToggle: () => void }>) {
  return () => (
    <button
      aria-label="Wrap lines"
      aria-pressed={handle.props.wrap ? 'true' : 'false'}
      mix={[button({ variant: 'ghost', size: 'icon-xs' }), pressedStyles, on('click', () => handle.props.onToggle())]}
    >
      <WrapTextIcon />
    </button>
  )
}

/**
 * Several actions: a wrap toggle that keeps its own state and says it with
 * aria-pressed, a download, and a copy.
 */
export const CodeBlockWithActions = clientEntry(import.meta.url, function CodeBlockWithActions(handle: Handle) {
  let wrap = true

  return () => (
    <div mix={codeBlock()}>
      <div mix={codeBlock.header()}>
        <span mix={codeBlock.title()}>
          <TerminalIcon />
          Terminal
        </span>
        <div mix={codeBlock.actions()}>
          <WrapButton wrap={wrap} onToggle={() => ((wrap = !wrap), void handle.update())} />
          <button
            aria-label="Download"
            mix={[button({ variant: 'ghost', size: 'icon-xs' }), on('click', () => download(lint, 'lint.log'))]}
          >
            <DownloadIcon />
          </button>
          <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(lint)]} />
        </div>
      </div>
      <CodeBlockContent wrap={wrap}>{lint}</CodeBlockContent>
    </div>
  )
})

/** Without a header, the actions float at the top end and show on hover and focus. */
export const CodeBlockFloatingActions = clientEntry(import.meta.url, function CodeBlockFloatingActions() {
  return () => (
    <div mix={codeBlock()}>
      <div mix={codeBlock.actions()}>
        <button
          aria-label="Copy install command"
          mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy('bun add remix@3.0.0')]}
        />
      </div>
      <CodeBlockContent>bun add remix@3.0.0</CodeBlockContent>
    </div>
  )
})

export const CodeBlockDestructive = clientEntry(import.meta.url, function CodeBlockDestructive() {
  return () => (
    <div mix={codeBlock({ variant: 'destructive' })}>
      <div mix={codeBlock.header()}>
        <span mix={codeBlock.title()}>Error</span>
        <div mix={codeBlock.actions()}>
          <button
            aria-label="Copy error"
            mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(error)]}
          />
        </div>
      </div>
      <CodeBlockContent wrap>{error}</CodeBlockContent>
    </div>
  )
})

/** Added and removed lines. The copy button copies the patch, with a +, a - or a space before each line. */
export const CodeBlockDiff = clientEntry(import.meta.url, function CodeBlockDiff() {
  let markers = { added: '+', removed: '-', default: ' ', highlighted: ' ' }
  let patch = diff.map((line) => `${markers[line.variant]}${line.text}`).join('\n')

  return () => (
    <div mix={codeBlock()}>
      <div mix={codeBlock.header()}>
        <span mix={codeBlock.title()}>app/invoices/format.ts</span>
        <div mix={codeBlock.actions()}>
          <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(patch)]} />
        </div>
      </div>
      <CodeBlockContent lineNumbers>
        {diff.map((line, index) => (
          <CodeBlockLine key={index} variant={line.variant}>
            {line.text}
          </CodeBlockLine>
        ))}
      </CodeBlockContent>
    </div>
  )
})

export function CodeBlockHighlightedLines() {
  return () => (
    <div mix={codeBlock()}>
      <CodeBlockContent lineNumbers>
        {splitCodeLines(source).map((line, index) => (
          <CodeBlockLine key={index} variant={index >= 6 && index <= 11 ? 'highlighted' : 'default'}>
            {line}
          </CodeBlockLine>
        ))}
      </CodeBlockContent>
    </div>
  )
}

const heightStyles = css({ maxHeight: '12rem' })

/** A capped height: the content scrolls inside the block. */
export const CodeBlockHeight = clientEntry(import.meta.url, function CodeBlockHeight() {
  return () => (
    <div mix={codeBlock()}>
      <div mix={codeBlock.header()}>
        <span mix={codeBlock.title()}>Logs</span>
        <div mix={codeBlock.actions()}>
          <button aria-label="Copy logs" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(log)]} />
        </div>
      </div>
      <CodeBlockContent mix={heightStyles}>{log}</CodeBlockContent>
    </div>
  )
})

const centerStyles = css({ justifyContent: 'center' })
// The chevron turns while the content is expanded; reduced motion skips the turn's animation.
const chevronStyles = css({
  '& svg': transition('transform'),
  '&[aria-expanded="true"] svg': { transform: 'rotate(180deg)' },
})

/**
 * Show more: the footer's button caps the content at 16rem while it is
 * collapsed, points aria-controls at it, and shows all of it once expanded.
 * With scroll, the expanded content keeps a 24rem cap and scrolls instead.
 */
export const CodeBlockShowMore = clientEntry(
  import.meta.url,
  function CodeBlockShowMore(handle: Handle<{ scroll?: boolean }>) {
    let collapsedStyles = css({ maxHeight: '16rem', overflowY: 'hidden' })
    let expandedStyles = css({ maxHeight: '24rem' })
    let expanded = false

    return () => {
      let content = `${handle.id}-content`
      let code = `${source}\n\n${middle}`

      return (
        <div mix={codeBlock()}>
          <div mix={codeBlock.header()}>
            <span mix={codeBlock.title()}>app/routes/invoices.ts</span>
            <div mix={codeBlock.actions()}>
              <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(code)]} />
            </div>
          </div>
          <CodeBlockContent
            id={content}
            lineNumbers
            mix={expanded ? (handle.props.scroll ? expandedStyles : null) : collapsedStyles}
          >
            {code}
          </CodeBlockContent>
          <div mix={[codeBlock.footer(), centerStyles]}>
            <button
              aria-expanded={expanded ? 'true' : 'false'}
              aria-controls={content}
              mix={[
                button({ variant: 'ghost', size: 'xs' }),
                chevronStyles,
                on('click', () => {
                  expanded = !expanded
                  void handle.update()
                }),
              ]}
            >
              <ChevronDownIcon data-icon="inline-start" />
              {expanded ? 'Show less' : 'Show more'}
            </button>
          </div>
        </div>
      )
    }
  },
)

/**
 * Show more with a cap: collapsed, the content stops at 16rem; expanded, it
 * keeps a larger cap of 24rem and scrolls, so a long file doesn't take over
 * the page.
 */
export const CodeBlockMaxHeight = clientEntry(import.meta.url, function CodeBlockMaxHeight(handle: Handle) {
  let collapsedStyles = css({ maxHeight: '16rem', overflowY: 'hidden' })
  let expandedStyles = css({ maxHeight: '24rem' })
  let expanded = false

  return () => {
    let content = `${handle.id}-content`
    let code = `${source}\n\n${middle}`

    return (
      <div mix={codeBlock()}>
        <div mix={codeBlock.header()}>
          <span mix={codeBlock.title()}>app/routes/invoices.ts</span>
          <div mix={codeBlock.actions()}>
            <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(code)]} />
          </div>
        </div>
        <CodeBlockContent id={content} lineNumbers mix={expanded ? expandedStyles : collapsedStyles}>
          {code}
        </CodeBlockContent>
        <div mix={[codeBlock.footer(), centerStyles]}>
          <button
            aria-expanded={expanded ? 'true' : 'false'}
            aria-controls={content}
            mix={[
              button({ variant: 'ghost', size: 'xs' }),
              chevronStyles,
              on('click', () => {
                expanded = !expanded
                void handle.update()
              }),
            ]}
          >
            <ChevronDownIcon data-icon="inline-start" />
            {expanded ? 'Show less' : 'Show more'}
          </button>
        </div>
      </div>
    )
  }
})

/** Tokens from your own highlighter, split into lines with splitTokenLines(). */
export function CodeBlockHighlighted() {
  return () => (
    <div mix={codeBlock()}>
      <div mix={codeBlock.header()}>
        <span mix={codeBlock.title()}>app/invoices/total.ts</span>
      </div>
      <CodeBlockContent lineNumbers>
        {splitTokenLines(highlighted).map((line, index) => (
          <CodeBlockLine key={index} tokens={line} />
        ))}
      </CodeBlockContent>
    </div>
  )
}

/**
 * Each language's tokens from your highlighter, one file per block. A
 * language it doesn't know comes back as one plain token.
 */
export function CodeBlockLanguages() {
  // Colors from your highlighter, such as GitHub's light and dark themes.
  let color = {
    keyword: 'light-dark(#a40e26, #ff7b72)',
    name: 'light-dark(#8250df, #d2a8ff)',
    string: 'light-dark(#0a3069, #a5d6ff)',
    number: 'light-dark(#0550ae, #79c0ff)',
  }
  let samples: Array<{ title: string; tokens: CodeBlockToken[] }> = [
    {
      title: 'app/styles.css',
      tokens: [
        { text: '@import ', color: color.keyword },
        { text: '"./theme.css"', color: color.string },
        { text: ';\n\n' },
        { text: ':root', color: color.name },
        { text: ' {\n  ' },
        { text: '--radius', color: color.name },
        { text: ': ' },
        { text: '0.625rem', color: color.number },
        { text: ';\n}' },
      ],
    },
    {
      title: 'scripts/greet.py',
      tokens: [
        { text: 'def ', color: color.keyword },
        { text: 'greet', color: color.name },
        { text: '(name: ' },
        { text: 'str', color: color.number },
        { text: ') -> ' },
        { text: 'str', color: color.number },
        { text: ':\n    ' },
        { text: 'return ', color: color.keyword },
        { text: 'f"Hello, {name}!"', color: color.string },
      ],
    },
    {
      title: 'notes.txt',
      tokens: [{ text: "A language your highlighter doesn't know renders as plain text." }],
    },
  ]
  let stack = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'calc(var(--spacing) * 4)' })

  return () => (
    <div mix={stack}>
      {samples.map((sample) => (
        <div key={sample.title} mix={codeBlock()}>
          <div mix={codeBlock.header()}>
            <span mix={codeBlock.title()}>{sample.title}</span>
          </div>
          <CodeBlockContent>
            {splitTokenLines(sample.tokens).map((line, index) => (
              <CodeBlockLine key={index} tokens={line} />
            ))}
          </CodeBlockContent>
        </div>
      ))}
    </div>
  )
}

/**
 * Terminal output with its colors: ansiTokens() reads each line's color
 * escape codes into tokens, and dim text takes the muted color. Colors don't
 * carry from one line to the next. The copy button copies the text without
 * the codes.
 */
export const CodeBlockTerminalOutput = clientEntry(import.meta.url, function CodeBlockTerminalOutput() {
  let escape = '\u001b['
  let output = [
    '$ bun test',
    `${escape}32m✓${escape}39m app/invoices/format.test.ts ${escape}2m(4 tests)${escape}22m`,
    `${escape}32m✓${escape}39m app/invoices/parse.test.ts ${escape}2m(7 tests)${escape}22m`,
    `${escape}31m✗${escape}39m app/invoices/total.test.ts ${escape}2m(3 tests | 1 failed)${escape}22m`,
    '',
    `${escape}31mAssertionError: expected 1200 to be 1250${escape}39m`,
    '',
    `Tests  ${escape}31m1 failed${escape}39m | ${escape}32m13 passed${escape}39m (14)`,
  ].join('\n')
  let colors: Record<string, string> = {
    '31': 'light-dark(#a40e26, #ff7b72)',
    '32': 'light-dark(#116329, #56d364)',
  }

  function ansiTokens(line: string): CodeBlockToken[] {
    let [first = '', ...rest] = line.split(escape)
    let tokens: CodeBlockToken[] = []
    let foreground: string | undefined
    let dim = false
    let push = (text: string) => {
      if (text) tokens.push({ text, color: foreground ?? (dim ? 'var(--muted-foreground)' : undefined) })
    }

    push(first)
    for (let part of rest) {
      let end = part.indexOf('m')
      for (let code of part.slice(0, end).split(';')) {
        if (code === '' || code === '0') [foreground, dim] = [undefined, false]
        else if (code === '2') dim = true
        else if (code === '22') dim = false
        else if (code === '39') foreground = undefined
        else if (code in colors) foreground = colors[code]
      }
      push(part.slice(end + 1))
    }

    return tokens
  }

  let lines = splitCodeLines(output).map(ansiTokens)
  let text = lines.map((line) => line.map((piece) => piece.text).join('')).join('\n')

  return () => (
    <div mix={codeBlock()}>
      <div mix={codeBlock.header()}>
        <span mix={codeBlock.title()}>
          <TerminalIcon />
          Terminal
        </span>
        <div mix={codeBlock.actions()}>
          <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(text)]} />
        </div>
      </div>
      <CodeBlockContent wrap>
        {lines.map((line, index) => (
          <CodeBlockLine key={index} tokens={line} />
        ))}
      </CodeBlockContent>
    </div>
  )
})

/**
 * A reply in Markdown whose fenced code becomes a Code Block, with its
 * language as the title and your highlighter's tokens. markdownParts() splits
 * paragraphs and fences, also while the reply streams: a fence without its
 * closing marker yet is incomplete, so the copy button waits for it. It
 * starts complete; Replay streams it again.
 */
export const CodeBlockMarkdown = clientEntry(
  import.meta.url,
  function CodeBlockMarkdown(handle: Handle<{ step?: number; interval?: number }>) {
    let color = {
      keyword: 'light-dark(#a40e26, #ff7b72)',
      name: 'light-dark(#8250df, #d2a8ff)',
      number: 'light-dark(#0550ae, #79c0ff)',
    }
    // What your highlighter returns for the fenced code, once it's complete.
    let highlighted: CodeBlockToken[] = [
      { text: 'export function ', color: color.keyword },
      { text: 'debounce', color: color.name },
      { text: '(run: () => ' },
      { text: 'void', color: color.keyword },
      { text: ', delay = ' },
      { text: '300', color: color.number },
      { text: ') {\n  ' },
      { text: 'let ', color: color.keyword },
      { text: 'timeout: ' },
      { text: 'ReturnType', color: color.name },
      { text: '<' },
      { text: 'typeof ', color: color.keyword },
      { text: 'setTimeout> | ' },
      { text: 'undefined', color: color.keyword },
      { text: '\n\n  ' },
      { text: 'return ', color: color.keyword },
      { text: '() => {\n    ' },
      { text: 'clearTimeout', color: color.name },
      { text: '(timeout)\n    timeout = ' },
      { text: 'setTimeout', color: color.name },
      { text: '(run, delay)\n  }\n}' },
    ]
    let fence = '```'
    let reply = [
      'Wrap the search in a `debounce` function. It runs once the input stops changing for `delay` milliseconds.',
      '',
      `${fence}ts`,
      highlighted.map((piece) => piece.text).join(''),
      fence,
      '',
      "Call the debounced search from the input's `input` event, so the app searches once the reader pauses.",
    ].join('\n')

    type Part =
      { kind: 'paragraph'; text: string } | { kind: 'code'; language: string; code: string; complete: boolean }

    // Paragraphs and fenced code. A marker that's still arriving shows nothing.
    function markdownParts(markdown: string): Part[] {
      let pieces = markdown.replace(/(?<!`)`{1,2}$/, '').split(fence)

      return pieces.flatMap((piece, index): Part[] => {
        if (index % 2 === 0) {
          return piece
            .split(/\n{2,}/)
            .map((text) => text.trim())
            .filter(Boolean)
            .map((text) => ({ kind: 'paragraph', text }))
        }
        let newline = piece.indexOf('\n')
        return [
          {
            kind: 'code',
            language: newline === -1 ? piece : piece.slice(0, newline),
            code: newline === -1 ? '' : piece.slice(newline + 1).replace(/\n$/, ''),
            complete: index < pieces.length - 1,
          },
        ]
      })
    }

    // The highlighted tokens of the code that has arrived so far.
    function tokensUpTo(length: number) {
      let rest = length
      return highlighted.flatMap((piece) => {
        let text = piece.text.slice(0, Math.max(rest, 0))
        rest -= piece.text.length
        return text ? [{ ...piece, text }] : []
      })
    }

    let inlineCode = css({
      paddingInline: 'calc(var(--spacing) * 1)',
      paddingBlock: 'calc(var(--spacing) * 0.5)',
      borderRadius: 'var(--radius-sm)',
      backgroundColor: 'var(--muted)',
      fontFamily: 'var(--font-mono)',
      fontSize: '0.9em',
    })

    // Inline code between backticks.
    function inline(text: string) {
      return text.split('`').map((piece, index) =>
        index % 2 === 1 ? (
          <code key={index} mix={inlineCode}>
            {piece}
          </code>
        ) : (
          piece
        ),
      )
    }

    let layout = css({
      display: 'flex',
      flexDirection: 'column',
      gap: 'calc(var(--spacing) * 4)',
      width: '100%',
      minHeight: '28rem',
      paddingBlock: 'calc(var(--spacing) * 6)',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--text-sm--line-height)',
      '& p': { margin: 0 },
    })
    let answer = css({ gap: 'calc(var(--spacing) * 3)' })
    let replayRow = css({ display: 'flex', marginBlockStart: 'auto' })
    let position = reply.length
    let timer: ReturnType<typeof setInterval> | undefined

    function stop() {
      clearInterval(timer)
      timer = undefined
    }

    handle.signal.addEventListener('abort', stop)

    function replay() {
      stop()
      position = 0
      void handle.update()
      timer = setInterval(() => {
        position = Math.min(reply.length, position + (handle.props.step ?? 4))
        if (position === reply.length) stop()
        void handle.update()
      }, handle.props.interval ?? 30)
    }

    return () => {
      let done = position === reply.length

      return (
        <div mix={layout}>
          <div mix={message({ from: 'user' })}>
            <div mix={message.content()}>
              <div mix={bubble({ align: 'end', variant: 'muted' })}>
                <div mix={bubble.content()}>How do I debounce a search input?</div>
              </div>
            </div>
          </div>
          <div mix={message()}>
            <div mix={[message.content(), answer]}>
              {markdownParts(reply.slice(0, position)).map((part, index) =>
                part.kind === 'paragraph' ? (
                  <p key={index}>{inline(part.text)}</p>
                ) : (
                  <div key={index} mix={codeBlock()}>
                    <div mix={codeBlock.header()}>
                      <span mix={codeBlock.title()}>{part.language || 'text'}</span>
                      <div mix={codeBlock.actions()}>
                        <button
                          aria-label="Copy"
                          disabled={!part.complete}
                          mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(part.code)]}
                        />
                      </div>
                    </div>
                    <CodeBlockContent aria-busy={part.complete ? undefined : 'true'}>
                      {splitTokenLines(tokensUpTo(part.code.length)).map((line, lineIndex) => (
                        <CodeBlockLine key={lineIndex} tokens={line} />
                      ))}
                    </CodeBlockContent>
                  </div>
                ),
              )}
            </div>
          </div>
          <div mix={replayRow}>
            <button disabled={!done} mix={[button({ variant: 'outline', size: 'sm' }), on('click', replay)]}>
              <RotateCcwIcon data-icon="inline-start" />
              Replay
            </button>
          </div>
        </div>
      )
    }
  },
)

const added = `$ bun add remix@3.0.0
bun add v1.4.2
installed remix@3.0.0
1 package installed [1.20s]`

/** The default and the small size, `size="sm"`, one above the other. */
export const CodeBlockSmall = clientEntry(import.meta.url, function CodeBlockSmall() {
  return () => (
    <div mix={stackStyles}>
      {(['default', 'sm'] as const).map((size) => (
        <div key={size} mix={codeBlock({ size: size })}>
          <div mix={codeBlock.header()}>
            <span mix={codeBlock.title()}>
              <TerminalIcon />
              Terminal
            </span>
            <div mix={codeBlock.actions()}>
              <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(added)]} />
            </div>
          </div>
          <CodeBlockContent wrap>{added}</CodeBlockContent>
        </div>
      ))}
    </div>
  )
})

const traceOutput = `$ node --version
v24.18.0`
const traceError = `$ bun run dev
Error: listen EADDRINUSE: address already in use :::3000
    at Server.setupListenHandle [as _listen2] (node:net:1908:16)`
const traceOutputStyles = css({ maxHeight: '16rem' })

/** Small blocks inside a trace: a command's output, and a failed one's error. */
export const CodeBlockTrace = clientEntry(import.meta.url, function CodeBlockTrace() {
  return () => (
    <div mix={trace()}>
      <collapsible.Context defaultOpen>
        <div>
          <button mix={[trace.trigger(), collapsible.trigger()]}>
            <span mix={trace.line()}>
              <span mix={trace.icon()}>
                <TerminalIcon />
              </span>
              <span mix={trace.title()}>Ran node --version</span>
            </span>
          </button>
          <div mix={[trace.content(), collapsible.panel()]}>
            <div mix={codeBlock({ size: 'sm' })}>
              <CodeBlockContent wrap mix={traceOutputStyles}>
                {traceOutput}
              </CodeBlockContent>
            </div>
          </div>
        </div>
      </collapsible.Context>
      <collapsible.Context defaultOpen>
        <div>
          <button mix={[trace.trigger(), collapsible.trigger()]}>
            <span mix={trace.line({ status: 'error' })}>
              <span mix={trace.icon()}>
                <TerminalIcon />
              </span>
              <span mix={trace.title()}>Failed to run bun run dev</span>
              <span mix={trace.status()}>{traceStatusWords('error')}</span>
            </span>
          </button>
          <div mix={[trace.content(), collapsible.panel()]}>
            <div mix={codeBlock({ variant: 'destructive', size: 'sm' })}>
              <CodeBlockContent wrap mix={traceOutputStyles}>
                {traceError}
              </CodeBlockContent>
            </div>
          </div>
        </div>
      </collapsible.Context>
    </div>
  )
})

const files = [
  { id: 'route', title: 'app/routes/invoices.ts', code: source },
  {
    id: 'page',
    title: 'app/invoices/page.tsx',
    code: `export function InvoicesPage() {
  return () => <InvoiceList invoices={invoices} />
}`,
  },
  { id: 'env', title: '.env.local', code: 'BILLING_API_KEY=your-api-key' },
]

/** One file per tab, each in its own block with a copy button. */
export const CodeBlockTabs = clientEntry(import.meta.url, function CodeBlockTabs() {
  return () => (
    <tabs.Context defaultValue="route">
      <div mix={tabs.root()}>
        <div aria-label="Files" mix={tabs.list()}>
          {files.map((file) => (
            <button key={file.id} mix={tabs.tab({ value: file.id })}>
              {file.title.split('/').at(-1)}
            </button>
          ))}
        </div>
        {files.map((file) => (
          <div key={file.id} mix={tabs.panel({ value: file.id })}>
            <div mix={codeBlock()}>
              <div mix={codeBlock.header()}>
                <span mix={codeBlock.title()}>{file.title}</span>
                <div mix={codeBlock.actions()}>
                  <button
                    aria-label="Copy"
                    mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(file.code)]}
                  />
                </div>
              </div>
              <CodeBlockContent lineNumbers>{file.code}</CodeBlockContent>
            </div>
          </div>
        ))}
      </div>
    </tabs.Context>
  )
})

const handler = `export async function action({ request }: { request: Request }) {
  let invoice = await createInvoice(await request.formData())
  return Response.json(invoice, { status: 201 })
}`
const conversationStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(4),
  width: '100%',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& p': { margin: 0 },
})
const answerStyles = css({ gap: space(3) })

/** A block inside an assistant's reply, between its paragraphs. */
export const CodeBlockMessage = clientEntry(import.meta.url, function CodeBlockMessage() {
  return () => (
    <div mix={conversationStyles}>
      <div mix={message({ from: 'user' })}>
        <div mix={message.content()}>
          <div mix={bubble({ align: 'end', variant: 'muted' })}>
            <div mix={bubble.content()}>How do I create an invoice from a form?</div>
          </div>
        </div>
      </div>
      <div mix={message()}>
        <div mix={[message.content(), answerStyles]}>
          <p>Add an action to the route that reads the form:</p>
          <div mix={codeBlock()}>
            <div mix={codeBlock.header()}>
              <span mix={codeBlock.title()}>app/routes/invoices.ts</span>
              <div mix={codeBlock.actions()}>
                <button
                  aria-label="Copy"
                  mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(handler)]}
                />
              </div>
            </div>
            <CodeBlockContent>{handler}</CodeBlockContent>
          </div>
          <p>The form posts to it, also before any script runs.</p>
        </div>
      </div>
    </div>
  )
})

const articleStyles = css({ width: '100%', '& > [data-slot="code-block"]': { marginBlock: space(6) } })

/** A block in an article, between the Typography recipe's heading and paragraphs. */
export const CodeBlockTypeset = clientEntry(import.meta.url, function CodeBlockTypeset() {
  return () => (
    <article mix={[typography(), articleStyles]}>
      <h3>Create an invoice</h3>
      <p>
        Add an <code>action</code> to the route that reads the form and saves it.
      </p>
      <div mix={codeBlock()}>
        <div mix={codeBlock.header()}>
          <span mix={codeBlock.title()}>
            <FileCodeIcon />
            app/routes/invoices.ts
          </span>
          <div mix={codeBlock.actions()}>
            <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(handler)]} />
          </div>
        </div>
        <CodeBlockContent lineNumbers>{handler}</CodeBlockContent>
      </div>
      <p>The form posts to it natively, so the invoice is saved before the page's script runs.</p>
    </article>
  )
})

export function CodeBlockStartLine() {
  return () => (
    <div mix={codeBlock()}>
      <div mix={codeBlock.header()}>
        <span mix={codeBlock.title()}>app/invoices/reminders.ts</span>
      </div>
      <CodeBlockContent lineNumbers startLine={995}>
        {middle}
      </CodeBlockContent>
    </div>
  )
}

/** In right-to-left text the header and its actions mirror, and the code still reads left to right. */
export const CodeBlockRtl = clientEntry(
  import.meta.url,
  function CodeBlockRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        copy: 'نسخ',
        copied: 'تم النسخ',
        failed: 'تعذّر النسخ',
        intro: 'أنشئ ملف المسار وأعد قائمة الفواتير.',
      },
      he: {
        copy: 'העתק',
        copied: 'הועתק',
        failed: 'ההעתקה נכשלה',
        intro: 'צור את קובץ הנתיב והחזר את רשימת החשבוניות.',
      },
      en: {
        copy: 'Copy',
        copied: 'Copied',
        failed: "Couldn't copy",
        intro: 'Create the route file and return the list of invoices.',
      },
    }

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]

      return (
        <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={stackStyles}>
          <p>{text.intro}</p>
          <div mix={codeBlock()}>
            <div mix={codeBlock.header()}>
              <span mix={codeBlock.title()}>
                <FileCodeIcon />
                app/routes/invoices.ts
              </span>
              <div mix={codeBlock.actions()}>
                <button
                  aria-label={text.copy}
                  mix={[
                    button({ variant: 'ghost', size: 'icon-xs' }),
                    codeBlock.copy(source, { copiedLabel: text.copied, failedLabel: text.failed }),
                  ]}
                />
              </div>
            </div>
            <CodeBlockContent lineNumbers>{source}</CodeBlockContent>
          </div>
          <div mix={codeBlock({ size: 'sm' })}>
            <div mix={codeBlock.actions()}>
              <button
                aria-label={text.copy}
                mix={[
                  button({ variant: 'ghost', size: 'icon-xs' }),
                  codeBlock.copy(install, { copiedLabel: text.copied, failedLabel: text.failed }),
                ]}
              />
            </div>
            <CodeBlockContent>{install}</CodeBlockContent>
          </div>
        </div>
      )
    }
  },
)

export function CodeBlockEmpty() {
  return () => (
    <div mix={codeBlock()}>
      <CodeBlockContent>{''}</CodeBlockContent>
    </div>
  )
}

export function CodeBlockSmallDestructive() {
  return () => (
    <div mix={codeBlock({ variant: 'destructive', size: 'sm' })}>
      <CodeBlockContent wrap>{error}</CodeBlockContent>
    </div>
  )
}

export function CodeBlockWrapLineNumbers() {
  return () => (
    <div mix={codeBlock()}>
      <div mix={codeBlock.header()}>
        <span mix={codeBlock.title()}>app/invoices/reminders.ts</span>
      </div>
      <CodeBlockContent wrap lineNumbers>
        {middle}
      </CodeBlockContent>
    </div>
  )
}

const diffTokens: Array<{ variant: CodeBlockLineVariant; tokens: CodeBlockToken[] }> = [
  { variant: 'default', tokens: [keyword('export function '), name('formatTotal'), plain('(cents: number) {')] },
  { variant: 'removed', tokens: [plain('  '), keyword('return '), string('`$${cents / 100}`')] },
  {
    variant: 'added',
    tokens: [
      plain('  '),
      keyword('return new '),
      plain('Intl.'),
      name('NumberFormat'),
      plain('('),
      string("'en-US'"),
      plain(', { style: '),
      string("'currency'"),
      plain(', currency: '),
      string("'USD'"),
      plain(' }).'),
      name('format'),
      plain('(cents / '),
      number('100'),
      plain(')'),
    ],
  },
  { variant: 'default', tokens: [plain('}')] },
]

export function CodeBlockDiffWrap() {
  return () => (
    <div mix={codeBlock()}>
      <div mix={codeBlock.header()}>
        <span mix={codeBlock.title()}>app/invoices/format.ts</span>
      </div>
      <CodeBlockContent wrap lineNumbers startLine={12}>
        {diffTokens.map((line, index) => (
          <CodeBlockLine key={index} variant={line.variant} tokens={line.tokens} />
        ))}
      </CodeBlockContent>
    </div>
  )
}

/** A title without actions, actions without a header, and a very long title that wraps. */
export const CodeBlockHeaderEdges = clientEntry(import.meta.url, function CodeBlockHeaderEdges() {
  return () => (
    <div mix={stackStyles}>
      <div mix={codeBlock()}>
        <div mix={codeBlock.header()}>
          <span mix={codeBlock.title()}>Title only</span>
        </div>
        <CodeBlockContent>{"console.log('title, no actions')"}</CodeBlockContent>
      </div>
      <div mix={codeBlock()}>
        <div mix={codeBlock.actions()}>
          <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(install)]} />
        </div>
        <CodeBlockContent>{install}</CodeBlockContent>
      </div>
      <div mix={codeBlock()}>
        <div mix={codeBlock.header()}>
          <span mix={codeBlock.title()}>
            <FileCodeIcon />
            app/routes/(billing)/customers/[customerId]/invoices/[invoiceId]/reminders/schedule.tsx
          </span>
          <div mix={codeBlock.actions()}>
            <button
              aria-label="Copy"
              mix={[
                button({ variant: 'ghost', size: 'icon-xs' }),
                codeBlock.copy('export default function Schedule() {}'),
              ]}
            />
          </div>
        </div>
        <CodeBlockContent>{'export default function Schedule() {}'}</CodeBlockContent>
      </div>
    </div>
  )
})

export const CodeBlockSingleLine = clientEntry(import.meta.url, function CodeBlockSingleLine() {
  return () => (
    <div mix={stackStyles}>
      <div mix={codeBlock()}>
        <div mix={codeBlock.header()}>
          <span mix={codeBlock.title()}>Install</span>
          <div mix={codeBlock.actions()}>
            <button
              aria-label="Copy"
              mix={[
                button({ variant: 'ghost', size: 'icon-xs' }),
                codeBlock.copy('npx shadcn@latest add @remixcn/code-block'),
              ]}
            />
          </div>
        </div>
        <CodeBlockContent>npx shadcn@latest add @remixcn/code-block</CodeBlockContent>
      </div>
      <div mix={codeBlock()}>
        <div mix={codeBlock.header()}>
          <span mix={codeBlock.title()}>output.log</span>
        </div>
        <CodeBlockContent>{''}</CodeBlockContent>
      </div>
      <div mix={codeBlock()}>
        <CodeBlockContent>bun run dev</CodeBlockContent>
      </div>
    </div>
  )
})

export const CodeBlockSmallCombinations = clientEntry(import.meta.url, function CodeBlockSmallCombinations() {
  return () => (
    <div mix={stackStyles}>
      <div mix={codeBlock({ size: 'sm' })}>
        <div mix={codeBlock.header()}>
          <span mix={codeBlock.title()}>app/invoices/format.ts</span>
          <div mix={codeBlock.actions()}>
            <button
              aria-label="Copy"
              mix={[
                button({ variant: 'ghost', size: 'icon-xs' }),
                codeBlock.copy(diff.map((line) => line.text).join('\n')),
              ]}
            />
          </div>
        </div>
        <CodeBlockContent lineNumbers>
          {diff.map((line, index) => (
            <CodeBlockLine key={index} variant={line.variant}>
              {line.text}
            </CodeBlockLine>
          ))}
        </CodeBlockContent>
      </div>
      <div mix={codeBlock({ size: 'sm' })}>
        <CodeBlockContent lineNumbers startLine={995}>
          {middle}
        </CodeBlockContent>
      </div>
    </div>
  )
})

const streamed = source
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })

/**
 * Code that arrives a few characters at a time, as from a model. Each new
 * value renders at once, and the copy button waits until the code is
 * complete. It starts complete; Replay streams it again.
 */
export const CodeBlockStreaming = clientEntry(
  import.meta.url,
  function CodeBlockStreaming(handle: Handle<{ step?: number; interval?: number }>) {
    let position = streamed.length
    let timer: ReturnType<typeof setInterval> | undefined

    function stop() {
      clearInterval(timer)
      timer = undefined
    }

    handle.signal.addEventListener('abort', stop)

    function replay() {
      stop()
      position = 0
      void handle.update()
      timer = setInterval(() => {
        position = Math.min(streamed.length, position + (handle.props.step ?? 3))
        if (position === streamed.length) stop()
        void handle.update()
      }, handle.props.interval ?? 16)
    }

    return () => {
      let code = streamed.slice(0, position)
      let done = position === streamed.length

      return (
        <div mix={stackStyles}>
          <div mix={codeBlock()}>
            <div mix={codeBlock.header()}>
              <span mix={codeBlock.title()}>app/routes/invoices.ts</span>
              <div mix={codeBlock.actions()}>
                <button
                  aria-label="Copy"
                  disabled={!done}
                  mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(code)]}
                />
              </div>
            </div>
            <CodeBlockContent lineNumbers aria-busy={done ? undefined : 'true'}>
              {lines(code)}
            </CodeBlockContent>
          </div>
          <div mix={rowStyles}>
            <button disabled={!done} mix={[button({ variant: 'outline', size: 'sm' }), on('click', replay)]}>
              <RotateCcwIcon data-icon="inline-start" />
              Replay
            </button>
          </div>
        </div>
      )
    }
  },
)

/** Untrusted output renders as text, and the copy button copies it exactly. */
export const CodeBlockUntrusted = clientEntry(import.meta.url, function CodeBlockUntrusted() {
  return () => (
    <div mix={codeBlock()}>
      <div mix={codeBlock.header()}>
        <span mix={codeBlock.title()}>tool-output.html</span>
        <div mix={codeBlock.actions()}>
          <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(untrusted)]} />
        </div>
      </div>
      <CodeBlockContent wrap lineNumbers>
        {untrusted}
      </CodeBlockContent>
    </div>
  )
})

/** A copy button in a form copies without sending it; only the submit button does. */
export const CodeBlockInForm = clientEntry(
  import.meta.url,
  function CodeBlockInForm(handle: Handle<{ action: string }>) {
    return () => {
      let email = `${handle.id}-email`
      let command = 'npx shadcn@latest add @remixcn/code-block'

      return (
        <form action={handle.props.action} method="post" mix={stackStyles}>
          <div mix={fieldStyles}>
            <label for={email}>Send the setup steps to</label>
            <input id={email} name="email" type="email" required defaultValue="dev@acme.example" mix={inputStyles} />
          </div>
          <div mix={codeBlock()}>
            <div mix={codeBlock.actions()}>
              <button
                aria-label="Copy setup command"
                mix={[button({ variant: 'ghost', size: 'icon-xs' }), codeBlock.copy(command)]}
              />
            </div>
            <CodeBlockContent>{command}</CodeBlockContent>
          </div>
          <div mix={rowStyles}>
            <button type="submit" name="intent" value="send-steps" mix={button()}>
              Send steps
            </button>
          </div>
        </form>
      )
    }
  },
)
