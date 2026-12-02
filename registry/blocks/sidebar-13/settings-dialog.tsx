// RemixCN Sidebar 13: https://janhesters.github.io/remixcn/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { CheckIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '#remixcn/ui/breadcrumb.tsx'
import { buttonVariants } from '#remixcn/ui/button.tsx'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '#remixcn/ui/dialog.tsx'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from '#remixcn/ui/sidebar.tsx'

import {
  BellIcon,
  BrushIcon,
  ChatIcon,
  GlobeIcon,
  HomeIcon,
  KeyboardIcon,
  LinkIcon,
  LockIcon,
  MenuIcon,
  SettingsIcon,
  VideoIcon,
} from '#remixcn/components/blocks/sidebar-13/icons.tsx'

interface Section {
  name: string
  icon: (handle: Handle<IconProps>) => () => RemixNode
}

const sections: Section[] = [
  { name: 'Notifications', icon: BellIcon },
  { name: 'Navigation', icon: MenuIcon },
  { name: 'Home', icon: HomeIcon },
  { name: 'Appearance', icon: BrushIcon },
  { name: 'Messages & media', icon: ChatIcon },
  { name: 'Language & region', icon: GlobeIcon },
  { name: 'Accessibility', icon: KeyboardIcon },
  { name: 'Mark as read', icon: CheckIcon },
  { name: 'Audio & video', icon: VideoIcon },
  { name: 'Connected accounts', icon: LinkIcon },
  { name: 'Privacy & visibility', icon: LockIcon },
  { name: 'Advanced', icon: SettingsIcon },
]

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const wide = '@media (width >= 48rem)'
const placeholder = 'color-mix(in oklab, var(--muted) 50%, transparent)'

const styles = {
  dialog: css({
    overflow: 'hidden',
    padding: 0,
    gap: 0,
    [wide]: { maxWidth: '43.75rem', maxHeight: '31.25rem' },
    '@media (width >= 64rem)': { maxWidth: '50rem' },
  }),
  hidden: css(visuallyHidden),
  // The provider fits the dialog instead of the window.
  provider: css({ alignItems: 'flex-start', minHeight: 0 }),
  // The list of sections shows beside the settings from 48rem.
  sidebar: css({ display: 'none', [wide]: { display: 'flex' } }),
  main: css({
    display: 'flex',
    flex: '1 1 auto',
    flexDirection: 'column',
    alignSelf: 'stretch',
    minWidth: 0,
    height: '30rem',
    overflow: 'hidden',
  }),
  header: css({
    display: 'flex',
    flexShrink: 0,
    alignItems: 'center',
    gap: space(2),
    minHeight: space(16),
    paddingInline: space(4),
  }),
  wideOnly: css({ display: 'none', [wide]: { display: 'inline-flex' } }),
  // The separator's own rule comes after the items', so it takes a rule of its own.
  wideSeparator: css({ display: 'none', [wide]: { display: 'inline-flex', alignItems: 'center' } }),
  body: css({
    display: 'flex',
    flex: '1 1 auto',
    flexDirection: 'column',
    gap: space(4),
    overflowY: 'auto',
    padding: space(4),
    paddingBlockStart: 0,
  }),
  row: css({
    flexShrink: 0,
    maxWidth: '48rem',
    aspectRatio: '16 / 9',
    borderRadius: 'var(--radius-xl)',
    backgroundColor: placeholder,
  }),
}

const rows = Array.from({ length: 10 }, (_, index) => index)

/**
 * Settings in a dialog: a sidebar of sections beside the open one. Choosing
 * a section shows it. Pass `defaultOpen` to show the dialog from the start.
 */
export function SettingsDialog(handle: Handle<{ defaultOpen?: boolean }>) {
  let current = 'Messages & media'

  return () => (
    <Dialog defaultOpen={handle.props.defaultOpen}>
      <DialogTrigger mix={buttonVariants({ size: 'sm' })}>Open Dialog</DialogTrigger>
      <DialogContent mix={styles.dialog}>
        <DialogTitle mix={styles.hidden}>Settings</DialogTitle>
        <DialogDescription mix={styles.hidden}>Customize your settings here.</DialogDescription>
        <SidebarProvider mix={styles.provider}>
          <Sidebar collapsible="none" mix={styles.sidebar}>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu aria-label="Settings">
                    {sections.map((section) => (
                      <SidebarMenuItem key={section.name}>
                        <SidebarMenuButton
                          isActive={section.name === current}
                          aria-current={section.name === current ? 'true' : undefined}
                          mix={on('click', () => {
                            current = section.name
                            handle.update()
                          })}
                        >
                          <section.icon />
                          <span>{section.name}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <div mix={styles.main}>
            <header mix={styles.header}>
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem mix={styles.wideOnly}>
                    <BreadcrumbLink href="#">Settings</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator mix={styles.wideSeparator} />
                  <BreadcrumbItem>
                    <BreadcrumbPage>{current}</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </header>
            <div mix={styles.body}>
              {rows.map((index) => (
                <div key={index} mix={styles.row} />
              ))}
            </div>
          </div>
        </SidebarProvider>
      </DialogContent>
    </Dialog>
  )
}
