// RemixCN Progress examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { item } from '#remixcn/ui/item.tsx'
import { progress } from '#remixcn/ui/progress.tsx'
import { onSliderChange, slider } from '#remixcn/ui/slider.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4) })
// shadcn's examples size the bar as a share of the preview (w-[60%]) or up to
// 24rem wide (w-full max-w-sm), in the middle of it.
const demoStyles = css({ width: '60%', marginInline: 'auto' })
const narrow = { width: '100%', maxWidth: '24rem', marginInline: 'auto' }
// shadcn's 16px gap sits between the bar and the slider's track. The slider's
// 24px press band reaches past its track, so the gap leaves that overhang out.
const controlledStyles = css({
  ...narrow,
  display: 'flex',
  flexDirection: 'column',
  gap: `calc(${space(4)} - (24px - ${space(1)}) / 2)`,
})
// shadcn's upload list has no side padding.
const fileStyles = css({ paddingInline: 0 })
// The bar's column is 8rem wide, and shrinks on a narrow screen.
const barColumn = css({ flex: '0 1 8rem', minWidth: space(16) })
// A visible label at the start, the value at the end, and the bar on its own
// line below them, as shadcn's label and value parts lay out.
const labeled = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(3), minWidth: 0 } as const
const labeledStyles = css(labeled)
const narrowLabeledStyles = css({ ...labeled, ...narrow })
const labelStyles = css({ fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)', fontWeight: 500 })
const valueStyles = css({
  marginInlineStart: 'auto',
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  fontVariantNumeric: 'tabular-nums',
})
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

  return () => (
    <div aria-label="Example progress" mix={[progress({ value }), demoStyles]}>
      <div mix={progress.indicator()} />
    </div>
  )
})

/** A visible label names the bar through aria-labelledby, and the value shows next to it. */
export function ProgressWithLabel(handle: Handle) {
  let labelId = `${handle.id}-label`

  return () => (
    <div mix={narrowLabeledStyles}>
      <span id={labelId} mix={labelStyles}>
        Upload progress
      </span>
      <span aria-hidden="true" mix={valueStyles}>
        56%
      </span>
      <div aria-labelledby={labelId} mix={progress({ value: 56 })}>
        <div mix={progress.indicator()} />
      </div>
    </div>
  )
}

/** A slider sets the value. The bar follows it, with the keyboard or a pointer. */
export const ProgressControlled = clientEntry(import.meta.url, function ProgressControlled(handle: Handle) {
  let value = 50

  return () => (
    <div mix={controlledStyles}>
      <div aria-label="Monthly goal" mix={progress({ value })}>
        <div mix={progress.indicator()} />
      </div>
      <slider.Context value={value} min={0} max={100} step={1}>
        <div
          mix={[
            slider.root(),
            onSliderChange((event) => {
              value = event.values[0]!
              void handle.update()
            }),
          ]}
        >
          <div mix={slider.track()}>
            <div mix={slider.range()} />
          </div>
          <input type="range" aria-label="Set the progress" mix={slider.thumb()} />
        </div>
      </slider.Context>
    </div>
  )
})

const arabicDigits = (value: number) => String(value).replace(/\d/g, (digit) => '٠١٢٣٤٥٦٧٨٩'[Number(digit)]!)

/** Right-to-left text fills the bar from the right, with an Arabic label and Arabic digits. */
export function ProgressRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: {
      label: 'تقدم الرفع',
    },
    he: {
      label: 'התקדמות העלאה',
    },
    en: {
      label: 'Upload progress',
    },
  }
  let labelId = `${handle.id}-label`

  return () => {
    let { language = 'ar' } = handle.props
    let text = translations[language]

    return (
      <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={narrowLabeledStyles}>
        <span id={labelId} mix={labelStyles}>
          {text.label}
        </span>
        <span aria-hidden="true" mix={valueStyles}>
          {`${language === 'ar' ? arabicDigits(56) : 56}%`}
        </span>
        <div aria-labelledby={labelId} mix={progress({ value: 56, locale: language })}>
          <div mix={progress.indicator()} />
        </div>
      </div>
    )
  }
}

/** From empty to complete. Each bar is named by aria-label, since it has no visible label. */
export function ProgressValues() {
  return () => (
    <div mix={stackStyles}>
      {[0, 25, 50, 75, 100].map((value) => (
        <div key={value} aria-label={`Example at ${value}%`} mix={progress({ value })}>
          <div mix={progress.indicator()} />
        </div>
      ))}
    </div>
  )
}

/**
 * Without a value, the bar is indeterminate: a short bar slides along the
 * track, and stays still for reduced motion. Its text says it's
 * indeterminate, and no value shows.
 */
export function ProgressIndeterminate(handle: Handle) {
  let labelId = `${handle.id}-label`

  return () => (
    <div mix={labeledStyles}>
      <span id={labelId} mix={labelStyles}>
        Preparing the export
      </span>
      <div aria-labelledby={labelId} mix={progress({ value: null })}>
        <div mix={progress.indicator()} />
      </div>
    </div>
  )
}

const euros = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' })

/**
 * Any range and any text: 3 of 4 steps, read as written in aria-valuetext,
 * and an amount in euros, which the bar formats for assistive technology.
 */
export function ProgressFormatted(handle: Handle) {
  let stepsId = `${handle.id}-steps`
  let paidId = `${handle.id}-paid`

  return () => (
    <div mix={stackStyles}>
      <div mix={labeledStyles}>
        <span id={stepsId} mix={labelStyles}>
          Onboarding
        </span>
        <span aria-hidden="true" mix={valueStyles}>
          Step 3 of 4
        </span>
        <div aria-labelledby={stepsId} aria-valuetext="Step 3 of 4" mix={progress({ value: 3, min: 0, max: 4 })}>
          <div mix={progress.indicator()} />
        </div>
      </div>
      <div mix={labeledStyles}>
        <span id={paidId} mix={labelStyles}>
          Paid of €2,000.00
        </span>
        <span aria-hidden="true" mix={valueStyles}>
          {euros.format(1250)}
        </span>
        <div
          aria-labelledby={paidId}
          mix={progress({ value: 1250, max: 2000, format: { style: 'currency', currency: 'EUR' }, locale: 'en-IE' })}
        >
          <div mix={progress.indicator()} />
        </div>
      </div>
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
        <div key={file.name} role="listitem" mix={[item({ size: 'xs' }), fileStyles]}>
          <div mix={item.media({ variant: 'icon' })}>
            <FileIcon />
          </div>
          <div mix={item.content()}>
            <div mix={item.title()}>{file.name}</div>
          </div>
          <div mix={[item.content(), barColumn]}>
            <div aria-label={`Upload of ${file.name}`} mix={progress({ value: file.progress })}>
              <div mix={progress.indicator()} />
            </div>
          </div>
          <div mix={[item.actions(), remainingStyles]}>{file.remaining}</div>
        </div>
      ))}
    </div>
  )
}
