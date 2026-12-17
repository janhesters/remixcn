// Eligibility and HTTP freshness policy for read-only RemixCN docs HTML pages.
// Shared between the browser runtime (prefetching and Back/Forward cache reuse)
// and the local docs/preview servers so both agree on which routes are cacheable.

/** Short explicit freshness window for local on-demand and preview docs HTML. */
export const docsHtmlCacheControl = 'public, max-age=60'

function normalizeBase(base: string): string {
  let withLeading = base.startsWith('/') ? base : `/${base}`
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`
}

/**
 * Whether `pathname` (under `base`) is a stable, read-only docs HTML page
 * eligible for prefetching, request sharing, and HTTP freshness caching.
 * Excludes the Create editor, interactive block/canvas previews, errors,
 * and non-HTML files.
 */
export function isEligibleDocsPath(pathname: string, base = '/'): boolean {
  let root = normalizeBase(base)
  if (!pathname.startsWith(root)) return false

  let relative = pathname.slice(root.length).replace(/\/+$/, '')
  if (relative === '') return true

  let segments = relative.split('/')
  if (segments.some((segment) => segment === '' || segment === '.' || segment === '..' || segment.includes('.'))) {
    return false
  }

  let [first] = segments
  if (first === 'docs' || first === 'charts') return true
  if (first === 'blocks') {
    let second = segments[1]
    return segments.length <= 2 && second !== 'view' && second !== 'preview' && second !== 'frame'
  }
  return false
}

/**
 * Whether `rawHref` resolves to a same-origin, read-only docs HTML page
 * eligible for prefetching or in-flight request sharing.
 */
export function isEligibleDocsHref(rawHref: string | undefined, baseUrl = 'https://remixcn.com/', base = '/'): boolean {
  if (!rawHref) return false
  let trimmed = rawHref.trim()
  if (trimmed === '' || trimmed.startsWith('#')) return false

  let originUrl: URL
  let url: URL
  try {
    originUrl = new URL(baseUrl)
    url = new URL(trimmed, originUrl)
  } catch {
    return false
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') return false
  if (url.origin !== originUrl.origin) return false
  return isEligibleDocsPath(url.pathname, base)
}

/** Canonical document key (origin + pathname + search, without fragment). */
export function canonicalDocumentUrl(rawHref: string, baseUrl: string): string | undefined {
  try {
    let url = new URL(rawHref, baseUrl)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return undefined
    url.hash = ''
    return url.href
  } catch {
    return undefined
  }
}
