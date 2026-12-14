// RemixCN Bubble examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { CheckIcon, ChevronDownIcon, Icon, InfoIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions, bubbleContentVariants } from '#remixcn/ui/bubble.tsx'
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
      <Bubble align="end">
        <BubbleContent>Hey there! what's up?</BubbleContent>
      </Bubble>
      <BubbleGroup>
        <Bubble variant="muted">
          <BubbleContent>Hey! Want to see chat bubbles?</BubbleContent>
        </Bubble>
        <Bubble variant="muted">
          <BubbleContent>I can group messages, switch sides, and keep the whole thread easy to scan.</BubbleContent>
          <BubbleReactions role="img" aria-label="Reaction: thumbs up">
            <span>👍</span>
          </BubbleReactions>
        </Bubble>
      </BubbleGroup>
      <Bubble align="end">
        <BubbleContent>Sure. Hit me with your best demo.</BubbleContent>
      </Bubble>
      <Bubble variant="muted">
        <BubbleContent>Yes. You are reading a demo that is demoing itself. Very meta. Very on-brand.</BubbleContent>
        <BubbleReactions role="img" aria-label="Reactions: thumbs up, fire, eyes, and 2 more">
          <span>👍</span>
          <span>🔥</span>
          <span>👀</span>
          <span>+2</span>
        </BubbleReactions>
      </Bubble>
    </div>
  )
}

/** The seven looks. Each says what it's for in its text, so color isn't the only sign. */
export function BubbleVariants() {
  return () => (
    <div mix={roomyColumnStyles}>
      <Bubble>
        <BubbleContent>This is the default primary bubble.</BubbleContent>
      </Bubble>
      <Bubble variant="secondary" align="end">
        <BubbleContent>This is the secondary variant.</BubbleContent>
      </Bubble>
      <Bubble variant="muted">
        <BubbleContent>This one is muted. It uses a lower emphasis color for the chat bubble.</BubbleContent>
        <BubbleReactions role="img" aria-label="Reaction: thumbs up">
          <span>👍</span>
        </BubbleReactions>
      </Bubble>
      <Bubble variant="tinted" align="end">
        <BubbleContent>This one is tinted. The tint is a softer color derived from the primary color.</BubbleContent>
      </Bubble>
      <Bubble variant="outline">
        <BubbleContent>We can also use an outlined variant.</BubbleContent>
      </Bubble>
      <Bubble variant="destructive" align="end">
        <BubbleContent>Or a destructive variant with a reaction.</BubbleContent>
        <BubbleReactions role="img" aria-label="Reaction: fire">
          <span>🔥</span>
        </BubbleReactions>
      </Bubble>
      <Bubble variant="ghost">
        <BubbleContent>
          <p mix={paragraphStyles}>
            Ghost bubbles work for assistant text, <strong>markdown</strong>, and other content that should not be
            framed.
          </p>
          <p mix={paragraphStyles}>
            This is perfect for assistant messages that should not have a frame and can take the full width of the
            container. You can also render <code mix={codeStyles}>code</code> in it.
          </p>
          <p mix={paragraphStyles}>Ghost bubbles are full width and can take the full width of the container.</p>
        </BubbleContent>
      </Bubble>
    </div>
  )
}

/** Start bubbles for the other person and end bubbles for you. */
export function BubbleAlignment() {
  return () => (
    <div mix={columnStyles}>
      <Bubble variant="muted">
        <BubbleContent>This bubble is aligned to the start. This is the default alignment.</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>This bubble is aligned to the end. Use this for user messages.</BubbleContent>
      </Bubble>
    </div>
  )
}

/** Consecutive bubbles from one sender share a group, which keeps them close together. */
export function BubbleGrouped() {
  return () => (
    <div mix={columnStyles}>
      <Bubble variant="muted">
        <BubbleContent>Can you tell me what's the issue?</BubbleContent>
      </Bubble>
      <BubbleGroup>
        <Bubble align="end">
          <BubbleContent>You tell me!</BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>It worked yesterday. You broke it!</BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>Find the bug and fix it.</BubbleContent>
          <BubbleReactions align="start" role="img" aria-label="Reactions: eyes">
            <span>👀</span>
          </BubbleReactions>
        </Bubble>
      </BubbleGroup>
      <Bubble variant="muted">
        <BubbleContent>Want me to diff yesterday's you against today's you? It's a bit embarrassing.</BubbleContent>
      </Bubble>
    </div>
  )
}

const replies = [
  ['I forgot my password', 'You clicked forgot password'],
  ['I need help with my subscription', 'You clicked help with subscription'],
  ['Something else. Talk to a human.', 'You clicked something else. Talk to a human.'],
] as const

/**
 * Bubbles that are buttons, with bubbleContentVariants() on the native
 * element, so the whole bubble is one control named by its text. Each shows
 * a toast in the page's Toaster.
 */
export const BubbleLinksAndButtons = clientEntry(import.meta.url, function BubbleLinksAndButtons() {
  return () => (
    <div mix={columnStyles}>
      <Bubble variant="muted">
        <BubbleContent>How can I help you today?</BubbleContent>
      </Bubble>
      <BubbleGroup>
        {replies.map(([reply, message]) => (
          <Bubble key={reply} variant="tinted" align="end">
            <button type="button" mix={[bubbleContentVariants(), on('click', () => void toast(message))]}>
              {reply}
            </button>
          </Bubble>
        ))}
      </BubbleGroup>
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
      <Bubble variant="muted" align="end">
        <BubbleContent>I don't need tests, I know my code works.</BubbleContent>
        <BubbleReactions align="start" role="img" aria-label="Reactions: thumbs up, surprised">
          <span>👍</span>
          <span>😮</span>
        </BubbleReactions>
      </Bubble>
      <Bubble variant="muted">
        <BubbleContent>Bold. Fine I'll add some tests. I'll let you know when they're done.</BubbleContent>
        <BubbleReactions role="img" aria-label="Reactions: eyes, rocket, and 2 more">
          <span>👀</span>
          <span>🚀</span>
          <span>+2</span>
        </BubbleReactions>
      </Bubble>
      <Bubble variant="default" align="end">
        <BubbleContent>Tests passed on the first try. All 142 of them. Looking good!</BubbleContent>
        <BubbleReactions side="top" align="start" role="img" aria-label="Reactions: party popper, clapping hands">
          <span>🎉</span>
          <span>👏</span>
        </BubbleReactions>
      </Bubble>
      <Bubble variant="destructive">
        <BubbleContent>Are you sure I can run this command?</BubbleContent>
        <BubbleReactions>
          <button
            mix={[
              button({ variant: 'ghost', size: 'xs' }),
              on('click', () => void toast.success('You clicked yes, running command...')),
            ]}
          >
            Yes, run it
          </button>
        </BubbleReactions>
      </Bubble>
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
        <Bubble variant="muted">
          <BubbleContent>How can I help you today?</BubbleContent>
        </Bubble>
        <Bubble variant="muted" align="end">
          <BubbleContent mix={preLineStyles}>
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
          </BubbleContent>
        </Bubble>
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
      <Bubble variant="secondary">
        <BubbleContent>Did you remove the stale route?</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>Yes, removed it from the registry.</BubbleContent>
        <BubbleReactions>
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
        </BubbleReactions>
      </Bubble>
    </div>
  )
})

/** A failed command whose details open in a popover from the bubble's edge. */
export const BubblePopover = clientEntry(import.meta.url, function BubblePopover() {
  return () => (
    <div mix={tightColumnStyles}>
      <Bubble align="end">
        <BubbleContent>Run the build script.</BubbleContent>
      </Bubble>
      <Bubble variant="destructive">
        <BubbleContent>Failed to run the command.</BubbleContent>
        <BubbleReactions>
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
        </BubbleReactions>
      </Bubble>
    </div>
  )
})

/** Short and long bubbles: each sizes to its text, up to 80% of the row, and long words break. */
export function BubbleSizes() {
  return () => (
    <div mix={columnStyles}>
      <BubbleGroup>
        <Bubble variant="secondary">
          <BubbleContent>Hi!</BubbleContent>
        </Bubble>
        <Bubble variant="secondary">
          <BubbleContent>
            The export finished. Every invoice from March is in the archive, and the totals match the ledger.
          </BubbleContent>
        </Bubble>
        <Bubble variant="secondary" align="end">
          <BubbleContent>https://example.test/exports/2026-03/invoices-and-credit-notes-final.zip</BubbleContent>
        </Bubble>
      </BubbleGroup>
    </div>
  )
}

/** Reactions as buttons: each is a toggle with its own name and a pressed state. */
export const BubbleReactionButtons = clientEntry(import.meta.url, function BubbleReactionButtons(handle: Handle) {
  let liked = false

  return () => (
    <div mix={columnStyles}>
      <Bubble variant="secondary">
        <BubbleContent>Shall I merge the fix now?</BubbleContent>
        <BubbleReactions>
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
        </BubbleReactions>
      </Bubble>
    </div>
  )
})

/** In right-to-left text, start and end swap sides, and so do the reactions. */
export function BubbleRtl() {
  return () => (
    <div dir="rtl" lang="ar" mix={columnStyles}>
      <Bubble variant="secondary">
        <BubbleContent>هل يمكنك مراجعة التصدير؟</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>بالتأكيد، سأراجعه الآن.</BubbleContent>
        <BubbleReactions role="img" aria-label="تفاعلات: إعجاب">
          <span>👍</span>
        </BubbleReactions>
      </Bubble>
      <Bubble variant="muted">
        <a href="#example-right-to-left" mix={[bubbleContentVariants(), linkStyles]}>
          اقرأ الدليل
          <ArrowRightIcon />
        </a>
      </Bubble>
    </div>
  )
}
