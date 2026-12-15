// RemixCN Drawer examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { XIcon } from '#remixcn/lib/icons.tsx'
import { disabledState, invalidState, mergeStyles, transition } from '#remixcn/lib/styles.ts'
import { watchMobile } from '#remixcn/lib/use-mobile.ts'
import { badge } from '#remixcn/ui/badge.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { dialog } from '#remixcn/ui/dialog.tsx'
import type { DialogChangeReason } from '#remixcn/ui/dialog.tsx'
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
import type { DrawerSnapPoint, DrawerSnapPointChangeReason, DrawerSwipeDirection } from '#remixcn/ui/drawer.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { label } from '#remixcn/ui/label.tsx'
import { radio, radioGroup } from '#remixcn/ui/radio-group.tsx'
import { toast } from '#remixcn/ui/sonner.tsx'

// Every example handles events, so each is a client entry: its drawer parts
// run in the browser inside it. Before the browser runs them, triggers and
// close buttons still open and close the native dialog in browsers with
// invoker commands, and the drawer slides in without gestures.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const outline = button({ variant: 'outline' })
const secondary = button({ variant: 'secondary' })
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })
// The content between the header and the footer, as shadcn's flex-1 p-4.
const growStyles = css({ flex: '1 1 auto', minHeight: 0, padding: space(4) })
// A stand-in for content: a muted block, 20rem tall in a vertical drawer, and filling a side drawer.
const blockStyles = css({
  borderRadius: 'calc(var(--radius) + 0.5rem)',
  backgroundColor: 'var(--muted)',
  ':where([data-swipe-axis="y"]) &': { width: '100%', height: '20rem' },
  ':where([data-swipe-axis="x"]) &': { width: '100%', height: '100%' },
})
// The left drawer's block fills its content, as shadcn's size-full.
const fillStyles = css({
  width: '100%',
  height: '100%',
  borderRadius: 'calc(var(--radius) + 0.5rem)',
  backgroundColor: 'var(--muted)',
})
// The nested drawers' blocks: square corners, a 16:9 block in a vertical drawer.
const nestedBlockStyles = css({
  backgroundColor: 'var(--muted)',
  ':where([data-swipe-axis="y"]) &': { width: '100%', aspectRatio: '16 / 9' },
  ':where([data-swipe-axis="x"]) &': { width: '100%', height: '100%' },
})
// The choices scroll between the header and the footer.
const choicesStyles = css({
  flex: '1 1 auto',
  minHeight: 0,
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  padding: space(4),
})
const choiceGroupStyles = css({ gap: space(2) })
const choiceTitleStyles = css({ display: 'flex', alignItems: 'center', gap: space(2) })
// A scroll region between the header and the footer: it shrinks in the drawer's column, so both stay in view.
const scrollStyles = css({
  flex: '1 1 auto',
  minHeight: 0,
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  padding: space(4),
  '& p': { margin: `0 0 ${space(4)}` },
})
const fieldsStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4), padding: space(4) })
const fieldStyles = css({ display: 'grid', gap: space(2), fontWeight: 500 })
const inputStyles = css(
  mergeStyles(
    {
      height: space(9),
      minWidth: 0,
      paddingInline: space(2.5),
      border: '1px solid var(--input)',
      borderRadius: 'var(--radius-md)',
      backgroundColor: 'transparent',
      boxShadow: 'var(--shadow-xs)',
      fontSize: 'var(--text-sm)',
      fontWeight: 400,
    },
    transition('border-color'),
    invalidState,
    disabledState,
  ),
)
const snapButtonsStyles = css({ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: space(2) })
const statusStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})
// Custom sizes: a shorter vertical drawer, and side drawers wider or narrower than 24rem.
const customSizes: Record<DrawerSwipeDirection, ReturnType<typeof css>> = {
  down: css({ height: '16rem' }),
  up: css({ height: '50vh' }),
  left: css({ width: 'min(100%, 36rem)' }),
  right: css({ width: 'min(100%, 20rem)' }),
}

const directions: DrawerSwipeDirection[] = ['up', 'right', 'down', 'left']
const directionNames: Record<DrawerSwipeDirection, string> = { up: 'Up', right: 'Right', down: 'Down', left: 'Left' }

const notes = [
  'INV-0042 was sent on 31 October to billing@acme.example.',
  'A reminder went out on 27 November, 3 days before the due date.',
  'Acme Labs paid CHF 600.00 on 2 December, with reference INV-0042.',
  'The open amount of CHF 650.00 is due on 30 December.',
  'A second reminder goes out on 6 January if the invoice stays open.',
  'Disputes stop the reminders until the dispute is closed.',
  'The invoice is archived 10 years after it is paid.',
  'Statements list every open invoice, credit note and payment of the past 12 months.',
]

/**
 * Follows whether the screen is narrower than 48rem, as shadcn's useIsMobile
 * does: false on the server and until the browser runs the entry, then the
 * real answer, again each time the screen crosses the breakpoint.
 */
function followMobile(handle: Handle<any>, onChange: (mobile: boolean) => void) {
  handle.queueTask(() => {
    onChange(watchMobile((mobile) => onChange(mobile), handle.signal))
  })
}

const deliveryTimes = [
  {
    value: 'asap',
    label: 'Standard delivery',
    description: '25–35 min · Driver assigned now',
    badge: 'Fastest',
  },
  { value: '5-00', label: '5:00 PM – 5:15 PM', description: 'Prep starts at 4:45 PM' },
  { value: '5-30', label: '5:30 PM – 5:45 PM', description: "Good if you're heading home" },
  { value: '6-00', label: '6:00 PM – 6:15 PM', description: 'Most popular · High demand' },
  { value: '6-30', label: '6:30 PM – 6:45 PM', description: 'Last slot before kitchen closes' },
]

/**
 * The demo: a delivery time to pick from choice cards. The drawer slides in
 * from the right on a wide screen, and up from the bottom with a swipe handle
 * on a narrow one. Confirm closes it and says what you picked in a toast, from
 * the page's Toaster.
 */
export const DrawerDemo = clientEntry(import.meta.url, function DrawerDemo(handle: Handle) {
  let open = false
  let mobile = false
  let deliveryTime = 'asap'
  followMobile(handle, (next) => {
    mobile = next
    void handle.update()
  })

  function confirm() {
    let selected = deliveryTimes.find((time) => time.value === deliveryTime)
    if (!selected) return
    open = false
    void handle.update()
    toast('Delivery time confirmed', { description: selected.label })
  }

  return () => {
    let id = handle.id

    return (
      <Drawer
        open={open}
        onOpenChange={(next) => {
          open = next
          void handle.update()
        }}
        showSwipeHandle={mobile}
        swipeDirection={mobile ? 'down' : 'right'}
      >
        <DrawerTrigger mix={secondary}>Open Drawer</DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Pick a delivery time</DrawerTitle>
            <DrawerDescription>We'll prepare your order as soon as possible.</DrawerDescription>
          </DrawerHeader>
          <div mix={choicesStyles}>
            <div
              role="radiogroup"
              aria-label="Delivery time"
              mix={[
                radioGroup({ value: deliveryTime }),
                choiceGroupStyles,
                on('change', (event) => {
                  let target = event.target as HTMLInputElement
                  if (target.type !== 'radio') return
                  deliveryTime = target.value
                  void handle.update()
                }),
              ]}
            >
              {deliveryTimes.map((time) => (
                <label key={time.value} for={`${id}-${time.value}`} mix={field.label()}>
                  <div mix={field({ orientation: 'horizontal' })}>
                    <div mix={field.content()}>
                      <div id={`${id}-${time.value}-title`} mix={[field.title(), choiceTitleStyles]}>
                        {time.label}
                        {time.badge ? <span mix={badge({ variant: 'secondary' })}>{time.badge}</span> : null}
                      </div>
                      <p id={`${id}-${time.value}-hint`} mix={field.description()}>
                        {time.description}
                      </p>
                    </div>
                    <input
                      type="radio"
                      name="delivery-time"
                      value={time.value}
                      id={`${id}-${time.value}`}
                      checked={time.value === deliveryTime}
                      aria-labelledby={`${id}-${time.value}-title`}
                      aria-describedby={`${id}-${time.value}-hint`}
                      mix={radio()}
                    />
                  </div>
                </label>
              ))}
            </div>
          </div>
          <DrawerFooter>
            <button mix={[button(), on('click', confirm)]}>Confirm Delivery Time</button>
            <DrawerClose mix={outline}>Cancel</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    )
  }
})

/** A drawer on the left edge, which a swipe toward the left closes. swipeDirection picks the edge. */
export const DrawerSides = clientEntry(import.meta.url, function DrawerSides() {
  return () => (
    <Drawer swipeDirection="left">
      <DrawerTrigger mix={secondary}>Open Left Drawer</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Move Goal</DrawerTitle>
          <DrawerDescription>Set your daily activity goal.</DrawerDescription>
        </DrawerHeader>
        <div mix={growStyles}>
          <div mix={fillStyles} />
        </div>
        <DrawerFooter>
          <DrawerClose mix={button()}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
})

/** The swipe handle: the bar a mouse or a pen drags the drawer by. */
export const DrawerWithSwipeHandle = clientEntry(import.meta.url, function DrawerWithSwipeHandle() {
  return () => (
    <Drawer showSwipeHandle>
      <DrawerTrigger mix={secondary}>Open Drawer</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Drawer</DrawerTitle>
          <DrawerDescription>Drawer with a swipe handle.</DrawerDescription>
        </DrawerHeader>
        <div mix={growStyles}>
          <div mix={blockStyles} />
        </div>
        <DrawerFooter>
          <DrawerClose mix={button()}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
})

const nestedLevels = [
  { title: 'Drawer', description: 'Open another drawer from the same direction.', next: 'Open Nested Drawer' },
  {
    title: 'Nested Drawer',
    description: 'The parent drawer stays mounted behind this one.',
    next: 'Open Third Drawer',
  },
  { title: 'Third Drawer', description: 'Two drawers are stacked behind this one.', next: 'Open Fourth Drawer' },
  { title: 'Fourth Drawer', description: 'This is the frontmost drawer in the stack.' },
]

function NestedLevel(handle: Handle<{ mobile: boolean; depth: number }>) {
  return () => {
    let { mobile, depth } = handle.props
    let level = nestedLevels[depth]!
    return (
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{level.title}</DrawerTitle>
          <DrawerDescription>{level.description}</DrawerDescription>
        </DrawerHeader>
        <div mix={growStyles}>
          <div mix={nestedBlockStyles} />
        </div>
        <DrawerFooter>
          {level.next ? (
            <Drawer showSwipeHandle={mobile} swipeDirection={mobile ? 'down' : 'right'}>
              <DrawerTrigger mix={outline}>{level.next}</DrawerTrigger>
              <NestedLevel mobile={mobile} depth={depth + 1} />
            </Drawer>
          ) : null}
          <DrawerClose mix={outline}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    )
  }
}

/**
 * Drawers opened from inside each other, from the same edge: the right on a
 * wide screen, the bottom on a narrow one. The ones behind stay mounted,
 * shrink and peek out behind the frontmost.
 */
export const DrawerNested = clientEntry(import.meta.url, function DrawerNested(handle: Handle) {
  let mobile = false
  followMobile(handle, (next) => {
    mobile = next
    void handle.update()
  })

  return () => (
    <Drawer showSwipeHandle={mobile} swipeDirection={mobile ? 'down' : 'right'}>
      <DrawerTrigger mix={secondary}>Open Drawer</DrawerTrigger>
      <NestedLevel mobile={mobile} depth={0} />
    </Drawer>
  )
})

/** A drawer beside the page: the page stays usable, and a press outside doesn't close it. */
export const DrawerNonModal = clientEntry(import.meta.url, function DrawerNonModal() {
  return () => (
    <Drawer modal={false} disablePointerDismissal swipeDirection="right">
      <DrawerTrigger mix={outline}>Non Modal</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Non Modal Drawer</DrawerTitle>
        </DrawerHeader>
        <div mix={growStyles}>
          <div mix={blockStyles} />
        </div>
        <DrawerFooter>
          <DrawerClose mix={button()}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
})

const snapPoints: DrawerSnapPoint[] = ['31rem', 1]

/**
 * Snap points: the drawer opens at a 31rem peek and drags up to its full
 * height. Its two buttons move it there from the keyboard too, so no point
 * needs a drag.
 */
export const DrawerSnapPoints = clientEntry(import.meta.url, function DrawerSnapPoints() {
  return () => (
    <Drawer snapPoints={snapPoints} showSwipeHandle>
      <DrawerTrigger mix={outline}>Open Snap Drawer</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Snap points</DrawerTitle>
          <DrawerDescription>
            Drag the drawer to snap between a compact peek and a near full-height view.
          </DrawerDescription>
          <div mix={snapButtonsStyles}>
            <DrawerSnapPointButton snapPoint="31rem" mix={button({ variant: 'outline', size: 'sm' })}>
              Peek
            </DrawerSnapPointButton>
            <DrawerSnapPointButton snapPoint={1} mix={button({ variant: 'outline', size: 'sm' })}>
              Full height
            </DrawerSnapPointButton>
          </div>
        </DrawerHeader>
        <div mix={growStyles}>
          <div mix={blockStyles} />
        </div>
        <DrawerFooter>
          <DrawerClose mix={button()}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
})

const profileFormStyles = css({ display: 'grid', alignItems: 'start', gap: space(6) })
const profileDrawerForm = css({ padding: space(4) })
const profileFieldStyles = css({ display: 'grid', gap: space(3) })
const startHeader = css({ textAlign: 'start' })
// shadcn's sm:max-w-[425px].
const profileDialog = css({ '@media (min-width: 40rem)': { maxWidth: '425px' } })

function ProfileForm(handle: Handle<{ padded?: boolean }>) {
  return () => {
    let id = handle.id
    return (
      <form method="post" mix={[profileFormStyles, handle.props.padded ? profileDrawerForm : undefined]}>
        <div mix={profileFieldStyles}>
          <label for={`${id}-email`} mix={label()}>
            Email
          </label>
          <input type="email" id={`${id}-email`} name="email" defaultValue="shadcn@example.com" mix={input()} />
        </div>
        <div mix={profileFieldStyles}>
          <label for={`${id}-username`} mix={label()}>
            Username
          </label>
          <input id={`${id}-username`} name="username" defaultValue="@shadcn" mix={input()} />
        </div>
        <button type="submit" mix={button()}>
          Save changes
        </button>
      </form>
    )
  }
}

// shadcn's md breakpoint, 768px.
const wideQuery = '(min-width: 48rem)'

/**
 * A Dialog on a wide screen and a Drawer on a narrow one, as in shadcn's
 * responsive example. The server can't know the width, so it renders the
 * Drawer, and the Dialog takes over once the browser runs this entry on a
 * wide screen.
 */
export const DrawerResponsive = clientEntry(import.meta.url, function DrawerResponsive(handle: Handle) {
  let wide = false
  handle.queueTask(() => {
    let query = matchMedia(wideQuery)
    let sync = () => {
      wide = query.matches
      void handle.update()
    }
    query.addEventListener('change', sync, { signal: handle.signal })
    sync()
  })

  return () =>
    wide ? (
      <dialog.Context>
        <button mix={[outline, dialog.trigger()]}>Edit Profile</button>
        <dialog mix={[dialog.content(), profileDialog]}>
          <div mix={dialog.header()}>
            <h2 mix={dialog.title()}>Edit profile</h2>
            <p mix={dialog.description()}>Make changes to your profile here. Click save when you're done.</p>
          </div>
          <ProfileForm />
          <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), dialog.close({ corner: true })]}>
            <XIcon label="Close" />
          </button>
        </dialog>
      </dialog.Context>
    ) : (
      <Drawer>
        <DrawerTrigger mix={outline}>Edit Profile</DrawerTrigger>
        <DrawerContent>
          <DrawerHeader mix={startHeader}>
            <DrawerTitle>Edit profile</DrawerTitle>
            <DrawerDescription>Make changes to your profile here. Click save when you're done.</DrawerDescription>
          </DrawerHeader>
          <ProfileForm padded />
        </DrawerContent>
      </Drawer>
    )
})

function SideDrawer(handle: Handle<{ direction: DrawerSwipeDirection; children?: RemixNode }>) {
  return () => {
    let { direction, children } = handle.props
    return (
      <Drawer swipeDirection={direction}>
        <DrawerTrigger mix={outline}>{directionNames[direction]}</DrawerTrigger>
        {children}
      </Drawer>
    )
  }
}

/** Long content in a scroll region of its own, between a header and a footer that stay in view. */
export const DrawerScrollableContent = clientEntry(import.meta.url, function DrawerScrollableContent() {
  return () => (
    <div mix={rowStyles}>
      {directions.map((direction) => (
        <SideDrawer key={direction} direction={direction}>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Invoice history</DrawerTitle>
              <DrawerDescription>Everything that happened to INV-0042.</DrawerDescription>
            </DrawerHeader>
            <div mix={scrollStyles} tabIndex={0} role="region" aria-label="History">
              {[...notes, ...notes].map((note, index) => (
                <p key={index}>{note}</p>
              ))}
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

/** Your own sizes: a shorter drawer at the bottom, half the screen at the top, and a wide and a narrow side drawer. */
export const DrawerCustomSize = clientEntry(import.meta.url, function DrawerCustomSize() {
  return () => (
    <div mix={rowStyles}>
      {(['down', 'up', 'left', 'right'] as const).map((direction) => (
        <SideDrawer key={direction} direction={direction}>
          <DrawerContent mix={customSizes[direction]}>
            <DrawerHeader>
              <DrawerTitle>{directionNames[direction]} drawer</DrawerTitle>
              <DrawerDescription>
                A drawer with a custom {direction === 'up' || direction === 'down' ? 'height' : 'width'}.
              </DrawerDescription>
            </DrawerHeader>
            <div mix={scrollStyles} tabIndex={0} role="region" aria-label="Notes">
              {notes.map((note) => (
                <p key={note}>{note}</p>
              ))}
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

const controlledSnapPoints: DrawerSnapPoint[] = ['20rem', 1]

/** A form in a drawer. The drawer stays where you render it, so its fields submit with the form around it. */
export const DrawerWithForm = clientEntry(import.meta.url, function DrawerWithForm(handle: Handle<{ action: string }>) {
  return () => {
    let id = handle.id

    return (
      <form action={handle.props.action} method="post">
        <Drawer>
          <DrawerTrigger mix={outline}>Edit customer</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Edit customer</DrawerTitle>
              <DrawerDescription>Change the billing contact of Acme Labs. Save when you're done.</DrawerDescription>
            </DrawerHeader>
            <div mix={fieldsStyles}>
              <label for={`${id}-name`} mix={fieldStyles}>
                Name
                <input id={`${id}-name`} name="name" defaultValue="Acme Labs" mix={inputStyles} />
              </label>
              <label for={`${id}-email`} mix={fieldStyles}>
                Billing email
                <input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  defaultValue="billing@acme.example"
                  mix={inputStyles}
                />
              </label>
            </div>
            <DrawerFooter>
              <button type="submit" mix={button()}>
                Save changes
              </button>
              <DrawerClose mix={outline}>Cancel</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </form>
    )
  }
})

/**
 * A drawer whose owner keeps its open state and snap point, renders the new
 * values from onOpenChange and onSnapPointChange, and shows why they changed.
 */
export const DrawerControlled = clientEntry(import.meta.url, function DrawerControlled(handle: Handle) {
  let open = false
  let snapPoint: DrawerSnapPoint | null = '20rem'
  let reason: DialogChangeReason | DrawerSnapPointChangeReason | 'none yet' = 'none yet'

  return () => (
    <div mix={fieldsStyles}>
      <Drawer
        open={open}
        onOpenChange={(next, details) => {
          open = next
          reason = details.reason
          void handle.update()
        }}
        snapPoints={controlledSnapPoints}
        snapPoint={snapPoint}
        onSnapPointChange={(next, details) => {
          snapPoint = next
          reason = details.reason
          void handle.update()
        }}
        showSwipeHandle
      >
        <div mix={rowStyles}>
          <DrawerTrigger mix={outline}>Open controlled drawer</DrawerTrigger>
        </div>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Invoice INV-0042</DrawerTitle>
            <DrawerDescription>CHF 1,250.00, due on 30 November.</DrawerDescription>
            <div mix={snapButtonsStyles}>
              <DrawerSnapPointButton snapPoint="20rem" mix={button({ variant: 'outline', size: 'sm' })}>
                Peek
              </DrawerSnapPointButton>
              <DrawerSnapPointButton snapPoint={1} mix={button({ variant: 'outline', size: 'sm' })}>
                Full height
              </DrawerSnapPointButton>
            </div>
          </DrawerHeader>
          <div mix={scrollStyles} tabIndex={0} role="region" aria-label="History">
            {notes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>
          <DrawerFooter>
            <DrawerClose mix={outline}>Close</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      <p mix={statusStyles} data-reason={reason} data-snap-point={String(snapPoint)}>
        Last change: {reason}. Snap point: {String(snapPoint)}.
      </p>
    </div>
  )
})

/** A drawer that starts open. The server renders it open, so it reads before any script runs. */
export const DrawerStartsOpen = clientEntry(import.meta.url, function DrawerStartsOpen() {
  return () => (
    <Drawer defaultOpen showSwipeHandle>
      <DrawerTrigger mix={outline}>Show notice</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>New payment terms</DrawerTitle>
          <DrawerDescription>From 1 January, invoices are due 30 days after they are sent.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose mix={outline}>Got it</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
})
