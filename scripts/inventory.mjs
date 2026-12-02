const [pw, ...urls] = process.argv.slice(2)
const { chromium } = await import(pw)
const b = await chromium.launch()
for (const url of urls) {
  const page = await b.newPage({ viewport: { width: 1280, height: 800 } })
  const res = await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 })
  const info = await page.evaluate(() => {
    const out = []
    const main = document.querySelector('main') ?? document.body
    for (const el of main.querySelectorAll('h1,h2,h3,[data-slot=preview],[data-docs-example]')) {
      if (/^H/.test(el.tagName)) out.push(`${el.tagName} #${el.id} ${el.textContent.trim().slice(0,60)}`)
      else out.push(`  PREVIEW ${el.getAttribute('data-docs-example') ?? ''} ${(el.querySelector('.preview')?.textContent ?? el.textContent).trim().replace(/\s+/g,' ').slice(0,100)}`)
    }
    return out
  })
  console.log('=====', url, res.status(), page.url())
  console.log(info.join('\n'))
  await page.close()
}
await b.close()
