import type { DocsPage } from '../page.ts'
import { patternNames } from '../reference.ts'
import { A, Code, List, P, Section, Snippet } from '../ui.tsx'
import { page as aiMessage } from './ai-elements/ai-message.tsx'
import { page as chainOfThought } from './ai-elements/chain-of-thought.tsx'
import { page as chat } from './ai-elements/chat.tsx'
import { page as checkpoint } from './ai-elements/checkpoint.tsx'
import { page as confirmation } from './ai-elements/confirmation.tsx'
import { page as context } from './ai-elements/context.tsx'
import { page as fileTree } from './ai-elements/file-tree.tsx'
import { page as inlineCitation } from './ai-elements/inline-citation.tsx'
import { page as modelSelector } from './ai-elements/model-selector.tsx'
import { page as plan } from './ai-elements/plan.tsx'
import { page as promptInput } from './ai-elements/prompt-input.tsx'
import { page as queue } from './ai-elements/queue.tsx'
import { page as reasoning } from './ai-elements/reasoning.tsx'
import { page as sources } from './ai-elements/sources.tsx'
import { page as stackTrace } from './ai-elements/stack-trace.tsx'
import { page as subagent } from './ai-elements/subagent.tsx'
import { page as suggestion } from './ai-elements/suggestion.tsx'
import { page as task } from './ai-elements/task.tsx'
import { page as terminal } from './ai-elements/terminal.tsx'
import { page as testResults } from './ai-elements/test-results.tsx'
import { page as tool } from './ai-elements/tool.tsx'
import { PageGrid } from './components.tsx'

/** The AI Elements pattern pages, in alphabetical order. */
export const aiElementPages: DocsPage[] = [
  aiMessage,
  chainOfThought,
  chat,
  checkpoint,
  confirmation,
  context,
  fileTree,
  inlineCitation,
  modelSelector,
  plan,
  promptInput,
  queue,
  reasoning,
  sources,
  stackTrace,
  subagent,
  suggestion,
  task,
  terminal,
  testResults,
  tool,
].toSorted((a, b) => a.title.localeCompare(b.title, 'en'))

const sections = {
  patterns: { id: 'patterns', title: 'Patterns' },
  install: { id: 'install-one', title: 'Install one' },
  how: { id: 'how-they-work', title: 'How they work' },
  scope: { id: 'what-isnt-here', title: "What isn't here" },
}

export const page: DocsPage = {
  path: 'docs/ai-elements/',
  title: 'AI Elements',
  summary: `The ${patternNames.length} AI Elements patterns of shadcn/ui, for chats and agents, built from RemixCN's components, in alphabetical order, each with its reference page.`,
  keywords: ['ai', 'agent', 'chat', 'llm', 'patterns', 'ai sdk', 'index'],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.patterns}>
        <PageGrid pages={aiElementPages} />
      </Section>
      <Section {...sections.install}>
        <P>
          Add a pattern by its name. The command copies it into your components directory, with the components and
          helpers it builds on.
        </P>
        <Snippet title="Terminal" code="npx remixcn add chat" label="the install command" />
        <P>
          shadcn's Message pattern installs as <Code>ai-message</Code>, so the base{' '}
          <A to="docs/components/message/">Message</A> keeps its name.
        </P>
      </Section>
      <Section {...sections.how}>
        <List>
          <li>
            Each pattern is a recipe of <A to="docs/components/">RemixCN's components</A>, such as Trace, Code Block,
            Hover Card and Input Group, in one file you own. It needs only <Code>remix</Code>.
          </li>
          <li>
            Patterns take your data as plain props and call you back, so they work with the AI SDK or any other stream.
            Render them inside your client entry, and render them again as the stream arrives.
          </li>
          <li>
            The server renders each one in its first state, so a page reads before its script runs. Each page says what
            works without JavaScript.
          </li>
          <li>The examples play scripted replies with made-up data. Nothing on these pages calls a model.</li>
        </List>
      </Section>
      <Section {...sections.scope}>
        <List>
          <li>
            No AI SDK hooks or transports: <Code>useChat</Code> and its friends stay in your app, and you pass what they
            hold.
          </li>
          <li>
            No Markdown runtime: replies render as text with fenced code in a Code Block, or as children you render.
          </li>
          <li>shadcn's Blocks, whole pages built from the components, aren't part of RemixCN.</li>
        </List>
      </Section>
    </>
  ),
}
