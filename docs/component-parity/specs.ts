// What the capture compares for each component: its two pages, its example
// inventory in the reference's order, and the parts it measures. A batch adds
// its components here.

/**
 * Where an example's preview sits: the first match of `selector` after the
 * heading with `heading` as its id and before the next heading of the same or
 * a higher level, or the first match on the page without `heading`.
 */
export interface Locate {
  selector: string
  heading?: string
}

export interface ExampleSpec {
  id: string
  title: string
  /** The reference's preview, or none when RemixCN's example has no counterpart. */
  shadcn?: Locate
  /** RemixCN's preview, or none when it lacks the reference's example. */
  remixcn?: Locate
  note?: string
}

export interface ComponentSpec {
  name: string
  shadcnPath: string
  remixcnPath: string
  /** The component's own root, inside each preview. */
  root: string
  /** Measured parts, by name, from inside the root. The first match counts. */
  parts: Record<string, string>
  /** The controls a pointer and the keyboard open and close, such as accordion triggers, from inside the root. */
  trigger?: string
  /** What a trigger opens, from inside the root. */
  panel?: string
  examples: ExampleSpec[]
}

const shadcnPreview = (heading?: string): Locate => ({ selector: '.preview', heading })
const remixcnPreview = (name: string): Locate => ({ selector: `[data-docs-example="${name}"] [data-docs-preview]` })

export const specs: ComponentSpec[] = [
  {
    name: 'accordion',
    shadcnPath: '/docs/components/base/accordion',
    remixcnPath: '/docs/components/accordion/',
    root: '[data-slot="accordion"]',
    parts: {
      root: ':scope',
      item: '[data-slot="accordion-item"]',
      trigger: '[data-slot="accordion-trigger"]',
      icon: '[data-slot="accordion-trigger"] svg',
      panel: '[data-slot="accordion-content"]',
    },
    trigger: '[data-slot="accordion-trigger"]',
    panel: '[data-slot="accordion-content"]',
    examples: [
      { id: 'lead', title: 'Lead preview', shadcn: shadcnPreview(), remixcn: remixcnPreview('AccordionBasic') },
      {
        id: 'basic',
        title: 'Basic',
        shadcn: shadcnPreview('basic'),
        remixcn: remixcnPreview('AccordionBasic'),
        note: "RemixCN's Basic example is its lead preview.",
      },
      {
        id: 'multiple',
        title: 'Multiple',
        shadcn: shadcnPreview('multiple'),
        remixcn: remixcnPreview('AccordionMultiple'),
      },
      {
        id: 'disabled',
        title: 'Disabled',
        shadcn: shadcnPreview('disabled'),
        remixcn: remixcnPreview('AccordionWithDisabled'),
      },
      {
        id: 'borders',
        title: 'Borders',
        shadcn: shadcnPreview('borders'),
        remixcn: remixcnPreview('AccordionWithBorders'),
      },
      { id: 'card', title: 'Card', shadcn: shadcnPreview('card') },
      { id: 'rtl', title: 'RTL', shadcn: shadcnPreview('rtl') },
      { id: 'rich-content', title: 'Rich content', remixcn: remixcnPreview('AccordionRichContent') },
      { id: 'controlled', title: 'Controlled', remixcn: remixcnPreview('AccordionControlled') },
      { id: 'hidden-until-found', title: 'Hidden until found', remixcn: remixcnPreview('AccordionHiddenUntilFound') },
    ],
  },
]
