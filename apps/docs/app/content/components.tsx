import type { Handle } from 'remix/component'
import { css } from 'remix/component'

import type { DocsPage } from '../page.ts'
import { href } from '../site.ts'
import { P, Section, Snippet } from '../ui.tsx'
import { page as accordion } from './components/accordion.tsx'
import { page as alert } from './components/alert.tsx'
import { page as alertDialog } from './components/alert-dialog.tsx'
import { page as aspectRatio } from './components/aspect-ratio.tsx'
import { page as avatar } from './components/avatar.tsx'
import { page as badge } from './components/badge.tsx'
import { page as breadcrumb } from './components/breadcrumb.tsx'
import { page as button } from './components/button.tsx'
import { page as buttonGroup } from './components/button-group.tsx'
import { page as card } from './components/card.tsx'
import { page as checkbox } from './components/checkbox.tsx'
import { page as collapsible } from './components/collapsible.tsx'
import { page as combobox } from './components/combobox.tsx'
import { page as contextMenu } from './components/context-menu.tsx'
import { page as dialog } from './components/dialog.tsx'
import { page as direction } from './components/direction.tsx'
import { page as drawer } from './components/drawer.tsx'
import { page as dropdownMenu } from './components/dropdown-menu.tsx'
import { page as empty } from './components/empty.tsx'
import { page as field } from './components/field.tsx'
import { page as hoverCard } from './components/hover-card.tsx'
import { page as input } from './components/input.tsx'
import { page as inputGroup } from './components/input-group.tsx'
import { page as inputOtp } from './components/input-otp.tsx'
import { page as item } from './components/item.tsx'
import { page as kbd } from './components/kbd.tsx'
import { page as label } from './components/label.tsx'
import { page as menubar } from './components/menubar.tsx'
import { page as nativeSelect } from './components/native-select.tsx'
import { page as navigationMenu } from './components/navigation-menu.tsx'
import { page as pagination } from './components/pagination.tsx'
import { page as popover } from './components/popover.tsx'
import { page as progress } from './components/progress.tsx'
import { page as radioGroup } from './components/radio-group.tsx'
import { page as select } from './components/select.tsx'
import { page as separator } from './components/separator.tsx'
import { page as sheet } from './components/sheet.tsx'
import { page as skeleton } from './components/skeleton.tsx'
import { page as slider } from './components/slider.tsx'
import { page as spinner } from './components/spinner.tsx'
import { page as switchPage } from './components/switch.tsx'
import { page as tabs } from './components/tabs.tsx'
import { page as textarea } from './components/textarea.tsx'
import { page as toggle } from './components/toggle.tsx'
import { page as toggleGroup } from './components/toggle-group.tsx'
import { page as tooltip } from './components/tooltip.tsx'
import { page as typography } from './components/typography.tsx'

/** The component pages, in alphabetical order. */
export const componentPages: DocsPage[] = [
  accordion,
  alert,
  alertDialog,
  aspectRatio,
  avatar,
  badge,
  breadcrumb,
  button,
  buttonGroup,
  card,
  checkbox,
  collapsible,
  combobox,
  contextMenu,
  dialog,
  direction,
  drawer,
  dropdownMenu,
  empty,
  field,
  hoverCard,
  input,
  inputGroup,
  inputOtp,
  item,
  kbd,
  label,
  menubar,
  nativeSelect,
  navigationMenu,
  pagination,
  popover,
  progress,
  radioGroup,
  select,
  separator,
  sheet,
  skeleton,
  slider,
  spinner,
  switchPage,
  tabs,
  textarea,
  toggle,
  toggleGroup,
  tooltip,
  typography,
].toSorted((a, b) => a.title.localeCompare(b.title, 'en'))

const sections = {
  components: { id: 'components', title: 'Components' },
  install: { id: 'install', title: 'Install one' },
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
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
const titleStyles = css({ fontWeight: 600 })
const summaryStyles = css({
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})

function ComponentList(_handle: Handle) {
  return () => (
    <ul mix={gridStyles}>
      {componentPages.map((component) => (
        <li key={component.path}>
          <a href={href(component.path)} mix={cardStyles}>
            <span mix={titleStyles}>{component.title}</span>
            <span mix={summaryStyles}>{component.summary}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export const page: DocsPage = {
  path: 'docs/components/',
  title: 'Components',
  navTitle: 'All components',
  summary: 'Every component with a reference page, in alphabetical order.',
  group: 'Components',
  keywords: ['catalog', 'index', 'reference'],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.components}>
        <ComponentList />
      </Section>
      <Section {...sections.install}>
        <P>Add any component by its name. The command copies it with everything it needs into your app.</P>
        <Snippet title="Terminal" code="npx remixcn add button" label="the install command" />
      </Section>
    </>
  ),
}
