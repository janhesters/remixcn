import * as examples from '../../../../../registry/examples/sidebar-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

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

export const AppLayout = clientEntry(import.meta.url, function AppLayout(handle: Handle<{ path: string }>) {
  return () => (
    <SidebarProvider>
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
      them the same way when its script still hasn't run two seconds later. The server renders the wide layout with the
      state you pass, since it doesn't know the viewport.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Nothing is saved: the provider writes no cookie or storage. Pass <Code>open</Code> and <Code>onOpenChange</Code>{' '}
        and keep the state where you like, such as a cookie your server reads, as the Controlled example says.{' '}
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
