// One of each, open from the start, for the screenshots and the end-to-end
// tests: client entries of the fixture, not examples to copy. The popover
// neither takes focus when it opens on load nor puts it on its trigger when
// a press elsewhere closes it. Each
// tooltip has its own provider: tooltips that share one close each other.
// LinkHoverCard starts closed: it has a link inside, which the pointer
// crosses to.
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { hoverCard } from '#remixcn/ui/hover-card.tsx'
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '#remixcn/ui/popover.tsx'
import { tooltip } from '#remixcn/ui/tooltip.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const fieldStyles = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 6rem), 1fr))',
  alignItems: 'center',
  gap: space(2),
  '& label': { fontWeight: 500 },
})
const inputStyles = css({
  minWidth: 0,
  minHeight: space(8),
  paddingInline: space(2.5),
  border: '1px solid var(--input)',
  borderRadius: 'var(--radius-md)',
  backgroundColor: 'transparent',
})
const actionsStyles = css({ display: 'flex', justifyContent: 'flex-end' })
const cardStyles = css({ display: 'grid', gap: space(1), '& p': { margin: 0 } })
const mutedStyles = css({ color: 'var(--muted-foreground)' })
const linkStyles = css({ color: 'var(--primary)', textUnderlineOffset: '4px' })

export const OpenPopover = clientEntry(import.meta.url, function OpenPopover(handle: Handle) {
  return () => {
    let days = `${handle.id}-days`

    return (
      <Popover defaultOpen>
        <PopoverTrigger mix={button({ variant: 'outline' })}>Reminder schedule</PopoverTrigger>
        <PopoverContent align="start" initialFocus={false} finalFocus={false}>
          <PopoverHeader>
            <PopoverTitle>Reminder schedule</PopoverTitle>
            <PopoverDescription>When Acme Labs hears about an open invoice.</PopoverDescription>
          </PopoverHeader>
          <div mix={fieldStyles}>
            <label for={days}>Days after due</label>
            <input id={days} type="number" min={1} defaultValue="3" mix={inputStyles} />
          </div>
          <div mix={actionsStyles}>
            <PopoverClose mix={button({ size: 'sm' })}>Save</PopoverClose>
          </div>
        </PopoverContent>
      </Popover>
    )
  }
})

// A hover card's trigger doesn't point at its card, which renders in the body once the entry runs (#824),
// so the card carries its example's name for the tests to find it.
export const OpenHoverCard = clientEntry(import.meta.url, function OpenHoverCard(handle: Handle<{ card: string }>) {
  return () => (
    <hoverCard.Context defaultOpen>
      <a href="#acme-labs" mix={[button({ variant: 'link' }), hoverCard.trigger()]}>
        Acme Labs
      </a>
      <hoverCard.Portal>
        <div data-card={handle.props.card} mix={hoverCard.content({ align: 'start' })}>
          <div mix={cardStyles}>
            <p>
              <strong>Acme Labs</strong>
            </p>
            <p>Lab equipment, billed monthly.</p>
            <p mix={mutedStyles}>Customer since March 2021</p>
          </div>
        </div>
      </hoverCard.Portal>
    </hoverCard.Context>
  )
})

export const LinkHoverCard = clientEntry(import.meta.url, function LinkHoverCard(handle: Handle<{ card: string }>) {
  return () => (
    <hoverCard.Context>
      <a href="#acme-labs" mix={[button({ variant: 'link' }), hoverCard.trigger({ delay: 100, closeDelay: 200 })]}>
        @acme-labs
      </a>
      <hoverCard.Portal>
        <div data-card={handle.props.card} mix={hoverCard.content()}>
          <div mix={cardStyles}>
            <p>
              <strong>Acme Labs</strong>
            </p>
            <p>Lab equipment, billed monthly. Pays within 12 days on average.</p>
            <p mix={mutedStyles}>Customer since March 2021</p>
            <a href="#acme-labs-invoices" mix={linkStyles}>
              Open invoices
            </a>
          </div>
        </div>
      </hoverCard.Portal>
    </hoverCard.Context>
  )
})

export const OpenTooltip = clientEntry(import.meta.url, function OpenTooltip() {
  return () => (
    <tooltip.GroupContext>
      <tooltip.Context defaultOpen>
        <button type="button" mix={[button({ variant: 'outline' }), tooltip.trigger()]}>
          Archive
        </button>
        <tooltip.Portal>
          <div mix={tooltip.content()}>Moves the invoice to the archive</div>
        </tooltip.Portal>
      </tooltip.Context>
    </tooltip.GroupContext>
  )
})
