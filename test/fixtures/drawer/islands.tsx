// The drawers the browser tests drive on every edge, which the docs'
// examples show on one edge each, as shadcn's do: a drawer with only some of
// its parts, a drawer and a swipe handle on each edge, a list at a peek, and
// drawers nested on each edge. Each is a client entry, as an example is.
import { clientEntry, css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { drawer } from '#remixcn/ui/drawer.tsx'
import type { DrawerSide, DrawerSnapPoint } from '#remixcn/ui/drawer.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const outline = button({ variant: 'outline' })
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })
const bodyStyles = css({ padding: space(4) })
// A stand-in for content: a muted block, as tall as shadcn's on a vertical drawer, and filling a side drawer.
const placeholderStyles = css({
  height: '20rem',
  borderRadius: 'var(--radius-lg)',
  backgroundColor: 'var(--muted)',
  ':where([data-swipe-axis="x"]) &': { height: '100%', minHeight: '8rem' },
})
const growStyles = css({ flex: '1 1 auto', minHeight: 0, padding: space(4) })
const edgeStyles = css({
  height: '20rem',
  backgroundColor: 'light-dark(oklch(0.9 0.05 250), oklch(0.35 0.06 250))',
})
// The list scrolls on its own, so the header and its snap buttons stay in view.
const listStyles = css({
  display: 'grid',
  alignContent: 'start',
  gap: space(2),
  flex: '1 1 auto',
  minHeight: 0,
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  margin: 0,
  padding: space(4),
  listStyle: 'none',
  '& li': {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: space(2),
    padding: space(3),
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
  },
})
const snapButtonsStyles = css({ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: space(2) })
const sides: DrawerSide[] = ['top', 'right', 'bottom', 'left']
const sideNames: Record<DrawerSide, string> = { top: 'Top', right: 'Right', bottom: 'Bottom', left: 'Left' }
const small = button({ variant: 'outline', size: 'sm' })

const invoices = Array.from({ length: 16 }, (_, index) => ({
  number: `INV-${String(43 + index).padStart(4, '0')}`,
  amount: `CHF ${(180 + index * 75).toLocaleString('en-US')}.00`,
}))

function Placeholder() {
  return () => <div mix={placeholderStyles} />
}

function PayHeader() {
  return () => (
    <div mix={drawer.header()}>
      <h2 mix={drawer.title()}>Pay INV-0042</h2>
      <p mix={drawer.description()}>CHF 1,250.00 to Acme Labs, due on 30 November.</p>
    </div>
  )
}

function PayFooter() {
  return () => (
    <div mix={drawer.footer()}>
      <button mix={button()}>Pay now</button>
      <button mix={[outline, drawer.close()]}>Cancel</button>
    </div>
  )
}

function PayBody() {
  return () => (
    <div mix={bodyStyles}>
      <Placeholder />
    </div>
  )
}

/** A header, content and a footer, and the same drawer with only some of them. */
export const DrawerParts = clientEntry(import.meta.url, function DrawerParts() {
  return () => (
    <div mix={rowStyles}>
      <drawer.Context>
        <button mix={[outline, drawer.trigger()]}>Pay invoice</button>
        <dialog mix={drawer.content()}>
          <div mix={drawer.body()}>
            <PayHeader />
            <PayBody />
            <PayFooter />
          </div>
        </dialog>
      </drawer.Context>
      <drawer.Context>
        <button mix={[outline, drawer.trigger()]}>Header</button>
        <dialog mix={drawer.content()}>
          <div mix={drawer.body()}>
            <PayHeader />
            <PayBody />
          </div>
        </dialog>
      </drawer.Context>
      <drawer.Context>
        <button mix={[outline, drawer.trigger()]}>Footer</button>
        <dialog aria-label="Pay INV-0042" mix={drawer.content()}>
          <div mix={drawer.body()}>
            <PayBody />
            <PayFooter />
          </div>
        </dialog>
      </drawer.Context>
      <drawer.Context>
        <button mix={[outline, drawer.trigger()]}>Edge to edge</button>
        <dialog aria-label="Invoice preview" mix={drawer.content()}>
          <div mix={drawer.body()}>
            <div mix={edgeStyles} />
          </div>
        </dialog>
      </drawer.Context>
    </div>
  )
})

function SideDrawer(handle: Handle<{ side: DrawerSide; children?: RemixNode }>) {
  return () => {
    let { side, children } = handle.props
    return (
      <drawer.Context>
        <button mix={[outline, drawer.trigger()]}>{sideNames[side]}</button>
        {children}
      </drawer.Context>
    )
  }
}

/** A drawer on each edge, which a swipe toward that edge closes. */
export const DrawerEdges = clientEntry(import.meta.url, function DrawerEdges() {
  return () => (
    <div mix={rowStyles}>
      {sides.map((side) => (
        <SideDrawer key={side} side={side}>
          <dialog mix={drawer.content({ side })}>
            <div mix={drawer.body()}>
              <div mix={drawer.header()}>
                <h2 mix={drawer.title()}>Payment goal</h2>
                <p mix={drawer.description()}>Set how much you want to collect this month.</p>
              </div>
              <div mix={growStyles}>
                <Placeholder />
              </div>
              <div mix={drawer.footer()}>
                <button mix={button()}>Save goal</button>
                <button mix={[outline, drawer.close()]}>Cancel</button>
              </div>
            </div>
          </dialog>
        </SideDrawer>
      ))}
    </div>
  )
})

/** The swipe handle on each edge: the bar a mouse or a pen drags the drawer by. */
export const DrawerHandles = clientEntry(import.meta.url, function DrawerHandles() {
  return () => (
    <div mix={rowStyles}>
      {sides.map((side) => (
        <SideDrawer key={side} side={side}>
          <dialog mix={drawer.content({ side })}>
            <div mix={drawer.handle()} />
            <div mix={drawer.body()}>
              <div mix={drawer.header()}>
                <h2 mix={drawer.title()}>Drawer</h2>
                <p mix={drawer.description()}>Drag it by its handle, or swipe it on a touch screen.</p>
              </div>
              <div mix={growStyles}>
                <Placeholder />
              </div>
              <div mix={drawer.footer()}>
                <button mix={[outline, drawer.close()]}>Close</button>
              </div>
            </div>
          </dialog>
        </SideDrawer>
      ))}
    </div>
  )
})

const snapPoints: DrawerSnapPoint[] = ['20rem', 1]

/**
 * Snap points: the drawer opens at a 20rem peek and drags up to its full
 * height. Its buttons do the same from the keyboard, and the list scrolls
 * inside the part that shows at either point.
 */
export const DrawerInvoices = clientEntry(import.meta.url, function DrawerInvoices() {
  return () => (
    <drawer.Context snapPoints={snapPoints}>
      <button mix={[outline, drawer.trigger()]}>Open invoices</button>
      <dialog mix={drawer.content()}>
        <div mix={drawer.handle()} />
        <div mix={drawer.body()}>
          <div mix={drawer.header()}>
            <h2 mix={drawer.title()}>Open invoices</h2>
            <p mix={drawer.description()}>Drag the drawer between a peek and its full height.</p>
            <div mix={snapButtonsStyles}>
              <button mix={[small, drawer.snapPoint({ value: '20rem' })]}>Peek</button>
              <button mix={[small, drawer.snapPoint({ value: 1 })]}>Full height</button>
            </div>
          </div>
          <ul mix={listStyles}>
            {invoices.map((invoice) => (
              <li key={invoice.number}>
                <a href={`#${invoice.number}`}>{invoice.number}</a>
                <span>{invoice.amount}</span>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </drawer.Context>
  )
})

function NestedLevel(handle: Handle<{ side: DrawerSide; depth: number }>) {
  let titles = ['Invoice INV-0042', 'Payment of CHF 600.00', 'Bank transfer']
  let descriptions = [
    'Open the payments made to it.',
    'Open the transfer it came with.',
    'The frontmost drawer in the stack.',
  ]

  return () => {
    let { side, depth } = handle.props
    return (
      <dialog mix={drawer.content({ side })}>
        <div mix={drawer.handle()} />
        <div mix={drawer.body()}>
          <div mix={drawer.header()}>
            <h2 mix={drawer.title()}>{titles[depth]}</h2>
            <p mix={drawer.description()}>{descriptions[depth]}</p>
          </div>
          <div mix={growStyles}>
            <Placeholder />
          </div>
          <div mix={drawer.footer()}>
            {depth < 2 ? (
              <drawer.Context>
                <button mix={[button(), drawer.trigger()]}>{depth === 0 ? 'Open payment' : 'Open transfer'}</button>
                <NestedLevel side={side} depth={depth + 1} />
              </drawer.Context>
            ) : null}
            <button mix={[outline, drawer.close()]}>Close</button>
          </div>
        </div>
      </dialog>
    )
  }
}

/** Drawers opened from inside each other. The ones behind stay mounted, shrink and peek out behind the frontmost. */
export const DrawerNestedEdges = clientEntry(import.meta.url, function DrawerNestedEdges() {
  return () => (
    <div mix={rowStyles}>
      {sides.map((side) => (
        <SideDrawer key={side} side={side}>
          <NestedLevel side={side} depth={0} />
        </SideDrawer>
      ))}
    </div>
  )
})
