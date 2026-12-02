// What the Copy Page menu offers, after shadcn/ui's docs (MIT, Copyright (c)
// 2023 shadcn; SOURCES.md names the file): the article's Markdown file, and
// the AI tools Jan chose on C-3560, in his order, each opened with a short
// prompt that names the article's public URL and nothing else.

export interface PageAction {
  id: 'markdown' | 'chatgpt' | 'claude' | 'scira'
  label: string
  href: string
}

/** The AI tools the menu opens, in order, at the reference's HTTPS addresses (C-3560). */
export const aiDestinations = [
  { id: 'chatgpt', name: 'ChatGPT', url: 'https://chatgpt.com/' },
  { id: 'claude', name: 'Claude', url: 'https://claude.ai/new' },
  { id: 'scira', name: 'Scira', url: 'https://scira.ai/' },
] as const

/** The prompt an AI tool opens with: fixed text and the article's public URL. */
export function articlePrompt(articleUrl: string): string {
  return `Help me understand how to use the RemixCN documentation at ${articleUrl}.`
}

/** An AI tool's address with the prompt as its one `q` parameter. */
export function promptUrl(destination: string, articleUrl: string): string {
  let url = new URL(destination)
  url.search = `q=${encodeURIComponent(articlePrompt(articleUrl))}`
  return url.href
}

/**
 * The menu's links, in order: View as Markdown, then Open in ChatGPT,
 * Claude and Scira. `markdown` is the article's Markdown file and
 * `articleUrl` its public HTML URL, which the prompts name.
 */
export function pageActions(markdown: string, articleUrl: string): PageAction[] {
  return [
    { id: 'markdown', label: 'View as Markdown', href: markdown },
    ...aiDestinations.map((destination) => ({
      id: destination.id,
      label: `Open in ${destination.name}`,
      href: promptUrl(destination.url, articleUrl),
    })),
  ]
}
