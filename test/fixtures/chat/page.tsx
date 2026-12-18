// The Chat examples on one synthetic page, with both themes side by side and
// right-to-left text. It is a test fixture for browser tests and UI reviews,
// not the public site.
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import type { ImportMapData } from 'remix/component/server'

import { ArrowDownIcon } from '../../../registry/lib/icons.tsx'
import { button } from '../../../registry/ui/button.tsx'
import { inputGroup } from '../../../registry/ui/input-group.tsx'
import { messageScroller } from '../../../registry/ui/message-scroller.tsx'
import { ArrowUpIcon } from '../../../registry/examples/model-selector.tsx'
import { PlusIcon, promptInput } from '../../../registry/examples/prompt-input.tsx'
import { suggestion, suggestions } from '../../../registry/examples/suggestion.tsx'
import { chat, ChatDemo, ChatMessages, StopIcon } from '../../../registry/examples/chat.tsx'
import type { ChatMessage, ChatStatus } from '../../../registry/examples/chat.tsx'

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
  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 26rem), 1fr))',
})
const exampleStyles = css({
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  alignContent: 'start',
  gap: space(3),
  margin: 0,
  '& > h3': {
    margin: 0,
    fontSize: 'var(--text-base)',
    lineHeight: 'var(--text-base--line-height)',
    fontWeight: 600,
    overflowWrap: 'anywhere',
  },
})
const mutedStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})
const themesStyles = css({
  display: 'grid',
  gap: space(6),
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 26rem), 1fr))',
})
const themePanelStyles = css({
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  gap: space(4),
  alignContent: 'start',
  padding: space(6),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-xl)',
  backgroundColor: 'var(--background)',
  color: 'var(--foreground)',
  '& h3': { margin: 0, fontSize: 'var(--text-base)', fontWeight: 600 },
  '@media (max-width: 40rem)': { padding: space(4) },
})
const serverOnlyStyles = css({
  height: '30rem',
  padding: space(4),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-xl)',
})

/** A saved thread whose replies are long enough to scroll. */
export const savedThread: ChatMessage[] = [
  { id: 'saved-1', role: 'user', text: 'Where is the theme set up?' },
  {
    id: 'saved-2',
    role: 'assistant',
    text: `In app/root.tsx. The document reads the saved choice from a cookie and writes it as data-theme on <html>, before the page paints:

\`\`\`tsx
<html lang="en" data-theme={theme}>
\`\`\`

Without a saved choice, the attribute stays off and the device's setting applies. The colors themselves are tokens in app/theme.css, each one a light-dark() pair, so a single attribute switches every component at once.

Nothing else in the app sets a theme. The settings page only shows the current one.`,
  },
  { id: 'saved-3', role: 'user', text: 'Which pages use the Card component?' },
  {
    id: 'saved-4',
    role: 'assistant',
    text: `Five pages render a Card:

app/dashboard/page.tsx shows the revenue and the open invoices in two cards.
app/invoices/[id]/page.tsx wraps the invoice summary in one.
app/customers/page.tsx shows each customer as a card in a grid.
app/settings/page.tsx groups the profile, the billing and the team settings in three cards.
app/reports/page.tsx puts each chart in a card with its title.

All of them import it from app/components/ui/card.tsx.`,
    rating: 'up',
  },
]

const serverThread: ChatMessage[] = [
  {
    id: 'server-1',
    role: 'user',
    text: 'Escape this: <img src=x onerror="alert(1)">',
    files: [{ name: 'invoice-<2026>.pdf' }],
  },
  {
    id: 'server-2',
    role: 'assistant',
    text: 'It shows as text: <img src=x onerror="alert(1)">\n\n```html\n<script>alert(1)</script>\n```',
    stopped: true,
  },
  { id: 'server-3', role: 'user', text: 'Add a dark mode toggle to the settings page.' },
  { id: 'server-4', role: 'assistant', text: 'The theme is already set up in app/root.tsx: it writes' },
]

const arabicThread: ChatMessage[] = [
  { id: 'rtl-1', role: 'user', text: 'أين يتم إعداد السمة؟' },
  {
    id: 'rtl-2',
    role: 'assistant',
    text: 'في الملف app/root.tsx. تقرأ الصفحة الاختيار المحفوظ وتكتبه في data-theme على عنصر html قبل أن تُرسم.',
  },
]

/**
 * A conversation the page renders outside any client entry, from Chat's
 * parts: no script runs it, so its actions wait and its field posts to its
 * action.
 */
function ServerChat(
  handle: Handle<{ messages: ChatMessage[]; status: ChatStatus; action: string; prompts: string[] }>,
) {
  return () => {
    let { messages, status, action, prompts } = handle.props

    return (
      <chat.Context status={status}>
        <div mix={chat()}>
          <div mix={chat.thread()}>
            <messageScroller.Context autoScroll>
              <div mix={messageScroller.root()}>
                <div aria-label="Messages" mix={messageScroller.viewport()}>
                  <div mix={[messageScroller.content(), chat.transcript()]}>
                    <ChatMessages messages={messages} status={status} />
                  </div>
                </div>
                <button
                  aria-label="Scroll to the latest message"
                  mix={[button({ variant: 'secondary', size: 'icon-sm' }), messageScroller.toBottom()]}
                >
                  <ArrowDownIcon />
                </button>
              </div>
            </messageScroller.Context>
          </div>
          <div mix={chat.composer()}>
            <div aria-label="Suggestions" mix={suggestions()}>
              {prompts.map((prompt) => (
                <button key={prompt} mix={[button({ variant: 'outline', size: 'sm' }), suggestion(prompt)]}>
                  {prompt}
                </button>
              ))}
            </div>
            <promptInput.Context>
              <form method="post" action={action} mix={promptInput()}>
                <div mix={inputGroup()}>
                  <textarea
                    name="text"
                    aria-label="Message"
                    placeholder="Ask the agent to change your code..."
                    mix={[inputGroup.control(), promptInput.textarea(), chat.field()]}
                  />
                  <div mix={inputGroup.addon({ align: 'block-end' })}>
                    <input type="file" name="files" multiple aria-label="Attach files" mix={promptInput.files()} />
                    <label mix={[button({ variant: 'outline', size: 'icon-sm' }), promptInput.attach()]}>
                      <PlusIcon />
                    </label>
                    <div mix={promptInput.tools()}>
                      <button
                        aria-label="Stop"
                        mix={[inputGroup.button({ size: 'icon-sm', variant: 'outline' }), chat.stop()]}
                      >
                        <StopIcon />
                      </button>
                    </div>
                    <button
                      type="submit"
                      aria-label="Send"
                      mix={[
                        inputGroup.button({ size: 'icon-sm', variant: 'default' }),
                        promptInput.submit(),
                        chat.send(),
                      ]}
                    >
                      <ArrowUpIcon />
                    </button>
                  </div>
                </div>
              </form>
            </promptInput.Context>
            <p mix={chat.notice('The agent is still answering. Stop it, or send once it ends.')} />
          </div>
        </div>
      </chat.Context>
    )
  }
}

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

function Example(handle: Handle<{ title: string; description?: string; children?: RemixNode }>) {
  return () => {
    let { title, description, children } = handle.props

    return (
      <figure mix={exampleStyles} data-example={title}>
        <h3>{title}</h3>
        {description ? <p mix={mutedStyles}>{description}</p> : null}
        {children}
      </figure>
    )
  }
}

function Document(
  handle: Handle<{ title: string; stylesheets: string[]; script?: ScriptEntry; children?: RemixNode }>,
) {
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
          {script ? <ImportMap value={script.importMap} /> : null}
          {script?.preloads.map((href) => (
            <link key={href} rel="modulepreload" href={href} />
          ))}
          {script ? <script type="module" src={script.href}></script> : null}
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
        <ChatDemo messages={savedThread} title="Theme setup" />
      </div>
    )
  }
}

export function ChatExamples(handle: Handle<{ stylesheets: string[]; script: ScriptEntry }>) {
  return () => (
    <Document title="RemixCN Chat examples" stylesheets={handle.props.stylesheets} script={handle.props.script}>
      <main mix={pageStyles}>
        <header mix={headerStyles}>
          <h1 mix={titleStyles}>Chat</h1>
          <p>
            The Chat pattern from registry/examples, rendered on the server and hydrated in its demo's client entry.
          </p>
          <p mix={mutedStyles}>A synthetic test fixture with invented data, not the public site.</p>
        </header>

        <Section
          id="chat"
          title="Chat"
          description="A scripted conversation: AI Messages in a Message Scroller, with Suggestions and a Prompt Input."
        >
          <div mix={gridStyles}>
            <Example
              title="Chat demo"
              description="Starts empty. Send a suggestion or your own message; Stop, Retry, Edit and Reset work too."
            >
              <ChatDemo />
            </Example>
            <Example
              title="Saved thread"
              description="Opens a saved conversation at its end. Scroll back while a reply streams, then jump to the latest message."
            >
              <ChatDemo messages={savedThread} title="Theme setup" />
            </Example>
            <Example
              title="Server only"
              description="Rendered by the page, outside any client entry: a stopped reply, a streaming one, and a field that posts to /echo."
            >
              <div mix={serverOnlyStyles}>
                <ServerChat
                  messages={serverThread}
                  status="streaming"
                  action="/echo"
                  prompts={['Run the build before I ship it.']}
                />
              </div>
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
          description="In right-to-left text, the turns, the actions and the field mirror."
        >
          <div dir="rtl" lang="ar" mix={gridStyles}>
            <Example title="محادثة">
              <ChatDemo messages={arabicThread} title="السمة" />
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
    <Document title="Received" stylesheets={handle.props.stylesheets}>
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
    </Document>
  )
}
