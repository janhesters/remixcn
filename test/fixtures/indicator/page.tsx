// Plain hosts with indicator() from styles.ts: native controls with
// `appearance: none` and aria-hidden spans beside them, each drawing its mark
// in its own ::after. The page has no script, so the marks show as the
// server renders them. The hosts draw no box of their own, so every painted
// pixel inside one is its mark.
import { css } from 'remix/component'

import { indicator, mergeStyles } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'

const host: Styles = {
  appearance: 'none',
  display: 'inline-block',
  verticalAlign: 'middle',
  margin: 0,
  padding: 0,
  border: 0,
  width: '1.5rem',
  height: '1.5rem',
  backgroundColor: 'transparent',
  color: 'var(--foreground)',
}

const checkbox = css(
  mergeStyles(host, indicator('check', { when: '&:checked' }), indicator('minus', { when: '&:indeterminate' })),
)
const radio = css(mergeStyles(host, indicator('dot', { when: '&:checked' })))
const toggle = css(mergeStyles(host, { width: '3rem' }, indicator('thumb', { when: '&:checked' })))
const sibling = css(
  mergeStyles(
    host,
    indicator('check', { when: ':where(input:checked) ~ &' }),
    indicator('minus', { when: '&[data-state="mixed"]' }),
  ),
)
const chevron = css(
  mergeStyles(host, { width: '6rem' }, indicator('chevron', { when: '&[data-open]', place: { inlineEnd: '0.5rem' } })),
)
const onward = css(mergeStyles(host, indicator('chevron', { points: 'inline-end' })))
const back = css(
  mergeStyles(
    host,
    { width: '6rem' },
    indicator('chevron', { points: 'inline-start', place: { inlineStart: '0.5rem' } }),
  ),
)
const hidden = css({ position: 'absolute', opacity: 0, pointerEvents: 'none', width: '1px', height: '1px', margin: 0 })
const row = css({ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0, padding: '0.5rem' })
const fieldset = css({ border: 0, margin: 0, padding: 0 })

export function IndicatorPage(handle: { props: { stylesheets: string[] } }) {
  return () => (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Indicators</title>
        {handle.props.stylesheets.map((href) => (
          <link rel="stylesheet" href={href} />
        ))}
      </head>
      <body>
        <main>
          <h1>Indicators</h1>
          <form method="post" action="/echo">
            <p mix={row}>
              <input id="paid" type="checkbox" name="paid" data-host="check-off" mix={checkbox} />
              <label for="paid">Paid</label>
            </p>
            <p mix={row}>
              <input id="sent" type="checkbox" name="sent" checked data-host="check-on" mix={checkbox} />
              <label for="sent">Sent</label>
            </p>
            <p mix={row}>
              <input id="some" type="checkbox" name="some" checked data-host="check-mixed" mix={checkbox} />
              <label for="some">Some invoices</label>
            </p>
            <fieldset mix={fieldset}>
              <legend>Delivery</legend>
              <p mix={row}>
                <input id="email" type="radio" name="delivery" value="email" data-host="dot-off" mix={radio} />
                <label for="email">Email</label>
              </p>
              <p mix={row}>
                <input id="post" type="radio" name="delivery" value="post" checked data-host="dot-on" mix={radio} />
                <label for="post">Post</label>
              </p>
            </fieldset>
            <p mix={row}>
              <input id="reminders" type="checkbox" role="switch" name="reminders" data-host="thumb-off" mix={toggle} />
              <label for="reminders">Reminders</label>
            </p>
            <p mix={row}>
              <input
                id="digest"
                type="checkbox"
                role="switch"
                name="digest"
                checked
                data-host="thumb-on"
                mix={toggle}
              />
              <label for="digest">Digest</label>
            </p>
            <p mix={row} dir="rtl">
              <input
                id="arabic"
                type="checkbox"
                role="switch"
                name="arabic"
                checked
                data-host="thumb-rtl"
                mix={toggle}
              />
              <label for="arabic">تذكير</label>
            </p>
            <p mix={row}>
              <label>
                <input type="checkbox" name="archived" mix={hidden} />
                <span aria-hidden="true" data-host="sibling-off" mix={sibling} />
                Archived
              </label>
            </p>
            <p mix={row}>
              <label>
                <input type="checkbox" name="pinned" checked mix={hidden} />
                <span aria-hidden="true" data-host="sibling-on" mix={sibling} />
                Pinned
              </label>
            </p>
            <p mix={row}>
              <span aria-hidden="true" data-host="sibling-mixed" data-state="mixed" mix={sibling} />
              Partly paid
            </p>
            <p mix={row}>
              <span aria-hidden="true" data-host="chevron-closed" mix={chevron} />
              Closed
            </p>
            <p mix={row}>
              <span aria-hidden="true" data-host="chevron-open" data-open="" mix={chevron} />
              Open
            </p>
            <p mix={row}>
              <span aria-hidden="true" data-host="chevron-onward" mix={onward} />
              Onward
            </p>
            <p mix={row} dir="rtl" lang="ar">
              <span aria-hidden="true" data-host="chevron-onward-rtl" mix={onward} />
              التالي
            </p>
            <p mix={row}>
              <span aria-hidden="true" data-host="chevron-back" mix={back} />
              Back
            </p>
            <button type="submit">Save</button>
          </form>
        </main>
      </body>
    </html>
  )
}
