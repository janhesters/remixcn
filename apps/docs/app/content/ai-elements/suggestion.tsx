import * as examples from '../../../../../registry/examples/suggestion.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

/** A complete client entry, which test/cli.test.ts compiles and renders in a clean app. */
export const usage = `// npx shadcn@latest add @remixcn/suggestion installs it in your components directory.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { onSuggestionSelect, suggestion, suggestions } from '#remixcn/components/suggestion.tsx'
import { button } from '#remixcn/ui/button.tsx'

export const Prompts = clientEntry(import.meta.url, function Prompts(handle: Handle<{ prompts: string[] }>) {
  let sent = ''

  return () => (
    <div>
      <div
        aria-label="Suggestions"
        mix={[
          suggestions(),
          // Send event.suggestion, such as with the AI SDK's sendMessage({ text: event.suggestion }).
          onSuggestionSelect((event) => {
            sent = event.suggestion
            void handle.update()
          }),
        ]}
      >
        {handle.props.prompts.map((prompt) => (
          <button key={prompt} mix={[button({ variant: 'outline', size: 'sm' }), suggestion(prompt)]}>
            {prompt}
          </button>
        ))}
      </div>
      <p role="status">{sent}</p>
    </div>
  )
})`

export const page = componentPage({
  name: 'suggestion',
  keywords: ['suggestions', 'prompts', 'chips', 'starter', 'quick replies', 'chat', 'ai'],
  usage,
  usageNotes: () => (
    <P>
      A row of prompts a person can send in one press, on the buttons you render. Each announces an event that bubbles,
      so one <Code>onSuggestionSelect()</Code> on the row hears every pick. Or give a button <Code>type="submit"</Code>{' '}
      and the field's name, and a form sends its suggestion without JavaScript.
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
        Each suggestion is your native button, named by its text, with <Code>type="button"</Code> unless you ask for a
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
      A suggestion with <Code>type="submit"</Code> and a <Code>name</Code> sends its prompt as that field, also before
      the script runs. Once it runs, cancel <Code>SuggestionSelectEvent</Code> to send it yourself instead.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      A suggestion stays disabled until your client entry runs in the browser. A submit suggestion works from the start.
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
