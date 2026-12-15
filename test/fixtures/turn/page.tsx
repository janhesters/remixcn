// The AI Message, Checkpoint and Suggestion examples on one synthetic page,
// with both themes side by side and right-to-left text. It is a test
// fixture for browser tests and UI reviews, not the public site.
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import type { ImportMapData } from 'remix/component/server'

import {
  aiMessage,
  AiMessageCustomContent,
  AiMessageDemo,
  AiMessageText,
  RetryIcon,
} from '../../../registry/examples/ai-message.tsx'
import { BookmarkIcon, checkpoint, CheckpointDemo } from '../../../registry/examples/checkpoint.tsx'
import { suggestion, SuggestionDemo, suggestions } from '../../../registry/examples/suggestion.tsx'
import { button } from '../../../registry/ui/button.tsx'
import { marker } from '../../../registry/ui/marker.tsx'
import { message } from '../../../registry/ui/message.tsx'
import { StreamingReply, SuggestionLog } from './islands.tsx'

interface ScriptEntry {
  href: string
  importMap: ImportMapData
  preloads: readonly string[]
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const shrinkingColumn = 'minmax(0, 1fr)'

const pageStyles = css({
  maxWidth: '72rem',
  marginInline: 'auto',
  padding: space(6),
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  gap: space(12),
  '@media (max-width: 40rem)': { padding: space(4), gap: space(10) },
})
const headerStyles = css({
  display: 'grid',
  gap: space(2),
  '& p': { margin: 0, maxWidth: '40rem', overflowWrap: 'anywhere' },
})
const titleStyles = css({
  margin: 0,
  fontSize: 'var(--text-3xl)',
  lineHeight: 'var(--text-3xl--line-height)',
  fontWeight: 600,
  letterSpacing: '-0.025em',
  overflowWrap: 'anywhere',
})
const sectionStyles = css({ display: 'grid', gridTemplateColumns: shrinkingColumn, gap: space(6) })
const sectionTitleStyles = css({
  margin: 0,
  fontSize: 'var(--text-xl)',
  lineHeight: 'var(--text-xl--line-height)',
  fontWeight: 600,
  overflowWrap: 'anywhere',
})
const gridStyles = css({
  display: 'grid',
  gap: space(6),
  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 22rem), 1fr))',
})
const exampleStyles = css({
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  alignContent: 'start',
  gap: space(3),
  margin: 0,
  padding: space(5),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-xl)',
  '& > h3': {
    margin: 0,
    fontSize: 'var(--text-base)',
    lineHeight: 'var(--text-base--line-height)',
    fontWeight: 600,
    overflowWrap: 'anywhere',
  },
})
const wideStyles = css({ gridColumn: '1 / -1' })
const mutedStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})
const themesStyles = css({
  display: 'grid',
  gap: space(6),
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 22rem), 1fr))',
})
const themePanelStyles = css({
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  gap: space(6),
  alignContent: 'start',
  padding: space(6),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-xl)',
  backgroundColor: 'var(--background)',
  color: 'var(--foreground)',
  '& h3': { margin: 0, fontSize: 'var(--text-base)', fontWeight: 600 },
  '@media (max-width: 40rem)': { padding: space(4) },
})

function Section(handle: Handle<{ id: string; title: string; description: string; children?: RemixNode }>) {
  return () => {
    let { id, title, description, children } = handle.props

    return (
      <section aria-labelledby={id} mix={sectionStyles}>
        <h2 id={id} mix={sectionTitleStyles}>
          {title}
        </h2>
        <p mix={mutedStyles}>{description}</p>
        {children}
      </section>
    )
  }
}

function Example(handle: Handle<{ title: string; description?: string; wide?: boolean; children?: RemixNode }>) {
  return () => {
    let { title, description, wide, children } = handle.props

    return (
      <figure mix={[exampleStyles, wide ? wideStyles : null]} data-example={title}>
        <h3>{title}</h3>
        {description ? <p mix={mutedStyles}>{description}</p> : null}
        {children}
      </figure>
    )
  }
}

function Document(handle: Handle<{ title: string; stylesheets: string[]; script: ScriptEntry; children?: RemixNode }>) {
  return () => {
    let { title, stylesheets, script, children } = handle.props

    return (
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="color-scheme" content="light dark" />
          {stylesheets.map((href) => (
            <link key={href} rel="stylesheet" href={href} />
          ))}
          <title>{title}</title>
          <ImportMap value={script.importMap} />
          {script.preloads.map((href) => (
            <link key={href} rel="modulepreload" href={href} />
          ))}
          <script type="module" src={script.href}></script>
        </head>
        <body>{children}</body>
      </html>
    )
  }
}

function ThemePanel(handle: Handle<{ theme: 'light' | 'dark' }>) {
  return () => {
    let { theme } = handle.props

    return (
      <div data-theme={theme} data-panel={theme} mix={themePanelStyles}>
        <h3>{theme === 'light' ? 'Light' : 'Dark'}</h3>
        <AiMessageCustomContent />
        <CheckpointDemo />
        <SuggestionDemo />
      </div>
    )
  }
}

const serverOnlyStyles = css({
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  gap: space(6),
  width: '100%',
  maxWidth: '24rem',
  minWidth: 0,
})

const escapedReply = 'Escaped: <img src=x onerror="alert(1)">\n\n```html\n<script>alert(1)</script>\n```'

/** Parts the page renders outside any client entry, so no code of theirs runs in the browser. */
function ServerOnly() {
  return () => (
    <div mix={serverOnlyStyles}>
      <aiMessage.Context messageId="server-only" text={escapedReply}>
        <div data-message-id="server-only" mix={message({ from: 'assistant' })}>
          <div mix={aiMessage.content()}>
            <div mix={aiMessage.body()}>
              <AiMessageText text={escapedReply} />
            </div>
            <div mix={aiMessage.actions()}>
              <button aria-label="Copy" mix={[button({ variant: 'ghost', size: 'icon-sm' }), aiMessage.copy()]} />
              <button aria-label="Retry" mix={[button({ variant: 'ghost', size: 'icon-sm' }), aiMessage.retry()]}>
                <RetryIcon />
              </button>
            </div>
          </div>
        </div>
      </aiMessage.Context>
      <checkpoint.Context>
        <div mix={checkpoint.root()}>
          <span mix={checkpoint.content()}>
            <span mix={marker.icon()}>
              <BookmarkIcon />
            </span>
            Draft saved
            <button
              aria-label="Restore to Draft saved"
              mix={[button({ variant: 'outline', size: 'xs' }), checkpoint.restore('server-only')]}
            >
              Restore
            </button>
            <span mix={checkpoint.status('Restored to Draft saved')} />
          </span>
        </div>
      </checkpoint.Context>
      <form action="/echo" method="get">
        <div aria-label="Suggestions sent with the form" mix={suggestions()}>
          {['Fix the failing build', 'Add a loading state'].map((prompt) => (
            <button
              key={prompt}
              type="submit"
              name="prompt"
              mix={[button({ variant: 'outline', size: 'sm' }), suggestion(prompt)]}
            >
              {prompt}
            </button>
          ))}
        </div>
      </form>
    </div>
  )
}

export function TurnExamples(handle: Handle<{ stylesheets: string[]; script: ScriptEntry }>) {
  return () => (
    <Document
      title="RemixCN AI Message, Checkpoint and Suggestion examples"
      stylesheets={handle.props.stylesheets}
      script={handle.props.script}
    >
      <main mix={pageStyles}>
        <header mix={headerStyles}>
          <h1 mix={titleStyles}>AI Message, Checkpoint and Suggestion</h1>
          <p>Every example from registry/examples, rendered on the server and hydrated where it handles events.</p>
          <p mix={mutedStyles}>A synthetic test fixture with invented data, not the public site.</p>
        </header>

        <Section
          id="ai-message"
          title="AI Message"
          description="One turn: the person's message and the agent's reply, with their actions."
        >
          <div mix={gridStyles}>
            <Example
              title="AI Message demo"
              description="The reply streams in. Retry streams it again; Edit puts the question back in the field."
            >
              <AiMessageDemo />
            </Example>
            <Example title="Custom content" description="A reply rendered by its owner, with a rating the owner holds.">
              <AiMessageCustomContent />
            </Example>
            <Example
              title="Streaming reply"
              description="Each press of Next chunk adds a chunk; the log lists every action the owner hears."
            >
              <StreamingReply />
            </Example>
          </div>
        </Section>

        <Section id="checkpoint" title="Checkpoint" description="A point in the conversation to return to.">
          <div mix={gridStyles}>
            <Example
              title="Checkpoint demo"
              description="Restore drops every later message; Continue sends the next one again."
            >
              <CheckpointDemo />
            </Example>
          </div>
        </Section>

        <Section id="suggestion" title="Suggestion" description="Prompts the person sends in one press.">
          <div mix={gridStyles}>
            <Example title="Suggestion demo" description="Pick a suggestion, or type your own message.">
              <SuggestionDemo />
            </Example>
            <Example
              title="Suggestion log"
              description="A narrow row that scrolls and fades; its owner lists every pick."
            >
              <SuggestionLog />
            </Example>
            <Example
              title="Server only"
              description="Rendered by the page, outside any client entry. The suggestions submit their form without JavaScript."
            >
              <ServerOnly />
            </Example>
          </div>
        </Section>

        <Section id="themes" title="Themes" description="data-theme overrides the system preference inside it.">
          <div mix={themesStyles}>
            <ThemePanel theme="light" />
            <ThemePanel theme="dark" />
          </div>
        </Section>

        <Section
          id="direction"
          title="Direction"
          description="In right-to-left text, turns, actions and the fade mirror."
        >
          <div dir="rtl" lang="ar" mix={gridStyles}>
            <Example title="رد">
              <AiMessageCustomContent />
            </Example>
            <Example title="نقطة حفظ">
              <CheckpointDemo />
            </Example>
            <Example title="اقتراحات">
              <SuggestionLog />
            </Example>
          </div>
        </Section>
      </main>
    </Document>
  )
}

const echoStyles = css({ maxWidth: '40rem', margin: '0 auto', padding: space(6), fontFamily: 'var(--font-sans)' })

/** What a form sent, as the server received it. */
export function Echo(handle: Handle<{ stylesheets: string[]; fields: Array<[string, string]> }>) {
  return () => (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {handle.props.stylesheets.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <title>Received</title>
      </head>
      <body>
        <main mix={echoStyles}>
          <h1>Received</h1>
          <ul aria-label="Fields">
            {handle.props.fields.map(([name, value], index) => (
              <li key={index}>
                {name}: {value}
              </li>
            ))}
          </ul>
        </main>
      </body>
    </html>
  )
}
