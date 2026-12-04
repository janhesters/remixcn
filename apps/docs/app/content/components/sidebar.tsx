import * as examples from '../../../../../registry/examples/sidebar-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P, Snippet } from '../../ui.tsx'

const requestRendered = `import { readSidebarCookie } from '#remixcn/ui/sidebar.tsx'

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

export const page = componentPage({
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
        Below 48rem the same parts open in a <A to="docs/components/sheet/">Sheet</A>. The parts run inside your client
        entry, which takes serializable props such as the current path. Read the state with{' '}
        <Code>getSidebarContext(handle)</Code>, in place of <Code>useSidebar()</Code>. This site's own navigation is a
        Sidebar.
      </P>
      <P>
        As in shadcn, the provider remembers the wide state for seven days in the <Code>sidebar_state</Code> cookie, and
        restores it when it starts in the browser. A server that renders each request can start the page in that state:
        read the cookie with <Code>readSidebarCookie()</Code> and pass it on as <Code>defaultOpen</Code>.
      </P>
      <Snippet title="app/router.tsx" code={requestRendered} label="a route that starts the sidebar from its cookie" />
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
        for a controlled sidebar only once its <Code>open</Code> renders the state it was asked for. A change the page
        makes itself and the narrow sheet write nothing. A controlled <Code>open</Code> wins over the cookie, a missing
        or invalid one keeps <Code>defaultOpen</Code>, and a browser that blocks cookies keeps the state for the page.{' '}
        <Code>onOpenChange</Code> gets a reason, such as <Code>'keyboard-shortcut'</Code>.
      </li>
      <li>
        The wide and narrow states are separate: opening the sheet leaves <Code>open</Code> alone, and leaving the
        narrow layout closes the sheet.
      </li>
      <li>
        <Code>SidebarMenuSkeleton</Code> holds the place of items that still load, as the Never collapses example shows.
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
