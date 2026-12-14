// RemixCN Bubble examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { CheckIcon, ChevronDownIcon, Icon, InfoIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { bubble } from '#remixcn/ui/bubble.tsx'
import { button } from '#remixcn/ui/button.tsx'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '#remixcn/ui/popover.tsx'
import { toast } from '#remixcn/ui/sonner.tsx'
import { tooltip } from '#remixcn/ui/tooltip.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
// shadcn's frame: a column up to 24rem wide, with room above and below.
const column = (gap: number) =>
  css({
    display: 'flex',
    flexDirection: 'column',
    gap: space(gap),
    width: '100%',
    maxWidth: '24rem',
    marginInline: 'auto',
    minWidth: 0,
    paddingBlock: space(12),
  })
const columnStyles = column(8)
const roomyColumnStyles = column(12)
const tightColumnStyles = column(4)
const paragraphStyles = css({ margin: 0, '& + &': { marginBlockStart: space(4) } })
const codeStyles = css({
  paddingInline: space(1),
  paddingBlock: space(0.5),
  borderRadius: 'var(--radius-sm)',
  backgroundColor: 'var(--muted)',
  fontFamily: 'var(--font-mono)',
  fontSize: '0.875em',
})
const preLineStyles = css({ whiteSpace: 'pre-line' })
const moreStyles = css({
  gap: space(1),
  height: 'auto',
  padding: 0,
  color: 'var(--muted-foreground)',
  '&[aria-expanded="true"] svg': { rotate: '180deg' },
})
const errorTriggerStyles = css({ '&[aria-expanded="true"]': { color: 'var(--destructive)' } })
const smallTextStyles = css({ fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)' })
// The arrow points onward, so it mirrors in right-to-left text.
const linkStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: space(1.5),
  '& svg': { flexShrink: 0, width: '1rem', height: '1rem' },
  '& svg:dir(rtl)': { transform: 'scaleX(-1)' },
})

export function ThumbsUpIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M7.5 10.5v9h-3v-9h3Z" />
      <path d="M7.5 10.5 11 4a2.2 2.2 0 0 1 3 2.5l-.8 3.5h5a2 2 0 0 1 2 2.4l-1.2 5.5a2 2 0 0 1-2 1.6H7.5" />
    </Icon>
  )
}

export function ArrowRightIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5" />
    </Icon>
  )
}

/** A short thread: bubbles on both sides, a group from one sender, and reactions. */
export function BubbleDemo() {
  return () => (
    <div mix={columnStyles}>
      <div mix={bubble({ align: 'end' })}>
        <div mix={bubble.content()}>Hey there! what's up?</div>
      </div>
      <div mix={bubble.group()}>
        <div mix={bubble({ variant: 'muted' })}>
          <div mix={bubble.content()}>Hey! Want to see chat bubbles?</div>
        </div>
        <div mix={bubble({ variant: 'muted' })}>
          <div mix={bubble.content()}>I can group messages, switch sides, and keep the whole thread easy to scan.</div>
          <div role="img" aria-label="Reaction: thumbs up" mix={bubble.reactions()}>
            <span>👍</span>
          </div>
        </div>
      </div>
      <div mix={bubble({ align: 'end' })}>
        <div mix={bubble.content()}>Sure. Hit me with your best demo.</div>
      </div>
      <div mix={bubble({ variant: 'muted' })}>
        <div mix={bubble.content()}>Yes. You are reading a demo that is demoing itself. Very meta. Very on-brand.</div>
        <div role="img" aria-label="Reactions: thumbs up, fire, eyes, and 2 more" mix={bubble.reactions()}>
          <span>👍</span>
          <span>🔥</span>
          <span>👀</span>
          <span>+2</span>
        </div>
      </div>
    </div>
  )
}

/** The seven looks. Each says what it's for in its text, so color isn't the only sign. */
export function BubbleVariants() {
  return () => (
    <div mix={roomyColumnStyles}>
      <div mix={bubble()}>
        <div mix={bubble.content()}>This is the default primary bubble.</div>
      </div>
      <div mix={bubble({ variant: 'secondary', align: 'end' })}>
        <div mix={bubble.content()}>This is the secondary variant.</div>
      </div>
      <div mix={bubble({ variant: 'muted' })}>
        <div mix={bubble.content()}>This one is muted. It uses a lower emphasis color for the chat bubble.</div>
        <div role="img" aria-label="Reaction: thumbs up" mix={bubble.reactions()}>
          <span>👍</span>
        </div>
      </div>
      <div mix={bubble({ variant: 'tinted', align: 'end' })}>
        <div mix={bubble.content()}>This one is tinted. The tint is a softer color derived from the primary color.</div>
      </div>
      <div mix={bubble({ variant: 'outline' })}>
        <div mix={bubble.content()}>We can also use an outlined variant.</div>
      </div>
      <div mix={bubble({ variant: 'destructive', align: 'end' })}>
        <div mix={bubble.content()}>Or a destructive variant with a reaction.</div>
        <div role="img" aria-label="Reaction: fire" mix={bubble.reactions()}>
          <span>🔥</span>
        </div>
      </div>
      <div mix={bubble({ variant: 'ghost' })}>
        <div mix={bubble.content()}>
          <p mix={paragraphStyles}>
            Ghost bubbles work for assistant text, <strong>markdown</strong>, and other content that should not be
            framed.
          </p>
          <p mix={paragraphStyles}>
            This is perfect for assistant messages that should not have a frame and can take the full width of the
            container. You can also render <code mix={codeStyles}>code</code> in it.
          </p>
          <p mix={paragraphStyles}>Ghost bubbles are full width and can take the full width of the container.</p>
        </div>
      </div>
    </div>
  )
}

/** Start bubbles for the other person and end bubbles for you. */
export function BubbleAlignment() {
  return () => (
    <div mix={columnStyles}>
      <div mix={bubble({ variant: 'muted' })}>
        <div mix={bubble.content()}>This bubble is aligned to the start. This is the default alignment.</div>
      </div>
      <div mix={bubble({ align: 'end' })}>
        <div mix={bubble.content()}>This bubble is aligned to the end. Use this for user messages.</div>
      </div>
    </div>
  )
}

/** Consecutive bubbles from one sender share a group, which keeps them close together. */
export function BubbleGrouped() {
  return () => (
    <div mix={columnStyles}>
      <div mix={bubble({ variant: 'muted' })}>
        <div mix={bubble.content()}>Can you tell me what's the issue?</div>
      </div>
      <div mix={bubble.group()}>
        <div mix={bubble({ align: 'end' })}>
          <div mix={bubble.content()}>You tell me!</div>
        </div>
        <div mix={bubble({ align: 'end' })}>
          <div mix={bubble.content()}>It worked yesterday. You broke it!</div>
        </div>
        <div mix={bubble({ align: 'end' })}>
          <div mix={bubble.content()}>Find the bug and fix it.</div>
          <div role="img" aria-label="Reactions: eyes" mix={bubble.reactions({ align: 'start' })}>
            <span>👀</span>
          </div>
        </div>
      </div>
      <div mix={bubble({ variant: 'muted' })}>
        <div mix={bubble.content()}>Want me to diff yesterday's you against today's you? It's a bit embarrassing.</div>
      </div>
    </div>
  )
}

const replies = [
  ['I forgot my password', 'You clicked forgot password'],
  ['I need help with my subscription', 'You clicked help with subscription'],
  ['Something else. Talk to a human.', 'You clicked something else. Talk to a human.'],
] as const

/**
 * Bubbles that are buttons, with bubble.content() on the native
 * element, so the whole bubble is one control named by its text. Each shows
 * a toast in the page's Toaster.
 */
export const BubbleLinksAndButtons = clientEntry(import.meta.url, function BubbleLinksAndButtons() {
  return () => (
    <div mix={columnStyles}>
      <div mix={bubble({ variant: 'muted' })}>
        <div mix={bubble.content()}>How can I help you today?</div>
      </div>
      <div mix={bubble.group()}>
        {replies.map(([reply, message]) => (
          <div key={reply} mix={bubble({ variant: 'tinted', align: 'end' })}>
            <button type="button" mix={[bubble.content(), on('click', () => void toast(message))]}>
              {reply}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
})

/**
 * Reactions on each edge and end. A row of emoji is one image with a name
 * that says what they are, and a reaction may be a button too.
 */
export const BubbleWithReactions = clientEntry(import.meta.url, function BubbleWithReactions() {
  return () => (
    <div mix={roomyColumnStyles}>
      <div mix={bubble({ variant: 'muted', align: 'end' })}>
        <div mix={bubble.content()}>I don't need tests, I know my code works.</div>
        <div role="img" aria-label="Reactions: thumbs up, surprised" mix={bubble.reactions({ align: 'start' })}>
          <span>👍</span>
          <span>😮</span>
        </div>
      </div>
      <div mix={bubble({ variant: 'muted' })}>
        <div mix={bubble.content()}>Bold. Fine I'll add some tests. I'll let you know when they're done.</div>
        <div role="img" aria-label="Reactions: eyes, rocket, and 2 more" mix={bubble.reactions()}>
          <span>👀</span>
          <span>🚀</span>
          <span>+2</span>
        </div>
      </div>
      <div mix={bubble({ variant: 'default', align: 'end' })}>
        <div mix={bubble.content()}>Tests passed on the first try. All 142 of them. Looking good!</div>
        <div
          role="img"
          aria-label="Reactions: party popper, clapping hands"
          mix={bubble.reactions({ side: 'top', align: 'start' })}
        >
          <span>🎉</span>
          <span>👏</span>
        </div>
      </div>
      <div mix={bubble({ variant: 'destructive' })}>
        <div mix={bubble.content()}>Are you sure I can run this command?</div>
        <div mix={bubble.reactions()}>
          <button
            mix={[
              button({ variant: 'ghost', size: 'xs' }),
              on('click', () => void toast.success('You clicked yes, running command...')),
            ]}
          >
            Yes, run it
          </button>
        </div>
      </div>
    </div>
  )
})

const longReply = `The accessibility review found two focus states that were visually too subtle in dark mode.

I checked the dialog, menu, and drawer paths because each one renders focusable controls inside a layered surface.

The dialog and drawer are fine. The menu needs the hover and focus tokens split so keyboard focus stays visible when the pointer is not involved.

I also recommend keeping the change in the style file instead of the primitive so the other themes can choose their own focus treatment later.`
const previewLength = 180

/**
 * A long reply shows its first 180 characters, with a button that shows the
 * rest. The button says whether the text is expanded and which text it controls.
 */
export const BubbleShowMore = clientEntry(import.meta.url, function BubbleShowMore(handle: Handle) {
  let expanded = false

  return () => {
    let content = `${handle.id}-content`

    return (
      <div mix={columnStyles}>
        <div mix={bubble({ variant: 'muted' })}>
          <div mix={bubble.content()}>How can I help you today?</div>
        </div>
        <div mix={bubble({ variant: 'muted', align: 'end' })}>
          <div mix={[bubble.content(), preLineStyles]}>
            <div id={content}>{expanded ? longReply : `${longReply.slice(0, previewLength)}...`}</div>
            <button
              aria-expanded={expanded ? 'true' : 'false'}
              aria-controls={content}
              mix={[
                button({ variant: 'link' }),
                moreStyles,
                on('click', () => {
                  expanded = !expanded
                  void handle.update()
                }),
              ]}
            >
              {expanded ? 'Show less' : 'Show more'}
              <ChevronDownIcon data-icon="inline-end" />
            </button>
          </div>
        </div>
      </div>
    )
  }
})

/**
 * A read receipt whose tooltip gives the time. The icon button has its own
 * name, and the tooltip describes it.
 */
export const BubbleTooltip = clientEntry(import.meta.url, function BubbleTooltip() {
  return () => (
    <div mix={tightColumnStyles}>
      <div mix={bubble({ variant: 'secondary' })}>
        <div mix={bubble.content()}>Did you remove the stale route?</div>
      </div>
      <div mix={bubble({ align: 'end' })}>
        <div mix={bubble.content()}>Yes, removed it from the registry.</div>
        <div mix={bubble.reactions()}>
          <tooltip.Context>
            <button
              type="button"
              aria-label="Read"
              mix={[button({ variant: 'ghost', size: 'icon-xs' }), tooltip.trigger()]}
            >
              <CheckIcon />
            </button>
            <tooltip.Portal>
              <div mix={tooltip.content()}>Read on Jan 5, 2026 at 4:32 PM</div>
            </tooltip.Portal>
          </tooltip.Context>
        </div>
      </div>
    </div>
  )
})

/** A failed command whose details open in a popover from the bubble's edge. */
export const BubblePopover = clientEntry(import.meta.url, function BubblePopover() {
  return () => (
    <div mix={tightColumnStyles}>
      <div mix={bubble({ align: 'end' })}>
        <div mix={bubble.content()}>Run the build script.</div>
      </div>
      <div mix={bubble({ variant: 'destructive' })}>
        <div mix={bubble.content()}>Failed to run the command.</div>
        <div mix={bubble.reactions()}>
          <Popover>
            <PopoverTrigger
              aria-label="Show error details"
              mix={[button({ variant: 'ghost', size: 'icon-xs' }), errorTriggerStyles]}
            >
              <InfoIcon />
            </PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle mix={smallTextStyles}>Command failed with exit code 1</PopoverTitle>
                <PopoverDescription mix={smallTextStyles}>
                  ENOENT: no such file or directory, open pnpm-lock.yaml
                </PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </div>
  )
})

/** Short and long bubbles: each sizes to its text, up to 80% of the row, and long words break. */
export function BubbleSizes() {
  return () => (
    <div mix={columnStyles}>
      <div mix={bubble.group()}>
        <div mix={bubble({ variant: 'secondary' })}>
          <div mix={bubble.content()}>Hi!</div>
        </div>
        <div mix={bubble({ variant: 'secondary' })}>
          <div mix={bubble.content()}>
            The export finished. Every invoice from March is in the archive, and the totals match the ledger.
          </div>
        </div>
        <div mix={bubble({ variant: 'secondary', align: 'end' })}>
          <div mix={bubble.content()}>https://example.test/exports/2026-03/invoices-and-credit-notes-final.zip</div>
        </div>
      </div>
    </div>
  )
}

/** Reactions as buttons: each is a toggle with its own name and a pressed state. */
export const BubbleReactionButtons = clientEntry(import.meta.url, function BubbleReactionButtons(handle: Handle) {
  let liked = false

  return () => (
    <div mix={columnStyles}>
      <div mix={bubble({ variant: 'secondary' })}>
        <div mix={bubble.content()}>Shall I merge the fix now?</div>
        <div mix={bubble.reactions()}>
          <button
            aria-label={liked ? 'Thumbs up, 2 people including you' : 'Thumbs up, 1 person'}
            aria-pressed={liked ? 'true' : 'false'}
            mix={[
              button({ variant: 'ghost', size: 'xs' }),
              on('click', () => {
                liked = !liked
                void handle.update()
              }),
            ]}
          >
            <ThumbsUpIcon data-icon="inline-start" />
            {liked ? '2' : '1'}
          </button>
        </div>
      </div>
    </div>
  )
})

/** In right-to-left text, start and end swap sides, and so do the reactions. */
export function BubbleRtl() {
  return () => (
    <div dir="rtl" lang="ar" mix={columnStyles}>
      <div mix={bubble({ variant: 'secondary' })}>
        <div mix={bubble.content()}>هل يمكنك مراجعة التصدير؟</div>
      </div>
      <div mix={bubble({ align: 'end' })}>
        <div mix={bubble.content()}>بالتأكيد، سأراجعه الآن.</div>
        <div role="img" aria-label="تفاعلات: إعجاب" mix={bubble.reactions()}>
          <span>👍</span>
        </div>
      </div>
      <div mix={bubble({ variant: 'muted' })}>
        <a href="#example-right-to-left" mix={[bubble.content(), linkStyles]}>
          اقرأ الدليل
          <ArrowRightIcon />
        </a>
      </div>
    </div>
  )
}
