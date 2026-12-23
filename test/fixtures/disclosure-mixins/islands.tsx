// Client entries of the fixture, not examples to copy: a native button and a
// plain panel that share one disclosure through the mixins of
// registry/lib/disclosure.ts, as an entry such as Collapsible will.
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { disclosurePanel, disclosureTrigger } from '#remixcn/lib/disclosure.ts'
import { controllable, defineChangeEvent } from '#remixcn/lib/state.ts'

const DetailsChangeEvent = defineChangeEvent('remixcn-fixture:details-change', (open: boolean) => ({ open }))

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const cardStyles = css({
  display: 'grid',
  gap: space(2),
  padding: space(4),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-lg)',
})

const buttonStyles = css({
  justifySelf: 'start',
  paddingBlock: space(1),
  paddingInline: space(3),
  font: 'inherit',
  fontWeight: 500,
  color: 'var(--foreground)',
  background: 'var(--secondary)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
})

const panelStyles = css({
  color: 'var(--muted-foreground)',
  transition: 'height var(--duration-normal) var(--ease-out)',
})

interface DetailsCardProps {
  id: string
  label: string
  text: string
  defaultOpen?: boolean
  hiddenUntilFound?: boolean
}

/** One disclosure on plain elements: the card holds its state, and its button and panel take the mixins. */
export const DetailsCard = clientEntry(import.meta.url, function DetailsCard(handle: Handle<DetailsCardProps>) {
  let state = controllable({
    value: () => undefined,
    defaultValue: handle.props.defaultOpen ?? false,
    change: (open: boolean) => new DetailsChangeEvent(open),
    update: () => void handle.update(),
  })

  return () => {
    let { id, label, text, hiddenUntilFound } = handle.props
    let disclosure = {
      open: state.value,
      triggerId: `${id}-trigger`,
      panelId: `${id}-panel`,
      setOpen: state.set,
    }

    return (
      <section data-card={id} mix={cardStyles}>
        <button mix={[buttonStyles, disclosureTrigger(disclosure)]}>{label}</button>
        <div mix={[panelStyles, disclosurePanel(disclosure, { hiddenUntilFound })]}>
          <p>{text}</p>
          <button type="button" mix={buttonStyles}>
            Copy the {label.toLowerCase()} note
          </button>
        </div>
      </section>
    )
  }
})
