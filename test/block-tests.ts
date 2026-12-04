// The per-block test modules of the block families' end-to-end runners. Each
// block keeps its test parameters and its own cases in test/blocks/<block>.ts,
// named by its registry slug, so two block PRs change no shared test file.
// A family's runner, such as test/blocks.test.e2e.ts for the Sidebar blocks,
// loads its blocks' modules by slug, runs its family-wide checks with each
// block's parameters, and then each block's cases, with the tools it passes.
import { existsSync } from 'node:fs'

import type { Locator, Page } from 'playwright'
import { it } from 'remix/test'
import type { TestContext } from 'remix/test'

export interface OpenOptions {
  javaScript?: boolean
  width?: number
}

/** One test of a single block, which its family's runner registers under the case's title. */
export interface BlockCase<Kit> {
  title: string
  run(t: TestContext, kit: Kit): Promise<void>
}

/** What a block's module exports by default: the parameters of its family's checks, and its own cases. */
export interface BlockTests<Kit, Params> {
  params: Params
  cases?: BlockCase<Kit>[]
}

/** Opens a block's fixture page, as each family's runner does. */
type Open<Result> = (t: TestContext, path: string, options?: OpenOptions) => Promise<Result>

/** Loads a page again, waiting for hydration unless JavaScript is off. */
type Visit = (page: Page, path: string, javaScript?: boolean) => Promise<void>

/** What a form block's page records: its page and each request that could carry what the reader typed. */
export interface FormPage {
  page: Page
  sent: string[]
}

export interface SidebarKit {
  open: Open<Page>
  visit: Visit
  /** The selector of every sidebar. */
  sidebar: string
  /** The trigger the page shows, in its header or its inset. */
  trigger(page: Page): Locator
  isFocused(locator: Locator): Promise<boolean>
  waitForFocus(locator: Locator): Promise<void>
}

export interface SidebarParams {
  /** Whether a trigger opens and collapses its sidebar. Sidebar 13's sits in a dialog, which no trigger opens. */
  trigger: boolean
}

export type SidebarBlockTests = BlockTests<SidebarKit, SidebarParams>

export interface FormKit {
  open: Open<FormPage>
  visit: Visit
}

export interface LoginParams {
  /** The provider buttons the block shows, by their names. */
  providers: string[]
  /** Whether it asks for a password. Login 05 asks only for an email address, to send a sign-in link. */
  password: boolean
}

export type LoginBlockTests = BlockTests<FormKit, LoginParams>

export interface SignupParams {
  /** The fields the block asks for, in their order, which test/signup-blocks.test.e2e.ts defines. */
  fields: Array<'name' | 'email' | 'password' | 'confirmation'>
  /** The provider buttons the block shows, by their names. */
  providers: string[]
}

export type SignupBlockTests = BlockTests<FormKit, SignupParams>

export interface DashboardKit extends FormKit {
  waitForFocus(locator: Locator): Promise<void>
}

export interface DashboardParams {
  /** The block's own checks of its page at each width, before the family's accessibility checks in both themes. */
  rendered?(page: Page, width: number): Promise<void>
}

export type DashboardBlockTests = BlockTests<DashboardKit, DashboardParams>

/**
 * Imports test/blocks/<name>.ts for each block, in the given order, and fails
 * with the missing files' names when a block has none.
 */
export async function loadBlockTests<Tests>(names: string[]): Promise<Array<{ name: string; tests: Tests }>> {
  let missing = names.filter((name) => !existsSync(new URL(`./blocks/${name}.ts`, import.meta.url)))
  if (missing.length > 0) {
    throw new Error(
      `Every block needs its test module, and these are missing: ${missing.map((name) => `test/blocks/${name}.ts`).join(', ')}`,
    )
  }
  return Promise.all(
    names.map(async (name) => ({ name, tests: (await import(`./blocks/${name}.ts`)).default as Tests })),
  )
}

/** Registers each block's own cases, in the current describe block, with the tools its family's runner passes. */
export function registerBlockCases<Kit>(modules: Array<{ tests: BlockTests<Kit, unknown> }>, kit: Kit) {
  for (let { tests } of modules) {
    for (let { title, run } of tests.cases ?? []) it(title, (t) => run(t, kit))
  }
}
