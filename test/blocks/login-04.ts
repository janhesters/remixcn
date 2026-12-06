// Login 04's parameters and own cases, which test/login-blocks.test.e2e.ts runs.
import * as assert from 'remix/assert'

import type { BlockCase, FormKit, LoginBlockTests } from '../block-tests.ts'
import { assertPairedFields } from '../paired-forms.ts'

export default {
  params: { providers: ['Login with Apple', 'Login with Google', 'Login with Meta'], password: true },
  cases: [
    {
      title: 'shows the cover of Login 04 from 48rem, and hides it from assistive technology',
      async run(t, { open }) {
        let { page } = await open(t, '/login-04', { width: 1000 })
        let cover = page.locator('[aria-hidden="true"]:has(svg)').last()
        assert.ok(await cover.isVisible())
        await page.setViewportSize({ width: 700, height: 720 })
        await cover.waitFor({ state: 'hidden' })
      },
    },
    ...[true, false].map((javaScript): BlockCase<FormKit> => ({
      title: `gives each of two Login 04 covers in one document its own gradients and clip ${javaScript ? 'once hydrated' : 'without JavaScript'}`,
      async run(t, { open }) {
        let { page } = await open(t, '/login-04/pair', { width: 1000, javaScript })
        let covers = await page.locator('[data-pair]').evaluateAll((sections) =>
          sections.map((section) => {
            let svg = section.querySelector('[aria-hidden="true"] > svg')!
            let references = [...svg.querySelectorAll('[stroke^="url(#"], [fill^="url(#"], [clip-path^="url(#"]')].map(
              (node) => {
                let id = /url\(#(.+)\)/.exec(
                  node.getAttribute('stroke') ?? node.getAttribute('fill') ?? node.getAttribute('clip-path')!,
                )![1]!
                let target = document.getElementById(id)
                return {
                  id,
                  copies: document.querySelectorAll(`[id="${CSS.escape(id)}"]`).length,
                  inside: target !== null && svg.contains(target),
                  stops: [...(target?.querySelectorAll('stop') ?? [])].map((stop) => getComputedStyle(stop).stopColor),
                }
              },
            )
            return { theme: section.getAttribute('data-pair'), references }
          }),
        )

        let gray = { light: 'rgb(201, 201, 201)', dark: 'rgb(40, 40, 40)' }
        assert.deepEqual(
          covers.map(({ theme }) => theme),
          ['light', 'dark'],
        )
        for (let { theme, references } of covers) {
          assert.equal(references.length, 5, `the ${theme} cover's four fades and its clip`)
          assert.equal(
            references.flatMap(({ stops }) => stops).length,
            16,
            `the ${theme} cover's fades have their stops`,
          )
          for (let { id, copies, inside, stops } of references) {
            assert.ok(inside && copies === 1, `#${id} of the ${theme} cover resolves once, inside that cover`)
            for (let stop of stops) assert.equal(stop, gray[theme as 'light' | 'dark'], `#${id}'s stops in ${theme}`)
          }
        }
        let [light, dark] = covers.map(({ references }) => references.map(({ id }) => id))
        assert.ok(
          light!.every((id) => !dark!.includes(id)),
          'the two covers share no id',
        )
      },
    })),
    ...[true, false].map((javaScript): BlockCase<FormKit> => ({
      title: `keeps the labels of each of two Login 04 forms in one document with its own fields ${javaScript ? 'once hydrated' : 'without JavaScript'}`,
      async run(t, { open }) {
        let { page } = await open(t, '/login-04/pair', { width: 1000, javaScript })
        await assertPairedFields(page, [
          { label: 'Email', name: 'email' },
          { label: 'Password', name: 'password' },
        ])
      },
    })),
  ],
} satisfies LoginBlockTests
