# Login 02: shadcn against RemixCN before and after

Chromium 156.0.8078.4, from 2026-12-04T02:41:21.148Z to 2026-12-04T02:51:13.051Z. Each difference reads `left | right`. Colors as painted sRGB; font families left out. A state lists only what differs from its rest state's list.

## Cover edge

The standalone page one pixel either side of 64rem, light theme:

- shadcn-1023: cover none, main 0,0 1023×800, column 351.5,199.88 320×440.25
- shadcn-1024: cover block at 512,0 512×800, main 0,0 512×800, column 96,199.88 320×440.25
- before-1023: cover none, main 0,0 1023×800, column 351.5,203.88 320×432.25
- before-1024: cover flex at 512,0 512×800, main 0,0 512×800, column 96,203.88 320×432.25
- after-1023: cover none, main 0,0 1023×800, column 351.5,203.88 320×432.25
- after-1024: cover block at 512,0 512×800, main 0,0 512×800, column 96,203.88 320×432.25

## Cover pixels

Painted at the 1280×800 rest screenshots: the placeholder's center (960, 400), its plain area (700, 60), and its ring:

- shadcn-light: center srgb(183,183,183), plain srgb(234,234,234), ring srgb(238,238,238)
- shadcn-dark: center srgb(37,37,37), plain srgb(47,47,47), ring srgb(48,48,48)
- before-light: center srgb(245,245,245), plain srgb(245,245,245), ring srgb(245,245,245)
- before-dark: center srgb(38,38,38), plain srgb(38,38,38), ring srgb(38,38,38)
- after-light: center srgb(183,183,183), plain srgb(234,234,234), ring srgb(238,238,238)
- after-dark: center srgb(37,37,37), plain srgb(47,47,47), ring srgb(48,48,48)

## shadcn against RemixCN after

### shadcn standalone-desktop-light | after standalone-desktop-light

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

#### rest

- **page**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **main**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **brandRow**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **brand**: box: 40,40 104×24 | 40,40 103.14×24; width: 104px | 103.141px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **logo**: tag: div | span; background-color: rgb(0, 0, 0) | rgb(23, 23, 23)
- **center**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **column**: box: 160,199.88 320×440.25 | 160,203.88 320×432.25; height: 440.25px | 432.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 160,199.88 320×440.25 | 160,203.88 320×432.25; height: 440.25px | 432.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 160,199.88 320×440.25 | 160,203.88 320×432.25; height: 440.25px | 432.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **intro**: box: 160,199.88 320×56 | 160,203.88 320×56; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **title**: box: 192,199.88 256×32 | 194,203.88 252×32; width: 256px | 252px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **lead**: box: 165.5,235.88 309×20 | 174.47,239.88 291.05×20; width: 309px | 291.047px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **emailField**: box: 160,283.88 320×67.25 | 160,287.88 320×67.25; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 160,283.88 320×19.25 | 160,287.88 320×19.25; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 160,315.13 320×36 | 160,319.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 160,379.13 320×68 | 160,383.13 320×68; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 160,379.13 320×20 | 160,383.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 160,379.5 68×19.25 | 160,383.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 327,379.13 153×20 | 336.81,383.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 160,411.13 320×36 | 160,415.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 160,475.13 320×36 | 160,479.13 320×32; height: 36px | 32px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 160,475.13 320×36 | 160,479.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 160,541.13 320×1 | 160,540.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 259,531.13 122×20 | 269.41,531.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent; text-align: start | center
- **githubField**: box: 160,571.13 320×69 | 160,571.13 320×65; height: 69px | 65px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **github**: box: 160,571.13 320×36 | 160,571.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 248,581.13 16×16 | 252.73,579.13 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px
- **signupText**: box: 160,619.13 320×21 | 160,615.13 320×21; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **signup**: box: 376,620.13 48×18 | 371.53,617.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **cover**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **coverImage**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **status**: only on the right

- shadcn: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":160,"y":199.875,"width":320,"height":440.25}}}`
- after: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":160,"y":203.875,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- **email**: box: 160,315.13 320×36 | 160,319.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### emptySubmit

Focus: input#email[email] on both.

- **email**: box: 160,315.13 320×36 | 160,319.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

- shadcn: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/view/new-york-v4/login-02"}`
- after: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- **email**: box: 160,315.13 320×36 | 160,319.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- **password**: box: 160,411.13 320×36 | 160,415.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### submitted

Focus: left the block | input#password[password].

- **column**: box: 160,199.88 320×440.25 | 160,177.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 160,199.88 320×440.25 | 160,177.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 160,199.88 320×440.25 | 160,177.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **intro**: box: 160,199.88 320×56 | 160,177.88 320×56; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **title**: box: 192,199.88 256×32 | 194,177.88 252×32; width: 256px | 252px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **lead**: box: 165.5,235.88 309×20 | 174.47,213.88 291.05×20; width: 309px | 291.047px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **emailField**: box: 160,283.88 320×67.25 | 160,261.88 320×67.25; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 160,283.88 320×19.25 | 160,261.88 320×19.25; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 160,315.13 320×36 | 160,293.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 160,379.13 320×68 | 160,357.13 320×68; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 160,379.13 320×20 | 160,357.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 160,379.5 68×19.25 | 160,357.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 327,379.13 153×20 | 336.81,357.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 160,411.13 320×36 | 160,389.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 160,475.13 320×36 | 160,453.13 320×84; height: 36px | 84px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 160,475.13 320×36 | 160,453.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 160,531.13 320×20 | 160,557.13 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 160,541.13 320×1 | 160,566.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 259,531.13 122×20 | 269.41,557.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent; text-align: start | center
- **githubField**: box: 160,571.13 320×69 | 160,597.13 320×65; height: 69px | 65px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **github**: box: 160,571.13 320×36 | 160,597.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 248,581.13 16×16 | 252.73,605.13 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px
- **signupText**: box: 160,619.13 320×21 | 160,641.13 320×21; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **signup**: box: 376,620.13 48×18 | 371.53,643.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance

- shadcn: `{"navigated":true,"urlAfter":"/view/new-york-v4/login-02","requests":[{"method":"GET","url":"/view/new-york-v4/login-02","frame":"main","navigation":true}],"status":null,"fieldValues":{"email":"","passwordLength":0},"focus":"left the block"}`
- after: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

- shadcn: `{"hover":{"login":{"color":"lab(98.26 0 0)","background-color":"oklab(0 0 0 / 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"},"github":{"color":"lab(7.78201 -0.0000149012 0)","background-color":"lab(96.52 -0.0000298023 0.0000119209)","text-decoration-line":"none","cursor":"default","opacity":"1"},"signup":{"color":"lab(0 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"rgb(0, 0, 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"rgb(0, 0, 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`
- after: `{"hover":{"login":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.205 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.145 0 0)","background-color":"oklch(0.97 0 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.205 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- **column**: box: 160,199.88 320×440.25 | 160,177.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 160,199.88 320×440.25 | 160,177.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 160,199.88 320×440.25 | 160,177.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **intro**: box: 160,199.88 320×56 | 160,177.88 320×56; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **title**: box: 192,199.88 256×32 | 194,177.88 252×32; width: 256px | 252px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **lead**: box: 165.5,235.88 309×20 | 174.47,213.88 291.05×20; width: 309px | 291.047px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **emailField**: box: 160,283.88 320×67.25 | 160,261.88 320×67.25; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 160,283.88 320×19.25 | 160,261.88 320×19.25; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 160,315.13 320×36 | 160,293.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 160,379.13 320×68 | 160,357.13 320×68; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 160,379.13 320×20 | 160,357.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 160,379.5 68×19.25 | 160,357.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 327,379.13 153×20 | 336.81,357.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 160,411.13 320×36 | 160,389.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 160,475.13 320×36 | 160,453.13 320×84; height: 36px | 84px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 160,475.13 320×36 | 160,453.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 160,531.13 320×20 | 160,557.13 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 160,541.13 320×1 | 160,566.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 259,531.13 122×20 | 269.41,557.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent; text-align: start | center
- **githubField**: box: 160,571.13 320×69 | 160,597.13 320×65; height: 69px | 65px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **github**: box: 160,571.13 320×36 | 160,597.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(23, 23, 23) | rgb(10, 10, 10); background-color: rgb(245, 245, 245) | rgb(255, 255, 255); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 248,581.13 16×16 | 252.73,605.13 16×16; color: rgb(23, 23, 23) | rgb(10, 10, 10); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px
- **signupText**: box: 160,619.13 320×21 | 160,641.13 320×21; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **signup**: box: 376,620.13 48×18 | 371.53,643.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance

- shadcn: `{"click":{"requests":[],"status":null,"focus":"button[button] \"Login with GitHub\""}}`
- after: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- **login**: box: 160,475.13 320×36 | 160,479.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### shadcn standalone-desktop-dark | after standalone-desktop-dark

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

#### rest

- **page**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **main**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **brandRow**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **brand**: box: 40,40 104×24 | 40,40 103.14×24; width: 104px | 103.141px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **logo**: tag: div | span
- **center**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **column**: box: 160,199.88 320×440.25 | 160,203.88 320×432.25; height: 440.25px | 432.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **form**: box: 160,199.88 320×440.25 | 160,203.88 320×432.25; height: 440.25px | 432.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **fieldGroup**: box: 160,199.88 320×440.25 | 160,203.88 320×432.25; height: 440.25px | 432.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **intro**: box: 160,199.88 320×56 | 160,203.88 320×56; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **title**: box: 192,199.88 256×32 | 194,203.88 252×32; width: 256px | 252px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **lead**: box: 165.5,235.88 309×20 | 174.47,239.88 291.05×20; width: 309px | 291.047px
- **emailField**: box: 160,283.88 320×67.25 | 160,287.88 320×67.25; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **emailLabel**: box: 160,283.88 320×19.25 | 160,287.88 320×19.25; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 160,315.13 320×36 | 160,319.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 160,379.13 320×68 | 160,383.13 320×68; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **labelRow**: box: 160,379.13 320×20 | 160,383.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **passwordLabel**: box: 160,379.5 68×19.25 | 160,383.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 327,379.13 153×20 | 336.81,383.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **password**: box: 160,411.13 320×36 | 160,415.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 160,475.13 320×36 | 160,479.13 320×32; height: 36px | 32px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **login**: box: 160,475.13 320×36 | 160,479.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(255, 255, 255) | rgb(161, 161, 161)
- **separatorLine**: box: 160,541.13 320×1 | 160,540.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(255, 255, 255) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 259,531.13 122×20 | 269.41,531.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; background-color: rgb(10, 10, 10) | transparent; text-align: start | center
- **githubField**: box: 160,571.13 320×69 | 160,571.13 320×65; height: 69px | 65px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **github**: box: 160,571.13 320×36 | 160,571.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 248,581.13 16×16 | 252.73,579.13 16×16; color: rgb(255, 255, 255) | rgb(250, 250, 250); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px
- **signupText**: box: 160,619.13 320×21 | 160,615.13 320×21; text-wrap: wrap | balance
- **signup**: box: 376,620.13 48×18 | 371.53,617.13 47.48×16; text-wrap: wrap | balance
- **cover**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **coverImage**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **status**: only on the right

- shadcn: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":160,"y":199.875,"width":320,"height":440.25}}}`
- after: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":160,"y":203.875,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- **email**: box: 160,315.13 320×36 | 160,319.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### emptySubmit

Focus: input#email[email] on both.

- **email**: box: 160,315.13 320×36 | 160,319.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

- shadcn: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/view/new-york-v4/login-02"}`
- after: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- **email**: box: 160,315.13 320×36 | 160,319.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- **password**: box: 160,411.13 320×36 | 160,415.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### submitted

Focus: left the block | input#password[password].

- **column**: box: 160,199.88 320×440.25 | 160,177.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **form**: box: 160,199.88 320×440.25 | 160,177.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **fieldGroup**: box: 160,199.88 320×440.25 | 160,177.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **intro**: box: 160,199.88 320×56 | 160,177.88 320×56; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **title**: box: 192,199.88 256×32 | 194,177.88 252×32; width: 256px | 252px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **lead**: box: 165.5,235.88 309×20 | 174.47,213.88 291.05×20; width: 309px | 291.047px
- **emailField**: box: 160,283.88 320×67.25 | 160,261.88 320×67.25; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **emailLabel**: box: 160,283.88 320×19.25 | 160,261.88 320×19.25; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 160,315.13 320×36 | 160,293.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 160,379.13 320×68 | 160,357.13 320×68; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **labelRow**: box: 160,379.13 320×20 | 160,357.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **passwordLabel**: box: 160,379.5 68×19.25 | 160,357.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 327,379.13 153×20 | 336.81,357.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **password**: box: 160,411.13 320×36 | 160,389.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 160,475.13 320×36 | 160,453.13 320×84; height: 36px | 84px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **login**: box: 160,475.13 320×36 | 160,453.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 160,531.13 320×20 | 160,557.13 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(255, 255, 255) | rgb(161, 161, 161)
- **separatorLine**: box: 160,541.13 320×1 | 160,566.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(255, 255, 255) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 259,531.13 122×20 | 269.41,557.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; background-color: rgb(10, 10, 10) | transparent; text-align: start | center
- **githubField**: box: 160,571.13 320×69 | 160,597.13 320×65; height: 69px | 65px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **github**: box: 160,571.13 320×36 | 160,597.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 248,581.13 16×16 | 252.73,605.13 16×16; color: rgb(255, 255, 255) | rgb(250, 250, 250); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px
- **signupText**: box: 160,619.13 320×21 | 160,641.13 320×21; text-wrap: wrap | balance
- **signup**: box: 376,620.13 48×18 | 371.53,643.13 47.48×16; text-wrap: wrap | balance

- shadcn: `{"navigated":true,"urlAfter":"/view/new-york-v4/login-02","requests":[{"method":"GET","url":"/view/new-york-v4/login-02","frame":"main","navigation":true}],"status":null,"fieldValues":{"email":"","passwordLength":0},"focus":"left the block"}`
- after: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

- shadcn: `{"hover":{"login":{"color":"lab(7.78201 -0.0000149012 0)","background-color":"oklab(0.921998 -0.00000908971 0.0000215769 / 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"},"github":{"color":"lab(98.26 0 0)","background-color":"oklab(0.999998 -0.00000980496 0.0000234246 / 0.075)","text-decoration-line":"none","cursor":"default","opacity":"1"},"signup":{"color":"lab(90.952 0 -0.0000119209)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"rgb(255, 255, 255)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"rgb(255, 255, 255)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`
- after: `{"hover":{"login":{"color":"oklch(0.205 0 0)","background-color":"oklab(0.922 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.556 0 0 / 0.5)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.922 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- **column**: box: 160,199.88 320×440.25 | 160,177.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **form**: box: 160,199.88 320×440.25 | 160,177.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **fieldGroup**: box: 160,199.88 320×440.25 | 160,177.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **intro**: box: 160,199.88 320×56 | 160,177.88 320×56; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **title**: box: 192,199.88 256×32 | 194,177.88 252×32; width: 256px | 252px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **lead**: box: 165.5,235.88 309×20 | 174.47,213.88 291.05×20; width: 309px | 291.047px
- **emailField**: box: 160,283.88 320×67.25 | 160,261.88 320×67.25; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **emailLabel**: box: 160,283.88 320×19.25 | 160,261.88 320×19.25; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 160,315.13 320×36 | 160,293.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 160,379.13 320×68 | 160,357.13 320×68; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **labelRow**: box: 160,379.13 320×20 | 160,357.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **passwordLabel**: box: 160,379.5 68×19.25 | 160,357.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 327,379.13 153×20 | 336.81,357.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **password**: box: 160,411.13 320×36 | 160,389.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 160,475.13 320×36 | 160,453.13 320×84; height: 36px | 84px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **login**: box: 160,475.13 320×36 | 160,453.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 160,531.13 320×20 | 160,557.13 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(255, 255, 255) | rgb(161, 161, 161)
- **separatorLine**: box: 160,541.13 320×1 | 160,566.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(255, 255, 255) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 259,531.13 122×20 | 269.41,557.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; background-color: rgb(10, 10, 10) | transparent; text-align: start | center
- **githubField**: box: 160,571.13 320×69 | 160,597.13 320×65; height: 69px | 65px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **github**: box: 160,571.13 320×36 | 160,597.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.07) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 248,581.13 16×16 | 252.73,605.13 16×16; text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px
- **signupText**: box: 160,619.13 320×21 | 160,641.13 320×21; text-wrap: wrap | balance
- **signup**: box: 376,620.13 48×18 | 371.53,643.13 47.48×16; text-wrap: wrap | balance

- shadcn: `{"click":{"requests":[],"status":null,"focus":"button[button] \"Login with GitHub\""}}`
- after: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- **login**: box: 160,475.13 320×36 | 160,479.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### shadcn standalone-tablet-light | after standalone-tablet-light

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

#### rest

- **page**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **main**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **brandRow**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **brand**: box: 40,40 104×24 | 40,40 103.14×24; width: 104px | 103.141px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **logo**: tag: div | span; background-color: rgb(0, 0, 0) | rgb(23, 23, 23)
- **center**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **column**: box: 224,311.88 320×440.25 | 224,315.88 320×432.25; height: 440.25px | 432.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 224,311.88 320×440.25 | 224,315.88 320×432.25; height: 440.25px | 432.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 224,311.88 320×440.25 | 224,315.88 320×432.25; height: 440.25px | 432.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **intro**: box: 224,311.88 320×56 | 224,315.88 320×56; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **title**: box: 256,311.88 256×32 | 258,315.88 252×32; width: 256px | 252px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **lead**: box: 229.5,347.88 309×20 | 238.47,351.88 291.05×20; width: 309px | 291.047px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **emailField**: box: 224,395.88 320×67.25 | 224,399.88 320×67.25; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 224,395.88 320×19.25 | 224,399.88 320×19.25; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 224,427.13 320×36 | 224,431.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 224,491.13 320×68 | 224,495.13 320×68; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 224,491.13 320×20 | 224,495.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 224,491.5 68×19.25 | 224,495.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 391,491.13 153×20 | 400.81,495.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 224,523.13 320×36 | 224,527.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 224,587.13 320×36 | 224,591.13 320×32; height: 36px | 32px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 224,587.13 320×36 | 224,591.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 224,653.13 320×1 | 224,652.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 323,643.13 122×20 | 333.41,643.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent; text-align: start | center
- **githubField**: box: 224,683.13 320×69 | 224,683.13 320×65; height: 69px | 65px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **github**: box: 224,683.13 320×36 | 224,683.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 312,693.13 16×16 | 316.73,691.13 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px
- **signupText**: box: 224,731.13 320×21 | 224,727.13 320×21; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **signup**: box: 440,732.13 48×18 | 435.53,729.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **cover**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **coverImage**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **status**: only on the right

- shadcn: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":224,"y":311.875,"width":320,"height":440.25}}}`
- after: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":224,"y":315.875,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- **email**: box: 224,427.13 320×36 | 224,431.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### emptySubmit

Focus: input#email[email] on both.

- **email**: box: 224,427.13 320×36 | 224,431.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

- shadcn: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/view/new-york-v4/login-02"}`
- after: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- **email**: box: 224,427.13 320×36 | 224,431.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- **password**: box: 224,523.13 320×36 | 224,527.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### submitted

Focus: left the block | input#password[password].

- **column**: box: 224,311.88 320×440.25 | 224,289.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 224,311.88 320×440.25 | 224,289.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 224,311.88 320×440.25 | 224,289.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **intro**: box: 224,311.88 320×56 | 224,289.88 320×56; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **title**: box: 256,311.88 256×32 | 258,289.88 252×32; width: 256px | 252px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **lead**: box: 229.5,347.88 309×20 | 238.47,325.88 291.05×20; width: 309px | 291.047px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **emailField**: box: 224,395.88 320×67.25 | 224,373.88 320×67.25; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 224,395.88 320×19.25 | 224,373.88 320×19.25; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 224,427.13 320×36 | 224,405.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 224,491.13 320×68 | 224,469.13 320×68; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 224,491.13 320×20 | 224,469.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 224,491.5 68×19.25 | 224,469.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 391,491.13 153×20 | 400.81,469.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 224,523.13 320×36 | 224,501.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 224,587.13 320×36 | 224,565.13 320×84; height: 36px | 84px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 224,587.13 320×36 | 224,565.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 224,643.13 320×20 | 224,669.13 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 224,653.13 320×1 | 224,678.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 323,643.13 122×20 | 333.41,669.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent; text-align: start | center
- **githubField**: box: 224,683.13 320×69 | 224,709.13 320×65; height: 69px | 65px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **github**: box: 224,683.13 320×36 | 224,709.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 312,693.13 16×16 | 316.73,717.13 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px
- **signupText**: box: 224,731.13 320×21 | 224,753.13 320×21; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **signup**: box: 440,732.13 48×18 | 435.53,755.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance

- shadcn: `{"navigated":true,"urlAfter":"/view/new-york-v4/login-02","requests":[{"method":"GET","url":"/view/new-york-v4/login-02","frame":"main","navigation":true}],"status":null,"fieldValues":{"email":"","passwordLength":0},"focus":"left the block"}`
- after: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

- shadcn: `{"hover":{"login":{"color":"lab(98.26 0 0)","background-color":"oklab(0 0 0 / 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"},"github":{"color":"lab(7.78201 -0.0000149012 0)","background-color":"lab(96.52 -0.0000298023 0.0000119209)","text-decoration-line":"none","cursor":"default","opacity":"1"},"signup":{"color":"lab(0 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"rgb(0, 0, 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"rgb(0, 0, 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`
- after: `{"hover":{"login":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.205 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.145 0 0)","background-color":"oklch(0.97 0 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.205 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- **column**: box: 224,311.88 320×440.25 | 224,289.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 224,311.88 320×440.25 | 224,289.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 224,311.88 320×440.25 | 224,289.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **intro**: box: 224,311.88 320×56 | 224,289.88 320×56; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **title**: box: 256,311.88 256×32 | 258,289.88 252×32; width: 256px | 252px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **lead**: box: 229.5,347.88 309×20 | 238.47,325.88 291.05×20; width: 309px | 291.047px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **emailField**: box: 224,395.88 320×67.25 | 224,373.88 320×67.25; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 224,395.88 320×19.25 | 224,373.88 320×19.25; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 224,427.13 320×36 | 224,405.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 224,491.13 320×68 | 224,469.13 320×68; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 224,491.13 320×20 | 224,469.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 224,491.5 68×19.25 | 224,469.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 391,491.13 153×20 | 400.81,469.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 224,523.13 320×36 | 224,501.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 224,587.13 320×36 | 224,565.13 320×84; height: 36px | 84px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 224,587.13 320×36 | 224,565.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 224,643.13 320×20 | 224,669.13 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 224,653.13 320×1 | 224,678.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 323,643.13 122×20 | 333.41,669.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent; text-align: start | center
- **githubField**: box: 224,683.13 320×69 | 224,709.13 320×65; height: 69px | 65px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **github**: box: 224,683.13 320×36 | 224,709.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(23, 23, 23) | rgb(10, 10, 10); background-color: rgb(245, 245, 245) | rgb(255, 255, 255); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 312,693.13 16×16 | 316.73,717.13 16×16; color: rgb(23, 23, 23) | rgb(10, 10, 10); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px
- **signupText**: box: 224,731.13 320×21 | 224,753.13 320×21; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **signup**: box: 440,732.13 48×18 | 435.53,755.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance

- shadcn: `{"click":{"requests":[],"status":null,"focus":"button[button] \"Login with GitHub\""}}`
- after: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- **login**: box: 224,587.13 320×36 | 224,591.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### shadcn standalone-tablet-dark | after standalone-tablet-dark

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

#### rest

- **page**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **main**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **brandRow**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **brand**: box: 40,40 104×24 | 40,40 103.14×24; width: 104px | 103.141px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **logo**: tag: div | span
- **center**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **column**: box: 224,311.88 320×440.25 | 224,315.88 320×432.25; height: 440.25px | 432.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **form**: box: 224,311.88 320×440.25 | 224,315.88 320×432.25; height: 440.25px | 432.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **fieldGroup**: box: 224,311.88 320×440.25 | 224,315.88 320×432.25; height: 440.25px | 432.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **intro**: box: 224,311.88 320×56 | 224,315.88 320×56; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **title**: box: 256,311.88 256×32 | 258,315.88 252×32; width: 256px | 252px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **lead**: box: 229.5,347.88 309×20 | 238.47,351.88 291.05×20; width: 309px | 291.047px
- **emailField**: box: 224,395.88 320×67.25 | 224,399.88 320×67.25; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **emailLabel**: box: 224,395.88 320×19.25 | 224,399.88 320×19.25; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 224,427.13 320×36 | 224,431.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 224,491.13 320×68 | 224,495.13 320×68; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **labelRow**: box: 224,491.13 320×20 | 224,495.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **passwordLabel**: box: 224,491.5 68×19.25 | 224,495.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 391,491.13 153×20 | 400.81,495.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **password**: box: 224,523.13 320×36 | 224,527.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 224,587.13 320×36 | 224,591.13 320×32; height: 36px | 32px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **login**: box: 224,587.13 320×36 | 224,591.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(255, 255, 255) | rgb(161, 161, 161)
- **separatorLine**: box: 224,653.13 320×1 | 224,652.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(255, 255, 255) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 323,643.13 122×20 | 333.41,643.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; background-color: rgb(10, 10, 10) | transparent; text-align: start | center
- **githubField**: box: 224,683.13 320×69 | 224,683.13 320×65; height: 69px | 65px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **github**: box: 224,683.13 320×36 | 224,683.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 312,693.13 16×16 | 316.73,691.13 16×16; color: rgb(255, 255, 255) | rgb(250, 250, 250); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px
- **signupText**: box: 224,731.13 320×21 | 224,727.13 320×21; text-wrap: wrap | balance
- **signup**: box: 440,732.13 48×18 | 435.53,729.13 47.48×16; text-wrap: wrap | balance
- **cover**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **coverImage**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **status**: only on the right

- shadcn: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":224,"y":311.875,"width":320,"height":440.25}}}`
- after: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":224,"y":315.875,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- **email**: box: 224,427.13 320×36 | 224,431.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### emptySubmit

Focus: input#email[email] on both.

- **email**: box: 224,427.13 320×36 | 224,431.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

- shadcn: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/view/new-york-v4/login-02"}`
- after: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- **email**: box: 224,427.13 320×36 | 224,431.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- **password**: box: 224,523.13 320×36 | 224,527.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### submitted

Focus: left the block | input#password[password].

- **column**: box: 224,311.88 320×440.25 | 224,289.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **form**: box: 224,311.88 320×440.25 | 224,289.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **fieldGroup**: box: 224,311.88 320×440.25 | 224,289.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **intro**: box: 224,311.88 320×56 | 224,289.88 320×56; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **title**: box: 256,311.88 256×32 | 258,289.88 252×32; width: 256px | 252px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **lead**: box: 229.5,347.88 309×20 | 238.47,325.88 291.05×20; width: 309px | 291.047px
- **emailField**: box: 224,395.88 320×67.25 | 224,373.88 320×67.25; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **emailLabel**: box: 224,395.88 320×19.25 | 224,373.88 320×19.25; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 224,427.13 320×36 | 224,405.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 224,491.13 320×68 | 224,469.13 320×68; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **labelRow**: box: 224,491.13 320×20 | 224,469.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **passwordLabel**: box: 224,491.5 68×19.25 | 224,469.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 391,491.13 153×20 | 400.81,469.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **password**: box: 224,523.13 320×36 | 224,501.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 224,587.13 320×36 | 224,565.13 320×84; height: 36px | 84px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **login**: box: 224,587.13 320×36 | 224,565.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 224,643.13 320×20 | 224,669.13 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(255, 255, 255) | rgb(161, 161, 161)
- **separatorLine**: box: 224,653.13 320×1 | 224,678.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(255, 255, 255) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 323,643.13 122×20 | 333.41,669.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; background-color: rgb(10, 10, 10) | transparent; text-align: start | center
- **githubField**: box: 224,683.13 320×69 | 224,709.13 320×65; height: 69px | 65px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **github**: box: 224,683.13 320×36 | 224,709.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 312,693.13 16×16 | 316.73,717.13 16×16; color: rgb(255, 255, 255) | rgb(250, 250, 250); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px
- **signupText**: box: 224,731.13 320×21 | 224,753.13 320×21; text-wrap: wrap | balance
- **signup**: box: 440,732.13 48×18 | 435.53,755.13 47.48×16; text-wrap: wrap | balance

- shadcn: `{"navigated":true,"urlAfter":"/view/new-york-v4/login-02","requests":[{"method":"GET","url":"/view/new-york-v4/login-02","frame":"main","navigation":true}],"status":null,"fieldValues":{"email":"","passwordLength":0},"focus":"left the block"}`
- after: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

- shadcn: `{"hover":{"login":{"color":"lab(7.78201 -0.0000149012 0)","background-color":"oklab(0.921998 -0.00000908971 0.0000215769 / 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"},"github":{"color":"lab(98.26 0 0)","background-color":"oklab(0.999998 -0.00000980496 0.0000234246 / 0.075)","text-decoration-line":"none","cursor":"default","opacity":"1"},"signup":{"color":"lab(90.952 0 -0.0000119209)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"rgb(255, 255, 255)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"rgb(255, 255, 255)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`
- after: `{"hover":{"login":{"color":"oklch(0.205 0 0)","background-color":"oklab(0.922 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.556 0 0 / 0.5)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.922 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- **column**: box: 224,311.88 320×440.25 | 224,289.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **form**: box: 224,311.88 320×440.25 | 224,289.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **fieldGroup**: box: 224,311.88 320×440.25 | 224,289.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **intro**: box: 224,311.88 320×56 | 224,289.88 320×56; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **title**: box: 256,311.88 256×32 | 258,289.88 252×32; width: 256px | 252px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **lead**: box: 229.5,347.88 309×20 | 238.47,325.88 291.05×20; width: 309px | 291.047px
- **emailField**: box: 224,395.88 320×67.25 | 224,373.88 320×67.25; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **emailLabel**: box: 224,395.88 320×19.25 | 224,373.88 320×19.25; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 224,427.13 320×36 | 224,405.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 224,491.13 320×68 | 224,469.13 320×68; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **labelRow**: box: 224,491.13 320×20 | 224,469.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **passwordLabel**: box: 224,491.5 68×19.25 | 224,469.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 391,491.13 153×20 | 400.81,469.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **password**: box: 224,523.13 320×36 | 224,501.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 224,587.13 320×36 | 224,565.13 320×84; height: 36px | 84px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **login**: box: 224,587.13 320×36 | 224,565.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 224,643.13 320×20 | 224,669.13 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(255, 255, 255) | rgb(161, 161, 161)
- **separatorLine**: box: 224,653.13 320×1 | 224,678.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(255, 255, 255) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 323,643.13 122×20 | 333.41,669.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; background-color: rgb(10, 10, 10) | transparent; text-align: start | center
- **githubField**: box: 224,683.13 320×69 | 224,709.13 320×65; height: 69px | 65px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **github**: box: 224,683.13 320×36 | 224,709.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.07) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 312,693.13 16×16 | 316.73,717.13 16×16; text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px
- **signupText**: box: 224,731.13 320×21 | 224,753.13 320×21; text-wrap: wrap | balance
- **signup**: box: 440,732.13 48×18 | 435.53,755.13 47.48×16; text-wrap: wrap | balance

- shadcn: `{"click":{"requests":[],"status":null,"focus":"button[button] \"Login with GitHub\""}}`
- after: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- **login**: box: 224,587.13 320×36 | 224,591.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### shadcn standalone-phone-light | after standalone-phone-light

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

#### rest

- **page**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **main**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **brandRow**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **brand**: box: 143,24 104×24 | 143.42,24 103.14×24; width: 104px | 103.141px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **logo**: tag: div | span; box: 143,24 24×24 | 143.42,24 24×24; background-color: rgb(0, 0, 0) | rgb(23, 23, 23)
- **logoIcon**: box: 147,28 16×16 | 147.42,28 16×16
- **center**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **column**: box: 35,221.88 320×440.25 | 35,225.88 320×432.25; height: 440.25px | 432.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 35,221.88 320×440.25 | 35,225.88 320×432.25; height: 440.25px | 432.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 35,221.88 320×440.25 | 35,225.88 320×432.25; height: 440.25px | 432.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **intro**: box: 35,221.88 320×56 | 35,225.88 320×56; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **title**: box: 67,221.88 256×32 | 69,225.88 252×32; width: 256px | 252px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **lead**: box: 40.5,257.88 309×20 | 49.47,261.88 291.05×20; width: 309px | 291.047px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **emailField**: box: 35,305.88 320×67.25 | 35,309.88 320×67.25; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 35,305.88 320×19.25 | 35,309.88 320×19.25; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 35,337.13 320×36 | 35,341.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 35,401.13 320×68 | 35,405.13 320×68; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 35,401.13 320×20 | 35,405.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 35,401.5 68×19.25 | 35,405.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 202,401.13 153×20 | 211.81,405.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 35,433.13 320×36 | 35,437.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 35,497.13 320×36 | 35,501.13 320×32; height: 36px | 32px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 35,497.13 320×36 | 35,501.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 35,563.13 320×1 | 35,562.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 134,553.13 122×20 | 144.41,553.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent; text-align: start | center
- **githubField**: box: 35,593.13 320×69 | 35,593.13 320×65; height: 69px | 65px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **github**: box: 35,593.13 320×36 | 35,593.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 123,603.13 16×16 | 127.73,601.13 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px
- **signupText**: box: 35,641.13 320×21 | 35,637.13 320×21; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **signup**: box: 251,642.13 48×18 | 246.53,639.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **cover**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **coverImage**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **status**: only on the right

- shadcn: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":35,"y":221.875,"width":320,"height":440.25}}}`
- after: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":35,"y":225.875,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- **email**: box: 35,337.13 320×36 | 35,341.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### emptySubmit

Focus: input#email[email] on both.

- **email**: box: 35,337.13 320×36 | 35,341.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

- shadcn: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/view/new-york-v4/login-02"}`
- after: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- **email**: box: 35,337.13 320×36 | 35,341.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- **password**: box: 35,433.13 320×36 | 35,437.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### submitted

Focus: left the block | input#password[password].

- **column**: box: 35,221.88 320×440.25 | 35,199.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 35,221.88 320×440.25 | 35,199.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 35,221.88 320×440.25 | 35,199.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **intro**: box: 35,221.88 320×56 | 35,199.88 320×56; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **title**: box: 67,221.88 256×32 | 69,199.88 252×32; width: 256px | 252px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **lead**: box: 40.5,257.88 309×20 | 49.47,235.88 291.05×20; width: 309px | 291.047px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **emailField**: box: 35,305.88 320×67.25 | 35,283.88 320×67.25; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 35,305.88 320×19.25 | 35,283.88 320×19.25; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 35,337.13 320×36 | 35,315.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 35,401.13 320×68 | 35,379.13 320×68; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 35,401.13 320×20 | 35,379.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 35,401.5 68×19.25 | 35,379.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 202,401.13 153×20 | 211.81,379.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 35,433.13 320×36 | 35,411.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 35,497.13 320×36 | 35,475.13 320×84; height: 36px | 84px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 35,497.13 320×36 | 35,475.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 35,553.13 320×20 | 35,579.13 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 35,563.13 320×1 | 35,588.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 134,553.13 122×20 | 144.41,579.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent; text-align: start | center
- **githubField**: box: 35,593.13 320×69 | 35,619.13 320×65; height: 69px | 65px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **github**: box: 35,593.13 320×36 | 35,619.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 123,603.13 16×16 | 127.73,627.13 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px
- **signupText**: box: 35,641.13 320×21 | 35,663.13 320×21; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **signup**: box: 251,642.13 48×18 | 246.53,665.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance

- shadcn: `{"navigated":true,"urlAfter":"/view/new-york-v4/login-02","requests":[{"method":"GET","url":"/view/new-york-v4/login-02","frame":"main","navigation":true}],"status":null,"fieldValues":{"email":"","passwordLength":0},"focus":"left the block"}`
- after: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

- shadcn: `{"hover":{"login":{"color":"lab(98.26 0 0)","background-color":"oklab(0 0 0 / 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"},"github":{"color":"lab(7.78201 -0.0000149012 0)","background-color":"lab(96.52 -0.0000298023 0.0000119209)","text-decoration-line":"none","cursor":"default","opacity":"1"},"signup":{"color":"lab(0 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"rgb(0, 0, 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"rgb(0, 0, 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`
- after: `{"hover":{"login":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.205 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.145 0 0)","background-color":"oklch(0.97 0 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.205 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- **column**: box: 35,221.88 320×440.25 | 35,199.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 35,221.88 320×440.25 | 35,199.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 35,221.88 320×440.25 | 35,199.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **intro**: box: 35,221.88 320×56 | 35,199.88 320×56; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **title**: box: 67,221.88 256×32 | 69,199.88 252×32; width: 256px | 252px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **lead**: box: 40.5,257.88 309×20 | 49.47,235.88 291.05×20; width: 309px | 291.047px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **emailField**: box: 35,305.88 320×67.25 | 35,283.88 320×67.25; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 35,305.88 320×19.25 | 35,283.88 320×19.25; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 35,337.13 320×36 | 35,315.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 35,401.13 320×68 | 35,379.13 320×68; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 35,401.13 320×20 | 35,379.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 35,401.5 68×19.25 | 35,379.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 202,401.13 153×20 | 211.81,379.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 35,433.13 320×36 | 35,411.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 35,497.13 320×36 | 35,475.13 320×84; height: 36px | 84px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 35,497.13 320×36 | 35,475.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 35,553.13 320×20 | 35,579.13 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 35,563.13 320×1 | 35,588.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 134,553.13 122×20 | 144.41,579.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent; text-align: start | center
- **githubField**: box: 35,593.13 320×69 | 35,619.13 320×65; height: 69px | 65px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **github**: box: 35,593.13 320×36 | 35,619.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(23, 23, 23) | rgb(10, 10, 10); background-color: rgb(245, 245, 245) | rgb(255, 255, 255); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 123,603.13 16×16 | 127.73,627.13 16×16; color: rgb(23, 23, 23) | rgb(10, 10, 10); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px
- **signupText**: box: 35,641.13 320×21 | 35,663.13 320×21; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **signup**: box: 251,642.13 48×18 | 246.53,665.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance

- shadcn: `{"click":{"requests":[],"status":null,"focus":"button[button] \"Login with GitHub\""}}`
- after: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- **login**: box: 35,497.13 320×36 | 35,501.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### shadcn standalone-phone-dark | after standalone-phone-dark

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

#### rest

- **page**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **main**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **brandRow**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **brand**: box: 143,24 104×24 | 143.42,24 103.14×24; width: 104px | 103.141px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **logo**: tag: div | span; box: 143,24 24×24 | 143.42,24 24×24
- **logoIcon**: box: 147,28 16×16 | 147.42,28 16×16
- **center**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **column**: box: 35,221.88 320×440.25 | 35,225.88 320×432.25; height: 440.25px | 432.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **form**: box: 35,221.88 320×440.25 | 35,225.88 320×432.25; height: 440.25px | 432.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **fieldGroup**: box: 35,221.88 320×440.25 | 35,225.88 320×432.25; height: 440.25px | 432.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **intro**: box: 35,221.88 320×56 | 35,225.88 320×56; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **title**: box: 67,221.88 256×32 | 69,225.88 252×32; width: 256px | 252px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **lead**: box: 40.5,257.88 309×20 | 49.47,261.88 291.05×20; width: 309px | 291.047px
- **emailField**: box: 35,305.88 320×67.25 | 35,309.88 320×67.25; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **emailLabel**: box: 35,305.88 320×19.25 | 35,309.88 320×19.25; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 35,337.13 320×36 | 35,341.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 35,401.13 320×68 | 35,405.13 320×68; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **labelRow**: box: 35,401.13 320×20 | 35,405.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **passwordLabel**: box: 35,401.5 68×19.25 | 35,405.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 202,401.13 153×20 | 211.81,405.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **password**: box: 35,433.13 320×36 | 35,437.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 35,497.13 320×36 | 35,501.13 320×32; height: 36px | 32px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **login**: box: 35,497.13 320×36 | 35,501.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(255, 255, 255) | rgb(161, 161, 161)
- **separatorLine**: box: 35,563.13 320×1 | 35,562.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(255, 255, 255) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 134,553.13 122×20 | 144.41,553.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; background-color: rgb(10, 10, 10) | transparent; text-align: start | center
- **githubField**: box: 35,593.13 320×69 | 35,593.13 320×65; height: 69px | 65px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **github**: box: 35,593.13 320×36 | 35,593.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 123,603.13 16×16 | 127.73,601.13 16×16; color: rgb(255, 255, 255) | rgb(250, 250, 250); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px
- **signupText**: box: 35,641.13 320×21 | 35,637.13 320×21; text-wrap: wrap | balance
- **signup**: box: 251,642.13 48×18 | 246.53,639.13 47.48×16; text-wrap: wrap | balance
- **cover**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **coverImage**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **status**: only on the right

- shadcn: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":35,"y":221.875,"width":320,"height":440.25}}}`
- after: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":35,"y":225.875,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- **email**: box: 35,337.13 320×36 | 35,341.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### emptySubmit

Focus: input#email[email] on both.

- **email**: box: 35,337.13 320×36 | 35,341.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

- shadcn: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/view/new-york-v4/login-02"}`
- after: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- **email**: box: 35,337.13 320×36 | 35,341.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- **password**: box: 35,433.13 320×36 | 35,437.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### submitted

Focus: left the block | input#password[password].

- **column**: box: 35,221.88 320×440.25 | 35,199.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **form**: box: 35,221.88 320×440.25 | 35,199.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **fieldGroup**: box: 35,221.88 320×440.25 | 35,199.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **intro**: box: 35,221.88 320×56 | 35,199.88 320×56; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **title**: box: 67,221.88 256×32 | 69,199.88 252×32; width: 256px | 252px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **lead**: box: 40.5,257.88 309×20 | 49.47,235.88 291.05×20; width: 309px | 291.047px
- **emailField**: box: 35,305.88 320×67.25 | 35,283.88 320×67.25; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **emailLabel**: box: 35,305.88 320×19.25 | 35,283.88 320×19.25; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 35,337.13 320×36 | 35,315.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 35,401.13 320×68 | 35,379.13 320×68; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **labelRow**: box: 35,401.13 320×20 | 35,379.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **passwordLabel**: box: 35,401.5 68×19.25 | 35,379.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 202,401.13 153×20 | 211.81,379.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **password**: box: 35,433.13 320×36 | 35,411.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 35,497.13 320×36 | 35,475.13 320×84; height: 36px | 84px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **login**: box: 35,497.13 320×36 | 35,475.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 35,553.13 320×20 | 35,579.13 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(255, 255, 255) | rgb(161, 161, 161)
- **separatorLine**: box: 35,563.13 320×1 | 35,588.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(255, 255, 255) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 134,553.13 122×20 | 144.41,579.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; background-color: rgb(10, 10, 10) | transparent; text-align: start | center
- **githubField**: box: 35,593.13 320×69 | 35,619.13 320×65; height: 69px | 65px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **github**: box: 35,593.13 320×36 | 35,619.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 123,603.13 16×16 | 127.73,627.13 16×16; color: rgb(255, 255, 255) | rgb(250, 250, 250); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px
- **signupText**: box: 35,641.13 320×21 | 35,663.13 320×21; text-wrap: wrap | balance
- **signup**: box: 251,642.13 48×18 | 246.53,665.13 47.48×16; text-wrap: wrap | balance

- shadcn: `{"navigated":true,"urlAfter":"/view/new-york-v4/login-02","requests":[{"method":"GET","url":"/view/new-york-v4/login-02","frame":"main","navigation":true}],"status":null,"fieldValues":{"email":"","passwordLength":0},"focus":"left the block"}`
- after: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

- shadcn: `{"hover":{"login":{"color":"lab(7.78201 -0.0000149012 0)","background-color":"oklab(0.921998 -0.00000908971 0.0000215769 / 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"},"github":{"color":"lab(98.26 0 0)","background-color":"oklab(0.999998 -0.00000980496 0.0000234246 / 0.075)","text-decoration-line":"none","cursor":"default","opacity":"1"},"signup":{"color":"lab(90.952 0 -0.0000119209)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"rgb(255, 255, 255)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"rgb(255, 255, 255)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`
- after: `{"hover":{"login":{"color":"oklch(0.205 0 0)","background-color":"oklab(0.922 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.556 0 0 / 0.5)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.922 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- **column**: box: 35,221.88 320×440.25 | 35,199.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **form**: box: 35,221.88 320×440.25 | 35,199.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **fieldGroup**: box: 35,221.88 320×440.25 | 35,199.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **intro**: box: 35,221.88 320×56 | 35,199.88 320×56; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **title**: box: 67,221.88 256×32 | 69,199.88 252×32; width: 256px | 252px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **lead**: box: 40.5,257.88 309×20 | 49.47,235.88 291.05×20; width: 309px | 291.047px
- **emailField**: box: 35,305.88 320×67.25 | 35,283.88 320×67.25; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **emailLabel**: box: 35,305.88 320×19.25 | 35,283.88 320×19.25; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 35,337.13 320×36 | 35,315.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 35,401.13 320×68 | 35,379.13 320×68; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **labelRow**: box: 35,401.13 320×20 | 35,379.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **passwordLabel**: box: 35,401.5 68×19.25 | 35,379.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 202,401.13 153×20 | 211.81,379.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **password**: box: 35,433.13 320×36 | 35,411.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 35,497.13 320×36 | 35,475.13 320×84; height: 36px | 84px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **login**: box: 35,497.13 320×36 | 35,475.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 35,553.13 320×20 | 35,579.13 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(255, 255, 255) | rgb(161, 161, 161)
- **separatorLine**: box: 35,563.13 320×1 | 35,588.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(255, 255, 255) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 134,553.13 122×20 | 144.41,579.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; background-color: rgb(10, 10, 10) | transparent; text-align: start | center
- **githubField**: box: 35,593.13 320×69 | 35,619.13 320×65; height: 69px | 65px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **github**: box: 35,593.13 320×36 | 35,619.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.07) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 123,603.13 16×16 | 127.73,627.13 16×16; text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px
- **signupText**: box: 35,641.13 320×21 | 35,663.13 320×21; text-wrap: wrap | balance
- **signup**: box: 251,642.13 48×18 | 246.53,665.13 47.48×16; text-wrap: wrap | balance

- shadcn: `{"click":{"requests":[],"status":null,"focus":"button[button] \"Login with GitHub\""}}`
- after: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- **login**: box: 35,497.13 320×36 | 35,501.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### shadcn gallery-desktop-light | after gallery-desktop-light

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

Frame: left 41,63.796875 1186×930 | right 41,79.796875 1186×930, inside 1186×930.

#### rest

- **page**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **main**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **brandRow**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **brand**: box: 40,40 104×24 | 40,40 103.14×24; width: 104px | 103.141px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **logo**: tag: div | span; background-color: rgb(0, 0, 0) | rgb(23, 23, 23)
- **center**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **column**: box: 136.5,264.88 320×440.25 | 136.5,268.88 320×432.25; height: 440.25px | 432.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 136.5,264.88 320×440.25 | 136.5,268.88 320×432.25; height: 440.25px | 432.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 136.5,264.88 320×440.25 | 136.5,268.88 320×432.25; height: 440.25px | 432.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **intro**: box: 136.5,264.88 320×56 | 136.5,268.88 320×56; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **title**: box: 168.5,264.88 256×32 | 170.5,268.88 252×32; width: 256px | 252px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **lead**: box: 142,300.88 309×20 | 150.97,304.88 291.05×20; width: 309px | 291.047px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **emailField**: box: 136.5,348.88 320×67.25 | 136.5,352.88 320×67.25; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 136.5,348.88 320×19.25 | 136.5,352.88 320×19.25; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 136.5,380.13 320×36 | 136.5,384.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 136.5,444.13 320×68 | 136.5,448.13 320×68; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 136.5,444.13 320×20 | 136.5,448.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 136.5,444.5 68×19.25 | 136.5,448.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 303.5,444.13 153×20 | 313.31,448.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 136.5,476.13 320×36 | 136.5,480.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 136.5,540.13 320×36 | 136.5,544.13 320×32; height: 36px | 32px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 136.5,540.13 320×36 | 136.5,544.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 136.5,606.13 320×1 | 136.5,605.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 235.5,596.13 122×20 | 245.91,596.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent; text-align: start | center
- **githubField**: box: 136.5,636.13 320×69 | 136.5,636.13 320×65; height: 69px | 65px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **github**: box: 136.5,636.13 320×36 | 136.5,636.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 224.5,646.13 16×16 | 229.23,644.13 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px
- **signupText**: box: 136.5,684.13 320×21 | 136.5,680.13 320×21; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **signup**: box: 352.5,685.13 48×18 | 348.03,682.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **cover**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **coverImage**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **status**: only on the right

- shadcn: `{"wheel":{"before":{"block":0,"page":1618},"after":{"block":0,"page":1618},"formBox":{"x":177.5,"y":328.671875,"width":320,"height":440.25}}}`
- after: `{"wheel":{"before":{"block":0,"page":1597},"after":{"block":0,"page":1837},"formBox":{"x":177.5,"y":348.671875,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- **email**: box: 136.5,380.13 320×36 | 136.5,384.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### emptySubmit

Focus: input#email[email] on both.

- **email**: box: 136.5,380.13 320×36 | 136.5,384.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

- shadcn: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/view/new-york-v4/login-02"}`
- after: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- **email**: box: 136.5,380.13 320×36 | 136.5,384.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- **password**: box: 136.5,476.13 320×36 | 136.5,480.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### submitted

Focus: left the block | input#password[password].

- **column**: box: 136.5,264.88 320×440.25 | 136.5,242.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 136.5,264.88 320×440.25 | 136.5,242.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 136.5,264.88 320×440.25 | 136.5,242.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **intro**: box: 136.5,264.88 320×56 | 136.5,242.88 320×56; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **title**: box: 168.5,264.88 256×32 | 170.5,242.88 252×32; width: 256px | 252px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **lead**: box: 142,300.88 309×20 | 150.97,278.88 291.05×20; width: 309px | 291.047px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **emailField**: box: 136.5,348.88 320×67.25 | 136.5,326.88 320×67.25; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 136.5,348.88 320×19.25 | 136.5,326.88 320×19.25; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 136.5,380.13 320×36 | 136.5,358.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 136.5,444.13 320×68 | 136.5,422.13 320×68; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 136.5,444.13 320×20 | 136.5,422.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 136.5,444.5 68×19.25 | 136.5,422.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 303.5,444.13 153×20 | 313.31,422.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 136.5,476.13 320×36 | 136.5,454.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 136.5,540.13 320×36 | 136.5,518.13 320×84; height: 36px | 84px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 136.5,540.13 320×36 | 136.5,518.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 136.5,596.13 320×20 | 136.5,622.13 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 136.5,606.13 320×1 | 136.5,631.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 235.5,596.13 122×20 | 245.91,622.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent; text-align: start | center
- **githubField**: box: 136.5,636.13 320×69 | 136.5,662.13 320×65; height: 69px | 65px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **github**: box: 136.5,636.13 320×36 | 136.5,662.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 224.5,646.13 16×16 | 229.23,670.13 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px
- **signupText**: box: 136.5,684.13 320×21 | 136.5,706.13 320×21; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **signup**: box: 352.5,685.13 48×18 | 348.03,708.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance

- shadcn: `{"navigated":true,"urlAfter":"/view/new-york-v4/login-02","requests":[{"method":"GET","url":"/view/new-york-v4/login-02","frame":"frame","navigation":true}],"status":null,"fieldValues":{"email":"","passwordLength":0},"focus":"left the block"}`
- after: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

- shadcn: `{"hover":{"login":{"color":"lab(98.26 0 0)","background-color":"oklab(0 0 0 / 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"},"github":{"color":"lab(7.78201 -0.0000149012 0)","background-color":"lab(96.52 -0.0000298023 0.0000119209)","text-decoration-line":"none","cursor":"default","opacity":"1"},"signup":{"color":"lab(0 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"rgb(0, 0, 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"rgb(0, 0, 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`
- after: `{"hover":{"login":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.205 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.145 0 0)","background-color":"oklch(0.97 0 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.205 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- **column**: box: 136.5,264.88 320×440.25 | 136.5,242.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 136.5,264.88 320×440.25 | 136.5,242.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 136.5,264.88 320×440.25 | 136.5,242.88 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **intro**: box: 136.5,264.88 320×56 | 136.5,242.88 320×56; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **title**: box: 168.5,264.88 256×32 | 170.5,242.88 252×32; width: 256px | 252px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **lead**: box: 142,300.88 309×20 | 150.97,278.88 291.05×20; width: 309px | 291.047px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **emailField**: box: 136.5,348.88 320×67.25 | 136.5,326.88 320×67.25; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 136.5,348.88 320×19.25 | 136.5,326.88 320×19.25; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 136.5,380.13 320×36 | 136.5,358.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 136.5,444.13 320×68 | 136.5,422.13 320×68; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 136.5,444.13 320×20 | 136.5,422.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 136.5,444.5 68×19.25 | 136.5,422.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 303.5,444.13 153×20 | 313.31,422.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 136.5,476.13 320×36 | 136.5,454.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 136.5,540.13 320×36 | 136.5,518.13 320×84; height: 36px | 84px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 136.5,540.13 320×36 | 136.5,518.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 136.5,596.13 320×20 | 136.5,622.13 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 136.5,606.13 320×1 | 136.5,631.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 235.5,596.13 122×20 | 245.91,622.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent; text-align: start | center
- **githubField**: box: 136.5,636.13 320×69 | 136.5,662.13 320×65; height: 69px | 65px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **github**: box: 136.5,636.13 320×36 | 136.5,662.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(23, 23, 23) | rgb(10, 10, 10); background-color: rgb(245, 245, 245) | rgb(255, 255, 255); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 224.5,646.13 16×16 | 229.23,670.13 16×16; color: rgb(23, 23, 23) | rgb(10, 10, 10); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px
- **signupText**: box: 136.5,684.13 320×21 | 136.5,706.13 320×21; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **signup**: box: 352.5,685.13 48×18 | 348.03,708.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance

- shadcn: `{"click":{"requests":[],"status":null,"focus":"button[button] \"Login with GitHub\""}}`
- after: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- **login**: box: 136.5,540.13 320×36 | 136.5,544.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### shadcn gallery-desktop-dark | after gallery-desktop-dark

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

Frame: left 41,63.796875 1186×930 | right 41,79.796875 1186×930, inside 1186×930.

#### rest

- **page**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **main**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **brandRow**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **brand**: box: 40,40 104×24 | 40,40 103.14×24; width: 104px | 103.141px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **logo**: tag: div | span
- **center**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **column**: box: 136.5,264.88 320×440.25 | 136.5,268.88 320×432.25; height: 440.25px | 432.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **form**: box: 136.5,264.88 320×440.25 | 136.5,268.88 320×432.25; height: 440.25px | 432.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **fieldGroup**: box: 136.5,264.88 320×440.25 | 136.5,268.88 320×432.25; height: 440.25px | 432.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **intro**: box: 136.5,264.88 320×56 | 136.5,268.88 320×56; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **title**: box: 168.5,264.88 256×32 | 170.5,268.88 252×32; width: 256px | 252px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **lead**: box: 142,300.88 309×20 | 150.97,304.88 291.05×20; width: 309px | 291.047px
- **emailField**: box: 136.5,348.88 320×67.25 | 136.5,352.88 320×67.25; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **emailLabel**: box: 136.5,348.88 320×19.25 | 136.5,352.88 320×19.25; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 136.5,380.13 320×36 | 136.5,384.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 136.5,444.13 320×68 | 136.5,448.13 320×68; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **labelRow**: box: 136.5,444.13 320×20 | 136.5,448.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **passwordLabel**: box: 136.5,444.5 68×19.25 | 136.5,448.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 303.5,444.13 153×20 | 313.31,448.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **password**: box: 136.5,476.13 320×36 | 136.5,480.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 136.5,540.13 320×36 | 136.5,544.13 320×32; height: 36px | 32px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **login**: box: 136.5,540.13 320×36 | 136.5,544.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(255, 255, 255) | rgb(161, 161, 161)
- **separatorLine**: box: 136.5,606.13 320×1 | 136.5,605.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(255, 255, 255) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 235.5,596.13 122×20 | 245.91,596.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; background-color: rgb(10, 10, 10) | transparent; text-align: start | center
- **githubField**: box: 136.5,636.13 320×69 | 136.5,636.13 320×65; height: 69px | 65px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **github**: box: 136.5,636.13 320×36 | 136.5,636.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 224.5,646.13 16×16 | 229.23,644.13 16×16; color: rgb(255, 255, 255) | rgb(250, 250, 250); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px
- **signupText**: box: 136.5,684.13 320×21 | 136.5,680.13 320×21; text-wrap: wrap | balance
- **signup**: box: 352.5,685.13 48×18 | 348.03,682.13 47.48×16; text-wrap: wrap | balance
- **cover**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **coverImage**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **status**: only on the right

- shadcn: `{"wheel":{"before":{"block":0,"page":1618},"after":{"block":0,"page":1618},"formBox":{"x":177.5,"y":328.671875,"width":320,"height":440.25}}}`
- after: `{"wheel":{"before":{"block":0,"page":1597},"after":{"block":0,"page":1837},"formBox":{"x":177.5,"y":348.671875,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- **email**: box: 136.5,380.13 320×36 | 136.5,384.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### emptySubmit

Focus: input#email[email] on both.

- **email**: box: 136.5,380.13 320×36 | 136.5,384.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

- shadcn: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/view/new-york-v4/login-02"}`
- after: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- **email**: box: 136.5,380.13 320×36 | 136.5,384.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- **password**: box: 136.5,476.13 320×36 | 136.5,480.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### submitted

Focus: left the block | input#password[password].

- **column**: box: 136.5,264.88 320×440.25 | 136.5,242.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **form**: box: 136.5,264.88 320×440.25 | 136.5,242.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **fieldGroup**: box: 136.5,264.88 320×440.25 | 136.5,242.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **intro**: box: 136.5,264.88 320×56 | 136.5,242.88 320×56; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **title**: box: 168.5,264.88 256×32 | 170.5,242.88 252×32; width: 256px | 252px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **lead**: box: 142,300.88 309×20 | 150.97,278.88 291.05×20; width: 309px | 291.047px
- **emailField**: box: 136.5,348.88 320×67.25 | 136.5,326.88 320×67.25; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **emailLabel**: box: 136.5,348.88 320×19.25 | 136.5,326.88 320×19.25; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 136.5,380.13 320×36 | 136.5,358.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 136.5,444.13 320×68 | 136.5,422.13 320×68; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **labelRow**: box: 136.5,444.13 320×20 | 136.5,422.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **passwordLabel**: box: 136.5,444.5 68×19.25 | 136.5,422.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 303.5,444.13 153×20 | 313.31,422.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **password**: box: 136.5,476.13 320×36 | 136.5,454.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 136.5,540.13 320×36 | 136.5,518.13 320×84; height: 36px | 84px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **login**: box: 136.5,540.13 320×36 | 136.5,518.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 136.5,596.13 320×20 | 136.5,622.13 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(255, 255, 255) | rgb(161, 161, 161)
- **separatorLine**: box: 136.5,606.13 320×1 | 136.5,631.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(255, 255, 255) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 235.5,596.13 122×20 | 245.91,622.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; background-color: rgb(10, 10, 10) | transparent; text-align: start | center
- **githubField**: box: 136.5,636.13 320×69 | 136.5,662.13 320×65; height: 69px | 65px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **github**: box: 136.5,636.13 320×36 | 136.5,662.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 224.5,646.13 16×16 | 229.23,670.13 16×16; color: rgb(255, 255, 255) | rgb(250, 250, 250); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px
- **signupText**: box: 136.5,684.13 320×21 | 136.5,706.13 320×21; text-wrap: wrap | balance
- **signup**: box: 352.5,685.13 48×18 | 348.03,708.13 47.48×16; text-wrap: wrap | balance

- shadcn: `{"navigated":true,"urlAfter":"/view/new-york-v4/login-02","requests":[{"method":"GET","url":"/view/new-york-v4/login-02","frame":"frame","navigation":true},{"method":"GET","url":"/view/new-york-v4/login-02?_rsc=Vbef1b72Q3G6nTWh","frame":"main","navigation":false}],"status":null,"fieldValues":{"email":"","passwordLength":0},"focus":"left the block"}`
- after: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

- shadcn: `{"hover":{"login":{"color":"lab(7.78201 -0.0000149012 0)","background-color":"oklab(0.921998 -0.00000908971 0.0000215769 / 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"},"github":{"color":"lab(98.26 0 0)","background-color":"oklab(0.999998 -0.00000980496 0.0000234246 / 0.075)","text-decoration-line":"none","cursor":"default","opacity":"1"},"signup":{"color":"lab(90.952 0 -0.0000119209)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"rgb(255, 255, 255)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"rgb(255, 255, 255)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`
- after: `{"hover":{"login":{"color":"oklch(0.205 0 0)","background-color":"oklab(0.922 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.556 0 0 / 0.5)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.922 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- **column**: box: 136.5,264.88 320×440.25 | 136.5,242.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **form**: box: 136.5,264.88 320×440.25 | 136.5,242.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **fieldGroup**: box: 136.5,264.88 320×440.25 | 136.5,242.88 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **intro**: box: 136.5,264.88 320×56 | 136.5,242.88 320×56; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **title**: box: 168.5,264.88 256×32 | 170.5,242.88 252×32; width: 256px | 252px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **lead**: box: 142,300.88 309×20 | 150.97,278.88 291.05×20; width: 309px | 291.047px
- **emailField**: box: 136.5,348.88 320×67.25 | 136.5,326.88 320×67.25; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **emailLabel**: box: 136.5,348.88 320×19.25 | 136.5,326.88 320×19.25; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 136.5,380.13 320×36 | 136.5,358.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 136.5,444.13 320×68 | 136.5,422.13 320×68; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **labelRow**: box: 136.5,444.13 320×20 | 136.5,422.13 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **passwordLabel**: box: 136.5,444.5 68×19.25 | 136.5,422.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 303.5,444.13 153×20 | 313.31,422.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **password**: box: 136.5,476.13 320×36 | 136.5,454.13 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 136.5,540.13 320×36 | 136.5,518.13 320×84; height: 36px | 84px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **login**: box: 136.5,540.13 320×36 | 136.5,518.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 136.5,596.13 320×20 | 136.5,622.13 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(255, 255, 255) | rgb(161, 161, 161)
- **separatorLine**: box: 136.5,606.13 320×1 | 136.5,631.63 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(255, 255, 255) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 235.5,596.13 122×20 | 245.91,622.13 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; background-color: rgb(10, 10, 10) | transparent; text-align: start | center
- **githubField**: box: 136.5,636.13 320×69 | 136.5,662.13 320×65; height: 69px | 65px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **github**: box: 136.5,636.13 320×36 | 136.5,662.13 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.07) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 224.5,646.13 16×16 | 229.23,670.13 16×16; text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px
- **signupText**: box: 136.5,684.13 320×21 | 136.5,706.13 320×21; text-wrap: wrap | balance
- **signup**: box: 352.5,685.13 48×18 | 348.03,708.13 47.48×16; text-wrap: wrap | balance

- shadcn: `{"click":{"requests":[],"status":null,"focus":"button[button] \"Login with GitHub\""}}`
- after: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- **login**: box: 136.5,540.13 320×36 | 136.5,544.13 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### shadcn gallery-tablet-light | after gallery-tablet-light

shadcn's gallery shows a static picture here, 25,180.75 718×448.75; see the `frame` view.

### shadcn gallery-tablet-dark | after gallery-tablet-dark

shadcn's gallery shows a static picture here, 25,180.75 718×448.75; see the `frame` view.

### shadcn gallery-phone-light | after gallery-phone-light

shadcn's gallery shows a static picture here, 25,180.5 340×212.5; see the `frame` view.

### shadcn gallery-phone-dark | after gallery-phone-dark

shadcn's gallery shows a static picture here, 25,180.5 340×212.5; see the `frame` view.

### shadcn frame-tablet-light | after gallery-tablet-light

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

Frame: left none | right 25,80.1875 718×817.1875, inside 718×817.

#### rest

- **page**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **main**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **brandRow**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **brand**: box: 307,24 104×24 | 307.42,24 103.14×24; width: 104px | 103.141px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **logo**: tag: div | span; box: 307,24 24×24 | 307.42,24 24×24; background-color: rgb(0, 0, 0) | rgb(23, 23, 23)
- **logoIcon**: box: 311,28 16×16 | 311.42,28 16×16
- **center**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **column**: box: 199,208.38 320×440.25 | 199,212.38 320×432.25; height: 440.25px | 432.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 199,208.38 320×440.25 | 199,212.38 320×432.25; height: 440.25px | 432.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 199,208.38 320×440.25 | 199,212.38 320×432.25; height: 440.25px | 432.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **intro**: box: 199,208.38 320×56 | 199,212.38 320×56; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **title**: box: 231,208.38 256×32 | 233,212.38 252×32; width: 256px | 252px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **lead**: box: 204.5,244.38 309×20 | 213.47,248.38 291.05×20; width: 309px | 291.047px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **emailField**: box: 199,292.38 320×67.25 | 199,296.38 320×67.25; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 199,292.38 320×19.25 | 199,296.38 320×19.25; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 199,323.63 320×36 | 199,327.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 199,387.63 320×68 | 199,391.63 320×68; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 199,387.63 320×20 | 199,391.63 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 199,388 68×19.25 | 199,392 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 366,387.63 153×20 | 375.81,391.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 199,419.63 320×36 | 199,423.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 199,483.63 320×36 | 199,487.63 320×32; height: 36px | 32px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 199,483.63 320×36 | 199,487.63 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 199,549.63 320×1 | 199,549.13 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 298,539.63 122×20 | 308.41,539.63 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent; text-align: start | center
- **githubField**: box: 199,579.63 320×69 | 199,579.63 320×65; height: 69px | 65px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **github**: box: 199,579.63 320×36 | 199,579.63 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 287,589.63 16×16 | 291.73,587.63 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px
- **signupText**: box: 199,627.63 320×21 | 199,623.63 320×21; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **signup**: box: 415,628.63 48×18 | 410.53,625.63 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **cover**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **coverImage**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **status**: only on the right

- shadcn: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":199,"y":208.375,"width":320,"height":440.25}}}`
- after: `{"wheel":{"before":{"block":0,"page":1974},"after":{"block":0,"page":2214},"formBox":{"x":224,"y":-201.4375,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- **email**: box: 199,323.63 320×36 | 199,327.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### emptySubmit

Focus: input#email[email] on both.

- **email**: box: 199,323.63 320×36 | 199,327.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

- shadcn: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/view/new-york-v4/login-02"}`
- after: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- **email**: box: 199,323.63 320×36 | 199,327.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- **password**: box: 199,419.63 320×36 | 199,423.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### submitted

Focus: left the block | input#password[password].

- **column**: box: 199,208.38 320×440.25 | 199,186.38 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 199,208.38 320×440.25 | 199,186.38 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 199,208.38 320×440.25 | 199,186.38 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **intro**: box: 199,208.38 320×56 | 199,186.38 320×56; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **title**: box: 231,208.38 256×32 | 233,186.38 252×32; width: 256px | 252px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **lead**: box: 204.5,244.38 309×20 | 213.47,222.38 291.05×20; width: 309px | 291.047px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **emailField**: box: 199,292.38 320×67.25 | 199,270.38 320×67.25; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 199,292.38 320×19.25 | 199,270.38 320×19.25; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 199,323.63 320×36 | 199,301.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 199,387.63 320×68 | 199,365.63 320×68; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 199,387.63 320×20 | 199,365.63 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 199,388 68×19.25 | 199,366 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 366,387.63 153×20 | 375.81,365.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 199,419.63 320×36 | 199,397.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 199,483.63 320×36 | 199,461.63 320×84; height: 36px | 84px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 199,483.63 320×36 | 199,461.63 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 199,539.63 320×20 | 199,565.63 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 199,549.63 320×1 | 199,575.13 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 298,539.63 122×20 | 308.41,565.63 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent; text-align: start | center
- **githubField**: box: 199,579.63 320×69 | 199,605.63 320×65; height: 69px | 65px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **github**: box: 199,579.63 320×36 | 199,605.63 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 287,589.63 16×16 | 291.73,613.63 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px
- **signupText**: box: 199,627.63 320×21 | 199,649.63 320×21; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **signup**: box: 415,628.63 48×18 | 410.53,651.63 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance

- shadcn: `{"navigated":true,"urlAfter":"/view/new-york-v4/login-02","requests":[{"method":"GET","url":"/view/new-york-v4/login-02","frame":"main","navigation":true}],"status":null,"fieldValues":{"email":"","passwordLength":0},"focus":"left the block"}`
- after: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

- shadcn: `{"hover":{"login":{"color":"lab(98.26 0 0)","background-color":"oklab(0 0 0 / 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"},"github":{"color":"lab(7.78201 -0.0000149012 0)","background-color":"lab(96.52 -0.0000298023 0.0000119209)","text-decoration-line":"none","cursor":"default","opacity":"1"},"signup":{"color":"lab(0 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"rgb(0, 0, 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"rgb(0, 0, 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`
- after: `{"hover":{"login":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.205 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.145 0 0)","background-color":"oklch(0.97 0 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.205 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- **column**: box: 199,208.38 320×440.25 | 199,186.38 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 199,208.38 320×440.25 | 199,186.38 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 199,208.38 320×440.25 | 199,186.38 320×484.25; height: 440.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **intro**: box: 199,208.38 320×56 | 199,186.38 320×56; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **title**: box: 231,208.38 256×32 | 233,186.38 252×32; width: 256px | 252px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **lead**: box: 204.5,244.38 309×20 | 213.47,222.38 291.05×20; width: 309px | 291.047px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **emailField**: box: 199,292.38 320×67.25 | 199,270.38 320×67.25; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 199,292.38 320×19.25 | 199,270.38 320×19.25; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 199,323.63 320×36 | 199,301.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 199,387.63 320×68 | 199,365.63 320×68; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 199,387.63 320×20 | 199,365.63 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 199,388 68×19.25 | 199,366 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 366,387.63 153×20 | 375.81,365.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 199,419.63 320×36 | 199,397.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 199,483.63 320×36 | 199,461.63 320×84; height: 36px | 84px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 199,483.63 320×36 | 199,461.63 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 199,539.63 320×20 | 199,565.63 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 199,549.63 320×1 | 199,575.13 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 298,539.63 122×20 | 308.41,565.63 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent; text-align: start | center
- **githubField**: box: 199,579.63 320×69 | 199,605.63 320×65; height: 69px | 65px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **github**: box: 199,579.63 320×36 | 199,605.63 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(23, 23, 23) | rgb(10, 10, 10); background-color: rgb(245, 245, 245) | rgb(255, 255, 255); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 287,589.63 16×16 | 291.73,613.63 16×16; color: rgb(23, 23, 23) | rgb(10, 10, 10); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px
- **signupText**: box: 199,627.63 320×21 | 199,649.63 320×21; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **signup**: box: 415,628.63 48×18 | 410.53,651.63 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance

- shadcn: `{"click":{"requests":[],"status":null,"focus":"button[button] \"Login with GitHub\""}}`
- after: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- **login**: box: 199,483.63 320×36 | 199,487.63 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### shadcn frame-tablet-dark | after gallery-tablet-dark

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

Frame: left none | right 25,80.1875 718×817.1875, inside 718×817.

#### rest

- **page**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **main**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **brandRow**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **brand**: box: 307,24 104×24 | 307.42,24 103.14×24; width: 104px | 103.141px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **logo**: tag: div | span; box: 307,24 24×24 | 307.42,24 24×24
- **logoIcon**: box: 311,28 16×16 | 311.42,28 16×16
- **center**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **column**: box: 199,208.38 320×440.25 | 199,212.38 320×432.25; height: 440.25px | 432.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **form**: box: 199,208.38 320×440.25 | 199,212.38 320×432.25; height: 440.25px | 432.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **fieldGroup**: box: 199,208.38 320×440.25 | 199,212.38 320×432.25; height: 440.25px | 432.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **intro**: box: 199,208.38 320×56 | 199,212.38 320×56; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **title**: box: 231,208.38 256×32 | 233,212.38 252×32; width: 256px | 252px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **lead**: box: 204.5,244.38 309×20 | 213.47,248.38 291.05×20; width: 309px | 291.047px
- **emailField**: box: 199,292.38 320×67.25 | 199,296.38 320×67.25; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **emailLabel**: box: 199,292.38 320×19.25 | 199,296.38 320×19.25; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 199,323.63 320×36 | 199,327.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 199,387.63 320×68 | 199,391.63 320×68; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **labelRow**: box: 199,387.63 320×20 | 199,391.63 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **passwordLabel**: box: 199,388 68×19.25 | 199,392 61.47×19.25; width: 68px | 61.4688px; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 366,387.63 153×20 | 375.81,391.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **password**: box: 199,419.63 320×36 | 199,423.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 199,483.63 320×36 | 199,487.63 320×32; height: 36px | 32px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **login**: box: 199,483.63 320×36 | 199,487.63 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(255, 255, 255) | rgb(161, 161, 161)
- **separatorLine**: box: 199,549.63 320×1 | 199,549.13 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(255, 255, 255) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 298,539.63 122×20 | 308.41,539.63 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; background-color: rgb(10, 10, 10) | transparent; text-align: start | center
- **githubField**: box: 199,579.63 320×69 | 199,579.63 320×65; height: 69px | 65px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **github**: box: 199,579.63 320×36 | 199,579.63 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 287,589.63 16×16 | 291.73,587.63 16×16; color: rgb(255, 255, 255) | rgb(250, 250, 250); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px
- **signupText**: box: 199,627.63 320×21 | 199,623.63 320×21; text-wrap: wrap | balance
- **signup**: box: 415,628.63 48×18 | 410.53,625.63 47.48×16; text-wrap: wrap | balance
- **cover**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **coverImage**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **status**: only on the right

- shadcn: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":199,"y":208.375,"width":320,"height":440.25}}}`
- after: `{"wheel":{"before":{"block":0,"page":1974},"after":{"block":0,"page":2214},"formBox":{"x":224,"y":-201.4375,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- **email**: box: 199,323.63 320×36 | 199,327.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### emptySubmit

Focus: input#email[email] on both.

- **email**: box: 199,323.63 320×36 | 199,327.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

- shadcn: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/view/new-york-v4/login-02"}`
- after: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- **email**: box: 199,323.63 320×36 | 199,327.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- **password**: box: 199,419.63 320×36 | 199,423.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### submitted

Focus: left the block | input#password[password].

- **column**: box: 199,208.38 320×440.25 | 199,186.38 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **form**: box: 199,208.38 320×440.25 | 199,186.38 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **fieldGroup**: box: 199,208.38 320×440.25 | 199,186.38 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **intro**: box: 199,208.38 320×56 | 199,186.38 320×56; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **title**: box: 231,208.38 256×32 | 233,186.38 252×32; width: 256px | 252px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **lead**: box: 204.5,244.38 309×20 | 213.47,222.38 291.05×20; width: 309px | 291.047px
- **emailField**: box: 199,292.38 320×67.25 | 199,270.38 320×67.25; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **emailLabel**: box: 199,292.38 320×19.25 | 199,270.38 320×19.25; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 199,323.63 320×36 | 199,301.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 199,387.63 320×68 | 199,365.63 320×68; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **labelRow**: box: 199,387.63 320×20 | 199,365.63 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **passwordLabel**: box: 199,388 68×19.25 | 199,366 61.47×19.25; width: 68px | 61.4688px; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 366,387.63 153×20 | 375.81,365.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **password**: box: 199,419.63 320×36 | 199,397.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 199,483.63 320×36 | 199,461.63 320×84; height: 36px | 84px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **login**: box: 199,483.63 320×36 | 199,461.63 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 199,539.63 320×20 | 199,565.63 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(255, 255, 255) | rgb(161, 161, 161)
- **separatorLine**: box: 199,549.63 320×1 | 199,575.13 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(255, 255, 255) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 298,539.63 122×20 | 308.41,565.63 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; background-color: rgb(10, 10, 10) | transparent; text-align: start | center
- **githubField**: box: 199,579.63 320×69 | 199,605.63 320×65; height: 69px | 65px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **github**: box: 199,579.63 320×36 | 199,605.63 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 287,589.63 16×16 | 291.73,613.63 16×16; color: rgb(255, 255, 255) | rgb(250, 250, 250); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px
- **signupText**: box: 199,627.63 320×21 | 199,649.63 320×21; text-wrap: wrap | balance
- **signup**: box: 415,628.63 48×18 | 410.53,651.63 47.48×16; text-wrap: wrap | balance

- shadcn: `{"navigated":true,"urlAfter":"/view/new-york-v4/login-02","requests":[{"method":"GET","url":"/view/new-york-v4/login-02","frame":"main","navigation":true}],"status":null,"fieldValues":{"email":"","passwordLength":0},"focus":"left the block"}`
- after: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

- shadcn: `{"hover":{"login":{"color":"lab(7.78201 -0.0000149012 0)","background-color":"oklab(0.921998 -0.00000908971 0.0000215769 / 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"},"github":{"color":"lab(98.26 0 0)","background-color":"oklab(0.999998 -0.00000980496 0.0000234246 / 0.075)","text-decoration-line":"none","cursor":"default","opacity":"1"},"signup":{"color":"lab(90.952 0 -0.0000119209)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"rgb(255, 255, 255)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"rgb(255, 255, 255)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`
- after: `{"hover":{"login":{"color":"oklch(0.205 0 0)","background-color":"oklab(0.922 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.556 0 0 / 0.5)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.922 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- **column**: box: 199,208.38 320×440.25 | 199,186.38 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **form**: box: 199,208.38 320×440.25 | 199,186.38 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **fieldGroup**: box: 199,208.38 320×440.25 | 199,186.38 320×484.25; height: 440.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **intro**: box: 199,208.38 320×56 | 199,186.38 320×56; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **title**: box: 231,208.38 256×32 | 233,186.38 252×32; width: 256px | 252px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **lead**: box: 204.5,244.38 309×20 | 213.47,222.38 291.05×20; width: 309px | 291.047px
- **emailField**: box: 199,292.38 320×67.25 | 199,270.38 320×67.25; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **emailLabel**: box: 199,292.38 320×19.25 | 199,270.38 320×19.25; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 199,323.63 320×36 | 199,301.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 199,387.63 320×68 | 199,365.63 320×68; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **labelRow**: box: 199,387.63 320×20 | 199,365.63 320×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **passwordLabel**: box: 199,388 68×19.25 | 199,366 61.47×19.25; width: 68px | 61.4688px; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 366,387.63 153×20 | 375.81,365.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 99px | 0px 0px 0px 107.344px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **password**: box: 199,419.63 320×36 | 199,397.63 320×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 199,483.63 320×36 | 199,461.63 320×84; height: 36px | 84px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **login**: box: 199,483.63 320×36 | 199,461.63 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 199,539.63 320×20 | 199,565.63 320×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(255, 255, 255) | rgb(161, 161, 161)
- **separatorLine**: box: 199,549.63 320×1 | 199,575.13 101.41×1; position: absolute | static; width: 320px | 101.406px; color: rgb(255, 255, 255) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 298,539.63 122×20 | 308.41,565.63 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 99px | 0px; background-color: rgb(10, 10, 10) | transparent; text-align: start | center
- **githubField**: box: 199,579.63 320×69 | 199,605.63 320×65; height: 69px | 65px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **github**: box: 199,579.63 320×36 | 199,605.63 320×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.07) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 287,589.63 16×16 | 291.73,613.63 16×16; text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px
- **signupText**: box: 199,627.63 320×21 | 199,649.63 320×21; text-wrap: wrap | balance
- **signup**: box: 415,628.63 48×18 | 410.53,651.63 47.48×16; text-wrap: wrap | balance

- shadcn: `{"click":{"requests":[],"status":null,"focus":"button[button] \"Login with GitHub\""}}`
- after: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- **login**: box: 199,483.63 320×36 | 199,487.63 320×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### shadcn frame-phone-light | after gallery-phone-light

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

Frame: left none | right 25,80.1875 340×673.1875, inside 340×673.

#### rest

- **page**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **main**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **brandRow**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **brand**: box: 118,24 104×24 | 118.42,24 103.14×24; width: 104px | 103.141px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **logo**: tag: div | span; box: 118,24 24×24 | 118.42,24 24×24; background-color: rgb(0, 0, 0) | rgb(23, 23, 23)
- **logoIcon**: box: 122,28 16×16 | 122.42,28 16×16
- **center**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **column**: box: 24,126.38 292×460.25 | 24,140.38 292×432.25; height: 460.25px | 432.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 24,126.38 292×460.25 | 24,140.38 292×432.25; height: 460.25px | 432.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 24,126.38 292×460.25 | 24,140.38 292×432.25; height: 460.25px | 432.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **intro**: box: 24,126.38 292×76 | 24,140.38 292×56; height: 76px | 56px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **title**: box: 42,126.38 256×32 | 44,140.38 252×32; width: 256px | 252px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **lead**: box: 24,162.38 292×40 | 24.47,176.38 291.05×20; width: 292px | 291.047px; height: 40px | 20px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **emailField**: box: 24,230.38 292×67.25 | 24,224.38 292×67.25; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 24,230.38 292×19.25 | 24,224.38 292×19.25; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 24,261.63 292×36 | 24,255.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 24,325.63 292×68 | 24,319.63 292×68; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 24,325.63 292×20 | 24,319.63 292×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 24,326 68×19.25 | 24,320 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 163,325.63 153×20 | 172.81,319.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 71px | 0px 0px 0px 79.3438px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 24,357.63 292×36 | 24,351.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 24,421.63 292×36 | 24,415.63 292×32; height: 36px | 32px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 24,421.63 292×36 | 24,415.63 292×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 24,477.63 292×20 | 24,467.63 292×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 24,487.63 292×1 | 24,477.13 87.41×1; position: absolute | static; width: 292px | 87.4062px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 109,477.63 122×20 | 119.41,467.63 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 85px | 0px; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent; text-align: start | center
- **githubField**: box: 24,517.63 292×69 | 24,507.63 292×65; height: 69px | 65px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **github**: box: 24,517.63 292×36 | 24,507.63 292×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 98,527.63 16×16 | 102.73,515.63 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px
- **signupText**: box: 24,565.63 292×21 | 24,551.63 292×21; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **signup**: box: 226,566.63 48×18 | 221.53,553.63 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **cover**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **coverImage**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **status**: only on the right

- shadcn: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":24,"y":126.375,"width":292,"height":460.25}}}`
- after: `{"wheel":{"before":{"block":0,"page":1343},"after":{"block":0,"page":1583},"formBox":{"x":49,"y":198.5625,"width":292,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- **email**: box: 24,261.63 292×36 | 24,255.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### emptySubmit

Focus: input#email[email] on both.

- **email**: box: 24,261.63 292×36 | 24,255.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

- shadcn: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/view/new-york-v4/login-02"}`
- after: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- **email**: box: 24,261.63 292×36 | 24,255.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- **password**: box: 24,357.63 292×36 | 24,351.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### submitted

Focus: left the block | input#password[password].

- **column**: box: 24,126.38 292×460.25 | 24,114.38 292×484.25; height: 460.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 24,126.38 292×460.25 | 24,114.38 292×484.25; height: 460.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 24,126.38 292×460.25 | 24,114.38 292×484.25; height: 460.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **intro**: box: 24,126.38 292×76 | 24,114.38 292×56; height: 76px | 56px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **title**: box: 42,126.38 256×32 | 44,114.38 252×32; width: 256px | 252px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **lead**: box: 24,162.38 292×40 | 24.47,150.38 291.05×20; width: 292px | 291.047px; height: 40px | 20px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **emailField**: box: 24,230.38 292×67.25 | 24,198.38 292×67.25; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 24,230.38 292×19.25 | 24,198.38 292×19.25; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 24,261.63 292×36 | 24,229.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 24,325.63 292×68 | 24,293.63 292×68; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 24,325.63 292×20 | 24,293.63 292×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 24,326 68×19.25 | 24,294 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 163,325.63 153×20 | 172.81,293.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 71px | 0px 0px 0px 79.3438px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 24,357.63 292×36 | 24,325.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 24,421.63 292×36 | 24,389.63 292×84; height: 36px | 84px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 24,421.63 292×36 | 24,389.63 292×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 24,477.63 292×20 | 24,493.63 292×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 24,487.63 292×1 | 24,503.13 87.41×1; position: absolute | static; width: 292px | 87.4062px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 109,477.63 122×20 | 119.41,493.63 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 85px | 0px; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent; text-align: start | center
- **githubField**: box: 24,517.63 292×69 | 24,533.63 292×65; height: 69px | 65px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **github**: box: 24,517.63 292×36 | 24,533.63 292×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 98,527.63 16×16 | 102.73,541.63 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px
- **signupText**: box: 24,565.63 292×21 | 24,577.63 292×21; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **signup**: box: 226,566.63 48×18 | 221.53,579.63 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance

- shadcn: `{"navigated":true,"urlAfter":"/view/new-york-v4/login-02","requests":[{"method":"GET","url":"/view/new-york-v4/login-02","frame":"main","navigation":true}],"status":null,"fieldValues":{"email":"","passwordLength":0},"focus":"left the block"}`
- after: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

- shadcn: `{"hover":{"login":{"color":"lab(98.26 0 0)","background-color":"oklab(0 0 0 / 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"},"github":{"color":"lab(7.78201 -0.0000149012 0)","background-color":"lab(96.52 -0.0000298023 0.0000119209)","text-decoration-line":"none","cursor":"default","opacity":"1"},"signup":{"color":"lab(0 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"rgb(0, 0, 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"rgb(0, 0, 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`
- after: `{"hover":{"login":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.205 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.145 0 0)","background-color":"oklch(0.97 0 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.205 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- **column**: box: 24,126.38 292×460.25 | 24,114.38 292×484.25; height: 460.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 24,126.38 292×460.25 | 24,114.38 292×484.25; height: 460.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 24,126.38 292×460.25 | 24,114.38 292×484.25; height: 460.25px | 484.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **intro**: box: 24,126.38 292×76 | 24,114.38 292×56; height: 76px | 56px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **title**: box: 42,126.38 256×32 | 44,114.38 252×32; width: 256px | 252px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **lead**: box: 24,162.38 292×40 | 24.47,150.38 291.05×20; width: 292px | 291.047px; height: 40px | 20px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **emailField**: box: 24,230.38 292×67.25 | 24,198.38 292×67.25; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 24,230.38 292×19.25 | 24,198.38 292×19.25; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 24,261.63 292×36 | 24,229.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 24,325.63 292×68 | 24,293.63 292×68; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 24,325.63 292×20 | 24,293.63 292×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 24,326 68×19.25 | 24,294 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 163,325.63 153×20 | 172.81,293.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 71px | 0px 0px 0px 79.3438px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 24,357.63 292×36 | 24,325.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 24,421.63 292×36 | 24,389.63 292×84; height: 36px | 84px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 24,421.63 292×36 | 24,389.63 292×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 24,477.63 292×20 | 24,493.63 292×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 24,487.63 292×1 | 24,503.13 87.41×1; position: absolute | static; width: 292px | 87.4062px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 109,477.63 122×20 | 119.41,493.63 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 85px | 0px; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent; text-align: start | center
- **githubField**: box: 24,517.63 292×69 | 24,533.63 292×65; height: 69px | 65px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **github**: box: 24,517.63 292×36 | 24,533.63 292×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(23, 23, 23) | rgb(10, 10, 10); background-color: rgb(245, 245, 245) | rgb(255, 255, 255); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 98,527.63 16×16 | 102.73,541.63 16×16; color: rgb(23, 23, 23) | rgb(10, 10, 10); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px
- **signupText**: box: 24,565.63 292×21 | 24,577.63 292×21; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance
- **signup**: box: 226,566.63 48×18 | 221.53,579.63 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111); text-wrap: wrap | balance

- shadcn: `{"click":{"requests":[],"status":null,"focus":"button[button] \"Login with GitHub\""}}`
- after: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- **login**: box: 24,421.63 292×36 | 24,415.63 292×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### shadcn frame-phone-dark | after gallery-phone-dark

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

Frame: left none | right 25,80.1875 340×673.1875, inside 340×673.

#### rest

- **page**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **main**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **brandRow**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **brand**: box: 118,24 104×24 | 118.42,24 103.14×24; width: 104px | 103.141px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **logo**: tag: div | span; box: 118,24 24×24 | 118.42,24 24×24
- **logoIcon**: box: 122,28 16×16 | 122.42,28 16×16
- **center**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **column**: box: 24,126.38 292×460.25 | 24,140.38 292×432.25; height: 460.25px | 432.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **form**: box: 24,126.38 292×460.25 | 24,140.38 292×432.25; height: 460.25px | 432.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **fieldGroup**: box: 24,126.38 292×460.25 | 24,140.38 292×432.25; height: 460.25px | 432.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **intro**: box: 24,126.38 292×76 | 24,140.38 292×56; height: 76px | 56px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **title**: box: 42,126.38 256×32 | 44,140.38 252×32; width: 256px | 252px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **lead**: box: 24,162.38 292×40 | 24.47,176.38 291.05×20; width: 292px | 291.047px; height: 40px | 20px
- **emailField**: box: 24,230.38 292×67.25 | 24,224.38 292×67.25; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **emailLabel**: box: 24,230.38 292×19.25 | 24,224.38 292×19.25; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 24,261.63 292×36 | 24,255.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 24,325.63 292×68 | 24,319.63 292×68; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **labelRow**: box: 24,325.63 292×20 | 24,319.63 292×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **passwordLabel**: box: 24,326 68×19.25 | 24,320 61.47×19.25; width: 68px | 61.4688px; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 163,325.63 153×20 | 172.81,319.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 71px | 0px 0px 0px 79.3438px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **password**: box: 24,357.63 292×36 | 24,351.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 24,421.63 292×36 | 24,415.63 292×32; height: 36px | 32px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **login**: box: 24,421.63 292×36 | 24,415.63 292×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 24,477.63 292×20 | 24,467.63 292×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(255, 255, 255) | rgb(161, 161, 161)
- **separatorLine**: box: 24,487.63 292×1 | 24,477.13 87.41×1; position: absolute | static; width: 292px | 87.4062px; color: rgb(255, 255, 255) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 109,477.63 122×20 | 119.41,467.63 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 85px | 0px; background-color: rgb(10, 10, 10) | transparent; text-align: start | center
- **githubField**: box: 24,517.63 292×69 | 24,507.63 292×65; height: 69px | 65px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **github**: box: 24,517.63 292×36 | 24,507.63 292×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 98,527.63 16×16 | 102.73,515.63 16×16; color: rgb(255, 255, 255) | rgb(250, 250, 250); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px
- **signupText**: box: 24,565.63 292×21 | 24,551.63 292×21; text-wrap: wrap | balance
- **signup**: box: 226,566.63 48×18 | 221.53,553.63 47.48×16; text-wrap: wrap | balance
- **cover**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **coverImage**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **status**: only on the right

- shadcn: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":24,"y":126.375,"width":292,"height":460.25}}}`
- after: `{"wheel":{"before":{"block":0,"page":1343},"after":{"block":0,"page":1583},"formBox":{"x":49,"y":198.5625,"width":292,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- **email**: box: 24,261.63 292×36 | 24,255.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### emptySubmit

Focus: input#email[email] on both.

- **email**: box: 24,261.63 292×36 | 24,255.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

- shadcn: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/view/new-york-v4/login-02"}`
- after: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- **email**: box: 24,261.63 292×36 | 24,255.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- **password**: box: 24,357.63 292×36 | 24,351.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

#### submitted

Focus: left the block | input#password[password].

- **column**: box: 24,126.38 292×460.25 | 24,114.38 292×484.25; height: 460.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **form**: box: 24,126.38 292×460.25 | 24,114.38 292×484.25; height: 460.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **fieldGroup**: box: 24,126.38 292×460.25 | 24,114.38 292×484.25; height: 460.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **intro**: box: 24,126.38 292×76 | 24,114.38 292×56; height: 76px | 56px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **title**: box: 42,126.38 256×32 | 44,114.38 252×32; width: 256px | 252px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **lead**: box: 24,162.38 292×40 | 24.47,150.38 291.05×20; width: 292px | 291.047px; height: 40px | 20px
- **emailField**: box: 24,230.38 292×67.25 | 24,198.38 292×67.25; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **emailLabel**: box: 24,230.38 292×19.25 | 24,198.38 292×19.25; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 24,261.63 292×36 | 24,229.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 24,325.63 292×68 | 24,293.63 292×68; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **labelRow**: box: 24,325.63 292×20 | 24,293.63 292×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **passwordLabel**: box: 24,326 68×19.25 | 24,294 61.47×19.25; width: 68px | 61.4688px; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 163,325.63 153×20 | 172.81,293.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 71px | 0px 0px 0px 79.3438px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **password**: box: 24,357.63 292×36 | 24,325.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 24,421.63 292×36 | 24,389.63 292×84; height: 36px | 84px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **login**: box: 24,421.63 292×36 | 24,389.63 292×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 24,477.63 292×20 | 24,493.63 292×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(255, 255, 255) | rgb(161, 161, 161)
- **separatorLine**: box: 24,487.63 292×1 | 24,503.13 87.41×1; position: absolute | static; width: 292px | 87.4062px; color: rgb(255, 255, 255) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 109,477.63 122×20 | 119.41,493.63 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 85px | 0px; background-color: rgb(10, 10, 10) | transparent; text-align: start | center
- **githubField**: box: 24,517.63 292×69 | 24,533.63 292×65; height: 69px | 65px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **github**: box: 24,517.63 292×36 | 24,533.63 292×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 98,527.63 16×16 | 102.73,541.63 16×16; color: rgb(255, 255, 255) | rgb(250, 250, 250); text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px
- **signupText**: box: 24,565.63 292×21 | 24,577.63 292×21; text-wrap: wrap | balance
- **signup**: box: 226,566.63 48×18 | 221.53,579.63 47.48×16; text-wrap: wrap | balance

- shadcn: `{"navigated":true,"urlAfter":"/view/new-york-v4/login-02","requests":[{"method":"GET","url":"/view/new-york-v4/login-02","frame":"main","navigation":true}],"status":null,"fieldValues":{"email":"","passwordLength":0},"focus":"left the block"}`
- after: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

- shadcn: `{"hover":{"login":{"color":"lab(7.78201 -0.0000149012 0)","background-color":"oklab(0.921998 -0.00000908971 0.0000215769 / 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"},"github":{"color":"lab(98.26 0 0)","background-color":"oklab(0.999998 -0.00000980496 0.0000234246 / 0.075)","text-decoration-line":"none","cursor":"default","opacity":"1"},"signup":{"color":"lab(90.952 0 -0.0000119209)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"rgb(255, 255, 255)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"rgb(255, 255, 255)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`
- after: `{"hover":{"login":{"color":"oklch(0.205 0 0)","background-color":"oklab(0.922 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.556 0 0 / 0.5)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.922 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- **column**: box: 24,126.38 292×460.25 | 24,114.38 292×484.25; height: 460.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **form**: box: 24,126.38 292×460.25 | 24,114.38 292×484.25; height: 460.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **fieldGroup**: box: 24,126.38 292×460.25 | 24,114.38 292×484.25; height: 460.25px | 484.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **intro**: box: 24,126.38 292×76 | 24,114.38 292×56; height: 76px | 56px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **title**: box: 42,126.38 256×32 | 44,114.38 252×32; width: 256px | 252px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **lead**: box: 24,162.38 292×40 | 24.47,150.38 291.05×20; width: 292px | 291.047px; height: 40px | 20px
- **emailField**: box: 24,230.38 292×67.25 | 24,198.38 292×67.25; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **emailLabel**: box: 24,230.38 292×19.25 | 24,198.38 292×19.25; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 24,261.63 292×36 | 24,229.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 24,325.63 292×68 | 24,293.63 292×68; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **labelRow**: box: 24,325.63 292×20 | 24,293.63 292×20; gap: normal | normal 8px; flex-wrap: nowrap | wrap; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **passwordLabel**: box: 24,326 68×19.25 | 24,294 61.47×19.25; width: 68px | 61.4688px; color: rgb(255, 255, 255) | rgb(250, 250, 250); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 163,325.63 153×20 | 172.81,293.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 71px | 0px 0px 0px 79.3438px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **password**: box: 24,357.63 292×36 | 24,325.63 292×36; padding: 4px 12px | 4px 10px; color: rgb(255, 255, 255) | rgb(250, 250, 250); background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 24,421.63 292×36 | 24,389.63 292×84; height: 36px | 84px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **login**: box: 24,421.63 292×36 | 24,389.63 292×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **separator**: box: 24,477.63 292×20 | 24,493.63 292×20; display: block | flex; position: relative | static; gap: normal | 8px; align-items: normal | center; color: rgb(255, 255, 255) | rgb(161, 161, 161)
- **separatorLine**: box: 24,487.63 292×1 | 24,503.13 87.41×1; position: absolute | static; width: 292px | 87.4062px; color: rgb(255, 255, 255) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 109,477.63 122×20 | 119.41,493.63 101.17×20; position: relative | static; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 85px | 0px; background-color: rgb(10, 10, 10) | transparent; text-align: start | center
- **githubField**: box: 24,517.63 292×69 | 24,533.63 292×65; height: 69px | 65px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **github**: box: 24,517.63 292×36 | 24,533.63 292×32; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.07) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **githubIcon**: box: 98,527.63 16×16 | 102.73,541.63 16×16; text-wrap: nowrap | wrap; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px
- **signupText**: box: 24,565.63 292×21 | 24,577.63 292×21; text-wrap: wrap | balance
- **signup**: box: 226,566.63 48×18 | 221.53,579.63 47.48×16; text-wrap: wrap | balance

- shadcn: `{"click":{"requests":[],"status":null,"focus":"button[button] \"Login with GitHub\""}}`
- after: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- **login**: box: 24,421.63 292×36 | 24,415.63 292×32; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px; text-wrap: nowrap | wrap; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

## RemixCN before against after: what this PR changed

### before standalone-desktop-light | after standalone-desktop-light

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

#### rest

- **cover**: display: flex | block; position: static | relative; align-items: center | normal; justify-content: center | normal; color: rgb(110, 111, 111) | rgb(10, 10, 10)
- **coverImage**: tag: svg | img; box: 928,368 64×64 | 640,0 640×800; position: static | absolute; width: 64px | 640px; height: 64px | 800px; color: rgb(110, 111, 111) | rgb(10, 10, 10); object-fit: fill | cover; fill: none | rgb(0, 0, 0); stroke: rgb(110, 111, 111) | none

Behavior, the same on both: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":160,"y":203.875,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- No style or box differs.

#### emptySubmit

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- No style or box differs.

#### submitted

Focus: input#password[password] on both.

- No style or box differs.

Behavior, the same on both: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

Behavior, the same on both: `{"hover":{"login":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.205 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.145 0 0)","background-color":"oklch(0.97 0 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.205 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- No style or box differs.

Behavior, the same on both: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- No style or box differs.

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### before standalone-desktop-dark | after standalone-desktop-dark

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

#### rest

- **cover**: display: flex | block; position: static | relative; align-items: center | normal; justify-content: center | normal; color: rgb(161, 161, 161) | rgb(250, 250, 250)
- **coverImage**: tag: svg | img; box: 928,368 64×64 | 640,0 640×800; position: static | absolute; width: 64px | 640px; height: 64px | 800px; color: rgb(161, 161, 161) | rgb(250, 250, 250); filter: none | brightness(0.2) grayscale(1); object-fit: fill | cover; fill: none | rgb(0, 0, 0); stroke: rgb(161, 161, 161) | none

Behavior, the same on both: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":160,"y":203.875,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- No style or box differs.

#### emptySubmit

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- No style or box differs.

#### submitted

Focus: input#password[password] on both.

- No style or box differs.

Behavior, the same on both: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

Behavior, the same on both: `{"hover":{"login":{"color":"oklch(0.205 0 0)","background-color":"oklab(0.922 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.556 0 0 / 0.5)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.922 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- No style or box differs.

Behavior, the same on both: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- No style or box differs.

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### before standalone-tablet-light | after standalone-tablet-light

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

#### rest

- **cover**: position: static | relative; align-items: center | normal; justify-content: center | normal; color: rgb(110, 111, 111) | rgb(10, 10, 10)
- **coverImage**: tag: svg | img; display: inline | block; position: static | absolute; width: 64px | 100%; height: 64px | 100%; color: rgb(110, 111, 111) | rgb(10, 10, 10); object-fit: fill | cover; fill: none | rgb(0, 0, 0); stroke: rgb(110, 111, 111) | none

Behavior, the same on both: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":224,"y":315.875,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- No style or box differs.

#### emptySubmit

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- No style or box differs.

#### submitted

Focus: input#password[password] on both.

- No style or box differs.

Behavior, the same on both: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

Behavior, the same on both: `{"hover":{"login":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.205 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.145 0 0)","background-color":"oklch(0.97 0 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.205 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- No style or box differs.

Behavior, the same on both: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- No style or box differs.

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### before standalone-tablet-dark | after standalone-tablet-dark

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

#### rest

- **cover**: position: static | relative; align-items: center | normal; justify-content: center | normal; color: rgb(161, 161, 161) | rgb(250, 250, 250)
- **coverImage**: tag: svg | img; display: inline | block; position: static | absolute; width: 64px | 100%; height: 64px | 100%; color: rgb(161, 161, 161) | rgb(250, 250, 250); filter: none | brightness(0.2) grayscale(1); object-fit: fill | cover; fill: none | rgb(0, 0, 0); stroke: rgb(161, 161, 161) | none

Behavior, the same on both: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":224,"y":315.875,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- No style or box differs.

#### emptySubmit

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- No style or box differs.

#### submitted

Focus: input#password[password] on both.

- No style or box differs.

Behavior, the same on both: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

Behavior, the same on both: `{"hover":{"login":{"color":"oklch(0.205 0 0)","background-color":"oklab(0.922 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.556 0 0 / 0.5)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.922 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- No style or box differs.

Behavior, the same on both: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- No style or box differs.

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### before standalone-phone-light | after standalone-phone-light

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

#### rest

- **cover**: position: static | relative; align-items: center | normal; justify-content: center | normal; color: rgb(110, 111, 111) | rgb(10, 10, 10)
- **coverImage**: tag: svg | img; display: inline | block; position: static | absolute; width: 64px | 100%; height: 64px | 100%; color: rgb(110, 111, 111) | rgb(10, 10, 10); object-fit: fill | cover; fill: none | rgb(0, 0, 0); stroke: rgb(110, 111, 111) | none

Behavior, the same on both: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":35,"y":225.875,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- No style or box differs.

#### emptySubmit

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- No style or box differs.

#### submitted

Focus: input#password[password] on both.

- No style or box differs.

Behavior, the same on both: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

Behavior, the same on both: `{"hover":{"login":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.205 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.145 0 0)","background-color":"oklch(0.97 0 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.205 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- No style or box differs.

Behavior, the same on both: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- No style or box differs.

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### before standalone-phone-dark | after standalone-phone-dark

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

#### rest

- **cover**: position: static | relative; align-items: center | normal; justify-content: center | normal; color: rgb(161, 161, 161) | rgb(250, 250, 250)
- **coverImage**: tag: svg | img; display: inline | block; position: static | absolute; width: 64px | 100%; height: 64px | 100%; color: rgb(161, 161, 161) | rgb(250, 250, 250); filter: none | brightness(0.2) grayscale(1); object-fit: fill | cover; fill: none | rgb(0, 0, 0); stroke: rgb(161, 161, 161) | none

Behavior, the same on both: `{"wheel":{"before":{"block":0,"page":0},"after":{"block":0,"page":0},"formBox":{"x":35,"y":225.875,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- No style or box differs.

#### emptySubmit

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- No style or box differs.

#### submitted

Focus: input#password[password] on both.

- No style or box differs.

Behavior, the same on both: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

Behavior, the same on both: `{"hover":{"login":{"color":"oklch(0.205 0 0)","background-color":"oklab(0.922 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.556 0 0 / 0.5)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.922 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- No style or box differs.

Behavior, the same on both: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- No style or box differs.

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### before gallery-desktop-light | after gallery-desktop-light

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

Frame: left 41,79.796875 1186×930 | right 41,79.796875 1186×930, inside 1186×930.

#### rest

- **cover**: display: flex | block; position: static | relative; align-items: center | normal; justify-content: center | normal; color: rgb(110, 111, 111) | rgb(10, 10, 10)
- **coverImage**: tag: svg | img; box: 857.5,433 64×64 | 593,0 593×930; position: static | absolute; width: 64px | 593px; height: 64px | 930px; color: rgb(110, 111, 111) | rgb(10, 10, 10); object-fit: fill | cover; fill: none | rgb(0, 0, 0); stroke: rgb(110, 111, 111) | none

Behavior, the same on both: `{"wheel":{"before":{"block":0,"page":1597},"after":{"block":0,"page":1837},"formBox":{"x":177.5,"y":348.671875,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- No style or box differs.

#### emptySubmit

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- No style or box differs.

#### submitted

Focus: input#password[password] on both.

- No style or box differs.

Behavior, the same on both: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

Behavior, the same on both: `{"hover":{"login":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.205 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.145 0 0)","background-color":"oklch(0.97 0 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.205 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- No style or box differs.

Behavior, the same on both: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- No style or box differs.

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### before gallery-desktop-dark | after gallery-desktop-dark

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

Frame: left 41,79.796875 1186×930 | right 41,79.796875 1186×930, inside 1186×930.

#### rest

- **cover**: display: flex | block; position: static | relative; align-items: center | normal; justify-content: center | normal; color: rgb(161, 161, 161) | rgb(250, 250, 250)
- **coverImage**: tag: svg | img; box: 857.5,433 64×64 | 593,0 593×930; position: static | absolute; width: 64px | 593px; height: 64px | 930px; color: rgb(161, 161, 161) | rgb(250, 250, 250); filter: none | brightness(0.2) grayscale(1); object-fit: fill | cover; fill: none | rgb(0, 0, 0); stroke: rgb(161, 161, 161) | none

Behavior, the same on both: `{"wheel":{"before":{"block":0,"page":1597},"after":{"block":0,"page":1837},"formBox":{"x":177.5,"y":348.671875,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- No style or box differs.

#### emptySubmit

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- No style or box differs.

#### submitted

Focus: input#password[password] on both.

- No style or box differs.

Behavior, the same on both: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

Behavior, the same on both: `{"hover":{"login":{"color":"oklch(0.205 0 0)","background-color":"oklab(0.922 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.556 0 0 / 0.5)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.922 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- No style or box differs.

Behavior, the same on both: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- No style or box differs.

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### before gallery-tablet-light | after gallery-tablet-light

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

Frame: left 25,80.1875 718×817.1875 | right 25,80.1875 718×817.1875, inside 718×817.

#### rest

- **cover**: position: static | relative; align-items: center | normal; justify-content: center | normal; color: rgb(110, 111, 111) | rgb(10, 10, 10)
- **coverImage**: tag: svg | img; display: inline | block; position: static | absolute; width: 64px | 100%; height: 64px | 100%; color: rgb(110, 111, 111) | rgb(10, 10, 10); object-fit: fill | cover; fill: none | rgb(0, 0, 0); stroke: rgb(110, 111, 111) | none

Behavior, the same on both: `{"wheel":{"before":{"block":0,"page":1974},"after":{"block":0,"page":2214},"formBox":{"x":224,"y":-201.4375,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- No style or box differs.

#### emptySubmit

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- No style or box differs.

#### submitted

Focus: input#password[password] on both.

- No style or box differs.

Behavior, the same on both: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

Behavior, the same on both: `{"hover":{"login":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.205 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.145 0 0)","background-color":"oklch(0.97 0 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.205 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- No style or box differs.

Behavior, the same on both: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- No style or box differs.

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### before gallery-tablet-dark | after gallery-tablet-dark

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

Frame: left 25,80.1875 718×817.1875 | right 25,80.1875 718×817.1875, inside 718×817.

#### rest

- **cover**: position: static | relative; align-items: center | normal; justify-content: center | normal; color: rgb(161, 161, 161) | rgb(250, 250, 250)
- **coverImage**: tag: svg | img; display: inline | block; position: static | absolute; width: 64px | 100%; height: 64px | 100%; color: rgb(161, 161, 161) | rgb(250, 250, 250); filter: none | brightness(0.2) grayscale(1); object-fit: fill | cover; fill: none | rgb(0, 0, 0); stroke: rgb(161, 161, 161) | none

Behavior, the same on both: `{"wheel":{"before":{"block":0,"page":1974},"after":{"block":0,"page":2214},"formBox":{"x":224,"y":-201.4375,"width":320,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- No style or box differs.

#### emptySubmit

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- No style or box differs.

#### submitted

Focus: input#password[password] on both.

- No style or box differs.

Behavior, the same on both: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

Behavior, the same on both: `{"hover":{"login":{"color":"oklch(0.205 0 0)","background-color":"oklab(0.922 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.556 0 0 / 0.5)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.922 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- No style or box differs.

Behavior, the same on both: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- No style or box differs.

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### before gallery-phone-light | after gallery-phone-light

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

Frame: left 25,80.1875 340×673.1875 | right 25,80.1875 340×673.1875, inside 340×673.

#### rest

- **cover**: position: static | relative; align-items: center | normal; justify-content: center | normal; color: rgb(110, 111, 111) | rgb(10, 10, 10)
- **coverImage**: tag: svg | img; display: inline | block; position: static | absolute; width: 64px | 100%; height: 64px | 100%; color: rgb(110, 111, 111) | rgb(10, 10, 10); object-fit: fill | cover; fill: none | rgb(0, 0, 0); stroke: rgb(110, 111, 111) | none

Behavior, the same on both: `{"wheel":{"before":{"block":0,"page":1343},"after":{"block":0,"page":1583},"formBox":{"x":49,"y":198.5625,"width":292,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- No style or box differs.

#### emptySubmit

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- No style or box differs.

#### submitted

Focus: input#password[password] on both.

- No style or box differs.

Behavior, the same on both: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

Behavior, the same on both: `{"hover":{"login":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.205 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.145 0 0)","background-color":"oklch(0.97 0 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.205 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.145 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- No style or box differs.

Behavior, the same on both: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- No style or box differs.

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`

### before gallery-phone-dark | after gallery-phone-dark

Focus order, the same on both: a[] "Acme Inc." → input#email[email] → a[] "Forgot your password?" → input#password[password] → button[submit] "Login" → button[button] "Login with GitHub" → a[] "Sign up" → left the block.

Frame: left 25,80.1875 340×673.1875 | right 25,80.1875 340×673.1875, inside 340×673.

#### rest

- **cover**: position: static | relative; align-items: center | normal; justify-content: center | normal; color: rgb(161, 161, 161) | rgb(250, 250, 250)
- **coverImage**: tag: svg | img; display: inline | block; position: static | absolute; width: 64px | 100%; height: 64px | 100%; color: rgb(161, 161, 161) | rgb(250, 250, 250); filter: none | brightness(0.2) grayscale(1); object-fit: fill | cover; fill: none | rgb(0, 0, 0); stroke: rgb(161, 161, 161) | none

Behavior, the same on both: `{"wheel":{"before":{"block":0,"page":1343},"after":{"block":0,"page":1583},"formBox":{"x":49,"y":198.5625,"width":292,"height":432.25}}}`

#### emailFocus

Focus: input#email[email] on both.

- No style or box differs.

#### emptySubmit

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please fill out this field."},"focus":"input#email[email]","requests":[],"url":"/blocks/view/login-02/"}`

#### badEmail

Focus: input#email[email] on both.

- No style or box differs.

Behavior, the same on both: `{"validity":{"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"message":"Please include an '@' in the email address. 'ada' is missing an '@'."},"focus":"input#email[email]","requests":[]}`

#### filled

Focus: input#password[password] on both.

- No style or box differs.

#### submitted

Focus: input#password[password] on both.

- No style or box differs.

Behavior, the same on both: `{"navigated":false,"urlAfter":"/blocks/view/login-02/","requests":[],"status":"Demo: nothing was sent. Your app would sign in ada@example.com here.","fieldValues":{"email":"ada@example.com","passwordLength":13},"focus":"input#password[password]"}`

#### hover

Focus: left the block on both.

- No style or box differs.

Behavior, the same on both: `{"hover":{"login":{"color":"oklch(0.205 0 0)","background-color":"oklab(0.922 0 0 / 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"github":{"color":"oklch(0.985 0 0)","background-color":"oklab(0.556 0 0 / 0.5)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"signup":{"color":"oklch(0.922 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"},"logo":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"none","cursor":"pointer","opacity":"1"},"forgot":{"color":"oklch(0.985 0 0)","background-color":"rgba(0, 0, 0, 0)","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}}}`

#### github

Focus: button[button] "Login with GitHub" on both.

- No style or box differs.

Behavior, the same on both: `{"click":{"requests":[],"status":"Demo: nothing was sent. Your app would continue with GitHub here.","focus":"button[button] \"Login with GitHub\""}}`

#### loginFocus

Focus: button[submit] "Login" on both.

- No style or box differs.

Behavior, the same on both: `{"focus":"button[submit] \"Login\""}`
