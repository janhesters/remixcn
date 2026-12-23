// RemixCN Tooltip examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { kbd } from '#remixcn/ui/kbd.tsx'
import { tooltip } from '#remixcn/ui/tooltip.tsx'

// Each example is a client entry, so its tooltips run in the browser. Without
// it, every trigger still has its description.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })
const outline = button({ variant: 'outline' })
const fitStyles = css({ width: 'fit-content', textTransform: 'capitalize' })
const textStyles = css({ margin: 0 })

function InfoIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5M12 7.5h.01" />
    </Icon>
  )
}

function SaveIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 4h11.5L20 7.5V20H4V4Z" />
      <path d="M8 4v5h7V4M8 20v-6.5h8V20" />
    </Icon>
  )
}

function ArchiveIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3.5 4.5h17v4h-17zM5 8.5V19.5h14V8.5M10 12.5h4" />
    </Icon>
  )
}

function SendIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M20.5 3.5 10 14M20.5 3.5 14 20.5l-4-6.5-6.5-4 17-6.5Z" />
    </Icon>
  )
}

function CopyIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M8.5 8.5h11v11h-11zM15.5 8.5v-4h-11v11h4" />
    </Icon>
  )
}

/** A tooltip that describes its button. */
export const TooltipBasic = clientEntry(import.meta.url, function TooltipBasic() {
  return () => (
    <tooltip.Context>
      <button type="button" mix={[outline, tooltip.trigger()]}>
        Hover
      </button>
      <tooltip.Portal>
        <div mix={tooltip.content()}>
          <p mix={textStyles}>Add to library</p>
        </div>
      </tooltip.Portal>
    </tooltip.Context>
  )
})

/** The `side` prop places the tooltip on each side of its trigger. */
export const TooltipSides = clientEntry(import.meta.url, function TooltipSides() {
  return () => (
    <div mix={rowStyles}>
      {(['left', 'top', 'bottom', 'right'] as const).map((side) => (
        <tooltip.Context key={side}>
          <button type="button" mix={[outline, fitStyles, tooltip.trigger()]}>
            {side}
          </button>
          <tooltip.Portal>
            <div mix={tooltip.content({ side })}>
              <p mix={textStyles}>Add to library</p>
            </div>
          </tooltip.Portal>
        </tooltip.Context>
      ))}
    </div>
  )
})

/** A keyboard shortcut in the tooltip of an icon button, which aria-label names. */
export const TooltipWithKeyboard = clientEntry(import.meta.url, function TooltipWithKeyboard() {
  return () => (
    <tooltip.Context>
      <button
        type="button"
        aria-label="Save"
        mix={[button({ variant: 'outline', size: 'icon-sm' }), tooltip.trigger()]}
      >
        <SaveIcon />
      </button>
      <tooltip.Portal>
        <div mix={tooltip.content()}>
          Save Changes <kbd mix={kbd()}>S</kbd>
        </div>
      </tooltip.Portal>
    </tooltip.Context>
  )
})

/**
 * A tooltip on a disabled button that says why. focusableWhenDisabled keeps
 * the button in the tab order, so keyboard users reach the reason too.
 */
export const TooltipDisabled = clientEntry(import.meta.url, function TooltipDisabled() {
  return () => (
    <tooltip.Context>
      <button disabled mix={[button({ variant: 'outline', focusableWhenDisabled: true }), tooltip.trigger()]}>
        Disabled
      </button>
      <tooltip.Portal>
        <div mix={tooltip.content()}>
          <p mix={textStyles}>This feature is currently unavailable</p>
        </div>
      </tooltip.Portal>
    </tooltip.Context>
  )
})

const centeredRowStyles = css({ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: space(2) })
const rowsStyles = css({ display: 'grid', gap: space(4) })

const sideRows = [
  ['left', 'top', 'bottom', 'right'],
  ['inline-start', 'inline-end'],
] as const

/** In right-to-left text, inline start is on the right and inline end on the left. */
export const TooltipRtl = clientEntry(
  import.meta.url,
  function TooltipRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        content: 'إضافة إلى المكتبة',
        'inline-start': 'بداية السطر',
        left: 'يسار',
        top: 'أعلى',
        bottom: 'أسفل',
        right: 'يمين',
        'inline-end': 'نهاية السطر',
      },
      he: {
        content: 'הוסף לספרייה',
        'inline-start': 'תחילת השורה',
        left: 'שמאל',
        top: 'למעלה',
        bottom: 'למטה',
        right: 'ימין',
        'inline-end': 'סוף השורה',
      },
      en: {
        content: 'Add to library',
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
                <tooltip.Context key={side}>
                  <button type="button" mix={[outline, tooltip.trigger()]}>
                    {text[side]}
                  </button>
                  <tooltip.Portal>
                    <div mix={tooltip.content({ side })}>{text.content}</div>
                  </tooltip.Portal>
                </tooltip.Context>
              ))}
            </div>
          ))}
        </div>
      )
    }
  },
)

/** An icon button names its action with aria-label; the tooltip describes it. */
export const TooltipWithIcon = clientEntry(import.meta.url, function TooltipWithIcon() {
  return () => (
    <tooltip.Context>
      <button
        type="button"
        aria-label="Payment status"
        mix={[button({ variant: 'ghost', size: 'icon' }), tooltip.trigger()]}
      >
        <InfoIcon />
      </button>
      <tooltip.Portal>
        <div mix={tooltip.content()}>Paid invoices turn green within a day</div>
      </tooltip.Portal>
    </tooltip.Context>
  )
})

/** Long text wraps at 20rem, and never past the room on screen. */
export const TooltipLongContent = clientEntry(import.meta.url, function TooltipLongContent() {
  return () => (
    <tooltip.Context>
      <button type="button" mix={[outline, tooltip.trigger()]}>
        Late fees
      </button>
      <tooltip.Portal>
        <div mix={tooltip.content()}>
          A late fee of 2% is added to an invoice 14 days after it's due. To waive it, open the invoice and choose Waive
          fee before you send the next reminder.
        </div>
      </tooltip.Portal>
    </tooltip.Context>
  )
})

/** A native link as the trigger. It navigates as always; touch never opens the tooltip. */
export const TooltipOnLink = clientEntry(import.meta.url, function TooltipOnLink() {
  return () => (
    <tooltip.Context>
      <a href="#payment-terms" mix={[button({ variant: 'link' }), tooltip.trigger()]}>
        Payment terms
      </a>
      <tooltip.Portal>
        <div mix={tooltip.content()}>Read the terms every customer agreed to</div>
      </tooltip.Portal>
    </tooltip.Context>
  )
})

const formattedStyles = css({ display: 'grid', gap: space(1) })
const statusStyles = css({ margin: 0, fontWeight: 600 })
const updatedStyles = css({ margin: 0, opacity: 0.8 })

/** Structured text in the tooltip. It stays text: nothing in a tooltip takes focus. */
export const TooltipFormatted = clientEntry(import.meta.url, function TooltipFormatted() {
  return () => (
    <tooltip.Context>
      <button type="button" mix={[outline, tooltip.trigger()]}>
        Status
      </button>
      <tooltip.Portal>
        <div mix={tooltip.content()}>
          <div mix={formattedStyles}>
            <p mix={statusStyles}>Paid</p>
            <p mix={updatedStyles}>Last updated 2 hours ago</p>
          </div>
        </div>
      </tooltip.Portal>
    </tooltip.Context>
  )
})

/**
 * A toolbar whose tooltips share a provider: the first waits 400ms, and the
 * next opens at once while one is open or just closed.
 */
export const TooltipToolbar = clientEntry(import.meta.url, function TooltipToolbar() {
  let actions = [
    ['Archive', 'Moves the invoice to the archive', ArchiveIcon],
    ['Send', 'Sends the invoice to Acme Labs', SendIcon],
    ['Duplicate', 'Starts a new draft from this invoice', CopyIcon],
  ] as const

  return () => (
    <tooltip.GroupContext delay={400}>
      <div role="group" aria-label="Invoice actions" mix={rowStyles}>
        {actions.map(([label, description, ActionIcon]) => (
          <tooltip.Context key={label}>
            <button
              type="button"
              aria-label={label}
              mix={[button({ variant: 'ghost', size: 'icon' }), tooltip.trigger()]}
            >
              <ActionIcon />
            </button>
            <tooltip.Portal>
              <div mix={tooltip.content({ side: 'bottom' })}>{description}</div>
            </tooltip.Portal>
          </tooltip.Context>
        ))}
      </div>
    </tooltip.GroupContext>
  )
})

// The row takes the width it has, so each area keeps 11rem where there's room and shrinks where there isn't.
const trackingRowStyles = css({ width: '100%', justifyContent: 'center' })
const trackingAreaStyles = css({ flex: '0 1 11rem', height: '5rem' })
const followed = [
  ['x', 'Across'],
  ['y', 'Up and down'],
  ['both', 'Anywhere'],
] as const

/**
 * Tooltips that follow the pointer on one axis or both once hover opens them.
 * Keyboard focus opens each at its trigger. With both axes, the pointer passes
 * through the tooltip.
 */
export const TooltipTrackCursor = clientEntry(import.meta.url, function TooltipTrackCursor() {
  return () => (
    <div mix={[rowStyles, trackingRowStyles]}>
      {followed.map(([axis, label]) => (
        <tooltip.Context key={axis} trackCursorAxis={axis}>
          <button type="button" mix={[outline, trackingAreaStyles, tooltip.trigger()]}>
            {label}
          </button>
          <tooltip.Portal>
            <div mix={tooltip.content()}>Follows the pointer</div>
          </tooltip.Portal>
        </tooltip.Context>
      ))}
    </div>
  )
})
