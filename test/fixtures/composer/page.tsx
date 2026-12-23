// The Context, Model Selector and Prompt Input examples on one synthetic
// page, with both themes side by side, right-to-left text, and the patterns
// rendered outside any client entry. It is a test fixture for browser tests
// and UI reviews, not the public site. Every model, number and file is made
// up, and nothing leaves the page but the forms that post to /echo.
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import type { ImportMapData } from 'remix/component/server'

import { ContextExample, ContextLimits, contextMeter } from '../../../registry/examples/context.tsx'
import { ChevronDownIcon } from '../../../registry/lib/icons.tsx'
import {
  ArrowUpIcon,
  ModelSelectorExample,
  exampleProviders,
  modelSelector,
  modelSelectorEfforts,
} from '../../../registry/examples/model-selector.tsx'
import { PlusIcon, PromptInputExample, PromptInputForm, promptInput } from '../../../registry/examples/prompt-input.tsx'
import { pending } from '../../../registry/lib/navigation.ts'
import { button } from '../../../registry/ui/button.tsx'
import { menu } from '../../../registry/ui/dropdown-menu.tsx'
import { hoverCard } from '../../../registry/ui/hover-card.tsx'
import { inputGroup } from '../../../registry/ui/input-group.tsx'
import { progress } from '../../../registry/ui/progress.tsx'
import { ComposerRtl } from './islands.tsx'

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
// A long path such as registry/examples may break, so large text still reflows.
const headerStyles = css({
  display: 'grid',
  gap: space(2),
  '& p': { margin: 0, maxWidth: '40rem', overflowWrap: 'anywhere' },
})
// The long title may break anywhere, so it fits 320px with text at 200%.
const titleStyles = css({
  margin: 0,
  overflowWrap: 'anywhere',
  fontSize: 'var(--text-3xl)',
  lineHeight: 'var(--text-3xl--line-height)',
  fontWeight: 600,
  letterSpacing: '-0.025em',
})
const sectionStyles = css({ display: 'grid', gridTemplateColumns: shrinkingColumn, gap: space(6) })
const sectionTitleStyles = css({
  margin: 0,
  fontSize: 'var(--text-xl)',
  lineHeight: 'var(--text-xl--line-height)',
  fontWeight: 600,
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
  padding: space(5),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-xl)',
  '& > h3': { margin: 0, fontSize: 'var(--text-base)', lineHeight: 'var(--text-base--line-height)', fontWeight: 600 },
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
  gap: space(5),
  alignContent: 'start',
  padding: space(6),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-xl)',
  '& h3': { margin: 0, fontSize: 'var(--text-base)', fontWeight: 600 },
})
const echoListStyles = css({
  display: 'grid',
  gap: space(1),
  margin: 0,
  '& dt': { fontWeight: 600 },
  '& dd': { margin: 0 },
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

function Example(
  handle: Handle<{ id: string; title: string; description?: string; wide?: boolean; children?: RemixNode }>,
) {
  return () => {
    let { id, title, description, wide, children } = handle.props

    return (
      <figure mix={[exampleStyles, wide ? wideStyles : null]} data-example={id}>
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
        <ContextExample />
        <ModelSelectorExample model="claude-sonnet-4-5" effort="high" />
        <PromptInputExample />
      </div>
    )
  }
}

export function ComposerExamples(handle: Handle<{ stylesheets: string[]; script: ScriptEntry }>) {
  return () => (
    <Document
      title="RemixCN Context, Model Selector and Prompt Input examples"
      stylesheets={handle.props.stylesheets}
      script={handle.props.script}
    >
      <main mix={pageStyles}>
        <header mix={headerStyles}>
          <h1 mix={titleStyles}>Context, Model Selector and Prompt Input</h1>
          <p>The AI Elements composer patterns from registry/examples, rendered on the server and hydrated.</p>
          <p mix={mutedStyles}>
            A synthetic test fixture with made-up models, token counts and files, not the public site. Nothing is sent
            to a model: the native forms post to /echo, which shows what the server received.
          </p>
        </header>

        <Section id="context" title="Context" description="How much of the context window the conversation used.">
          <div mix={gridStyles}>
            <Example id="context-example" title="Context" description="Rest the pointer on the button or focus it.">
              <ContextExample />
            </Example>
            <Example
              id="context-limits"
              title="Limits"
              description="Early, near the limit, past it, and without a known limit."
            >
              <ContextLimits />
            </Example>
          </div>
        </Section>

        <Section id="model-selector" title="Model Selector" description="The model and how hard it thinks.">
          <div mix={gridStyles}>
            <Example
              id="model-selector-example"
              title="Model Selector"
              description="Send reads both choices from the form."
              wide
            >
              <ModelSelectorExample />
            </Example>
          </div>
        </Section>

        <Section
          id="prompt-input"
          title="Prompt Input"
          description="Attach files, pick a model, and send with Enter. Shift+Enter adds a line."
        >
          <div mix={gridStyles}>
            <Example id="prompt-input-example" title="Prompt Input" description="Shows what it would send." wide>
              <PromptInputExample />
            </Example>
            <Example
              id="prompt-input-form"
              title="Native form"
              description="Posts the text, the files and the model to /echo."
              wide
            >
              <PromptInputForm action="/echo" />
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
          description="In right-to-left text, the buttons and the menus swap sides."
        >
          <div mix={gridStyles}>
            <Example id="composer-rtl" title="Arabic" wide>
              <ComposerRtl />
            </Example>
          </div>
        </Section>

        <Section
          id="server-only"
          title="Without a client entry"
          description="The page renders these itself, so no script runs them: the server's HTML alone."
        >
          <div mix={gridStyles}>
            <Example id="server-only-context" title="Context">
              <div>
                <hoverCard.Context>
                  <button mix={contextMeter.trigger()}>8% context</button>
                  <hoverCard.Portal>
                    <div mix={contextMeter.content()}>
                      <div mix={contextMeter.header()}>
                        <span mix={contextMeter.title()}>Context</span>
                        <span mix={contextMeter.used()}>10.7k / 128k</span>
                      </div>
                      <div aria-label="Context used" mix={progress({ value: 8 })}>
                        <div mix={progress.indicator()} />
                      </div>
                    </div>
                  </hoverCard.Portal>
                </hoverCard.Context>
              </div>
            </Example>
            <Example id="server-only-prompt-input" title="Prompt Input" wide>
              <promptInput.Context>
                <form method="post" action="/echo" mix={promptInput()}>
                  <div mix={inputGroup()}>
                    <textarea
                      name="text"
                      aria-label="Message"
                      placeholder="Ask the agent to change your code..."
                      mix={[inputGroup.control(), promptInput.textarea()]}
                    />
                    <div mix={inputGroup.addon({ align: 'block-end' })}>
                      <input type="file" name="files" multiple aria-label="Attach files" mix={promptInput.files()} />
                      <label mix={[button({ variant: 'outline', size: 'icon-sm' }), promptInput.attach()]}>
                        <PlusIcon />
                      </label>
                      <div mix={promptInput.tools()}>
                        <menu.Context>
                          <button mix={modelSelector.trigger()}>
                            <span mix={modelSelector.value()}>
                              <span mix={modelSelector.label({ hidden: true })}>Model: </span>
                              GPT-5
                            </span>
                            <ChevronDownIcon data-icon="inline-end" />
                          </button>
                          <div mix={[menu.content(), css({ width: '12rem' })]}>
                            {exampleProviders.map((provider, index) => [
                              index > 0 ? (
                                <div key={`separator-${provider.name}`} role="separator" mix={menu.separator()} />
                              ) : null,
                              <menu.RadioContext key={provider.name} value="gpt-5">
                                <div mix={menu.radioGroup()}>
                                  <div mix={menu.label()}>{provider.name}</div>
                                  {provider.models.map((item) => (
                                    <button key={item.id} mix={menu.radioItem({ value: item.id, closeOnClick: true })}>
                                      {item.name}
                                    </button>
                                  ))}
                                </div>
                              </menu.RadioContext>,
                            ])}
                          </div>
                        </menu.Context>
                        <input type="hidden" name="model" value="gpt-5" />
                        <menu.Context>
                          <button mix={modelSelector.trigger()}>
                            <span mix={modelSelector.value()}>
                              <span mix={modelSelector.label()}>Effort</span> Medium
                            </span>
                            <ChevronDownIcon data-icon="inline-end" />
                          </button>
                          <div mix={[menu.content(), css({ width: '9rem' })]}>
                            <menu.RadioContext value="medium">
                              <div mix={menu.radioGroup()}>
                                <div mix={menu.label()}>Effort</div>
                                {modelSelectorEfforts.map((item) => (
                                  <button key={item.id} mix={menu.radioItem({ value: item.id, closeOnClick: true })}>
                                    {item.name}
                                  </button>
                                ))}
                              </div>
                            </menu.RadioContext>
                          </div>
                        </menu.Context>
                        <input type="hidden" name="effort" value="medium" />
                      </div>
                      <button
                        type="submit"
                        aria-label="Send"
                        mix={[inputGroup.button({ size: 'icon-sm', variant: 'default' }), promptInput.submit()]}
                      >
                        <ArrowUpIcon />
                      </button>
                    </div>
                  </div>
                </form>
              </promptInput.Context>
            </Example>
            <Example id="server-only-native-form" title="Without a Context" wide>
              <form method="post" action="/echo" mix={[promptInput(), pending()]}>
                <div mix={inputGroup()}>
                  <textarea name="prompt" aria-label="Prompt" mix={[inputGroup.control(), promptInput.textarea()]} />
                  <div mix={inputGroup.addon({ align: 'inline-end' })}>
                    <button type="submit" aria-label="Send" mix={[button({ size: 'icon-sm' }), promptInput.submit()]}>
                      <ArrowUpIcon />
                    </button>
                  </div>
                </div>
              </form>
            </Example>
          </div>
        </Section>
      </main>
    </Document>
  )
}

export function Echo(
  handle: Handle<{ stylesheets: string[]; method: string; path: string; fields: Array<[string, string]> }>,
) {
  return () => {
    let { stylesheets, method, path, fields } = handle.props

    return (
      <Document title="Received" stylesheets={stylesheets}>
        <main mix={pageStyles}>
          <h1 mix={titleStyles}>Received</h1>
          <p data-echo="request">
            {method} {path}
          </p>
          <dl mix={echoListStyles} data-echo="fields">
            {fields.map(([name, value], index) => (
              <div key={`${name}-${index}`}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <a href="/">Back to the examples</a>
        </main>
      </Document>
    )
  }
}
