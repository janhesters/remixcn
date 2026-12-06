// The RemixCN skill the Skills guide shows, read from skills/remixcn/SKILL.md,
// the file `npx skills add` installs from the repository. test/cli.test.ts
// runs the commands it gives an assistant in a clean Remix 3 app.
import { readFileSync } from 'node:fs'

import { repository } from './site.ts'

/** Where the skill lives in the repository. */
export const skillPath = 'skills/remixcn/SKILL.md'

/** The skill's text, as an assistant reads it. */
export const skillText = readFileSync(new URL(`../../../${skillPath}`, import.meta.url), 'utf8')

/** The skill's file on GitHub. */
export const skillSourceUrl = `${repository}/blob/main/${skillPath}`

/**
 * The command that installs the skill from the repository, with the skills
 * CLI. The repository also holds the Remix skill its contributors use, in
 * .agents/skills/remix/, so `--skill` picks RemixCN's.
 */
export const skillInstallCommand = `npx skills add ${new URL(repository).pathname.slice(1)} --skill remixcn`

export interface SkillFrontMatter {
  name: string
  description: string
  license: string
  version: string
  allowedTools: string
}

/**
 * Reads the front matter the skill keeps: one `key: value` per line, and the
 * `metadata` map indented below its key. A missing field throws, so the site
 * build fails before it shows a skill without a name, description or version.
 */
export function readFrontMatter(text: string): SkillFrontMatter {
  let block = /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1]
  if (block === undefined) throw new Error(`${skillPath} has no front matter`)
  let fields = new Map<string, string>()
  let parent = ''
  for (let line of block.split('\n')) {
    let match = /^(\s*)([a-z-]+):\s*(.*)$/.exec(line)
    if (!match) throw new Error(`${skillPath} has a front matter line it can't read: ${line}`)
    let [, indent, key, value] = match as unknown as [string, string, string, string]
    if (indent === '') parent = key
    fields.set(indent === '' ? key : `${parent}.${key}`, value.replace(/^"(.*)"$/, '$1'))
  }
  let field = (key: string) => {
    let value = fields.get(key)
    if (!value) throw new Error(`${skillPath} needs ${key} in its front matter`)
    return value
  }
  return {
    name: field('name'),
    description: field('description'),
    license: field('license'),
    version: field('metadata.version'),
    allowedTools: field('allowed-tools'),
  }
}

/** The commands the skill's shell blocks give, one per line, such as `npx shadcn@latest add @remixcn/dialog`. */
export function readCommands(text: string): string[] {
  return [...text.matchAll(/^```sh\n([\s\S]*?)^```$/gm)].flatMap(([, block]) =>
    block!.split('\n').filter((line) => line.trim() !== ''),
  )
}

export const skill = readFrontMatter(skillText)

/** The commands an assistant runs with the skill, in its order. */
export const skillCommands = readCommands(skillText)
