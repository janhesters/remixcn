// Two avatars built from plain elements and imageStatus(), for its end-to-end
// tests: each marked parent holds a native img and a fallback, and CSS alone
// hides the fallback once the image loads, and the image once it fails.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { imageStatus } from '#remixcn/lib/image-status.ts'

const boxStyles = css({
  position: 'relative',
  display: 'inline-flex',
  width: '2.5rem',
  height: '2.5rem',
  borderRadius: '9999px',
  overflow: 'hidden',
})

const imageStyles = css({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  // Without JavaScript, a broken image would draw its alt text over the fallback.
  color: 'transparent',
  '&[data-image-status="error"]': { display: 'none' },
})

const fallbackStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '100%',
  backgroundColor: 'var(--muted)',
  color: 'var(--muted-foreground)',
  ':where([data-image-status="loaded"]) > &': { display: 'none' },
})

const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' })

export const Photos = clientEntry(import.meta.url, function Photos(handle: Handle) {
  let adaShown = true
  let graceSource = '/images/missing.png'

  return () => (
    <section aria-label="Team" mix={rowStyles}>
      <span data-testid="ada" data-image-root mix={boxStyles}>
        {adaShown ? <img src="/images/ada.png" alt="Ada Lovelace" mix={[imageStyles, imageStatus()]} /> : null}
        <span data-fallback mix={fallbackStyles}>
          AL
        </span>
      </span>
      <span data-testid="grace" data-image-root mix={boxStyles}>
        <img src={graceSource} alt="Grace Hopper" mix={[imageStyles, imageStatus()]} />
        <span data-fallback mix={fallbackStyles}>
          GH
        </span>
      </span>
      <button
        type="button"
        mix={on('click', () => {
          graceSource = '/images/grace.png'
          void handle.update()
        })}
      >
        Use Grace's new photo
      </button>
      <button
        type="button"
        mix={on('click', () => {
          adaShown = false
          void handle.update()
        })}
      >
        Remove Ada's photo
      </button>
    </section>
  )
})
