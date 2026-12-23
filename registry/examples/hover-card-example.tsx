// RemixCN Hover Card examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { hoverCard } from '#remixcn/ui/hover-card.tsx'

// Each example is a client entry, so its hover cards run in the browser.
// The links work without it.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })
const centeredRowStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: space(2),
})
const rowsStyles = css({ display: 'grid', gap: space(4) })
const stack = (steps: number) => css({ display: 'flex', flexDirection: 'column', gap: space(steps) })
const nameStyles = css({ margin: 0, fontWeight: 600 })
const headingStyles = css({ margin: 0, fontSize: 'inherit', lineHeight: 'inherit', fontWeight: 500 })
const textStyles = css({ margin: 0 })
const mutedStyles = (size: 'xs' | 'sm') =>
  css({
    margin: 0,
    color: 'var(--muted-foreground)',
    fontSize: `var(--text-${size})`,
    lineHeight: `var(--text-${size}--line-height)`,
  })
const joinedStyles = css({ marginTop: space(1) })
const capitalize = css({ textTransform: 'capitalize' })

/** A profile that opens 10ms after the pointer rests on the link, and closes 100ms after it leaves. */
export const HoverCardBasic = clientEntry(import.meta.url, function HoverCardBasic() {
  return () => (
    <hoverCard.Context>
      <button type="button" mix={[button({ variant: 'link' }), hoverCard.trigger({ delay: 10, closeDelay: 100 })]}>
        Hover Here
      </button>
      <hoverCard.Portal>
        <div mix={hoverCard.content()}>
          <div mix={stack(0.5)}>
            <div mix={nameStyles}>@nextjs</div>
            <div>The React Framework – created and maintained by @vercel.</div>
            <div mix={[mutedStyles('xs'), joinedStyles]}>Joined December 2021</div>
          </div>
        </div>
      </hoverCard.Portal>
    </hoverCard.Context>
  )
})

const sides = ['left', 'top', 'bottom', 'right'] as const

/** A card on each side of its trigger. */
export const HoverCardSides = clientEntry(import.meta.url, function HoverCardSides() {
  return () => (
    <div mix={centeredRowStyles}>
      {sides.map((side) => (
        <hoverCard.Context key={side}>
          <button
            type="button"
            mix={[button({ variant: 'outline' }), capitalize, hoverCard.trigger({ delay: 100, closeDelay: 100 })]}
          >
            {side}
          </button>
          <hoverCard.Portal>
            <div mix={hoverCard.content({ side })}>
              <div mix={stack(1)}>
                <h4 mix={headingStyles}>Hover Card</h4>
                <p mix={textStyles}>This hover card appears on the {side} side of the trigger.</p>
              </div>
            </div>
          </hoverCard.Portal>
        </hoverCard.Context>
      ))}
    </div>
  )
})

const sideRows = [
  ['left', 'top', 'bottom', 'right'],
  ['inline-start', 'inline-end'],
] as const

/** In right-to-left text, inline start is on the right and inline end on the left. */
export const HoverCardRtl = clientEntry(
  import.meta.url,
  function HoverCardRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        name: 'سماعات لاسلكية',
        price: '٩٩.٩٩ $',
        'inline-start': 'بداية السطر',
        left: 'يسار',
        top: 'أعلى',
        bottom: 'أسفل',
        right: 'يمين',
        'inline-end': 'نهاية السطر',
      },
      he: {
        name: 'אוזניות אלחוטיות',
        price: '99.99 $',
        'inline-start': 'תחילת השורה',
        left: 'שמאל',
        top: 'למעלה',
        bottom: 'למטה',
        right: 'ימין',
        'inline-end': 'סוף השורה',
      },
      en: {
        name: 'Wireless Headphones',
        price: '$99.99',
        'inline-start': 'Inline Start',
        left: 'Left',
        top: 'Top',
        bottom: 'Bottom',
        right: 'Right',
        'inline-end': 'Inline End',
      },
    }

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]

      return (
        <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={rowsStyles}>
          {sideRows.map((row) => (
            <div key={row.join()} mix={centeredRowStyles}>
              {row.map((side) => (
                <hoverCard.Context key={side}>
                  <button
                    type="button"
                    mix={[button({ variant: 'outline' }), hoverCard.trigger({ delay: 10, closeDelay: 100 })]}
                  >
                    {text[side]}
                  </button>
                  <hoverCard.Portal>
                    <div mix={hoverCard.content({ side })}>
                      <div mix={stack(1)}>
                        <div mix={nameStyles}>{text.name}</div>
                        <div mix={mutedStyles('sm')}>{text.price}</div>
                      </div>
                    </div>
                  </hoverCard.Portal>
                </hoverCard.Context>
              ))}
            </div>
          ))}
        </div>
      )
    }
  },
)

/**
 * Open and close delays on links. Base UI's defaults wait 600ms to open and
 * 300ms to close, so moving the pointer across a list opens nothing by
 * accident.
 */
export const HoverCardDelays = clientEntry(import.meta.url, function HoverCardDelays() {
  return () => (
    <div mix={rowStyles}>
      <hoverCard.Context>
        <a href="#globex" mix={[button({ variant: 'link' }), hoverCard.trigger()]}>
          Globex (600ms)
        </a>
        <hoverCard.Portal>
          <div mix={hoverCard.content()}>
            <p mix={nameStyles}>Globex</p>
            <p mix={textStyles}>Opens after the default delay.</p>
          </div>
        </hoverCard.Portal>
      </hoverCard.Context>
      <hoverCard.Context>
        <a href="#initech" mix={[button({ variant: 'link' }), hoverCard.trigger({ delay: 0, closeDelay: 0 })]}>
          Initech (at once)
        </a>
        <hoverCard.Portal>
          <div mix={hoverCard.content()}>
            <p mix={nameStyles}>Initech</p>
            <p mix={textStyles}>Opens at once, and stays while the pointer crosses to it.</p>
          </div>
        </hoverCard.Portal>
      </hoverCard.Context>
    </div>
  )
})
