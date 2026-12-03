// The browser's theme color, the tint of its tab bar and address bar, follows
// the theme the page shows, as shadcn/ui's site does. The head carries one
// theme-color meta per scheme, each for its media query, so a reader on
// System gets the device's. A saved Light or Dark choice sets data-theme on
// <html>, through the registry's theme keeper, and then both metas take that
// scheme's color. The head script applies a saved choice before the first
// paint, and keepThemeColor() follows a change and puts the colors back when
// Remix's runtime renders the server's head again on an in-place update.

export type Scheme = 'light' | 'dark'

/** The site's background in each scheme, theme.css's --background as sRGB. */
export const themeColors: Record<Scheme, string> = { light: '#ffffff', dark: '#0a0a0a' }

const selector = 'meta[name="theme-color"][data-scheme]'

function isScheme(value: string | null | undefined): value is Scheme {
  return value === 'light' || value === 'dark'
}

/** The color a theme-color meta should hold: the saved scheme's, or its own scheme's for System. */
export function themeColorFor(theme: string | null, metaScheme: string | undefined): string | undefined {
  if (isScheme(theme)) return themeColors[theme]
  return isScheme(metaScheme) ? themeColors[metaScheme] : undefined
}

/** Sets each theme-color meta of `document` to the color of the theme on its <html>. */
export function applyThemeColor(document: Document): void {
  let theme = document.documentElement.getAttribute('data-theme')
  for (let meta of document.querySelectorAll<HTMLMetaElement>(selector)) {
    let color = themeColorFor(theme, meta.dataset.scheme)
    if (color !== undefined && meta.getAttribute('content') !== color) meta.setAttribute('content', color)
  }
}

/** Keeps the theme-color metas on the page's theme until `signal` aborts. */
export function keepThemeColor(document: Document, signal?: AbortSignal): void {
  applyThemeColor(document)
  if (signal?.aborted) return
  let observer = new MutationObserver(() => applyThemeColor(document))
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  observer.observe(document.head, { childList: true, subtree: true, attributeFilter: ['content'] })
  signal?.addEventListener('abort', () => observer.disconnect(), { once: true })
}

/**
 * The head script after the theme keeper's bootstrap: it gives both metas the
 * saved scheme's color before the page paints. It holds no user input, so
 * it's safe as inline script text.
 */
export const themeColorScript = `try{var t=document.documentElement.getAttribute("data-theme"),c=${JSON.stringify(
  themeColors,
)}[t];if(c)document.querySelectorAll(${JSON.stringify(selector)}).forEach(function(m){m.setAttribute("content",c)})}catch(e){}`
