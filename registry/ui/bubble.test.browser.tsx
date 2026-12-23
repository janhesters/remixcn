import { css, on } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'

import { bubble } from './bubble.tsx'
import type { BubbleVariant } from './bubble.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

// Browser tests run without theme.css, so the container sets the tokens they measure.
const tokens = {
  width: '400px',
  colorScheme: 'light',
  '--spacing': '4px',
  '--radius-xl': '12px',
  '--text-sm': '14px',
  '--text-sm--line-height': '20px',
  '--primary': 'rgb(30, 30, 30)',
  '--primary-foreground': 'rgb(250, 250, 250)',
  '--secondary': 'rgb(240, 240, 240)',
  '--secondary-foreground': 'rgb(30, 30, 30)',
  '--muted': 'rgb(241, 241, 241)',
  '--foreground': 'rgb(10, 10, 10)',
  '--background': 'rgb(255, 255, 255)',
  '--border': 'rgb(220, 220, 220)',
  '--destructive': 'rgb(220, 40, 40)',
  '--card': 'rgb(255, 255, 255)',
}

function content(container: HTMLElement, index = 0) {
  return container.querySelectorAll<HTMLElement>('[data-slot="bubble-content"]')[index]
}

// Remix orders each css() rule by where the page first renders it, and keeps a
// rule it adopted from the server's HTML for the whole document, so this runs
// before any other test renders the look.
const shared = css({ color: 'rgb(1, 2, 3)' })

describe('bubble() after a shared css() rendered first', () => {
  it('keeps its look over that rule, and gives way to the style attribute', async (t) => {
    rootTokens(t)
    let mounted = await mountMixins(
      t,
      <div mix={bubble({ variant: 'outline' })}>
        <p mix={[bubble.content(), shared]}>Looks good</p>
      </div>,
      {
        within: (element) => (
          <>
            <p mix={shared}>Earlier note</p>
            {element}
            <div mix={bubble({ variant: 'outline' })}>
              <p style={{ color: 'rgb(1, 2, 3)' }} mix={bubble.content()}>
                Payment failed
              </p>
            </div>
          </>
        ),
        server: true,
      },
    )

    assert.equal(getComputedStyle(content(mounted.container, 0)).color, 'rgb(10, 10, 10)')
    assert.equal(getComputedStyle(content(mounted.container, 1)).color, 'rgb(1, 2, 3)')
  })
})

describe('bubble() in the browser', () => {
  it('colors the content by its bubble variant', async (t) => {
    let expected: Partial<Record<BubbleVariant, [string, string]>> = {
      default: ['rgb(30, 30, 30)', 'rgb(250, 250, 250)'],
      secondary: ['rgb(240, 240, 240)', 'rgb(30, 30, 30)'],
      muted: ['rgb(241, 241, 241)', 'rgb(10, 10, 10)'],
      outline: ['rgb(255, 255, 255)', 'rgb(10, 10, 10)'],
      ghost: ['rgba(0, 0, 0, 0)', 'rgb(10, 10, 10)'],
    }
    let variants = Object.keys(expected) as BubbleVariant[]
    let { container } = mount(
      t,
      <div style={tokens}>
        {variants.map((variant) => (
          <div key={variant} mix={bubble({ variant })}>
            <div mix={bubble.content()}>{variant}</div>
          </div>
        ))}
      </div>,
    )

    variants.forEach((variant, index) => {
      let style = getComputedStyle(content(container, index))
      assert.deepEqual([style.backgroundColor, style.color], expected[variant], variant)
    })
    assert.equal(getComputedStyle(content(container, variants.indexOf('outline'))).borderTopColor, 'rgb(220, 220, 220)')
    assert.equal(getComputedStyle(content(container, variants.indexOf('ghost'))).paddingLeft, '1px')
  })

  it('paints destructive text in the destructive color and tints its background', async (t) => {
    let { container } = mount(
      t,
      <div style={tokens}>
        <div mix={bubble({ variant: 'destructive' })}>
          <div mix={bubble.content()}>Failed to send</div>
        </div>
      </div>,
    )
    let style = getComputedStyle(content(container))

    assert.equal(style.color, 'rgb(220, 40, 40)')
    assert.notEqual(style.backgroundColor, 'rgba(0, 0, 0, 0)')
  })

  it('sizes to its text up to 80% of the column, lets a ghost bubble span it, and wraps long words', async (t) => {
    let long = 'https://example.test/a-very-long-link-without-spaces-that-would-otherwise-overflow-the-row'
    let { container } = mount(
      t,
      <div style={{ ...tokens, width: '320px' }}>
        <div mix={bubble.group()}>
          <div mix={bubble()}>
            <div mix={bubble.content()}>Hi</div>
          </div>
          <div mix={bubble()}>
            <div mix={bubble.content()}>{long}</div>
          </div>
          <div mix={bubble({ variant: 'ghost' })}>
            <div mix={bubble.content()}>{long}</div>
          </div>
        </div>
      </div>,
    )
    let bubbles = [...container.querySelectorAll<HTMLElement>('[data-slot="bubble"]')]

    assert.ok(bubbles[0].getBoundingClientRect().width < 60)
    assert.equal(Math.round(bubbles[1].getBoundingClientRect().width), 256)
    assert.equal(Math.round(bubbles[2].getBoundingClientRect().width), 320)
    assert.ok(bubbles.every((element) => element.scrollWidth <= element.clientWidth))
  })

  it('aligns an end bubble to the end of its column, also in right-to-left text', async (t) => {
    let { container } = mount(
      t,
      <div style={tokens}>
        <div mix={bubble.group()}>
          <div mix={bubble({ align: 'end' })}>
            <div mix={bubble.content()}>Sent</div>
          </div>
        </div>
        <div dir="rtl" mix={bubble.group()}>
          <div mix={bubble({ align: 'end' })}>
            <div mix={bubble.content()}>أرسلت</div>
          </div>
        </div>
      </div>,
    )
    let [group, rtlGroup] = [...container.querySelectorAll('[data-slot="bubble-group"]')].map((element) =>
      element.getBoundingClientRect(),
    )
    let [surface, rtlSurface] = [...container.querySelectorAll('[data-slot="bubble"]')].map((element) =>
      element.getBoundingClientRect(),
    )

    assert.equal(Math.round(surface.right), Math.round(group.right))
    assert.equal(Math.round(rtlSurface.left), Math.round(rtlGroup.left))
  })

  it('overlaps the reactions with the chosen edge, mirrored in right-to-left text', async (t) => {
    let { container } = mount(
      t,
      <div style={{ ...tokens, padding: '40px' }}>
        <div mix={bubble()}>
          <div mix={bubble.content()}>Shipped the fix.</div>
          <div role="img" aria-label="Reactions: thumbs up" mix={bubble.reactions()}>
            <span>👍</span>
          </div>
        </div>
        <div dir="rtl" mix={bubble()}>
          <div mix={bubble.content()}>تم الإصلاح.</div>
          <div mix={bubble.reactions({ side: 'top', align: 'start' })}>
            <span>👍</span>
          </div>
        </div>
      </div>,
    )
    let bubbles = [...container.querySelectorAll('[data-slot="bubble"]')].map((element) =>
      element.getBoundingClientRect(),
    )
    let reactions = [...container.querySelectorAll('[data-slot="bubble-reactions"]')].map((element) =>
      element.getBoundingClientRect(),
    )

    // Bottom end: over the lower edge, 12px from the end.
    assert.ok(reactions[0].top < bubbles[0].bottom && reactions[0].bottom > bubbles[0].bottom)
    assert.equal(Math.round(bubbles[0].right - reactions[0].right), 12)
    // Top start in right-to-left text: over the upper edge, 12px from the right.
    assert.ok(reactions[1].top < bubbles[1].top && reactions[1].bottom > bubbles[1].top)
    assert.equal(Math.round(bubbles[1].right - reactions[1].right), 12)
  })

  it("keeps a reaction row at its line's height, or at its button's size", async (t) => {
    let { container } = mount(
      t,
      <div style={{ ...tokens, padding: '40px' }}>
        <div mix={bubble()}>
          <div mix={bubble.content()}>Shipped the fix.</div>
          <div role="img" aria-label="Reactions: thumbs up" mix={bubble.reactions()}>
            <span>👍</span>
          </div>
        </div>
        <div mix={bubble()}>
          <div mix={bubble.content()}>Shipped the fix.</div>
          <div mix={bubble.reactions()}>
            <button
              aria-label="Thumbs up"
              style={{ boxSizing: 'border-box', width: '24px', height: '24px', margin: '0' }}
            />
          </div>
        </div>
      </div>,
    )
    let [emoji, action] = [...container.querySelectorAll('[data-slot="bubble-reactions"]')].map((element) =>
      element.getBoundingClientRect(),
    )

    assert.equal(emoji.height, 24)
    assert.deepEqual([action.width, action.height], [24, 24])
  })

  it('makes a native button the content, with the default cursor and the bubble colors', async (t) => {
    let clicks = 0
    let { container } = mount(
      t,
      <div style={tokens}>
        <div mix={bubble({ variant: 'secondary' })}>
          <button type="button" mix={[bubble.content(), on('click', () => void clicks++)]}>
            I forgot my password
          </button>
        </div>
      </div>,
    )
    let button = container.querySelector('button')!
    let style = getComputedStyle(button)

    button.click()
    assert.equal(clicks, 1)
    assert.notEqual(style.cursor, 'pointer')
    assert.equal(style.backgroundColor, 'rgb(240, 240, 240)')
    assert.equal(style.textAlign, 'start')
  })
})

// The tokens the mixins read, on the plain elements mountMixins puts in the body.
function rootTokens(t: TestContext) {
  let root = document.documentElement.style
  let names = Object.keys(tokens).filter((name) => name.startsWith('--'))
  for (let name of names) root.setProperty(name, tokens[name as keyof typeof tokens])
  t.after(() => {
    for (let name of names) root.removeProperty(name)
  })
}

describe('bubble() on plain elements', () => {
  it("hydrates the server's bubble in place, with its content colored by the variant", async (t) => {
    rootTokens(t)
    let mounted = await mountMixins(
      t,
      <div mix={bubble({ variant: 'secondary' })}>
        <div mix={bubble.content()}>Looks good</div>
        <div role="img" aria-label="Reaction: thumbs up" mix={bubble.reactions()}>
          <span>👍</span>
        </div>
      </div>,
      { server: true },
    )
    let root = mounted.element
    let text = content(mounted.container)

    assert.equal(mounted.container.querySelectorAll('[data-slot="bubble"]').length, 1, 'one bubble after hydration')
    assert.equal(root.dataset.variant, 'secondary')
    assert.equal(getComputedStyle(root).display, 'flex')
    assert.equal(getComputedStyle(text).backgroundColor, 'rgb(240, 240, 240)')
    let reactions = root.querySelector('[data-slot="bubble-reactions"]')!
    assert.equal(reactions.getAttribute('role'), 'img')
    assert.equal(reactions.getAttribute('aria-label'), 'Reaction: thumbs up')
    assert.equal(getComputedStyle(reactions).position, 'absolute')
  })

  it('follows a changed variant, alignment and reaction side, and drops them when it leaves', async (t) => {
    rootTokens(t)
    let mounted = await mountMixins(
      t,
      <div mix={bubble({ variant: 'muted' })}>
        <div mix={bubble.content()}>Looks good</div>
        <div mix={bubble.reactions()} />
      </div>,
    )
    assert.equal(getComputedStyle(content(mounted.container)).backgroundColor, 'rgb(241, 241, 241)')

    await mounted.update({
      element: (
        <div mix={bubble({ variant: 'ghost', align: 'end' })}>
          <div mix={bubble.content()}>Looks good</div>
          <div mix={bubble.reactions({ side: 'top', align: 'start' })} />
        </div>
      ),
    })
    let style = getComputedStyle(content(mounted.container))
    assert.equal(mounted.element.dataset.variant, 'ghost')
    assert.equal(mounted.element.dataset.align, 'end')
    assert.equal(style.backgroundColor, 'rgba(0, 0, 0, 0)')
    assert.equal(style.paddingLeft, '1px')
    let reactions = mounted.element.querySelector<HTMLElement>('[data-slot="bubble-reactions"]')!
    assert.equal(reactions.dataset.side, 'top')
    assert.equal(reactions.dataset.align, 'start')

    await mounted.unmount()
    assert.equal(mounted.container.querySelector('[data-slot="bubble"]'), null)
  })

  it('lets a css() mixed in after the content win, and keeps a native link named by its text', async (t) => {
    rootTokens(t)
    let mounted = await mountMixins(
      t,
      <div mix={bubble({ variant: 'outline' })}>
        <a href="#invoice-42" mix={[bubble.content(), css({ color: 'rgb(1, 2, 3)' })]}>
          Open invoice 42
        </a>
      </div>,
    )
    let link = mounted.element.querySelector('a')!

    assert.equal(link.dataset.slot, 'bubble-content')
    assert.equal(link.getAttribute('href'), '#invoice-42')
    assert.equal(getComputedStyle(link).color, 'rgb(1, 2, 3)')
    assert.equal(getComputedStyle(link).borderTopColor, 'rgb(220, 220, 220)')
  })
})
