import type { RemixNode } from 'remix/component'

import * as examples from '../../../../../registry/examples/sidebar-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, H3, List, P, Snippet } from '../../ui.tsx'

/** The route that starts the sidebar from its cookie, as the usage notes show it. */
export const cookieRoute = `import { readSidebarCookie } from '#remixcn/ui/sidebar.tsx'

import { AppLayout } from './public/app-layout.tsx'
import { Document } from './document.tsx'

router.get('/invoices', (context) => {
  let defaultOpen = readSidebarCookie(context.request.headers.get('Cookie')) ?? true
  return context.render(
    <Document title="Invoices">
      <AppLayout path="/invoices" defaultOpen={defaultOpen} />
    </Document>,
  )
})`

const header = `<Sidebar>
  <div mix={sidebar.header()}>
    <ul mix={sidebar.menu()}>
      <li mix={sidebar.menuItem()}>
        <menu.Context>
          <button mix={[sidebar.menuButton(), menu.trigger()]}>
            <span>Select Workspace</span>
            <ChevronDownIcon />
          </button>
          <div mix={menu.content({ align: 'start' })}>
            <button mix={menu.item()}>Acme Inc</button>
          </div>
        </menu.Context>
      </li>
    </ul>
  </div>
</Sidebar>`

const footer = `<Sidebar collapsible="icon">
  <div mix={sidebar.footer()}>
    <ul mix={sidebar.menu()}>
      <li mix={sidebar.menuItem()}>
        <sidebar.TooltipContext>
          <a href="/account" mix={[sidebar.menuButton(), tooltip.trigger({ describe: false })]}>
            <UserIcon />
            <span>Mia Chen</span>
          </a>
          <tooltip.Portal>
            <div mix={sidebar.tooltip()}>Mia Chen</div>
          </tooltip.Portal>
        </sidebar.TooltipContext>
      </li>
    </ul>
  </div>
</Sidebar>`

const groupAction = `<div mix={sidebar.group()}>
  <div id="projects-label" mix={sidebar.groupLabel()}>Projects</div>
  <button mix={[sidebar.groupAction(), on('click', () => addProject())]}>
    <PlusIcon />
    <span mix={css(visuallyHidden)}>Add project</span>
  </button>
  <div mix={sidebar.groupContent()}>
    <ul aria-labelledby="projects-label" mix={sidebar.menu()}>…</ul>
  </div>
</div>`

const collapsibleGroup = `import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { sidebar } from '#remixcn/ui/sidebar.tsx'

<collapsible.Context defaultOpen>
  <div mix={sidebar.group()}>
    <button mix={[sidebar.groupLabel(), collapsible.trigger()]}>
      Help
      <ChevronDownIcon />
    </button>
    <div mix={collapsible.panel()}>
      <div mix={sidebar.groupContent()}>
        <ul aria-label="Help" mix={sidebar.menu()}>…</ul>
      </div>
    </div>
  </div>
</collapsible.Context>`

const menuAction = `<li mix={sidebar.menuItem()}>
  <a href="/projects/atlas" mix={sidebar.menuButton()}>
    <FolderIcon />
    <span>Atlas</span>
  </a>
  <button mix={[sidebar.menuAction(), on('click', () => removeProject('Atlas'))]}>
    <XIcon />
    <span mix={css(visuallyHidden)}>Remove Atlas</span>
  </button>
</li>`

const menuActionOnHover = `<li mix={sidebar.menuItem()}>
  <a href="/projects/atlas" mix={sidebar.menuButton()}>
    <FolderIcon />
    <span>Atlas</span>
  </a>
  <menu.Context>
    <button mix={[sidebar.menuAction({ showOnHover: true }), menu.trigger()]}>
      <EllipsisIcon />
      <span mix={css(visuallyHidden)}>More for Atlas</span>
    </button>
    <div mix={menu.content({ side: 'inline-end', align: 'start' })}>
      <a href="/projects/atlas" mix={menu.item()}>View Project</a>
      <button mix={menu.item()}>Delete Project</button>
    </div>
  </menu.Context>
</li>`

const menuSub = `<li mix={sidebar.menuItem()}>
  <a href="/settings" mix={sidebar.menuButton()}>
    <SettingsIcon />
    <span>Settings</span>
  </a>
  <ul mix={sidebar.menuSub()}>
    <li mix={sidebar.menuSubItem()}>
      <a href="/settings/billing" mix={sidebar.menuSubButton({ isActive: true })}>
        Billing
      </a>
    </li>
  </ul>
</li>`

const menuBadge = `<li mix={sidebar.menuItem()}>
  <a href="/inbox" mix={sidebar.menuButton()}>
    <InboxIcon />
    <span>Inbox</span>
  </a>
  <div mix={sidebar.menuBadge()}>
    24
    <span mix={css(visuallyHidden)}> unread</span>
  </div>
</li>`

const menuSkeleton = `<div mix={sidebar.group()}>
  <div id="teams-label" mix={sidebar.groupLabel()}>Teams</div>
  <ul aria-labelledby="teams-label" aria-busy="true" mix={sidebar.menu()}>
    {[0, 1, 2, 3, 4].map((index) => (
      <li key={index} mix={sidebar.menuItem()}>
        <div mix={sidebar.menuSkeleton()}>
          <div mix={sidebar.menuSkeletonIcon()} />
          <div mix={sidebar.menuSkeletonText()} />
        </div>
      </li>
    ))}
  </ul>
  <p mix={css(visuallyHidden)}>Loading teams</p>
</div>`

const trigger = `<main mix={sidebar.inset()}>
  <header>
    <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), sidebar.trigger()]} />
  </header>
  …
</main>`

const customTrigger = `import { on } from 'remix/component'
import type { Handle } from 'remix/component'

import { getSidebarContext } from '#remixcn/ui/sidebar.tsx'

export function CustomTrigger(handle: Handle) {
  return () => {
    let state = getSidebarContext(handle)
    let expanded = state.isMobile ? state.openMobile : state.open
    return (
      <button
        type="button"
        aria-expanded={expanded ? 'true' : 'false'}
        mix={on('click', (event) => {
          state.toggleSidebar({ reason: 'trigger-press', event })
        })}
      >
        {expanded ? 'Hide' : 'Show'} navigation
      </button>
    )
  }
}`

const rail = `<Sidebar collapsible="icon">
  <div mix={sidebar.header()}>…</div>
  <div mix={sidebar.content()}>…</div>
  <div mix={sidebar.footer()}>…</div>
  <button mix={sidebar.rail()} />
</Sidebar>`

const controlled = `import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { getSidebarContext, onSidebarChange, Sidebar, sidebar } from '#remixcn/ui/sidebar.tsx'

export const AppLayout = clientEntry(import.meta.url, function AppLayout(handle: Handle<{ defaultOpen?: boolean }>) {
  let open = handle.props.defaultOpen ?? true

  return () => (
    <sidebar.Context open={open}>
      <div
        mix={[
          sidebar.wrapper(),
          onSidebarChange((event) => {
            open = event.open
            void handle.update()
          }),
        ]}
      >
        <Sidebar>…</Sidebar>
        <main mix={sidebar.inset()}>
          <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), sidebar.trigger()]} />
          <OpenState />
        </main>
      </div>
    </sidebar.Context>
  )
})

function OpenState(handle: Handle) {
  return () => <p>The sidebar is {getSidebarContext(handle).state}.</p>
}`

/** Every snippet the part sections show, by name. */
export const partSnippets = {
  header,
  footer,
  groupAction,
  collapsibleGroup,
  menuAction,
  menuActionOnHover,
  menuSub,
  menuBadge,
  menuSkeleton,
  trigger,
  customTrigger,
  rail,
  controlled,
}

/** A usage section: its heading's id, as shadcn's guide names it, its title, and what it says and shows. */
export interface PartUsage {
  id: string
  title: string
  /** Whether the title is a role's call, which the heading sets as code. */
  part: boolean
  content: () => RemixNode
}

export const partUsage: PartUsage[] = [
  {
    id: 'sidebarheader',
    title: 'sidebar.header()',
    part: true,
    content: () => (
      <>
        <P>
          <Code>sidebar.header()</Code> holds what stays at the top while <Code>sidebar.content()</Code> scrolls, such
          as a workspace switcher or a search form. A menu opens from a row that stacks <Code>menu.trigger()</Code> on{' '}
          <Code>sidebar.menuButton()</Code>, as the team switcher of the <A href="#example-demo">Demo</A> does.
        </P>
        <Snippet title="header.tsx" code={header} label="a header with a workspace menu" />
      </>
    ),
  },
  {
    id: 'sidebarfooter',
    title: 'sidebar.footer()',
    part: true,
    content: () => (
      <>
        <P>
          <Code>sidebar.footer()</Code> holds what stays at the bottom, such as the account. Its row below shows its
          label in a tooltip while the sidebar is collapsed to icons: <Code>sidebar.TooltipContext</Code> opens it only
          then, and <Code>sidebar.tooltip()</Code> puts it beside the sidebar. The label names the row already, so the
          trigger takes <Code>describe: false</Code>.
        </P>
        <Snippet title="footer.tsx" code={footer} label="a footer with the account and its tooltip" />
      </>
    ),
  },
  {
    id: 'sidebargroup',
    title: 'sidebar.group()',
    part: true,
    content: () => (
      <>
        <P>
          <Code>sidebar.group()</Code> makes a section of the sidebar: a <Code>sidebar.groupLabel()</Code>, a{' '}
          <Code>sidebar.groupContent()</Code> and an optional <Code>sidebar.groupAction()</Code>, a button at the end of
          the label. Name the action, such as with visually hidden text, since it shows only an icon. It hides while the
          sidebar is collapsed to icons. The Projects group of the <A href="#example-icons">Icons</A> example adds a
          project with it.
        </P>
        <Snippet title="group.tsx" code={groupAction} label="a group with an action" />
        <P>
          To open and close a group, wrap it in a <A to="docs/components/collapsible/">collapsible.Context</A> and stack{' '}
          <Code>collapsible.trigger()</Code> on a button with <Code>sidebar.groupLabel()</Code>, as the{' '}
          <A to="blocks/sidebar/#sidebar-02">Sidebar 02</A> block does. A native <Code>&lt;details&gt;</Code> whose{' '}
          <Code>&lt;summary&gt;</Code> takes the same mixin works too, also before scripting runs.
        </P>
        <Snippet title="collapsible-group.tsx" code={collapsibleGroup} label="a group that opens and closes" />
      </>
    ),
  },
  {
    id: 'sidebarmenuaction',
    title: 'sidebar.menuAction()',
    part: true,
    content: () => (
      <>
        <P>
          <Code>sidebar.menuAction()</Code> goes on a button at the end of a <Code>sidebar.menuItem()</Code>, beside its
          row, never inside it. Name it, such as with visually hidden text. It hides while the sidebar is collapsed to
          icons.
        </P>
        <Snippet title="menu-action.tsx" code={menuAction} label="a row with an action" />
        <P>
          With <Code>showOnHover</Code>, the action shows only while its row is hovered or holds focus, or while its
          menu is open, on a wide screen whose primary pointer can hover. Only the pointer the browser treats as primary
          counts: a laptop with a trackpad and a touchscreen usually hides the action, and a tablet with a mouse
          attached shows or hides it depending on which pointer its browser treats as primary. The projects of the{' '}
          <A href="#example-demo">Demo</A> open a menu from it.
        </P>
        <Snippet title="menu-action-on-hover.tsx" code={menuActionOnHover} label="an action that shows on hover" />
      </>
    ),
  },
  {
    id: 'sidebarmenusub',
    title: 'sidebar.menuSub()',
    part: true,
    content: () => (
      <>
        <P>
          <Code>sidebar.menuSub()</Code> lists a row's pages below it, each a <Code>sidebar.menuSubItem()</Code> with a{' '}
          <Code>sidebar.menuSubButton()</Code> link. It hides while the sidebar is collapsed to icons. To open and close
          it, put the row in a native <Code>&lt;details&gt;</Code> whose <Code>&lt;summary&gt;</Code> takes{' '}
          <Code>sidebar.menuButton()</Code>, as Settings in the <A href="#example-icons">Icons</A> example does. It
          opens before scripting runs too.
        </P>
        <Snippet title="menu-sub.tsx" code={menuSub} label="a row with a submenu" />
        <P>
          A <A to="docs/components/collapsible/">collapsible</A> whose trigger takes <Code>sidebar.menuButton()</Code>{' '}
          works too, as the folders of <A to="blocks/sidebar/#sidebar-11">Sidebar 11</A> do, but opens only once its
          client entry runs, in Sidebar 11 its <Code>Page</Code>. Until then each folder stays as the server rendered
          it.
        </P>
      </>
    ),
  },
  {
    id: 'sidebarmenubadge',
    title: 'sidebar.menuBadge()',
    part: true,
    content: () => (
      <>
        <P>
          <Code>sidebar.menuBadge()</Code> shows a count or a short status at the end of a row, beside its link. Say
          what the number counts in text, as Inbox in the <A href="#example-icons">Icons</A> example does. It hides
          while the sidebar is collapsed to icons.
        </P>
        <Snippet title="menu-badge.tsx" code={menuBadge} label="a row with a badge" />
      </>
    ),
  },
  {
    id: 'sidebarmenuskeleton',
    title: 'sidebar.menuSkeleton()',
    part: true,
    content: () => (
      <>
        <P>
          <Code>sidebar.menuSkeleton()</Code> holds the place of a row while the menu loads, around a{' '}
          <Code>sidebar.menuSkeletonText()</Code> and, for an icon's place, a <Code>sidebar.menuSkeletonIcon()</Code>.
          It's hidden from assistive technology, so label the menu, mark it <Code>aria-busy="true"</Code> and say what
          loads in text. The Teams group of the <A href="#example-settings">Settings</A> example still loads.
        </P>
        <Snippet title="menu-skeleton.tsx" code={menuSkeleton} label="a menu that still loads" />
      </>
    ),
  },
  {
    id: 'sidebartrigger',
    title: 'sidebar.trigger()',
    part: true,
    content: () => (
      <>
        <P>
          <Code>sidebar.trigger()</Code> makes your button toggle the sidebar: the sheet on a narrow screen, the column
          on a wide one. Put it in the page beside the sidebar, usually the header of <Code>sidebar.inset()</Code>, as
          the <A href="#example-demo">Demo</A> does. Left empty, it draws a panel icon and is named Toggle Sidebar. With
          text of your own in it, name it the same way with <Code>aria-label</Code> or <Code>aria-labelledby</Code>.
        </P>
        <Snippet title="trigger.tsx" code={trigger} label="the trigger in the page" />
        <P>
          For a trigger of your own, read the sidebar with <Code>getSidebarContext(handle)</Code> in a part inside{' '}
          <Code>sidebar.Context</Code> and call its <Code>toggleSidebar()</Code>. Say whether the sidebar is open with{' '}
          <Code>aria-expanded</Code>, as <Code>sidebar.trigger()</Code> does.
        </P>
        <Snippet title="custom-trigger.tsx" code={customTrigger} label="a trigger of your own" />
      </>
    ),
  },
  {
    id: 'sidebarrail',
    title: 'sidebar.rail()',
    part: true,
    content: () => (
      <>
        <P>
          <Code>sidebar.rail()</Code> makes a button a strip along the sidebar's edge that toggles it with a click.
          Write it directly in <Code>Sidebar</Code>, so it stays usable while the sidebar is off the screen. It's out of
          the tab order, since the trigger and the shortcut are the keyboard's way. From 40rem wide, it also sits on the
          inner edge of the narrow sheet and closes it. Hover the edge of the <A href="#example-demo">Demo</A>'s sidebar
          to see it.
        </P>
        <Snippet title="rail.tsx" code={rail} label="a sidebar with a rail" />
      </>
    ),
  },
  {
    id: 'controlled-sidebar',
    title: 'Controlled sidebar',
    part: false,
    content: () => (
      <>
        <P>
          Pass <Code>open</Code> to <Code>sidebar.Context</Code> to keep the wide state yourself, and listen with{' '}
          <Code>onSidebarChange()</Code> on the element with <Code>sidebar.wrapper()</Code> or around it. The event runs
          before the change: render its <Code>open</Code>, or call <Code>event.preventDefault()</Code> to keep the
          sidebar as it is. Its <Code>reason</Code> says why, such as <Code>'trigger-press'</Code> or{' '}
          <Code>'keyboard-shortcut'</Code>. <Code>openMobile</Code> and <Code>onSidebarMobileChange()</Code> do the same
          for the narrow sheet.
        </P>
        <P>
          To keep an accepted change across reloads, set your state in the listener itself and update, as below: the
          Context saves the cookie only when the render that answers the request shows the new value. A value you render
          later, such as after a fetch, changes the sidebar but saves nothing. The Context never restores a controlled{' '}
          <Code>open</Code> from the cookie, so start your state from it: read it with <Code>readSidebarCookie()</Code>{' '}
          in the route and pass it in, as the route above passes <Code>defaultOpen</Code>.
        </P>
        <P>
          A part inside reads the state with <Code>getSidebarContext(handle)</Code>, in place of shadcn's{' '}
          <Code>useSidebar()</Code>: <Code>state</Code>, <Code>open</Code>, <Code>openMobile</Code> and{' '}
          <Code>isMobile</Code>, and <Code>setOpen()</Code>, <Code>setOpenMobile()</Code> and{' '}
          <Code>toggleSidebar()</Code> to change it. The <A href="#example-controlled">Controlled</A> example shows and
          hides its sidebar with a switch and says what changed it last.
        </P>
        <Snippet title="app-layout.tsx" code={controlled} label="a sidebar you control" />
      </>
    ),
  },
]

function PartSections() {
  return () => (
    <>
      <P>
        Each role has a section below. The snippets draw icons such as <Code>PlusIcon</Code> from your own icon file, as
        the examples do, and hide text with <Code>visuallyHidden</Code> from <Code>styles.ts</Code>.
      </P>
      {partUsage.map((usage) => (
        <>
          <H3 id={usage.id}>{usage.part ? <Code>{usage.title}</Code> : usage.title}</H3>
          {usage.content()}
        </>
      ))}
    </>
  )
}

const reference = componentPage({
  name: 'sidebar',
  keywords: ['navigation', 'app shell', 'layout', 'menu', 'collapsible', 'drawer', 'rail', 'inset'],
  usage: `import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { Sidebar, sidebar } from '#remixcn/ui/sidebar.tsx'
import { tooltip } from '#remixcn/ui/tooltip.tsx'

type AppLayoutProps = { path: string; defaultOpen?: boolean }

export const AppLayout = clientEntry(import.meta.url, function AppLayout(handle: Handle<AppLayoutProps>) {
  return () => (
    <sidebar.Context defaultOpen={handle.props.defaultOpen}>
      <div mix={sidebar.wrapper()}>
        <Sidebar collapsible="icon">
          <div mix={sidebar.content()}>
            <div mix={sidebar.group()}>
              <div mix={sidebar.groupLabel()}>Billing</div>
              <ul mix={sidebar.menu()}>
                <li mix={sidebar.menuItem()}>
                  <sidebar.TooltipContext>
                    <a
                      href="/invoices"
                      data-rmx-prefetch="intent"
                      mix={[
                        sidebar.menuButton({ isActive: handle.props.path === '/invoices' }),
                        tooltip.trigger({ describe: false }),
                      ]}
                    >
                      <span>Invoices</span>
                    </a>
                    <tooltip.Portal>
                      <div mix={sidebar.tooltip()}>Invoices</div>
                    </tooltip.Portal>
                  </sidebar.TooltipContext>
                </li>
              </ul>
            </div>
          </div>
          <button mix={sidebar.rail()} />
        </Sidebar>
        <main mix={sidebar.inset()}>
          <header>
            <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), sidebar.trigger()]} />
          </header>
          …
        </main>
      </div>
    </sidebar.Context>
  )
})`,
  usageNotes: () => (
    <>
      <P>
        Anatomy: <Code>sidebar.Context</Code> holds the state and renders nothing. Inside it, your element with{' '}
        <Code>sidebar.wrapper()</Code> lays out <Code>Sidebar</Code> and the page beside it, usually a{' '}
        <Code>&lt;main&gt;</Code> with <Code>sidebar.inset()</Code> and a button with <Code>sidebar.trigger()</Code>.{' '}
        <Code>Sidebar</Code> is a component, since it renders a column on a wide screen and a sheet on a narrow one.
        Everything in it is an element of yours with a role: a header, content and a footer, groups in the content, and
        in each group a menu of items with a row, an action, a badge or a submenu. The trigger takes its look from{' '}
        <A to="docs/components/button/">Button</A>, which you add beside Sidebar.
      </P>
      <P>
        On a wide screen the sidebar expands and collapses, off the screen or to icons whose labels show in tooltips.
        Below 48rem the same parts open in a <A to="docs/components/sheet/">Sheet</A>, a modal dialog at the window's
        edge whose backdrop covers the page. The window's width decides, not the box around the sidebar, so on a phone
        the examples below open their sheet across this page, outside their preview. The parts run inside your client
        entry, which takes serializable props such as the current path. This site's own navigation is a Sidebar.
      </P>
      <P>
        Rows are your own links, so <Code>data-rmx-prefetch="intent"</Code> lets Remix fetch a page when its row is
        hovered or focused, before the click. Add it only where a GET has no side effect.
      </P>
      <P>
        As in shadcn, the Context remembers the wide state for seven days in the <Code>sidebar_state</Code> cookie, and
        restores it when it starts in the browser. A server that renders each request can start the page in that state:
        read the cookie with <Code>readSidebarCookie()</Code> and pass it on as <Code>defaultOpen</Code>.
      </P>
      <Snippet title="app/router.tsx" code={cookieRoute} label="a route that starts the sidebar from its cookie" />
      <PartSections />
    </>
  ),
  examples: { module: examples, contained: '36rem' },
  keyboard: [
    [
      'Ctrl+B, ⌘B',
      'Toggles the sheet on a narrow screen and the sidebar on a wide one. The nearest sidebar around focus owns the press; keyboardShortcut changes the key or turns it off.',
    ],
    [
      'Tab, Shift+Tab',
      'Move through the rows and their actions. The rail is out of the tab order, so each control has one tab stop.',
    ],
    ['Escape', 'Closes the sheet on a narrow screen, with focus back on the trigger.'],
  ],
  accessibility: () => (
    <List>
      <li>
        A row is your own native link; mark the page on screen with <Code>isActive</Code>, which sets{' '}
        <Code>aria-current="page"</Code> on it.
      </li>
      <li>
        Collapsed to icons, each label shows in a tooltip on hover and keyboard focus. The shortcut skips text fields,
        editable elements and an input method that composes.
      </li>
      <li>
        A popover or menu that opens from a row stacks its trigger on <Code>sidebar.menuButton()</Code>, on the same
        button, never a button inside a row.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The links stay reachable. Without scripting the sidebar shows expanded, above the page on a narrow screen, and the
      trigger and rail hide, since nothing could run them. With scripting, a sidebar that would hide its links shows
      them the same way when its script still hasn't run two seconds later, also when the saved state is collapsed. The
      server renders the wide layout with the state you pass, since it doesn't know the viewport.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        The cookie is written once a wide change takes effect: not for a change a listener canceled, and for a
        controlled sidebar only when its <Code>open</Code> renders the state it was asked for in the render that answers
        the request. A change the page makes itself and the narrow sheet write nothing. A controlled <Code>open</Code>{' '}
        wins over the cookie, a missing or invalid one keeps <Code>defaultOpen</Code>, and a browser that blocks cookies
        keeps the state for the page.
      </li>
      <li>
        The wide and narrow states are separate: opening the sheet leaves <Code>open</Code> alone, and leaving the
        narrow layout closes the sheet.
      </li>
      <li>
        Both change events bubble. With one sidebar inside another, compare <Code>event.target</Code> with your own
        wrapper.
      </li>
    </List>
  ),
  replaces: [
    ['@base-ui/react', 'RemixCN’s Sheet, Tooltip and focus helpers, ported from Base UI.'],
    [
      'class-variance-authority',
      '`sidebar.menuButton()`, whose options write the row’s data attributes, which its styles read.',
    ],
  ],
  related: ['sheet', 'tooltip', 'resizable', 'navigation-menu'],
})

// The outline lists each part's usage section under Usage, so a reader can jump to it.
export const page = {
  ...reference,
  sections: reference.sections.map((section) =>
    section.id === 'usage'
      ? { ...section, subsections: partUsage.map((usage) => ({ id: usage.id, title: usage.title })) }
      : section,
  ),
}
