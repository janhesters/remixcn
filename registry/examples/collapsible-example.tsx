// RemixCN Collapsible examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { ChevronDownIcon, ChevronRightIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { mirrorInRtl, transition, visuallyHidden } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import { card } from '#remixcn/ui/card.tsx'
import { collapsible, onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { tabs } from '#remixcn/ui/tabs.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const smallText = { fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)' }
const hiddenText = css(visuallyHidden)

export function ChevronsUpDownIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m7 15 5 5 5-5" />
      <path d="m7 9 5-5 5 5" />
    </Icon>
  )
}

export function MaximizeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M8 3H5a2 2 0 0 0-2 2v3" />
      <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
      <path d="M3 16v3a2 2 0 0 0 2 2h3" />
      <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
    </Icon>
  )
}

export function MinimizeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M8 3v3a2 2 0 0 1-2 2H3" />
      <path d="M21 8h-3a2 2 0 0 1-2-2V3" />
      <path d="M3 16h3a2 2 0 0 1 2 2v3" />
      <path d="M16 21v-3a2 2 0 0 1 2-2h3" />
    </Icon>
  )
}

export function FolderIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    </Icon>
  )
}

export function FileIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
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
  toggle: string
}

const english: OrderText = {
  order: 'Order #4189',
  status: 'Status',
  shipped: 'Shipped',
  shippingAddress: 'Shipping address',
  address: '100 Market St, San Francisco',
  items: 'Items',
  itemsDescription: '2x Studio Headphones',
  toggle: 'Toggle details',
}

const arabic: OrderText = {
  order: 'الطلب #4189',
  status: 'الحالة',
  shipped: 'تم الشحن',
  shippingAddress: 'عنوان الشحن',
  address: '100 Market St, San Francisco',
  items: 'العناصر',
  itemsDescription: '2x سماعات الاستوديو',
  toggle: 'إظهار التفاصيل أو إخفاؤها',
}

const hebrew: OrderText = {
  order: 'הזמנה #4189',
  status: 'סטטוס',
  shipped: 'נשלח',
  shippingAddress: 'כתובת משלוח',
  address: '100 Market St, San Francisco',
  items: 'פריטים',
  itemsDescription: '2x אוזניות סטודיו',
  toggle: 'הצגה או הסתרה של הפרטים',
}

function Order(handle: Handle<{ text: OrderText; dir?: 'ltr' | 'rtl'; lang?: string }>) {
  return () => {
    let { text, dir, lang } = handle.props
    return (
      <collapsible.Context>
        <div data-slot="collapsible" dir={dir} lang={lang} mix={orderStyles}>
          <div mix={orderHeaderStyles}>
            <h4 mix={orderTitleStyles}>{text.order}</h4>
            <button mix={[button({ variant: 'ghost', size: 'icon' }), collapsible.trigger()]}>
              <ChevronsUpDownIcon />
              <span mix={hiddenText}>{text.toggle}</span>
            </button>
          </div>
          <div mix={orderRowStyles}>
            <span mix={mutedStyles}>{text.status}</span>
            <span mix={strongStyles}>{text.shipped}</span>
          </div>
          <div mix={[orderDetailsStyles, collapsible.panel()]}>
            <div mix={orderBoxStyles}>
              <p mix={strongStyles}>{text.shippingAddress}</p>
              <p mix={mutedStyles}>{text.address}</p>
            </div>
            <div mix={orderBoxStyles}>
              <p mix={strongStyles}>{text.items}</p>
              <p mix={mutedStyles}>{text.itemsDescription}</p>
            </div>
          </div>
        </div>
      </collapsible.Context>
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
  '&:has(> [aria-expanded="true"])': { backgroundColor: 'var(--muted)' },
})
const basicTriggerStyles = css({
  width: '100%',
  '& > svg': { marginInlineStart: 'auto' },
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
    <div mix={[card(), basicCardStyles]}>
      <div mix={card.content()}>
        <collapsible.Context>
          <div data-slot="collapsible" mix={basicStyles}>
            <button mix={[button({ variant: 'ghost' }), basicTriggerStyles, collapsible.trigger()]}>
              Product details
              <ChevronDownIcon />
            </button>
            <div mix={[basicPanelStyles, collapsible.panel()]}>
              <div>This panel can be expanded or collapsed to reveal additional content.</div>
              <button mix={button({ size: 'xs' })}>Learn More</button>
            </div>
          </div>
        </collapsible.Context>
      </div>
    </div>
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

// A native label with field.label()'s data-slot, not field.label(): a caller's
// css() beats a part's own rule only when it first renders after it, and a
// page may render a visually hidden rule first, such as a dialog's hidden title.
function RadiusField(handle: Handle<{ label: string; name: string }>) {
  return () => {
    let id = `${handle.id}-input`
    return (
      <div mix={field()}>
        <label for={id} data-slot="field-label" mix={hiddenText}>
          {handle.props.label}
        </label>
        <input id={id} name={handle.props.name} inputMode="numeric" placeholder="0" defaultValue="0" mix={input()} />
      </div>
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
    <div mix={[card({ size: 'sm' }), settingsCardStyles]}>
      <div mix={card.header()}>
        <div mix={card.title()}>Radius</div>
        <div mix={card.description()}>Set the corner radius of the element.</div>
      </div>
      <div mix={card.content()}>
        <collapsible.Context open={open}>
          <div
            data-slot="collapsible"
            mix={[
              settingsRow,
              onCollapsibleChange((event) => {
                open = event.open
                void handle.update()
              }),
            ]}
          >
            <div data-slot="field-group" mix={fieldsStyles}>
              <RadiusField label="Top left radius" name="top-left" />
              <RadiusField label="Top right radius" name="top-right" />
              <div mix={[subgridStyles, collapsible.panel()]}>
                <RadiusField label="Bottom left radius" name="bottom-left" />
                <RadiusField label="Bottom right radius" name="bottom-right" />
              </div>
            </div>
            <button
              aria-label={open ? 'Hide the bottom corners' : 'Show the bottom corners'}
              mix={[button({ variant: 'outline', size: 'icon' }), collapsible.trigger()]}
            >
              {open ? <MinimizeIcon /> : <MaximizeIcon />}
            </button>
          </div>
        </collapsible.Context>
      </div>
    </div>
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
  // Every trigger has aria-expanded, which outranks the ghost button's own hover.
  '@media (hover: hover)': {
    '&[aria-expanded]:hover:enabled': {
      backgroundColor: 'light-dark(var(--accent), color-mix(in oklab, var(--muted) 50%, transparent))',
    },
    '&[aria-expanded="false"]:hover:enabled': { color: 'var(--accent-foreground)' },
  },
  '& > svg:first-child': { ...mirrorInRtl, ...transition('transform') },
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
          <collapsible.Context key={entry.name}>
            <div data-slot="collapsible">
              <button mix={[button({ variant: 'ghost', size: 'sm' }), folderStyles, collapsible.trigger()]}>
                <ChevronRightIcon />
                <FolderIcon />
                {entry.name}
              </button>
              <div mix={[nestedStyles, collapsible.panel()]}>
                <FileTree entries={entry.items} />
              </div>
            </div>
          </collapsible.Context>
        ) : (
          <a key={entry.name} href={`#${entry.name}`} mix={[button({ variant: 'link', size: 'sm' }), fileStyles]}>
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
    <div mix={[card({ size: 'sm' }), treeCardStyles]}>
      <tabs.Context defaultValue="explorer">
        <div mix={tabs.root()}>
          <div mix={card.header()}>
            <div aria-label="Sidebar" mix={[tabs.list(), tabsWidth]}>
              <button mix={tabs.tab({ value: 'explorer' })}>Explorer</button>
              <button mix={tabs.tab({ value: 'outline' })}>Outline</button>
            </div>
          </div>
          <div mix={card.content()}>
            <div tabindex={-1} mix={tabs.panel({ value: 'explorer' })}>
              <FileTree entries={files} />
            </div>
            <div mix={tabs.panel({ value: 'outline' })}>
              <p mix={hintStyles}>Open a file to see its outline.</p>
            </div>
          </div>
        </div>
      </tabs.Context>
    </div>
  )
})

/** The order in Arabic, right to left. */
export const CollapsibleRtl = clientEntry(
  import.meta.url,
  function CollapsibleRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let texts = { ar: arabic, he: hebrew, en: english }

    return () => {
      let { language = 'ar' } = handle.props

      return <Order text={texts[language]} dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} />
    }
  },
)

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
 * Base UI's recovery keys: a panel hidden until found, so find in page opens
 * it on a key. Give each copy on a page its own stable `id`.
 */
export const CollapsibleRecoveryKeys = clientEntry(
  import.meta.url,
  function CollapsibleRecoveryKeys(handle: Handle<{ id?: string }>) {
    return () => (
      <collapsible.Context id={handle.props.id ?? 'recovery-keys'}>
        <div data-slot="collapsible" mix={boxStyles}>
          <button mix={[button({ variant: 'ghost', size: 'sm' }), keysTriggerStyles, collapsible.trigger()]}>
            <ChevronRightIcon />
            Recovery keys
          </button>
          <div mix={collapsible.panel({ hiddenUntilFound: true })}>
            <Codes>
              <li>alien-bean-pasta</li>
              <li>wild-irish-burrito</li>
              <li>horse-battery-staple</li>
            </Codes>
          </div>
        </div>
      </collapsible.Context>
    )
  },
)
