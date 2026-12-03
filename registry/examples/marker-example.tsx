// RemixCN Marker examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { CheckIcon, Icon, SearchIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { shimmer } from '#remixcn/lib/styles.ts'
import { Marker, MarkerContent, MarkerIcon, markerVariants } from '#remixcn/ui/marker.tsx'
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
      <Marker>
        <MarkerIcon>
          <GitBranchIcon />
        </MarkerIcon>
        <MarkerContent>Switched to a new branch</MarkerContent>
      </Marker>
      <Marker role="status">
        <MarkerIcon>
          <Spinner decorative />
        </MarkerIcon>
        <MarkerContent mix={shimmerStyles}>Thinking...</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Conversation compacted</MarkerContent>
      </Marker>
      <Marker>
        <MarkerIcon>
          <SearchIcon />
        </MarkerIcon>
        <MarkerContent>Explored 4 files</MarkerContent>
      </Marker>
    </div>
  )
}

/** The three variants: an inline note, a centered label between two lines, and a row with a line under it. */
export function MarkerVariants() {
  return () => (
    <div mix={columnStyles}>
      <Marker>
        <MarkerContent>A default marker for inline notes.</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>A separator marker</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerContent>A border marker for row boundaries.</MarkerContent>
      </Marker>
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
      <Marker role="status">
        <MarkerIcon>
          <Spinner decorative />
        </MarkerIcon>
        <MarkerContent>Compacting conversation</MarkerContent>
      </Marker>
      <Marker variant="separator" role="status">
        <MarkerIcon>
          <Spinner decorative />
        </MarkerIcon>
        <MarkerContent>Running tests</MarkerContent>
      </Marker>
    </div>
  )
}

/** Shimmering text for a step that is still running. Reduced motion keeps it still. */
export function MarkerShimmer() {
  return () => (
    <div mix={columnStyles}>
      <Marker role="status">
        <MarkerContent mix={shimmerStyles}>Thinking...</MarkerContent>
      </Marker>
      <Marker variant="separator" role="status">
        <MarkerContent mix={shimmerStyles}>Reading 4 files</MarkerContent>
      </Marker>
    </div>
  )
}

/** Labelled dividers, such as a day or a break in the conversation. */
export function MarkerSeparator() {
  return () => (
    <div mix={columnStyles}>
      <Marker variant="separator">
        <MarkerContent>Today</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Worked for 42s</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Conversation compacted</MarkerContent>
      </Marker>
    </div>
  )
}

/** Rows with a line under each, such as the steps of a run. */
export function MarkerBorder() {
  return () => (
    <div mix={borderColumnStyles}>
      <Marker variant="border">
        <MarkerIcon>
          <GitBranchIcon />
        </MarkerIcon>
        <MarkerContent>Switched to release-candidate</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerIcon>
          <SearchIcon />
        </MarkerIcon>
        <MarkerContent>Reviewed 8 related files</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerIcon>
          <FileTextIcon />
        </MarkerIcon>
        <MarkerContent>Opened implementation notes</MarkerContent>
      </Marker>
    </div>
  )
}

/** An icon beside the text, inside a separator, and above the text. */
export function MarkerWithIcon() {
  return () => (
    <div mix={iconColumnStyles}>
      <Marker>
        <MarkerIcon>
          <GitBranchIcon />
        </MarkerIcon>
        <MarkerContent>Switched to a new branch</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerIcon>
          <SearchIcon />
        </MarkerIcon>
        <MarkerContent>Explored 4 files</MarkerContent>
      </Marker>
      <Marker mix={stackedStyles}>
        <MarkerIcon>
          <BookCheckIcon />
        </MarkerIcon>
        <MarkerContent>Syncing completed</MarkerContent>
      </Marker>
    </div>
  )
}

/**
 * A marker that is a link or a button, with markerVariants() on the native
 * element, so its text names it and it shows the focus ring. The button shows
 * a toast in the page's Toaster.
 */
export const MarkerLinksAndButtons = clientEntry(import.meta.url, function MarkerLinksAndButtons() {
  return () => (
    <div mix={columnStyles}>
      <a href="#example-links-and-buttons" mix={markerVariants()}>
        <MarkerIcon>
          <GitBranchIcon />
        </MarkerIcon>
        <MarkerContent>View the pull request</MarkerContent>
      </a>
      <button type="button" mix={[markerVariants(), on('click', () => void toast('You clicked the revert button'))]}>
        <MarkerIcon>
          <RotateCcwIcon />
        </MarkerIcon>
        <MarkerContent>Revert this change</MarkerContent>
      </button>
    </div>
  )
})

/** In right-to-left text, the icon and the lines mirror. */
export function MarkerRtl() {
  return () => (
    <div dir="rtl" lang="ar" mix={columnStyles}>
      <Marker>
        <MarkerIcon>
          <CheckIcon />
        </MarkerIcon>
        <MarkerContent>تم فحص 4 ملفات</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>اليوم</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerIcon>
          <FileTextIcon />
        </MarkerIcon>
        <MarkerContent>فتح ملاحظات التنفيذ</MarkerContent>
      </Marker>
    </div>
  )
}
