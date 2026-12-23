// RemixCN Skeleton examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { avatar } from '#remixcn/ui/avatar.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { card } from '#remixcn/ui/card.tsx'
import { skeleton } from '#remixcn/ui/skeleton.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4) })
const rowStyles = css({ display: 'flex', alignItems: 'center', gap: space(4) })
const linesStyles = css({ display: 'grid', flex: '1 1 0%', gap: space(2) })
const hiddenStyles = css(visuallyHidden)
const line = (width: string, height = space(4)) => css({ width, height })
const circle = (size: number) => css({ width: space(size), height: space(size), flexShrink: 0, borderRadius: '9999px' })
const nameStyles = css({ margin: 0, fontWeight: 500 })
const mutedStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})

/**
 * Marks a region that loads: aria-busy while it loads, and a visually
 * hidden status that says what loads, and optionally that it's done. The
 * status sits outside the busy region, since assistive technology may hold
 * back changes inside a busy one. The skeleton shapes are hidden from
 * assistive technology.
 */
export function Loading(
  handle: Handle<{ label: string; done?: string; busy?: boolean; lang?: string; children?: RemixNode }>,
) {
  return () => {
    let { label, done = '', busy = true, lang, children } = handle.props

    return (
      <div lang={lang}>
        <p role="status" mix={hiddenStyles}>
          {busy ? label : done}
        </p>
        <div aria-busy={busy ? 'true' : 'false'}>{children}</div>
      </div>
    )
  }
}

const narrowStyles = (width: string) => css({ width: `min(100%, ${width})`, marginInline: 'auto' })
const profileRowStyles = (avatar: number, lines: string) =>
  css({
    display: 'flex',
    alignItems: 'center',
    gap: space(4),
    width: `min(100%, calc(${space(avatar)} + ${space(4)} + ${lines}))`,
    marginInline: 'auto',
  })
const profileLinesStyles = css({ display: 'grid', flex: '1 1 0%', gap: space(2), minWidth: 0 })
const columnStyles = (gap: number) => css({ display: 'flex', flexDirection: 'column', gap: space(gap) })

/** The avatar and two lines of the demo, in either direction. */
function ProfileSkeleton(handle: Handle<{ dir?: 'ltr' | 'rtl' }>) {
  return () => (
    <div dir={handle.props.dir} mix={profileRowStyles(12, '250px')}>
      <div aria-hidden="true" mix={[skeleton(), circle(12)]} />
      <div mix={profileLinesStyles}>
        <div aria-hidden="true" mix={[skeleton(), line('100%')]} />
        <div aria-hidden="true" mix={[skeleton(), line('80%')]} />
      </div>
    </div>
  )
}

/** A round avatar and two lines of text while a profile loads. */
export function SkeletonDemo() {
  return () => (
    <Loading label="Loading the profile">
      <ProfileSkeleton />
    </Loading>
  )
}

/** A person's avatar and name while they load. */
export function SkeletonAvatar() {
  return () => (
    <Loading label="Loading the account owner">
      <div mix={profileRowStyles(10, '150px')}>
        <div aria-hidden="true" mix={[skeleton(), circle(10)]} />
        <div mix={profileLinesStyles}>
          <div aria-hidden="true" mix={[skeleton(), line('100%')]} />
          <div aria-hidden="true" mix={[skeleton(), line('66.667%')]} />
        </div>
      </div>
    </Loading>
  )
}

const coverStyles = css({ width: '100%', aspectRatio: '16 / 9' })

/** A card while it loads: two lines in the header and an image in the content. */
export function SkeletonCard() {
  return () => (
    <Loading label="Loading the card">
      <div mix={[card(), narrowStyles('20rem')]}>
        <div mix={card.header()}>
          <div aria-hidden="true" mix={[skeleton(), line('66.667%')]} />
          <div aria-hidden="true" mix={[skeleton(), line('50%')]} />
        </div>
        <div mix={card.content()}>
          <div aria-hidden="true" mix={[skeleton(), coverStyles]} />
        </div>
      </div>
    </Loading>
  )
}

/** Lines of text while a paragraph loads, the last one shorter. */
export function SkeletonText() {
  return () => (
    <Loading label="Loading the notes">
      <div mix={[columnStyles(2), narrowStyles('20rem')]}>
        <div aria-hidden="true" mix={[skeleton(), line('100%')]} />
        <div aria-hidden="true" mix={[skeleton(), line('100%')]} />
        <div aria-hidden="true" mix={[skeleton(), line('75%')]} />
      </div>
    </Loading>
  )
}

/** Labels, fields and a button while a form loads. */
export function SkeletonForm() {
  return () => (
    <Loading label="Loading the form">
      <div mix={[columnStyles(7), narrowStyles('20rem')]}>
        <div mix={columnStyles(3)}>
          <div aria-hidden="true" mix={[skeleton(), line(space(20))]} />
          <div aria-hidden="true" mix={[skeleton(), line('100%', space(8))]} />
        </div>
        <div mix={columnStyles(3)}>
          <div aria-hidden="true" mix={[skeleton(), line(space(24))]} />
          <div aria-hidden="true" mix={[skeleton(), line('100%', space(8))]} />
        </div>
        <div aria-hidden="true" mix={[skeleton(), line(space(24), space(8))]} />
      </div>
    </Loading>
  )
}

const tableRowStyles = css({ display: 'flex', gap: space(4) })
const growStyles = css({ flex: '1 1 0%', height: space(4) })

/** Five rows of three cells while a table loads. */
export function SkeletonTable() {
  return () => (
    <Loading label="Loading the table">
      <div mix={[columnStyles(2), narrowStyles('24rem')]}>
        {[0, 1, 2, 3, 4].map((row) => (
          <div key={row} mix={tableRowStyles}>
            <div aria-hidden="true" mix={[skeleton(), growStyles]} />
            <div aria-hidden="true" mix={[skeleton(), line(space(24))]} />
            <div aria-hidden="true" mix={[skeleton(), line(space(20))]} />
          </div>
        ))}
      </div>
    </Loading>
  )
}

/** The demo right to left: the avatar starts on the right. */
export function SkeletonRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: {
      loading: 'جارٍ تحميل الملف الشخصي',
    },
    he: {
      loading: 'טוען את הפרופיל',
    },
    en: {
      loading: 'Loading the profile',
    },
  }

  return () => {
    let { language = 'ar' } = handle.props
    let text = translations[language]

    return (
      <Loading label={text.loading} lang={language}>
        <ProfileSkeleton dir={language === 'en' ? 'ltr' : 'rtl'} />
      </Loading>
    )
  }
}

/**
 * Loads on demand: the skeleton holds the place, the status says what loads
 * and when it's done, and the content replaces the skeleton. The duration is
 * invented.
 */
export const SkeletonReload = clientEntry(
  import.meta.url,
  function SkeletonReload(handle: Handle<{ duration?: number }>) {
    let loading = false
    let reloaded = false

    return () => (
      <div mix={stackStyles}>
        <Loading label="Loading the account owner" done={reloaded ? 'Account owner loaded' : ''} busy={loading}>
          {loading ? (
            <div mix={rowStyles}>
              <div aria-hidden="true" mix={[skeleton(), circle(10)]} />
              <div mix={linesStyles}>
                <div aria-hidden="true" mix={[skeleton(), line('min(100%, 9rem)')]} />
                <div aria-hidden="true" mix={[skeleton(), line('min(100%, 6rem)')]} />
              </div>
            </div>
          ) : (
            <div mix={rowStyles}>
              <span mix={avatar({ size: 'lg' })}>
                <span mix={avatar.fallback()}>GH</span>
              </span>
              <div>
                <p mix={nameStyles}>Grace Hopper</p>
                <p mix={mutedStyles}>Account owner</p>
              </div>
            </div>
          )}
        </Loading>
        <div>
          <button
            disabled={loading}
            mix={[
              button({ variant: 'outline', size: 'sm', focusableWhenDisabled: true }),
              on('click', async (_event, signal) => {
                loading = true
                await handle.update()
                await new Promise((resolve) => setTimeout(resolve, handle.props.duration ?? 1500))
                if (signal.aborted) return
                loading = false
                reloaded = true
                void handle.update()
              }),
            ]}
          >
            Reload
          </button>
        </div>
      </div>
    )
  },
)
