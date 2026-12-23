import * as examples from '../../../../../registry/examples/item-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'item',
  keywords: ['row', 'list item', 'media', 'list'],
  usage: `import { button } from '#remixcn/ui/button.tsx'
import { item } from '#remixcn/ui/item.tsx'

<div role="list" aria-label="Customers" mix={item.group()}>
  <div role="listitem" mix={item({ variant: 'outline' })}>
    <div mix={item.content()}>
      <div mix={item.title()}>Acme Labs</div>
      <p mix={item.description()}>3 open invoices</p>
    </div>
    <div mix={item.actions()}><button mix={button({ size: 'sm' })}>Remind</button></div>
  </div>
</div>`,
  usageNotes: () => (
    <P>
      For a row that is one link, use <Code>item()</Code> on a native <Code>{'<a>'}</Code>. In a group, wrap it in an
      element with <Code>role="listitem"</Code>, since a link can't be a list item itself.
    </P>
  ),
  examples: {
    fill: ['ItemVariantsAndSizes', 'ItemWithMedia', 'ItemGroupOfLinks', 'ItemWithHeaderAndFooter'],
    module: examples,
    titles: { ItemVariantExample: 'Variant', ItemSizeExample: 'Size', ItemHeaderExample: 'Header' },
    // Base UI's order, for the demos it shows too.
    order: [
      'ItemVariantExample',
      'ItemSizeExample',
      'ItemIcon',
      'ItemAvatar',
      'ItemImage',
      'ItemGroupWithActions',
      'ItemHeaderExample',
      'ItemLink',
      'ItemDropdown',
      'ItemRtl',
    ],
  },
  keyboard: [['Tab, Enter', 'Reach and follow a link row, or the actions of a row.']],
  accessibility: () => (
    <List>
      <li>
        Give a group <Code>role="list"</Code> and each item <Code>role="listitem"</Code> when they form a list. A link
        row keeps its link role inside an element that has <Code>role="listitem"</Code>.
      </li>
      <li>
        Give a decorative image <Code>alt=""</Code>: the title says what it is.
      </li>
      <li>
        Link rows show a focus ring, also in forced colors. Text is 4.5:1 or more in both themes when a reader asks for
        more contrast.
      </li>
    </List>
  ),
  withoutJavaScript: () => <P>Item is markup and styles, and link rows are native links: no script needed.</P>,
})
