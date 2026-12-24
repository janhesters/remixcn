// RemixCN Attachment examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { CheckIcon, ClockIcon, CopyIcon, Icon, XIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { attachment, onAttachmentStatus, safeAttachmentUrl } from '#remixcn/ui/attachment.tsx'
import type { AttachmentState, ImageStatus } from '#remixcn/ui/attachment.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { dialog } from '#remixcn/ui/dialog.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(3) })
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: space(3) })
const fullStyles = css({ width: '100%' })
// shadcn's frame: a column up to 24rem wide, with room above and below.
const column = (gap: number) =>
  css({
    display: 'flex',
    flexDirection: 'column',
    gap: space(gap),
    width: '100%',
    maxWidth: '24rem',
    minWidth: 0,
    marginInline: 'auto',
    paddingBlock: space(12),
  })
const frameStyles = column(0)
const tightColumnStyles = column(2)
const columnStyles = column(3)
const cardStyles = css({ width: 'min(100%, 16rem)' })
const hintStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})
const hiddenStyles = css(visuallyHidden)
const dialogStyles = css({ '@media (width >= 40rem)': { maxWidth: '28rem' } })
const previewStyles = css({
  display: 'block',
  width: '100%',
  aspectRatio: '4 / 3',
  objectFit: 'cover',
  borderRadius: 'var(--radius-md)',
})
const fileInputStyles = css({ maxWidth: '100%', fontSize: 'var(--text-sm)' })

/**
 * Moves focus once the next render is on the page, to the control that took
 * the place of a removed one, so keyboard users keep their place.
 */
async function focusAfterUpdate(handle: Handle<any>, root: () => HTMLElement | undefined, selector: string) {
  await handle.update()
  root()?.querySelector<HTMLElement>(selector)?.focus()
}

const keepRoot = (keep: (element: HTMLElement) => void) => ref<HTMLElement>((element) => keep(element))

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

export function TableIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 3v18" />
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 9h18" />
      <path d="M3 15h18" />
    </Icon>
  )
}

export function FileCodeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M10 12.5 8 15l2 2.5" />
      <path d="m14 12.5 2 2.5-2 2.5" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" />
    </Icon>
  )
}

export function FileWarningIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </Icon>
  )
}

export function ImageIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </Icon>
  )
}

export function FileSearchIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3" />
      <path d="m9 18-1.5-1.5" />
      <circle cx="5" cy="14" r="3" />
    </Icon>
  )
}

export function DownloadIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </Icon>
  )
}

export function UploadIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" x2="12" y1="3" y2="15" />
    </Icon>
  )
}

export function RefreshCwIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </Icon>
  )
}

/** Draws an invented scene inline, a sun over hills on a colored sky, so the examples load no photo. */
export function scene(sky: string, hills: string) {
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" fill="${sky}"/><circle cx="84" cy="36" r="14" fill="#fafafa"/><path d="M0 92c22-24 44-30 66-14s38 6 54-6v48H0Z" fill="${hills}"/></svg>`,
  )}`
}

// A source that never loads, for the failure examples.
export const brokenImage = 'data:image/png;base64,AAAA'

/** Draws an invented room inline, a desk with a screen under a window, so the examples load no photo. */
export function room(wall: string, desk: string) {
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="120" viewBox="0 0 160 120"><rect width="160" height="120" fill="${wall}"/><rect x="104" y="14" width="40" height="34" rx="2" fill="#e0f2fe"/><rect y="84" width="160" height="36" fill="${desk}"/><rect x="40" y="38" width="56" height="36" rx="3" fill="#3f3f46"/><rect x="44" y="42" width="48" height="28" rx="1" fill="#93c5fd"/><path d="M64 74h8v10h-8Z" fill="#3f3f46"/></svg>`,
  )}`
}

export const images = {
  workspace: { src: room('#e7e5e4', '#a8a29e'), alt: 'Workspace' },
  harbor: { src: scene('#7dd3fc', '#0f766e'), alt: 'Drawing of green hills under a pale blue sky' },
  dusk: { src: scene('#fca5a5', '#7c2d12'), alt: 'Drawing of brown hills under a pink evening sky' },
  meadow: { src: scene('#bef264', '#3f6212'), alt: 'Drawing of dark green hills under a yellow-green sky' },
}

const pictures = [
  { name: 'workspace.png', meta: 'PNG · 820 KB', src: images.workspace.src, alt: 'Workspace' },
  { name: 'desk-reference.jpg', meta: 'JPG · 1.1 MB', src: room('#d6d3d1', '#78716c'), alt: 'Desk' },
  { name: 'office-reference.jpg', meta: 'JPG · 940 KB', src: room('#e2e8f0', '#64748b'), alt: 'Office' },
]

interface FileEntry {
  name: string
  details: string
  icon: 'text' | 'sheet' | 'code' | 'image'
  image?: keyof typeof images
}

const files: FileEntry[] = [
  { name: 'sales-dashboard.pdf', details: 'PDF · 2.4 MB', icon: 'text' },
  { name: 'customer-import.csv', details: 'CSV · 18 KB', icon: 'sheet' },
  { name: 'message-renderer.tsx', details: 'TypeScript · 12 KB', icon: 'code' },
]

function FileIcon(handle: Handle<{ icon: FileEntry['icon'] }>) {
  return () => {
    let { icon } = handle.props
    return icon === 'sheet' ? (
      <TableIcon />
    ) : icon === 'code' ? (
      <FileCodeIcon />
    ) : icon === 'image' ? (
      <ImageIcon />
    ) : (
      <FileTextIcon />
    )
  }
}

/**
 * Images attached above their names, a file that is still uploading, and a
 * finished file. Each action names its file.
 */
export function AttachmentDemo() {
  return () => (
    <div mix={columnStyles}>
      <div mix={attachment.group()}>
        {pictures.map((picture) => (
          <div key={picture.name} mix={attachment({ orientation: 'vertical' })}>
            <div mix={attachment.media({ variant: 'image' })}>
              <ImageIcon />
              <img src={picture.src} alt={picture.alt} mix={attachment.image()} />
            </div>
            <div mix={attachment.content()}>
              <span mix={attachment.title()}>{picture.name}</span>
              <span mix={attachment.description()}>{picture.meta}</span>
            </div>
          </div>
        ))}
      </div>
      <div mix={[attachment({ state: 'uploading' }), fullStyles]}>
        <div mix={attachment.media()}>
          <Spinner decorative />
        </div>
        <div mix={attachment.content()}>
          <span mix={attachment.title()}>sales-dashboard.pdf</span>
          <span mix={attachment.description()}>Uploading · 64%</span>
        </div>
        <div mix={attachment.actions()}>
          <button aria-label="Cancel upload" mix={attachment.action()}>
            <XIcon />
          </button>
        </div>
      </div>
      <div mix={[attachment(), fullStyles]}>
        <div mix={attachment.media()}>
          <FileCodeIcon />
        </div>
        <div mix={attachment.content()}>
          <span mix={attachment.title()}>message-renderer.tsx</span>
          <span mix={attachment.description()}>TypeScript · 12 KB</span>
        </div>
        <div mix={attachment.actions()}>
          <button aria-label="Remove message-renderer.tsx" mix={attachment.action()}>
            <XIcon />
          </button>
        </div>
      </div>
    </div>
  )
}

/**
 * Image attachments above their name, each with a Remove action and a trigger
 * that is the whole card. The trigger opens the image in a dialog, since the
 * invented images are data URLs, which a browser won't open in a tab of their
 * own. Each image covers an icon, which shows instead when the image fails.
 */
export const AttachmentImages = clientEntry(import.meta.url, function AttachmentImages() {
  return () => (
    <div mix={frameStyles}>
      <div mix={[attachment.group(), fullStyles]}>
        {pictures.map((picture) => (
          <dialog.Context key={picture.name}>
            <div mix={attachment({ orientation: 'vertical' })}>
              <div mix={attachment.media({ variant: 'image' })}>
                <ImageIcon />
                <img src={picture.src} alt={picture.alt} mix={attachment.image()} />
              </div>
              <div mix={attachment.content()}>
                <span mix={attachment.title()}>{picture.name}</span>
                <span mix={attachment.description()}>{picture.meta}</span>
              </div>
              <div mix={attachment.actions()}>
                <button aria-label={`Remove ${picture.name}`} mix={attachment.action()}>
                  <XIcon />
                </button>
              </div>
              <button
                data-slot="attachment-trigger"
                aria-label={`Open ${picture.name}`}
                mix={[attachment.trigger(), dialog.trigger()]}
              />
            </div>
            <dialog mix={[dialog.content(), dialogStyles]}>
              <div mix={dialog.header()}>
                <h2 mix={dialog.title()}>{picture.name}</h2>
                <p mix={dialog.description()}>{picture.meta}</p>
              </div>
              <img src={picture.src} alt={picture.alt} mix={previewStyles} />
              <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), dialog.close({ corner: true })]}>
                <XIcon label="Close" />
              </button>
            </dialog>
          </dialog.Context>
        ))}
      </div>
    </div>
  )
})

interface StateExample {
  state: AttachmentState
  name: string
  details: string
  actions: string[]
}

const states: StateExample[] = [
  { state: 'idle', name: 'selected-file.pdf', details: 'Ready to upload', actions: ['Remove selected-file.pdf'] },
  { state: 'uploading', name: 'design-system.zip', details: 'Uploading · 64%', actions: ['Cancel upload'] },
  {
    state: 'processing',
    name: 'market-research.pdf',
    details: 'Processing document',
    actions: ['Remove market-research.pdf'],
  },
  {
    state: 'error',
    name: 'financial-model.xlsx',
    details: 'Upload failed. Try again.',
    actions: ['Retry upload', 'Remove financial-model.xlsx'],
  },
  { state: 'done', name: 'uploaded-report.pdf', details: 'Uploaded · 1.8 MB', actions: ['Remove uploaded-report.pdf'] },
]

function StateMedia(handle: Handle<{ state: AttachmentState }>) {
  return () => {
    let { state } = handle.props
    return (
      <div mix={attachment.media()}>
        {state === 'idle' ? (
          <ClockIcon />
        ) : state === 'uploading' ? (
          <Spinner decorative />
        ) : state === 'error' ? (
          <FileWarningIcon />
        ) : state === 'done' ? (
          <CheckIcon />
        ) : (
          <FileTextIcon />
        )}
      </div>
    )
  }
}

/**
 * The upload states. Each one says what is happening in its description, so
 * the dashed border, the shimmer and the red aren't the only signs.
 */
export function AttachmentStates(handle: Handle<{ orientation?: 'horizontal' | 'vertical' }>) {
  return () => {
    let vertical = handle.props.orientation === 'vertical'

    return (
      <div mix={vertical ? rowStyles : tightColumnStyles}>
        {states.map(({ state, name, details, actions }) => (
          <div
            key={state}
            mix={[attachment({ state, orientation: handle.props.orientation }), vertical ? null : fullStyles]}
          >
            <StateMedia state={state} />
            <div mix={attachment.content()}>
              <span mix={attachment.title()}>{name}</span>
              <span mix={attachment.description()}>{details}</span>
            </div>
            <div mix={attachment.actions()}>
              {actions.map((action) => (
                <button key={action} aria-label={action} mix={attachment.action()}>
                  {action === 'Retry upload' ? <RefreshCwIcon /> : <XIcon />}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    )
  }
}

/** The three sizes. */
export function AttachmentSizes() {
  return () => (
    <div mix={columnStyles}>
      {(['default', 'sm', 'xs'] as const).map((size) => (
        <div key={size} mix={[attachment({ size }), fullStyles]}>
          <div mix={attachment.media()}>
            <FileTextIcon />
          </div>
          <div mix={attachment.content()}>
            <span mix={attachment.title()}>
              {size === 'default'
                ? 'Default attachment'
                : size === 'sm'
                  ? 'Small attachment'
                  : 'Extra small attachment'}
            </span>
            {size === 'xs' ? null : <span mix={attachment.description()}>PDF · 2.4 MB</span>}
          </div>
        </div>
      ))}
    </div>
  )
}

const groupFiles: FileEntry[] = [
  { name: 'briefing-notes.pdf', details: 'PDF · 1.4 MB', icon: 'text' },
  { name: 'workspace.png', details: 'PNG · 820 KB', icon: 'image', image: 'workspace' },
  { name: 'customers.csv', details: 'CSV · 18 KB', icon: 'sheet' },
  { name: 'renderer.tsx', details: 'TSX · 12 KB', icon: 'code' },
]

/** A row that scrolls sideways and snaps to each attachment. Tab moves through their actions. */
export const AttachmentScrollableGroup = clientEntry(
  import.meta.url,
  function AttachmentScrollableGroup(handle: Handle) {
    let shown = groupFiles.map((file) => file.name)
    let root: HTMLElement | undefined
    let keep = keepRoot((element) => (root = element))

    return () => {
      let list = groupFiles.filter((file) => shown.includes(file.name))

      return (
        <div mix={[frameStyles, keep]}>
          <div
            role="group"
            aria-label="Attached files"
            tabIndex={list.length === 0 ? -1 : undefined}
            mix={[attachment.group(), fullStyles]}
          >
            {list.map((file, index) => (
              <div key={file.name} mix={[attachment(), cardStyles]}>
                <div mix={attachment.media({ variant: file.image ? 'image' : 'icon' })}>
                  <FileIcon icon={file.icon} />
                  {file.image ? <img src={images[file.image].src} alt={file.name} mix={attachment.image()} /> : null}
                </div>
                <div mix={attachment.content()}>
                  <span mix={attachment.title()}>{file.name}</span>
                  <span mix={attachment.description()}>{file.details}</span>
                </div>
                <div mix={attachment.actions()}>
                  <button
                    aria-label={`Remove ${file.name}`}
                    data-file={file.name}
                    mix={[
                      attachment.action(),
                      on('click', () => {
                        shown = shown.filter((name) => name !== file.name)
                        let next = list[index + 1] ?? list[index - 1]
                        let target = next ? `[data-file="${next.name}"]` : '[data-slot="attachment-group"]'
                        void focusAfterUpdate(handle, () => root, target)
                      }),
                    ]}
                  >
                    <XIcon />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    }
  },
)

/**
 * A dialog trigger with the attachment trigger's look fills the card and opens a preview,
 * and a link trigger opens the file. The actions sit above the trigger, so
 * each one is its own control.
 */
export const AttachmentTriggers = clientEntry(
  import.meta.url,
  function AttachmentTriggers(handle: Handle<{ href: string }>) {
    let visible = true
    let root: HTMLElement | undefined
    let keep = keepRoot((element) => (root = element))

    return () => {
      let href = safeAttachmentUrl(handle.props.href)

      return (
        <div mix={[columnStyles, keep]}>
          <dialog.Context>
            <div mix={[attachment(), fullStyles]}>
              <div mix={attachment.media()}>
                <FileSearchIcon />
              </div>
              <div mix={attachment.content()}>
                <span mix={attachment.title()}>research-summary.pdf</span>
                <span mix={attachment.description()}>Open preview dialog</span>
              </div>
              <div mix={attachment.actions()}>
                <button aria-label="Copy link" mix={attachment.action()}>
                  <CopyIcon />
                </button>
                <button aria-label="Remove research-summary.pdf" mix={attachment.action()}>
                  <XIcon />
                </button>
              </div>
              <button
                data-slot="attachment-trigger"
                aria-label="Preview research-summary.pdf"
                mix={[attachment.trigger(), dialog.trigger()]}
              />
            </div>
            <dialog mix={[dialog.content(), dialogStyles]}>
              <div mix={dialog.header()}>
                <h2 mix={dialog.title()}>research-summary.pdf</h2>
                <p mix={dialog.description()}>
                  The attachment trigger fills the card and opens the dialog, while the actions stay independently
                  clickable above it.
                </p>
              </div>
              <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), dialog.close({ corner: true })]}>
                <XIcon label="Close" />
              </button>
            </dialog>
          </dialog.Context>
          {visible ? (
            <div mix={[attachment(), fullStyles]}>
              <div mix={attachment.media()}>
                <FileTextIcon />
              </div>
              <div mix={attachment.content()}>
                <span mix={attachment.title()}>contract-review.txt</span>
                <span mix={attachment.description()}>Text · 2 KB</span>
              </div>
              <div mix={attachment.actions()}>
                {href ? (
                  <a
                    href={href}
                    download="contract-review.txt"
                    aria-label="Download contract-review.txt"
                    mix={button({ variant: 'ghost', size: 'icon-xs' })}
                  >
                    <DownloadIcon />
                  </a>
                ) : null}
                <button
                  aria-label="Remove contract-review.txt"
                  data-action="remove"
                  mix={[
                    attachment.action(),
                    on('click', () => {
                      visible = false
                      void focusAfterUpdate(handle, () => root, '[data-action="restore"]')
                    }),
                  ]}
                >
                  <XIcon />
                </button>
              </div>
              {href ? <a href={href} aria-label="Open contract-review.txt" mix={attachment.trigger()} /> : null}
            </div>
          ) : (
            <button
              data-action="restore"
              mix={[
                button({ variant: 'outline' }),
                on('click', () => {
                  visible = true
                  void focusAfterUpdate(handle, () => root, '[data-action="remove"]')
                }),
              ]}
            >
              Restore attachment
            </button>
          )}
        </div>
      )
    }
  },
)

/**
 * Remove takes a file off the list. Focus moves to the next file's Remove
 * button, or to Restore once the list is empty, so keyboard users keep
 * their place.
 */
export const AttachmentFiles = clientEntry(import.meta.url, function AttachmentFiles(handle: Handle) {
  let shown = files.map((file) => file.name)
  let root: HTMLElement | undefined
  let keep = keepRoot((element) => (root = element))

  return () => {
    let list = files.filter((file) => shown.includes(file.name))

    return (
      <div mix={[stackStyles, keep]}>
        {list.length === 0 ? (
          <button
            data-action="restore"
            mix={[
              button({ variant: 'outline' }),
              on('click', () => {
                shown = files.map((file) => file.name)
                void focusAfterUpdate(handle, () => root, '[data-action="remove"]')
              }),
            ]}
          >
            Restore files
          </button>
        ) : null}
        {list.map((file, index) => (
          <div key={file.name} mix={[attachment(), fullStyles]}>
            <div mix={attachment.media()}>
              <FileIcon icon={file.icon} />
            </div>
            <div mix={attachment.content()}>
              <span mix={attachment.title()}>{file.name}</span>
              <span mix={attachment.description()}>{file.details}</span>
            </div>
            <div mix={attachment.actions()}>
              <button
                aria-label={`Remove ${file.name}`}
                data-action="remove"
                data-file={file.name}
                mix={[
                  attachment.action(),
                  on('click', () => {
                    shown = shown.filter((name) => name !== file.name)
                    let next = list[index + 1] ?? list[index - 1]
                    let target = next ? `[data-file="${next.name}"]` : '[data-action="restore"]'
                    void focusAfterUpdate(handle, () => root, target)
                  }),
                ]}
              >
                <XIcon />
              </button>
            </div>
          </div>
        ))}
      </div>
    )
  }
})

/** Text attachments without media, such as saved links: a title, details, and a link that is the whole card. */
export function AttachmentContentOnly() {
  return () => (
    <div mix={stackStyles}>
      <div mix={[attachment(), fullStyles]}>
        <div mix={attachment.content()}>
          <span mix={attachment.title()}>Remix component guide</span>
        </div>
      </div>
      <div mix={[attachment(), fullStyles]}>
        <div mix={attachment.content()}>
          <span mix={attachment.title()}>Building accessible components</span>
          <span mix={attachment.description()}>docs.example.test · 8 min read</span>
        </div>
      </div>
      <div mix={[attachment({ size: 'sm' }), cardStyles]}>
        <div mix={attachment.content()}>
          <span mix={attachment.title()}>Export guide</span>
        </div>
        <a href="#example-content-only" aria-label="Open the export guide" mix={attachment.trigger()} />
      </div>
    </div>
  )
}

const choices = { harbor: images.harbor, meadow: images.meadow, broken: { src: brokenImage, alt: '' } }

/**
 * Replaces the image, as a composer does when you pick another one. A failed
 * image shows the icon, and a late result for an image it replaced changes
 * nothing. onAttachmentStatus() on the attachment hears each status its image
 * reports.
 */
export const AttachmentImagePicker = clientEntry(import.meta.url, function AttachmentImagePicker(handle: Handle) {
  let choice: keyof typeof choices = 'harbor'
  let status: ImageStatus | 'unknown' = 'unknown'

  let pick = (next: keyof typeof choices) =>
    on<HTMLButtonElement, 'click'>('click', () => {
      choice = next
      void handle.update()
    })

  return () => {
    let image = choices[choice]

    return (
      <div mix={stackStyles}>
        <div
          mix={[
            attachment(),
            fullStyles,
            onAttachmentStatus((event) => {
              status = event.status
              void handle.update()
            }),
          ]}
        >
          <div mix={attachment.media({ variant: 'image' })}>
            <ImageIcon />
            <img src={image.src} alt={image.alt} mix={attachment.image()} />
          </div>
          <div mix={attachment.content()}>
            <span mix={attachment.title()}>cover-image.png</span>
            <span mix={attachment.description()}>
              {status === 'error' ? 'Preview unavailable' : status === 'loaded' ? 'PNG · 640 KB' : 'Loading preview'}
            </span>
          </div>
        </div>
        <div mix={rowStyles}>
          <button aria-pressed={choice === 'harbor'} mix={[button({ variant: 'outline', size: 'sm' }), pick('harbor')]}>
            Harbor
          </button>
          <button aria-pressed={choice === 'meadow'} mix={[button({ variant: 'outline', size: 'sm' }), pick('meadow')]}>
            Meadow
          </button>
          <button aria-pressed={choice === 'broken'} mix={[button({ variant: 'outline', size: 'sm' }), pick('broken')]}>
            Use a broken link
          </button>
        </div>
        <p mix={hintStyles}>Preview: {status}.</p>
      </div>
    )
  }
})

/**
 * Names, details and URLs that come from users are data. The text renders
 * escaped, and safeAttachmentUrl drops a URL that could run script, so this
 * file gets no link.
 */
export function AttachmentUntrusted() {
  return () => {
    let name = '"><img src=x onerror="alert(1)">.pdf'
    let details = '<script>alert("owned")</script>'
    let href = safeAttachmentUrl('javascript:alert(1)')

    return (
      <div mix={[attachment(), fullStyles]}>
        <div mix={attachment.media()}>
          <FileWarningIcon />
        </div>
        <div mix={attachment.content()}>
          <span mix={attachment.title()}>{name}</span>
          <span mix={attachment.description()}>{details}</span>
          <span mix={attachment.description()}>{href ? 'Opens in a new tab' : 'No link: the URL was not safe'}</span>
        </div>
        {href ? <a href={href} aria-label={`Open ${name}`} mix={attachment.trigger()} /> : null}
      </div>
    )
  }
}

interface Picked {
  id: number
  file: File
}

function kind(file: File) {
  let extension = /\.([a-z0-9]+)$/i.exec(file.name)?.[1]
  return extension ? extension.toUpperCase() : 'File'
}

function size(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

/**
 * Files you pick show as idle attachments with local previews. Nothing
 * uploads until you send the form. Remove takes a file out of the input
 * too, and its preview releases its object URL; Clear resets the form.
 */
export const AttachmentComposer = clientEntry(
  import.meta.url,
  function AttachmentComposer(handle: Handle<{ action: string }>) {
    let picked: Picked[] = []
    let nextId = 0
    let input: HTMLInputElement | undefined
    let root: HTMLElement | undefined
    let keep = keepRoot((element) => (root = element))

    function syncInput() {
      if (!input) return
      let transfer = new DataTransfer()
      for (let { file } of picked) transfer.items.add(file)
      input.files = transfer.files
    }

    return () => {
      let field = `${handle.id}-files`
      let status = picked.length === 1 ? '1 file ready to send' : `${picked.length} files ready to send`

      return (
        <form
          action={handle.props.action}
          method="post"
          enctype="multipart/form-data"
          mix={[
            stackStyles,
            keep,
            on('reset', () => {
              picked = []
              void handle.update()
            }),
          ]}
        >
          <label for={field} mix={hintStyles}>
            Add files
          </label>
          <input
            id={field}
            name="files"
            type="file"
            multiple
            mix={[
              fileInputStyles,
              ref((element) => {
                input = element
              }),
              on('change', (event) => {
                picked = [...(event.currentTarget.files ?? [])].map((file) => ({ id: nextId++, file }))
                void handle.update()
              }),
            ]}
          />
          {picked.length > 0 ? (
            <div role="group" aria-label="Files to send" mix={attachment.group()}>
              {picked.map(({ id, file }, index) => {
                let image = file.type.startsWith('image/')
                return (
                  <div key={id} mix={[attachment({ state: 'idle' }), cardStyles]}>
                    <div mix={attachment.media({ variant: image ? 'image' : 'icon' })}>
                      {image ? <ImageIcon /> : <FileTextIcon />}
                      {image ? <img alt="" mix={attachment.image({ file })} /> : null}
                    </div>
                    <div mix={attachment.content()}>
                      <span mix={attachment.title()}>{file.name}</span>
                      <span mix={attachment.description()}>
                        {kind(file)} · {size(file.size)} · Ready to send
                      </span>
                    </div>
                    <div mix={attachment.actions()}>
                      <button
                        aria-label={`Remove ${file.name}`}
                        data-picked={id}
                        mix={[
                          attachment.action(),
                          on('click', () => {
                            let next = picked[index + 1] ?? picked[index - 1]
                            picked = picked.filter((entry) => entry.id !== id)
                            syncInput()
                            void focusAfterUpdate(handle, () => root, next ? `[data-picked="${next.id}"]` : 'input')
                          }),
                        ]}
                      >
                        <XIcon />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : null}
          <p role="status" mix={picked.length > 0 ? hintStyles : hiddenStyles}>
            {picked.length > 0 ? status : ''}
          </p>
          <div mix={rowStyles}>
            <button type="submit" name="intent" value="send-files" mix={button()}>
              Send
            </button>
            <button type="reset" mix={button({ variant: 'outline' })}>
              Clear
            </button>
          </div>
        </form>
      )
    }
  },
)

type UploadState = 'idle' | 'uploading' | 'processing' | 'done' | 'error' | 'removed'

const uploadLabels: Record<UploadState, string> = {
  idle: 'Ready to upload',
  uploading: 'Uploading',
  processing: 'Processing',
  done: 'Uploaded',
  error: 'Upload canceled',
  removed: 'Removed',
}

/**
 * A simulated upload, which sends nothing: the progress comes from a timer.
 * Cancel stops it, Retry starts over, and Remove stops it too. Every timer
 * stops when the example leaves the page. A status announces each step.
 */
export const AttachmentUpload = clientEntry(import.meta.url, function AttachmentUpload(handle: Handle) {
  let name = 'quarterly-report.pdf'
  let state: UploadState = 'idle'
  let progress = 0
  let run: AbortController | undefined
  let root: HTMLElement | undefined
  let keep = keepRoot((element) => (root = element))

  handle.signal.addEventListener('abort', () => run?.abort())

  function set(next: UploadState, focus?: string) {
    state = next
    if (focus) void focusAfterUpdate(handle, () => root, `[data-action="${focus}"]`)
    else void handle.update()
  }

  function start() {
    run?.abort()
    let controller = new AbortController()
    run = controller
    progress = 0
    set('uploading', 'cancel')

    let tick = setInterval(() => {
      progress = Math.min(100, progress + 20)
      if (progress < 100) return void handle.update()
      clearInterval(tick)
      // Keeps focus on the attachment while Cancel stays, and on Remove once it's done.
      set('processing')
      let finish = setTimeout(() => {
        let focused = root?.contains(document.activeElement)
        set('done', focused ? 'remove' : undefined)
      }, 800)
      controller.signal.addEventListener('abort', () => clearTimeout(finish))
    }, 400)
    controller.signal.addEventListener('abort', () => clearInterval(tick))
  }

  function stop(next: UploadState, focus: string) {
    run?.abort()
    run = undefined
    set(next, focus)
  }

  return () => {
    if (state === 'removed') {
      return (
        <div mix={[stackStyles, keep]}>
          <button data-action="restore" mix={[button({ variant: 'outline' }), on('click', () => set('idle', 'start'))]}>
            Restore {name}
          </button>
          <p role="status" mix={hiddenStyles}>
            {name} removed
          </p>
        </div>
      )
    }

    let busy = state === 'uploading' || state === 'processing'
    let details =
      state === 'uploading'
        ? `Uploading · ${progress}%`
        : state === 'done'
          ? 'PDF · 3.2 MB · Uploaded'
          : uploadLabels[state]

    return (
      <div mix={[stackStyles, keep]}>
        <div mix={[attachment({ state }), fullStyles]}>
          <div mix={attachment.media()}>
            {busy ? <Spinner decorative /> : state === 'error' ? <FileWarningIcon /> : <FileTextIcon />}
          </div>
          <div mix={attachment.content()}>
            <span mix={attachment.title()}>{name}</span>
            <span mix={attachment.description()}>{details}</span>
          </div>
          <div mix={attachment.actions()}>
            {state === 'idle' ? (
              <button
                key="start"
                aria-label={`Upload ${name}`}
                data-action="start"
                mix={[attachment.action(), on('click', start)]}
              >
                <UploadIcon />
              </button>
            ) : null}
            {busy ? (
              <button
                key="cancel"
                aria-label={`Cancel upload of ${name}`}
                data-action="cancel"
                mix={[attachment.action(), on('click', () => stop('error', 'retry'))]}
              >
                <XIcon />
              </button>
            ) : null}
            {state === 'error' ? (
              <button
                key="retry"
                aria-label={`Retry upload of ${name}`}
                data-action="retry"
                mix={[attachment.action(), on('click', start)]}
              >
                <RefreshCwIcon />
              </button>
            ) : null}
            {busy ? null : (
              <button
                key="remove"
                aria-label={`Remove ${name}`}
                data-action="remove"
                mix={[attachment.action(), on('click', () => stop('removed', 'restore'))]}
              >
                <XIcon />
              </button>
            )}
          </div>
        </div>
        <p role="status" mix={hiddenStyles}>
          {state === 'idle' ? '' : `${name}: ${uploadLabels[state]}`}
        </p>
      </div>
    )
  }
})

/** In right-to-left text, the media, the content and the actions mirror. */
export function AttachmentRtl() {
  return () => (
    <div dir="rtl" lang="ar" mix={stackStyles}>
      <div mix={[attachment(), fullStyles]}>
        <div mix={attachment.media()}>
          <FileTextIcon />
        </div>
        <div mix={attachment.content()}>
          <span mix={attachment.title()}>تقرير-المبيعات.pdf</span>
          <span mix={attachment.description()}>PDF · 2.4 ميغابايت</span>
        </div>
        <div mix={attachment.actions()}>
          <button aria-label="إزالة تقرير-المبيعات.pdf" mix={attachment.action()}>
            <XIcon />
          </button>
        </div>
      </div>
      <div mix={attachment({ orientation: 'vertical' })}>
        <div mix={attachment.media({ variant: 'image' })}>
          <ImageIcon />
          <img src={images.harbor.src} alt="رسم لتلال خضراء تحت سماء زرقاء" mix={attachment.image()} />
        </div>
        <div mix={attachment.content()}>
          <span mix={attachment.title()}>الميناء.png</span>
        </div>
        <div mix={attachment.actions()}>
          <button aria-label="إزالة الميناء.png" mix={attachment.action()}>
            <XIcon />
          </button>
        </div>
      </div>
    </div>
  )
}
