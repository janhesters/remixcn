// RemixCN Collapsible examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { ChevronDownIcon, ChevronRightIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { mirrorInRtl, visuallyHidden } from '#remixcn/lib/styles.ts'
import { Button, buttonVariants } from '#remixcn/ui/button.tsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import { Collapsible, CollapsibleContent, CollapsibleTrigger, collapsibleChangeType } from '#remixcn/ui/collapsible.tsx'
import { Field } from '#remixcn/ui/field.tsx'
import { Input } from '#remixcn/ui/input.tsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '#remixcn/ui/tabs.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const smallText = { fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)' }
const hiddenText = css(visuallyHidden)

export function ChevronsUpDownIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M7.5 15 12 19.5 16.5 15M7.5 9 12 4.5 16.5 9" />
    </Icon>
  )
}

export function MaximizeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
    </Icon>
  )
}

export function MinimizeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5" />
    </Icon>
  )
}

export function FolderIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3.5 6.5a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z" />
    </Icon>
  )
}

export function FileIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M6 3.5h8l4.5 4.5v12.5H6Z" />
      <path d="M14 3.5V8h4.5" />
    </Icon>
  )
}

const orderStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(2),
  width: '100%',
  maxWidth: '21.875rem',
})
// The header and the status row wrap when their parts can't fit side by side,
// so a 320px window with text at 200% doesn't scroll sideways.
const orderHeaderStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: space(4),
  paddingInline: space(4),
})
const orderTitleStyles = css({ margin: 0, minWidth: 0, ...smallText, fontWeight: 600, overflowWrap: 'anywhere' })
const orderRowStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  columnGap: space(4),
  overflowWrap: 'anywhere',
  paddingBlock: space(2),
  paddingInline: space(4),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
  ...smallText,
})
const orderBoxStyles = css({
  overflowWrap: 'anywhere',
  paddingBlock: space(2),
  paddingInline: space(4),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
  ...smallText,
  '& p': { margin: 0 },
})
const orderDetailsStyles = css({ display: 'flex', flexDirection: 'column', gap: space(2) })
const mutedStyles = css({ color: 'var(--muted-foreground)' })
const strongStyles = css({ fontWeight: 500 })

interface OrderText {
  order: string
  status: string
  shipped: string
  shippingAddress: string
  address: string
  items: string
  itemsDescription: string
}

const english: OrderText = {
  order: 'Order #4189',
  status: 'Status',
  shipped: 'Shipped',
  shippingAddress: 'Shipping address',
  address: '100 Market St, San Francisco',
  items: 'Items',
  itemsDescription: '2x Studio Headphones',
}

const arabic: OrderText = {
  order: 'الطلب #4189',
  status: 'الحالة',
  shipped: 'تم الشحن',
  shippingAddress: 'عنوان الشحن',
  address: '100 Market St, San Francisco',
  items: 'العناصر',
  itemsDescription: '2x سماعات الاستوديو',
}

function Order(handle: Handle<{ text: OrderText; dir?: 'rtl'; lang?: string }>) {
  return () => {
    let { text, dir, lang } = handle.props
    return (
      <Collapsible dir={dir} lang={lang} mix={orderStyles}>
        <div mix={orderHeaderStyles}>
          <h4 mix={orderTitleStyles}>{text.order}</h4>
          <CollapsibleTrigger mix={buttonVariants({ variant: 'ghost', size: 'icon-sm' })}>
            <ChevronsUpDownIcon />
            <span mix={hiddenText}>Toggle details</span>
          </CollapsibleTrigger>
        </div>
        <div mix={orderRowStyles}>
          <span mix={mutedStyles}>{text.status}</span>
          <span mix={strongStyles}>{text.shipped}</span>
        </div>
        <CollapsibleContent mix={orderDetailsStyles}>
          <div mix={orderBoxStyles}>
            <p mix={strongStyles}>{text.shippingAddress}</p>
            <p mix={mutedStyles}>{text.address}</p>
          </div>
          <div mix={orderBoxStyles}>
            <p mix={strongStyles}>{text.items}</p>
            <p mix={mutedStyles}>{text.itemsDescription}</p>
          </div>
        </CollapsibleContent>
      </Collapsible>
    )
  }
}

/** An order's status, with a square button that shows its address and items. */
export const CollapsibleDemo = clientEntry(import.meta.url, function CollapsibleDemo() {
  return () => <Order text={english} />
})

const basicCardStyles = css({ width: '100%', maxWidth: '24rem', marginInline: 'auto' })
const basicStyles = css({
  borderRadius: 'var(--radius-md)',
  '&[data-open]': { backgroundColor: 'var(--muted)' },
})
const basicTriggerStyles = css({
  width: '100%',
  '& > svg': { marginInlineStart: 'auto', transition: 'transform var(--duration-normal) var(--ease-out)' },
  '&[aria-expanded="true"] > svg': { transform: 'rotate(180deg)' },
})
const basicPanelStyles = css({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: space(2),
  padding: space(2.5),
  paddingBlockStart: 0,
  ...smallText,
})

/** A full-width trigger whose chevron turns as its panel opens, on a muted background. */
export const CollapsibleBasic = clientEntry(import.meta.url, function CollapsibleBasic() {
  return () => (
    <Card mix={basicCardStyles}>
      <CardContent>
        <Collapsible mix={basicStyles}>
          <CollapsibleTrigger mix={[buttonVariants({ variant: 'ghost' }), basicTriggerStyles]}>
            Product details
            <ChevronDownIcon />
          </CollapsibleTrigger>
          <CollapsibleContent mix={basicPanelStyles}>
            <div>This panel can be expanded or collapsed to reveal additional content.</div>
            <Button size="xs">Learn More</Button>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  )
})

const settingsCardStyles = css({ width: '100%', maxWidth: '20rem', marginInline: 'auto' })
const settingsRow = css({ display: 'flex', alignItems: 'flex-start', gap: space(2) })
const fieldsStyles = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: space(2),
  flex: '1 1 0%',
  minWidth: 0,
})
const subgridStyles = css({ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: 'subgrid', gap: space(2) })

// A native label with FieldLabel's data-slot, not FieldLabel: a caller's
// css() beats a part's own rule only when it first renders after it, and a
// page may render a visually hidden rule first, such as a dialog's hidden title.
function RadiusField(handle: Handle<{ label: string; name: string }>) {
  return () => {
    let id = `${handle.id}-input`
    return (
      <Field>
        <label for={id} data-slot="field-label" mix={hiddenText}>
          {handle.props.label}
        </label>
        <Input id={id} name={handle.props.name} inputMode="numeric" placeholder="0" defaultValue="0" />
      </Field>
    )
  }
}

/**
 * A controlled collapsible that shows two more fields. Its trigger is a
 * square outline button whose icon and name follow the state; shadcn's has
 * no name.
 */
export const CollapsibleSettings = clientEntry(import.meta.url, function CollapsibleSettings(handle: Handle) {
  let open = false

  return () => (
    <Card size="sm" mix={settingsCardStyles}>
      <CardHeader>
        <CardTitle>Radius</CardTitle>
        <CardDescription>Set the corner radius of the element.</CardDescription>
      </CardHeader>
      <CardContent>
        <Collapsible
          open={open}
          mix={[
            settingsRow,
            on(collapsibleChangeType, (event) => {
              open = event.open
              void handle.update()
            }),
          ]}
        >
          <div data-slot="field-group" mix={fieldsStyles}>
            <RadiusField label="Top left radius" name="top-left" />
            <RadiusField label="Top right radius" name="top-right" />
            <CollapsibleContent mix={subgridStyles}>
              <RadiusField label="Bottom left radius" name="bottom-left" />
              <RadiusField label="Bottom right radius" name="bottom-right" />
            </CollapsibleContent>
          </div>
          <CollapsibleTrigger
            aria-label={open ? 'Hide the bottom corners' : 'Show the bottom corners'}
            mix={buttonVariants({ variant: 'outline', size: 'icon' })}
          >
            {open ? <MinimizeIcon /> : <MaximizeIcon />}
          </CollapsibleTrigger>
        </Collapsible>
      </CardContent>
    </Card>
  )
})

type Entry = { name: string } | { name: string; items: Entry[] }

const files: Entry[] = [
  {
    name: 'components',
    items: [
      {
        name: 'ui',
        items: [
          { name: 'button.tsx' },
          { name: 'card.tsx' },
          { name: 'dialog.tsx' },
          { name: 'input.tsx' },
          { name: 'select.tsx' },
          { name: 'table.tsx' },
        ],
      },
      { name: 'login-form.tsx' },
      { name: 'register-form.tsx' },
    ],
  },
  { name: 'lib', items: [{ name: 'utils.ts' }, { name: 'cn.ts' }, { name: 'api.ts' }] },
  {
    name: 'hooks',
    items: [{ name: 'use-media-query.ts' }, { name: 'use-debounce.ts' }, { name: 'use-local-storage.ts' }],
  },
  { name: 'types', items: [{ name: 'index.d.ts' }, { name: 'api.d.ts' }] },
  { name: 'public', items: [{ name: 'favicon.ico' }, { name: 'logo.svg' }, { name: 'images' }] },
  { name: 'app.tsx' },
  { name: 'layout.tsx' },
  { name: 'globals.css' },
  { name: 'package.json' },
  { name: 'tsconfig.json' },
  { name: 'README.md' },
  { name: '.gitignore' },
]

const treeCardStyles = css({ width: '100%', maxWidth: '16rem', marginInline: 'auto', gap: space(2) })
const treeStyles = css({ display: 'flex', flexDirection: 'column', gap: space(1) })
const nestedStyles = css({ marginBlockStart: space(1), marginInlineStart: space(5) })
const folderStyles = css({
  width: '100%',
  justifyContent: 'flex-start',
  transition: 'none',
  '&:hover': { backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' },
  '& > svg:first-child': { ...mirrorInRtl, transition: 'transform var(--duration-normal) var(--ease-out)' },
  '&[aria-expanded="true"] > svg:first-child': { transform: 'rotate(90deg)' },
})
const fileStyles = css({ width: '100%', justifyContent: 'flex-start', gap: space(2), color: 'var(--foreground)' })
const tabsWidth = css({ width: '100%' })
const hintStyles = css({ margin: 0, color: 'var(--muted-foreground)', ...smallText })

function FileTree(handle: Handle<{ entries: Entry[] }>) {
  return () => (
    <div mix={treeStyles}>
      {handle.props.entries.map((entry) =>
        'items' in entry ? (
          <Collapsible key={entry.name}>
            <CollapsibleTrigger mix={[buttonVariants({ variant: 'ghost', size: 'sm' }), folderStyles]}>
              <ChevronRightIcon />
              <FolderIcon />
              {entry.name}
            </CollapsibleTrigger>
            <CollapsibleContent mix={nestedStyles}>
              <FileTree entries={entry.items} />
            </CollapsibleContent>
          </Collapsible>
        ) : (
          <a
            key={entry.name}
            href={`#${entry.name}`}
            mix={[buttonVariants({ variant: 'link', size: 'sm' }), fileStyles]}
          >
            <FileIcon />
            <span>{entry.name}</span>
          </a>
        ),
      )}
    </div>
  )
}

/** Folders that open and close inside each other, with file links, under tabs that switch to an outline. */
export const CollapsibleFileTree = clientEntry(import.meta.url, function CollapsibleFileTree() {
  return () => (
    <Card size="sm" mix={treeCardStyles}>
      <Tabs defaultValue="explorer">
        <CardHeader>
          <TabsList aria-label="Sidebar" mix={tabsWidth}>
            <TabsTrigger value="explorer">Explorer</TabsTrigger>
            <TabsTrigger value="outline">Outline</TabsTrigger>
          </TabsList>
        </CardHeader>
        <CardContent>
          <TabsContent value="explorer" tabindex={-1}>
            <FileTree entries={files} />
          </TabsContent>
          <TabsContent value="outline">
            <p mix={hintStyles}>Open a file to see its outline.</p>
          </TabsContent>
        </CardContent>
      </Tabs>
    </Card>
  )
})

/** The order in Arabic, right to left. */
export const CollapsibleRtl = clientEntry(import.meta.url, function CollapsibleRtl() {
  return () => <Order text={arabic} dir="rtl" lang="ar" />
})

const boxStyles = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: space(3),
  width: '100%',
  maxWidth: '20rem',
  marginInline: 'auto',
  padding: space(4),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-xl)',
  backgroundColor: 'var(--card)',
  color: 'var(--card-foreground)',
})
const keysTriggerStyles = css({
  width: '100%',
  justifyContent: 'flex-start',
  '& > svg:first-child': mirrorInRtl,
  '&[aria-expanded="true"] > svg:first-child': { transform: 'rotate(90deg)' },
})
const recoveryStyles = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: space(2),
  margin: 0,
  padding: 0,
  listStyle: 'none',
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-sm)',
})

function Codes(handle: Handle<{ children?: RemixNode }>) {
  return () => <ul mix={recoveryStyles}>{handle.props.children}</ul>
}

/**
 * Base UI's recovery keys: a trigger that names what it shows, and a panel
 * kept in the page while it's closed.
 */
export const CollapsibleRecoveryKeys = clientEntry(import.meta.url, function CollapsibleRecoveryKeys() {
  return () => (
    <Collapsible mix={boxStyles}>
      <CollapsibleTrigger mix={[buttonVariants({ variant: 'ghost', size: 'sm' }), keysTriggerStyles]}>
        <ChevronRightIcon />
        Recovery keys
      </CollapsibleTrigger>
      <CollapsibleContent keepMounted>
        <Codes>
          <li>alien-bean-pasta</li>
          <li>wild-irish-burrito</li>
          <li>horse-battery-staple</li>
        </Codes>
      </CollapsibleContent>
    </Collapsible>
  )
})
