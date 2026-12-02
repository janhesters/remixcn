// Puts two screenshots side by side for a quick look: node pair.mjs <pw> <left> <right> <out>
const [pw, l, r, out] = process.argv.slice(2)
const { chromium } = await import(pw)
const { readFileSync } = await import('node:fs')
const img = (f) => `<img src="data:image/png;base64,${readFileSync(f).toString('base64')}" style="border:1px solid #999;vertical-align:top;margin:4px">`
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1400, height: 300 } })
await p.setContent(`<body style="margin:0;background:#ddd">${img(l)}${img(r)}</body>`)
await p.screenshot({ path: out, fullPage: true }); await b.close()
