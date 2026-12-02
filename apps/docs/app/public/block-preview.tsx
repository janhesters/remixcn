// A block's preview: its own page in a frame, so the block lays itself out by
// the frame's width as it would by a window's, and runs, keeps its focus and
// handles its links apart from the docs page. The frame follows the site's
// theme through the theme keeper, which listens for the saved choice. Width
// buttons show the block at a desktop, tablet or phone width, and without
// scripting the frame keeps the full width.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { ToggleGroup, ToggleGroupItem, toggleGroupChangeType } from '../../../../registry/ui/toggle-group.tsx'

export interface BlockPreviewProps {
  /** The block's title, such as "Sidebar 07", which names the frame. */
  title: string
  /** The page that renders the block alone. */
  src: string
}

export const previewWidths = {
  desktop: { label: 'Desktop', width: '100%' },
  tablet: { label: 'Tablet', width: '48rem' },
  mobile: { label: 'Phone', width: '24rem' },
} as const

type PreviewWidth = keyof typeof previewWidths

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const styles = {
  root: css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(3) }),
  // The width choice means nothing without scripting, so it shows only once it runs.
  widths: css({ justifySelf: 'start', '@media (scripting: none)': { display: 'none' } }),
  stage: css({
    display: 'flex',
    justifyContent: 'center',
    padding: space(1),
    borderRadius: 'var(--radius-xl)',
    backgroundColor: 'var(--muted)',
    overflowX: 'auto',
  }),
  frame: css({
    display: 'block',
    flex: 'none',
    maxWidth: '100%',
    height: 'min(48rem, 80svh)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    backgroundColor: 'var(--background)',
  }),
}

export const BlockPreview = clientEntry(import.meta.url, function BlockPreview(handle: Handle<BlockPreviewProps>) {
  let shown: PreviewWidth = 'desktop'

  return () => {
    let { title, src } = handle.props

    return (
      <div data-docs-block-preview="" mix={styles.root}>
        <ToggleGroup
          variant="outline"
          size="sm"
          value={[shown]}
          aria-label={`Preview width of ${title}`}
          mix={[
            styles.widths,
            on(toggleGroupChangeType, (event) => {
              // One width is always shown: pressing the shown one keeps it.
              let next = event.value[0]
              if (next === undefined || !(next in previewWidths)) return
              shown = next as PreviewWidth
              void handle.update()
            }),
          ]}
        >
          {Object.entries(previewWidths).map(([value, { label }]) => (
            <ToggleGroupItem key={value} value={value}>
              {label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <div mix={styles.stage}>
          <iframe
            src={src}
            title={`${title} preview`}
            loading="lazy"
            data-width={shown}
            style={{ width: previewWidths[shown].width }}
            mix={styles.frame}
          />
        </div>
      </div>
    )
  }
})
