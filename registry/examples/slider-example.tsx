// RemixCN Slider examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { mergeStyles, transition } from '#remixcn/lib/styles.ts'
import { onSliderChange, slider } from '#remixcn/ui/slider.tsx'

// Every example is a client entry: the slider's parts run in the browser
// inside it. Before they run, each thumb is a native range input that moves
// and submits on its own.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const smallText = { fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)' }

// shadcn's examples center a slider at most 20rem wide (max-w-xs).
const narrow = { width: '100%', maxWidth: '20rem', marginInline: 'auto' }
const narrowStyles = css(narrow)
const stackStyles = css({ ...narrow, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(3) })
const headingRowStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: space(2),
})
const labelStyles = css({ ...smallText, fontWeight: 500 })
const valueStyles = css({ ...smallText, color: 'var(--muted-foreground)', fontVariantNumeric: 'tabular-nums' })
const verticalRowStyles = css({
  ...narrow,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  // shadcn's gap-6 sits between 4px tracks. Each slider here is a 24px press
  // band around its track, so a 4px gap keeps the tracks as far apart.
  gap: space(1),
  height: space(40),
})
const formStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4), margin: 0 })
const fieldsetStyles = css({ display: 'grid', gap: space(3), minWidth: 0, margin: 0, padding: 0, border: 0 })
const legendStyles = css({ ...smallText, padding: 0, fontWeight: 500 })
const actionsStyles = css({ display: 'flex', flexWrap: 'wrap', gap: space(2) })
// The form draws plain native buttons, so the examples need only Slider.
const buttonStyles = css(
  mergeStyles(
    {
      ...smallText,
      minHeight: space(9),
      paddingInline: space(3),
      border: '1px solid var(--input)',
      borderRadius: 'var(--radius-md)',
      backgroundColor: 'var(--background)',
      fontWeight: 500,
      cursor: 'pointer',
      '&:hover': { backgroundColor: 'var(--muted)' },
    },
    transition('background-color'),
  ),
)

/** One thumb from 0 to 100. */
export const SliderBasic = clientEntry(import.meta.url, function SliderBasic() {
  return () => (
    <div mix={narrowStyles}>
      <slider.Context defaultValue={75} max={100} step={1}>
        <div mix={slider.root()}>
          <div mix={slider.track()}>
            <div mix={slider.range()} />
          </div>
          <input type="range" aria-label="Volume" mix={slider.thumb()} />
        </div>
      </slider.Context>
    </div>
  )
})

/** Two thumbs, each with its own name. */
export const SliderRange = clientEntry(import.meta.url, function SliderRange() {
  return () => (
    <div mix={narrowStyles}>
      <slider.Context defaultValue={[25, 50]} max={100} step={5}>
        <div aria-label="Price range" mix={slider.root()}>
          <div mix={slider.track()}>
            <div mix={slider.range()} />
          </div>
          <input type="range" aria-label="Minimum price" mix={slider.thumb(0)} />
          <input type="range" aria-label="Maximum price" mix={slider.thumb(1)} />
        </div>
      </slider.Context>
    </div>
  )
})

const deliveries = ['First delivery', 'Second delivery', 'Last delivery']

/** Three thumbs on one track. A thumb dragged into another pushes it along. */
export const SliderMultiple = clientEntry(import.meta.url, function SliderMultiple() {
  return () => (
    <div mix={narrowStyles}>
      <slider.Context defaultValue={[10, 20, 70]} max={100} step={10}>
        <div aria-label="Delivery windows" mix={slider.root()}>
          <div mix={slider.track()}>
            <div mix={slider.range()} />
          </div>
          {deliveries.map((label, index) => (
            <input key={label} type="range" aria-label={label} mix={slider.thumb(index)} />
          ))}
        </div>
      </slider.Context>
    </div>
  )
})

/** Two vertical sliders. Their row sets the height. */
export const SliderVertical = clientEntry(import.meta.url, function SliderVertical() {
  return () => (
    <div mix={verticalRowStyles}>
      {[
        { label: 'Bass', value: 50 },
        { label: 'Treble', value: 25 },
      ].map(({ label, value }) => (
        <slider.Context key={label} defaultValue={[value]} max={100} step={1} orientation="vertical">
          <div mix={slider.root()}>
            <div mix={slider.track()}>
              <div mix={slider.range()} />
            </div>
            <input type="range" aria-label={label} mix={slider.thumb()} />
          </div>
        </slider.Context>
      ))}
    </div>
  )
})

/** A disabled slider leaves its form value out. */
export const SliderDisabled = clientEntry(import.meta.url, function SliderDisabled() {
  return () => (
    <div mix={narrowStyles}>
      <slider.Context defaultValue={[50]} max={100} step={1} disabled>
        <div mix={slider.root()}>
          <div mix={slider.track()}>
            <div mix={slider.range()} />
          </div>
          <input type="range" aria-label="Volume" mix={slider.thumb()} />
        </div>
      </slider.Context>
    </div>
  )
})

/** Right-to-left text puts min on the right. The arrows follow the direction. */
export const SliderRtl = clientEntry(
  import.meta.url,
  function SliderRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        volume: 'مستوى الصوت',
      },
      he: {
        volume: 'עוצמת הקול',
      },
      en: {
        volume: 'Volume',
      },
    }

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]

      return (
        <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={narrowStyles}>
          <slider.Context defaultValue={[75]} max={100} step={1}>
            <div mix={slider.root()}>
              <div mix={slider.track()}>
                <div mix={slider.range()} />
              </div>
              <input type="range" aria-label={text.volume} mix={slider.thumb()} />
            </div>
          </slider.Context>
        </div>
      )
    }
  },
)

/**
 * A controlled range. The client entry keeps the value and renders each
 * change, so the text beside the label follows the thumbs.
 */
export const SliderControlled = clientEntry(import.meta.url, function SliderControlled(handle: Handle) {
  let value = [0.3, 0.7]

  return () => (
    <div mix={stackStyles}>
      <div mix={headingRowStyles}>
        <span id="slider-demo-temperature" mix={labelStyles}>
          Temperature
        </span>
        <span mix={valueStyles} data-value="temperature">
          {value.join(', ')}
        </span>
      </div>
      <slider.Context value={value} min={0} max={1} step={0.1}>
        <div
          aria-labelledby="slider-demo-temperature"
          mix={[
            slider.root(),
            onSliderChange((event) => {
              value = [...event.values]
              handle.update()
            }),
          ]}
        >
          <div mix={slider.track()}>
            <div mix={slider.range()} />
          </div>
          <input type="range" aria-label="Lowest temperature" mix={slider.thumb(0)} />
          <input type="range" aria-label="Highest temperature" mix={slider.thumb(1)} />
        </div>
      </slider.Context>
    </div>
  )
})

/**
 * A price filter in a form. Each thumb submits its own value under one name,
 * from the lowest to the highest, and Reset returns both thumbs to their
 * default values. Screen readers hear the values in dollars.
 */
export const SliderPriceForm = clientEntry(
  import.meta.url,
  function SliderPriceForm(handle: Handle<{ action: string; defaultValue?: number[] }>) {
    let range = handle.props.defaultValue ?? [200, 800]

    return () => (
      <form
        action={handle.props.action}
        method="get"
        mix={[
          formStyles,
          onSliderChange((event) => {
            range = [...event.values]
            handle.update()
          }),
        ]}
      >
        <fieldset mix={fieldsetStyles}>
          <legend mix={legendStyles}>Price range</legend>
          <p mix={valueStyles} id="price-range-summary" data-value="price">
            Set your budget range (${range[0]} – ${range[1]}).
          </p>
          <slider.Context
            defaultValue={handle.props.defaultValue ?? [200, 800]}
            max={1000}
            step={10}
            minStepsBetweenValues={5}
            format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
            locale="en-US"
          >
            <div mix={slider.root()}>
              <div mix={slider.track()}>
                <div mix={slider.range()} />
              </div>
              <input
                type="range"
                name="price"
                aria-label="Minimum price"
                aria-describedby="price-range-summary"
                mix={slider.thumb(0)}
              />
              <input
                type="range"
                name="price"
                aria-label="Maximum price"
                aria-describedby="price-range-summary"
                mix={slider.thumb(1)}
              />
            </div>
          </slider.Context>
        </fieldset>
        <div mix={actionsStyles}>
          <button type="submit" mix={buttonStyles}>
            Apply
          </button>
          <button type="reset" mix={buttonStyles}>
            Reset
          </button>
        </div>
      </form>
    )
  },
)
