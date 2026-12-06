// The installed-source header every registry file starts with (SOURCES.md):
// the entry's title and the homepage, the copyright, and the license texts'
// link. check:components holds registry files to it, and the installer
// recognizes it to refresh a header that names an earlier homepage.
import { homepage, previousHomepages } from './homepage.ts'

const noticesUrl = 'https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md'
export const copyrightLine = 'Copyright (c) 2026 Jan Hesters. MIT License.'
export const licenseLine = `License texts: ${noticesUrl}`

/** Reads the comment a file starts with: its `//` lines, or its first `/* *\/` block. */
export function readLeadingComment(source: string): string[] {
  let text = source.trimStart()

  if (text.startsWith('/*')) {
    let end = text.indexOf('*/')
    return text
      .slice(2, end === -1 ? text.length : end)
      .split('\n')
      .map((line) => line.replace(/^\s*\*?\s?/, '').trimEnd())
      .filter((line) => line !== '')
  }

  let lines: string[] = []
  for (let line of text.split('\n')) {
    if (!line.startsWith('//')) break
    lines.push(line.replace(/^\/\/\s?/, '').trimEnd())
  }
  return lines
}

/**
 * Checks that a registry file starts with the installed-source header that
 * SOURCES.md defines, naming the catalog entry's title, so the copyright and
 * license notices travel with every copied file.
 */
export function checkSourceHeader(source: string, title: string): string[] {
  let lines = readLeadingComment(source)
  if (lines.length === 0) return ['must start with the installed-source header from SOURCES.md']

  let problems: string[] = []
  let firstLine = `RemixCN ${title}: ${homepage}`

  if (lines[0] !== firstLine) problems.push(`header must start with "${firstLine}"`)
  if (lines[1] !== copyrightLine) problems.push(`header must carry "${copyrightLine}"`)
  if (lines.at(-1) !== licenseLine) problems.push(`header must end with "${licenseLine}"`)

  return problems
}

const titleLine = new RegExp(`^RemixCN (.+): ${homepage.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}$`)

/**
 * Whether `installed` is `next` as an earlier registry served it: `next`
 * starts with a complete installed-source header, and `installed` differs
 * only in that header's first line naming an earlier homepage. Installing
 * `next` over it only refreshes that header, so it replaces no edit of the
 * user's. Any other difference, a URL elsewhere too, counts as an edit.
 */
export function onlyHeaderMoved(installed: string, next: string): boolean {
  let title = titleLine.exec(readLeadingComment(next)[0] ?? '')?.[1]
  if (title === undefined || checkSourceHeader(next, title).length > 0) return false

  let url = next.indexOf(`RemixCN ${title}: ${homepage}`) + `RemixCN ${title}: `.length
  let [before, after] = [next.slice(0, url), next.slice(url + homepage.length)]
  return previousHomepages.some((earlier) => installed === `${before}${earlier}${after}`)
}
