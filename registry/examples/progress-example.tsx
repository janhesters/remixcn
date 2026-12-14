// RemixCN Progress examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { item } from '#remixcn/ui/item.tsx'
import { Progress, ProgressLabel, ProgressValue } from '#remixcn/ui/progress.tsx'
import { onSliderChange, SliderRoot } from '#remixcn/ui/slider.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4) })
// shadcn's examples size the bar as a share of the preview (w-[60%]) or up to
// 24rem wide (w-full max-w-sm), in the middle of it.
const demoStyles = css({ width: '60%', marginInline: 'auto' })
const narrow = { width: '100%', maxWidth: '24rem', marginInline: 'auto' }
const narrowStyles = css(narrow)
// shadcn's 16px gap sits between the bar and the slider's track. The slider's
// 24px press band reaches past its track, so the gap leaves that overhang out.
const controlledStyles = css({
  ...narrow,
  display: 'flex',
  flexDirection: 'column',
  gap: `calc(${space(4)} - (24px - ${space(1)}) / 2)`,
})
// The bar's column is 8rem wide, and shrinks on a narrow screen.
const barColumn = css({ flex: '0 1 8rem', minWidth: space(16) })
const remainingStyles = css({
  minWidth: space(16),
  justifyContent: 'flex-end',
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})

export function FileIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M6 3.5h8l4 4V20.5H6Z" />
      <path d="M13.5 3.5v4.5H18" />
    </Icon>
  )
}

/** The bar fills from 13% to 66% half a second after it starts. */
export const ProgressDemo = clientEntry(import.meta.url, function ProgressDemo(handle: Handle) {
  let value = 13
  handle.queueTask((signal) => {
    let timer = setTimeout(() => {
      value = 66
      void handle.update()
    }, 500)
    signal.addEventListener('abort', () => clearTimeout(timer))
  })

  return () => <Progress value={value} aria-label="Example progress" mix={demoStyles} />
})

/** A visible label names the bar, and the value shows next to it. */
export function ProgressWithLabel() {
  return () => (
    <Progress value={56} mix={narrowStyles}>
      <ProgressLabel>Upload progress</ProgressLabel>
      <ProgressValue />
    </Progress>
  )
}

/** A slider sets the value. The bar follows it, with the keyboard or a pointer. */
export const ProgressControlled = clientEntry(import.meta.url, function ProgressControlled(handle: Handle) {
  let value = 50

  return () => (
    <div mix={controlledStyles}>
      <Progress value={value} aria-label="Monthly goal" />
      <SliderRoot
        aria-label="Set the progress"
        value={value}
        min={0}
        max={100}
        step={1}
        mix={onSliderChange((event) => {
          value = event.values[0]!
          void handle.update()
        })}
      />
    </div>
  )
})

const arabicDigits = (value: number) => String(value).replace(/\d/g, (digit) => '٠١٢٣٤٥٦٧٨٩'[Number(digit)]!)

/** Right-to-left text fills the bar from the right, with an Arabic label and Arabic digits. */
export function ProgressRtl() {
  return () => (
    <div dir="rtl" lang="ar" mix={narrowStyles}>
      <Progress value={56} locale="ar">
        <ProgressLabel>تقدم الرفع</ProgressLabel>
        <ProgressValue>{(_, value) => `${arabicDigits(value ?? 0)}%`}</ProgressValue>
      </Progress>
    </div>
  )
}

/** From empty to complete. Each bar is named by aria-label, since it has no visible label. */
export function ProgressValues() {
  return () => (
    <div mix={stackStyles}>
      {[0, 25, 50, 75, 100].map((value) => (
        <Progress key={value} value={value} aria-label={`Example at ${value}%`} />
      ))}
    </div>
  )
}

/** Without a value, the bar is indeterminate: a short bar slides along the track, and stays still for reduced motion. */
export function ProgressIndeterminate() {
  return () => (
    <Progress value={null}>
      <ProgressLabel>Preparing the export</ProgressLabel>
    </Progress>
  )
}

/** Any range and any format: 3 of 4 steps, and an amount in euros. */
export function ProgressFormatted() {
  return () => (
    <div mix={stackStyles}>
      <Progress value={3} min={0} max={4} getAriaValueText={(_, value) => `Step ${value} of 4`}>
        <ProgressLabel>Onboarding</ProgressLabel>
        <ProgressValue>{(_, value) => `Step ${value} of 4`}</ProgressValue>
      </Progress>
      <Progress value={1250} max={2000} format={{ style: 'currency', currency: 'EUR' }} locale="en-IE">
        <ProgressLabel>Paid of €2,000.00</ProgressLabel>
        <ProgressValue />
      </Progress>
    </div>
  )
}

const files = [
  { name: 'invoices-2026.csv', progress: 45, remaining: '2m 30s' },
  { name: 'contract-acme.pdf', progress: 78, remaining: '45s' },
  { name: 'receipts.zip', progress: null, remaining: 'Waiting' },
  { name: 'logo.png', progress: 100, remaining: 'Done' },
]

/** Uploads in a list, each with its own bar named by the file. */
export function ProgressFileList() {
  return () => (
    <div role="list" aria-label="Uploads" mix={item.group()}>
      {files.map((file) => (
        <div key={file.name} role="listitem" mix={item({ size: 'xs' })}>
          <div mix={item.media({ variant: 'icon' })}>
            <FileIcon />
          </div>
          <div mix={item.content()}>
            <div mix={item.title()}>{file.name}</div>
          </div>
          <div mix={[item.content(), barColumn]}>
            <Progress value={file.progress} aria-label={`Upload of ${file.name}`} />
          </div>
          <div mix={[item.actions(), remainingStyles]}>{file.remaining}</div>
        </div>
      ))}
    </div>
  )
}
