// Client entries of the fixture, not examples to copy: an accordion laid out
// as a row through its data-orientation, with a disabled item in the middle.
import { clientEntry, css } from 'remix/component'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '#remixcn/ui/accordion.tsx'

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
