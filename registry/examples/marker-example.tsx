// RemixCN Marker examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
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
      <circle cx="6" cy="5.5" r="2.5" />
      <circle cx="6" cy="18.5" r="2.5" />
      <circle cx="18" cy="7.5" r="2.5" />
      <path d="M6 8v8M18 10a6 6 0 0 1-6 6H8.5" />
    </Icon>
  )
}

export function FileTextIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5L14 3.5Z" />
      <path d="M14 3.5v5h5M9 13h6M9 16.5h6" />
    </Icon>
  )
}

export function BookCheckIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 7v13M3.5 5h5A3.5 3.5 0 0 1 12 8.5 3.5 3.5 0 0 1 15.5 5h5v12.5h-5.5A3 3 0 0 0 12 20a3 3 0 0 0-3-2.5H3.5V5Z" />
      <path d="m15 11 1.5 1.5 3-3" />
    </Icon>
  )
}

export function RotateCcwIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M4 12a8 8 0 1 0 2.3-5.6L4 8.5" />
      <path d="M4 4v4.5h4.5" />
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
          <BookCheckIcon />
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
