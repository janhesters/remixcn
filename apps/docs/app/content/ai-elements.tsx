import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { shadcnAddCommand } from '../install.ts'
import type { DocsPage } from '../page.ts'
import { href } from '../site.ts'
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

/** The AI Elements pattern pages, in alphabetical order of the names they show, as shadcn/ui's index lists them. */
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

/**
 * Each pattern's line on its card, by its install name: shadcn/ui's line from
 * its AI Elements index, where it holds for the RemixCN pattern too.
 */
export const patternCardLines: Record<string, string> = {
  'chain-of-thought': 'A summary that expands into the steps an agent took.',
  chat: 'The thread. Message Scroller keeps your place while the reply streams.',
  checkpoint: 'A point in the conversation you can return to.',
  confirmation: 'A prompt to approve or deny a tool before it runs.',
  context: 'How much of the context window the conversation has used.',
  'file-tree': 'The files the agent changed, as a folder tree.',
  'inline-citation': 'A source in the sentence that opens on hover.',
  'ai-message': "One turn. The person's message, and the agent's reply with its actions.",
  'model-selector': 'Two menus. One picks the model the agent runs, the other picks how hard it thinks.',
  plan: 'The steps the agent plans to take, and how far it has got.',
  'prompt-input': 'A message field with attachments and a send button.',
  queue: "The agent's todo list, split into what is left and what is done.",
  reasoning: "The agent's thinking as it streams.",
  sources: 'The links the agent used for a reply.',
  'stack-trace': 'A failed tool call and its stack frames.',
  subagent: 'A subagent run, with its tool calls and result.',
  suggestion: 'A short prompt you can send to the agent in one click.',
  task: 'The steps the agent takes, as it takes them.',
  terminal: 'A command the agent runs, with its output as it streams.',
  'test-results': 'A test run by the agent, with its suites and failures.',
  tool: 'A tool call the agent makes, from input to output.',
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

// shadcn/ui's linked cards: a borderless surface with the name over its line,
// in two columns from 40rem.
const styles = {
  grid: css({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: space(4),
    margin: 0,
    padding: 0,
    listStyle: 'none',
    '@media (width >= 40rem)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
  }),
  card: css({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: space(1),
    height: '100%',
    padding: space(6),
    borderRadius: 'var(--radius-xl)',
    backgroundColor: 'var(--muted)',
    color: 'var(--foreground)',
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    textDecoration: 'none',
    transition: 'background-color var(--duration-fast) var(--ease-out)',
    '&:hover': { backgroundColor: 'color-mix(in oklab, var(--muted) 80%, transparent)' },
  }),
  name: css({ fontWeight: 500, overflowWrap: 'anywhere' }),
  line: css({ color: 'var(--muted-foreground)', lineHeight: 1.625, overflowWrap: 'anywhere' }),
}

/** The patterns as linked cards, each with its name and its line. */
function PatternCards(handle: Handle<{ pages: DocsPage[] }>) {
  return () => (
    <ul mix={styles.grid}>
      {handle.props.pages.map((pattern) => (
        <li key={pattern.path}>
          <a href={href(pattern.path)} mix={styles.card}>
            <span mix={styles.name}>{pattern.title}</span>
            <span mix={styles.line}>{patternCardLines[pattern.reference!.name]}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

const sections = {
  patterns: { id: 'patterns', title: 'Patterns' },
  install: { id: 'install-one', title: 'Install one' },
  how: { id: 'how-they-work', title: 'How they work' },
  scope: { id: 'what-isnt-here', title: "What isn't here" },
}

export const page: DocsPage = {
  path: 'docs/ai-elements/',
  title: 'AI Elements',
  summary: "Patterns for agentic interfaces, built from RemixCN's components.",
  seo: {
    title: 'AI Elements for Remix V3: chat and agent UI patterns',
    description:
      "Remix 3 UI patterns for chat and agent interfaces, after shadcn/ui's AI Elements: messages, reasoning, tool calls, sources, plans and prompt input, built from RemixCN components.",
  },
  keywords: ['introduction', 'ai', 'agent', 'chat', 'llm', 'patterns', 'ai sdk', 'index'],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <P>
        AI Elements are patterns for building agentic interfaces. Each one is a composition of RemixCN components that
        you copy into your app. There is no package to install. The code is yours.
      </P>
      <P>
        A <A to="docs/ai-elements/chat/">Chat</A> is a list of <A to="docs/ai-elements/ai-message/">Message</A> turns
        inside a <A to="docs/components/message-scroller/">Message Scroller</A>. The steps an agent takes inside a turn,
        like <A to="docs/ai-elements/reasoning/">Reasoning</A>, <A to="docs/ai-elements/tool/">Tool</A> and{' '}
        <A to="docs/ai-elements/plan/">Plan</A>, are built on <A to="docs/components/trace/">Trace</A>, so every step
        has the same shape.
      </P>
      <P>
        <strong>Building a chatbot?</strong> Start from <A to="docs/ai-elements/chat/">Chat</A>. It puts Message,
        Suggestion and Prompt Input around a Message Scroller, and its demo streams scripted replies.
      </P>
      <Section {...sections.patterns}>
        <PatternCards pages={aiElementPages} />
      </Section>
      <Section {...sections.install}>
        <P>
          Add a pattern by its name in the <Code>@remixcn</Code> registry, with shadcn's CLI in an app set up as{' '}
          <A to="docs/installation/#shadcn">Installation</A> shows. The command copies it into your components
          directory, with the components and helpers it builds on.
        </P>
        <Snippet title="Terminal" code={shadcnAddCommand(['chat'])} label="the install command" />
        <P>
          The Message pattern installs as <Code>ai-message</Code>, so the base{' '}
          <A to="docs/components/message/">Message component</A> it builds on keeps its name.
        </P>
      </Section>
      <Section {...sections.how}>
        <List>
          <li>
            Each pattern is a recipe of <A to="docs/components/">RemixCN's components</A>, such as Trace, Code Block,
            Hover Card and Input Group, in files you own: the recipe in your components directory and, for all but File
            Tree, its mixins in your lib directory. It needs only <Code>remix</Code>.
          </li>
          <li>
            You render the elements and give each its role with a mixin. Patterns take your data as options, props or
            children, and announce what the reader does with events that bubble, such as Chat's, which you hear with{' '}
            <Code>onChatSend()</Code>. So they work with the AI SDK or any other stream. Render them inside your client
            entry, and render them again as the stream arrives.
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
        </List>
      </Section>
    </>
  ),
}
