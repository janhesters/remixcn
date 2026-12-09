// Which requests of a page on the static site leave it: what test/site.ts
// records as departures, such as an example's form posting to its app's route.

import { staticFilePath } from '../apps/docs/static.ts'

export interface SiteRequest {
  method: string
  url: string
}

export interface ServedSite {
  /** The origin the test server serves the build at, such as http://127.0.0.1:4441. */
  origin: string
  /** The site's base path, such as `/`. */
  basePath: string
  /** Whether the build holds this file, by its path in the build, such as docs/index.html. */
  holds: (file: string) => boolean
}

/**
 * Describes a request that leaves the site, or returns undefined for one the
 * static host answers from the build: a GET or HEAD on the served origin, under
 * the base path, for a file or a page's folder the build holds. A page's folder
 * without its slash counts too, since the host redirects it. Data and blob URLs
 * never leave the page.
 */
export function departure({ method, url }: SiteRequest, site: ServedSite): string | undefined {
  let target = new URL(url)
  if (target.protocol === 'data:' || target.protocol === 'blob:') return undefined
  let described = `${method} ${target.origin === site.origin ? target.pathname : `${target.origin}${target.pathname}`}`
  if (target.origin !== site.origin) return described
  if (method !== 'GET' && method !== 'HEAD') return described
  let file: string
  try {
    file = staticFilePath(target.pathname, site.basePath)
  } catch {
    return described
  }
  return site.holds(file) || site.holds(`${file}/index.html`) ? undefined : described
}
