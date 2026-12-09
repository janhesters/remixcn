import * as examples from '../../../../../registry/examples/suggestion.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'suggestion',
  keywords: ['suggestions', 'prompts', 'chips', 'starter', 'quick replies', 'chat', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/suggestion installs it in your components directory.
import { Suggestion, Suggestions } from '#remixcn/components/suggestion.tsx'

<Suggestions aria-label="Suggestions">
  {suggestions.map((suggestion) => (
    <Suggestion key={suggestion} suggestion={suggestion} onSelect={(text) => sendMessage({ text })} />
  ))}
</Suggestions>`,
  usageNotes: () => (
    <P>
      A row of prompts a person can send in one press. The label is the message. Render them inside your client entry,
      where they call you back, or give one <Code>type="submit"</Code> and the field's name, and a form sends it without
      JavaScript.
    </P>
  ),
  examples: {
    module: examples,
    only: ['SuggestionDemo'],
    titles: { SuggestionDemo: 'Demo' },
  },
  keyboard: [
    ['Tab', 'Reaches each suggestion, and scrolls the row sideways, not the page, to show all of it.'],
    ['Enter, Space', 'Send the suggestion.'],
  ],
  accessibility: () => (
    <List>
      <li>
        Each suggestion is a native button named by its text, with <Code>type="button"</Code> unless you ask for a
        submit.
      </li>
      <li>
        A named row is a <Code>role="group"</Code>. It reserves room for the focus ring and draws no fade while a
        suggestion has keyboard focus.
      </li>
    </List>
  ),
  forms: () => (
    <P>
      A suggestion with <Code>type="submit"</Code> and a <Code>name</Code> sends its text as that field, also before the
      script runs.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      A suggestion with a callback stays disabled until it runs in the browser inside your client entry. A submit
      suggestion works from the start.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        The row scrolls sideways when the suggestions don't fit, and fades the end that has more to show, in the text's
        direction. A thin scrollbar stays for a mouse without a sideways wheel.
      </li>
      <li>A label wider than the row, as with large text on a narrow screen, wraps inside its button.</li>
    </List>
  ),
  replaces: [['lucide-react', 'The icons RemixCN draws itself, such as `ArrowUpIcon`.']],
  related: ['button', 'prompt-input', 'chat'],
})
