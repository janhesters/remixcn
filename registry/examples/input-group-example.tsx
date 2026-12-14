// RemixCN Input Group examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { CheckIcon, ChevronDownIcon, CopyIcon, EllipsisIcon, Icon, SearchIcon, XIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { buttonGroup } from '#remixcn/ui/button-group.tsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  dropdownMenuTrigger,
} from '#remixcn/ui/dropdown-menu.tsx'
import { field, FieldError } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'
import { kbd } from '#remixcn/ui/kbd.tsx'
import { Popover, PopoverContent, popoverTrigger } from '#remixcn/ui/popover.tsx'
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
const roundStyles = css({ borderRadius: '9999px' })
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
})
const noticeTitleStyles = css({ margin: 0, fontWeight: 500 })
const noticeTextStyles = css({ margin: 0, marginBlockStart: space(1) })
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
  paddingInline: space(3),
  paddingBlock: space(2.5),
  '&:focus-visible': { outline: 'none' },
  '@media (min-width: 48rem)': { fontSize: 'var(--text-sm)' },
})
const currencyStyles = css({
  flex: '0 0 auto',
  minHeight: `calc(${space(9)} - 2px)`,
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

// Icons drawn for these examples, on the 24 by 24 grid of icons.tsx.

function InfoIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16.5V11M12 7.5h.01" />
    </Icon>
  )
}

function MailIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </Icon>
  )
}

function LinkIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
    </Icon>
  )
}

function ArrowUpIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 19.5v-15M5.5 11 12 4.5l6.5 6.5" />
    </Icon>
  )
}

function TrashIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 12.5h9l1-12.5" />
    </Icon>
  )
}

function CodeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
    </Icon>
  )
}

function CreditCardIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="M2.5 10h19" />
    </Icon>
  )
}

function StarIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z" />
    </Icon>
  )
}

function EyeOffIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M10.5 6.2A9 9 0 0 1 12 6c5 0 8.5 4.3 9.5 6a15 15 0 0 1-2.8 3.4M6.5 7.6C4.4 8.9 3 10.8 2.5 12c1 1.7 4.5 6 9.5 6a9 9 0 0 0 4.2-1M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18" />
    </Icon>
  )
}

function FileCodeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M14 3H6.5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8.5zM14 3v5.5h5.5M10 12.5l-2 2 2 2M14 12.5l2 2-2 2" />
    </Icon>
  )
}

function CornerDownLeftIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M19.5 5v6.5a3 3 0 0 1-3 3h-12M8.5 10.5l-4 4 4 4" />
    </Icon>
  )
}

function ScriptFileIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
      <path d="M11 9.5v5.5a1.5 1.5 0 0 1-3 0M16.5 10a1.8 1.8 0 0 0-1.6-.8c-.9 0-1.6.6-1.6 1.3 0 1.9 3.5 1.1 3.5 3.1 0 .8-.8 1.4-1.8 1.4a2 2 0 0 1-1.9-.9" />
    </Icon>
  )
}

function RefreshIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4" />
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
          <Popover>
            <button
              aria-label="Connection"
              mix={[inputGroup.button({ variant: 'secondary', size: 'icon-xs' }), popoverTrigger()]}
            >
              <InfoIcon />
            </button>
            <PopoverContent align="start" aria-label="Connection" mix={noticeStyles}>
              <p mix={noticeTitleStyles}>Your connection is not secure.</p>
              <p mix={noticeTextStyles}>You should not enter any sensitive information on this site.</p>
            </PopoverContent>
          </Popover>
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
          <DropdownMenu>
            <button
              aria-label="More"
              mix={[inputGroup.button({ variant: 'ghost', size: 'icon-xs' }), dropdownMenuTrigger()]}
            >
              <EllipsisIcon />
            </button>
            <DropdownMenuContent align="end" sideOffset={8} alignOffset={-4}>
              <DropdownMenuGroup>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem>Copy path</DropdownMenuItem>
                <DropdownMenuItem>Open location</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div mix={inputGroup()}>
        <input name="q" aria-label="Search query" placeholder="Enter search query" mix={inputGroup.control()} />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <DropdownMenu>
            <button mix={[inputGroup.button({ variant: 'ghost' }), searchInStyles, dropdownMenuTrigger()]}>
              Search In... <ChevronDownIcon data-icon="inline-end" />
            </button>
            <DropdownMenuContent align="end" sideOffset={8} alignOffset={-4}>
              <DropdownMenuGroup>
                <DropdownMenuItem>Documentation</DropdownMenuItem>
                <DropdownMenuItem>Blog Posts</DropdownMenuItem>
                <DropdownMenuItem>Changelog</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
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
        <div mix={inputGroup.addon()}>
          <Spinner decorative />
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
          <ScriptFileIcon />
          script.js
        </span>
        <button aria-label="Refresh" mix={inputGroup.button({ size: 'icon-xs' })}>
          <RefreshIcon />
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
export const InputGroupRtl = clientEntry(import.meta.url, function InputGroupRtl() {
  return () => (
    <div dir="rtl" lang="ar" mix={stackStyles}>
      <div mix={[inputGroup(), narrowStyles]}>
        <input name="q" aria-label="بحث" placeholder="بحث..." mix={inputGroup.control()} />
        <div mix={inputGroup.addon()}>
          <SearchIcon />
        </div>
        <div mix={inputGroup.addon({ align: 'inline-end' })}>١٢ نتيجة</div>
      </div>
      <div mix={inputGroup()}>
        <input name="search" aria-label="بحث" placeholder="جاري البحث..." mix={inputGroup.control()} />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <Spinner label="جاري التحميل" />
        </div>
      </div>
      <div mix={inputGroup()}>
        <input name="draft" aria-label="مسودة" placeholder="جاري حفظ التغييرات..." mix={inputGroup.control()} />
        <div mix={inputGroup.addon({ align: 'inline-end' })}>
          <span mix={inputGroup.text()}>جاري الحفظ...</span>
          <Spinner decorative />
        </div>
      </div>
      <div mix={field.group()}>
        <div mix={field()}>
          <label for="rtl-textarea" mix={field.label()}>
            منطقة النص
          </label>
          <div mix={inputGroup()}>
            <textarea
              id="rtl-textarea"
              name="comment"
              placeholder="اكتب تعليقًا..."
              aria-describedby="rtl-textarea-hint"
              mix={inputGroup.control()}
            />
            <div mix={inputGroup.addon({ align: 'block-end' })}>
              <span mix={[inputGroup.text(), fillStyles]}>٠/٢٨٠</span>
              <button mix={inputGroup.button({ variant: 'default', size: 'sm' })}>نشر</button>
            </div>
          </div>
          <p id="rtl-textarea-hint" mix={field.description()}>
            تذييل موضع أسفل منطقة النص.
          </p>
        </div>
      </div>
    </div>
  )
})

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
      <Card>
        <CardHeader>
          <CardTitle level={3}>Billing contact</CardTitle>
          <CardDescription>Where we send invoices and questions about them.</CardDescription>
        </CardHeader>
        <CardContent>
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
                    <LinkIcon />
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
        </CardContent>
        <CardFooter>
          <button type="reset" form="input-group-demo-card" mix={button({ variant: 'outline' })}>
            Reset
          </button>
          <button type="submit" form="input-group-demo-card" mix={button()}>
            Save contact
          </button>
        </CardFooter>
      </Card>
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
