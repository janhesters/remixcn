// RemixCN Input Group examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import {
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  EllipsisIcon,
  Icon,
  InfoIcon,
  SearchIcon,
  XIcon,
} from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { buttonGroup } from '#remixcn/ui/button-group.tsx'
import { card } from '#remixcn/ui/card.tsx'
import { menu } from '#remixcn/ui/dropdown-menu.tsx'
import { field, FieldError } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'
import { kbd } from '#remixcn/ui/kbd.tsx'
import { popover } from '#remixcn/ui/popover.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'
import { textarea } from '#remixcn/ui/textarea.tsx'

// Every example is a client entry, so a press on an addon focuses its control.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const formStyles = css({ width: '100%', margin: 0 })
const columnsStyles = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 10rem), 1fr))',
  gap: space(4),
})
// The text before a button takes the free room, so the button ends the line. A margin on the button
// would lose to the button's own margin: 0, whose rule may render first.
const fillStyles = css({ flexGrow: 1 })
const addonEndStyles = css({ justifyContent: 'flex-end' })
// The buttons take their corners from --radius, so they turn round with the group.
const roundStyles = css({ '--radius': '9999px', borderRadius: '9999px' })
const monoStyles = css({ fontFamily: 'var(--font-mono)', fontWeight: 500 })
const codeStyles = css({ minHeight: '12rem', paddingBlock: space(3), fontFamily: 'var(--font-mono)' })
const tallStyles = css({ minHeight: '6.25rem' })
const ruleBelowStyles = css({ borderBlockEnd: '1px solid var(--border)', paddingBlockEnd: space(2) })
const ruleAboveStyles = css({ borderBlockStart: '1px solid var(--border)', paddingBlockStart: space(2) })
const availableStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '1rem',
  height: '1rem',
  borderRadius: '9999px',
  // A border, not only a fill, keeps the mark in forced colors.
  border: '1px solid currentColor',
  color: 'light-dark(oklch(0.45 0.13 150), oklch(0.8 0.15 150))',
  '& svg': { width: '0.75rem', height: '0.75rem' },
})
const availableTextStyles = css({ color: 'light-dark(oklch(0.45 0.13 150), oklch(0.8 0.15 150))' })
const visuallyHiddenStyles = css({
  position: 'absolute',
  width: '1px',
  height: '1px',
  margin: '-1px',
  padding: 0,
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
  border: 0,
})
// The shadcn ports' layouts: stacked groups, and the classes their examples add.
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', width: '100%', gap: space(6) })
const tightStackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', width: '100%', gap: space(4) })
const narrowStyles = css({ maxWidth: '20rem' })
const monoTextStyles = css({ fontFamily: 'var(--font-mono)' })
const codeTextStyles = css({
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})
const smallTextStyles = css({ fontSize: 'var(--text-xs)', lineHeight: 'var(--text-xs--line-height)' })
const tightStartStyles = css({ paddingInlineStart: space(0.5) })
const prefixStyles = css({ paddingInlineStart: space(1.5) })
const editorStyles = css({ minHeight: '12.5rem' })
const searchInStyles = css({
  paddingInlineEnd: space(1.5),
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--text-xs--line-height)',
  '& svg': { width: space(3), height: space(3) },
})
// The pressed star fills in blue. Its pressed state, not only the color, tells assistive technology.
const favoriteStyles = css({
  '&[aria-pressed="true"] svg': { fill: 'oklch(0.546 0.245 262.881)', stroke: 'oklch(0.546 0.245 262.881)' },
})
// No display here: a display beats the browser's rule that hides a closed popover.
const noticeStyles = css({
  borderRadius: 'var(--radius-xl)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '&:popover-open': { gap: space(1) },
})
const noticeTitleStyles = css({ margin: 0, fontWeight: 500 })
const noticeTextStyles = css({ margin: 0 })
// shadcn's trigger is the addon around the button, so its popover opens this much further out.
const noticePlace = { align: 'start', alignOffset: -9, sideOffset: 9 } as const
// shadcn's TextareaAutosize, as a native textarea: it grows with its text where field-sizing works.
const autoresizeStyles = css({
  display: 'flex',
  fieldSizing: 'content',
  minHeight: space(16),
  width: '100%',
  margin: 0,
  resize: 'none',
  border: 0,
  borderRadius: 'var(--radius-md)',
  backgroundColor: 'transparent',
  color: 'inherit',
  font: 'inherit',
  fontSize: 'var(--text-base)',
  lineHeight: 'var(--text-base--line-height)',
  paddingInline: space(3),
  paddingBlock: space(2.5),
  '&:focus-visible': { outline: 'none' },
  '@media (min-width: 48rem)': { fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)' },
})
// shadcn's animate-spin. The text beside the icon says what is pending, so reduced motion keeps it still.
const turningStyles = css({
  '& svg': {
    animation: 'remixcn-input-group-spin 1s linear infinite',
    '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
  },
  '@keyframes remixcn-input-group-spin': { to: { transform: 'rotate(360deg)' } },
})
const currencyStyles = css({
  flex: '0 0 auto',
  minHeight: `calc(${space(8)} - 2px)`,
  margin: 0,
  paddingInline: space(2),
  border: 0,
  borderInlineEnd: '1px solid var(--input)',
  backgroundColor: 'transparent',
  color: 'inherit',
  font: 'inherit',
  fontSize: 'var(--text-sm)',
  '&:focus-visible': { outline: 'none' },
})

// Lucide's icons that icons.tsx doesn't have.

function MailIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </Icon>
  )
}

function ExternalLinkIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </Icon>
  )
}

function ArrowUpIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m5 12 7-7 7 7" />
      <path d="M12 19V5" />
    </Icon>
  )
}

function TrashIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </Icon>
  )
}

function CodeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </Icon>
  )
}

function CreditCardIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </Icon>
  )
}

function StarIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
    </Icon>
  )
}

function EyeOffIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
      <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
      <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
      <path d="m2 2 20 20" />
    </Icon>
  )
}

function FileCodeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M10 12.5 8 15l2 2.5" />
      <path d="m14 12.5 2 2.5-2 2.5" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" />
    </Icon>
  )
}

function CornerDownLeftIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <polyline points="9 10 4 15 9 20" />
      <path d="M20 4v7a4 4 0 0 1-4 4H4" />
    </Icon>
  )
}

function RefreshCwIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </Icon>
  )
}

function LoaderIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 2v4" />
      <path d="m16.2 7.8 2.9-2.9" />
      <path d="M18 12h4" />
      <path d="m16.2 16.2 2.9 2.9" />
      <path d="M12 18v4" />
      <path d="m4.9 19.1 2.9-2.9" />
      <path d="M2 12h4" />
      <path d="m4.9 4.9 2.9 2.9" />
    </Icon>
  )
}

/** A search with an icon before the input and the number of results after it. */
export const InputGroupDemo = clientEntry(import.meta.url, function InputGroupDemo() {
  return () => (
    <div mix={inputGroup()}>
      <input name="q" aria-label="Search" placeholder="Search..." mix={inputGroup.control()} />
      <div mix={inputGroup.addon()}>
        <SearchIcon />
      </div>
      <div mix={inputGroup.addon({ align: 'inline-end' })}>12 results</div>
    </div>
  )
})

/** An icon before the input, with align="inline-start". */
export const InputGroupInlineStart = clientEntry(import.meta.url, function InputGroupInlineStart() {
  return () => (
    <div mix={field()}>
      <label for="inline-start-input" mix={field.label()}>
        Input
      </label>
      <div mix={inputGroup()}>
        <input
          id="inline-start-input"
          name="q"
          placeholder="Search..."
          aria-describedby="inline-start-input-hint"
          mix={inputGroup.control()}
        />
        <div mix={inputGroup.addon({ align: 'inline-start' })}>
          <SearchIcon />
        </div>
      </div>
      <p id="inline-start-input-hint" mix={field.description()}>
        Icon positioned at the start.
      </p>
    </div>
  )
})

/** An icon after the input, with align="inline-end". */
export const InputGroupInlineEnd = clientEntry(import.meta.url, function InputGroupInlineEnd() {
  return () => (
    <div mix={field()}>
      <label for="inline-end-input" mix={field.label()}>
        Input
      </label>
      <div mix={inputGroup()}>
        <input
          id="inline-end-input"
          name="password"
          type="password"
          placeholder="Enter password"
          autocomplete="off"
          aria-describedby="inline-end-input-hint"
          mix={inputGroup.control()}
        />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <EyeOffIcon />
        </div>
      </div>
      <p id="inline-end-input-hint" mix={field.description()}>
        Icon positioned at the end.
      </p>
    </div>
  )
})

/** A header above an input and above a textarea, with align="block-start". */
export const InputGroupBlockStart = clientEntry(import.meta.url, function InputGroupBlockStart() {
  return () => (
    <div mix={field.group()}>
      <div mix={field()}>
        <label for="block-start-input" mix={field.label()}>
          Input
        </label>
        <div mix={inputGroup()}>
          <input
            id="block-start-input"
            name="name"
            placeholder="Enter your name"
            aria-describedby="block-start-input-hint"
            mix={inputGroup.control()}
          />
          <div mix={inputGroup.addon({ align: 'block-start' })}>
            <span mix={inputGroup.text()}>Full Name</span>
          </div>
        </div>
        <p id="block-start-input-hint" mix={field.description()}>
          Header positioned above the input.
        </p>
      </div>
      <div mix={field()}>
        <label for="block-start-textarea" mix={field.label()}>
          Textarea
        </label>
        <div mix={inputGroup()}>
          <textarea
            id="block-start-textarea"
            name="script"
            placeholder="console.log('Hello, world!');"
            aria-describedby="block-start-textarea-hint"
            mix={[inputGroup.control(), codeTextStyles]}
          />
          <div mix={inputGroup.addon({ align: 'block-start' })}>
            <FileCodeIcon />
            <span mix={[inputGroup.text(), monoTextStyles, fillStyles]}>script.js</span>
            <button aria-label="Copy" mix={inputGroup.button({ size: 'icon-xs' })}>
              <CopyIcon />
            </button>
          </div>
        </div>
        <p id="block-start-textarea-hint" mix={field.description()}>
          Header positioned above the textarea.
        </p>
      </div>
    </div>
  )
})

/** A footer below an input and below a textarea, with align="block-end". */
export const InputGroupBlockEnd = clientEntry(import.meta.url, function InputGroupBlockEnd() {
  return () => (
    <div mix={field.group()}>
      <div mix={field()}>
        <label for="block-end-input" mix={field.label()}>
          Input
        </label>
        <div mix={inputGroup()}>
          <input
            id="block-end-input"
            name="amount"
            placeholder="Enter amount"
            aria-describedby="block-end-input-hint"
            mix={inputGroup.control()}
          />
          <div mix={inputGroup.addon({ align: 'block-end' })}>
            <span mix={inputGroup.text()}>USD</span>
          </div>
        </div>
        <p id="block-end-input-hint" mix={field.description()}>
          Footer positioned below the input.
        </p>
      </div>
      <div mix={field()}>
        <label for="block-end-textarea" mix={field.label()}>
          Textarea
        </label>
        <div mix={inputGroup()}>
          <textarea
            id="block-end-textarea"
            name="comment"
            placeholder="Write a comment..."
            aria-describedby="block-end-textarea-hint"
            mix={inputGroup.control()}
          />
          <div mix={inputGroup.addon({ align: 'block-end' })}>
            <span mix={[inputGroup.text(), fillStyles]}>0/280</span>
            <button mix={inputGroup.button({ variant: 'default', size: 'sm' })}>Post</button>
          </div>
        </div>
        <p id="block-end-textarea-hint" mix={field.description()}>
          Footer positioned below the textarea.
        </p>
      </div>
    </div>
  )
})

/** Icons at the start, at the end, and two at once. */
export const InputGroupIcon = clientEntry(import.meta.url, function InputGroupIcon() {
  return () => (
    <div mix={stackStyles}>
      <div mix={inputGroup()}>
        <input name="q" aria-label="Search" placeholder="Search..." mix={inputGroup.control()} />
        <div mix={inputGroup.addon()}>
          <SearchIcon />
        </div>
      </div>
      <div mix={inputGroup()}>
        <input name="email" type="email" aria-label="Email" placeholder="Enter your email" mix={inputGroup.control()} />
        <div mix={inputGroup.addon()}>
          <MailIcon />
        </div>
      </div>
      <div mix={inputGroup()}>
        <input name="card" aria-label="Card number" placeholder="Card number" mix={inputGroup.control()} />
        <div mix={inputGroup.addon()}>
          <CreditCardIcon />
        </div>
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <CheckIcon />
        </div>
      </div>
      <div mix={inputGroup()}>
        <input name="saved-card" aria-label="Saved card number" placeholder="Card number" mix={inputGroup.control()} />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <StarIcon />
          <InfoIcon />
        </div>
      </div>
    </div>
  )
})

/** Text before and after the input, and below a textarea. */
export const InputGroupTextAddons = clientEntry(import.meta.url, function InputGroupTextAddons() {
  return () => (
    <div mix={stackStyles}>
      <div mix={inputGroup()}>
        <div aria-hidden="true" mix={inputGroup.addon()}>
          <span mix={inputGroup.text()}>$</span>
        </div>
        <input
          name="amount"
          inputMode="decimal"
          aria-label="Amount in USD"
          placeholder="0.00"
          mix={inputGroup.control()}
        />
        <div aria-hidden="true" mix={inputGroup.addon({ align: 'inline-end' })}>
          <span mix={inputGroup.text()}>USD</span>
        </div>
      </div>
      <div mix={inputGroup()}>
        <div mix={inputGroup.addon()}>
          <span mix={inputGroup.text()}>https://</span>
        </div>
        <input
          name="domain"
          aria-label="Domain"
          placeholder="example.com"
          mix={[inputGroup.control(), tightStartStyles]}
        />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <span mix={inputGroup.text()}>.com</span>
        </div>
      </div>
      <div mix={inputGroup()}>
        <input name="username" aria-label="Username" placeholder="Enter your username" mix={inputGroup.control()} />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <span mix={inputGroup.text()}>@company.com</span>
        </div>
      </div>
      <div mix={inputGroup()}>
        <textarea name="message" aria-label="Message" placeholder="Enter your message" mix={inputGroup.control()} />
        <div mix={inputGroup.addon({ align: 'block-end' })}>
          <span mix={[inputGroup.text(), smallTextStyles]}>120 characters left</span>
        </div>
      </div>
    </div>
  )
})

/**
 * Buttons in addons: a copy button whose icon and label say when it copied, a
 * round group whose info button opens a popover and whose star marks a
 * favorite, and a search button.
 */
export const InputGroupButtons = clientEntry(import.meta.url, function InputGroupButtons(handle: Handle) {
  let copied = false
  let favorite = false
  let reset: ReturnType<typeof setTimeout> | undefined
  handle.signal.addEventListener('abort', () => clearTimeout(reset))

  return () => (
    <div mix={stackStyles}>
      <div mix={inputGroup()}>
        <input
          name="profile"
          aria-label="Profile link"
          placeholder="https://x.com/shadcn"
          readOnly
          mix={inputGroup.control()}
        />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <button
            aria-label={copied ? 'Copied' : 'Copy'}
            title="Copy"
            mix={[
              inputGroup.button({ size: 'icon-xs' }),
              on('click', async (_event, signal) => {
                try {
                  await navigator.clipboard.writeText('https://x.com/shadcn')
                } catch {
                  return
                }
                if (signal.aborted) return
                copied = true
                clearTimeout(reset)
                reset = setTimeout(() => {
                  copied = false
                  void handle.update()
                }, 2000)
                void handle.update()
              }),
            ]}
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
          </button>
        </div>
      </div>
      <div mix={[inputGroup(), roundStyles]}>
        <div mix={inputGroup.addon()}>
          <popover.Context>
            <button
              aria-label="Connection"
              mix={[inputGroup.button({ variant: 'secondary', size: 'icon-xs' }), popover.trigger()]}
            >
              <InfoIcon />
            </button>
            <popover.Portal>
              <div aria-label="Connection" mix={[popover.content(noticePlace), noticeStyles]}>
                <p mix={noticeTitleStyles}>Your connection is not secure.</p>
                <p mix={noticeTextStyles}>You should not enter any sensitive information on this site.</p>
              </div>
            </popover.Portal>
          </popover.Context>
        </div>
        <div mix={[inputGroup.addon(), prefixStyles]}>https://</div>
        <input id="input-secure-19" name="site" aria-label="Website" mix={inputGroup.control()} />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <button
            aria-label="Favorite"
            aria-pressed={favorite ? 'true' : 'false'}
            mix={[
              inputGroup.button({ size: 'icon-xs' }),
              favoriteStyles,
              on('click', () => {
                favorite = !favorite
                void handle.update()
              }),
            ]}
          >
            <StarIcon />
          </button>
        </div>
      </div>
      <div mix={inputGroup()}>
        <input name="q" aria-label="Search" placeholder="Type to search..." mix={inputGroup.control()} />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <button mix={inputGroup.button({ variant: 'secondary' })}>Search</button>
        </div>
      </div>
    </div>
  )
})

/** A search icon before the input and its shortcut after it. */
export const InputGroupKbd = clientEntry(import.meta.url, function InputGroupKbd() {
  return () => (
    <div mix={inputGroup()}>
      <input name="q" aria-label="Search" placeholder="Search..." mix={inputGroup.control()} />
      <div mix={inputGroup.addon()}>
        <SearchIcon />
      </div>
      <div mix={inputGroup.addon({ align: 'inline-end' })}>
        <kbd mix={kbd()}>⌘K</kbd>
      </div>
    </div>
  )
})

/** A button in the addon opens a dropdown menu. */
export const InputGroupDropdown = clientEntry(import.meta.url, function InputGroupDropdown() {
  return () => (
    <div mix={tightStackStyles}>
      <div mix={inputGroup()}>
        <input name="file" aria-label="File name" placeholder="Enter file name" mix={inputGroup.control()} />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <menu.Context>
            <button aria-label="More" mix={[inputGroup.button({ variant: 'ghost', size: 'icon-xs' }), menu.trigger()]}>
              <EllipsisIcon />
            </button>
            <div mix={menu.content({ align: 'end', sideOffset: 8, alignOffset: -4 })}>
              <div mix={menu.group()}>
                <button mix={menu.item()}>Settings</button>
                <button mix={menu.item()}>Copy path</button>
                <button mix={menu.item()}>Open location</button>
              </div>
            </div>
          </menu.Context>
        </div>
      </div>
      <div mix={inputGroup()}>
        <input name="q" aria-label="Search query" placeholder="Enter search query" mix={inputGroup.control()} />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <menu.Context>
            <button mix={[inputGroup.button({ variant: 'ghost' }), searchInStyles, menu.trigger()]}>
              Search In... <ChevronDownIcon data-icon="inline-end" />
            </button>
            <div mix={menu.content({ align: 'end', sideOffset: 8, alignOffset: -4 })}>
              <div mix={menu.group()}>
                <button mix={menu.item()}>Documentation</button>
                <button mix={menu.item()}>Blog Posts</button>
                <button mix={menu.item()}>Changelog</button>
              </div>
            </div>
          </menu.Context>
        </div>
      </div>
    </div>
  )
})

/** Spinners at either end while something loads, with a status text. */
export const InputGroupSpinner = clientEntry(import.meta.url, function InputGroupSpinner() {
  return () => (
    <div mix={tightStackStyles}>
      <div mix={inputGroup()}>
        <input name="q" aria-label="Search" placeholder="Searching..." mix={inputGroup.control()} />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <Spinner />
        </div>
      </div>
      <div mix={inputGroup()}>
        <input name="job" aria-label="Job" placeholder="Processing..." mix={inputGroup.control()} />
        <div mix={inputGroup.addon()}>
          <Spinner />
        </div>
      </div>
      <div mix={inputGroup()}>
        <input name="draft" aria-label="Draft" placeholder="Saving changes..." mix={inputGroup.control()} />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <span mix={inputGroup.text()}>Saving...</span>
          <Spinner decorative />
        </div>
      </div>
      <div mix={inputGroup()}>
        <input name="data" aria-label="Data" placeholder="Refreshing data..." mix={inputGroup.control()} />
        <div mix={[inputGroup.addon(), turningStyles]}>
          <LoaderIcon />
        </div>
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <span mix={inputGroup.text()}>Please wait...</span>
        </div>
      </div>
    </div>
  )
})

/** A code editor: the file and its buttons above, the cursor's place and Run below. */
export const InputGroupCodeEditor = clientEntry(import.meta.url, function InputGroupCodeEditor() {
  return () => (
    <div mix={inputGroup()}>
      <textarea
        id="textarea-code-32"
        name="script"
        aria-label="script.js"
        placeholder="console.log('Hello, world!');"
        mix={[inputGroup.control(), editorStyles]}
      />
      <div mix={[inputGroup.addon({ align: 'block-end' }), ruleAboveStyles]}>
        <span mix={[inputGroup.text(), fillStyles]}>Line 1, Column 1</span>
        <button mix={inputGroup.button({ size: 'sm', variant: 'default' })}>
          Run <CornerDownLeftIcon data-icon="inline-end" />
        </button>
      </div>
      <div mix={[inputGroup.addon({ align: 'block-start' }), ruleBelowStyles]}>
        <span mix={[inputGroup.text(), monoStyles, fillStyles]}>
          <FileCodeIcon />
          script.js
        </span>
        <button aria-label="Refresh" mix={inputGroup.button({ size: 'icon-xs' })}>
          <RefreshCwIcon />
        </button>
        <button aria-label="Copy" mix={inputGroup.button({ variant: 'ghost', size: 'icon-xs' })}>
          <CopyIcon />
        </button>
      </div>
    </div>
  )
})

/**
 * Your own control in the group: a native textarea marked
 * data-slot="input-group-control", which grows with its text where the
 * browser supports field-sizing.
 */
export const InputGroupCustom = clientEntry(import.meta.url, function InputGroupCustom() {
  return () => (
    <div mix={inputGroup()}>
      <textarea
        data-slot="input-group-control"
        name="message"
        aria-label="Message"
        placeholder="Autoresize textarea..."
        mix={autoresizeStyles}
      />
      <div mix={[inputGroup.addon({ align: 'block-end' }), addonEndStyles]}>
        <button mix={inputGroup.button({ size: 'sm', variant: 'default' })}>Submit</button>
      </div>
    </div>
  )
})

/** Addons, spinners and a textarea's footer in Arabic, right to left. */
export const InputGroupRtl = clientEntry(
  import.meta.url,
  function InputGroupRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        search: 'بحث',
        placeholder: 'بحث...',
        searching: 'جاري البحث...',
        loading: 'جاري التحميل',
        draft: 'مسودة',
        savingChanges: 'جاري حفظ التغييرات...',
        textareaPlaceholder: 'اكتب تعليقًا...',
        results: '١٢ نتيجة',
        saving: 'جاري الحفظ...',
        textareaLabel: 'منطقة النص',
        characterCount: '٠/٢٨٠',
        post: 'نشر',
        textareaDescription: 'تذييل موضع أسفل منطقة النص.',
      },
      he: {
        search: 'חיפוש',
        placeholder: 'חפש...',
        searching: 'מחפש...',
        loading: 'טוען',
        draft: 'טיוטה',
        savingChanges: 'שומר שינויים...',
        textareaPlaceholder: 'כתוב תגובה...',
        results: '12 תוצאות',
        saving: 'שומר...',
        textareaLabel: 'אזור טקסט',
        characterCount: '0/280',
        post: 'פרסם',
        textareaDescription: 'כותרת תחתונה ממוקמת מתחת לאזור הטקסט.',
      },
      en: {
        search: 'Search',
        placeholder: 'Search...',
        searching: 'Searching...',
        loading: 'Loading',
        draft: 'Draft',
        savingChanges: 'Saving changes...',
        textareaPlaceholder: 'Write a comment...',
        results: '12 results',
        saving: 'Saving...',
        textareaLabel: 'Textarea',
        characterCount: '0/280',
        post: 'Post',
        textareaDescription: 'Footer positioned below the textarea.',
      },
    }

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]

      return (
        <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={stackStyles}>
          <div mix={[inputGroup(), narrowStyles]}>
            <input name="q" aria-label={text.search} placeholder={text.placeholder} mix={inputGroup.control()} />
            <div mix={inputGroup.addon()}>
              <SearchIcon />
            </div>
            <div mix={inputGroup.addon({ align: 'inline-end' })}>{text.results}</div>
          </div>
          <div mix={inputGroup()}>
            <input name="search" aria-label={text.search} placeholder={text.searching} mix={inputGroup.control()} />
            <div mix={inputGroup.addon({ align: 'inline-end' })}>
              <Spinner label={text.loading} />
            </div>
          </div>
          <div mix={inputGroup()}>
            <input name="draft" aria-label={text.draft} placeholder={text.savingChanges} mix={inputGroup.control()} />
            <div mix={inputGroup.addon({ align: 'inline-end' })}>
              <span mix={inputGroup.text()}>{text.saving}</span>
              <Spinner decorative />
            </div>
          </div>
          <div mix={field.group()}>
            <div mix={field()}>
              <label for="rtl-textarea" mix={field.label()}>
                {text.textareaLabel}
              </label>
              <div mix={inputGroup()}>
                <textarea
                  id="rtl-textarea"
                  name="comment"
                  placeholder={text.textareaPlaceholder}
                  aria-describedby="rtl-textarea-hint"
                  mix={inputGroup.control()}
                />
                <div mix={inputGroup.addon({ align: 'block-end' })}>
                  <span mix={[inputGroup.text(), fillStyles]}>{text.characterCount}</span>
                  <button mix={inputGroup.button({ variant: 'default', size: 'sm' })}>{text.post}</button>
                </div>
              </div>
              <p id="rtl-textarea-hint" mix={field.description()}>
                {text.textareaDescription}
              </p>
            </div>
          </div>
        </div>
      )
    }
  },
)

/** A plain input beside input groups, and a group that is disabled or invalid. */
export const InputGroupBasic = clientEntry(import.meta.url, function InputGroupBasic() {
  return () => (
    <div mix={field.group()}>
      <div mix={field()}>
        <label for="input-group-demo-plain" mix={field.label()}>
          Customer (plain input)
        </label>
        <input id="input-group-demo-plain" placeholder="Acme Labs" mix={input()} />
      </div>
      <div mix={field()}>
        <label for="input-group-demo-group" mix={field.label()}>
          Customer (input group)
        </label>
        <div mix={inputGroup()}>
          <input id="input-group-demo-group" placeholder="Acme Labs" mix={inputGroup.control()} />
        </div>
      </div>
      <div mix={field({ disabled: true })}>
        <label for="input-group-demo-disabled" mix={field.label()}>
          Workspace
        </label>
        <div mix={inputGroup()}>
          <input id="input-group-demo-disabled" defaultValue="Acme Labs" disabled mix={inputGroup.control()} />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <span mix={inputGroup.text()}>Locked</span>
          </div>
        </div>
      </div>
      <div mix={field({ invalid: true })}>
        <label for="input-group-demo-invalid" mix={field.label()}>
          VAT number
        </label>
        <div mix={inputGroup()}>
          <input
            id="input-group-demo-invalid"
            defaultValue="123.456"
            aria-invalid={true}
            aria-describedby="input-group-demo-invalid-error"
            mix={inputGroup.control()}
          />
          <div mix={inputGroup.addon()}>
            <span mix={inputGroup.text()}>CHE-</span>
          </div>
        </div>
        <FieldError
          id="input-group-demo-invalid-error"
          errors={[{ message: 'Enter all nine digits, such as 123.456.789.' }]}
        />
      </div>
    </div>
  )
})

/** Icons and text at the start, at the end, above and below the input. */
export const InputGroupWithAddons = clientEntry(import.meta.url, function InputGroupWithAddons() {
  return () => (
    <div mix={field.group()}>
      <div mix={field()}>
        <label for="input-group-demo-search" mix={field.label()}>
          Search invoices
        </label>
        <div mix={inputGroup()}>
          <input
            id="input-group-demo-search"
            type="search"
            placeholder="Number or customer"
            mix={inputGroup.control()}
          />
          <div mix={inputGroup.addon()}>
            <SearchIcon />
          </div>
        </div>
      </div>
      <div mix={field()}>
        <label for="input-group-demo-email" mix={field.label()}>
          Billing email
        </label>
        <div mix={inputGroup()}>
          <input
            id="input-group-demo-email"
            type="email"
            placeholder="billing@acme.example"
            mix={inputGroup.control()}
          />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <MailIcon />
          </div>
        </div>
      </div>
      <div mix={field()}>
        <label for="input-group-demo-amount" mix={field.label()}>
          Amount
        </label>
        <div mix={inputGroup()}>
          <input id="input-group-demo-amount" inputMode="decimal" placeholder="0.00" mix={inputGroup.control()} />
          <div mix={inputGroup.addon()}>
            <span mix={inputGroup.text()}>CHF</span>
          </div>
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <span mix={inputGroup.text()}>incl. VAT</span>
          </div>
        </div>
      </div>
      <div mix={field()}>
        <label for="input-group-demo-reference" mix={field.label()}>
          Reference (block-start)
        </label>
        <div mix={inputGroup()}>
          <input id="input-group-demo-reference" placeholder="PO-2026-118" mix={inputGroup.control()} />
          <div mix={inputGroup.addon({ align: 'block-start' })}>
            <span mix={inputGroup.text()}>Purchase order</span>
            <InfoIcon />
          </div>
        </div>
      </div>
      <div mix={field()}>
        <label for="input-group-demo-memo" mix={field.label()}>
          Memo (block-end)
        </label>
        <div mix={inputGroup()}>
          <input id="input-group-demo-memo" placeholder="Shown on the invoice" mix={inputGroup.control()} />
          <div mix={inputGroup.addon({ align: 'block-end' })}>
            <span mix={inputGroup.text()}>Up to 80 characters</span>
          </div>
        </div>
      </div>
      <div mix={field()}>
        <label for="input-group-demo-iban" mix={field.label()}>
          IBAN
        </label>
        <div mix={inputGroup()}>
          <input
            id="input-group-demo-iban"
            placeholder="CH93 0076 2011 6238 5295 7"
            aria-describedby="input-group-demo-iban-hint"
            mix={inputGroup.control()}
          />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <InfoIcon />
          </div>
        </div>
        <p id="input-group-demo-iban-hint" mix={field.description()}>
          We pay refunds to this account.
        </p>
      </div>
      <div mix={field()}>
        <label for="input-group-demo-label" mix={field.label()}>
          Label inside the group
        </label>
        <div mix={inputGroup()}>
          <div mix={inputGroup.addon()}>
            <label for="input-group-demo-label" mix={field.label()}>
              Ref.
            </label>
          </div>
          <input id="input-group-demo-label" placeholder="INV-0042" mix={inputGroup.control()} />
        </div>
        <div mix={inputGroup()}>
          <input aria-label="Department (optional)" placeholder="Department" mix={inputGroup.control()} />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <span mix={inputGroup.text()}>(optional)</span>
          </div>
        </div>
      </div>
    </div>
  )
})

/** Buttons in every variant beside the input. Each keeps type="button", so none submits a form. */
export const InputGroupWithButtons = clientEntry(import.meta.url, function InputGroupWithButtons() {
  return () => (
    <div mix={field.group()}>
      <div mix={field()}>
        <label for="input-group-demo-button-default" mix={field.label()}>
          Coupon
        </label>
        <div mix={inputGroup()}>
          <input id="input-group-demo-button-default" placeholder="SPRING26" mix={inputGroup.control()} />
          <div mix={inputGroup.addon()}>
            <button mix={inputGroup.button()}>Ghost</button>
          </div>
        </div>
        <div mix={inputGroup()}>
          <input aria-label="Coupon (outline)" mix={inputGroup.control()} />
          <div mix={inputGroup.addon()}>
            <button mix={inputGroup.button({ variant: 'outline' })}>Outline</button>
          </div>
        </div>
        <div mix={inputGroup()}>
          <input aria-label="Coupon (secondary)" mix={inputGroup.control()} />
          <div mix={inputGroup.addon()}>
            <button mix={inputGroup.button({ variant: 'secondary' })}>Secondary</button>
          </div>
        </div>
        <div mix={inputGroup()}>
          <input aria-label="Coupon (at the end)" mix={inputGroup.control()} />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <button mix={inputGroup.button({ variant: 'secondary' })}>Apply</button>
          </div>
        </div>
        <div mix={inputGroup()}>
          <input aria-label="Attachment name" defaultValue="receipt-0042.pdf" mix={inputGroup.control()} />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <button aria-label="Remove attachment" mix={inputGroup.button({ size: 'icon-xs', variant: 'secondary' })}>
              <TrashIcon />
            </button>
          </div>
        </div>
        <div mix={inputGroup()}>
          <input aria-label="Search with a small button" mix={inputGroup.control()} />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <button mix={inputGroup.button({ size: 'sm', variant: 'default' })}>Search</button>
          </div>
        </div>
        <div mix={inputGroup()}>
          <input aria-label="Search with a small icon button" mix={inputGroup.control()} />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <button aria-label="Search" mix={inputGroup.button({ size: 'icon-sm' })}>
              <SearchIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
})

/**
 * Copies the invoice link with the browser's clipboard. The button's label
 * and a status say whether it worked.
 */
export const InputGroupCopyLink = clientEntry(import.meta.url, function InputGroupCopyLink(handle: Handle) {
  let state: 'idle' | 'copied' | 'failed' = 'idle'

  return () => (
    <div mix={field()}>
      <label for="input-group-demo-link" mix={field.label()}>
        Invoice link
      </label>
      <div mix={inputGroup()}>
        <input
          id="input-group-demo-link"
          readOnly
          defaultValue="https://pay.example/inv/0042"
          aria-describedby="input-group-demo-link-status"
          mix={inputGroup.control()}
        />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <button
            aria-label={state === 'copied' ? 'Copied' : 'Copy link'}
            mix={[
              inputGroup.button({ size: 'icon-xs' }),
              on('click', async (event, signal) => {
                let link = event.currentTarget.closest('[data-slot="input-group"]')?.querySelector('input')
                try {
                  await navigator.clipboard.writeText(link?.value ?? '')
                  state = 'copied'
                } catch {
                  state = 'failed'
                }
                if (!signal.aborted) void handle.update()
              }),
            ]}
          >
            {state === 'copied' ? <CheckIcon /> : <CopyIcon />}
          </button>
        </div>
      </div>
      <p id="input-group-demo-link-status" role="status" mix={field.description()}>
        {state === 'copied'
          ? 'Copied to the clipboard.'
          : state === 'failed'
            ? 'The browser refused the clipboard. Select the link and copy it yourself.'
            : 'Anyone with the link can pay this invoice.'}
      </p>
    </div>
  )
})

/** Keys, a result count, a status mark, a disabled search and a loading field. */
export const InputGroupWithKbd = clientEntry(import.meta.url, function InputGroupWithKbd() {
  return () => (
    <div mix={field.group()}>
      <div mix={field()}>
        <label for="input-group-demo-kbd" mix={field.label()}>
          Command search
        </label>
        <div mix={inputGroup()}>
          <input id="input-group-demo-kbd" placeholder="Jump to…" mix={inputGroup.control()} />
          <div mix={inputGroup.addon()}>
            <kbd mix={kbd()}>⌘K</kbd>
          </div>
        </div>
        <div mix={inputGroup()}>
          <input aria-label="Ask the assistant" placeholder="Ask about an invoice…" mix={inputGroup.control()} />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>Ask</div>
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <kbd mix={kbd()}>Tab</kbd>
          </div>
        </div>
        <div mix={inputGroup()}>
          <input aria-label="Copy a reference" placeholder="Reference" mix={inputGroup.control()} />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <kbd mix={kbd.group()}>
              <kbd mix={kbd()}>Ctrl</kbd>
              <kbd mix={kbd()}>C</kbd>
            </kbd>
          </div>
        </div>
      </div>
      <div mix={field()}>
        <label for="input-group-demo-handle" mix={field.label()}>
          Workspace handle
        </label>
        <div mix={inputGroup()}>
          <input
            id="input-group-demo-handle"
            defaultValue="acme-labs"
            aria-describedby="input-group-demo-handle-hint"
            mix={inputGroup.control()}
          />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <span mix={availableStyles}>
              <CheckIcon />
            </span>
          </div>
        </div>
        <p id="input-group-demo-handle-hint" mix={[field.description(), availableTextStyles]}>
          This handle is available.
        </p>
      </div>
      <div mix={inputGroup()}>
        <input
          type="search"
          aria-label="Search the documentation"
          placeholder="Search the documentation"
          mix={inputGroup.control()}
        />
        <div mix={inputGroup.addon()}>
          <SearchIcon />
        </div>
        <div mix={inputGroup.addon({ align: 'inline-end' })}>12 results</div>
      </div>
      <div data-disabled="true" mix={inputGroup()}>
        <input
          type="search"
          aria-label="Search the archive"
          placeholder="Search the archive"
          disabled
          mix={inputGroup.control()}
        />
        <div mix={inputGroup.addon()}>
          <SearchIcon />
        </div>
        <div mix={inputGroup.addon({ align: 'inline-end' })}>Disabled</div>
      </div>
      <div mix={columnsStyles}>
        <div mix={field()}>
          <label for="input-group-demo-first" mix={field.label()}>
            First name
          </label>
          <div mix={inputGroup()}>
            <input id="input-group-demo-first" placeholder="Ada" autocomplete="given-name" mix={inputGroup.control()} />
            <div mix={inputGroup.addon({ align: 'inline-end' })}>
              <InfoIcon />
            </div>
          </div>
        </div>
        <div mix={field()}>
          <label for="input-group-demo-last" mix={field.label()}>
            Last name
          </label>
          <div mix={inputGroup()}>
            <input
              id="input-group-demo-last"
              placeholder="Lovelace"
              autocomplete="family-name"
              mix={inputGroup.control()}
            />
            <div mix={inputGroup.addon({ align: 'inline-end' })}>
              <InfoIcon />
            </div>
          </div>
        </div>
      </div>
      <div mix={field({ disabled: true })}>
        <label for="input-group-demo-loading" mix={field.label()}>
          Company (checking the register)
        </label>
        <div data-disabled="true" mix={inputGroup()}>
          <input
            id="input-group-demo-loading"
            defaultValue="Acme Labs"
            disabled
            aria-describedby="input-group-demo-loading-hint"
            mix={inputGroup.control()}
          />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <Spinner label="Checking" />
          </div>
        </div>
        <p id="input-group-demo-loading-hint" mix={field.description()}>
          The field opens again once the check is done.
        </p>
      </div>
    </div>
  )
})

/** A card whose form sends its fields to action. */
export const InputGroupInCard = clientEntry(
  import.meta.url,
  function InputGroupInCard(handle: Handle<{ action: string }>) {
    return () => (
      <div mix={card()}>
        <div mix={card.header()}>
          <h3 mix={card.title()}>Billing contact</h3>
          <div mix={card.description()}>Where we send invoices and questions about them.</div>
        </div>
        <div mix={card.content()}>
          <form id="input-group-demo-card" action={handle.props.action} method="get" mix={formStyles}>
            <div mix={field.group()}>
              <div mix={field()}>
                <label for="input-group-demo-card-email" mix={field.label()}>
                  Email address
                </label>
                <div mix={inputGroup()}>
                  <input
                    id="input-group-demo-card-email"
                    name="email"
                    type="email"
                    placeholder="billing@acme.example"
                    autocomplete="email"
                    required
                    mix={inputGroup.control()}
                  />
                  <div mix={inputGroup.addon({ align: 'inline-end' })}>
                    <MailIcon />
                  </div>
                </div>
              </div>
              <div mix={field()}>
                <label for="input-group-demo-card-website" mix={field.label()}>
                  Website
                </label>
                <div mix={inputGroup()}>
                  <div mix={inputGroup.addon()}>
                    <span mix={inputGroup.text()}>https://</span>
                  </div>
                  <input
                    id="input-group-demo-card-website"
                    name="website"
                    placeholder="acme.example"
                    autocomplete="url"
                    mix={inputGroup.control()}
                  />
                  <div mix={inputGroup.addon({ align: 'inline-end' })}>
                    <ExternalLinkIcon />
                  </div>
                </div>
              </div>
              <div mix={field()}>
                <label for="input-group-demo-card-notes" mix={field.label()}>
                  Notes for accounts payable
                </label>
                <div mix={inputGroup()}>
                  <textarea
                    id="input-group-demo-card-notes"
                    name="notes"
                    placeholder="PO numbers, cost centers…"
                    aria-describedby="input-group-demo-card-notes-hint"
                    mix={[inputGroup.control(), tallStyles]}
                  />
                  <div mix={inputGroup.addon({ align: 'block-end' })}>
                    <span id="input-group-demo-card-notes-hint" mix={inputGroup.text()}>
                      Up to 500 characters
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
        <div mix={card.footer()}>
          <button type="reset" form="input-group-demo-card" mix={button({ variant: 'outline' })}>
            Reset
          </button>
          <button type="submit" form="input-group-demo-card" mix={button()}>
            Save contact
          </button>
        </div>
      </div>
    )
  },
)

/** Textareas with addons above and below, buttons and a code editor's frame. */
export const InputGroupTextareas = clientEntry(import.meta.url, function InputGroupTextareas() {
  return () => (
    <div mix={field.group()}>
      <div mix={field()}>
        <label for="input-group-demo-textarea-plain" mix={field.label()}>
          Note (plain textarea)
        </label>
        <textarea id="input-group-demo-textarea-plain" placeholder="Thanks for your order." mix={textarea()} />
      </div>
      <div mix={field()}>
        <label for="input-group-demo-textarea" mix={field.label()}>
          Note (input group)
        </label>
        <div mix={inputGroup()}>
          <textarea id="input-group-demo-textarea" placeholder="Thanks for your order." mix={inputGroup.control()} />
        </div>
      </div>
      <div mix={field({ invalid: true })}>
        <label for="input-group-demo-textarea-invalid" mix={field.label()}>
          Dispute reason
        </label>
        <div mix={inputGroup()}>
          <textarea
            id="input-group-demo-textarea-invalid"
            aria-invalid={true}
            aria-describedby="input-group-demo-textarea-invalid-error"
            mix={inputGroup.control()}
          />
        </div>
        <FieldError
          id="input-group-demo-textarea-invalid-error"
          errors={[{ message: 'Tell us what is wrong with the invoice.' }]}
        />
      </div>
      <div mix={field({ disabled: true })}>
        <label for="input-group-demo-textarea-disabled" mix={field.label()}>
          Archived note
        </label>
        <div mix={inputGroup()}>
          <textarea
            id="input-group-demo-textarea-disabled"
            defaultValue="Paid in full on 3 March."
            disabled
            mix={inputGroup.control()}
          />
        </div>
      </div>
      <div mix={field()}>
        <label for="input-group-demo-prompt" mix={field.label()}>
          Question (block-start)
        </label>
        <div mix={inputGroup()}>
          <textarea id="input-group-demo-prompt" mix={inputGroup.control()} />
          <div mix={inputGroup.addon({ align: 'block-start' })}>
            <span mix={[inputGroup.text(), fillStyles]}>Ask about this invoice</span>
            <InfoIcon />
          </div>
        </div>
      </div>
      <div mix={field()}>
        <label for="input-group-demo-reply" mix={field.label()}>
          Reply (block-end)
        </label>
        <div mix={inputGroup()}>
          <textarea id="input-group-demo-reply" placeholder="Write a reply…" mix={inputGroup.control()} />
          <div mix={inputGroup.addon({ align: 'block-end' })}>
            <span mix={[inputGroup.text(), fillStyles]}>Replies go to the customer</span>
            <button aria-label="Send" mix={[inputGroup.button({ variant: 'default', size: 'icon-xs' }), roundStyles]}>
              <ArrowUpIcon />
            </button>
          </div>
        </div>
      </div>
      <div mix={field()}>
        <label for="input-group-demo-comment" mix={field.label()}>
          Comment (buttons)
        </label>
        <div mix={inputGroup()}>
          <textarea
            id="input-group-demo-comment"
            placeholder="Share your thoughts…"
            mix={[inputGroup.control(), tallStyles]}
          />
          <div mix={[inputGroup.addon({ align: 'block-end' }), addonEndStyles]}>
            <button mix={inputGroup.button({ size: 'sm' })}>Cancel</button>
            <button mix={inputGroup.button({ size: 'sm', variant: 'default' })}>Post comment</button>
          </div>
        </div>
      </div>
      <div mix={field()}>
        <label for="input-group-demo-code" mix={field.label()}>
          Webhook script
        </label>
        <div mix={inputGroup()}>
          <textarea
            id="input-group-demo-code"
            spellcheck="false"
            placeholder="export default (invoice) => invoice.total"
            mix={[inputGroup.control(), codeStyles]}
          />
          <div mix={[inputGroup.addon({ align: 'block-start' }), ruleBelowStyles]}>
            <span mix={[inputGroup.text(), monoStyles, fillStyles]}>
              <CodeIcon />
              on-paid.js
            </span>
            <button aria-label="Copy the script" mix={inputGroup.button({ size: 'icon-xs' })}>
              <CopyIcon />
            </button>
            <button aria-label="Clear the script" mix={inputGroup.button({ size: 'icon-xs' })}>
              <XIcon />
            </button>
          </div>
          <div mix={[inputGroup.addon({ align: 'block-end' }), ruleAboveStyles]}>
            <span mix={[inputGroup.text(), fillStyles]}>Line 1, column 1</span>
            <span mix={inputGroup.text()}>JavaScript</span>
          </div>
        </div>
      </div>
    </div>
  )
})

/** An input group joined to text in a button group. */
export const InputGroupInButtonGroup = clientEntry(import.meta.url, function InputGroupInButtonGroup() {
  return () => (
    <div mix={field()}>
      <label for="input-group-demo-domain" mix={field.label()}>
        Custom domain
      </label>
      <div mix={buttonGroup()}>
        <div mix={buttonGroup.text()}>https://</div>
        <div mix={inputGroup()}>
          <input id="input-group-demo-domain" placeholder="acme" mix={inputGroup.control()} />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <InfoIcon />
          </div>
        </div>
        <div mix={buttonGroup.text()}>.com</div>
      </div>
    </div>
  )
})

/**
 * A search form that sends its query to action. Its buttons keep their
 * types: Clear resets the form and Search submits it.
 */
export const InputGroupSearchForm = clientEntry(
  import.meta.url,
  function InputGroupSearchForm(handle: Handle<{ action: string }>) {
    return () => (
      <form role="search" action={handle.props.action} method="get" mix={formStyles}>
        <div mix={inputGroup()}>
          <input
            type="search"
            name="q"
            aria-label="Search invoices"
            placeholder="Number or customer"
            required
            mix={inputGroup.control()}
          />
          <div mix={inputGroup.addon()}>
            <SearchIcon />
          </div>
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <button type="reset" aria-label="Clear" mix={inputGroup.button({ size: 'icon-xs' })}>
              <XIcon />
            </button>
            <button type="submit" name="scope" value="invoices" mix={inputGroup.button({ variant: 'secondary' })}>
              Search
            </button>
          </div>
        </div>
      </form>
    )
  },
)

const limit = 280

/**
 * A reply with a live count. Over the limit, the textarea turns invalid and
 * names its error; its focus and its description links stay as the text changes.
 */
export const InputGroupCounter = clientEntry(import.meta.url, function InputGroupCounter(handle: Handle) {
  let length = 0

  return () => {
    let over = length > limit

    return (
      <div mix={field({ invalid: over })}>
        <label for="input-group-demo-counter" mix={field.label()}>
          Message to the customer
        </label>
        <div mix={inputGroup()}>
          <textarea
            id="input-group-demo-counter"
            name="message"
            aria-invalid={over}
            aria-describedby={
              over ? 'input-group-demo-counter-count input-group-demo-counter-error' : 'input-group-demo-counter-count'
            }
            mix={[
              inputGroup.control(),
              on('input', (event) => {
                length = event.currentTarget.value.length
                void handle.update()
              }),
            ]}
          />
          <div mix={inputGroup.addon({ align: 'block-end' })}>
            <span id="input-group-demo-counter-count" mix={inputGroup.text()}>
              {length}/{limit} characters
            </span>
          </div>
        </div>
        {over ? (
          <FieldError
            id="input-group-demo-counter-error"
            errors={[{ message: `Shorten the message by ${length - limit} characters.` }]}
          />
        ) : null}
      </div>
    )
  }
})

/**
 * Any control marked data-slot="input-group-control" joins the group's ring:
 * here a native select for the currency beside an amount.
 */
export const InputGroupCustomControl = clientEntry(import.meta.url, function InputGroupCustomControl() {
  return () => (
    <div mix={field()}>
      <label for="input-group-demo-price" mix={field.label()}>
        Price
      </label>
      <div mix={inputGroup()}>
        <label for="input-group-demo-currency" mix={visuallyHiddenStyles}>
          Currency
        </label>
        <select id="input-group-demo-currency" name="currency" data-slot="input-group-control" mix={currencyStyles}>
          <option value="CHF">CHF</option>
          <option value="EUR">EUR</option>
          <option value="USD">USD</option>
        </select>
        <input
          id="input-group-demo-price"
          name="price"
          inputMode="decimal"
          placeholder="0.00"
          mix={inputGroup.control()}
        />
      </div>
    </div>
  )
})
