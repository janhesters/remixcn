import { css } from 'remix/component'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import {
  disabledField,
  disabledState,
  focusRing,
  invalidState,
  mergeStyles,
  popupMotion,
  popupTransition,
  scrollFade,
  shimmer,
  transition,
  visuallyHidden,
} from './styles.ts'

describe('mergeStyles', () => {
  it('merges nested selectors and lets later declarations win', () => {
    let merged = mergeStyles(
      { color: 'black', '&:hover': { color: 'gray', borderColor: 'gray' } },
      { '&:hover': { color: 'white' }, padding: '1rem' },
    )

    assert.deepEqual(merged, { color: 'black', '&:hover': { color: 'white', borderColor: 'gray' }, padding: '1rem' })
  })

  it('leaves its inputs unchanged', () => {
    let base = { '&:hover': { color: 'gray' } }
    mergeStyles(base, { '&:hover': { color: 'white' } })

    assert.deepEqual(base, { '&:hover': { color: 'gray' } })
  })
})

describe('focusRing', () => {
  it('draws the ring on keyboard focus, or on another state the component names', () => {
    assert.deepEqual(focusRing(), { '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' } })
    assert.deepEqual(Object.keys(focusRing('&:has(input:focus-visible)')), ['&:has(input:focus-visible)'])
  })
})

describe('transition', () => {
  it('times the named properties with the motion tokens', () => {
    assert.deepEqual(transition('color', 'border-color'), {
      transitionProperty: 'color, border-color',
      transitionDuration: 'var(--duration-fast)',
      transitionTimingFunction: 'var(--ease-in-out)',
    })
  })
})

describe('popupTransition', () => {
  it("follows the control's token, so an app's value and reduced motion reach popups too", () => {
    let styles = popupTransition('opacity')

    assert.equal(styles.transitionProperty, 'opacity')
    assert.match(String(styles.transitionDuration), /^calc\(var\(--duration-fast\) /)
  })
})

describe('popupMotion', () => {
  it('starts and ends in the same place, and times every part with the token reduced motion turns off', () => {
    let styles = popupMotion('&[popover="manual"][data-closed]') as Record<string, unknown>

    assert.deepEqual(styles['&[popover="manual"][data-closed]'], styles['@starting-style'])
    assert.match(String(styles.transitionDuration), /^calc\(var\(--duration-fast\) /)
    assert.equal(styles.animationDuration, styles.transitionDuration)
  })
})

describe('disabledField', () => {
  it('fills a disabled text field on top of the dimming every disabled control shares', () => {
    let [[selector, shared]] = Object.entries(disabledState) as [string, object][]
    let { backgroundColor, ...rest } = disabledField[selector] as Record<string, unknown>

    assert.ok(backgroundColor)
    assert.deepEqual(rest, shared)
  })
})

describe('shimmer', () => {
  it('sweeps a highlight across the text, and keeps plain text for reduced motion and forced colors', () => {
    let styles = shimmer()

    assert.equal(styles.backgroundClip, 'text')
    assert.equal(styles.WebkitTextFillColor, 'transparent')
    // With more contrast, the highlight sits between two text colors that both reach 4.5:1, so the sweep does too.
    assert.equal(
      styles['--remixcn-shimmer-highlight'],
      'var(--shimmer-color, color-mix(in oklab, var(--foreground), var(--muted-foreground)))',
    )
    // By default it's shadcn's, only where the browser can compute it, or the text would vanish.
    let standard = (styles['@media not (prefers-contrast: more)'] as Record<string, Record<string, object>>)[
      '@supports (color: oklch(from currentColor l c h))'
    ]
    assert.match(String(Object.values(standard['&'])), /^var\(--shimmer-color, light-dark\(oklch\(from currentColor /)
    assert.match(String(styles.backgroundImage), /var\(--remixcn-shimmer-highlight\) 50%/)
    assert.match(String(styles.animation), /^remixcn-shimmer /)
    assert.deepEqual(styles['&:dir(rtl)'], { animationDirection: 'reverse' })
    for (let query of ['@media (prefers-reduced-motion: reduce)', '@media (forced-colors: active)']) {
      assert.deepEqual(styles[query], {
        '&': { animation: 'none', backgroundImage: 'none', WebkitTextFillColor: 'currentColor' },
      })
    }
    assert.ok(styles['@keyframes remixcn-shimmer'])
  })

  it('applies only while another selector matches, such as a state on an ancestor', () => {
    let selector = ':where([data-state="uploading"]) &'
    let styles = shimmer(selector)

    assert.equal((styles[selector] as Record<string, unknown>).backgroundClip, 'text')
    assert.deepEqual(styles[`${selector}:dir(rtl)`], { animationDirection: 'reverse' })
    assert.deepEqual(Object.keys(styles['@media (prefers-reduced-motion: reduce)'] as object), [selector])
    assert.equal(styles.backgroundClip, undefined)
  })
})

describe('scrollFade', () => {
  const supported = '@supports (animation-timeline: scroll())'
  const shown = '@media not (forced-colors: active)'
  const fadeOf = (styles: Record<string, any>, selector = '&') => {
    let inner = styles[supported]?.[shown]
    return selector === '&' ? inner : inner?.[selector]
  }

  it('masks nothing outside browsers with scroll-driven animations or in forced colors', () => {
    let styles = scrollFade()

    assert.equal(styles.maskImage, undefined)
    assert.equal(styles.animationName, undefined)
    assert.deepEqual(Object.keys(styles[supported] as object), [shown])
  })

  it('fades both block edges by default, and both inline edges along the text for x', () => {
    let y = fadeOf(scrollFade())
    let x = fadeOf(scrollFade('x'))

    assert.equal(y.animationName, 'remixcn-scroll-fade-t, remixcn-scroll-fade-b')
    assert.equal(y.animationTimeline, 'scroll(self y), scroll(self y)')
    assert.match(y.maskImage, /^var\(--scroll-fade-mask, linear-gradient\(to bottom,/)
    assert.equal(x.animationName, 'remixcn-scroll-fade-s, remixcn-scroll-fade-e')
    assert.equal(x.animationTimeline, 'scroll(self inline), scroll(self inline)')
    assert.match(x.maskImage, /linear-gradient\(to var\(--remixcn-scroll-fade-end\),/)
    assert.deepEqual(x['&:dir(rtl)'], { '--remixcn-scroll-fade-end': 'left' })
  })

  it('animates one edge alone, and leaves the others sharp', () => {
    for (let [edges, edge] of [
      ['top', 't'],
      ['bottom', 'b'],
      ['start', 's'],
      ['end', 'e'],
    ] as const) {
      let styles = scrollFade(edges)
      let fade = fadeOf(styles)
      assert.equal(fade.animationName, `remixcn-scroll-fade-${edge}`, edges)
      for (let other of ['t', 'b', 's', 'e']) assert.equal(fade[`--scroll-fade-${other}`], '0px', edges)
      assert.ok(styles[`@keyframes remixcn-scroll-fade-${edge}`], edges)
    }
  })

  it('sets the size in spacing steps or as written, and turns off with none', () => {
    assert.equal(scrollFade('y', { size: 6 })['--scroll-fade-size'], 'calc(var(--spacing, 0.25rem) * 6)')
    assert.equal(scrollFade('x', { size: '15%' })['--scroll-fade-size'], '15%')
    assert.deepEqual(scrollFade('none'), { '--scroll-fade-mask': 'none' })
    assert.deepEqual(scrollFade('none', { selector: '&[data-plain]' }), {
      '&[data-plain]': { '--scroll-fade-mask': 'none' },
    })
  })

  it('fades only while another selector matches, and keeps its keyframes at the top', () => {
    let selector = '&[data-wrap]'
    let styles = scrollFade('y', { selector, size: '1rem' })

    assert.equal(fadeOf(styles, selector).animationName, 'remixcn-scroll-fade-t, remixcn-scroll-fade-b')
    assert.deepEqual(styles[selector], { '--scroll-fade-size': '1rem' })
    assert.ok(styles['@keyframes remixcn-scroll-fade-t'])
    assert.equal(styles['--scroll-fade-size'], undefined)
  })
})

describe('server output', () => {
  it("renders a component's composed conventions as one rule in one rmx layer", async () => {
    let field = css(
      mergeStyles(
        { border: '1px solid var(--input)', borderRadius: 'var(--radius-md)' },
        focusRing(),
        invalidState,
        disabledState,
        transition('border-color'),
      ),
    )
    let hidden = css(visuallyHidden)

    let html = await renderToString(
      <html>
        <head />
        <body>
          <label for="email">
            Email <span mix={hidden}>(required)</span>
          </label>
          <input id="email" mix={field} aria-invalid="true" />
        </body>
      </html>,
    )

    let styles = [...html.matchAll(/<style data-rmx-style="([^"]+)">(.*?)<\/style>/gs)]
    assert.equal(styles.length, 2)

    let [, selector, rule] = styles.find(([, , text]) => text.includes('var(--input)')) ?? []
    assert.ok(selector && rule.startsWith(`@layer rmx { .${selector} {`), rule)
    for (let part of [
      'outline: 2px solid var(--ring)',
      '&[aria-invalid="true"] {\n    border-color: light-dark(var(--destructive),',
      '&:where(:disabled, [aria-disabled="true"])',
      'transition-duration: var(--duration-fast)',
    ]) {
      assert.ok(rule.includes(part), part)
    }
  })
})
