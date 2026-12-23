// RemixCN Kbd examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon, SearchIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import { buttonGroup } from '#remixcn/ui/button-group.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'
import { kbd } from '#remixcn/ui/kbd.tsx'
import { tooltip } from '#remixcn/ui/tooltip.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })
const columnStyles = css({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: space(4) })
const tooltipRowStyles = css({ display: 'flex', flexWrap: 'wrap', gap: space(4) })
const inputGroupStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(6),
  width: space(80),
  maxWidth: '100%',
})
// shadcn nudges the return key half a step outward, so its box sits optically centered in the padding.
const returnKeyStyles = css({ transform: 'translateX(calc(var(--spacing) * 0.5))' })
const textStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})
const searchStyles = css({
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
})

const hiddenStyles = css(visuallyHidden)

/**
 * Shows a key's symbol and gives screen readers its name, since a kbd
 * element takes no aria-label: <Key symbol="⌘" name="Command" />.
 */
export function Key(handle: Handle<{ symbol: string; name: string }>) {
  return () => (
    <kbd title={handle.props.name} mix={kbd()}>
      <span aria-hidden="true">{handle.props.symbol}</span>
      <span mix={hiddenStyles}>{handle.props.name}</span>
    </kbd>
  )
}

export function ArrowUpIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 19V5M6 11l6-6 6 6" />
    </Icon>
  )
}

export function ArrowDownIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 5v14M6 13l6 6 6-6" />
    </Icon>
  )
}

/** The modifier keys, and a combination with a plus between its keys. */
export function KbdDemo() {
  return () => (
    <div mix={columnStyles}>
      <kbd mix={kbd.group()}>
        <Key symbol="⌘" name="Command" />
        <Key symbol="⇧" name="Shift" />
        <Key symbol="⌥" name="Option" />
        <Key symbol="⌃" name="Control" />
      </kbd>
      <kbd mix={kbd.group()}>
        <kbd mix={kbd()}>Ctrl</kbd>
        <span>+</span>
        <kbd mix={kbd()}>B</kbd>
      </kbd>
    </div>
  )
}

/** Keys in a sentence. A combination is a kbd of kbd elements. */
export function KbdCombinations() {
  return () => (
    <div mix={columnStyles}>
      <p mix={textStyles}>
        Use{' '}
        <kbd mix={kbd.group()}>
          <kbd mix={kbd()}>Ctrl + B</kbd>
          <kbd mix={kbd()}>Ctrl + K</kbd>
        </kbd>{' '}
        to open the command palette
      </p>
    </div>
  )
}

/** A key at the end of a button's label. The key passes presses through to the button. */
export function KbdButton() {
  return () => (
    <button mix={button({ variant: 'outline' })}>
      Accept{' '}
      <kbd data-icon="inline-end" title="Enter" mix={[kbd(), returnKeyStyles]}>
        <span aria-hidden="true">⏎</span>
        <span mix={hiddenStyles}>Enter</span>
      </kbd>
    </button>
  )
}

/**
 * Shortcuts in tooltips on a button group. Tooltips run in the browser, so
 * this example is a client entry.
 */
export const KbdTooltip = clientEntry(import.meta.url, function KbdTooltip() {
  return () => (
    <div mix={tooltipRowStyles}>
      <div mix={buttonGroup()}>
        <tooltip.Context>
          <button type="button" mix={[button({ variant: 'outline' }), tooltip.trigger()]}>
            Save
          </button>
          <tooltip.Portal>
            <div mix={tooltip.content()}>
              Save Changes <kbd mix={kbd()}>S</kbd>
            </div>
          </tooltip.Portal>
        </tooltip.Context>
        <tooltip.Context>
          <button type="button" mix={[button({ variant: 'outline' }), tooltip.trigger()]}>
            Print
          </button>
          <tooltip.Portal>
            <div mix={tooltip.content()}>
              Print Document{' '}
              <kbd mix={kbd.group()}>
                <kbd mix={kbd()}>Ctrl</kbd>
                <kbd mix={kbd()}>P</kbd>
              </kbd>
            </div>
          </tooltip.Portal>
        </tooltip.Context>
      </div>
    </div>
  )
})

/** The shortcut of a search field at its end, in an input group. */
export function KbdInputGroup() {
  return () => (
    <div mix={inputGroupStyles}>
      <div mix={inputGroup()}>
        <input type="search" name="q" aria-label="Search" placeholder="Search..." mix={inputGroup.control()} />
        <div mix={inputGroup.addon()}>
          <SearchIcon />
        </div>
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <Key symbol="⌘" name="Command" />
          <kbd mix={kbd()}>K</kbd>
        </div>
      </div>
    </div>
  )
}

/** The demo in right-to-left text: the keys of each group run from the right. */
export function KbdRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  return () => {
    let { language = 'ar' } = handle.props

    return (
      <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={columnStyles}>
        <kbd mix={kbd.group()}>
          <Key symbol="⌘" name="Command" />
          <Key symbol="⇧" name="Shift" />
          <Key symbol="⌥" name="Option" />
          <Key symbol="⌃" name="Control" />
        </kbd>
        <kbd mix={kbd.group()}>
          <kbd mix={kbd()}>Ctrl</kbd>
          <span>+</span>
          <kbd mix={kbd()}>B</kbd>
        </kbd>
      </div>
    )
  }
}

/** Single keys and modifier keys. A symbol shows its key's name on hover and to screen readers. */
export function KbdBasic() {
  return () => (
    <div mix={rowStyles}>
      <kbd mix={kbd()}>Esc</kbd>
      <kbd mix={kbd()}>Tab</kbd>
      <kbd mix={kbd()}>Enter</kbd>
      <Key symbol="⌘" name="Command" />
      <Key symbol="⇧" name="Shift" />
      <Key symbol="⌥" name="Option" />
      <kbd mix={kbd()}>Ctrl</kbd>
    </div>
  )
}

/** Icons in keys, alone or with text. An icon-only key names itself in visually hidden text. */
export function KbdWithIcons() {
  return () => (
    <div mix={rowStyles}>
      <kbd mix={kbd.group()}>
        <kbd mix={kbd()}>
          <ArrowUpIcon />
          <span mix={hiddenStyles}>Up arrow</span>
        </kbd>
        <kbd mix={kbd()}>
          <ArrowDownIcon />
          <span mix={hiddenStyles}>Down arrow</span>
        </kbd>
      </kbd>
      <kbd mix={kbd()}>
        <ArrowUpIcon />
        Shift
      </kbd>
    </div>
  )
}

/** A key in a button and in a search field. The key passes presses through to the control around it. */
export function KbdInControls(handle: Handle) {
  return () => (
    <div mix={rowStyles}>
      <button mix={button({ variant: 'outline', size: 'sm' })}>
        Save draft
        <kbd mix={kbd()}>S</kbd>
      </button>
      <label mix={searchStyles}>
        <input
          type="search"
          name="q"
          aria-label="Search invoices"
          placeholder="Search invoices"
          id={`${handle.id}-search`}
        />
        <kbd aria-hidden="true" mix={kbd.group()}>
          <kbd mix={kbd()}>⌘</kbd>
          <kbd mix={kbd()}>K</kbd>
        </kbd>
      </label>
    </div>
  )
}

/** What the screen shows after a key press goes in samp, inside kbd. */
export function KbdWithSamp() {
  return () => (
    <p mix={textStyles}>
      Choose{' '}
      <kbd mix={kbd()}>
        <samp>File</samp>
      </kbd>{' '}
      then{' '}
      <kbd mix={kbd()}>
        <samp>Export as CSV</samp>
      </kbd>
      .
    </p>
  )
}
