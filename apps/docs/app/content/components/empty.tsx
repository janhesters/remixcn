import * as examples from '../../../../../registry/examples/empty-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'empty',
  keywords: ['empty state', 'blank', 'zero state', 'no results', 'placeholder'],
  usage: `import { button } from '#remixcn/ui/button.tsx'
import { empty } from '#remixcn/ui/empty.tsx'

<div mix={empty()}>
  <div mix={empty.header()}>
    <div mix={empty.media({ variant: 'icon' })}><InboxIcon /></div>
    <h3 mix={empty.title()}>No invoices yet</h3>
    <p mix={empty.description()}>Create your first invoice.</p>
  </div>
  <div mix={empty.content()}><button mix={button()}>New invoice</button></div>
</div>`,
  usageNotes: () => (
    <P>
      <Code>empty()</Code> and its roles style the elements you render. For a pending state, put a named Spinner in the
      media and mark the region <Code>aria-busy="true"</Code>. Add a background or border with a <Code>css()</Code> in{' '}
      <Code>mix</Code> after <Code>empty()</Code>.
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
        Pick a title element that fits the page's outline, such as an <Code>h3</Code>.
      </li>
      <li>Title and description are 4.5:1 or more in both themes, and long titles break.</li>
    </List>
  ),
  withoutJavaScript: () => <P>Empty is markup and styles: it needs no script.</P>,
})
