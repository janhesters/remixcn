// RemixCN Resizable examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// Resizable examples, after the demos on shadcn's Resizable page, in its
// order, then more from its resizable-example.tsx. The handles need the
// browser, so each example is a client entry. The server still renders
// every panel at its default size.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { onResizableLayoutChange, resizable } from '#remixcn/ui/resizable.tsx'
import type { ResizableLayout } from '#remixcn/ui/resizable.tsx'

// Layout for the examples, the way an app would size and fill its own panels
// and scroll areas. The components bring their own look.
const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: 'xs' | 'sm' | 'base') => ({
  fontSize: `var(--text-${size})`,
  lineHeight: `var(--text-${size}--line-height)`,
})

const styles = {
  /** The border shadcn's examples give a panel group, and the height its page shows them at. */
  group: css({ minHeight: '13rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)' }),
  /** shadcn's max-w-sm on the groups of its page's demos, centered in the preview. */
  narrow: css({ maxWidth: '24rem', marginInline: 'auto' }),
  /** The lead demo's group is taller on shadcn's page than the others. */
  tall: css({ height: '15rem' }),
  short: css({ height: '13rem' }),
  /** shadcn's h-[200px] on the first label, which leaves it above the middle of a taller group. */
  firstLabel: css({ height: '12.5rem' }),
  /** Centers a panel's label, as shadcn's flex h-full items-center justify-center p-6. Only a panel narrower than its label breaks it. */
  panelContent: css({
    display: 'flex',
    flexDirection: 'column',
    gap: space(2),
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBlock: space(6),
    textAlign: 'center',
    overflowWrap: 'anywhere',
  }),
  panelLabel: css({ fontWeight: 600 }),
  muted: css({ ...text('sm'), margin: 0, color: 'var(--muted-foreground)' }),
  stack: css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(3) }),
  button: css({
    ...text('sm'),
    display: 'inline-flex',
    alignItems: 'center',
    justifySelf: 'start',
    minHeight: space(9),
    paddingInline: space(4),
    border: '1px solid var(--input)',
    borderRadius: 'var(--radius-md)',
    background: 'transparent',
    fontWeight: 500,
    cursor: 'pointer',
  }),
  folderList: css({
    ...text('sm'),
    display: 'grid',
    gap: space(1),
    margin: 0,
    padding: space(3),
    listStyle: 'none',
    '& a': { display: 'block', padding: `${space(1)} ${space(2)}`, borderRadius: 'var(--radius-sm)', color: 'inherit' },
  }),
  messages: css({ ...text('sm'), display: 'grid', gap: space(2), padding: space(4) }),
}

function Label(handle: Handle<{ children?: string }>) {
  return () => (
    <div mix={styles.panelContent}>
      <span mix={styles.panelLabel}>{handle.props.children}</span>
    </div>
  )
}

/** shadcn's lead demo: a vertical group inside a panel of a horizontal one, each handle with a grip. */
export const ResizableNested = clientEntry(import.meta.url, function ResizableNested() {
  return () => (
    <resizable.Context direction="horizontal">
      <div mix={[resizable.group(), styles.group, styles.narrow, styles.tall]}>
        <div id="nested-one" mix={resizable.panel({ defaultSize: '50%' })}>
          <div mix={[styles.panelContent, styles.firstLabel]}>
            <span mix={styles.panelLabel}>One</span>
          </div>
        </div>
        <div aria-label="Resize one" mix={resizable.handle({ withHandle: true })} />
        <div id="nested-right" mix={resizable.panel({ defaultSize: '50%' })}>
          <resizable.Context direction="vertical">
            <div mix={resizable.group()}>
              <div id="nested-two" mix={resizable.panel({ defaultSize: '25%' })}>
                <Label>Two</Label>
              </div>
              <div aria-label="Resize two" mix={resizable.handle({ withHandle: true })} />
              <div id="nested-three" mix={resizable.panel({ defaultSize: '75%' })}>
                <Label>Three</Label>
              </div>
            </div>
          </resizable.Context>
        </div>
      </div>
    </resizable.Context>
  )
})

export const ResizableVertical = clientEntry(import.meta.url, function ResizableVertical() {
  return () => (
    <resizable.Context direction="vertical">
      <div mix={[resizable.group(), styles.group, styles.narrow]}>
        <div id="vertical-header" mix={resizable.panel({ defaultSize: '25%' })}>
          <Label>Header</Label>
        </div>
        <div aria-label="Resize the header" mix={resizable.handle()} />
        <div id="vertical-content" mix={resizable.panel({ defaultSize: '75%' })}>
          <Label>Content</Label>
        </div>
      </div>
    </resizable.Context>
  )
})

export const ResizableWithHandle = clientEntry(import.meta.url, function ResizableWithHandle() {
  return () => (
    <resizable.Context direction="horizontal">
      <div mix={[resizable.group(), styles.group, styles.narrow]}>
        <div id="handle-sidebar" mix={resizable.panel({ defaultSize: '25%' })}>
          <Label>Sidebar</Label>
        </div>
        <div aria-label="Resize the sidebar" mix={resizable.handle({ withHandle: true })} />
        <div id="handle-content" mix={resizable.panel({ defaultSize: '75%' })}>
          <Label>Content</Label>
        </div>
      </div>
    </resizable.Context>
  )
})

/** The lead demo in Arabic, right to left: the first panel starts on the right, and the arrow keys swap. */
export const ResizableRightToLeft = clientEntry(
  import.meta.url,
  function ResizableRightToLeft(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        resizeOne: 'تغيير حجم واحد',
        resizeTwo: 'تغيير حجم اثنان',
        one: 'واحد',
        two: 'اثنان',
        three: 'ثلاثة',
      },
      he: {
        resizeOne: 'שינוי הגודל של אחד',
        resizeTwo: 'שינוי הגודל של שניים',
        one: 'אחד',
        two: 'שניים',
        three: 'שלושה',
      },
      en: {
        resizeOne: 'Resize One',
        resizeTwo: 'Resize Two',
        one: 'One',
        two: 'Two',
        three: 'Three',
      },
    }

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]

      return (
        <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language}>
          <resizable.Context direction="horizontal">
            <div mix={[resizable.group(), styles.group, styles.narrow, styles.short]}>
              <div id="rtl-one" mix={resizable.panel({ defaultSize: '50%' })}>
                <div mix={[styles.panelContent, styles.firstLabel]}>
                  <span mix={styles.panelLabel}>{text.one}</span>
                </div>
              </div>
              <div aria-label={text.resizeOne} mix={resizable.handle({ withHandle: true })} />
              <div id="rtl-right" mix={resizable.panel({ defaultSize: '50%' })}>
                <resizable.Context direction="vertical">
                  <div mix={resizable.group()}>
                    <div id="rtl-two" mix={resizable.panel({ defaultSize: '25%' })}>
                      <Label>{text.two}</Label>
                    </div>
                    <div aria-label={text.resizeTwo} mix={resizable.handle({ withHandle: true })} />
                    <div id="rtl-three" mix={resizable.panel({ defaultSize: '75%' })}>
                      <Label>{text.three}</Label>
                    </div>
                  </div>
                </resizable.Context>
              </div>
            </div>
          </resizable.Context>
        </div>
      )
    }
  },
)

export const ResizableHorizontal = clientEntry(import.meta.url, function ResizableHorizontal() {
  return () => (
    <resizable.Context direction="horizontal">
      <div mix={[resizable.group(), styles.group]}>
        <div id="horizontal-sidebar" mix={resizable.panel({ defaultSize: '25%' })}>
          <Label>Sidebar</Label>
        </div>
        <div aria-label="Resize the sidebar" mix={resizable.handle()} />
        <div id="horizontal-content" mix={resizable.panel({ defaultSize: '75%' })}>
          <Label>Content</Label>
        </div>
      </div>
    </resizable.Context>
  )
})

/** Shows each panel's share as the layout changes, from the group's change events. */
export const ResizableControlled = clientEntry(import.meta.url, function ResizableControlled(handle: Handle) {
  let layout: ResizableLayout = {}

  return () => (
    <resizable.Context direction="horizontal">
      <div
        mix={[
          resizable.group(),
          styles.group,
          onResizableLayoutChange((event) => {
            layout = event.layout
            void handle.update()
          }),
        ]}
      >
        <div id="controlled-left" mix={resizable.panel({ defaultSize: '30%', minSize: '20%' })}>
          <div mix={styles.panelContent}>
            <span mix={styles.panelLabel}>{Math.round(layout['controlled-left'] ?? 30)}%</span>
          </div>
        </div>
        <div aria-label="Resize the left panel" mix={resizable.handle()} />
        <div id="controlled-right" mix={resizable.panel({ defaultSize: '70%', minSize: '30%' })}>
          <div mix={styles.panelContent}>
            <span mix={styles.panelLabel}>{Math.round(layout['controlled-right'] ?? 70)}%</span>
          </div>
        </div>
      </div>
    </resizable.Context>
  )
})

const folders = ['Inbox', 'Drafts', 'Sent', 'Archive', 'Invoices']

/**
 * A collapsible folder list with a button that hides and shows it. The
 * button sets the layout the Context renders, the native way to collapse and
 * expand a panel from code. Enter on the handle, or a drag, collapses it too.
 */
export const ResizableCollapsible = clientEntry(import.meta.url, function ResizableCollapsible(handle: Handle) {
  let layout: ResizableLayout = { 'mail-folders': 30, 'mail-messages': 70 }
  // The last layout with the folders open, to restore.
  let open = layout
  let collapsed = () => (layout['mail-folders'] ?? 0) < 1

  return () => (
    <div mix={styles.stack}>
      <button
        type="button"
        aria-controls="mail-folders"
        aria-expanded={collapsed() ? 'false' : 'true'}
        mix={[
          styles.button,
          on('click', () => {
            if (collapsed()) {
              layout = open
            } else {
              open = layout
              layout = { 'mail-folders': 0, 'mail-messages': 100 }
            }
            void handle.update()
          }),
        ]}
      >
        {collapsed() ? 'Show folders' : 'Hide folders'}
      </button>
      <resizable.Context layout={layout}>
        <div
          mix={[
            resizable.group(),
            styles.group,
            onResizableLayoutChange((event) => {
              layout = event.layout
              if (!collapsed()) open = layout
              void handle.update()
            }),
          ]}
        >
          <nav
            id="mail-folders"
            aria-label="Folders"
            mix={resizable.panel({ collapsible: true, minSize: '20%', maxSize: '20rem' })}
          >
            <ul mix={styles.folderList}>
              {folders.map((folder) => (
                <li key={folder}>
                  <a href={`#${folder.toLowerCase()}`}>{folder}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div aria-label="Resize the folders" mix={resizable.handle({ withHandle: true })} />
          <div id="mail-messages" mix={resizable.panel({ minSize: '30%' })}>
            <div mix={styles.messages}>
              <span mix={styles.panelLabel}>Inbox</span>
              <p mix={styles.muted}>Invoice INV-2026-014 was paid by Northwind Studio.</p>
              <p mix={styles.muted}>Quote Q-2026-031 for Lumen Labs expires on Friday.</p>
            </div>
          </div>
        </div>
      </resizable.Context>
    </div>
  )
})
