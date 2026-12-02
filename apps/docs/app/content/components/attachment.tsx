import * as examples from '../../../../../registry/examples/attachment-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'attachment',
  keywords: ['file', 'upload', 'image', 'preview', 'chat', 'composer', 'remove'],
  usage: `import { on } from 'remix/component'
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentImage,
  AttachmentMedia,
  AttachmentTitle,
} from '#remixcn/ui/attachment.tsx'

<Attachment state="idle">
  <AttachmentMedia variant="image">
    <AttachmentImage file={file} alt="" />
  </AttachmentMedia>
  <AttachmentContent>
    <AttachmentTitle>{file.name}</AttachmentTitle>
    <AttachmentDescription>PNG · 820 KB · Ready to send</AttachmentDescription>
  </AttachmentContent>
  <AttachmentActions>
    <AttachmentAction aria-label={\`Remove \${file.name}\`} mix={on('click', remove)}>
      ×
    </AttachmentAction>
  </AttachmentActions>
</Attachment>`,
  usageNotes: () => (
    <P>
      An attachment shows a file or an image attached to a message or a form: its media, name and details, its upload
      state, and actions such as Remove. Group several with <Code>AttachmentGroup</Code>. Attachment never uploads,
      fetches or downloads by itself: your code sets <Code>state</Code> and the description, and cancels its own work,
      as the Upload example does with an <Code>AbortController</Code>.
    </P>
  ),
  examples: {
    fill: true,
    module: examples,
    // Base UI's order, for the demos it shows too.
    order: [
      'AttachmentImages',
      'AttachmentStates',
      'AttachmentSizes',
      'AttachmentScrollableGroup',
      'AttachmentTriggers',
    ],
    props: {
      AttachmentTriggers: { href: 'https://example.com/files/contract-review.txt' },
      AttachmentComposer: { action: '/messages' },
    },
  },
  keyboard: [
    ['Tab', 'Reaches each action and trigger. Each action is its own control above the trigger.'],
    ['Enter, Space', 'Run the focused action, or open the file or its preview.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The dashed border, the shimmer and the red aren't enough on their own: say the state in{' '}
        <Code>AttachmentDescription</Code>, such as “Uploading · 64%”, and announce a changing state in a status outside
        the card.
      </li>
      <li>
        Name every icon action with the action and the file, such as “Remove report.pdf”, and a trigger with what it
        opens.
      </li>
      <li>
        When an action removes its own button, move focus to the control that takes its place:{' '}
        <Code>await handle.update()</Code>, then <Code>focus()</Code>.
      </li>
    </List>
  ),
  forms: () => (
    <P>
      Attachments show the files of a form; the files themselves travel in your file input. The Composer example uploads
      nothing until its form is sent, and removing a card removes the file from the input too.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      The cards, names, details and links render on the server. Actions and triggers that run your code need your client
      entry. <Code>AttachmentImage</Code> with a <Code>file</Code> renders no image on the server, so put an icon beside
      it; a broken image's alt text stays transparent over the icon.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        <Code>AttachmentImage file={'{file}'}</Code> creates one object URL per file, in the browser only, and releases
        it when the file changes or the image leaves the page. A failed image hides, so the icon beside it shows.
      </li>
      <li>
        Names, details and URLs from users are data. Remix escapes text, but a link runs whatever URL it gets, so pass a
        user's URL through <Code>safeAttachmentUrl()</Code> and render no link when it returns <Code>undefined</Code>,
        as the Untrusted example does.
      </li>
      <li>
        Open the file with <Code>attachmentTriggerVariants()</Code> on an <Code>{'<a>'}</Code>, or a preview with it on
        a <A to="docs/components/dialog/">DialogTrigger</A>.
      </li>
    </List>
  ),
  replaces: [
    ['@base-ui/react', '`attachmentTriggerVariants()` on your own native element, in place of a `render` prop.'],
    ['class-variance-authority', 'The `state` and media `variant` props, styled with `css()` rules.'],
  ],
  related: ['message', 'bubble', 'dialog'],
})
