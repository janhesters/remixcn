// Two synthetic pages that follow the right-to-left guide, /docs/rtl/: an
// Arabic page that is right to left as a whole, with a left-to-right section,
// and an English page with a right-to-left section. Each section holds the
// guide's own code and shipped examples: Toggle Group's Basic example and
// Dropdown Menu's theme picker.
import type { ScriptEntry } from 'remix/assets'
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'

import { ChevronRightIcon } from '#remixcn/lib/icons.tsx'
import { mergeStyles, mirrorInRtl } from '#remixcn/lib/styles.ts'
import { DirectionProvider, getDirection } from '#remixcn/ui/direction.tsx'

import { DropdownMenuThemePicker } from '../../../registry/examples/dropdown-menu-example.tsx'
import { ToggleGroupBasic } from '../../../registry/examples/toggle-group-example.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const mainStyles = css({
  maxWidth: '48rem',
  marginInline: 'auto',
  padding: space(6),
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: space(6),
})
const sectionStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(3) })
const toolbarStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'start', gap: space(4) })

export const note = css({
  paddingInlineStart: 'calc(var(--spacing) * 3)',
  borderInlineStart: '2px solid var(--border)',
  textAlign: 'start',
})

const onward = css(mergeStyles({ display: 'inline-flex' }, mirrorInRtl))

export function OnwardIcon() {
  return () => (
    <span mix={onward}>
      <ChevronRightIcon />
    </span>
  )
}

const words = {
  ltr: { toolbar: 'Invoice toolbar', note: 'Two invoices are due this week.', next: 'Next invoice' },
  rtl: { toolbar: 'شريط الفواتير', note: 'فاتورتان مستحقتان هذا الأسبوع.', next: 'الفاتورة التالية' },
}

export function InvoiceTotal(handle: Handle) {
  return () => <p>{getDirection(handle) === 'rtl' ? 'المجموع' : 'Total'}</p>
}

/** The shipped examples, with the guide's logical note, mirrored icon and direction reader, in the words of its direction. */
function InvoiceToolbar(handle: Handle) {
  return () => {
    let text = words[getDirection(handle)]

    return (
      <section aria-label={text.toolbar} mix={sectionStyles}>
        <div mix={toolbarStyles}>
          <ToggleGroupBasic />
          <DropdownMenuThemePicker />
        </div>
        <p data-note="" mix={note}>
          {text.note}
        </p>
        <a href="#next">
          {text.next}
          <OnwardIcon />
        </a>
        <InvoiceTotal />
      </section>
    )
  }
}

export function ArabicSection() {
  return () => (
    <DirectionProvider direction="rtl" lang="ar">
      <InvoiceToolbar />
    </DirectionProvider>
  )
}

interface DocumentProps {
  title: string
  stylesheets: string[]
  script: ScriptEntry
}

function Head(handle: Handle<DocumentProps>) {
  return () => {
    let { title, stylesheets, script } = handle.props
    return (
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        {stylesheets.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <ImportMap value={script.importMap} />
        {script.preloads.map((href) => (
          <link key={href} rel="modulepreload" href={href} />
        ))}
        <script type="module" src={script.href}></script>
      </head>
    )
  }
}

function Main(handle: Handle<{ heading: string; children?: RemixNode }>) {
  return () => (
    <main mix={mainStyles}>
      <h1>{handle.props.heading}</h1>
      {handle.props.children}
    </main>
  )
}

/**
 * A page that is right to left as a whole: dir on <html> for the browser, and
 * a provider around the content for getDirection(), with a left-to-right
 * section inside.
 */
export function ArabicPage(handle: Handle<Omit<DocumentProps, 'title'>>) {
  return () => (
    <html lang="ar" dir="rtl">
      <Head title="الفواتير" {...handle.props} />
      <body>
        <DirectionProvider direction="rtl" lang="ar">
          <Main heading="الفواتير">
            <InvoiceToolbar />
            <DirectionProvider direction="ltr" lang="en">
              <InvoiceToolbar />
            </DirectionProvider>
          </Main>
        </DirectionProvider>
      </body>
    </html>
  )
}

/** A left-to-right page with a right-to-left section inside. */
export function EnglishPage(handle: Handle<Omit<DocumentProps, 'title'>>) {
  return () => (
    <html lang="en" dir="ltr">
      <Head title="Invoices" {...handle.props} />
      <body>
        <Main heading="Invoices">
          <InvoiceToolbar />
          <ArabicSection />
        </Main>
      </body>
    </html>
  )
}
