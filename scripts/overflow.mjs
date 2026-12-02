const [pw, url] = process.argv.slice(2)
const { chromium } = await import(pw)
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 320, height: 800 } })
await p.goto(url, { waitUntil: 'networkidle' })
await p.evaluate((wrap) => { document.documentElement.style.fontSize = '32px'; if (wrap) for (const c of document.querySelectorAll('[data-docs-example=TypographyInlineCode] [data-docs-canvas] code')) c.style.overflowWrap = 'anywhere' }, !!process.env.WRAP)
console.log(await p.evaluate(() => {
  const out = []
  for (const e of document.body.querySelectorAll('*')) {
    const r = e.getBoundingClientRect()
    const clipped = (x) => { for (let a = x.parentElement; a; a = a.parentElement) if (/auto|scroll|hidden|clip/.test(getComputedStyle(a).overflowX)) return true; return false }; if (r.right > innerWidth + 0.5 && !clipped(e) && getComputedStyle(e).position !== 'fixed') out.push(`${e.localName}.${e.getAttribute('data-slot') ?? ''} ${Math.round(r.right)} ${e.closest('[data-docs-example]')?.getAttribute('data-docs-example') ?? ''}: ${e.textContent.trim().slice(0, 50)}`)
  }
  return [document.documentElement.scrollWidth, ...out.slice(-15)].join('\n')
}))
await b.close()
