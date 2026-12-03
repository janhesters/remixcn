// RemixCN Breadcrumb examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { ChevronDownIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  breadcrumbLinkVariants,
} from '#remixcn/ui/breadcrumb.tsx'
import { buttonVariants } from '#remixcn/ui/button.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '#remixcn/ui/dropdown-menu.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

export function DotIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </Icon>
  )
}

// shadcn's trigger: a bare button with its text and a 14px chevron, gap-1.
const menuTriggerStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: space(1),
  padding: 0,
  border: 0,
  background: 'none',
  color: 'inherit',
  font: 'inherit',
  cursor: 'default',
  '& svg': { width: space(3.5), height: space(3.5) },
})

/** The menu's three destinations, which a docs site would link to. */
function MenuItems(handle: Handle<{ labels?: [string, string, string] }>) {
  return () => {
    let [documentation, themes, github] = handle.props.labels ?? ['Documentation', 'Themes', 'GitHub']
    return (
      <DropdownMenuGroup>
        <DropdownMenuItem>{documentation}</DropdownMenuItem>
        <DropdownMenuItem>{themes}</DropdownMenuItem>
        <DropdownMenuItem>{github}</DropdownMenuItem>
      </DropdownMenuGroup>
    )
  }
}

/**
 * The trail with its middle levels in a menu behind an ellipsis button. The
 * menu runs in the browser, so this example is a client entry.
 */
export const BreadcrumbDemo = clientEntry(import.meta.url, function BreadcrumbDemo() {
  return () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#home">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <DropdownMenu>
            <DropdownMenuTrigger aria-label="Toggle menu" mix={buttonVariants({ variant: 'ghost', size: 'icon-sm' })}>
              <BreadcrumbEllipsis />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <MenuItems />
            </DropdownMenuContent>
          </DropdownMenu>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#components">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
})

/** Native links, chevrons between them, and the current page last. */
export function BreadcrumbBasic() {
  return () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#home">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#components">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

/** Your own separator as the separator's children, such as a dot. */
export function BreadcrumbCustomSeparator() {
  return () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#home">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <DotIcon />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbLink href="#components">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <DotIcon />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

/** A level that opens a menu of its siblings. The menu runs in the browser, so this example is a client entry. */
export const BreadcrumbDropdown = clientEntry(import.meta.url, function BreadcrumbDropdown() {
  return () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#home">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <DotIcon />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <DropdownMenu>
            <DropdownMenuTrigger mix={menuTriggerStyles}>
              Components
              <ChevronDownIcon data-icon="inline-end" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <MenuItems />
            </DropdownMenuContent>
          </DropdownMenu>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <DotIcon />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
})

const levels = [
  { label: 'Home', href: '#home' },
  { label: 'Docs', href: '#docs' },
  { label: 'Components', href: '#components' },
]

const ellipsisButtonStyles = css({ paddingInline: 0 })

/**
 * Collapses the middle levels behind a button that names what it does. It
 * shows them in place, and moves focus to the first one it revealed.
 */
export const BreadcrumbCollapsed = clientEntry(import.meta.url, function BreadcrumbCollapsed(handle: Handle) {
  let expanded = false
  let firstRevealed: HTMLAnchorElement | undefined

  return () => {
    let hidden = levels.slice(1, -1)

    return (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href={levels[0].href}>{levels[0].label}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          {expanded ? (
            hidden.map((level, index) => [
              <BreadcrumbItem key={level.href}>
                <BreadcrumbLink
                  href={level.href}
                  mix={index === 0 ? ref((element) => (firstRevealed = element)) : undefined}
                >
                  {level.label}
                </BreadcrumbLink>
              </BreadcrumbItem>,
              <BreadcrumbSeparator key={`${level.href}-separator`} />,
            ])
          ) : (
            <>
              <BreadcrumbItem>
                <button
                  type="button"
                  aria-label={hidden.length === 1 ? 'Show 1 hidden level' : `Show ${hidden.length} hidden levels`}
                  mix={[
                    buttonVariants({ variant: 'ghost', size: 'icon-xs' }),
                    ellipsisButtonStyles,
                    on('click', async () => {
                      expanded = true
                      await handle.update()
                      firstRevealed?.focus()
                    }),
                  ]}
                >
                  <BreadcrumbEllipsis />
                </button>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </>
          )}
          <BreadcrumbItem>
            <BreadcrumbLink href={levels[levels.length - 1].href}>{levels[levels.length - 1].label}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    )
  }
})

/**
 * breadcrumbLinkVariants() gives any element the link look, where shadcn
 * passes a router's Link to render. In Remix, a native link is the router's
 * link, so these are plain anchors.
 */
export function BreadcrumbWithLinkVariants() {
  return () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <a href="#link-component" mix={breadcrumbLinkVariants()}>
            Home
          </a>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <a href="#link-component" mix={breadcrumbLinkVariants()}>
            Components
          </a>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

/** The dropdown trail in Arabic, right to left. The menu opens at the trigger's start edge. */
export const BreadcrumbRtl = clientEntry(import.meta.url, function BreadcrumbRtl() {
  return () => (
    <Breadcrumb dir="rtl" lang="ar" aria-label="مسار التنقل">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#home">الرئيسية</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <DotIcon />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <DropdownMenu>
            <DropdownMenuTrigger mix={menuTriggerStyles}>
              المكونات
              <ChevronDownIcon data-icon="inline-end" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" dir="rtl" lang="ar">
              <MenuItems labels={['التوثيق', 'السمات', 'جيت هاب']} />
            </DropdownMenuContent>
          </DropdownMenu>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <DotIcon />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>مسار التنقل</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
})
