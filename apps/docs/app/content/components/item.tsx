import * as examples from '../../../../../registry/examples/item-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'item',
  keywords: ['row', 'list item', 'media', 'list', 'itemVariants'],
  usage: `import { button } from '#remixcn/ui/button.tsx'
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from '#remixcn/ui/item.tsx'

<ItemGroup aria-label="Customers">
  <Item variant="outline">
    <ItemContent>
      <ItemTitle>Acme Labs</ItemTitle>
      <ItemDescription>3 open invoices</ItemDescription>
    </ItemContent>
    <ItemActions><button mix={button({ size: 'sm' })}>Remind</button></ItemActions>
  </Item>
</ItemGroup>`,
  usageNotes: () => (
    <P>
      For a row that is one link, use <Code>itemVariants()</Code> on a native <Code>{'<a>'}</Code>. In a group, wrap it
      in an element with <Code>role="listitem"</Code>, since a link can't be a list item itself.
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
      <li>A group is a list and its items are list items, on the server too.</li>
      <li>
        Give a decorative image <Code>alt=""</Code>: the title says what it is.
      </li>
      <li>Link rows show a focus ring, also in forced colors. Text is 4.5:1 or more in both themes.</li>
    </List>
  ),
  withoutJavaScript: () => <P>Item is markup and styles, and link rows are native links: no script needed.</P>,
})
