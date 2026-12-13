import * as examples from '../../../../../registry/examples/empty-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'empty',
  keywords: ['empty state', 'blank', 'zero state', 'no results', 'placeholder'],
  usage: `import { button } from '#remixcn/ui/button.tsx'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '#remixcn/ui/empty.tsx'

<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon"><InboxIcon /></EmptyMedia>
    <EmptyTitle level={3}>No invoices yet</EmptyTitle>
    <EmptyDescription>Create your first invoice.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent><button mix={button()}>New invoice</button></EmptyContent>
</Empty>`,
  usageNotes: () => (
    <P>
      For a pending state, put a named Spinner in the media and mark the region <Code>aria-busy="true"</Code>. Add a
      background or border with a <Code>css()</Code> in <Code>mix</Code>.
    </P>
  ),
  examples: {
    // Base UI's lead and order: its demo, then Outline, Background, Avatar, Avatar Group, InputGroup and RTL. RemixCN's own examples follow.
    lead: 'EmptyDemo',
    // shadcn's empty states fill their preview.
    fill: true,
    order: ['EmptyOutline', 'EmptyBackground', 'EmptyAvatar', 'EmptyAvatarGroup', 'EmptyInputGroup', 'EmptyRtl'],
    module: examples,
    titles: { EmptyInputGroup: 'InputGroup', EmptyRtl: 'RTL' },
  },
  accessibility: () => (
    <List>
      <li>
        Give the title a <Code>level</Code> that fits the page's outline.
      </li>
      <li>Title and description are 4.5:1 or more in both themes, and long titles break.</li>
    </List>
  ),
  withoutJavaScript: () => <P>Empty is markup and styles: it needs no script.</P>,
})
