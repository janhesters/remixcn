// RemixCN Carousel examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// Carousel examples, after the demos on shadcn's Carousel page, in its
// order, and shadcn's carousel-example.tsx, with invented data. The
// buttons, keys and autoplay need the browser, so each example is a client
// entry. Without it, the slides still scroll natively.
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { ChevronLeftIcon, ChevronRightIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { carousel, onCarouselSelect } from '#remixcn/ui/carousel.tsx'
import type { CarouselMessages } from '#remixcn/ui/carousel.tsx'
import { card } from '#remixcn/ui/card.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: 'sm' | '2xl' | '3xl' | '4xl') => ({
  fontSize: `var(--text-${size})`,
  lineHeight: `var(--text-${size}--line-height)`,
})
const small = '(min-width: 40rem)'
const medium = '(min-width: 48rem)'
const large = '(min-width: 64rem)'
type PhoneWidth = '12rem' | '10rem'

// The buttons beside the slides reach 3rem past them on each side, and their
// focus outline 4px more. On a phone, they may reach into the 2.5rem the page
// leaves around an example, which takes an example 1.75rem wider than its
// slides. In less room, such as with large text, they move below the slides.
const inLessRoom = <Rules extends object>(phoneWidth: PhoneWidth, rules: Rules) =>
  phoneWidth === '12rem' ? { '@container (width < 13.75rem)': rules } : { '@container (width < 11.75rem)': rules }

const below = (side: 'insetInlineStart' | 'insetInlineEnd', phoneWidth: PhoneWidth) =>
  css(
    inLessRoom(phoneWidth, {
      '&[data-orientation="horizontal"]': {
        insetBlockStart: `calc(100% + ${space(2)})`,
        [side]: `calc(50% - ${space(9)})`,
        translate: 'none',
      },
    }),
  )

// Room beside the slides for the buttons, but never slides smaller than on a phone.
const besideButtons = (phoneWidth: PhoneWidth) => `max(${phoneWidth}, 100% - ${space(24)})`

// shadcn's w-full and max-w-* classes: the width on a phone, then on wider screens.
const width = (phoneWidth: PhoneWidth, sizes: Record<string, string>) =>
  css({
    width: besideButtons(phoneWidth),
    maxWidth: phoneWidth,
    marginInline: 'auto',
    ...Object.fromEntries(Object.entries(sizes).map(([query, maxWidth]) => [`@media ${query}`, { maxWidth }])),
    ...inLessRoom(phoneWidth, { width: '100%', marginBlockEnd: space(12) }),
  })

const styles = {
  frame: css({ containerType: 'inline-size' }),
  column: css({ paddingBlock: space(12), paddingInline: space(4) }),
  // max-w-[12rem] sm:max-w-xs
  carousel: width('12rem', { [small]: '20rem' }),
  // max-w-[12rem] sm:max-w-xs md:max-w-sm
  wide: width('12rem', { [small]: '20rem', [medium]: '24rem' }),
  // max-w-[10rem] sm:max-w-xs
  narrowCarousel: width('10rem', { [small]: '20rem' }),
  // w-full max-w-xs
  columnCarousel: css({ width: '100%', maxWidth: '20rem', marginInline: 'auto' }),
  previous: below('insetInlineStart', '12rem'),
  next: below('insetInlineEnd', '12rem'),
  narrowPrevious: below('insetInlineStart', '10rem'),
  narrowNext: below('insetInlineEnd', '10rem'),
  // shadcn's p-1 around each card.
  slide: css({ padding: space(1) }),
  // shadcn's CardContent: flex items-center justify-center p-6, and aspect-square for a square.
  content: css({ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: space(6) }),
  square: css({ aspectRatio: '1' }),
  // shadcn's m-px on the API demo's card, which has no p-1 around it.
  hairline: css({ margin: '1px' }),
  number: {
    '4xl': css({ ...text('4xl'), fontWeight: 600 }),
    '3xl': css({ ...text('3xl'), fontWeight: 600 }),
    '2xl': css({ ...text('2xl'), fontWeight: 600 }),
  },
  // basis-1/2 lg:basis-1/3: the custom property says how many slides fit the view.
  sizes: css({
    '--carousel-slides': '2',
    [`@media ${large}`]: { '--carousel-slides': '3' },
  }),
  // -ml-1 and pl-1, with basis-1/2 lg:basis-1/3.
  spacing: css({
    '--carousel-gap': space(1),
    '--carousel-slides': '2',
    [`@media ${large}`]: { '--carousel-slides': '3' },
  }),
  // -mt-1 h-[270px] and basis-1/2 pt-1 for a column: the margin hides 4px, so 266px show.
  vertical: css({ height: '16.625rem', '--carousel-slides': '2', '--carousel-gap': space(1) }),
  // mx-auto max-w-[10rem] sm:max-w-xs around the API demo's carousel and count.
  apiFrame: css({
    width: besideButtons('10rem'),
    maxWidth: '10rem',
    marginInline: 'auto',
    [`@media ${small}`]: { maxWidth: '20rem' },
    ...inLessRoom('10rem', { width: '100%' }),
  }),
  apiCarousel: css(inLessRoom('10rem', { marginBlockEnd: space(12) })),
  muted: css({
    ...text('sm'),
    margin: 0,
    paddingBlock: space(2),
    color: 'var(--muted-foreground)',
    textAlign: 'center',
  }),
  // In the slides' end corner, so the carousel stays as tall as shadcn's, which has no such button.
  toggle: css({ position: 'absolute', insetBlockEnd: space(3), insetInlineEnd: space(3) }),
  invoice: css({
    display: 'grid',
    gap: space(3),
    padding: space(5),
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-xl)',
    backgroundColor: 'var(--card)',
    color: 'var(--card-foreground)',
    '& h3': { ...text('sm'), margin: 0, fontWeight: 600 },
    '& p': { ...text('sm'), margin: 0, color: 'var(--muted-foreground)' },
    '& a': { ...text('sm'), color: 'var(--primary)', textUnderlineOffset: '0.2em', justifySelf: 'start' },
    '& label': { ...text('sm'), display: 'grid', gap: space(1.5), fontWeight: 500 },
    '& input': {
      ...text('sm'),
      minWidth: 0,
      height: space(9),
      paddingInline: space(2.5),
      border: '1px solid var(--input)',
      borderRadius: 'var(--radius-md)',
      backgroundColor: 'transparent',
      color: 'inherit',
      font: 'inherit',
    },
  }),
}

type NumberSize = keyof typeof styles.number

// shadcn's Card with a number in its content, in a p-1 slot unless the API demo's m-px replaces it.
function NumberCard(handle: Handle<{ label: string; size?: NumberSize; square?: boolean; inset?: boolean }>) {
  return () => {
    let { label, size = '4xl', square = true, inset = true } = handle.props
    let number = (
      <div mix={[card(), inset ? null : styles.hairline]}>
        <div mix={[card.content(), styles.content, square ? styles.square : null]}>
          <span mix={styles.number[size]}>{label}</span>
        </div>
      </div>
    )

    return inset ? <div mix={styles.slide}>{number}</div> : number
  }
}

const five = [1, 2, 3, 4, 5]
// shadcn's outline icon-sm buttons, round, beside the slides.
const arrow = button({ variant: 'outline', size: 'icon-sm' })

/** One slide at a time, with buttons outside it. shadcn's lead demo. */
export const CarouselBasic = clientEntry(import.meta.url, function CarouselBasic() {
  return () => (
    <div mix={styles.frame}>
      <carousel.Context>
        <div aria-label="Numbers" mix={[carousel.root(), styles.carousel]}>
          <div mix={carousel.content()}>
            {five.map((number) => (
              <div key={number} mix={carousel.item()}>
                <NumberCard label={String(number)} />
              </div>
            ))}
          </div>
          <button mix={[arrow, carousel.previous(), styles.previous]}>
            <ChevronLeftIcon />
          </button>
          <button mix={[arrow, carousel.next(), styles.next]}>
            <ChevronRightIcon />
          </button>
        </div>
      </carousel.Context>
    </div>
  )
})

/** Two slides in view, three on large screens, lined up at their start. */
export const CarouselSizes = clientEntry(import.meta.url, function CarouselSizes() {
  return () => (
    <div mix={styles.frame}>
      <carousel.Context align="start">
        <div aria-label="Numbers, several at a time" mix={[carousel.root(), styles.wide, styles.sizes]}>
          <div mix={carousel.content()}>
            {five.map((number) => (
              <div key={number} mix={carousel.item()}>
                <NumberCard label={String(number)} size="3xl" />
              </div>
            ))}
          </div>
          <button mix={[arrow, carousel.previous(), styles.previous]}>
            <ChevronLeftIcon />
          </button>
          <button mix={[arrow, carousel.next(), styles.next]}>
            <ChevronRightIcon />
          </button>
        </div>
      </carousel.Context>
    </div>
  )
})

/** A smaller gap between slides: --carousel-gap replaces shadcn's negative margin and padding. */
export const CarouselSpacing = clientEntry(import.meta.url, function CarouselSpacing() {
  return () => (
    <div mix={styles.frame}>
      <carousel.Context>
        <div aria-label="Numbers, close together" mix={[carousel.root(), styles.wide, styles.spacing]}>
          <div mix={carousel.content()}>
            {five.map((number) => (
              <div key={number} mix={carousel.item()}>
                <NumberCard label={String(number)} size="2xl" />
              </div>
            ))}
          </div>
          <button mix={[arrow, carousel.previous(), styles.previous]}>
            <ChevronLeftIcon />
          </button>
          <button mix={[arrow, carousel.next(), styles.next]}>
            <ChevronRightIcon />
          </button>
        </div>
      </carousel.Context>
    </div>
  )
})

/** A column that scrolls up and down: Up and Down move it, beside Left and Right. */
export const CarouselVertical = clientEntry(import.meta.url, function CarouselVertical() {
  return () => (
    <div mix={styles.column}>
      <carousel.Context orientation="vertical" align="start">
        <div aria-label="Numbers in a column" mix={[carousel.root(), styles.columnCarousel]}>
          <div mix={[carousel.content(), styles.vertical]}>
            {five.map((number) => (
              <div key={number} mix={carousel.item()}>
                <NumberCard label={String(number)} size="3xl" square={false} />
              </div>
            ))}
          </div>
          <button mix={[arrow, carousel.previous()]}>
            <ChevronLeftIcon />
          </button>
          <button mix={[arrow, carousel.next()]}>
            <ChevronRightIcon />
          </button>
        </div>
      </carousel.Context>
    </div>
  )
})

/** The select event: the count below follows the carousel. shadcn's API demo. */
export const CarouselWithApi = clientEntry(import.meta.url, function CarouselWithApi(handle: Handle) {
  let current = 0
  let count = five.length

  return () => (
    <div mix={styles.frame}>
      <div mix={styles.apiFrame}>
        <carousel.Context>
          <div
            aria-label="Numbers with a count"
            mix={[
              carousel.root(),
              styles.apiCarousel,
              onCarouselSelect((event) => {
                if (event.target !== event.currentTarget) return
                current = event.index
                count = event.snapCount
                void handle.update()
              }),
            ]}
          >
            <div mix={carousel.content()}>
              {five.map((number) => (
                <div key={number} mix={carousel.item()}>
                  <NumberCard label={String(number)} inset={false} />
                </div>
              ))}
            </div>
            <button mix={[arrow, carousel.previous(), styles.narrowPrevious]}>
              <ChevronLeftIcon />
            </button>
            <button mix={[arrow, carousel.next(), styles.narrowNext]}>
              <ChevronRightIcon />
            </button>
          </div>
        </carousel.Context>
        <p mix={styles.muted} data-carousel-count>
          Slide {current + 1} of {count}
        </p>
      </div>
    </div>
  )
})

/**
 * Rotates every two seconds, as shadcn's Autoplay plugin demo. It stops once
 * the mouse has been over it or a finger pressed it, and waits while focus is
 * inside, on a hidden page and with reduced motion. The toggle stops and
 * starts it.
 */
export const CarouselAutoplay = clientEntry(import.meta.url, function CarouselAutoplay() {
  return () => (
    <div mix={styles.frame}>
      <carousel.Context autoplay={{ delay: 2000 }}>
        <div aria-label="Numbers that rotate" mix={[carousel.root(), styles.narrowCarousel]}>
          <div mix={carousel.content()}>
            {five.map((number) => (
              <div key={number} mix={carousel.item()}>
                <NumberCard label={String(number)} />
              </div>
            ))}
          </div>
          <button mix={[arrow, carousel.previous(), styles.narrowPrevious]}>
            <ChevronLeftIcon />
          </button>
          <button mix={[arrow, carousel.next(), styles.narrowNext]}>
            <ChevronRightIcon />
          </button>
          <button mix={[arrow, carousel.autoplayToggle(), styles.toggle]} />
        </div>
      </carousel.Context>
    </div>
  )
})

const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩']
const arabic = (value: number) =>
  String(value)
    .split('')
    .map((digit) => arabicDigits[Number(digit)])
    .join('')

const arabicMessages: Partial<CarouselMessages> = {
  slide: (position, count) => `${arabic(position)} من ${arabic(count)}`,
  selected: (first, last, count) =>
    first === last
      ? `الشريحة ${arabic(first)} من ${arabic(count)}`
      : `الشرائح ${arabic(first)} إلى ${arabic(last)} من ${arabic(count)}`,
  previous: 'الشريحة السابقة',
  next: 'الشريحة التالية',
}
const hebrewMessages: Partial<CarouselMessages> = {
  slide: (position, count) => `${position} מתוך ${count}`,
  selected: (first, last, count) =>
    first === last ? `שקופית ${first} מתוך ${count}` : `שקופיות ${first} עד ${last} מתוך ${count}`,
  previous: 'השקופית הקודמת',
  next: 'השקופית הבאה',
}

/**
 * Right-to-left text: the carousel reads the direction from the page, so
 * slides start on the right, the buttons and the arrow keys swap, and the
 * chevrons mirror. shadcn's RTL demo, with labels in Arabic, Hebrew or
 * English, which reads left to right.
 */
export const CarouselRightToLeft = clientEntry(
  import.meta.url,
  function CarouselRightToLeft(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: { label: 'أرقام', messages: arabicMessages, digits: arabic },
      he: { label: 'מספרים', messages: hebrewMessages, digits: String },
      en: { label: 'Numbers', messages: {}, digits: String },
    }

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]

      return (
        <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={styles.frame}>
          <carousel.Context messages={text.messages}>
            <div aria-label={text.label} mix={[carousel.root(), styles.carousel]}>
              <div mix={carousel.content()}>
                {five.map((number) => (
                  <div key={number} mix={carousel.item()}>
                    <NumberCard label={text.digits(number)} />
                  </div>
                ))}
              </div>
              <button mix={[arrow, carousel.previous(), styles.previous]}>
                <ChevronLeftIcon />
              </button>
              <button mix={[arrow, carousel.next(), styles.next]}>
                <ChevronRightIcon />
              </button>
            </div>
          </carousel.Context>
        </div>
      )
    }
  },
)

/** From the last slide, Next goes back to the first, and Previous the other way. */
export const CarouselLoop = clientEntry(import.meta.url, function CarouselLoop() {
  return () => (
    <div mix={styles.frame}>
      <carousel.Context loop>
        <div aria-label="Numbers in a loop" mix={[carousel.root(), styles.carousel]}>
          <div mix={carousel.content()}>
            {five.map((number) => (
              <div key={number} mix={carousel.item()}>
                <NumberCard label={String(number)} />
              </div>
            ))}
          </div>
          <button mix={[arrow, carousel.previous(), styles.previous]}>
            <ChevronLeftIcon />
          </button>
          <button mix={[arrow, carousel.next(), styles.next]}>
            <ChevronRightIcon />
          </button>
        </div>
      </carousel.Context>
    </div>
  )
})

const invoices = [
  { number: 'INV-2041', customer: 'Acme Labs', amount: '€1,250.00', due: 'Due 12 November' },
  { number: 'INV-2042', customer: 'Northwind Studio', amount: '€480.00', due: 'Due 19 November' },
  { number: 'INV-2043', customer: 'Blue Fern Cafe', amount: '€92.50', due: 'Overdue since 2 November' },
]

/**
 * Slides with links and fields. The arrow keys stay with a field, a drag
 * never starts on one, and a link works as usual. Tab reaches every slide,
 * and the carousel scrolls the focused one into view.
 */
export const CarouselInvoices = clientEntry(import.meta.url, function CarouselInvoices() {
  return () => (
    <div mix={styles.frame}>
      <carousel.Context align="start">
        <div aria-label="Open invoices" mix={[carousel.root(), styles.wide]}>
          <div mix={carousel.content()}>
            {invoices.map((invoice) => (
              <div key={invoice.number} mix={carousel.item()}>
                <div mix={styles.slide}>
                  <article mix={styles.invoice}>
                    <h3>
                      {invoice.number} · {invoice.customer}
                    </h3>
                    <p>
                      {invoice.amount} · {invoice.due}
                    </p>
                    <label>
                      Reminder note
                      <input name={`note-${invoice.number}`} defaultValue="Friendly reminder" />
                    </label>
                    <a href={`#${invoice.number}`}>Open {invoice.number}</a>
                  </article>
                </div>
              </div>
            ))}
          </div>
          <button mix={[arrow, carousel.previous(), styles.previous]}>
            <ChevronLeftIcon />
          </button>
          <button mix={[arrow, carousel.next(), styles.next]}>
            <ChevronRightIcon />
          </button>
        </div>
      </carousel.Context>
    </div>
  )
})
