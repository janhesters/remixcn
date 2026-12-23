import { existsSync } from 'node:fs'

import * as assert from 'remix/assert'
import type { Handle, RemixNode } from 'remix/component'
import { renderToStream } from 'remix/component/server'
import { describe, it } from 'remix/test'

import { translatedExamples } from './example-languages.ts'
import { exampleLanguages } from './public/example-languages.tsx'
import type { ExampleLanguage } from './public/example-languages.tsx'

const arabicScript = /[\u0600-\u06ff]/
const hebrewScript = /[\u0590-\u05ff]/

const registry = new URL('../../../registry/examples/', import.meta.url)

/** An example's server HTML in one language. */
async function render(name: string, example: string, language: ExampleLanguage) {
  let file = [`${name}-example.tsx`, `${name}.tsx`].find((path) => existsSync(new URL(path, registry)))!
  let module = (await import(new URL(file, registry).href)) as Record<string, unknown>
  let Example = module[example] as (handle: Handle<object>) => () => RemixNode
  assert.equal(typeof Example, 'function', `${file} exports ${example}`)
  let props = { language, today: '2026-11-04', action: '/login' }
  let stream = renderToStream(<Example {...props} />, {
    resolveClientEntry: (_entryId, component) => ({ href: `/assets/${file}`, exportName: component.name }),
  })
  return await new Response(stream).text()
}

describe('translated examples', () => {
  for (let [name, example] of Object.entries(translatedExamples)) {
    it(`${example} reads in Arabic, Hebrew and English, each in its own direction`, async () => {
      for (let { value: language } of exampleLanguages) {
        let html = await render(name, example, language)
        let direction = language === 'en' ? 'ltr' : 'rtl'
        assert.equal(/ dir="(\w+)"/.exec(html)?.[1], direction, `${language}: it sets ${direction}`)
        assert.match(html, new RegExp(` lang="${language}[-"]`), `${language}: it names its language`)
        if (language === 'en') assert.ok(!html.includes('dir="rtl"'), 'en: no part stays right to left')
        if (language !== 'ar') assert.ok(!arabicScript.test(html), `${language}: no Arabic is left`)
        if (language !== 'he') assert.ok(!hebrewScript.test(html), `${language}: no Hebrew is left`)
      }
    })
  }
})
