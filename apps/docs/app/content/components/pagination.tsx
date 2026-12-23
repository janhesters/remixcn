import * as examples from '../../../../../registry/examples/pagination-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'pagination',
  keywords: ['pages', 'pager', 'next', 'previous', 'paging', 'links'],
  usage: `import { EllipsisIcon } from '#remixcn/lib/icons.tsx'
import { pagination } from '#remixcn/ui/pagination.tsx'

<nav aria-label="Invoice pages" mix={pagination()}>
  <ul mix={pagination.content()}>
    <li>
      <a href="?page=1" mix={pagination.previous()}>Previous</a>
    </li>
    <li>
      <a href="?page=2" aria-current="page" mix={pagination.link()}>2</a>
    </li>
    <li>
      <span mix={pagination.ellipsis()}><EllipsisIcon />More pages</span>
    </li>
    <li>
      <a href="?page=3" mix={pagination.next()}>Next</a>
    </li>
  </ul>
</nav>`,
  usageNotes: () => (
    <P>
      Every page is a native link, so the server picks the page from the URL and pagination works without JavaScript.
      The link with <Code>aria-current="page"</Code> looks current. On the first or last page, leave out the boundary
      link's <Code>href</Code> and give it <Code>role="link"</Code> and <Code>aria-disabled="true"</Code>.
    </P>
  ),
  examples: { module: examples },
  keyboard: [
    ['Tab, Enter', 'Reach and follow the page links.'],
    ['Enter, Space, Arrow Down', "Open the list of the With rows example's Select."],
  ],
  accessibility: () => (
    <List>
      <li>
        A named <Code>nav</Code> holds a list of links. The current page carries <Code>aria-current="page"</Code>.
      </li>
      <li>Previous and Next say so in text, and their arrows mirror in right-to-left text.</li>
      <li>Previous and Next keep their text for screen readers on narrow screens, where only the arrows show.</li>
      <li>The ellipsis keeps the text you give it, such as "More pages", for screen readers.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      Pagination is native links: it needs no script. In the With rows example, the Select's native select is the
      control then, and its form still sends the choice.
    </P>
  ),
})
