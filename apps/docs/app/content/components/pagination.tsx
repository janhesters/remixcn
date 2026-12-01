import * as examples from '../../../../../registry/examples/pagination-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'pagination',
  keywords: ['pages', 'pager', 'next', 'previous', 'paging', 'links'],
  usage: `import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '#remixcn/ui/pagination.tsx'

<Pagination aria-label="Invoice pages">
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="/invoices?page=1" />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="/invoices?page=2" isActive>2</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationEllipsis />
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="/invoices?page=3" />
    </PaginationItem>
  </PaginationContent>
</Pagination>`,
  usageNotes: () => (
    <P>
      Every page is a native link, so the server picks the page from the URL, such as <Code>?page=2</Code>, and
      pagination works with Remix navigation and without JavaScript.
    </P>
  ),
  examples: { module: examples },
  keyboard: [['Tab, Enter', 'Reach and follow the page links.']],
  accessibility: () => (
    <List>
      <li>
        A named <Code>nav</Code> holds a list of links. The current page carries <Code>aria-current="page"</Code>.
      </li>
      <li>Previous and Next say so in text, and their arrows mirror in right-to-left text.</li>
      <li>The ellipsis says that more pages exist in visually hidden text.</li>
    </List>
  ),
  withoutJavaScript: () => <P>Pagination is native links: it needs no script.</P>,
})
