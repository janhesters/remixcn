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
  <SidebarHeader>
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <SidebarMenuButton mix={dropdownMenuTrigger()}>
            <span>Select Workspace</span>
            <ChevronDownIcon />
          </SidebarMenuButton>
          <DropdownMenuContent align="start">
            <DropdownMenuItem>Acme Inc</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarHeader>
</Sidebar>`

const footer = `<Sidebar>
  <SidebarFooter>
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton href="/account" tooltip="Mia Chen">
          <UserIcon />
          <span>Mia Chen</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarFooter>
</Sidebar>`

const groupAction = `<SidebarGroup>
  <SidebarGroupLabel id="projects-label">Projects</SidebarGroupLabel>
  <SidebarGroupAction mix={on('click', () => addProject())}>
    <PlusIcon />
    <span mix={css(visuallyHidden)}>Add project</span>
  </SidebarGroupAction>
  <SidebarGroupContent>
    <SidebarMenu aria-labelledby="projects-label">…</SidebarMenu>
  </SidebarGroupContent>
</SidebarGroup>`

const collapsibleGroup = `import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '#remixcn/ui/collapsible.tsx'
import { SidebarGroup, SidebarGroupContent, sidebarGroupLabelVariants, SidebarMenu } from '#remixcn/ui/sidebar.tsx'

<Collapsible defaultOpen>
  <SidebarGroup>
    <CollapsibleTrigger mix={sidebarGroupLabelVariants()}>
      Help
      <ChevronDownIcon />
    </CollapsibleTrigger>
    <CollapsibleContent>
      <SidebarGroupContent>
        <SidebarMenu aria-label="Help">…</SidebarMenu>
      </SidebarGroupContent>
    </CollapsibleContent>
  </SidebarGroup>
</Collapsible>`

const menuAction = `<SidebarMenuItem>
  <SidebarMenuButton href="/projects/atlas">
    <FolderIcon />
    <span>Atlas</span>
  </SidebarMenuButton>
  <SidebarMenuAction mix={on('click', () => removeProject('Atlas'))}>
    <XIcon />
    <span mix={css(visuallyHidden)}>Remove Atlas</span>
  </SidebarMenuAction>
</SidebarMenuItem>`

const menuActionOnHover = `<SidebarMenuItem>
  <SidebarMenuButton href="/projects/atlas">
    <FolderIcon />
    <span>Atlas</span>
  </SidebarMenuButton>
  <DropdownMenu>
    <SidebarMenuAction showOnHover mix={dropdownMenuTrigger()}>
      <EllipsisIcon />
      <span mix={css(visuallyHidden)}>More for Atlas</span>
    </SidebarMenuAction>
    <DropdownMenuContent side="inline-end" align="start">
      <DropdownMenuLinkItem href="/projects/atlas">View Project</DropdownMenuLinkItem>
      <DropdownMenuItem>Delete Project</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</SidebarMenuItem>`

const menuSub = `<SidebarMenuItem>
  <SidebarMenuButton href="/settings">
    <SettingsIcon />
    <span>Settings</span>
  </SidebarMenuButton>
  <SidebarMenuSub>
    <SidebarMenuSubItem>
      <SidebarMenuSubButton href="/settings/billing" isActive>
        Billing
      </SidebarMenuSubButton>
    </SidebarMenuSubItem>
  </SidebarMenuSub>
</SidebarMenuItem>`

const menuBadge = `<SidebarMenuItem>
  <SidebarMenuButton href="/inbox" tooltip="Inbox">
    <InboxIcon />
    <span>Inbox</span>
  </SidebarMenuButton>
  <SidebarMenuBadge>
    24
    <span mix={css(visuallyHidden)}> unread</span>
  </SidebarMenuBadge>
</SidebarMenuItem>`

const menuSkeleton = `<SidebarGroup>
  <SidebarGroupLabel id="teams-label">Teams</SidebarGroupLabel>
  <SidebarMenu aria-labelledby="teams-label" aria-busy="true">
    {[0, 1, 2, 3, 4].map((index) => (
      <SidebarMenuItem key={index}>
        <SidebarMenuSkeleton showIcon />
      </SidebarMenuItem>
    ))}
  </SidebarMenu>
  <p mix={css(visuallyHidden)}>Loading teams</p>
</SidebarGroup>`

const trigger = `<SidebarInset>
  <header>
    <SidebarTrigger />
  </header>
  …
</SidebarInset>`

const customTrigger = `import { on } from 'remix/component'
import type { Handle } from 'remix/component'

import { getSidebarContext } from '#remixcn/ui/sidebar.tsx'

export function CustomTrigger(handle: Handle) {
  return () => {
    let sidebar = getSidebarContext(handle)
    let expanded = sidebar.isMobile ? sidebar.openMobile : sidebar.open
    return (
      <button
        type="button"
        aria-expanded={expanded ? 'true' : 'false'}
        mix={on('click', (event) => {
          sidebar.toggleSidebar({ reason: 'trigger-press', event })
        })}
      >
        Toggle Sidebar
      </button>
    )
  }
}`

const rail = `<Sidebar collapsible="icon">
  <SidebarHeader />
  <SidebarContent>
    <SidebarGroup />
  </SidebarContent>
  <SidebarFooter />
  <SidebarRail />
</Sidebar>`

const controlled = `import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { getSidebarContext, Sidebar, SidebarInset, SidebarProvider, SidebarTrigger } from '#remixcn/ui/sidebar.tsx'

export const AppLayout = clientEntry(import.meta.url, function AppLayout(handle: Handle<{ defaultOpen?: boolean }>) {
  let open = handle.props.defaultOpen ?? true

  return () => (
    <SidebarProvider
      open={open}
      onOpenChange={(next) => {
        open = next
        void handle.update()
      }}
    >
      <Sidebar>…</Sidebar>
      <SidebarInset>
        <SidebarTrigger />
        <OpenState />
      </SidebarInset>
    </SidebarProvider>
  )
})

function OpenState(handle: Handle) {
  return () => {
    let sidebar = getSidebarContext(handle)
    return <p>The sidebar is {sidebar.state}.</p>
  }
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
  /** Whether the title is a part's name, which the heading sets as code. */
  part: boolean
  content: () => RemixNode
}

export const partUsage: PartUsage[] = [
  {
    id: 'sidebarheader',
    title: 'SidebarHeader',
    part: true,
    content: () => (
      <>
        <P>
          <Code>SidebarHeader</Code> holds what stays at the top while <Code>SidebarContent</Code> scrolls, such as a
          workspace switcher or a search form. A menu opens from a row whose <Code>SidebarMenuButton</Code> takes{' '}
          <Code>dropdownMenuTrigger()</Code>, as the team switcher of the <A href="#example-demo">Demo</A> does.
        </P>
        <Snippet title="SidebarHeader" code={header} label="a header with a workspace menu" />
      </>
    ),
  },
  {
    id: 'sidebarfooter',
    title: 'SidebarFooter',
    part: true,
    content: () => (
      <>
        <P>
          <Code>SidebarFooter</Code> holds what stays at the bottom, such as the account. The{' '}
          <A href="#example-icons">Icons</A> example shows the person signed in there.
        </P>
        <Snippet title="SidebarFooter" code={footer} label="a footer with the account" />
      </>
    ),
  },
  {
    id: 'sidebargroup',
    title: 'SidebarGroup',
    part: true,
    content: () => (
      <>
        <P>
          A <Code>SidebarGroup</Code> is a section of the sidebar: a <Code>SidebarGroupLabel</Code>, a{' '}
          <Code>SidebarGroupContent</Code> and an optional <Code>SidebarGroupAction</Code>, a button at the end of the
          label. Name the action, such as with visually hidden text, since it shows only an icon. It hides while the
          sidebar is collapsed to icons. The Projects group of the <A href="#example-icons">Icons</A> example adds a
          project with it.
        </P>
        <Snippet title="SidebarGroupAction" code={groupAction} label="a group with an action" />
        <P>
          To open and close a group, wrap it in a <A to="docs/components/collapsible/">Collapsible</A> and give its{' '}
          <Code>CollapsibleTrigger</Code> the label's look with <Code>sidebarGroupLabelVariants()</Code>. The{' '}
          <A to="blocks/sidebar/#sidebar-02">Sidebar 02</A> block builds its documentation sections this way. A native{' '}
          <Code>&lt;details&gt;</Code> whose <Code>&lt;summary&gt;</Code> takes the same mixin works too, also before
          scripting runs.
        </P>
        <Snippet title="CollapsibleGroup" code={collapsibleGroup} label="a group that opens and closes" />
      </>
    ),
  },
  {
    id: 'sidebarmenuaction',
    title: 'SidebarMenuAction',
    part: true,
    content: () => (
      <>
        <P>
          <Code>SidebarMenuAction</Code> is a button at the end of a <Code>SidebarMenuItem</Code>, beside its{' '}
          <Code>SidebarMenuButton</Code>, never inside it. Name it, such as with visually hidden text. It hides while
          the sidebar is collapsed to icons.
        </P>
        <Snippet title="SidebarMenuAction" code={menuAction} label="a row with an action" />
        <P>
          With <Code>showOnHover</Code>, the action shows only while its row is hovered or holds focus, or while its
          menu is open, on a wide screen whose primary pointer can hover. Only the pointer the browser treats as primary
          counts: a laptop with a trackpad and a touchscreen usually hides the action, and a tablet with a mouse
          attached shows or hides it depending on which pointer its browser treats as primary. A menu opens from it with{' '}
          <Code>dropdownMenuTrigger()</Code>. The projects of the <A href="#example-demo">Demo</A> open a menu this way,
          and those of the <A href="#example-icons">Icons</A> example remove a project.
        </P>
        <Snippet title="SidebarMenuActionOnHover" code={menuActionOnHover} label="an action that shows on hover" />
      </>
    ),
  },
  {
    id: 'sidebarmenusub',
    title: 'SidebarMenuSub',
    part: true,
    content: () => (
      <>
        <P>
          <Code>SidebarMenuSub</Code> lists a row's pages below it, each a <Code>SidebarMenuSubItem</Code> with a{' '}
          <Code>SidebarMenuSubButton</Code>, which marks the page on screen with <Code>isActive</Code>. It hides while
          the sidebar is collapsed to icons. To open and close it, put the row in a native <Code>&lt;details&gt;</Code>{' '}
          whose <Code>&lt;summary&gt;</Code> takes <Code>sidebarMenuButtonVariants()</Code>, as Settings in the{' '}
          <A href="#example-icons">Icons</A> example does. It opens before scripting runs too.
        </P>
        <Snippet title="SidebarMenuSub" code={menuSub} label="a row with a submenu" />
        <P>
          A <A to="docs/components/collapsible/">Collapsible</A> whose trigger takes{' '}
          <Code>sidebarMenuButtonVariants()</Code> works too, as the folders of{' '}
          <A to="blocks/sidebar/#sidebar-11">Sidebar 11</A> do, but opens only once its client entry runs, in Sidebar 11
          its <Code>Page</Code>. Until then each folder stays as the server rendered it.
        </P>
      </>
    ),
  },
  {
    id: 'sidebarmenubadge',
    title: 'SidebarMenuBadge',
    part: true,
    content: () => (
      <>
        <P>
          <Code>SidebarMenuBadge</Code> shows a count or a short status at the end of a row, beside its{' '}
          <Code>SidebarMenuButton</Code>. Say what the number counts in text, as Inbox in the{' '}
          <A href="#example-icons">Icons</A> example does. It hides while the sidebar is collapsed to icons.
        </P>
        <Snippet title="SidebarMenuBadge" code={menuBadge} label="a row with a badge" />
      </>
    ),
  },
  {
    id: 'sidebarmenuskeleton',
    title: 'SidebarMenuSkeleton',
    part: true,
    content: () => (
      <>
        <P>
          <Code>SidebarMenuSkeleton</Code> holds the place of a row while the menu loads; <Code>showIcon</Code> draws an
          icon's place too. It's hidden from assistive technology, so label the menu, mark it{' '}
          <Code>aria-busy="true"</Code> and say what loads in text. The Teams group of the{' '}
          <A href="#example-settings">Settings</A> example still loads.
        </P>
        <Snippet title="SidebarMenuSkeleton" code={menuSkeleton} label="a menu that still loads" />
      </>
    ),
  },
  {
    id: 'sidebartrigger',
    title: 'SidebarTrigger',
    part: true,
    content: () => (
      <>
        <P>
          <Code>SidebarTrigger</Code> is the button that toggles the sidebar: the sheet on a narrow screen, the column
          on a wide one. Put it in the page beside the sidebar, usually the header of <Code>SidebarInset</Code>, as the{' '}
          <A href="#example-demo">Demo</A> does. Its children replace its icon and its name.
        </P>
        <Snippet title="SidebarTrigger" code={trigger} label="the trigger in the page" />
        <P>
          For a trigger of your own, read the sidebar with <Code>getSidebarContext(handle)</Code> in a part inside the
          provider and call its <Code>toggleSidebar()</Code>. Say whether the sidebar is open with{' '}
          <Code>aria-expanded</Code>, as <Code>SidebarTrigger</Code> does.
        </P>
        <Snippet title="custom-trigger.tsx" code={customTrigger} label="a trigger of your own" />
      </>
    ),
  },
  {
    id: 'sidebarrail',
    title: 'SidebarRail',
    part: true,
    content: () => (
      <>
        <P>
          <Code>SidebarRail</Code> is a strip along the sidebar's edge that toggles it with a click. Put it directly in{' '}
          <Code>Sidebar</Code>, so it stays usable while the sidebar is off the screen. It's out of the tab order, since
          the trigger and the shortcut are the keyboard's way, and the narrow sheet leaves it out. Hover the edge of the{' '}
          <A href="#example-demo">Demo</A>'s sidebar to see it.
        </P>
        <Snippet title="SidebarRail" code={rail} label="a sidebar with a rail" />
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
          Pass <Code>open</Code> and <Code>onOpenChange</Code> to <Code>SidebarProvider</Code> to keep the wide state
          yourself. <Code>onOpenChange</Code> runs before the change, with the new value and its details: render the new
          value, or call <Code>details.cancel()</Code> to keep the sidebar as it is. The details name the reason, such
          as <Code>'trigger-press'</Code> or <Code>'keyboard-shortcut'</Code>. <Code>openMobile</Code> and{' '}
          <Code>onOpenMobileChange</Code> do the same for the narrow sheet.
        </P>
        <P>
          To keep an accepted change across reloads, set your state in <Code>onOpenChange</Code> itself and update, as
          below: the provider saves the cookie only when the render that answers the request shows the new value. A
          value you render later, such as after a fetch, changes the sidebar but saves nothing. The provider never
          restores a controlled <Code>open</Code> from the cookie, so start your state from it: read it with{' '}
          <Code>readSidebarCookie()</Code> in the route and pass it in, as the route above passes{' '}
          <Code>defaultOpen</Code>.
        </P>
        <P>
          A part inside the provider reads the state with <Code>getSidebarContext(handle)</Code>, in place of shadcn's{' '}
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
        Each part has a section below. The snippets draw icons such as <Code>PlusIcon</Code> from your own icon file, as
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

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from '#remixcn/ui/sidebar.tsx'

type AppLayoutProps = { path: string; defaultOpen?: boolean }

export const AppLayout = clientEntry(import.meta.url, function AppLayout(handle: Handle<AppLayoutProps>) {
  return () => (
    <SidebarProvider defaultOpen={handle.props.defaultOpen}>
      <Sidebar collapsible="icon">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Billing</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton href="/invoices" isActive={handle.props.path === '/invoices'} tooltip="Invoices">
                    <span>Invoices</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header>
          <SidebarTrigger />
        </header>
        …
      </SidebarInset>
    </SidebarProvider>
  )
})`,
  usageNotes: () => (
    <>
      <P>
        Anatomy: a <Code>SidebarProvider</Code> holds the <Code>Sidebar</Code> and the page beside it, usually a{' '}
        <Code>SidebarInset</Code> with a <Code>SidebarTrigger</Code>. The sidebar holds a header, content and a footer;
        the content holds groups, and each group a <Code>SidebarMenu</Code> of items with a button, an action, a badge
        or a submenu. <Code>SidebarRail</Code> is the edge you click to toggle it.
      </P>
      <P>
        On a wide screen the sidebar expands and collapses, off the screen or to icons whose labels show in tooltips.
        Below 48rem the same parts open in a <A to="docs/components/sheet/">Sheet</A>, a modal dialog at the window's
        edge whose backdrop covers the page. The window's width decides, not the box around the sidebar, so on a phone
        the examples below open their sheet across this page, outside their preview. The parts run inside your client
        entry, which takes serializable props such as the current path. Read the state with{' '}
        <Code>getSidebarContext(handle)</Code>, in place of <Code>useSidebar()</Code>. This site's own navigation is a
        Sidebar.
      </P>
      <P>
        As in shadcn, the provider remembers the wide state for seven days in the <Code>sidebar_state</Code> cookie, and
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
        <Code>SidebarMenuButton</Code> with <Code>href</Code> is a native link; mark the page on screen with{' '}
        <Code>isActive</Code>, which sets <Code>aria-current="page"</Code>.
      </li>
      <li>
        Collapsed to icons, each label shows in a tooltip on hover and keyboard focus. The shortcut skips text fields,
        editable elements and an input method that composes.
      </li>
      <li>
        A popover or menu that opens from a row takes the row's look through <Code>sidebarMenuButtonVariants()</Code> on
        its own trigger, never a Button inside a row.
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
        The cookie is written once a wide change takes effect: not for a change <Code>onOpenChange</Code> canceled, and
        for a controlled sidebar only when its <Code>open</Code> renders the state it was asked for in the render that
        answers the request. A change the page makes itself and the narrow sheet write nothing. A controlled{' '}
        <Code>open</Code> wins over the cookie, a missing or invalid one keeps <Code>defaultOpen</Code>, and a browser
        that blocks cookies keeps the state for the page. <Code>onOpenChange</Code> gets a reason, such as{' '}
        <Code>'keyboard-shortcut'</Code>.
      </li>
      <li>
        The wide and narrow states are separate: opening the sheet leaves <Code>open</Code> alone, and leaving the
        narrow layout closes the sheet.
      </li>
      <li>
        <Code>SidebarMenuSkeleton</Code> holds the place of items that still load, as the{' '}
        <A href="#example-settings">Settings</A> example shows.
      </li>
    </List>
  ),
  replaces: [
    ['@base-ui/react', 'RemixCN’s Sheet, Tooltip and focus helpers, ported from Base UI.'],
    [
      'class-variance-authority',
      '`sidebarMenuButtonVariants()`, a plain function that returns the row’s styles and data attributes as a mixin.',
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
