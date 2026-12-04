# Login 02

**Result: Fixed, with recorded differences.** Login 02 is the two-column login page with a logo, a form, and a cover picture that shows from 1024 pixels. It now matches shadcn's layout, parts, text, focus order, validation and links at 1280, 768 and 390 pixels wide, in light and dark, on its own page and in the gallery's frame. Two things differed in the block's own files, and [#401](https://github.com/janhesters/remixcn/issues/401) fixes both:

- **The logo** was a drawing made for RemixCN. It's now Lucide's Gallery Vertical End, the icon shadcn's block names.
- **The cover** was a small picture icon on a gray panel. It's now shadcn's placeholder image, which fills the panel, and the dark theme dims it and turns it gray, as shadcn's does. The nearest theme decides, so a light section on a dark page shows it undimmed.

What still differs comes from three places, each listed below with its reason:

- the shared Button, Input and Field Separator in the Nova style (R-1228)
- RemixCN's contrast and focus rules
- the fonts

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | 2026-12-04 from 03:41 to 03:51 Europe/Zurich. shadcn, the before build and the after build were captured side by side with the same script, browser and windows. On its first load, shadcn's gallery measured its frame 592px wide for four dark 1280×800 states: rest, email focus, empty submit and bad email. Those four were captured again alone at 03:50 and measured the usual 1186px |
| Reference | https://ui.shadcn.com/view/new-york-v4/login-02 and its gallery entry at https://ui.shadcn.com/blocks/login#login-02. shadcn serves its blocks only in the New York v4 style. The Base UI source at the pinned commit is [`apps/v4/registry/bases/base/blocks/login-02`](https://github.com/shadcn-ui/ui/tree/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/blocks/login-02). Its `page.tsx` and `login-form.tsx` match the New York block's markup and classes. The only exception is the logo: Base names it through the icon placeholder, whose Lucide icon is `GalleryVerticalEndIcon`, where New York imports `GalleryVerticalEnd` |
| Cover re-check | 2026-12-04 at 04:31 Europe/Zurich: the block files of this PR's head, [`d22bd77`](https://github.com/janhesters/remixcn/commit/d22bd779f66990436e5d28f23b5759db3f2b69d3), built and served the same way, against shadcn's live page and gallery at 1280×800 in both themes. The first capture's after build dimmed the dark cover with a filter, which review round 1 found kept the cover dim inside a light section. The head dims it with overlays instead, so this re-check compares every pixel of the cover with shadcn's. See [Fixes](#fixes) |
| RemixCN before | `bun run build:site` at [`6e2e23f`](https://github.com/janhesters/remixcn/commit/6e2e23f2), main when this work started, served by `apps/docs/preview.ts` |
| RemixCN after | The same, built from the block files of [`6469451`](https://github.com/janhesters/remixcn/commit/64694511), the ones this PR keeps |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1, with a fresh context per view and state and a device scale of 1 |
| Windows | 1280×800, 768×1024 and 390×844, and 1023×800 and 1024×800 on the page for the cover's breakpoint |
| Frame sizes | Both galleries show the block in a 1186×930 frame at 1280×800. Below 1024px, shadcn's gallery shows a static picture. So its live page was also captured at the size of RemixCN's frame there, 718×817 at 768×1024 and 340×673 at 390×844, as the view `frame` |
| Themes | `prefers-color-scheme` light and dark, which both sites follow by default |
| Motion | `prefers-reduced-motion: no-preference`, so the transitions run |
| Values | Synthetic only: `ada`, `ada@example.com` and `correct horse` |

The evidence is in [`evidence/login-02/`](evidence/login-02/).

[`capture.json`](evidence/login-02/capture.json) holds every measured value, under `sides.shadcn`, `sides.before` and `sides.after`, for each view, width and theme:

- the computed styles and boxes of the block's 34 parts at rest, and what changes in each state
- the rendered structure, with roles, ARIA, form attributes and each icon's drawing
- the accessibility tree
- every Tab stop
- each field's validity and the browser's message after a refused submit
- the requests and navigations each submit and button press made
- the styles under the pointer
- the wheel
- the cover at the breakpoint
- the painted pixels of the cover

Colors there are the bytes Chromium paints. Each focus trace starts on the block's own document, inside the frame in the gallery, and presses Tab until focus leaves the block.

[`summary.md`](evidence/login-02/summary.md) lists every value that differs between shadcn and the after build, and between the before and after builds, for each view, width and theme, with the behavior of each step on both.

## Views and states

Each image shows shadcn, RemixCN before and RemixCN after, side by side. In the gallery at 768 and 390, shadcn shows a static picture, so its live page at the frame's measured size sits next to it, 718×817 or 340×673. The states are:

- **rest**: as the page loads.
- **email focus**: the Email field clicked.
- **empty submit**: Enter pressed in the empty Email field. The browser refuses the submit and keeps focus there. Headless Chromium draws no validation bubble, so the record holds the field's validity and message instead.
- **bad email**: `ada` typed and Enter pressed: the browser refuses an address without `@`.
- **filled**: `ada@example.com` and `correct horse` typed from the keyboard, with the Password field focused.
- **submitted**: Enter pressed in the filled Password field.
- **hover**: the pointer over Login, Login with GitHub, Sign up, the logo, and last Forgot your password?, which the image shows.
- **github**: Login with GitHub clicked. The record also holds Enter and Space on it from the keyboard, as `githubKeyboard`.
- **login focus**: Tab from the Password field to Login, which shows its focus ring.

| View | Light | Dark |
| --- | --- | --- |
| Page, 1280×800 | [rest](evidence/login-02/pairs/standalone-desktop-light-rest.webp), [email focus](evidence/login-02/pairs/standalone-desktop-light-emailFocus.webp), [empty submit](evidence/login-02/pairs/standalone-desktop-light-emptySubmit.webp), [bad email](evidence/login-02/pairs/standalone-desktop-light-badEmail.webp), [filled](evidence/login-02/pairs/standalone-desktop-light-filled.webp), [submitted](evidence/login-02/pairs/standalone-desktop-light-submitted.webp), [hover](evidence/login-02/pairs/standalone-desktop-light-hover.webp), [github](evidence/login-02/pairs/standalone-desktop-light-github.webp), [login focus](evidence/login-02/pairs/standalone-desktop-light-loginFocus.webp) | [rest](evidence/login-02/pairs/standalone-desktop-dark-rest.webp), [email focus](evidence/login-02/pairs/standalone-desktop-dark-emailFocus.webp), [empty submit](evidence/login-02/pairs/standalone-desktop-dark-emptySubmit.webp), [bad email](evidence/login-02/pairs/standalone-desktop-dark-badEmail.webp), [filled](evidence/login-02/pairs/standalone-desktop-dark-filled.webp), [submitted](evidence/login-02/pairs/standalone-desktop-dark-submitted.webp), [hover](evidence/login-02/pairs/standalone-desktop-dark-hover.webp), [github](evidence/login-02/pairs/standalone-desktop-dark-github.webp), [login focus](evidence/login-02/pairs/standalone-desktop-dark-loginFocus.webp) |
| Page, 768×1024 | [rest](evidence/login-02/pairs/standalone-tablet-light-rest.webp), [email focus](evidence/login-02/pairs/standalone-tablet-light-emailFocus.webp), [empty submit](evidence/login-02/pairs/standalone-tablet-light-emptySubmit.webp), [bad email](evidence/login-02/pairs/standalone-tablet-light-badEmail.webp), [filled](evidence/login-02/pairs/standalone-tablet-light-filled.webp), [submitted](evidence/login-02/pairs/standalone-tablet-light-submitted.webp), [hover](evidence/login-02/pairs/standalone-tablet-light-hover.webp), [github](evidence/login-02/pairs/standalone-tablet-light-github.webp), [login focus](evidence/login-02/pairs/standalone-tablet-light-loginFocus.webp) | [rest](evidence/login-02/pairs/standalone-tablet-dark-rest.webp), [email focus](evidence/login-02/pairs/standalone-tablet-dark-emailFocus.webp), [empty submit](evidence/login-02/pairs/standalone-tablet-dark-emptySubmit.webp), [bad email](evidence/login-02/pairs/standalone-tablet-dark-badEmail.webp), [filled](evidence/login-02/pairs/standalone-tablet-dark-filled.webp), [submitted](evidence/login-02/pairs/standalone-tablet-dark-submitted.webp), [hover](evidence/login-02/pairs/standalone-tablet-dark-hover.webp), [github](evidence/login-02/pairs/standalone-tablet-dark-github.webp), [login focus](evidence/login-02/pairs/standalone-tablet-dark-loginFocus.webp) |
| Page, 390×844 | [rest](evidence/login-02/pairs/standalone-phone-light-rest.webp), [email focus](evidence/login-02/pairs/standalone-phone-light-emailFocus.webp), [empty submit](evidence/login-02/pairs/standalone-phone-light-emptySubmit.webp), [bad email](evidence/login-02/pairs/standalone-phone-light-badEmail.webp), [filled](evidence/login-02/pairs/standalone-phone-light-filled.webp), [submitted](evidence/login-02/pairs/standalone-phone-light-submitted.webp), [hover](evidence/login-02/pairs/standalone-phone-light-hover.webp), [github](evidence/login-02/pairs/standalone-phone-light-github.webp), [login focus](evidence/login-02/pairs/standalone-phone-light-loginFocus.webp) | [rest](evidence/login-02/pairs/standalone-phone-dark-rest.webp), [email focus](evidence/login-02/pairs/standalone-phone-dark-emailFocus.webp), [empty submit](evidence/login-02/pairs/standalone-phone-dark-emptySubmit.webp), [bad email](evidence/login-02/pairs/standalone-phone-dark-badEmail.webp), [filled](evidence/login-02/pairs/standalone-phone-dark-filled.webp), [submitted](evidence/login-02/pairs/standalone-phone-dark-submitted.webp), [hover](evidence/login-02/pairs/standalone-phone-dark-hover.webp), [github](evidence/login-02/pairs/standalone-phone-dark-github.webp), [login focus](evidence/login-02/pairs/standalone-phone-dark-loginFocus.webp) |
| Gallery, 1280×800 | [rest](evidence/login-02/pairs/gallery-desktop-light-rest.webp), [email focus](evidence/login-02/pairs/gallery-desktop-light-emailFocus.webp), [empty submit](evidence/login-02/pairs/gallery-desktop-light-emptySubmit.webp), [bad email](evidence/login-02/pairs/gallery-desktop-light-badEmail.webp), [filled](evidence/login-02/pairs/gallery-desktop-light-filled.webp), [submitted](evidence/login-02/pairs/gallery-desktop-light-submitted.webp), [hover](evidence/login-02/pairs/gallery-desktop-light-hover.webp), [github](evidence/login-02/pairs/gallery-desktop-light-github.webp), [login focus](evidence/login-02/pairs/gallery-desktop-light-loginFocus.webp) | [rest](evidence/login-02/pairs/gallery-desktop-dark-rest.webp), [email focus](evidence/login-02/pairs/gallery-desktop-dark-emailFocus.webp), [empty submit](evidence/login-02/pairs/gallery-desktop-dark-emptySubmit.webp), [bad email](evidence/login-02/pairs/gallery-desktop-dark-badEmail.webp), [filled](evidence/login-02/pairs/gallery-desktop-dark-filled.webp), [submitted](evidence/login-02/pairs/gallery-desktop-dark-submitted.webp), [hover](evidence/login-02/pairs/gallery-desktop-dark-hover.webp), [github](evidence/login-02/pairs/gallery-desktop-dark-github.webp), [login focus](evidence/login-02/pairs/gallery-desktop-dark-loginFocus.webp) |
| Gallery, 768×1024 | [rest](evidence/login-02/pairs/gallery-tablet-light-rest.webp), [email focus](evidence/login-02/pairs/gallery-tablet-light-emailFocus.webp), [empty submit](evidence/login-02/pairs/gallery-tablet-light-emptySubmit.webp), [bad email](evidence/login-02/pairs/gallery-tablet-light-badEmail.webp), [filled](evidence/login-02/pairs/gallery-tablet-light-filled.webp), [submitted](evidence/login-02/pairs/gallery-tablet-light-submitted.webp), [hover](evidence/login-02/pairs/gallery-tablet-light-hover.webp), [github](evidence/login-02/pairs/gallery-tablet-light-github.webp), [login focus](evidence/login-02/pairs/gallery-tablet-light-loginFocus.webp) | [rest](evidence/login-02/pairs/gallery-tablet-dark-rest.webp), [email focus](evidence/login-02/pairs/gallery-tablet-dark-emailFocus.webp), [empty submit](evidence/login-02/pairs/gallery-tablet-dark-emptySubmit.webp), [bad email](evidence/login-02/pairs/gallery-tablet-dark-badEmail.webp), [filled](evidence/login-02/pairs/gallery-tablet-dark-filled.webp), [submitted](evidence/login-02/pairs/gallery-tablet-dark-submitted.webp), [hover](evidence/login-02/pairs/gallery-tablet-dark-hover.webp), [github](evidence/login-02/pairs/gallery-tablet-dark-github.webp), [login focus](evidence/login-02/pairs/gallery-tablet-dark-loginFocus.webp) |
| Gallery, 390×844 | [rest](evidence/login-02/pairs/gallery-phone-light-rest.webp), [email focus](evidence/login-02/pairs/gallery-phone-light-emailFocus.webp), [empty submit](evidence/login-02/pairs/gallery-phone-light-emptySubmit.webp), [bad email](evidence/login-02/pairs/gallery-phone-light-badEmail.webp), [filled](evidence/login-02/pairs/gallery-phone-light-filled.webp), [submitted](evidence/login-02/pairs/gallery-phone-light-submitted.webp), [hover](evidence/login-02/pairs/gallery-phone-light-hover.webp), [github](evidence/login-02/pairs/gallery-phone-light-github.webp), [login focus](evidence/login-02/pairs/gallery-phone-light-loginFocus.webp) | [rest](evidence/login-02/pairs/gallery-phone-dark-rest.webp), [email focus](evidence/login-02/pairs/gallery-phone-dark-emailFocus.webp), [empty submit](evidence/login-02/pairs/gallery-phone-dark-emptySubmit.webp), [bad email](evidence/login-02/pairs/gallery-phone-dark-badEmail.webp), [filled](evidence/login-02/pairs/gallery-phone-dark-filled.webp), [submitted](evidence/login-02/pairs/gallery-phone-dark-submitted.webp), [hover](evidence/login-02/pairs/gallery-phone-dark-hover.webp), [github](evidence/login-02/pairs/gallery-phone-dark-github.webp), [login focus](evidence/login-02/pairs/gallery-phone-dark-loginFocus.webp) |

## Fixes

1. **The logo.** shadcn's block draws Lucide's Gallery Vertical End: two lines over a rounded rectangle. RemixCN drew a gallery of its own: a short bar between two lines. It now draws Lucide's paths at lucide-react 0.474.0, the version shadcn pins, path for path as shadcn's page renders them, at 16px in the same 24px tile at x 40, y 40, or centered on a phone.
2. **The cover.** shadcn's block fills its right half with `/placeholder.svg`, a 1200×1200 gray picture with a circle and an image mark, `object-cover`. In dark mode it adds `brightness(0.2) grayscale`. RemixCN showed a 64px picture icon in the middle of a gray panel.

   Its cover now shows shadcn's `apps/v4/public/placeholder.svg` at the pinned commit, byte for byte. It's a `data:` URL in `page.tsx`, since a block ships only TypeScript files, so the block still installs no file of its own. It's absolutely positioned over the whole 640×800 panel with `object-fit: cover`.

   In the dark theme, two overlays over the picture dim it and turn it gray: black with the `saturation` blend mode, then black at 80%. Their colors are `light-dark(transparent, …)`, so they follow the nearest theme: the system's scheme, the app's `data-theme`, or a section's `data-theme` that differs from its page's, as the Theming guide shows. A filter can't follow it, since CSS can only test a filter's ancestors, not which one is nearest. The first version used one, and review round 1 found that a light section on a dark page kept the cover dim. Forced colors hide the overlays.

   The [cover re-check](evidence/login-02/cover-recheck/cover-recheck.json) compared the whole cover with shadcn's at 1280×800:
   - **On the page:** in light, all 512,000 pixels are identical. In dark, 4 pixels differ, by one level out of 255.
   - **In the gallery's frame:** the cover's pixels are identical, apart from an 11×11 patch at the frame's rounded top-right corner, where each gallery's own page shows through.
   - **Nested themes:** the cover in a light section on a dark page paints exactly as shadcn's light cover, and the cover in a dark section on a light page as shadcn's dark cover, within one level on 4 pixels.
   - **Before:** the cover painted 245 and 38 throughout.

   See the [light](evidence/login-02/cover-recheck/standalone-desktop-light-after.webp) and [dark](evidence/login-02/cover-recheck/standalone-desktop-dark-after.webp) covers beside [shadcn's light](evidence/login-02/cover-recheck/standalone-desktop-light-shadcn.webp) and [dark](evidence/login-02/cover-recheck/standalone-desktop-dark-shadcn.webp) ones, and the cover in a [light section on a dark page](evidence/login-02/cover-recheck/standalone-desktop-dark-after-in-light-section.webp).

   The pairs and `capture.json` show the first after build, [`6469451`](https://github.com/janhesters/remixcn/commit/64694511). Its cover painted the same as the head's in both page themes, but it measured `filter: brightness(0.2) grayscale(1)` on the picture, where the head measures `none` and draws `rgba(0, 0, 0, 0.8)` on the overlay.

`test/login-blocks.test.e2e.ts` now checks three things about Login 02's cover:
- It's a loaded 1200px picture with an empty `alt`, shown only from 64rem.
- It's dimmed and gray only where the nearest theme is dark. The test reads the painted pixel of the picture's plain area from a screenshot, which is 234 undimmed and 47 dimmed, in seven cases: each system scheme, an app's `data-theme` on the page, and a section of the other theme inside it.
- The block's files before #401 fail it, since they have no picture, and so does the first version's filter, at the light section on a dark page.

## What matches

On every width, theme and view, after the fixes:

- **Layout.**
  - The page is one column below 1024 pixels and two halves from 1024, on both sites. At 1023×800 the cover is hidden and the main column takes the whole window. At 1024×800 the cover takes the right 512px.
  - The main column has 40px of padding from 768 pixels and 24px below.
  - The logo row starts at x 40, y 40 from 768 pixels, and is centered below that: x 143 at 390×844, x 307 in the 718px frame, x 118 in the 340px frame.
  - The form is a 320px column, centered in its half. At 1280×800 it sits at x 160, at 768×1024 at x 224, and at 390×844 at x 35. In the 340px frame it's 292px at x 24.
- **Logo.** A 24px tile with an 8px radius, in the primary color: black or `rgb(23, 23, 23)` in light, `rgb(229, 229, 229)` with dark text in dark. Its 16px Gallery Vertical End icon is followed by Acme Inc. in weight 500.
- **Cover.** The `bg-muted` panel, `rgb(245, 245, 245)` or `rgb(38, 38, 38)`, filled by the same picture, dimmed and gray in dark. Its painted pixels match shadcn's, as the cover re-check measures.
- **Parts and text.**
  - The same parts in the same order: the heading Login to your account (24px, weight 700, centered), its description, Email with its `m@example.com` placeholder, the Password row with Forgot your password? at its end, Login, the separator Or continue with, Login with GitHub, and Don't have an account? Sign up, centered.
  - GitHub's mark is the block's own filled path, 16px, on both.
- **Spacing.** 28px between the parts of the field group, 12px between each label and its field, and the recovery link pushed to the row's end by its auto margin.
- **Fields.** Both are 36px tall with a 1px border and a 2px shadow. Email is `type="email"` and Password `type="password"`, both `required`.
- **Focus order.** Acme Inc., Email, Forgot your password?, Password, Login, Login with GitHub, Sign up, then out of the block. That's seven stops in the same order on both, on the page and inside the gallery's frame, at every width and in both themes.
- **Validation.** Enter in the empty form, or with `ada` in Email, submits nothing on both. The browser refuses it with the same message, Please fill out this field. or Please include an '@' in the email address. 'ada' is missing an '@'. It keeps focus in Email and marks both fields `:user-invalid`. The URL stays the same and no request goes out.
- **Links and buttons.**
  - Acme Inc., Forgot your password? and Sign up point at `#` on both.
  - The pointer underlines Forgot your password? and Sign up, and shows a pointer cursor over each link.
  - Login with GitHub sends no request on either site, by click, Enter or Space, and keeps focus.
- **Scroll.** The block fits each window and frame, so the wheel moves nothing inside it on either site.
- **Gallery frames.** At 1280, both galleries show the block in a 1186×930 frame at x 41, with the cover beside the form. At 768 and 390, RemixCN's frame and shadcn's live page at the frame's size draw the same one-column page with the centered logo.

## What RemixCN adds on purpose

These come from the block's own files and keep its form usable in an app, as `SOURCES.md` records and as Login 01 keeps them:

| Difference | shadcn | RemixCN | Reason |
| --- | --- | --- | --- |
| Submitting the filled form | A GET to the same page with no values, since the fields have no `name`. The page reloads with empty fields and focus leaves the form | No request. The values stay, focus stays in Password, and a status line says: Demo: nothing was sent. Your app would sign in ada@example.com here. | The ticket's scope: a public demo sends no form data. With an app's `action`, the form posts `email` and `password` there, with and without JavaScript, which `test/login-blocks.test.e2e.ts` checks |
| Login with GitHub | Does nothing | Says on the page what an app would do, without a request: Demo: nothing was sent. Your app would continue with GitHub here. | The provider buttons say what they would do instead of nothing, as in every Login block |
| The status line | None | An empty `role="status"` paragraph, visually hidden while empty. Once it speaks, it makes the form 52px taller, so the centered form moves up 26px | Screen readers announce the demo's message |
| Login before the script runs | Enabled | Disabled until the script listens, or always enabled once the app passes `action` | Nothing is sent before the script can stop it, and the form posts to the app's route when it has one |
| Form attributes | `<form>` without `method` or `action`, fields without `name` or `autocomplete` | `method="post"`, `action` from the app, `name="email"` and `name="password"`, `autocomplete="username"` and `"current-password"` | A form an app can send, and fields a password manager fills |
| Cover's text alternative | `alt="Image"`, which a screen reader reads as an image named Image | `alt=""`, so it reads nothing | The picture is decoration and says nothing about the page |
| Logo icon | An `img` in the accessibility tree, without a name, inside the link | Hidden from assistive technology; the link reads Acme Inc. | RemixCN's `Icon` hides an icon without a `label` |
| Password row | `flex items-center` | Also `flex-wrap` with an 8px column gap | The recovery link wraps below its label on a narrow screen, so a 320px window with text at 200% doesn't scroll sideways. It wraps at none of the three widths |
| Sign-up line | `text-center` | Also `text-wrap: balance` | Its lines balance when it wraps. It wraps at none of the three widths |
| How the dark cover dims | `filter: brightness(0.2) grayscale` on the picture | Two overlays in `light-dark()` colors: black blended as `saturation`, then black at 80% | They follow the nearest theme, which a filter can't. The placeholder paints the same. An app's own color photo turns gray with the blend mode's weights for luminance, 0.3, 0.59 and 0.11, where `grayscale` uses 0.2126, 0.7152 and 0.0722, so its gray tones differ slightly |
| Logo tile | A `div` | A `span` | A link holds phrasing content only. Same box and styles |

## Differences that remain

They come from shared components, tokens, fonts and the sites, not from the block's files:

| Difference | shadcn | RemixCN | Reason |
| --- | --- | --- | --- |
| Buttons | 36px tall, 8px radius. Login has 16px inline padding and is `rgb(0, 0, 0)`. Login with GitHub has 12px and a small shadow | 32px, 10px radius. Login has 10px inline padding and is `rgb(23, 23, 23)`. Login with GitHub has 8px before its icon and 10px after, and no shadow. So the form is 432px tall against 440px, and sits 4px lower | Nova's button (`h-8 px-2.5 rounded-lg`) and RemixCN's primary token. R-1228 |
| Button hover | Login at 90% | Login at 80% | Nova's `hover:bg-primary/80` |
| Fields | 12px inline padding, 8px radius, border `rgb(229, 229, 229)`. In dark, white at 15%, with white at 4% inside | 10px, 10px, `rgb(134, 134, 134)`. In dark, `rgb(115, 115, 115)`, with the input token at 30% inside | RemixCN keeps control borders at 3:1 or more. Its Input keeps Vega's 36px height with Nova's padding and radius |
| Separator | One 1px line across the form, with the text on a background-colored patch over it, `role="none"` | A line on each side of the text, the same color and place, `role="separator"` | RemixCN's shared Field Separator draws two lines and needs no background behind its text. It reads as a separator |
| Muted text | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` | RemixCN's muted token, darkened for 4.5:1 contrast |
| Text color | `rgb(0, 0, 0)`; white in dark | `rgb(10, 10, 10)`; `rgb(250, 250, 250)` in dark | RemixCN's foreground token |
| Focus | A 3px ring of the ring color at 50%, as a box shadow, with the border in the ring color | A 2px outline, 2px outside, in `rgb(115, 115, 115)` | RemixCN draws focus as an outline, which forced colors keeps |
| Font | Geist, the font of shadcn's site | Inter, then the system's | R-1228 follows shadcn's default view, Inter. RemixCN loads no font, so text widths differ by a few pixels. For example, Forgot your password? is 153px against 143px, and the description wraps on shadcn's 292px line in the 340px frame but not on RemixCN's |
| Motion | Fields fade their ring over 150ms, `cubic-bezier(0.4, 0, 0.2, 1)`. Buttons fade every property over 150ms | Fields and buttons fade their listed properties over 100ms, `cubic-bezier(0, 0, 0.2, 1)` | RemixCN animates only with its motion tokens, which reduced motion sets to 0s |
| Cursor | `default` over the buttons | `pointer` | RemixCN's shared Button |
| Wheel over the gallery's frame | The gallery's page stays where it is | The gallery's page scrolls 240px | shadcn's site sets `overscroll-behavior: none` on the frame's document and its own, so a wheel over the frame stops there. That's the site's layout, not the block's: on its own page the block scrolls nothing on either site |
| Gallery below 1024px | A static picture of the block, 718×449 at 768 and 340×213 at 390 | A live frame, 718×817 and 340×673 | RemixCN's gallery keeps a live frame at every width (#238). The pairs compare it with shadcn's live page at the frame's size |

## Checks

- **The capture** measured everything above on both sites with the script, browser and windows of [Capture inputs](#capture-inputs): every state, the hover styles, the gallery's frames and wheel, the focus traces, validation and requests. The cover re-check measured the cover at the head of this PR.
- **`test/login-blocks.test.e2e.ts`** keeps the block's own behavior in Chromium, Firefox and WebKit. On this branch, it passed 13 of 13 in Chromium and Firefox. WebKit doesn't launch on this machine, so CI runs it. It checks:
  - the labeled fields and the provider button, with axe-core at 1280px and 390px in both themes
  - the cover's picture, its breakpoint, and its painted dimming by the nearest theme
  - 320px with text at 200%
  - a keyboard submit that sends nothing
  - the browser's validation of an empty form and an address without a domain
  - Login with GitHub, which sends nothing
  - no JavaScript
  - a form given an app's `action`
- **The test doesn't check** the hover styles, the gallery's frame and wheel, or the comparison with shadcn. The capture covers those.
- **`bun run build:registry`** builds `login-02` with the same three files the preview page loads, byte for byte.
