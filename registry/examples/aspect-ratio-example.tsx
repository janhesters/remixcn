// RemixCN Aspect Ratio examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { aspectRatio } from '#remixcn/ui/aspect-ratio.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const rowStyles = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 7rem), 1fr))',
  alignItems: 'start',
  gap: space(4),
})
const frameStyles = css({ overflow: 'hidden', borderRadius: 'var(--radius-lg)', backgroundColor: 'var(--muted)' })
const fillStyles = css({ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' })
const captionStyles = css({
  margin: 0,
  marginBlockStart: space(2),
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})

// An invented chart, drawn inline, so the example loads no image file.
const chart = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><rect width="160" height="90" fill="#e5e5e5"/><path d="M0 70 30 55 60 62 90 35 120 42 160 15V90H0Z" fill="#737373"/><path d="M0 70 30 55 60 62 90 35 120 42 160 15" fill="none" stroke="#171717" stroke-width="3"/></svg>',
)}`

// A made-up photo, a soft light gray gradient drawn inline, as light as shadcn's grayscale avatar, so the examples load no image file.
const photo = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d6d6d6"/><stop offset="0.5" stop-color="#cccccc"/><stop offset="1" stop-color="#c2c2c2"/></linearGradient></defs><rect width="120" height="120" fill="url(#g)"/></svg>',
)}`
// shadcn's rounded-lg bg-muted box and a grayscale photo, dimmed to a fifth in the dark theme.
const photoFrameStyles = css({
  borderRadius: 'var(--radius-lg)',
  backgroundColor: 'var(--muted)',
  '&::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    borderRadius: 'inherit',
    backgroundColor: 'light-dark(transparent, rgb(0 0 0 / 0.8))',
    pointerEvents: 'none',
  },
})
const photoStyles = css({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  borderRadius: 'inherit',
  objectFit: 'cover',
  filter: 'grayscale(1)',
})
const centered = (maxWidth: string) => css({ width: '100%', maxWidth, marginInline: 'auto' })
const wideStyles = centered('24rem')
const squareStyles = centered('12rem')
const portraitStyles = centered('10rem')
const figureStyles = css({ width: '100%', maxWidth: '24rem', margin: 0, marginInline: 'auto' })
const centeredCaptionStyles = css({
  margin: 0,
  marginBlockStart: space(2),
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  textAlign: 'center',
})

/** A 16:9 photo, as wide as its container up to 24rem. */
export function AspectRatioDemo() {
  return () => (
    <div mix={[aspectRatio(16 / 9), wideStyles, photoFrameStyles]}>
      <img src={photo} alt="Photo" mix={photoStyles} />
    </div>
  )
}

/** A square, 1:1, up to 12rem wide. */
export function AspectRatioSquare() {
  return () => (
    <div mix={[aspectRatio(1), squareStyles, photoFrameStyles]}>
      <img src={photo} alt="Photo" mix={photoStyles} />
    </div>
  )
}

/** A portrait, 9:16, up to 10rem wide. */
export function AspectRatioPortrait() {
  return () => (
    <div mix={[aspectRatio(9 / 16), portraitStyles, photoFrameStyles]}>
      <img src={photo} alt="Photo" mix={photoStyles} />
    </div>
  )
}

/** Arabic, right to left, with a caption under the photo. */
export function AspectRatioRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: {
      photo: 'صورة',
      caption: 'منظر طبيعي جميل',
    },
    he: {
      photo: 'תמונה',
      caption: 'נוף יפה',
    },
    en: {
      photo: 'Photo',
      caption: 'Beautiful landscape',
    },
  }

  return () => {
    let { language = 'ar' } = handle.props
    let text = translations[language]

    return (
      <figure dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={figureStyles}>
        <div mix={[aspectRatio(16 / 9), photoFrameStyles]}>
          <img src={photo} alt={text.photo} mix={photoStyles} />
        </div>
        <figcaption mix={centeredCaptionStyles}>{text.caption}</figcaption>
      </figure>
    )
  }
}

/** The common ratios. Each box takes its shape before the image loads. */
export function AspectRatioRatios() {
  let ratios = [
    { label: '16:9', ratio: 16 / 9 },
    { label: '1:1', ratio: 1 },
    { label: '9:16', ratio: 9 / 16 },
    { label: '21:9', ratio: 21 / 9 },
  ]

  return () => (
    <div mix={rowStyles}>
      {ratios.map(({ label, ratio }) => (
        <figure key={label} style={{ margin: 0 }}>
          <div mix={[aspectRatio(ratio), frameStyles]}>
            <img src={chart} alt={`Revenue chart in ${label}`} mix={fillStyles} />
          </div>
          <figcaption mix={captionStyles}>{label}</figcaption>
        </figure>
      ))}
    </div>
  )
}

/** A video frame keeps its 16:9 shape at every width. */
export function AspectRatioVideo() {
  return () => (
    <div mix={[aspectRatio(16 / 9), frameStyles]}>
      <img src={chart} alt="Monthly revenue, rising from January to June" mix={fillStyles} />
    </div>
  )
}
