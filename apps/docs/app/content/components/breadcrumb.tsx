import * as examples from '../../../../../registry/examples/breadcrumb-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'breadcrumb',
  keywords: ['navigation', 'trail', 'path', 'crumbs', 'hierarchy', 'ellipsis'],
  usage: `import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '#remixcn/ui/breadcrumb.tsx'

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>INV-0042</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
  usageNotes: () => (
    <P>
      Links are native, so they work with Remix navigation and without JavaScript. Put <Code>BreadcrumbEllipsis</Code>{' '}
      in a button named for what it does, such as "Show 2 hidden levels".
    </P>
  ),
  examples: {
    module: examples,
    // Base UI's order, for the demos it shows too.
    order: [
      'BreadcrumbBasic',
      'BreadcrumbCustomSeparator',
      'BreadcrumbDropdown',
      'BreadcrumbCollapsed',
      'BreadcrumbWithLinkVariants',
      'BreadcrumbRtl',
    ],
  },
  keyboard: [
    ['Tab', 'Moves through the links.'],
    ['Enter', 'Follows a link, or shows the collapsed levels and moves focus to the first one.'],
  ],
  accessibility: () => (
    <List>
      <li>
        A named <Code>nav</Code> holds an ordered list. The current page carries <Code>aria-current="page"</Code>, and
        separators and the ellipsis are hidden.
      </li>
      <li>Link text is 4.5:1 or more in both themes, and chevrons mirror in right-to-left text.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The trail and its links work without a script. Only the Collapsed example needs the browser to show its hidden
      levels.
    </P>
  ),
})
