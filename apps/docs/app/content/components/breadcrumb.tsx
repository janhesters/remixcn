import * as examples from '../../../../../registry/examples/breadcrumb-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'breadcrumb',
  keywords: ['navigation', 'trail', 'path', 'crumbs', 'hierarchy', 'ellipsis'],
  usage: `import { breadcrumb } from '#remixcn/ui/breadcrumb.tsx'

<nav aria-label="Breadcrumb">
  <ol mix={breadcrumb()}>
    <li>
      <a href="/" mix={breadcrumb.link()}>Home</a>
    </li>
    <li mix={breadcrumb.separator()} />
    <li>
      <span aria-current="page" mix={breadcrumb.page()}>INV-0042</span>
    </li>
  </ol>
</nav>`,
  usageNotes: () => (
    <P>
      You render the <Code>nav</Code>, its name, the links and <Code>aria-current</Code>; the mixins give them their
      look. An empty separator draws a chevron; put your own icon in it to change it. Put{' '}
      <Code>breadcrumb.ellipsis()</Code> in a button named for what it does, such as "Show 2 hidden levels".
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
        Name the <Code>nav</Code> and mark the current page with <Code>aria-current="page"</Code>. The separators and
        the ellipsis hide themselves from assistive technology.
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
