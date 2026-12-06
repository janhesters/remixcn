import type { Handle } from 'remix/component'
import { css } from 'remix/component'

import { shadcnAddCommand } from '../install.ts'
import type { DocsPage } from '../page.ts'
import { catalogFiles, registryIndexUrl } from '../catalog.ts'
import { homepage, href } from '../site.ts'
import { A, Code, List, P, Section, Snippet } from '../ui.tsx'
import { page as accordion } from './components/accordion.tsx'
import { page as alert } from './components/alert.tsx'
import { page as alertDialog } from './components/alert-dialog.tsx'
import { page as aspectRatio } from './components/aspect-ratio.tsx'
import { page as attachment } from './components/attachment.tsx'
import { page as avatar } from './components/avatar.tsx'
import { page as badge } from './components/badge.tsx'
import { page as breadcrumb } from './components/breadcrumb.tsx'
import { page as bubble } from './components/bubble.tsx'
import { page as button } from './components/button.tsx'
import { page as buttonGroup } from './components/button-group.tsx'
import { page as calendar } from './components/calendar.tsx'
import { page as card } from './components/card.tsx'
import { page as carousel } from './components/carousel.tsx'
import { page as chart } from './components/chart.tsx'
import { page as checkbox } from './components/checkbox.tsx'
import { page as codeBlock } from './components/code-block.tsx'
import { page as collapsible } from './components/collapsible.tsx'
import { page as combobox } from './components/combobox.tsx'
import { page as command } from './components/command.tsx'
import { page as contextMenu } from './components/context-menu.tsx'
import { page as dataTable } from './components/data-table.tsx'
import { page as datePicker } from './components/date-picker.tsx'
import { page as dialog } from './components/dialog.tsx'
import { page as direction } from './components/direction.tsx'
import { page as drawer } from './components/drawer.tsx'
import { page as dropdownMenu } from './components/dropdown-menu.tsx'
import { page as empty } from './components/empty.tsx'
import { page as field } from './components/field.tsx'
import { page as form } from './components/form.tsx'
import { page as hoverCard } from './components/hover-card.tsx'
import { page as input } from './components/input.tsx'
import { page as inputGroup } from './components/input-group.tsx'
import { page as inputOtp } from './components/input-otp.tsx'
import { page as item } from './components/item.tsx'
import { page as kbd } from './components/kbd.tsx'
import { page as label } from './components/label.tsx'
import { page as marker } from './components/marker.tsx'
import { page as menubar } from './components/menubar.tsx'
import { page as message } from './components/message.tsx'
import { page as messageScroller } from './components/message-scroller.tsx'
import { page as nativeSelect } from './components/native-select.tsx'
import { page as navigationMenu } from './components/navigation-menu.tsx'
import { page as pagination } from './components/pagination.tsx'
import { page as popover } from './components/popover.tsx'
import { page as progress } from './components/progress.tsx'
import { page as questionnaire } from './components/questionnaire.tsx'
import { page as radioGroup } from './components/radio-group.tsx'
import { page as resizable } from './components/resizable.tsx'
import { page as scrollArea } from './components/scroll-area.tsx'
import { page as select } from './components/select.tsx'
import { page as separator } from './components/separator.tsx'
import { page as sheet } from './components/sheet.tsx'
import { page as sidebar } from './components/sidebar.tsx'
import { page as skeleton } from './components/skeleton.tsx'
import { page as slider } from './components/slider.tsx'
import { page as sonner } from './components/sonner.tsx'
import { page as spinner } from './components/spinner.tsx'
import { page as switchPage } from './components/switch.tsx'
import { page as table } from './components/table.tsx'
import { page as tabs } from './components/tabs.tsx'
import { page as textarea } from './components/textarea.tsx'
import { page as toast } from './components/toast.tsx'
import { page as toggle } from './components/toggle.tsx'
import { page as toggleGroup } from './components/toggle-group.tsx'
import { page as tooltip } from './components/tooltip.tsx'
import { page as trace } from './components/trace.tsx'
import { page as typography } from './components/typography.tsx'

/** The component pages, in alphabetical order. */
export const componentPages: DocsPage[] = [
  accordion,
  alert,
  alertDialog,
  aspectRatio,
  attachment,
  avatar,
  badge,
  breadcrumb,
  bubble,
  button,
  buttonGroup,
  calendar,
  card,
  carousel,
  chart,
  checkbox,
  codeBlock,
  collapsible,
  combobox,
  command,
  contextMenu,
  dataTable,
  datePicker,
  dialog,
  direction,
  drawer,
  dropdownMenu,
  empty,
  field,
  form,
  hoverCard,
  input,
  inputGroup,
  inputOtp,
  item,
  kbd,
  label,
  marker,
  menubar,
  message,
  messageScroller,
  nativeSelect,
  navigationMenu,
  pagination,
  popover,
  progress,
  questionnaire,
  radioGroup,
  resizable,
  scrollArea,
  select,
  separator,
  sheet,
  sidebar,
  skeleton,
  slider,
  sonner,
  spinner,
  switchPage,
  table,
  tabs,
  textarea,
  toast,
  toggle,
  toggleGroup,
  tooltip,
  trace,
  typography,
].toSorted((a, b) => a.title.localeCompare(b.title, 'en'))

const sections = {
  components: { id: 'components', title: 'Components' },
  install: { id: 'install', title: 'Install one' },
  machine: { id: 'for-tools', title: 'For tools' },
  scope: { id: 'what-isnt-here', title: "What isn't here" },
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: string) => ({ fontSize: `var(--text-${size})`, lineHeight: `var(--text-${size}--line-height)` })
const gridStyles = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 14rem), 1fr))',
  gap: space(3),
  margin: 0,
  padding: 0,
  listStyle: 'none',
})
const cardStyles = css({
  display: 'grid',
  gap: space(1),
  height: '100%',
  padding: space(4),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-lg)',
  color: 'inherit',
  textDecoration: 'none',
  '&:hover': { backgroundColor: 'var(--muted)' },
})
const titleStyles = css({ fontWeight: 600, overflowWrap: 'anywhere' })
const summaryStyles = css({
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  overflowWrap: 'anywhere',
})
// shadcn/ui's name index (components-list.tsx at the pinned commit): two
// columns, three from 48rem, with the gaps widening at 48, 64 and 80rem.
// The grid fills row by row, so the tab order reads as the eye does.
const nameListStyles = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: space(4),
  margin: 0,
  padding: 0,
  listStyle: 'none',
  '@media (width >= 48rem)': { gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', columnGap: space(8) },
  '@media (width >= 64rem)': { columnGap: space(16), rowGap: space(6) },
  '@media (width >= 80rem)': { columnGap: space(20) },
})
const nameStyles = css({
  ...text('lg'),
  fontWeight: 500,
  color: 'inherit',
  textDecoration: 'none',
  textUnderlineOffset: '4px',
  overflowWrap: 'anywhere',
  '&:hover': { textDecoration: 'underline' },
  '@media (width >= 48rem)': text('base'),
})

const llmsUrl = new URL(catalogFiles.llms, homepage).href
const sitemapUrl = new URL(catalogFiles.sitemap, homepage).href

/** Reference pages as a list of their names, each a link, as shadcn/ui's Components index lists them. */
export function NameList(handle: Handle<{ pages: DocsPage[] }>) {
  return () => (
    <ul mix={nameListStyles}>
      {handle.props.pages.map((component) => (
        <li key={component.path}>
          <a href={href(component.path)} mix={nameStyles}>
            {component.title}
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Reference pages as a grid of cards, each with its title and what it does: its search description, or its summary. */
export function PageGrid(handle: Handle<{ pages: DocsPage[] }>) {
  return () => (
    <ul mix={gridStyles}>
      {handle.props.pages.map((component) => (
        <li key={component.path}>
          <a href={href(component.path)} mix={cardStyles}>
            <span mix={titleStyles}>{component.title}</span>
            <span mix={summaryStyles}>{component.seo?.description ?? component.summary}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export const page: DocsPage = {
  path: 'docs/components/',
  title: 'Components',
  summary:
    "Every component and recipe of shadcn/ui's catalog, ported to Remix 3, in alphabetical order, each with its reference page.",
  seo: { title: 'Remix 3 UI components: the shadcn/ui catalog for Remix' },
  keywords: ['catalog', 'index', 'reference', 'recipes', 'sitemap', 'llms.txt'],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.components}>
        <NameList pages={componentPages} />
      </Section>
      <Section {...sections.install}>
        <P>
          Add any component by its name in the <Code>@remixcn</Code> registry, with shadcn's CLI in an app set up as{' '}
          <A to="docs/installation/#shadcn">Installation</A> shows. The command copies it with everything it needs into
          your app.
        </P>
        <Snippet title="Terminal" code={shadcnAddCommand(['button'])} label="the install command" />
      </Section>
      <Section {...sections.machine}>
        <List>
          <li>
            <A href={registryIndexUrl}>The registry index</A> lists every item in shadcn's registry format, and each
            page links its item's JSON. <A to="docs/registry/">The registry guide</A> describes them.
          </li>
          <li>
            <A href={llmsUrl}>llms.txt</A> lists every page and its registry item for language models, and{' '}
            <A href={sitemapUrl}>sitemap.xml</A> lists every page for search engines.
          </li>
        </List>
      </Section>
      <Section {...sections.scope}>
        <List>
          <li>
            Sonner is RemixCN's Toast with Sonner's names, <Code>Toaster</Code> and <Code>toast()</Code>, for code
            written against shadcn's Sonner. Its toasts look and behave as Toast's.
          </li>
          <li>
            The AI Elements patterns, such as Chat, Tool and Plan, are recipes built from these components. They have{' '}
            <A to="docs/ai-elements/">pages of their own</A>. The base <A to="docs/components/message/">Message</A> is
            here, and AI Elements' Message installs as <Code>ai-message</Code>.
          </li>
          <li>shadcn's Blocks, whole pages built from the components, aren't part of RemixCN.</li>
        </List>
      </Section>
    </>
  ),
}
