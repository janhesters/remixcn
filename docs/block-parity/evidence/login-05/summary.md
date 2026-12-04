# Login 05 capture summary

Chromium 156.0.8078.4. shadcn 2026-12-04T02:41:26.826Z to 2026-12-04T02:50:40.999Z, before 2026-12-04T02:41:51.075Z to 2026-12-04T02:49:45.013Z, after 2026-12-04T02:41:51.981Z to 2026-12-04T02:49:57.520Z (UTC). Below 1024px, shadcn's gallery shows a static picture, so the gallery rows at 768 and 390 compare RemixCN's frame with shadcn's live page at the frame's size (`frame`).

## Before and after

- logoIcon.paths: ["<rect x=\"4\" y=\"9\" width=\"16\" height=\"6\" rx=\"1.5\"></rect>","<path d=\"M6 4.5h12M6 19.5h12\"></path>"] → ["<path d=\"M7 2h10\"></path>","<path d=\"M5 6h14\"></path>","<rect width=\"18\" height=\"12\" x=\"3\" y=\"10\" rx=\"2\"></rect>"] (288 views and states)

## Icons

### logoIcon

- shadcn: 24×24, viewBox 0 0 24 24, `<path d="M7 2h10"></path> <path d="M5 6h14"></path> <rect width="18" height="12" x="3" y="10" rx="2"></rect>`
- before: 24×24, viewBox 0 0 24 24, `<rect x="4" y="9" width="16" height="6" rx="1.5"></rect> <path d="M6 4.5h12M6 19.5h12"></path>`
- after: 24×24, viewBox 0 0 24 24, `<path d="M7 2h10"></path> <path d="M5 6h14"></path> <rect width="18" height="12" x="3" y="10" rx="2"></rect>`

### appleIcon

- shadcn: 16×16, viewBox 0 0 24 24, `<path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path>`
- before: 16×16, viewBox 0 0 24 24, `<path fill="currentColor" stroke="none" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"></path>`
- after: 16×16, viewBox 0 0 24 24, `<path fill="currentColor" stroke="none" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"></path>`

### googleIcon

- shadcn: 16×16, viewBox 0 0 24 24, `<path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path>`
- before: 16×16, viewBox 0 0 24 24, `<path fill="currentColor" stroke="none" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"></path>`
- after: 16×16, viewBox 0 0 24 24, `<path fill="currentColor" stroke="none" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"></path>`

## Values that differ between shadcn and RemixCN after

Each line is `part.property: shadcn → RemixCN`, then the views where it differs that way. States other than rest list only what differs beyond rest in the same view.

### page

- page.fontFamily: Geist, "Geist Fallback" → Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" — every view
- page.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- page.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark

### column

- column.y: 190.9 → 194.9 — standalone-desktop-light, standalone-desktop-dark
- column.height: 418.3 → 410.3 — standalone-desktop-light, standalone-desktop-dark, standalone-tablet-light, standalone-tablet-dark, gallery-desktop-light, gallery-desktop-dark, gallery-tablet-light, gallery-tablet-dark
- column.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- column.y: 190.9 → 168.9 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- column.height: 418.3 → 462.3 — 24 views and states, such as standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted
- column.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- column.y: 302.9 → 306.9 — standalone-tablet-light, standalone-tablet-dark
- column.y: 302.9 → 280.9 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- column.y: 186.9 → 192.9 — standalone-phone-light, standalone-phone-dark
- column.height: 470.3 → 458.3 — standalone-phone-light, standalone-phone-dark
- column.y: 186.9 → 166.9 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- column.height: 470.3 → 510.3 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- column.y: 255.9 → 259.9 — gallery-desktop-light, gallery-desktop-dark
- column.y: 255.9 → 233.9 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- column.y: 199.4 → 203.4 — gallery-tablet-light, gallery-tablet-dark
- column.y: 199.4 → 177.4 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- column.y: 90.9 → 107.4 — gallery-phone-light, gallery-phone-dark
- column.height: 491.3 → 458.3 — gallery-phone-light, gallery-phone-dark
- column.y: 90.9 → 81.4 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google
- column.height: 491.3 → 510.3 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### root

- root.y: 190.9 → 194.9 — standalone-desktop-light, standalone-desktop-dark
- root.height: 418.3 → 410.3 — standalone-desktop-light, standalone-desktop-dark, standalone-tablet-light, standalone-tablet-dark, gallery-desktop-light, gallery-desktop-dark, gallery-tablet-light, gallery-tablet-dark
- root.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- root.y: 190.9 → 168.9 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- root.height: 418.3 → 462.3 — 24 views and states, such as standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted
- root.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- root.y: 302.9 → 306.9 — standalone-tablet-light, standalone-tablet-dark
- root.y: 302.9 → 280.9 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- root.y: 186.9 → 192.9 — standalone-phone-light, standalone-phone-dark
- root.height: 470.3 → 458.3 — standalone-phone-light, standalone-phone-dark
- root.y: 186.9 → 166.9 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- root.height: 470.3 → 510.3 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- root.y: 255.9 → 259.9 — gallery-desktop-light, gallery-desktop-dark
- root.y: 255.9 → 233.9 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- root.y: 199.4 → 203.4 — gallery-tablet-light, gallery-tablet-dark
- root.y: 199.4 → 177.4 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- root.y: 90.9 → 107.4 — gallery-phone-light, gallery-phone-dark
- root.height: 491.3 → 458.3 — gallery-phone-light, gallery-phone-dark
- root.y: 90.9 → 81.4 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google
- root.height: 491.3 → 510.3 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### form

- form.y: 190.9 → 194.9 — standalone-desktop-light, standalone-desktop-dark
- form.height: 352.3 → 344.3 — standalone-desktop-light, standalone-desktop-dark, standalone-tablet-light, standalone-tablet-dark, gallery-desktop-light, gallery-desktop-dark, gallery-tablet-light, gallery-tablet-dark
- form.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- form.y: 190.9 → 168.9 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- form.height: 352.3 → 396.3 — 24 views and states, such as standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted
- form.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- form.y: 302.9 → 306.9 — standalone-tablet-light, standalone-tablet-dark
- form.y: 302.9 → 280.9 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- form.y: 186.9 → 192.9 — standalone-phone-light, standalone-phone-dark
- form.height: 404.3 → 392.3 — standalone-phone-light, standalone-phone-dark, gallery-phone-light, gallery-phone-dark
- form.y: 186.9 → 166.9 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- form.height: 404.3 → 444.3 — 12 views and states, such as standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted
- form.y: 255.9 → 259.9 — gallery-desktop-light, gallery-desktop-dark
- form.y: 255.9 → 233.9 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- form.y: 199.4 → 203.4 — gallery-tablet-light, gallery-tablet-dark
- form.y: 199.4 → 177.4 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- form.y: 90.9 → 107.4 — gallery-phone-light, gallery-phone-dark
- form.y: 90.9 → 81.4 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### fieldGroup

- fieldGroup.y: 190.9 → 194.9 — standalone-desktop-light, standalone-desktop-dark
- fieldGroup.height: 352.3 → 344.3 — standalone-desktop-light, standalone-desktop-dark, standalone-tablet-light, standalone-tablet-dark, gallery-desktop-light, gallery-desktop-dark, gallery-tablet-light, gallery-tablet-dark
- fieldGroup.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- fieldGroup.y: 190.9 → 168.9 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- fieldGroup.height: 352.3 → 396.3 — 24 views and states, such as standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted
- fieldGroup.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- fieldGroup.y: 302.9 → 306.9 — standalone-tablet-light, standalone-tablet-dark
- fieldGroup.y: 302.9 → 280.9 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- fieldGroup.y: 186.9 → 192.9 — standalone-phone-light, standalone-phone-dark
- fieldGroup.height: 404.3 → 392.3 — standalone-phone-light, standalone-phone-dark, gallery-phone-light, gallery-phone-dark
- fieldGroup.y: 186.9 → 166.9 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- fieldGroup.height: 404.3 → 444.3 — 12 views and states, such as standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted
- fieldGroup.y: 255.9 → 259.9 — gallery-desktop-light, gallery-desktop-dark
- fieldGroup.y: 255.9 → 233.9 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- fieldGroup.y: 199.4 → 203.4 — gallery-tablet-light, gallery-tablet-dark
- fieldGroup.y: 199.4 → 177.4 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- fieldGroup.y: 90.9 → 107.4 — gallery-phone-light, gallery-phone-dark
- fieldGroup.y: 90.9 → 81.4 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### intro

- intro.y: 190.9 → 194.9 — standalone-desktop-light, standalone-desktop-dark
- intro.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- intro.y: 190.9 → 168.9 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- intro.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- intro.y: 302.9 → 306.9 — standalone-tablet-light, standalone-tablet-dark
- intro.y: 302.9 → 280.9 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- intro.y: 186.9 → 192.9 — standalone-phone-light, standalone-phone-dark
- intro.y: 186.9 → 166.9 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- intro.y: 255.9 → 259.9 — gallery-desktop-light, gallery-desktop-dark
- intro.y: 255.9 → 233.9 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- intro.y: 199.4 → 203.4 — gallery-tablet-light, gallery-tablet-dark
- intro.y: 199.4 → 177.4 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- intro.y: 90.9 → 107.4 — gallery-phone-light, gallery-phone-dark
- intro.y: 90.9 → 81.4 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### brand

- brand.y: 190.9 → 194.9 — standalone-desktop-light, standalone-desktop-dark
- brand.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- brand.y: 190.9 → 168.9 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- brand.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- brand.y: 302.9 → 306.9 — standalone-tablet-light, standalone-tablet-dark
- brand.y: 302.9 → 280.9 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- brand.y: 186.9 → 192.9 — standalone-phone-light, standalone-phone-dark
- brand.y: 186.9 → 166.9 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- brand.y: 255.9 → 259.9 — gallery-desktop-light, gallery-desktop-dark
- brand.y: 255.9 → 233.9 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- brand.y: 199.4 → 203.4 — gallery-tablet-light, gallery-tablet-dark
- brand.y: 199.4 → 177.4 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- brand.y: 90.9 → 107.4 — gallery-phone-light, gallery-phone-dark
- brand.y: 90.9 → 81.4 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### logo

- logo.y: 190.9 → 194.9 — standalone-desktop-light, standalone-desktop-dark
- logo.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- logo.y: 190.9 → 168.9 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- logo.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- logo.y: 302.9 → 306.9 — standalone-tablet-light, standalone-tablet-dark
- logo.y: 302.9 → 280.9 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- logo.y: 186.9 → 192.9 — standalone-phone-light, standalone-phone-dark
- logo.y: 186.9 → 166.9 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- logo.y: 255.9 → 259.9 — gallery-desktop-light, gallery-desktop-dark
- logo.y: 255.9 → 233.9 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- logo.y: 199.4 → 203.4 — gallery-tablet-light, gallery-tablet-dark
- logo.y: 199.4 → 177.4 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- logo.y: 90.9 → 107.4 — gallery-phone-light, gallery-phone-dark
- logo.y: 90.9 → 81.4 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### logoIcon

- logoIcon.y: 194.9 → 198.9 — standalone-desktop-light, standalone-desktop-dark
- logoIcon.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- logoIcon.stroke: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- logoIcon.y: 194.9 → 172.9 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- logoIcon.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- logoIcon.stroke: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- logoIcon.y: 306.9 → 310.9 — standalone-tablet-light, standalone-tablet-dark
- logoIcon.y: 306.9 → 284.9 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- logoIcon.y: 190.9 → 196.9 — standalone-phone-light, standalone-phone-dark
- logoIcon.y: 190.9 → 170.9 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- logoIcon.y: 259.9 → 263.9 — gallery-desktop-light, gallery-desktop-dark
- logoIcon.y: 259.9 → 237.9 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- logoIcon.y: 203.4 → 207.4 — gallery-tablet-light, gallery-tablet-dark
- logoIcon.y: 203.4 → 181.4 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- logoIcon.y: 94.9 → 111.4 — gallery-phone-light, gallery-phone-dark
- logoIcon.y: 94.9 → 85.4 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### brandName

- brandName.y: 189.9 → 193.9 — standalone-desktop-light, standalone-desktop-dark
- brandName.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- brandName.y: 189.9 → 167.9 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- brandName.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- brandName.y: 301.9 → 305.9 — standalone-tablet-light, standalone-tablet-dark
- brandName.y: 301.9 → 279.9 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- brandName.y: 185.9 → 191.9 — standalone-phone-light, standalone-phone-dark
- brandName.y: 185.9 → 165.9 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- brandName.y: 254.9 → 258.9 — gallery-desktop-light, gallery-desktop-dark
- brandName.y: 254.9 → 232.9 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- brandName.y: 198.4 → 202.4 — gallery-tablet-light, gallery-tablet-dark
- brandName.y: 198.4 → 176.4 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- brandName.y: 89.9 → 106.4 — gallery-phone-light, gallery-phone-dark
- brandName.y: 89.9 → 80.4 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### title

- title.x: 529.5 → 534.4 — standalone-desktop-light, standalone-desktop-dark
- title.y: 230.9 → 234.9 — standalone-desktop-light, standalone-desktop-dark
- title.width: 221 → 211.2 — every view
- title.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- title.y: 230.9 → 208.9 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- title.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- title.x: 273.5 → 278.4 — standalone-tablet-light, standalone-tablet-dark
- title.y: 342.9 → 346.9 — standalone-tablet-light, standalone-tablet-dark
- title.y: 342.9 → 320.9 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- title.x: 84.5 → 89.4 — standalone-phone-light, standalone-phone-dark
- title.y: 226.9 → 232.9 — standalone-phone-light, standalone-phone-dark
- title.y: 226.9 → 206.9 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- title.x: 482.5 → 487.4 — gallery-desktop-light, gallery-desktop-dark
- title.y: 295.9 → 299.9 — gallery-desktop-light, gallery-desktop-dark
- title.y: 295.9 → 273.9 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- title.x: 248.5 → 253.4 — gallery-tablet-light, gallery-tablet-dark
- title.y: 239.4 → 243.4 — gallery-tablet-light, gallery-tablet-dark
- title.y: 239.4 → 217.4 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- title.x: 59.5 → 64.4 — gallery-phone-light, gallery-phone-dark
- title.y: 130.9 → 147.4 — gallery-phone-light, gallery-phone-dark
- title.y: 130.9 → 121.4 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### signUp

- signUp.x: 536 → 541 — standalone-desktop-light, standalone-desktop-dark
- signUp.y: 266.9 → 270.9 — standalone-desktop-light, standalone-desktop-dark
- signUp.width: 208 → 198 — every view
- signUp.textWrap: wrap → balance — every view
- signUp.color: rgb(115, 115, 115) → rgb(110, 111, 111) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- signUp.y: 266.9 → 244.9 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- signUp.x: 280 → 285 — standalone-tablet-light, standalone-tablet-dark
- signUp.y: 378.9 → 382.9 — standalone-tablet-light, standalone-tablet-dark
- signUp.y: 378.9 → 356.9 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- signUp.x: 91 → 96 — standalone-phone-light, standalone-phone-dark
- signUp.y: 262.9 → 268.9 — standalone-phone-light, standalone-phone-dark
- signUp.y: 262.9 → 242.9 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- signUp.x: 489 → 494 — gallery-desktop-light, gallery-desktop-dark
- signUp.y: 331.9 → 335.9 — gallery-desktop-light, gallery-desktop-dark
- signUp.y: 331.9 → 309.9 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- signUp.x: 255 → 260 — gallery-tablet-light, gallery-tablet-dark
- signUp.y: 275.4 → 279.4 — gallery-tablet-light, gallery-tablet-dark
- signUp.y: 275.4 → 253.4 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- signUp.x: 66 → 71 — gallery-phone-light, gallery-phone-dark
- signUp.y: 166.9 → 183.4 — gallery-phone-light, gallery-phone-dark
- signUp.y: 166.9 → 157.4 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### signUpLink

- signUpLink.x: 696 → 691.5 — standalone-desktop-light, standalone-desktop-dark
- signUpLink.y: 267.9 → 272.9 — standalone-desktop-light, standalone-desktop-dark
- signUpLink.width: 48 → 47.5 — every view
- signUpLink.height: 18 → 16 — every view
- signUpLink.textWrap: wrap → balance — every view
- signUpLink.color: rgb(115, 115, 115) → rgb(110, 111, 111) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- signUpLink.y: 267.9 → 246.9 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- signUpLink.x: 440 → 435.5 — standalone-tablet-light, standalone-tablet-dark
- signUpLink.y: 379.9 → 384.9 — standalone-tablet-light, standalone-tablet-dark
- signUpLink.y: 379.9 → 358.9 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- signUpLink.x: 251 → 246.5 — standalone-phone-light, standalone-phone-dark
- signUpLink.y: 263.9 → 270.9 — standalone-phone-light, standalone-phone-dark
- signUpLink.y: 263.9 → 244.9 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- signUpLink.x: 649 → 644.5 — gallery-desktop-light, gallery-desktop-dark
- signUpLink.y: 332.9 → 337.9 — gallery-desktop-light, gallery-desktop-dark
- signUpLink.y: 332.9 → 311.9 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- signUpLink.x: 415 → 410.5 — gallery-tablet-light, gallery-tablet-dark
- signUpLink.y: 276.4 → 281.4 — gallery-tablet-light, gallery-tablet-dark
- signUpLink.y: 276.4 → 255.4 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- signUpLink.x: 226 → 221.5 — gallery-phone-light, gallery-phone-dark
- signUpLink.y: 167.9 → 185.4 — gallery-phone-light, gallery-phone-dark
- signUpLink.y: 167.9 → 159.4 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### emailField

- emailField.y: 315.9 → 319.9 — standalone-desktop-light, standalone-desktop-dark
- emailField.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- emailField.y: 315.9 → 293.9 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- emailField.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- emailField.y: 427.9 → 431.9 — standalone-tablet-light, standalone-tablet-dark
- emailField.y: 427.9 → 405.9 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- emailField.y: 311.9 → 317.9 — standalone-phone-light, standalone-phone-dark
- emailField.y: 311.9 → 291.9 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- emailField.y: 380.9 → 384.9 — gallery-desktop-light, gallery-desktop-dark
- emailField.y: 380.9 → 358.9 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- emailField.y: 324.4 → 328.4 — gallery-tablet-light, gallery-tablet-dark
- emailField.y: 324.4 → 302.4 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- emailField.y: 215.9 → 232.4 — gallery-phone-light, gallery-phone-dark
- emailField.y: 215.9 → 206.4 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### label

- label.y: 315.9 → 319.9 — standalone-desktop-light, standalone-desktop-dark
- label.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- label.transitionProperty: all → background-color, border-color — every view
- label.transitionDuration: 0s → 0.1s — every view
- label.transitionTimingFunction: ease → cubic-bezier(0, 0, 0.2, 1) — every view
- label.y: 315.9 → 293.9 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- label.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- label.y: 427.9 → 431.9 — standalone-tablet-light, standalone-tablet-dark
- label.y: 427.9 → 405.9 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- label.y: 311.9 → 317.9 — standalone-phone-light, standalone-phone-dark
- label.y: 311.9 → 291.9 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- label.y: 380.9 → 384.9 — gallery-desktop-light, gallery-desktop-dark
- label.y: 380.9 → 358.9 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- label.y: 324.4 → 328.4 — gallery-tablet-light, gallery-tablet-dark
- label.y: 324.4 → 302.4 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- label.y: 215.9 → 232.4 — gallery-phone-light, gallery-phone-dark
- label.y: 215.9 → 206.4 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### input

- input.y: 347.1 → 351.1 — standalone-desktop-light, standalone-desktop-dark
- input.paddingRight: 12px → 10px — every view
- input.paddingLeft: 12px → 10px — every view
- input.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- input.borderTopColor: rgb(229, 229, 229) → rgb(134, 134, 134) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- input.borderTopLeftRadius: 8px → 10px — every view
- input.borderBottomRightRadius: 8px → 10px — every view
- input.boxShadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px — every view
- input.transitionProperty: color, box-shadow → color, border-color, box-shadow — every view
- input.transitionDuration: 0.15s → 0.1s — every view
- input.transitionTimingFunction: cubic-bezier(0.4, 0, 0.2, 1) → cubic-bezier(0, 0, 0.2, 1) — every view
- input.borderTopColor: rgb(161, 161, 161) → rgb(115, 115, 115) — 24 views and states, such as standalone-desktop-light:emailFocus, standalone-desktop-light:emptySubmit, standalone-desktop-light:badEmail, standalone-desktop-light:filled
- input.boxShadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px — 24 views and states, such as standalone-desktop-light:emailFocus, standalone-desktop-light:emptySubmit, standalone-desktop-light:badEmail, standalone-desktop-light:filled
- input.outlineStyle: none → solid — 60 views and states, such as standalone-desktop-light:emailFocus, standalone-desktop-light:emptySubmit, standalone-desktop-light:badEmail, standalone-desktop-light:filled
- input.outlineWidth: 1px → 2px — 48 views and states, such as standalone-desktop-light:emailFocus, standalone-desktop-light:emptySubmit, standalone-desktop-light:badEmail, standalone-desktop-light:filled
- input.outlineColor: rgba(161, 161, 161, 0.50) → rgb(115, 115, 115) — 30 views and states, such as standalone-desktop-light:emailFocus, standalone-desktop-light:emptySubmit, standalone-desktop-light:badEmail, standalone-desktop-light:filled
- input.outlineOffset: 0px → 2px — 60 views and states, such as standalone-desktop-light:emailFocus, standalone-desktop-light:emptySubmit, standalone-desktop-light:badEmail, standalone-desktop-light:filled
- input.y: 347.1 → 325.1 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- input.borderTopColor: rgb(229, 229, 229) → rgb(115, 115, 115) — standalone-desktop-light:submitted, standalone-tablet-light:submitted, standalone-phone-light:submitted, gallery-desktop-light:submitted, gallery-tablet-light:submitted, gallery-phone-light:submitted
- input.outlineWidth: 3px → 2px — 12 views and states, such as standalone-desktop-light:submitted, standalone-desktop-dark:submitted, standalone-tablet-light:submitted, standalone-tablet-dark:submitted
- input.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- input.backgroundColor: rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.30) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- input.borderTopColor: rgba(255, 255, 255, 0.15) → rgb(115, 115, 115) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- input.boxShadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.555999 -0.00000530481 0.000012964 / 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px — 24 views and states, such as standalone-desktop-dark:emailFocus, standalone-desktop-dark:emptySubmit, standalone-desktop-dark:badEmail, standalone-desktop-dark:filled
- input.outlineColor: rgba(116, 116, 116, 0.50) → rgb(115, 115, 115) — 30 views and states, such as standalone-desktop-dark:emailFocus, standalone-desktop-dark:emptySubmit, standalone-desktop-dark:badEmail, standalone-desktop-dark:filled
- input.y: 459.1 → 463.1 — standalone-tablet-light, standalone-tablet-dark
- input.y: 459.1 → 437.1 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- input.y: 343.1 → 349.1 — standalone-phone-light, standalone-phone-dark
- input.y: 343.1 → 323.1 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- input.y: 412.1 → 416.1 — gallery-desktop-light, gallery-desktop-dark
- input.y: 412.1 → 390.1 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- input.y: 355.6 → 359.6 — gallery-tablet-light, gallery-tablet-dark
- input.y: 355.6 → 333.6 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- input.y: 247.1 → 263.6 — gallery-phone-light, gallery-phone-dark
- input.y: 247.1 → 237.6 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### loginField

- loginField.y: 411.1 → 415.1 — standalone-desktop-light, standalone-desktop-dark
- loginField.height: 36 → 32 — every view
- loginField.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- loginField.y: 411.1 → 389.1 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- loginField.height: 36 → 84 — 36 views and states, such as standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted
- loginField.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- loginField.y: 523.1 → 527.1 — standalone-tablet-light, standalone-tablet-dark
- loginField.y: 523.1 → 501.1 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- loginField.y: 407.1 → 413.1 — standalone-phone-light, standalone-phone-dark
- loginField.y: 407.1 → 387.1 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- loginField.y: 476.1 → 480.1 — gallery-desktop-light, gallery-desktop-dark
- loginField.y: 476.1 → 454.1 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- loginField.y: 419.6 → 423.6 — gallery-tablet-light, gallery-tablet-dark
- loginField.y: 419.6 → 397.6 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- loginField.y: 311.1 → 327.6 — gallery-phone-light, gallery-phone-dark
- loginField.y: 311.1 → 301.6 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### login

- login.y: 411.1 → 415.1 — standalone-desktop-light, standalone-desktop-dark
- login.height: 36 → 32 — every view
- login.paddingTop: 8px → 4px — every view
- login.paddingRight: 16px → 10px — every view
- login.paddingBottom: 8px → 4px — every view
- login.paddingLeft: 16px → 10px — every view
- login.rowGap: 8px → 6px — every view
- login.columnGap: 8px → 6px — every view
- login.textWrap: nowrap → wrap — every view
- login.whiteSpace: nowrap → normal — every view
- login.backgroundColor: rgb(0, 0, 0) → rgb(23, 23, 23) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- login.borderTopWidth: 0px → 1px — every view
- login.borderTopColor: rgb(229, 229, 229) → transparent — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- login.borderBottomWidth: 0px → 1px — every view
- login.borderLeftWidth: 0px → 1px — every view
- login.borderRightWidth: 0px → 1px — every view
- login.borderTopLeftRadius: 8px → 10px — every view
- login.borderBottomRightRadius: 8px → 10px — every view
- login.cursor: default → pointer — every view
- login.transitionProperty: all → color, background-color, border-color, box-shadow, opacity, transform — every view
- login.transitionDuration: 0.15s → 0.1s — every view
- login.transitionTimingFunction: cubic-bezier(0.4, 0, 0.2, 1) → cubic-bezier(0, 0, 0.2, 1) — every view
- login.y: 411.1 → 389.1 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- login.borderTopColor: rgb(161, 161, 161) → transparent — standalone-desktop-light:loginFocus, standalone-tablet-light:loginFocus, standalone-phone-light:loginFocus, gallery-desktop-light:loginFocus, gallery-tablet-light:loginFocus, gallery-phone-light:loginFocus
- login.boxShadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none — standalone-desktop-light:loginFocus, standalone-tablet-light:loginFocus, standalone-phone-light:loginFocus, gallery-desktop-light:loginFocus, gallery-tablet-light:loginFocus, gallery-phone-light:loginFocus
- login.outlineStyle: none → solid — 12 views and states, such as standalone-desktop-light:loginFocus, standalone-desktop-dark:loginFocus, standalone-tablet-light:loginFocus, standalone-tablet-dark:loginFocus
- login.outlineWidth: 1px → 2px — 12 views and states, such as standalone-desktop-light:loginFocus, standalone-desktop-dark:loginFocus, standalone-tablet-light:loginFocus, standalone-tablet-dark:loginFocus
- login.outlineColor: rgba(161, 161, 161, 0.50) → rgb(115, 115, 115) — standalone-desktop-light:loginFocus, standalone-tablet-light:loginFocus, standalone-phone-light:loginFocus, gallery-desktop-light:loginFocus, gallery-tablet-light:loginFocus, gallery-phone-light:loginFocus
- login.outlineOffset: 0px → 2px — 12 views and states, such as standalone-desktop-light:loginFocus, standalone-desktop-dark:loginFocus, standalone-tablet-light:loginFocus, standalone-tablet-dark:loginFocus
- login.borderTopColor: rgba(245, 255, 255, 0.10) → transparent — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- login.borderTopColor: rgb(115, 115, 115) → transparent — standalone-desktop-dark:loginFocus, standalone-tablet-dark:loginFocus, standalone-phone-dark:loginFocus, gallery-desktop-dark:loginFocus, gallery-tablet-dark:loginFocus, gallery-phone-dark:loginFocus
- login.boxShadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.555999 -0.00000530481 0.000012964 / 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none — standalone-desktop-dark:loginFocus, standalone-tablet-dark:loginFocus, standalone-phone-dark:loginFocus, gallery-desktop-dark:loginFocus, gallery-tablet-dark:loginFocus, gallery-phone-dark:loginFocus
- login.outlineColor: rgba(116, 116, 116, 0.50) → rgb(115, 115, 115) — standalone-desktop-dark:loginFocus, standalone-tablet-dark:loginFocus, standalone-phone-dark:loginFocus, gallery-desktop-dark:loginFocus, gallery-tablet-dark:loginFocus, gallery-phone-dark:loginFocus
- login.y: 523.1 → 527.1 — standalone-tablet-light, standalone-tablet-dark
- login.y: 523.1 → 501.1 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- login.y: 407.1 → 413.1 — standalone-phone-light, standalone-phone-dark
- login.y: 407.1 → 387.1 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- login.y: 476.1 → 480.1 — gallery-desktop-light, gallery-desktop-dark
- login.y: 476.1 → 454.1 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- login.y: 419.6 → 423.6 — gallery-tablet-light, gallery-tablet-dark
- login.y: 419.6 → 397.6 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- login.y: 311.1 → 327.6 — gallery-phone-light, gallery-phone-dark
- login.y: 311.1 → 301.6 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### status

- status.(part): absent → present — every view

### separator

- separator.display: block → flex — every view
- separator.position: relative → static — every view
- separator.rowGap: normal → 8px — every view
- separator.columnGap: normal → 8px — every view
- separator.alignItems: normal → center — every view
- separator.color: rgb(0, 0, 0) → rgb(110, 111, 111) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- separator.y: 467.1 → 493.1 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- separator.color: rgb(255, 255, 255) → rgb(161, 161, 161) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- separator.y: 579.1 → 605.1 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- separator.y: 463.1 → 465.1 — standalone-phone-light, standalone-phone-dark
- separator.y: 463.1 → 491.1 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- separator.y: 532.1 → 558.1 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- separator.y: 475.6 → 501.6 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- separator.y: 367.1 → 379.6 — gallery-phone-light, gallery-phone-dark
- separator.y: 367.1 → 405.6 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### separatorLine

- separatorLine.y: 477.1 → 476.6 — standalone-desktop-light, standalone-desktop-dark
- separatorLine.width: 384 → 176.2 — standalone-desktop-light, standalone-desktop-dark, standalone-tablet-light, standalone-tablet-dark, gallery-desktop-light, gallery-desktop-dark, gallery-tablet-light, gallery-tablet-dark
- separatorLine.position: absolute → static — every view
- separatorLine.color: rgb(0, 0, 0) → rgb(110, 111, 111) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- separatorLine.backgroundColor: rgb(229, 229, 229) → transparent — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- separatorLine.borderTopWidth: 0px → 1px — every view
- separatorLine.y: 477.1 → 502.6 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- separatorLine.color: rgb(255, 255, 255) → rgb(161, 161, 161) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- separatorLine.backgroundColor: rgba(245, 255, 255, 0.10) → transparent — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- separatorLine.y: 589.1 → 588.6 — standalone-tablet-light, standalone-tablet-dark
- separatorLine.y: 589.1 → 614.6 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- separatorLine.y: 473.1 → 474.6 — standalone-phone-light, standalone-phone-dark
- separatorLine.width: 342 → 155.2 — standalone-phone-light, standalone-phone-dark
- separatorLine.y: 473.1 → 500.6 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- separatorLine.y: 542.1 → 541.6 — gallery-desktop-light, gallery-desktop-dark
- separatorLine.y: 542.1 → 567.6 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- separatorLine.y: 485.6 → 485.1 — gallery-tablet-light, gallery-tablet-dark
- separatorLine.y: 485.6 → 511.1 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- separatorLine.y: 377.1 → 389.1 — gallery-phone-light, gallery-phone-dark
- separatorLine.width: 292 → 130.2 — gallery-phone-light, gallery-phone-dark
- separatorLine.y: 377.1 → 415.1 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### separatorText

- separatorText.x: 624 → 632.2 — standalone-desktop-light, standalone-desktop-dark
- separatorText.width: 32 → 15.6 — every view
- separatorText.position: relative → static — every view
- separatorText.paddingRight: 8px → 0px — every view
- separatorText.paddingLeft: 8px → 0px — every view
- separatorText.textAlign: start → center — every view
- separatorText.color: rgb(115, 115, 115) → rgb(110, 111, 111) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- separatorText.backgroundColor: rgb(255, 255, 255) → transparent — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- separatorText.y: 467.1 → 493.1 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- separatorText.backgroundColor: rgb(10, 10, 10) → transparent — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- separatorText.x: 368 → 376.2 — standalone-tablet-light, standalone-tablet-dark
- separatorText.y: 579.1 → 605.1 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- separatorText.x: 179 → 187.2 — standalone-phone-light, standalone-phone-dark
- separatorText.y: 463.1 → 465.1 — standalone-phone-light, standalone-phone-dark
- separatorText.y: 463.1 → 491.1 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- separatorText.x: 577 → 585.2 — gallery-desktop-light, gallery-desktop-dark
- separatorText.y: 532.1 → 558.1 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- separatorText.x: 343 → 351.2 — gallery-tablet-light, gallery-tablet-dark
- separatorText.y: 475.6 → 501.6 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- separatorText.x: 154 → 162.2 — gallery-phone-light, gallery-phone-dark
- separatorText.y: 367.1 → 379.6 — gallery-phone-light, gallery-phone-dark
- separatorText.y: 367.1 → 405.6 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### providers

- providers.height: 36 → 32 — standalone-desktop-light, standalone-desktop-dark, standalone-tablet-light, standalone-tablet-dark, gallery-desktop-light, gallery-desktop-dark, gallery-tablet-light, gallery-tablet-dark
- providers.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- providers.y: 507.1 → 533.1 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- providers.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- providers.y: 619.1 → 645.1 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- providers.y: 503.1 → 505.1 — standalone-phone-light, standalone-phone-dark
- providers.height: 88 → 80 — standalone-phone-light, standalone-phone-dark, gallery-phone-light, gallery-phone-dark
- providers.y: 503.1 → 531.1 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- providers.y: 572.1 → 598.1 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- providers.y: 515.6 → 541.6 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- providers.y: 407.1 → 419.6 — gallery-phone-light, gallery-phone-dark
- providers.y: 407.1 → 445.6 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### apple

- apple.height: 36 → 32 — every view
- apple.paddingTop: 8px → 4px — every view
- apple.paddingRight: 12px → 10px — every view
- apple.paddingBottom: 8px → 4px — every view
- apple.paddingLeft: 12px → 8px — every view
- apple.rowGap: 8px → 6px — every view
- apple.columnGap: 8px → 6px — every view
- apple.textWrap: nowrap → wrap — every view
- apple.whiteSpace: nowrap → normal — every view
- apple.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- apple.borderTopLeftRadius: 8px → 10px — every view
- apple.borderBottomRightRadius: 8px → 10px — every view
- apple.boxShadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none — every view
- apple.cursor: default → pointer — every view
- apple.transitionProperty: all → color, background-color, border-color, box-shadow, opacity, transform — every view
- apple.transitionDuration: 0.15s → 0.1s — every view
- apple.transitionTimingFunction: cubic-bezier(0.4, 0, 0.2, 1) → cubic-bezier(0, 0, 0.2, 1) — every view
- apple.y: 507.1 → 533.1 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- apple.color: rgb(23, 23, 23) → rgb(10, 10, 10) — 12 views and states, such as standalone-desktop-light:hover, standalone-desktop-light:apple, standalone-tablet-light:hover, standalone-tablet-light:apple
- apple.backgroundColor: rgb(245, 245, 245) → rgb(255, 255, 255) — standalone-desktop-light:apple, standalone-tablet-light:apple, standalone-phone-light:apple, gallery-desktop-light:apple, gallery-tablet-light:apple, gallery-phone-light:apple
- apple.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- apple.backgroundColor: rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.30) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- apple.borderTopColor: rgba(255, 255, 255, 0.15) → rgb(115, 115, 115) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- apple.backgroundColor: rgba(255, 255, 255, 0.07) → rgba(116, 116, 116, 0.50) — standalone-desktop-dark:hover, standalone-tablet-dark:hover, standalone-phone-dark:hover, gallery-desktop-dark:hover, gallery-tablet-dark:hover, gallery-phone-dark:hover
- apple.backgroundColor: rgba(255, 255, 255, 0.07) → rgba(116, 116, 116, 0.30) — standalone-desktop-dark:apple, standalone-tablet-dark:apple, standalone-phone-dark:apple, gallery-desktop-dark:apple, gallery-tablet-dark:apple, gallery-phone-dark:apple
- apple.y: 619.1 → 645.1 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- apple.y: 503.1 → 505.1 — standalone-phone-light, standalone-phone-dark
- apple.y: 503.1 → 531.1 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- apple.y: 572.1 → 598.1 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- apple.y: 515.6 → 541.6 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- apple.y: 407.1 → 419.6 — gallery-phone-light, gallery-phone-dark
- apple.y: 407.1 → 445.6 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### appleIcon

- appleIcon.x: 459.5 → 466.1 — standalone-desktop-light, standalone-desktop-dark
- appleIcon.y: 517.1 → 515.1 — standalone-desktop-light, standalone-desktop-dark
- appleIcon.textWrap: nowrap → wrap — every view
- appleIcon.whiteSpace: nowrap → normal — every view
- appleIcon.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- appleIcon.cursor: default → pointer — every view
- appleIcon.fill: rgb(0, 0, 0) → none — every view
- appleIcon.stroke: none → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- appleIcon.strokeWidth: 1px → 2px — every view
- appleIcon.y: 517.1 → 541.1 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- appleIcon.color: rgb(23, 23, 23) → rgb(10, 10, 10) — 12 views and states, such as standalone-desktop-light:hover, standalone-desktop-light:apple, standalone-tablet-light:hover, standalone-tablet-light:apple
- appleIcon.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- appleIcon.stroke: none → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- appleIcon.x: 203.5 → 210.1 — standalone-tablet-light, standalone-tablet-dark
- appleIcon.y: 629.1 → 627.1 — standalone-tablet-light, standalone-tablet-dark
- appleIcon.y: 629.1 → 653.1 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- appleIcon.x: 114.5 → 121.1 — standalone-phone-light, standalone-phone-dark
- appleIcon.y: 513.1 → 539.1 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- appleIcon.x: 412.5 → 419.1 — gallery-desktop-light, gallery-desktop-dark
- appleIcon.y: 582.1 → 580.1 — gallery-desktop-light, gallery-desktop-dark
- appleIcon.y: 582.1 → 606.1 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- appleIcon.x: 178.5 → 185.1 — gallery-tablet-light, gallery-tablet-dark
- appleIcon.y: 525.6 → 523.6 — gallery-tablet-light, gallery-tablet-dark
- appleIcon.y: 525.6 → 549.6 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- appleIcon.x: 89.5 → 96.1 — gallery-phone-light, gallery-phone-dark
- appleIcon.y: 417.1 → 427.6 — gallery-phone-light, gallery-phone-dark
- appleIcon.y: 417.1 → 453.6 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### google

- google.height: 36 → 32 — every view
- google.paddingTop: 8px → 4px — every view
- google.paddingRight: 12px → 10px — every view
- google.paddingBottom: 8px → 4px — every view
- google.paddingLeft: 12px → 8px — every view
- google.rowGap: 8px → 6px — every view
- google.columnGap: 8px → 6px — every view
- google.textWrap: nowrap → wrap — every view
- google.whiteSpace: nowrap → normal — every view
- google.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- google.borderTopLeftRadius: 8px → 10px — every view
- google.borderBottomRightRadius: 8px → 10px — every view
- google.boxShadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none — every view
- google.cursor: default → pointer — every view
- google.transitionProperty: all → color, background-color, border-color, box-shadow, opacity, transform — every view
- google.transitionDuration: 0.15s → 0.1s — every view
- google.transitionTimingFunction: cubic-bezier(0.4, 0, 0.2, 1) → cubic-bezier(0, 0, 0.2, 1) — every view
- google.y: 507.1 → 533.1 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- google.color: rgb(23, 23, 23) → rgb(10, 10, 10) — standalone-desktop-light:google, standalone-tablet-light:google, standalone-phone-light:google, gallery-desktop-light:google, gallery-tablet-light:google, gallery-phone-light:google
- google.backgroundColor: rgb(245, 245, 245) → rgb(255, 255, 255) — standalone-desktop-light:google, standalone-tablet-light:google, standalone-phone-light:google, gallery-desktop-light:google, gallery-tablet-light:google, gallery-phone-light:google
- google.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- google.backgroundColor: rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.30) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- google.borderTopColor: rgba(255, 255, 255, 0.15) → rgb(115, 115, 115) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- google.backgroundColor: rgba(255, 255, 255, 0.07) → rgba(116, 116, 116, 0.30) — standalone-desktop-dark:google, standalone-tablet-dark:google, standalone-phone-dark:google, gallery-desktop-dark:google, gallery-tablet-dark:google, gallery-phone-dark:google
- google.y: 619.1 → 645.1 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- google.y: 555.1 → 553.1 — standalone-phone-light, standalone-phone-dark
- google.y: 555.1 → 579.1 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- google.y: 572.1 → 598.1 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- google.y: 515.6 → 541.6 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- google.y: 459.1 → 467.6 — gallery-phone-light, gallery-phone-dark
- google.y: 459.1 → 493.6 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### googleIcon

- googleIcon.x: 654.5 → 661.1 — standalone-desktop-light, standalone-desktop-dark
- googleIcon.y: 517.1 → 515.1 — standalone-desktop-light, standalone-desktop-dark
- googleIcon.textWrap: nowrap → wrap — every view
- googleIcon.whiteSpace: nowrap → normal — every view
- googleIcon.color: rgb(0, 0, 0) → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- googleIcon.cursor: default → pointer — every view
- googleIcon.fill: rgb(0, 0, 0) → none — every view
- googleIcon.stroke: none → rgb(10, 10, 10) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- googleIcon.strokeWidth: 1px → 2px — every view
- googleIcon.y: 517.1 → 541.1 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- googleIcon.color: rgb(23, 23, 23) → rgb(10, 10, 10) — standalone-desktop-light:google, standalone-tablet-light:google, standalone-phone-light:google, gallery-desktop-light:google, gallery-tablet-light:google, gallery-phone-light:google
- googleIcon.color: rgb(255, 255, 255) → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- googleIcon.stroke: none → rgb(250, 250, 250) — standalone-desktop-dark, standalone-tablet-dark, standalone-phone-dark, gallery-desktop-dark, gallery-tablet-dark, gallery-phone-dark
- googleIcon.x: 398.5 → 405.1 — standalone-tablet-light, standalone-tablet-dark
- googleIcon.y: 629.1 → 627.1 — standalone-tablet-light, standalone-tablet-dark
- googleIcon.y: 629.1 → 653.1 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- googleIcon.x: 109.5 → 116.1 — standalone-phone-light, standalone-phone-dark
- googleIcon.y: 565.1 → 561.1 — standalone-phone-light, standalone-phone-dark
- googleIcon.y: 565.1 → 587.1 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- googleIcon.x: 607.5 → 614.1 — gallery-desktop-light, gallery-desktop-dark
- googleIcon.y: 582.1 → 580.1 — gallery-desktop-light, gallery-desktop-dark
- googleIcon.y: 582.1 → 606.1 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- googleIcon.x: 373.5 → 380.1 — gallery-tablet-light, gallery-tablet-dark
- googleIcon.y: 525.6 → 523.6 — gallery-tablet-light, gallery-tablet-dark
- googleIcon.y: 525.6 → 549.6 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- googleIcon.x: 84.5 → 91.1 — gallery-phone-light, gallery-phone-dark
- googleIcon.y: 469.1 → 475.6 — gallery-phone-light, gallery-phone-dark
- googleIcon.y: 469.1 → 501.6 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### terms

- terms.y: 567.1 → 563.1 — standalone-desktop-light, standalone-desktop-dark
- terms.color: rgb(115, 115, 115) → rgb(110, 111, 111) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- terms.y: 567.1 → 589.1 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- terms.y: 679.1 → 675.1 — standalone-tablet-light, standalone-tablet-dark
- terms.y: 679.1 → 701.1 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- terms.y: 615.1 → 609.1 — standalone-phone-light, standalone-phone-dark
- terms.y: 615.1 → 635.1 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- terms.y: 632.1 → 628.1 — gallery-desktop-light, gallery-desktop-dark
- terms.y: 632.1 → 654.1 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- terms.y: 575.6 → 571.6 — gallery-tablet-light, gallery-tablet-dark
- terms.y: 575.6 → 597.6 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- terms.y: 519.1 → 523.6 — gallery-phone-light, gallery-phone-dark
- terms.height: 63 → 42 — gallery-phone-light, gallery-phone-dark
- terms.y: 519.1 → 549.6 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### termsLink

- termsLink.x: 552 → 556.1 — standalone-desktop-light, standalone-desktop-dark
- termsLink.y: 568.1 → 565.1 — standalone-desktop-light, standalone-desktop-dark
- termsLink.width: 241 → 228.9 — 10 views and states, such as standalone-desktop-light, standalone-desktop-dark, standalone-tablet-light, standalone-tablet-dark
- termsLink.height: 39 → 37 — 10 views and states, such as standalone-desktop-light, standalone-desktop-dark, standalone-tablet-light, standalone-tablet-dark
- termsLink.color: rgb(115, 115, 115) → rgb(110, 111, 111) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- termsLink.y: 568.1 → 591.1 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- termsLink.color: rgb(0, 0, 0) → rgb(23, 23, 23) — standalone-desktop-light:linkHover, standalone-tablet-light:linkHover, standalone-phone-light:linkHover, gallery-desktop-light:linkHover, gallery-tablet-light:linkHover, gallery-phone-light:linkHover
- termsLink.outlineStyle: auto → solid — 12 views and states, such as standalone-desktop-light:termsFocus, standalone-desktop-dark:termsFocus, standalone-tablet-light:termsFocus, standalone-tablet-dark:termsFocus
- termsLink.outlineWidth: 1px → 2px — 12 views and states, such as standalone-desktop-light:termsFocus, standalone-desktop-dark:termsFocus, standalone-tablet-light:termsFocus, standalone-tablet-dark:termsFocus
- termsLink.outlineColor: rgba(161, 161, 161, 0.50) → rgb(115, 115, 115) — standalone-desktop-light:termsFocus, standalone-tablet-light:termsFocus, standalone-phone-light:termsFocus, gallery-desktop-light:termsFocus, gallery-tablet-light:termsFocus, gallery-phone-light:termsFocus
- termsLink.outlineOffset: 1px → 2px — 12 views and states, such as standalone-desktop-light:termsFocus, standalone-desktop-dark:termsFocus, standalone-tablet-light:termsFocus, standalone-tablet-dark:termsFocus
- termsLink.outlineColor: rgba(116, 116, 116, 0.50) → rgb(115, 115, 115) — standalone-desktop-dark:termsFocus, standalone-tablet-dark:termsFocus, standalone-phone-dark:termsFocus, gallery-desktop-dark:termsFocus, gallery-tablet-dark:termsFocus, gallery-phone-dark:termsFocus
- termsLink.x: 296 → 300.1 — standalone-tablet-light, standalone-tablet-dark
- termsLink.y: 680.1 → 677.1 — standalone-tablet-light, standalone-tablet-dark
- termsLink.y: 680.1 → 703.1 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- termsLink.x: 98 → 111.1 — standalone-phone-light, standalone-phone-dark
- termsLink.y: 616.1 → 611.1 — standalone-phone-light, standalone-phone-dark
- termsLink.y: 616.1 → 637.1 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- termsLink.x: 505 → 509.1 — gallery-desktop-light, gallery-desktop-dark
- termsLink.y: 633.1 → 630.1 — gallery-desktop-light, gallery-desktop-dark
- termsLink.y: 633.1 → 656.1 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- termsLink.x: 271 → 275.1 — gallery-tablet-light, gallery-tablet-dark
- termsLink.y: 576.6 → 573.6 — gallery-tablet-light, gallery-tablet-dark
- termsLink.y: 576.6 → 599.6 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- termsLink.x: 87.5 → 57.3 — gallery-phone-light, gallery-phone-dark
- termsLink.y: 541.1 → 546.6 — gallery-phone-light, gallery-phone-dark
- termsLink.width: 110 → 104.3 — gallery-phone-light, gallery-phone-dark
- termsLink.height: 18 → 16 — gallery-phone-light, gallery-phone-dark
- termsLink.y: 541.1 → 572.6 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

### privacyLink

- privacyLink.x: 633 → 633.9 — standalone-desktop-light, standalone-desktop-dark
- privacyLink.y: 589.1 → 586.1 — standalone-desktop-light, standalone-desktop-dark
- privacyLink.width: 92 → 86.1 — 10 views and states, such as standalone-desktop-light, standalone-desktop-dark, standalone-tablet-light, standalone-tablet-dark
- privacyLink.height: 18 → 16 — 10 views and states, such as standalone-desktop-light, standalone-desktop-dark, standalone-tablet-light, standalone-tablet-dark
- privacyLink.color: rgb(115, 115, 115) → rgb(110, 111, 111) — standalone-desktop-light, standalone-tablet-light, standalone-phone-light, gallery-desktop-light, gallery-tablet-light, gallery-phone-light
- privacyLink.y: 589.1 → 612.1 — standalone-desktop-light:submitted, standalone-desktop-light:apple, standalone-desktop-light:google, standalone-desktop-dark:submitted, standalone-desktop-dark:apple, standalone-desktop-dark:google
- privacyLink.x: 377 → 377.9 — standalone-tablet-light, standalone-tablet-dark
- privacyLink.y: 701.1 → 698.1 — standalone-tablet-light, standalone-tablet-dark
- privacyLink.y: 701.1 → 724.1 — standalone-tablet-light:submitted, standalone-tablet-light:apple, standalone-tablet-light:google, standalone-tablet-dark:submitted, standalone-tablet-dark:apple, standalone-tablet-dark:google
- privacyLink.x: 197 → 188.9 — standalone-phone-light, standalone-phone-dark
- privacyLink.y: 637.1 → 632.1 — standalone-phone-light, standalone-phone-dark
- privacyLink.y: 637.1 → 658.1 — standalone-phone-light:submitted, standalone-phone-light:apple, standalone-phone-light:google, standalone-phone-dark:submitted, standalone-phone-dark:apple, standalone-phone-dark:google
- privacyLink.x: 586 → 586.9 — gallery-desktop-light, gallery-desktop-dark
- privacyLink.y: 654.1 → 651.1 — gallery-desktop-light, gallery-desktop-dark
- privacyLink.y: 654.1 → 677.1 — gallery-desktop-light:submitted, gallery-desktop-light:apple, gallery-desktop-light:google, gallery-desktop-dark:submitted, gallery-desktop-dark:apple, gallery-desktop-dark:google
- privacyLink.x: 352 → 352.9 — gallery-tablet-light, gallery-tablet-dark
- privacyLink.y: 597.6 → 594.6 — gallery-tablet-light, gallery-tablet-dark
- privacyLink.y: 597.6 → 620.6 — gallery-tablet-light:submitted, gallery-tablet-light:apple, gallery-tablet-light:google, gallery-tablet-dark:submitted, gallery-tablet-dark:apple, gallery-tablet-dark:google
- privacyLink.x: 149 → 192.7 — gallery-phone-light, gallery-phone-dark
- privacyLink.y: 541.1 → 546.6 — gallery-phone-light, gallery-phone-dark
- privacyLink.width: 129.5 → 86.1 — gallery-phone-light, gallery-phone-dark
- privacyLink.height: 39 → 16 — gallery-phone-light, gallery-phone-dark
- privacyLink.y: 541.1 → 572.6 — gallery-phone-light:submitted, gallery-phone-light:apple, gallery-phone-light:google, gallery-phone-dark:submitted, gallery-phone-dark:apple, gallery-phone-dark:google

## Behavior per view

### standalone 1280×800 light

- Focus, shadcn: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: body "((a,b,c,d,e,f,g,h)=>{let i=document.docu")
- Focus, after: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: body "Acme Inc.Welcome to Acme Inc.Don't have ") (before: the same)
- Wheel, shadcn: {"before":{"block":0,"outer":0},"after":{"block":0,"outer":0}}; after: {"before":{"block":0,"outer":0},"after":{"block":0,"outer":0}}

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| emailFocus | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| emptySubmit | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request |
| badEmail | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request |
| filled | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request |
| submitted | focus body; email "" invalid: Please fill out this field.; requests: GET https://ui.shadcn.com/view/new-york-v4/login-05? (document); navigated: https://ui.shadcn.com/view/new-york-v4/login-05?; https://ui.shadcn.com/view/new-york-v4/login-05 | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; status "Demo: nothing was sent. Your app would email a sign-in link to ada@example.com here."; no document or fetch request |
| loginFocus | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| hover | focus body; email "" invalid: Please fill out this field.; no document or fetch request; navigated: https://ui.shadcn.com/view/new-york-v4/login-05 | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| linkHover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| termsFocus | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| apple | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Apple here."; no document or fetch request |
| google | focus button "Continue with Google"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Google"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Google here."; no document or fetch request |

### standalone 1280×800 dark

- Focus, shadcn: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: body "((a,b,c,d,e,f,g,h)=>{let i=document.docu")
- Focus, after: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: body "Acme Inc.Welcome to Acme Inc.Don't have ") (before: the same)
- Wheel, shadcn: {"before":{"block":0,"outer":0},"after":{"block":0,"outer":0}}; after: {"before":{"block":0,"outer":0},"after":{"block":0,"outer":0}}

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| emailFocus | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| emptySubmit | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request |
| badEmail | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request |
| filled | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request |
| submitted | focus body; email "" invalid: Please fill out this field.; requests: GET https://ui.shadcn.com/view/new-york-v4/login-05? (document); navigated: https://ui.shadcn.com/view/new-york-v4/login-05?; https://ui.shadcn.com/view/new-york-v4/login-05 | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; status "Demo: nothing was sent. Your app would email a sign-in link to ada@example.com here."; no document or fetch request |
| loginFocus | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| hover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| linkHover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| termsFocus | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| apple | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Apple here."; no document or fetch request |
| google | focus button "Continue with Google"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Google"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Google here."; no document or fetch request |

### standalone 768×1024 light

- Focus, shadcn: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: body "((a,b,c,d,e,f,g,h)=>{let i=document.docu")
- Focus, after: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: body "Acme Inc.Welcome to Acme Inc.Don't have ") (before: the same)
- Wheel, shadcn: {"before":{"block":0,"outer":0},"after":{"block":0,"outer":0}}; after: {"before":{"block":0,"outer":0},"after":{"block":0,"outer":0}}

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| emailFocus | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| emptySubmit | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request |
| badEmail | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request |
| filled | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request |
| submitted | focus body; email "" invalid: Please fill out this field.; requests: GET https://ui.shadcn.com/view/new-york-v4/login-05? (document); navigated: https://ui.shadcn.com/view/new-york-v4/login-05?; https://ui.shadcn.com/view/new-york-v4/login-05 | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; status "Demo: nothing was sent. Your app would email a sign-in link to ada@example.com here."; no document or fetch request |
| loginFocus | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| hover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| linkHover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| termsFocus | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| apple | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Apple here."; no document or fetch request |
| google | focus button "Continue with Google"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Google"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Google here."; no document or fetch request |

### standalone 768×1024 dark

- Focus, shadcn: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: body "((a,b,c,d,e,f,g,h)=>{let i=document.docu")
- Focus, after: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: body "Acme Inc.Welcome to Acme Inc.Don't have ") (before: the same)
- Wheel, shadcn: {"before":{"block":0,"outer":0},"after":{"block":0,"outer":0}}; after: {"before":{"block":0,"outer":0},"after":{"block":0,"outer":0}}

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| emailFocus | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| emptySubmit | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request |
| badEmail | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request |
| filled | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request |
| submitted | focus body; email "" invalid: Please fill out this field.; requests: GET https://ui.shadcn.com/view/new-york-v4/login-05? (document); navigated: https://ui.shadcn.com/view/new-york-v4/login-05?; https://ui.shadcn.com/view/new-york-v4/login-05 | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; status "Demo: nothing was sent. Your app would email a sign-in link to ada@example.com here."; no document or fetch request |
| loginFocus | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request; navigated: https://ui.shadcn.com/view/new-york-v4/login-05 | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| hover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| linkHover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| termsFocus | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| apple | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Apple here."; no document or fetch request |
| google | focus button "Continue with Google"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Google"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Google here."; no document or fetch request |

### standalone 390×844 light

- Focus, shadcn: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: body "((a,b,c,d,e,f,g,h)=>{let i=document.docu")
- Focus, after: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: body "Acme Inc.Welcome to Acme Inc.Don't have ") (before: the same)
- Wheel, shadcn: {"before":{"block":0,"outer":0},"after":{"block":0,"outer":0}}; after: {"before":{"block":0,"outer":0},"after":{"block":0,"outer":0}}

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| emailFocus | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| emptySubmit | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request |
| badEmail | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request |
| filled | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request |
| submitted | focus body; email "" invalid: Please fill out this field.; requests: GET https://ui.shadcn.com/view/new-york-v4/login-05? (document); navigated: https://ui.shadcn.com/view/new-york-v4/login-05?; https://ui.shadcn.com/view/new-york-v4/login-05 | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; status "Demo: nothing was sent. Your app would email a sign-in link to ada@example.com here."; no document or fetch request |
| loginFocus | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| hover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| linkHover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| termsFocus | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| apple | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Apple here."; no document or fetch request |
| google | focus button "Continue with Google"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Google"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Google here."; no document or fetch request |

### standalone 390×844 dark

- Focus, shadcn: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: body "((a,b,c,d,e,f,g,h)=>{let i=document.docu")
- Focus, after: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: body "Acme Inc.Welcome to Acme Inc.Don't have ") (before: the same)
- Wheel, shadcn: {"before":{"block":0,"outer":0},"after":{"block":0,"outer":0}}; after: {"before":{"block":0,"outer":0},"after":{"block":0,"outer":0}}

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| emailFocus | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| emptySubmit | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request |
| badEmail | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request |
| filled | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request; navigated: https://ui.shadcn.com/view/new-york-v4/login-05 | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request |
| submitted | focus body; email "" invalid: Please fill out this field.; requests: GET https://ui.shadcn.com/view/new-york-v4/login-05? (document); navigated: https://ui.shadcn.com/view/new-york-v4/login-05; https://ui.shadcn.com/view/new-york-v4/login-05?; https://ui.shadcn.com/view/new-york-v4/login-05 | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; status "Demo: nothing was sent. Your app would email a sign-in link to ada@example.com here."; no document or fetch request |
| loginFocus | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| hover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| linkHover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| termsFocus | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| apple | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Apple here."; no document or fetch request |
| google | focus button "Continue with Google"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Google"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Google here."; no document or fetch request |

### gallery 1280×800 light

- Focus, shadcn: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: div "")
- Focus, after: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: div "Width of the Login 05 preview") (before: the same)
- Wheel, shadcn: {"before":{"block":0,"outer":1239},"after":{"block":0,"outer":1479}}; after: {"before":{"block":0,"outer":4825},"after":{"block":0,"outer":5065}}
- RemixCN frame: {"x":41,"width":1186,"height":930,"clientWidth":1186,"clientHeight":930}
- shadcn frame: {"x":41,"width":1186,"height":930,"clientWidth":1186,"clientHeight":930}

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| emailFocus | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| emptySubmit | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request |
| badEmail | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request |
| filled | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request; 5 Next.js route prefetches of shadcn's site (`_rsc`) | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request |
| submitted | focus body; email "" invalid: Please fill out this field.; requests: GET https://ui.shadcn.com/view/new-york-v4/login-05? (document); navigated: https://ui.shadcn.com/view/new-york-v4/login-05?; https://ui.shadcn.com/view/new-york-v4/login-05 | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; status "Demo: nothing was sent. Your app would email a sign-in link to ada@example.com here."; no document or fetch request |
| loginFocus | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request; 3 Next.js route prefetches of shadcn's site (`_rsc`) | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| hover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| linkHover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| termsFocus | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request; 12 Next.js route prefetches of shadcn's site (`_rsc`); navigated: https://ui.shadcn.com/blocks/login#login-05; https://ui.shadcn.com/blocks/login#login-05 | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| apple | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; no document or fetch request; 11 Next.js route prefetches of shadcn's site (`_rsc`); navigated: https://ui.shadcn.com/blocks/login#login-05; https://ui.shadcn.com/blocks/login#login-05 | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Apple here."; no document or fetch request |
| google | focus button "Continue with Google"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Google"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Google here."; no document or fetch request |

### gallery 1280×800 dark

- Focus, shadcn: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: div "")
- Focus, after: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: div "Width of the Login 05 preview") (before: the same)
- Wheel, shadcn: {"before":{"block":0,"outer":1239},"after":{"block":0,"outer":1479}}; after: {"before":{"block":0,"outer":4825},"after":{"block":0,"outer":5065}}
- RemixCN frame: {"x":41,"width":1186,"height":930,"clientWidth":1186,"clientHeight":930}
- shadcn frame: {"x":41,"width":1186,"height":930,"clientWidth":1186,"clientHeight":930}

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| emailFocus | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request; 3 Next.js route prefetches of shadcn's site (`_rsc`) | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| emptySubmit | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request |
| badEmail | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request |
| filled | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request; 3 Next.js route prefetches of shadcn's site (`_rsc`) | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request |
| submitted | focus body; email "" invalid: Please fill out this field.; requests: GET https://ui.shadcn.com/view/new-york-v4/login-05? (document); navigated: https://ui.shadcn.com/view/new-york-v4/login-05?; https://ui.shadcn.com/view/new-york-v4/login-05 | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; status "Demo: nothing was sent. Your app would email a sign-in link to ada@example.com here."; no document or fetch request |
| loginFocus | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| hover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| linkHover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| termsFocus | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| apple | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Apple here."; no document or fetch request |
| google | focus button "Continue with Google"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Google"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Google here."; no document or fetch request |

### gallery 768×1024 light (shadcn: frame-tablet-light, 718×817)

- Focus, shadcn: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: body "((a,b,c,d,e,f,g,h)=>{let i=document.docu")
- Focus, after: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: a "Installation guide") (before: the same)
- Wheel, shadcn: {"before":{"block":0,"outer":0},"after":{"block":0,"outer":0}}; after: {"before":{"block":0,"outer":4392},"after":{"block":0,"outer":4632}}
- RemixCN frame: {"x":25,"width":718,"height":817.1875,"clientWidth":718,"clientHeight":817}

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| emailFocus | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| emptySubmit | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request |
| badEmail | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request |
| filled | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request |
| submitted | focus body; email "" invalid: Please fill out this field.; requests: GET https://ui.shadcn.com/view/new-york-v4/login-05? (document); navigated: https://ui.shadcn.com/view/new-york-v4/login-05?; https://ui.shadcn.com/view/new-york-v4/login-05 | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; status "Demo: nothing was sent. Your app would email a sign-in link to ada@example.com here."; no document or fetch request |
| loginFocus | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| hover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| linkHover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| termsFocus | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| apple | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Apple here."; no document or fetch request |
| google | focus button "Continue with Google"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Google"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Google here."; no document or fetch request |

### gallery 768×1024 dark (shadcn: frame-tablet-dark, 718×817)

- Focus, shadcn: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: body "((a,b,c,d,e,f,g,h)=>{let i=document.docu")
- Focus, after: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: a "Installation guide") (before: the same)
- Wheel, shadcn: {"before":{"block":0,"outer":0},"after":{"block":0,"outer":0}}; after: {"before":{"block":0,"outer":4392},"after":{"block":0,"outer":4632}}
- RemixCN frame: {"x":25,"width":718,"height":817.1875,"clientWidth":718,"clientHeight":817}

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| emailFocus | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| emptySubmit | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request |
| badEmail | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request |
| filled | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request |
| submitted | focus body; email "" invalid: Please fill out this field.; requests: GET https://ui.shadcn.com/view/new-york-v4/login-05? (document); navigated: https://ui.shadcn.com/view/new-york-v4/login-05?; https://ui.shadcn.com/view/new-york-v4/login-05 | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; status "Demo: nothing was sent. Your app would email a sign-in link to ada@example.com here."; no document or fetch request |
| loginFocus | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| hover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| linkHover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| termsFocus | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| apple | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Apple here."; no document or fetch request |
| google | focus button "Continue with Google"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Google"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Google here."; no document or fetch request |

### gallery 390×844 light (shadcn: frame-phone-light, 340×673)

- Focus, shadcn: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: body "((a,b,c,d,e,f,g,h)=>{let i=document.docu")
- Focus, after: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: a "Installation guide") (before: the same)
- Wheel, shadcn: {"before":{"block":0,"outer":0},"after":{"block":0,"outer":0}}; after: {"before":{"block":0,"outer":3760},"after":{"block":0,"outer":4000}}
- RemixCN frame: {"x":25,"width":340,"height":673.1875,"clientWidth":340,"clientHeight":673}

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| emailFocus | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| emptySubmit | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request |
| badEmail | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request |
| filled | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request |
| submitted | focus body; email "" invalid: Please fill out this field.; requests: GET https://ui.shadcn.com/view/new-york-v4/login-05? (document); navigated: https://ui.shadcn.com/view/new-york-v4/login-05?; https://ui.shadcn.com/view/new-york-v4/login-05 | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; status "Demo: nothing was sent. Your app would email a sign-in link to ada@example.com here."; no document or fetch request |
| loginFocus | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request; navigated: https://ui.shadcn.com/view/new-york-v4/login-05 | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| hover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| linkHover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| termsFocus | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| apple | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Apple here."; no document or fetch request |
| google | focus button "Continue with Google"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Google"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Google here."; no document or fetch request |

### gallery 390×844 dark (shadcn: frame-phone-dark, 340×673)

- Focus, shadcn: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: body "((a,b,c,d,e,f,g,h)=>{let i=document.docu")
- Focus, after: a "Acme Inc." → a "Sign up" → input#email "m@example.com" → button "Login" → button "Continue with Apple" → button "Continue with Google" → a "Terms of Service" → a "Privacy Policy" → (left the block: a "Installation guide") (before: the same)
- Wheel, shadcn: {"before":{"block":0,"outer":0},"after":{"block":0,"outer":0}}; after: {"before":{"block":0,"outer":3760},"after":{"block":0,"outer":4000}}
- RemixCN frame: {"x":25,"width":340,"height":673.1875,"clientWidth":340,"clientHeight":673}

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| emailFocus | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| emptySubmit | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "" invalid: Please fill out this field., :user-invalid; no document or fetch request |
| badEmail | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada" invalid: Please include an '@' in the email address. 'ada' is missing an '@'., :user-invalid; no document or fetch request |
| filled | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; no document or fetch request |
| submitted | focus body; email "" invalid: Please fill out this field.; requests: GET https://ui.shadcn.com/view/new-york-v4/login-05? (document); navigated: https://ui.shadcn.com/view/new-york-v4/login-05?; https://ui.shadcn.com/view/new-york-v4/login-05 | focus input#email "m@example.com" (focus-visible); email "ada@example.com" valid; status "Demo: nothing was sent. Your app would email a sign-in link to ada@example.com here."; no document or fetch request |
| loginFocus | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus button "Login" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| hover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| linkHover | focus body; email "" invalid: Please fill out this field.; no document or fetch request | focus body; email "" invalid: Please fill out this field.; no document or fetch request |
| termsFocus | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request | focus a "Terms of Service" (focus-visible); email "" invalid: Please fill out this field.; no document or fetch request |
| apple | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Apple"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Apple here."; no document or fetch request |
| google | focus button "Continue with Google"; email "" invalid: Please fill out this field.; no document or fetch request | focus button "Continue with Google"; email "" invalid: Please fill out this field.; status "Demo: nothing was sent. Your app would continue with Google here."; no document or fetch request |

## Activation by pointer and keyboard (round 2)

Each link clicked, and pressed with Enter after Tab reached it; each provider button pressed with Enter and with Space after Tab reached it. shadcn against the after build: before differs only in the logo. In the gallery at 768 and 390, shadcn's column is its live page at the frame's size, since its gallery shows a static picture there. `page … scroll` is the gallery page's own scroll, which on both sites moves when Tab or a link brings the frame's top into view below the sticky header.

### standalone 1280×800 light

| State | shadcn | RemixCN after |
| --- | --- | --- |
| signUpClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up"; no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| signUpEnter | from a "Sign up"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Sign up"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up" (focus-visible); no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| termsClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service"; no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| termsEnter | from a "Terms of Service"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Terms of Service"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service" (focus-visible); no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| privacyClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy"; no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| privacyEnter | from a "Privacy Policy"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Privacy Policy"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy" (focus-visible); no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| appleEnter | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| appleSpace | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| googleEnter | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |
| googleSpace | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |

### standalone 1280×800 dark

| State | shadcn | RemixCN after |
| --- | --- | --- |
| signUpClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up"; no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| signUpEnter | from a "Sign up"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Sign up"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up" (focus-visible); no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| termsClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service"; no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| termsEnter | from a "Terms of Service"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Terms of Service"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service" (focus-visible); no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| privacyClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy"; no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| privacyEnter | from a "Privacy Policy"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Privacy Policy"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy" (focus-visible); no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| appleEnter | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| appleSpace | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| googleEnter | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |
| googleSpace | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |

### standalone 768×1024 light

| State | shadcn | RemixCN after |
| --- | --- | --- |
| signUpClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up"; no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| signUpEnter | from a "Sign up"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Sign up"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up" (focus-visible); no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| termsClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service"; no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| termsEnter | from a "Terms of Service"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Terms of Service"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service" (focus-visible); no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| privacyClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy"; no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| privacyEnter | from a "Privacy Policy"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Privacy Policy"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy" (focus-visible); no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| appleEnter | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| appleSpace | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| googleEnter | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |
| googleSpace | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |

### standalone 768×1024 dark

| State | shadcn | RemixCN after |
| --- | --- | --- |
| signUpClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up"; no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| signUpEnter | from a "Sign up"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Sign up"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up" (focus-visible); no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| termsClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service"; no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| termsEnter | from a "Terms of Service"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Terms of Service"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service" (focus-visible); no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| privacyClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy"; no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| privacyEnter | from a "Privacy Policy"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Privacy Policy"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy" (focus-visible); no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| appleEnter | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| appleSpace | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| googleEnter | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |
| googleSpace | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |

### standalone 390×844 light

| State | shadcn | RemixCN after |
| --- | --- | --- |
| signUpClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up"; no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| signUpEnter | from a "Sign up"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Sign up"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up" (focus-visible); no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| termsClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service"; no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| termsEnter | from a "Terms of Service"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Terms of Service"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service" (focus-visible); no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| privacyClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy"; no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| privacyEnter | from a "Privacy Policy"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Privacy Policy"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy" (focus-visible); no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| appleEnter | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| appleSpace | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| googleEnter | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |
| googleSpace | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |

### standalone 390×844 dark

| State | shadcn | RemixCN after |
| --- | --- | --- |
| signUpClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up"; no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| signUpEnter | from a "Sign up"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Sign up"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up" (focus-visible); no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| termsClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service"; no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| termsEnter | from a "Terms of Service"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Terms of Service"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service" (focus-visible); no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| privacyClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy"; no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| privacyEnter | from a "Privacy Policy"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Privacy Policy"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy" (focus-visible); no request; page /blocks/view/login-05/#, scroll 0 → 0 |
| appleEnter | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| appleSpace | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| googleEnter | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |
| googleSpace | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |

### gallery 1280×800 light

| State | shadcn | RemixCN after |
| --- | --- | --- |
| signUpClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up"; no request; page /blocks/login#login-05, scroll 4695 → 4840 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up"; no request; page /blocks/login/#login-05, scroll 4775 → 4825 |
| signUpEnter | from a "Sign up"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up" (focus-visible); no request; page /blocks/login#login-05, scroll 4695 → 4840 | from a "Sign up"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up" (focus-visible); no request; page /blocks/login/#login-05, scroll 4775 → 4825 |
| termsClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service"; no request; page /blocks/login#login-05, scroll 4695 → 4840 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service"; no request; page /blocks/login/#login-05, scroll 4775 → 4825 |
| termsEnter | from a "Terms of Service"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service" (focus-visible); no request; page /blocks/login#login-05, scroll 4695 → 4840 | from a "Terms of Service"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service" (focus-visible); no request; page /blocks/login/#login-05, scroll 4775 → 4825 |
| privacyClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy"; no request; page /blocks/login#login-05, scroll 4695 → 4840 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy"; no request; page /blocks/login/#login-05, scroll 4775 → 4825 |
| privacyEnter | from a "Privacy Policy"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy" (focus-visible); no request; page /blocks/login#login-05, scroll 4695 → 4840 | from a "Privacy Policy"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy" (focus-visible); no request; page /blocks/login/#login-05, scroll 4775 → 4825 |
| appleEnter | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request; page /blocks/login#login-05, scroll 4695 → 4712 | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| appleSpace | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request; page /blocks/login#login-05, scroll 4695 → 4712 | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| googleEnter | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request; page /blocks/login#login-05, scroll 4695 → 4712 | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |
| googleSpace | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request; page /blocks/login#login-05, scroll 4695 → 4712 | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |

### gallery 1280×800 dark

| State | shadcn | RemixCN after |
| --- | --- | --- |
| signUpClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up"; no request; page /blocks/login#login-05, scroll 4695 → 4840 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up"; no request; page /blocks/login/#login-05, scroll 4775 → 4825 |
| signUpEnter | from a "Sign up"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up" (focus-visible); no request; page /blocks/login#login-05, scroll 4695 → 4840 | from a "Sign up"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up" (focus-visible); no request; page /blocks/login/#login-05, scroll 4775 → 4825 |
| termsClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service"; no request; page /blocks/login#login-05, scroll 4695 → 4840 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service"; no request; page /blocks/login/#login-05, scroll 4775 → 4825 |
| termsEnter | from a "Terms of Service"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service" (focus-visible); no request; page /blocks/login#login-05, scroll 4695 → 4840 | from a "Terms of Service"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service" (focus-visible); no request; page /blocks/login/#login-05, scroll 4775 → 4825 |
| privacyClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy"; no request; page /blocks/login#login-05, scroll 4695 → 4840 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy"; no request; page /blocks/login/#login-05, scroll 4775 → 4825 |
| privacyEnter | from a "Privacy Policy"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy" (focus-visible); no request; page /blocks/login#login-05, scroll 4695 → 4840 | from a "Privacy Policy"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy" (focus-visible); no request; page /blocks/login/#login-05, scroll 4775 → 4825 |
| appleEnter | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request; page /blocks/login#login-05, scroll 4695 → 4712 | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| appleSpace | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request; page /blocks/login#login-05, scroll 4695 → 4712 | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| googleEnter | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request; page /blocks/login#login-05, scroll 4695 → 4712 | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |
| googleSpace | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request; page /blocks/login#login-05, scroll 4695 → 4712 | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |

### gallery 768×1024 light (shadcn: frame-tablet-light)

| State | shadcn | RemixCN after |
| --- | --- | --- |
| signUpClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up"; no request; page /blocks/login/#login-05, scroll 4392 → 4478 |
| signUpEnter | from a "Sign up"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Sign up"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up" (focus-visible); no request; page /blocks/login/#login-05, scroll 4392 → 4478 |
| termsClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service"; no request; page /blocks/login/#login-05, scroll 4392 → 4478 |
| termsEnter | from a "Terms of Service"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Terms of Service"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service" (focus-visible); no request; page /blocks/login/#login-05, scroll 4392 → 4478 |
| privacyClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy"; no request; page /blocks/login/#login-05, scroll 4392 → 4478 |
| privacyEnter | from a "Privacy Policy"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Privacy Policy"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy" (focus-visible); no request; page /blocks/login/#login-05, scroll 4392 → 4478 |
| appleEnter | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| appleSpace | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| googleEnter | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |
| googleSpace | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |

### gallery 768×1024 dark (shadcn: frame-tablet-dark)

| State | shadcn | RemixCN after |
| --- | --- | --- |
| signUpClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up"; no request; page /blocks/login/#login-05, scroll 4392 → 4478 |
| signUpEnter | from a "Sign up"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Sign up"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up" (focus-visible); no request; page /blocks/login/#login-05, scroll 4392 → 4478 |
| termsClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service"; no request; page /blocks/login/#login-05, scroll 4392 → 4478 |
| termsEnter | from a "Terms of Service"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Terms of Service"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service" (focus-visible); no request; page /blocks/login/#login-05, scroll 4392 → 4478 |
| privacyClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy"; no request; page /blocks/login/#login-05, scroll 4392 → 4478 |
| privacyEnter | from a "Privacy Policy"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Privacy Policy"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy" (focus-visible); no request; page /blocks/login/#login-05, scroll 4392 → 4478 |
| appleEnter | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| appleSpace | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| googleEnter | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |
| googleSpace | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |

### gallery 390×844 light (shadcn: frame-phone-light)

| State | shadcn | RemixCN after |
| --- | --- | --- |
| signUpClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up"; no request; page /blocks/login/#login-05, scroll 3729 → 3851 |
| signUpEnter | from a "Sign up"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Sign up"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up" (focus-visible); no request; page /blocks/login/#login-05, scroll 3729 → 3851 |
| termsClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service"; no request; page /blocks/login/#login-05, scroll 3729 → 3851 |
| termsEnter | from a "Terms of Service"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Terms of Service"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service" (focus-visible); no request; page /blocks/login/#login-05, scroll 3729 → 3851 |
| privacyClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy"; no request; page /blocks/login/#login-05, scroll 3729 → 3851 |
| privacyEnter | from a "Privacy Policy"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Privacy Policy"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy" (focus-visible); no request; page /blocks/login/#login-05, scroll 3729 → 3851 |
| appleEnter | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| appleSpace | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| googleEnter | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |
| googleSpace | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |

### gallery 390×844 dark (shadcn: frame-phone-dark)

| State | shadcn | RemixCN after |
| --- | --- | --- |
| signUpClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up"; no request; page /blocks/login/#login-05, scroll 3729 → 3851 |
| signUpEnter | from a "Sign up"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Sign up" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Sign up"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Sign up" (focus-visible); no request; page /blocks/login/#login-05, scroll 3729 → 3851 |
| termsClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service"; no request; page /blocks/login/#login-05, scroll 3729 → 3851 |
| termsEnter | from a "Terms of Service"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Terms of Service" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Terms of Service"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Terms of Service" (focus-visible); no request; page /blocks/login/#login-05, scroll 3729 → 3851 |
| privacyClick | URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy"; no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy"; no request; page /blocks/login/#login-05, scroll 3729 → 3851 |
| privacyEnter | from a "Privacy Policy"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05#; focus a "Privacy Policy" (focus-visible); no request; page /view/new-york-v4/login-05#, scroll 0 → 0 | from a "Privacy Policy"; URL /blocks/view/login-05/ → /blocks/view/login-05/#; focus a "Privacy Policy" (focus-visible); no request; page /blocks/login/#login-05, scroll 3729 → 3851 |
| appleEnter | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| appleSpace | from button "Continue with Apple"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Apple" (focus-visible); no request | from button "Continue with Apple"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Apple" (focus-visible); status "Demo: nothing was sent. Your app would continue with Apple here."; no request |
| googleEnter | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |
| googleSpace | from button "Continue with Google"; URL /view/new-york-v4/login-05 → /view/new-york-v4/login-05; focus button "Continue with Google" (focus-visible); no request | from button "Continue with Google"; URL /blocks/view/login-05/ → /blocks/view/login-05/; focus button "Continue with Google" (focus-visible); status "Demo: nothing was sent. Your app would continue with Google here."; no request |

## shadcn's gallery below 1024px (round 2)

- picture-tablet-light: a 718×448.75 picture, alt "login-05", no link around it, no control or frame shown (0 controls), so nothing in it can be focused or activated.
- picture-tablet-dark: a 718×448.75 picture, alt "login-05", no link around it, no control or frame shown (0 controls), so nothing in it can be focused or activated.
- picture-phone-light: a 340×212.5 picture, alt "login-05", no link around it, no control or frame shown (0 controls), so nothing in it can be focused or activated.
- picture-phone-dark: a 340×212.5 picture, alt "login-05", no link around it, no control or frame shown (0 controls), so nothing in it can be focused or activated.
- Wheel on the gallery page at 768×1024: shadcn starts at its end (2332 of 2332), up moves it to 2092, down back to 2332; RemixCN's page goes on after the block (4392 of 5528), up to 4152, down to 4392.
- Wheel on the gallery page at 390×844: shadcn starts at its end (1031 of 1031), up moves it to 791, down back to 1031; RemixCN's page goes on after the block (3729 of 5482), up to 3489, down to 3729.
- A link activated in the 1280×800 gallery frame: shadcn's page scrolls from 4695 to 4840, the frame's top from 209px to 64px; RemixCN's from 4775 to 4825, the frame's top from 130px to 80px. The frame's own document stays at 0 on both.

## Structure and accessibility tree

### shadcn

```text
div
  div
    div
      form
        div data-slot="field-group"
          div
            a href="#"
              div
                svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
              span text="Acme Inc."
            h1 text="Welcome to Acme Inc."
            p data-slot="field-description" text="Don't have an account?"
              a href="#" text="Sign up"
          div role="group" data-slot="field" data-orientation="vertical"
            label data-slot="field-label" for="email" text="Email"
            input type="email" data-slot="input" id="email" placeholder="m@example.com" required=""
          div role="group" data-slot="field" data-orientation="vertical"
            button data-slot="button" data-variant="default" data-size="default" type="submit" text="Login"
          div data-slot="field-separator"
            div data-orientation="horizontal" role="none" data-slot="separator"
            span data-slot="field-separator-content" text="Or"
          div role="group" data-slot="field" data-orientation="vertical"
            button data-slot="button" data-variant="outline" data-size="default" type="button" text="Continue with Apple"
              svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
            button data-slot="button" data-variant="outline" data-size="default" type="button" text="Continue with Google"
              svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
      p data-slot="field-description" text="By clicking continue, you agree to our and ."
        a href="#" text="Terms of Service"
        a href="#" text="Privacy Policy"
```

```yaml
- link "Acme Inc.":
  - /url: "#"
  - img
  - text: Acme Inc.
- heading "Welcome to Acme Inc." [level=1]
- paragraph:
  - text: Don't have an account?
  - link "Sign up":
    - /url: "#"
- group:
  - text: Email
  - textbox "Email":
    - /placeholder: m@example.com
- group:
  - button "Login"
- text: Or
- group:
  - button "Continue with Apple":
    - img
    - text: Continue with Apple
  - button "Continue with Google":
    - img
    - text: Continue with Google
- paragraph:
  - text: By clicking continue, you agree to our
  - link "Terms of Service":
    - /url: "#"
  - text: and
  - link "Privacy Policy":
    - /url: "#"
  - text: .
```

### after

```text
div
  div
    div
      form method="post"
        div data-slot="field-group"
          div
            a href="#"
              span
                svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"
              span text="Acme Inc."
            h1 text="Welcome to Acme Inc."
            p data-slot="field-description" text="Don't have an account?"
              a href="#" text="Sign up"
          div role="group" data-slot="field" data-orientation="vertical"
            label data-slot="field-label" for="email" text="Email"
            input data-slot="input" id="email" name="email" type="email" autocomplete="email" placeholder="m@example.com" required=""
          div role="group" data-slot="field" data-orientation="vertical"
            button data-slot="button" data-variant="default" data-size="default" type="submit" text="Login"
            p role="status"
          div data-slot="field-separator"
            div role="separator" aria-orientation="horizontal" data-slot="separator" data-orientation="horizontal"
            span data-slot="field-separator-content" text="Or"
          div role="group" data-slot="field" data-orientation="vertical"
            button data-slot="button" data-variant="outline" data-size="default" type="button" text="Continue with Apple"
              svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" data-icon="inline-start"
            button data-slot="button" data-variant="outline" data-size="default" type="button" text="Continue with Google"
              svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" data-icon="inline-start"
      p data-slot="field-description" text="By clicking continue, you agree to our and ."
        a href="#" text="Terms of Service"
        a href="#" text="Privacy Policy"
```

```yaml
- link "Acme Inc.":
  - /url: "#"
- heading "Welcome to Acme Inc." [level=1]
- paragraph:
  - text: Don't have an account?
  - link "Sign up":
    - /url: "#"
- group:
  - text: Email
  - textbox "Email":
    - /placeholder: m@example.com
- group:
  - button "Login"
  - status
- separator
- text: Or
- group:
  - button "Continue with Apple"
  - button "Continue with Google"
- paragraph:
  - text: By clicking continue, you agree to our
  - link "Terms of Service":
    - /url: "#"
  - text: and
  - link "Privacy Policy":
    - /url: "#"
  - text: .
```
