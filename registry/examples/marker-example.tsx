// RemixCN Marker examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { CheckIcon, Icon, SearchIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { shimmer } from '#remixcn/lib/styles.ts'
import { marker } from '#remixcn/ui/marker.tsx'
import { toast } from '#remixcn/ui/sonner.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'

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
    paddingBlock: space(12),
  })
const columnStyles = column(8)
const borderColumnStyles = column(3)
const iconColumnStyles = column(12)
const shimmerStyles = css(shimmer())
const stackedStyles = css({ flexDirection: 'column' })

export function GitBranchIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <line x1="6" x2="6" y1="3" y2="15" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </Icon>
  )
}

export function FileTextIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </Icon>
  )
}

export function BookOpenCheckIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 21V7" />
      <path d="m16 12 2 2 4-4" />
      <path d="M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3" />
    </Icon>
  )
}

export function RotateCcwIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </Icon>
  )
}

/** A branch switch, a step still running, a compacted conversation and a finished search, as a chat shows them. */
export function MarkerDemo() {
  return () => (
    <div mix={columnStyles}>
      <div mix={marker()}>
        <span mix={marker.icon()}>
          <GitBranchIcon />
        </span>
        <span mix={marker.content()}>Switched to a new branch</span>
      </div>
      <div role="status" mix={marker()}>
        <span mix={marker.icon()}>
          <Spinner decorative />
        </span>
        <span mix={[marker.content(), shimmerStyles]}>Thinking...</span>
      </div>
      <div mix={marker({ variant: 'separator' })}>
        <span mix={marker.content()}>Conversation compacted</span>
      </div>
      <div mix={marker()}>
        <span mix={marker.icon()}>
          <SearchIcon />
        </span>
        <span mix={marker.content()}>Explored 4 files</span>
      </div>
    </div>
  )
}

/** The three variants: an inline note, a centered label between two lines, and a row with a line under it. */
export function MarkerVariants() {
  return () => (
    <div mix={columnStyles}>
      <div mix={marker()}>
        <span mix={marker.content()}>A default marker for inline notes.</span>
      </div>
      <div mix={marker({ variant: 'separator' })}>
        <span mix={marker.content()}>A separator marker</span>
      </div>
      <div mix={marker({ variant: 'border' })}>
        <span mix={marker.content()}>A border marker for row boundaries.</span>
      </div>
    </div>
  )
}

/**
 * Work in progress: role="status" announces the text when it changes, and the
 * spinner is decorative, since the text says the same.
 */
export function MarkerStatus() {
  return () => (
    <div mix={columnStyles}>
      <div role="status" mix={marker()}>
        <span mix={marker.icon()}>
          <Spinner decorative />
        </span>
        <span mix={marker.content()}>Compacting conversation</span>
      </div>
      <div role="status" mix={marker({ variant: 'separator' })}>
        <span mix={marker.icon()}>
          <Spinner decorative />
        </span>
        <span mix={marker.content()}>Running tests</span>
      </div>
    </div>
  )
}

/** Shimmering text for a step that is still running. Reduced motion keeps it still. */
export function MarkerShimmer() {
  return () => (
    <div mix={columnStyles}>
      <div role="status" mix={marker()}>
        <span mix={[marker.content(), shimmerStyles]}>Thinking...</span>
      </div>
      <div role="status" mix={marker({ variant: 'separator' })}>
        <span mix={[marker.content(), shimmerStyles]}>Reading 4 files</span>
      </div>
    </div>
  )
}

/** Labelled dividers, such as a day or a break in the conversation. */
export function MarkerSeparator() {
  return () => (
    <div mix={columnStyles}>
      <div mix={marker({ variant: 'separator' })}>
        <span mix={marker.content()}>Today</span>
      </div>
      <div mix={marker({ variant: 'separator' })}>
        <span mix={marker.content()}>Worked for 42s</span>
      </div>
      <div mix={marker({ variant: 'separator' })}>
        <span mix={marker.content()}>Conversation compacted</span>
      </div>
    </div>
  )
}

/** Rows with a line under each, such as the steps of a run. */
export function MarkerBorder() {
  return () => (
    <div mix={borderColumnStyles}>
      <div mix={marker({ variant: 'border' })}>
        <span mix={marker.icon()}>
          <GitBranchIcon />
        </span>
        <span mix={marker.content()}>Switched to release-candidate</span>
      </div>
      <div mix={marker({ variant: 'border' })}>
        <span mix={marker.icon()}>
          <SearchIcon />
        </span>
        <span mix={marker.content()}>Reviewed 8 related files</span>
      </div>
      <div mix={marker({ variant: 'border' })}>
        <span mix={marker.icon()}>
          <FileTextIcon />
        </span>
        <span mix={marker.content()}>Opened implementation notes</span>
      </div>
    </div>
  )
}

/** An icon beside the text, inside a separator, and above the text. */
export function MarkerWithIcon() {
  return () => (
    <div mix={iconColumnStyles}>
      <div mix={marker()}>
        <span mix={marker.icon()}>
          <GitBranchIcon />
        </span>
        <span mix={marker.content()}>Switched to a new branch</span>
      </div>
      <div mix={marker({ variant: 'separator' })}>
        <span mix={marker.icon()}>
          <SearchIcon />
        </span>
        <span mix={marker.content()}>Explored 4 files</span>
      </div>
      <div mix={[marker(), stackedStyles]}>
        <span mix={marker.icon()}>
          <BookOpenCheckIcon />
        </span>
        <span mix={marker.content()}>Syncing completed</span>
      </div>
    </div>
  )
}

/**
 * A marker that is a link or a button, with marker() on the native
 * element, so its text names it and it shows the focus ring. The button shows
 * a toast in the page's Toaster.
 */
export const MarkerLinksAndButtons = clientEntry(import.meta.url, function MarkerLinksAndButtons() {
  return () => (
    <div mix={columnStyles}>
      <a href="#example-links-and-buttons" mix={marker()}>
        <span mix={marker.icon()}>
          <GitBranchIcon />
        </span>
        <span mix={marker.content()}>View the pull request</span>
      </a>
      <button type="button" mix={[marker(), on('click', () => void toast('You clicked the revert button'))]}>
        <span mix={marker.icon()}>
          <RotateCcwIcon />
        </span>
        <span mix={marker.content()}>Revert this change</span>
      </button>
    </div>
  )
})

/** In right-to-left text, the icon and the lines mirror. */
export function MarkerRtl() {
  return () => (
    <div dir="rtl" lang="ar" mix={columnStyles}>
      <div mix={marker()}>
        <span mix={marker.icon()}>
          <CheckIcon />
        </span>
        <span mix={marker.content()}>تم فحص 4 ملفات</span>
      </div>
      <div mix={marker({ variant: 'separator' })}>
        <span mix={marker.content()}>اليوم</span>
      </div>
      <div mix={marker({ variant: 'border' })}>
        <span mix={marker.icon()}>
          <FileTextIcon />
        </span>
        <span mix={marker.content()}>فتح ملاحظات التنفيذ</span>
      </div>
    </div>
  )
}
