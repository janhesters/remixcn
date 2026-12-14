import * as examples from '../../../../../registry/examples/attachment-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'attachment',
  keywords: ['file', 'upload', 'image', 'preview', 'chat', 'composer', 'remove'],
  usage: `import { on } from 'remix/component'
import { attachment } from '#remixcn/ui/attachment.tsx'

<div mix={attachment({ state: 'idle' })}>
  <div mix={attachment.media({ variant: 'image' })}>
    <img alt="" mix={attachment.image({ file })} />
  </div>
  <div mix={attachment.content()}>
    <span mix={attachment.title()}>{file.name}</span>
    <span mix={attachment.description()}>PNG · 820 KB · Ready to send</span>
  </div>
  <div mix={attachment.actions()}>
    <button aria-label={\`Remove \${file.name}\`} mix={[attachment.action(), on('click', remove)]}>
      ×
    </button>
  </div>
</div>`,
  usageNotes: () => (
    <P>
      An attachment shows a file or an image attached to a message or a form: its media, name and details, its upload
      state, and actions such as Remove. You render each element, and its mixin gives it the look; group several with{' '}
      <Code>attachment.group()</Code>. Attachment never uploads, fetches or downloads by itself: your code sets{' '}
      <Code>state</Code> and the description, and cancels its own work, as the Upload example does with an{' '}
      <Code>AbortController</Code>.
    </P>
  ),
  examples: {
    fill: true,
    module: examples,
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
        <Code>attachment.description()</Code>, such as “Uploading · 64%”, and announce a changing state in a status
        outside the card.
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
      The cards, names, details, images and links render on the server. Actions and triggers that run your code need
      your client entry, and so does <Code>data-image-status</Code>, which hides a failed image once the script reads
      it. <Code>attachment.image({'{ file }'})</Code> shows a local file only in the browser, so put an icon beside it;
      a broken image's alt text stays transparent over the icon.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        <Code>attachment.image({'{ file }'})</Code> creates one object URL per file, in the browser only, and releases
        it when the file changes or the mixin leaves the page. A failed image hides, so the icon beside it shows.{' '}
        <Code>onAttachmentStatus()</Code> hears each status.
      </li>
      <li>
        Names, details and URLs from users are data. Remix escapes text, but a link runs whatever URL it gets, so pass a
        user's URL through <Code>safeAttachmentUrl()</Code> and render no link when it returns <Code>undefined</Code>,
        as the Untrusted example does.
      </li>
      <li>
        Open the file with <Code>attachment.trigger()</Code> on an <Code>{'<a>'}</Code>, or a preview with it on a
        button with <A to="docs/components/dialog/">dialog.trigger()</A>.
      </li>
    </List>
  ),
  replaces: [
    ['@base-ui/react', 'The mixins on your own native elements, in place of a `render` prop.'],
    [
      'class-variance-authority',
      'The `state`, `size`, `orientation` and media `variant` options, styled with `css()` rules.',
    ],
  ],
  related: ['message', 'bubble', 'dialog'],
})
