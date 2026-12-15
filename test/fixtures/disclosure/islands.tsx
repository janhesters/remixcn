// Client entries of the fixture, not examples to copy: an accordion laid out
// as a row through its data-orientation, with a disabled item in the middle,
// and link tabs whose panel the server picks from ?tab=, with a listener that
// cancels one of them.
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '#remixcn/ui/accordion.tsx'
import { onTabsChange, tabs } from '#remixcn/ui/tabs.tsx'

const rowStyles = css({
  '&[data-orientation="horizontal"]': { flexDirection: 'row', flexWrap: 'wrap', columnGap: 'calc(var(--spacing) * 6)' },
})

const itemStyles = css({ flex: '1 1 10rem', minWidth: 0 })

const items = [
  { value: 'draft', question: 'Draft', answer: 'Only you can see the invoice.', disabled: false },
  { value: 'sent', question: 'Sent', answer: 'The customer got the invoice.', disabled: true },
  { value: 'paid', question: 'Paid', answer: 'The money arrived.', disabled: false },
]

/** A horizontal accordion: the caller lays the items out in a row, and the keys stay the browser's. */
export const AccordionHorizontal = clientEntry(import.meta.url, function AccordionHorizontal() {
  return () => (
    <Accordion orientation="horizontal" defaultValue={['draft']} mix={rowStyles}>
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value} disabled={item.disabled} mix={itemStyles}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
})

const linkTabs = [
  { value: 'open', label: 'Open', text: '12 open invoices.' },
  { value: 'paid', label: 'Paid', text: '48 paid invoices.' },
  { value: 'archived', label: 'Archived', text: '3 archived invoices.' },
]

/**
 * Link tabs: each tab is a link to ?tab=, so without JavaScript the browser
 * follows it and the server picks the panel. Once the script runs, a listener
 * cancels Archived, which keeps the tab, the panel and the address as they are.
 */
export const TabsLinks = clientEntry(import.meta.url, function TabsLinks(handle: Handle<{ value: string }>) {
  let refused = ''

  let keepArchived = onTabsChange((event) => {
    if (event.value !== 'archived') return
    event.preventDefault()
    refused = 'Archived invoices stay closed in this demo.'
    void handle.update()
  })

  return () => {
    let value = linkTabs.some((tab) => tab.value === handle.props.value) ? handle.props.value : 'open'
    return (
      <tabs.Context id="invoice-links" defaultValue={value}>
        <div data-link-tabs="" mix={[tabs.root(), keepArchived]}>
          <div aria-label="Invoices" mix={tabs.list()}>
            {linkTabs.map((tab) => (
              <a key={tab.value} href={`?tab=${tab.value}`} mix={tabs.tab({ value: tab.value })}>
                {tab.label}
              </a>
            ))}
          </div>
          {linkTabs.map((tab) => (
            <p key={tab.value} mix={tabs.panel({ value: tab.value })}>
              {tab.text}
            </p>
          ))}
          <p role="status">{refused}</p>
        </div>
      </tabs.Context>
    )
  }
})
