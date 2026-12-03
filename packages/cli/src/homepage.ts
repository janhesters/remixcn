// The one public origin and path of RemixCN (R-1202): the site, the registry
// under r/, the components.json schema and the executable's defaults all
// start here. A project still names any other registry in components.json.

export const homepage = 'https://remixcn.com/'

/** Where the site lived before, which earlier versions wrote into components.json and installed headers. */
export const previousHomepages = ['https://janhesters.github.io/remixcn/']

/**
 * Whether `installed` is `next` as an earlier registry served it: the same
 * text, but with its header naming an earlier homepage. Installing `next`
 * over it only refreshes that header, so it replaces no edit of the user's.
 */
export function onlyHeaderMoved(installed: string, next: string): boolean {
  return next.includes(homepage) && previousHomepages.some((earlier) => next.replace(homepage, earlier) === installed)
}
