import * as examples from '../../../../../registry/examples/prompt-input.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'prompt-input',
  keywords: ['composer', 'message field', 'attachments', 'files', 'send', 'textarea', 'chat input', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/prompt-input installs it in your components directory.
import { ModelEffortSelector, ModelSelector } from '#remixcn/components/model-selector.tsx'
import { PromptInput } from '#remixcn/components/prompt-input.tsx'

<PromptInput
  accept="image/*,.pdf,.txt"
  onSubmit={({ text, files, formData }) => {
    sendMessage({ text, files, model: formData.get('model') })
  }}
>
  <ModelSelector providers={providers} name="model" />
  <ModelEffortSelector name="effort" defaultValue="medium" />
</PromptInput>`,
  usageNotes: () => (
    <P>
      The field a person writes to an agent in: a textarea, attached files as chips, your controls such as the{' '}
      <A to="docs/ai-elements/model-selector/">Model Selector</A> menus, and a send button. It runs inside your client
      entry, which passes <Code>onSubmit</Code>. With an <Code>action</Code> instead, the browser posts it natively.
    </P>
  ),
  examples: {
    module: examples,
    only: ['PromptInputExample', 'PromptInputForm'],
    props: { PromptInputForm: { action: '/messages' } },
    titles: { PromptInputExample: 'With files and menus', PromptInputForm: 'Native form' },
  },
  keyboard: [
    ['Enter', 'Sends. Enter that ends an input method’s composition only ends it.'],
    ['Shift+Enter', 'Adds a new line.'],
    ['Tab', 'Reaches the field, the attach button, each file’s remove button, your controls and Send.'],
    ['Enter, Space on a remove button', 'Removes the file and moves focus to the next one, or to the attach button.'],
    ['Enter, Space on Send', 'Sends and moves focus to the cleared field.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The attach button is a label for a visually hidden file input, so it opens the browser's picker without a script
        and shows a focus ring.
      </li>
      <li>A status tells screen readers how many files are attached. Send stays disabled while the text is blank.</li>
    </List>
  ),
  forms: () => (
    <P>
      It's a native form. With an <Code>action</Code>, the browser posts the text, the files and your controls' hidden
      inputs as multipart form data, without <Code>onSubmit</Code> or before the script runs. With <Code>onSubmit</Code>
      , you get <Code>{'{ text, files, formData }'}</Code>; return <Code>false</Code> to keep the text and files, such
      as when the send failed. Give it one or both: with neither, a hydrated form posts to the page's own URL, as any
      form without an <Code>action</Code> does.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      Typing and attaching work all along. With an <Code>action</Code>, sending works too. Without one, Send stays
      disabled until the script runs, so a message typed early waits for your <Code>onSubmit</Code> instead of going to
      the page's own URL. Text and files added before then stay.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        <Code>disabled</Code> turns off typing, attaching, removing and sending, such as while the agent answers.
      </li>
      <li>
        With <Code>multiple={'{false}'}</Code>, a new pick replaces the file. The file input always holds the files the
        chips show.
      </li>
      <li>
        <Code>isSendKey()</Code> tells a send from an Enter that ends an input method's composition, also in Safari.
      </li>
    </List>
  ),
  replaces: [['lucide-react', 'The icons RemixCN draws itself, such as `PlusIcon` and `FileTextIcon`.']],
  related: ['model-selector', 'attachment', 'input-group', 'chat'],
})
