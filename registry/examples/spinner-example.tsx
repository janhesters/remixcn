// RemixCN Spinner examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle, Props } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { keptRadius } from '#remixcn/lib/styles.ts'
import { badge } from '#remixcn/ui/badge.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { empty } from '#remixcn/ui/empty.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'
import { item } from '#remixcn/ui/item.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(4) })
const sizes = [
  { name: 'small', style: css({ width: space(3), height: space(3) }) },
  { name: 'default', style: css({ width: space(4), height: space(4) }) },
  { name: 'large', style: css({ width: space(6), height: space(6) }) },
  { name: 'extra large', style: css({ width: space(8), height: space(8) }) },
]
const sizesStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(6) })
const fieldStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: space(2),
  width: 'min(100%, 20rem)',
  paddingInline: space(2.5),
  border: '1px solid var(--input)',
  borderRadius: 'var(--radius-md)',
  '&:has(input:focus-visible)': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
  '& input': {
    flex: '1 1 0%',
    width: '100%',
    minWidth: 0,
    minHeight: space(9),
    border: 0,
    background: 'none',
    outline: 'none',
  },
  '& svg': { color: 'var(--muted-foreground)' },
})

const paymentStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(4),
  width: 'min(100%, 20rem)',
  marginInline: 'auto',
})
const paymentItemStyles = css({ borderRadius: keptRadius('md', 'calc(var(--radius-lg) * 1.6)') })
const clampStyles = css({
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  '--line-clamp': '1',
  WebkitLineClamp: 'var(--line-clamp)',
  overflow: 'hidden',
})
const amountContentStyles = css({ flex: 'none', justifyContent: 'flex-end' })
const amountStyles = css({
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  fontVariantNumeric: 'tabular-nums',
})

/** The payment row the demos share: a spinner, what it does and the amount. */
function PendingPayment(
  handle: Handle<{ title: string; amount: string; dir?: 'ltr' | 'rtl'; lang?: string; loading?: string }>,
) {
  return () => {
    let { title, amount, dir, lang, loading } = handle.props

    return (
      <div dir={dir} lang={lang} mix={paymentStyles}>
        <div mix={[item({ variant: 'muted' }), paymentItemStyles]}>
          <div mix={item.media()}>
            <Spinner label={loading} />
          </div>
          <div mix={item.content()}>
            <div mix={[item.title(), clampStyles]}>{title}</div>
          </div>
          <div mix={[item.content(), amountContentStyles]}>
            <span mix={amountStyles}>{amount}</span>
          </div>
        </div>
      </div>
    )
  }
}

/** A spinner in a muted item while a payment processes. Its status names it "Loading". */
export function SpinnerDemo() {
  return () => <PendingPayment title="Processing payment..." amount="$100.00" />
}

function RaysIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 2v4" />
      <path d="m16.2 7.8 2.9-2.9" />
      <path d="M18 12h4" />
      <path d="m16.2 16.2 2.9 2.9" />
      <path d="M12 18v4" />
      <path d="m4.9 19.1 2.9-2.9" />
      <path d="M2 12h4" />
      <path d="m4.9 4.9 2.9 2.9" />
    </Icon>
  )
}

const customRule = css({
  display: 'inline-flex',
  width: space(4),
  height: space(4),
  animation: 'remixcn-spinner-rays 1s linear infinite',
  '@keyframes remixcn-spinner-rays': { to: { transform: 'rotate(360deg)' } },
  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
  '& svg': { width: '100%', height: '100%' },
})

/** Your own spinner: another icon, with the status role, its name and the turn. */
function CustomSpinner(handle: Handle<Props<'span'>>) {
  return () => {
    let { mix, ...props } = handle.props

    return (
      <span role="status" aria-label="Loading" {...props} mix={[customRule, mix]}>
        <RaysIcon />
      </span>
    )
  }
}

/** Swap the ring for your own icon: keep the status role, a name and the turn. */
export function SpinnerCustom() {
  return () => (
    <div mix={sizesStyles}>
      <CustomSpinner />
    </div>
  )
}

/** Named spinners at four sizes. Size one with a css() you pass with mix. */
export function SpinnerSizes() {
  return () => (
    <div mix={sizesStyles}>
      {sizes.map(({ name, style }) => (
        <Spinner key={name} label={`Loading, ${name}`} mix={style} />
      ))}
    </div>
  )
}

const buttonsStyles = css({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: space(4) })

/** In a button, the spinner is decorative: the button's text says what is pending. */
export function SpinnerInButtons() {
  return () => (
    <div mix={buttonsStyles}>
      <button disabled mix={button({ size: 'sm' })}>
        <Spinner decorative data-icon="inline-start" />
        Loading...
      </button>
      <button disabled mix={button({ variant: 'outline', size: 'sm' })}>
        <Spinner decorative data-icon="inline-start" />
        Please wait
      </button>
      <button disabled mix={button({ variant: 'secondary', size: 'sm' })}>
        <Spinner decorative data-icon="inline-start" />
        Processing
      </button>
    </div>
  )
}

/** In a badge, next to the text that says what is pending. */
export function SpinnerInBadges() {
  return () => (
    <div mix={rowStyles}>
      <span mix={badge()}>
        <Spinner decorative data-icon="inline-start" />
        Syncing
      </span>
      <span mix={badge({ variant: 'secondary' })}>
        <Spinner decorative data-icon="inline-start" />
        Updating
      </span>
      <span mix={badge({ variant: 'outline' })}>
        <Spinner decorative data-icon="inline-start" />
        Processing
      </span>
    </div>
  )
}

function ArrowUpIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m5 12 7-7 7 7" />
      <path d="M12 19V5" />
    </Icon>
  )
}

const groupsStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(4),
  width: 'min(100%, 28rem)',
  marginInline: 'auto',
})
const sendStyles = css({ marginInlineStart: 'auto' })

/** In an input group, beside a field that waits: a named spinner, and one beside text that says the same. */
export function SpinnerInputGroup() {
  return () => (
    <div mix={groupsStyles}>
      <div mix={inputGroup()}>
        <input placeholder="Send a message..." aria-label="Message" disabled mix={inputGroup.control()} />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <Spinner />
        </div>
      </div>
      <div mix={inputGroup()}>
        <textarea placeholder="Send a message..." aria-label="Message" disabled mix={inputGroup.control()} />
        <div mix={inputGroup.addon({ align: 'block-end' })}>
          <Spinner decorative /> Validating...
          <button mix={[inputGroup.button({ variant: 'default' }), sendStyles]}>
            <ArrowUpIcon label="Send" />
          </button>
        </div>
      </div>
    </div>
  )
}

const fullStyles = css({ width: '100%' })

/** In an empty state's media, while a request processes. */
export function SpinnerEmpty() {
  return () => (
    <div mix={[empty(), fullStyles]}>
      <div mix={empty.header()}>
        <div mix={empty.media({ variant: 'icon' })}>
          <Spinner />
        </div>
        <div mix={empty.title()}>Processing your request</div>
        <div mix={empty.description()}>Please wait while we process your request. Do not refresh the page.</div>
      </div>
      <div mix={empty.content()}>
        <button mix={button({ variant: 'outline', size: 'sm' })}>Cancel</button>
      </div>
    </div>
  )
}

/** The demo in Arabic, right to left. */
export function SpinnerRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: {
      title: 'جاري معالجة الدفع...',
      amount: '١٠٠.٠٠ دولار',
      loading: 'جارٍ التحميل',
    },
    he: {
      title: 'מעבד תשלום...',
      amount: '$100.00',
      loading: 'טוען',
    },
    en: {
      title: 'Processing payment...',
      amount: '$100.00',
      loading: 'Loading',
    },
  }

  return () => {
    let { language = 'ar' } = handle.props
    let text = translations[language]

    return (
      <PendingPayment
        title={text.title}
        amount={text.amount}
        dir={language === 'en' ? 'ltr' : 'rtl'}
        lang={language}
        loading={text.loading}
      />
    )
  }
}

/** In a search field, a named spinner says that results load. */
export function SpinnerInField(handle: Handle) {
  return () => (
    <label mix={fieldStyles}>
      <input id={`${handle.id}-search`} type="search" name="q" aria-label="Search customers" defaultValue="Acme" />
      <Spinner label="Searching customers" />
    </label>
  )
}
