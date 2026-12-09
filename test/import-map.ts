// Resolves a module specifier through an import map, as a browser does for one
// importing module (https://html.spec.whatwg.org/multipage/webappapis.html#resolving-a-module-specifier),
// so a test can check that each import of a built module reaches a file.

export interface ImportMap {
  imports?: Record<string, string>
  scopes?: Record<string, Record<string, string>>
}

type Entries = Array<[string, string]>

function asUrl(specifier: string, base: URL): URL | undefined {
  if (/^(?:\/|\.\/|\.\.\/)/.test(specifier)) return new URL(specifier, base)
  return URL.canParse(specifier) ? new URL(specifier) : undefined
}

/** Longest key first, as the browser sorts a map's keys and its scopes. */
function byKeyDescending<T>(entries: Array<[string, T]>): Array<[string, T]> {
  return entries.sort(([a], [b]) => (a < b ? 1 : a > b ? -1 : 0))
}

function normalize(entries: Record<string, string>, page: URL): Entries {
  return byKeyDescending(
    Object.entries(entries).map(([key, value]): [string, string] => [
      asUrl(key, page)?.href ?? key,
      new URL(value, page).href,
    ]),
  )
}

function match(specifier: string, entries: Entries): string | undefined {
  for (let [key, value] of entries) {
    if (key === specifier) return value
    if (key.endsWith('/') && specifier.startsWith(key)) return new URL(specifier.slice(key.length), value).href
  }
  return undefined
}

/**
 * The URL `specifier` loads when the module at `importer` imports it, on a
 * page at `page` that carries `map`: each scope that holds the importer, the
 * most specific first, then the top-level imports, then the specifier itself
 * when it's a URL. Undefined for a bare specifier nothing maps. A scope for
 * another importer never counts.
 */
export function resolveImport(map: ImportMap, page: string, importer: string, specifier: string): string | undefined {
  let pageUrl = new URL(page)
  let url = asUrl(specifier, new URL(importer))
  let key = url?.href ?? specifier
  let scopes = byKeyDescending(
    Object.entries(map.scopes ?? {}).map(([scope, entries]): [string, Record<string, string>] => [
      asUrl(scope, pageUrl)?.href ?? scope,
      entries,
    ]),
  )
  for (let [scope, entries] of scopes) {
    if (scope !== importer && !(scope.endsWith('/') && importer.startsWith(scope))) continue
    let found = match(key, normalize(entries, pageUrl))
    if (found) return found
  }
  return match(key, normalize(map.imports ?? {}, pageUrl)) ?? url?.href
}
