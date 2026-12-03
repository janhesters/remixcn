// The drawers the browser tests drive on every edge, which the docs'
// examples show on one edge each, as shadcn's do: a drawer with only some of
// its parts, a drawer and a swipe handle on each edge, a list at a peek, and
// drawers nested on each edge. Each is a client entry, as an example is.
import { clientEntry, css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { Button, buttonVariants } from '#remixcn/ui/button.tsx'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerSnapPointButton,
  DrawerTitle,
  DrawerTrigger,
} from '#remixcn/ui/drawer.tsx'
import type { DrawerSnapPoint, DrawerSwipeDirection } from '#remixcn/ui/drawer.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const outline = buttonVariants({ variant: 'outline' })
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
const directions: DrawerSwipeDirection[] = ['up', 'right', 'down', 'left']
const directionNames: Record<DrawerSwipeDirection, string> = { up: 'Up', right: 'Right', down: 'Down', left: 'Left' }

const invoices = Array.from({ length: 16 }, (_, index) => ({
  number: `INV-${String(43 + index).padStart(4, '0')}`,
  amount: `CHF ${(180 + index * 75).toLocaleString('en-US')}.00`,
}))

function Placeholder() {
  return () => <div mix={placeholderStyles} />
}

function PayHeader() {
  return () => (
    <DrawerHeader>
      <DrawerTitle>Pay INV-0042</DrawerTitle>
      <DrawerDescription>CHF 1,250.00 to Acme Labs, due on 30 November.</DrawerDescription>
    </DrawerHeader>
  )
}

function PayFooter() {
  return () => (
    <DrawerFooter>
      <Button>Pay now</Button>
      <DrawerClose mix={outline}>Cancel</DrawerClose>
    </DrawerFooter>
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
      <Drawer>
        <DrawerTrigger mix={outline}>Pay invoice</DrawerTrigger>
        <DrawerContent>
          <PayHeader />
          <PayBody />
          <PayFooter />
        </DrawerContent>
      </Drawer>
      <Drawer>
        <DrawerTrigger mix={outline}>Header</DrawerTrigger>
        <DrawerContent>
          <PayHeader />
          <PayBody />
        </DrawerContent>
      </Drawer>
      <Drawer>
        <DrawerTrigger mix={outline}>Footer</DrawerTrigger>
        <DrawerContent aria-label="Pay INV-0042">
          <PayBody />
          <PayFooter />
        </DrawerContent>
      </Drawer>
      <Drawer>
        <DrawerTrigger mix={outline}>Edge to edge</DrawerTrigger>
        <DrawerContent aria-label="Invoice preview">
          <div mix={edgeStyles} />
        </DrawerContent>
      </Drawer>
    </div>
  )
})

function SideDrawer(
  handle: Handle<{ direction: DrawerSwipeDirection; showSwipeHandle?: boolean; children?: RemixNode }>,
) {
  return () => {
    let { direction, showSwipeHandle, children } = handle.props
    return (
      <Drawer swipeDirection={direction} showSwipeHandle={showSwipeHandle}>
        <DrawerTrigger mix={outline}>{directionNames[direction]}</DrawerTrigger>
        {children}
      </Drawer>
    )
  }
}

/** A drawer on each edge, which a swipe toward that edge closes. */
export const DrawerEdges = clientEntry(import.meta.url, function DrawerEdges() {
  return () => (
    <div mix={rowStyles}>
      {directions.map((direction) => (
        <SideDrawer key={direction} direction={direction}>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Payment goal</DrawerTitle>
              <DrawerDescription>Set how much you want to collect this month.</DrawerDescription>
            </DrawerHeader>
            <div mix={growStyles}>
              <Placeholder />
            </div>
            <DrawerFooter>
              <Button>Save goal</Button>
              <DrawerClose mix={outline}>Cancel</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </SideDrawer>
      ))}
    </div>
  )
})

/** The swipe handle on each edge: the bar a mouse or a pen drags the drawer by. */
export const DrawerHandles = clientEntry(import.meta.url, function DrawerHandles() {
  return () => (
    <div mix={rowStyles}>
      {directions.map((direction) => (
        <SideDrawer key={direction} direction={direction} showSwipeHandle>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Drawer</DrawerTitle>
              <DrawerDescription>Drag it by its handle, or swipe it on a touch screen.</DrawerDescription>
            </DrawerHeader>
            <div mix={growStyles}>
              <Placeholder />
            </div>
            <DrawerFooter>
              <DrawerClose mix={outline}>Close</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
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
    <Drawer snapPoints={snapPoints} showSwipeHandle>
      <DrawerTrigger mix={outline}>Open invoices</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Open invoices</DrawerTitle>
          <DrawerDescription>Drag the drawer between a peek and its full height.</DrawerDescription>
          <div mix={snapButtonsStyles}>
            <DrawerSnapPointButton snapPoint="20rem" mix={buttonVariants({ variant: 'outline', size: 'sm' })}>
              Peek
            </DrawerSnapPointButton>
            <DrawerSnapPointButton snapPoint={1} mix={buttonVariants({ variant: 'outline', size: 'sm' })}>
              Full height
            </DrawerSnapPointButton>
          </div>
        </DrawerHeader>
        <ul mix={listStyles}>
          {invoices.map((invoice) => (
            <li key={invoice.number}>
              <a href={`#${invoice.number}`}>{invoice.number}</a>
              <span>{invoice.amount}</span>
            </li>
          ))}
        </ul>
      </DrawerContent>
    </Drawer>
  )
})

function NestedLevel(handle: Handle<{ direction: DrawerSwipeDirection; depth: number }>) {
  let titles = ['Invoice INV-0042', 'Payment of CHF 600.00', 'Bank transfer']
  let descriptions = [
    'Open the payments made to it.',
    'Open the transfer it came with.',
    'The frontmost drawer in the stack.',
  ]

  return () => {
    let { direction, depth } = handle.props
    return (
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{titles[depth]}</DrawerTitle>
          <DrawerDescription>{descriptions[depth]}</DrawerDescription>
        </DrawerHeader>
        <div mix={growStyles}>
          <Placeholder />
        </div>
        <DrawerFooter>
          {depth < 2 ? (
            <Drawer swipeDirection={direction} showSwipeHandle>
              <DrawerTrigger mix={buttonVariants()}>{depth === 0 ? 'Open payment' : 'Open transfer'}</DrawerTrigger>
              <NestedLevel direction={direction} depth={depth + 1} />
            </Drawer>
          ) : null}
          <DrawerClose mix={outline}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    )
  }
}

/** Drawers opened from inside each other. The ones behind stay mounted, shrink and peek out behind the frontmost. */
export const DrawerNestedEdges = clientEntry(import.meta.url, function DrawerNestedEdges() {
  return () => (
    <div mix={rowStyles}>
      {directions.map((direction) => (
        <SideDrawer key={direction} direction={direction} showSwipeHandle>
          <NestedLevel direction={direction} depth={0} />
        </SideDrawer>
      ))}
    </div>
  )
})
