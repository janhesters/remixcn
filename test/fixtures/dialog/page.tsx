// The Dialog, Alert Dialog and Sheet examples on one synthetic page, with
// both themes side by side, right-to-left text, and a dialog the page
// renders outside any client entry. It is a test fixture for browser tests
// and UI reviews, not the public site.
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import type { ImportMapData } from 'remix/component/server'

import {
  AlertDialogBasic,
  AlertDialogDestructive,
  AlertDialogInDialog,
  AlertDialogSmall,
  AlertDialogSmallWithMedia,
  AlertDialogWithForm,
  AlertDialogWithMedia,
} from '../../../registry/examples/alert-dialog-example.tsx'
import {
  DialogControlled,
  DialogCustomCloseButton,
  DialogNoCloseButton,
  DialogNonModal,
  DialogRtl,
  DialogScrollableContent,
  DialogStartsOpen,
  DialogWithChoices,
  DialogWithForm,
  DialogWithStickyFooter,
} from '../../../registry/examples/dialog-example.tsx'
import {
  SheetLongContent,
  SheetNoCloseButton,
  SheetRtl,
  SheetSides,
  SheetWithForm,
} from '../../../registry/examples/sheet-example.tsx'
import { alertDialog } from '#remixcn/ui/alert-dialog.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { dialog } from '#remixcn/ui/dialog.tsx'
import { XIcon } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'

interface ScriptEntry {
  href: string
  importMap: ImportMapData
  preloads: readonly string[]
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const shrinkingColumn = 'minmax(0, 1fr)'

const pageStyles = css({
  maxWidth: '72rem',
  marginInline: 'auto',
  padding: space(6),
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  gap: space(12),
  '@media (max-width: 40rem)': { padding: space(4), gap: space(10) },
})
const headerStyles = css({
  display: 'grid',
  gap: space(2),
  '& p': { margin: 0, maxWidth: '40rem', overflowWrap: 'anywhere' },
})
const titleStyles = css({
  margin: 0,
  fontSize: 'var(--text-3xl)',
  lineHeight: 'var(--text-3xl--line-height)',
  fontWeight: 600,
  letterSpacing: '-0.025em',
})
const sectionStyles = css({ display: 'grid', gridTemplateColumns: shrinkingColumn, gap: space(6) })
const sectionTitleStyles = css({
  margin: 0,
  fontSize: 'var(--text-xl)',
  lineHeight: 'var(--text-xl--line-height)',
  fontWeight: 600,
})
const gridStyles = css({
  display: 'grid',
  gap: space(6),
  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 16rem), 1fr))',
})
const exampleStyles = css({
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  alignContent: 'start',
  justifyItems: 'start',
  gap: space(3),
  margin: 0,
  padding: space(5),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-xl)',
  '& > h3': { margin: 0, fontSize: 'var(--text-base)', lineHeight: 'var(--text-base--line-height)', fontWeight: 600 },
})
const wideStyles = css({ gridColumn: '1 / -1' })
const mutedStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})
const themesStyles = css({
  display: 'grid',
  gap: space(6),
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 22rem), 1fr))',
})
const themePanelStyles = css({
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  justifyItems: 'start',
  gap: space(4),
  alignContent: 'start',
  padding: space(6),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-xl)',
  '& h3': { margin: 0, fontSize: 'var(--text-base)', fontWeight: 600 },
})
const echoListStyles = css({
  display: 'grid',
  gap: space(1),
  margin: 0,
  '& dt': { fontWeight: 600 },
  '& dd': { margin: 0 },
})

function Section(handle: Handle<{ id: string; title: string; description: string; children?: RemixNode }>) {
  return () => {
    let { id, title, description, children } = handle.props

    return (
      <section aria-labelledby={id} mix={sectionStyles}>
        <h2 id={id} mix={sectionTitleStyles}>
          {title}
        </h2>
        <p mix={mutedStyles}>{description}</p>
        {children}
      </section>
    )
  }
}

function Example(handle: Handle<{ title: string; description?: string; wide?: boolean; children?: RemixNode }>) {
  return () => {
    let { title, description, wide, children } = handle.props

    return (
      <figure mix={[exampleStyles, wide ? wideStyles : null]} data-example={title}>
        <h3>{title}</h3>
        {description ? <p mix={mutedStyles}>{description}</p> : null}
        {children}
      </figure>
    )
  }
}

function Document(
  handle: Handle<{ title: string; stylesheets: string[]; script?: ScriptEntry; children?: RemixNode }>,
) {
  return () => {
    let { title, stylesheets, script, children } = handle.props

    return (
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="color-scheme" content="light dark" />
          {stylesheets.map((href) => (
            <link key={href} rel="stylesheet" href={href} />
          ))}
          <title>{title}</title>
          {script ? <ImportMap value={script.importMap} /> : null}
          {script?.preloads.map((href) => (
            <link key={href} rel="modulepreload" href={href} />
          ))}
          {script ? <script type="module" src={script.href}></script> : null}
        </head>
        <body>{children}</body>
      </html>
    )
  }
}

function ThemePanel(handle: Handle<{ theme: 'light' | 'dark' }>) {
  return () => {
    let { theme } = handle.props

    return (
      <div data-theme={theme} mix={themePanelStyles} data-panel={theme}>
        <h3>{theme === 'light' ? 'Light' : 'Dark'}</h3>
        <DialogWithForm action="/echo" />
        <AlertDialogDestructive />
        <SheetWithForm action="/echo" />
      </div>
    )
  }
}

export function DialogExamples(handle: Handle<{ stylesheets: string[]; script: ScriptEntry }>) {
  return () => (
    <Document title="RemixCN Dialog examples" stylesheets={handle.props.stylesheets} script={handle.props.script}>
      <main mix={pageStyles}>
        <header mix={headerStyles}>
          <h1 mix={titleStyles}>Dialog, Alert Dialog and Sheet</h1>
          <p>Every example from registry/examples, rendered on the server and hydrated in its own client entry.</p>
          <p mix={mutedStyles}>
            A synthetic test fixture with invented data, not the public site. Forms post to /echo, which shows what the
            server received.
          </p>
        </header>

        <Section id="dialog" title="Dialog" description="Forms, long content, close buttons, and modes.">
          <div mix={gridStyles}>
            <Example title="With form" description="The fields submit with the form around the dialog.">
              <DialogWithForm action="/echo" />
            </Example>
            <Example title="Scrollable content">
              <DialogScrollableContent />
            </Example>
            <Example title="Sticky footer">
              <DialogWithStickyFooter />
            </Example>
            <Example title="No close button">
              <DialogNoCloseButton />
            </Example>
            <Example title="Custom close button">
              <DialogCustomCloseButton />
            </Example>
            <Example title="RTL" description="The form dialog in Arabic, right to left.">
              <DialogRtl />
            </Example>
            <Example title="With choices" description="A native radio group first. Tab still stays inside.">
              <DialogWithChoices />
            </Example>
            <Example title="Not modal" description="The page stays usable beside it.">
              <DialogNonModal />
            </Example>
            <Example title="Controlled" description="Two triggers, and the owner shows why it changed." wide>
              <DialogControlled />
            </Example>
            <Example
              title="Server only"
              description="Rendered by the page, outside any client entry, so only the browser's invoker commands run it."
              wide
            >
              <dialog.Context>
                <button mix={[button({ variant: 'outline' }), dialog.trigger()]}>Open native dialog</button>
                <dialog mix={dialog.content()}>
                  <div mix={dialog.header()}>
                    <h2 mix={dialog.title()}>Native dialog</h2>
                    <p mix={dialog.description()}>No script runs this dialog. The browser opens and closes it.</p>
                  </div>
                  <div mix={dialog.footer()}>
                    <button mix={[button({ variant: 'outline' }), dialog.close()]}>Close</button>
                  </div>
                  <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), dialog.close({ corner: true })]}>
                    <XIcon />
                    <span mix={css(visuallyHidden)}>Close</span>
                  </button>
                </dialog>
              </dialog.Context>
            </Example>
          </div>
        </Section>

        <Section
          id="alert-dialog"
          title="Alert Dialog"
          description="Modal dialogs that wait for an answer. Only the action confirms."
        >
          <div mix={gridStyles}>
            <Example title="Basic">
              <AlertDialogBasic />
            </Example>
            <Example title="Small">
              <AlertDialogSmall />
            </Example>
            <Example title="With media">
              <AlertDialogWithMedia />
            </Example>
            <Example title="Small with media">
              <AlertDialogSmallWithMedia />
            </Example>
            <Example title="Destructive" description="Says what happened after it closes.">
              <AlertDialogDestructive />
            </Example>
            <Example title="In a dialog">
              <AlertDialogInDialog />
            </Example>
            <Example title="With form" description="The action posts the form. Enter in the field doesn't.">
              <AlertDialogWithForm action="/echo" />
            </Example>
            <Example
              title="Server only"
              description="Rendered by the page, with its action before Cancel, so only the browser opens it."
            >
              <dialog.Context role="alertdialog">
                <button mix={[button({ variant: 'outline' }), dialog.trigger()]}>Remove member</button>
                <dialog mix={alertDialog.content()}>
                  <div mix={alertDialog.header()}>
                    <h2 mix={dialog.title()}>Remove Ada Example?</h2>
                    <p mix={dialog.description()}>They lose access to every invoice of the workspace.</p>
                  </div>
                  <div mix={alertDialog.footer()}>
                    <button mix={[button({ variant: 'destructive' }), alertDialog.action()]}>Remove</button>
                    <button autofocus mix={[button({ variant: 'outline' }), dialog.close()]}>
                      Cancel
                    </button>
                  </div>
                </dialog>
              </dialog.Context>
            </Example>
          </div>
        </Section>

        <Section id="sheet" title="Sheet" description="Dialogs that slide in from an edge of the screen.">
          <div mix={gridStyles}>
            <Example title="With form">
              <SheetWithForm action="/echo" />
            </Example>
            <Example title="No close button">
              <SheetNoCloseButton />
            </Example>
            <Example title="Sides" description="Long content in a scroll region of its own." wide>
              <SheetSides />
            </Example>
            <Example title="Long content" description="The whole sheet scrolls; the close button stays.">
              <SheetLongContent />
            </Example>
            <Example title="RTL" description="The profile sheet in Arabic, from the left.">
              <SheetRtl />
            </Example>
          </div>
        </Section>

        <Section
          id="themes"
          title="Themes"
          description="data-theme on an ancestor reaches the dialog in the top layer."
        >
          <div mix={themesStyles}>
            <ThemePanel theme="light" />
            <ThemePanel theme="dark" />
          </div>
        </Section>

        <Section
          id="direction"
          title="Direction"
          description="In right-to-left text, the close button and the text alignment mirror."
        >
          <div dir="rtl" lang="ar" mix={gridStyles}>
            <Example title="نافذة">
              <DialogNoCloseButton />
              <DialogWithForm action="/echo" />
            </Example>
            <Example title="تنبيه">
              <AlertDialogWithMedia />
            </Example>
            <Example title="لوحة">
              <SheetSides />
            </Example>
          </div>
        </Section>
      </main>
    </Document>
  )
}

/** A page with a dialog that is open before any script runs. */
export function StartsOpen(handle: Handle<{ stylesheets: string[]; script: ScriptEntry }>) {
  return () => (
    <Document title="Starts open" stylesheets={handle.props.stylesheets} script={handle.props.script}>
      <main mix={pageStyles}>
        <h1 mix={titleStyles}>Invoices</h1>
        <button type="button">Behind the dialog</button>
        <DialogStartsOpen />
      </main>
    </Document>
  )
}

export function Echo(handle: Handle<{ stylesheets: string[]; fields: Array<[string, string]> }>) {
  return () => {
    let { stylesheets, fields } = handle.props

    return (
      <Document title="Received" stylesheets={stylesheets}>
        <main mix={pageStyles}>
          <h1 mix={titleStyles}>Received</h1>
          <dl mix={echoListStyles} data-echo="fields">
            {fields.map(([name, value], index) => (
              <div key={`${name}-${index}`}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <a href="/">Back to the examples</a>
        </main>
      </Document>
    )
  }
}
