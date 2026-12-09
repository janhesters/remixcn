// Popups inside a transformed box that scrolls, which gives fixed elements
// their containing block: a popover rendered into it through its
// data-portal-container, which shows in the top layer, and a fixed popup that
// stays inline and is placed by measurement. Client entries of the fixture,
// not examples to copy.
import { clientEntry, css, ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { anchorPosition } from '#remixcn/lib/anchor-position.ts'
import { buttonVariants } from '#remixcn/ui/button.tsx'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '#remixcn/ui/popover.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const boxStyles = css({
  boxSizing: 'border-box',
  width: '100%',
  height: '14rem',
  overflow: 'auto',
  transform: 'translate(0)',
  border: '1px dashed var(--border)',
  borderRadius: 'var(--radius-lg)',
})
const contentStyles = css({ height: '40rem', padding: `${space(16)} ${space(4)}` })
const surfaceStyles = css({
  width: '16rem',
  margin: 0,
  padding: space(4),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-lg)',
  backgroundColor: 'var(--popover)',
  color: 'var(--popover-foreground)',
  boxShadow: 'var(--shadow-md)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& p': { margin: 0 },
})

function TransformedBox(handle: Handle<{ children?: RemixNode; portal?: boolean }>) {
  return () => (
    <div data-transformed-box data-portal-container={handle.props.portal ? '' : undefined} mix={boxStyles}>
      <div mix={contentStyles}>{handle.props.children}</div>
    </div>
  )
}

export const ContainedPopover = clientEntry(import.meta.url, function ContainedPopover() {
  return () => (
    <TransformedBox portal>
      <Popover defaultOpen>
        <PopoverTrigger mix={buttonVariants({ variant: 'outline' })}>Payment terms</PopoverTrigger>
        <PopoverContent align="start" initialFocus={false} finalFocus={false}>
          <PopoverHeader>
            <PopoverTitle>Payment terms</PopoverTitle>
            <PopoverDescription>Acme Labs pays within 30 days.</PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    </TransformedBox>
  )
})

export const InlineFixedPopup = clientEntry(import.meta.url, function InlineFixedPopup() {
  let trigger: HTMLElement | null = null
  return () => (
    <TransformedBox>
      <button
        type="button"
        mix={[buttonVariants({ variant: 'outline' }), ref((node) => (trigger = node as HTMLElement))]}
      >
        Due date
      </button>
      <div
        role="note"
        mix={[
          surfaceStyles,
          anchorPosition({ anchor: () => trigger, strategy: 'measure', align: 'start', sideOffset: 4 }),
        ]}
      >
        <p>Invoice 2026-114 is due on 3 November.</p>
      </div>
    </TransformedBox>
  )
})
