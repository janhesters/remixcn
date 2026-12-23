import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { readMoreContrastTokens, readTokens } from './tokens.ts'

describe('readTokens', () => {
  it("reads each custom property's light and dark value", () => {
    let css = `
      @layer base {
        :root {
          color-scheme: light dark;
          --background: light-dark(oklch(1 0 0), oklch(0.145 0 0));
          --border: light-dark(oklch(0.922 0 0), oklch(1 0 0 / 10%));
          --radius: 0.375rem;
        }
      }
    `

    assert.deepEqual(
      readTokens(css),
      new Map([
        ['background', { light: 'oklch(1 0 0)', dark: 'oklch(0.145 0 0)' }],
        ['border', { light: 'oklch(0.922 0 0)', dark: 'oklch(1 0 0 / 10%)' }],
        ['radius', { light: '0.375rem', dark: '0.375rem' }],
      ]),
    )
  })

  it('keeps the first declaration and skips comments', () => {
    let css = `
      /* --ring: red; */
      :root { --duration-fast: 100ms; }
      @media (prefers-reduced-motion: reduce) { :root { --duration-fast: 0s; } }
    `

    assert.deepEqual(readTokens(css), new Map([['duration-fast', { light: '100ms', dark: '100ms' }]]))
  })
})

describe('readMoreContrastTokens', () => {
  it('replaces only the defaults the more-contrast rules change', () => {
    let css = `
      :root { --input: light-dark(oklch(0.9 0 0), oklch(1 0 0 / 15%)); --ring: gray; }
      @media (prefers-contrast: more) { :root { --input: light-dark(oklch(0.6 0 0), oklch(0.5 0 0)); } }
      @media (prefers-reduced-motion: reduce) { :root { --ring: red; } }
    `

    assert.deepEqual(
      readMoreContrastTokens(css),
      new Map([
        ['input', { light: 'oklch(0.6 0 0)', dark: 'oklch(0.5 0 0)' }],
        ['ring', { light: 'gray', dark: 'gray' }],
      ]),
    )
  })
})
