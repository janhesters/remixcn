# Login 03: shadcn against RemixCN before (6e2e23f) and after (0cefd49)

Chromium 156.0.8078.4. Each difference reads `shadcn | RemixCN after`. Colors as painted sRGB; font families left out. A state lists only what differs from its rest state's list. The before build differs from the after build only where the section **Before → after** says so.

## standalone-desktop-light

Focus order, the same on both: a "Acme Inc." → button[button] "Login with Apple" → button[button] "Login with Google" → input#email[email] → a "Forgot your password?" → input#password[password] → button[submit] "Login" → a "Sign up" → a "Terms of Service" → a "Privacy Policy" → left the block.

### rest

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

- **page**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **column**: box: 448,75.88 384×648.25 | 448,95.88 384×608.25; height: 648.25px | 608.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **brand**: box: 588,75.88 104×24 | 588.42,95.88 103.14×24; width: 104px | 103.141px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **logo**: tag: div | span; box: 588,75.88 24×24 | 588.42,95.88 24×24; background-color: rgb(0, 0, 0) | rgb(23, 23, 23)
- **logoIcon**: box: 592,79.88 16×16 | 592.42,99.88 16×16
- **root**: box: 448,123.88 384×600.25 | 448,143.88 384×560.25; height: 600.25px | 560.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **card**: box: 448,123.88 384×534.25 | 448,143.88 384×494.25; height: 534.25px | 494.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; row-gap: 24px | 16px; column-gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 449,148.88 382×56 | 449,160.88 382×52; height: 56px | 52px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; row-gap: 8px | 4px; column-gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 473,148.88 334×28 | 465,160.88 350×28; width: 334px | 350px; font-weight: 600 | 500; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **description**: box: 473,184.88 334×20 | 465,192.88 350×20; width: 334px | 350px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **content**: box: 449,228.88 382×404.25 | 449,228.88 382×392.25; height: 404.25px | 392.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 473,228.88 334×404.25 | 465,228.88 350×392.25; width: 334px | 350px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 473,228.88 334×404.25 | 465,228.88 350×392.25; width: 334px | 350px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **providers**: box: 473,228.88 334×84 | 465,228.88 350×76; width: 334px | 350px; height: 84px | 76px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **apple**: box: 473,228.88 334×36 | 465,228.88 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **appleIcon**: box: 571,238.88 16×16 | 577.02,236.88 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px; paths: <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"></path>
- **google**: box: 473,276.88 334×36 | 465,272.88 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **googleIcon**: box: 566,286.88 16×16 | 571.95,280.88 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px; paths: <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"></path>
- **separator**: box: 473,332.88 334×20 | 465,324.88 350×20; display: block | flex; width: 334px | 350px; gap: normal | 8px; row-gap: normal | 8px; column-gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 473,342.88 334×1 | 465,334.38 116.41×1; width: 334px | 116.406px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 579,332.88 122×20 | 589.41,324.88 101.17×20; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 106px | 0px; text-align: start | center; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent
- **emailField**: box: 473,372.88 334×67.25 | 465,364.88 350×67.25; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 473,372.88 334×19.25 | 465,364.88 350×19.25; width: 334px | 350px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 473,404.13 334×36 | 465,396.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **passwordRow**: box: 473,468.13 334×20 | 465,460.13 350×20; width: 334px | 350px; gap: normal | normal 8px; column-gap: normal | 8px; flex-wrap: nowrap | wrap; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 473,468.5 68×19.25 | 465,460.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 654,468.13 153×20 | 671.81,460.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 113px | 0px 0px 0px 137.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 473,500.13 334×36 | 465,492.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **login**: box: 473,564.13 334×36 | 465,556.13 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **signUpLine**: box: 473,612.13 334×21 | 465,600.13 350×21; width: 334px | 350px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **signUp**: box: 696,613.13 48×18 | 691.53,602.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **terms**: box: 448,682.13 384×42 | 448,662.13 384×42; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **termsLink**: box: 552,683.13 241×39 | 556.09,664.13 228.91×37; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **privacyLink**: box: 633,704.13 92×18 | 633.92,685.13 86.09×16; color: rgb(115, 115, 115) | rgb(110, 111, 111)

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### logoFocus

Behavior, shadcn: focus on a "Acme Inc."; email invalid; requests: none.

Behavior, RemixCN: focus on a "Acme Inc."; email invalid; requests: none.

- **brand**: outline: rgba(161, 161, 161, 0.5) auto 1px | rgb(115, 115, 115) solid 2px; outline-offset: 1px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### appleFocus

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none.

- **apple**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emailFocus

Behavior, shadcn: focus on input#email[email]; email invalid; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid; requests: none.

- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emptySubmit

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### badEmail

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### filled

Behavior, shadcn: focus on input#password[password]; email valid; requests: none.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none.

- **password**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### submitted

Behavior, shadcn: focus on body; email invalid; requests: GET document https://ui.shadcn.com/view/new-york-v4/login-03?.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none; status: Demo: nothing was sent. Your app would sign in ada@example.com here..

- **column**: box: 448,75.88 384×648.25 | 448,69.88 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 588,75.88 104×24 | 588.42,69.88 103.14×24
- **logo**: box: 588,75.88 24×24 | 588.42,69.88 24×24
- **logoIcon**: box: 592,79.88 16×16 | 592.42,73.88 16×16
- **root**: box: 448,123.88 384×600.25 | 448,117.88 384×612.25; height: 600.25px | 612.25px
- **card**: box: 448,123.88 384×534.25 | 448,117.88 384×546.25; height: 534.25px | 546.25px
- **header**: box: 449,148.88 382×56 | 449,134.88 382×52
- **title**: box: 473,148.88 334×28 | 465,134.88 350×28
- **description**: box: 473,184.88 334×20 | 465,166.88 350×20
- **content**: box: 449,228.88 382×404.25 | 449,202.88 382×444.25; height: 404.25px | 444.25px
- **form**: box: 473,228.88 334×404.25 | 465,202.88 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 473,228.88 334×404.25 | 465,202.88 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 473,228.88 334×84 | 465,202.88 350×76
- **apple**: box: 473,228.88 334×36 | 465,202.88 350×32
- **appleIcon**: box: 571,238.88 16×16 | 577.02,210.88 16×16
- **google**: box: 473,276.88 334×36 | 465,246.88 350×32
- **googleIcon**: box: 566,286.88 16×16 | 571.95,254.88 16×16
- **separator**: box: 473,332.88 334×20 | 465,298.88 350×20
- **separatorLine**: box: 473,342.88 334×1 | 465,308.38 116.41×1
- **separatorText**: box: 579,332.88 122×20 | 589.41,298.88 101.17×20
- **emailField**: box: 473,372.88 334×67.25 | 465,338.88 350×67.25
- **emailLabel**: box: 473,372.88 334×19.25 | 465,338.88 350×19.25
- **email**: box: 473,404.13 334×36 | 465,370.13 350×36
- **passwordRow**: box: 473,468.13 334×20 | 465,434.13 350×20
- **passwordLabel**: box: 473,468.5 68×19.25 | 465,434.5 61.47×19.25
- **forgot**: box: 654,468.13 153×20 | 671.81,434.13 143.19×20
- **password**: box: 473,500.13 334×36 | 465,466.13 350×36; border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px
- **login**: box: 473,564.13 334×36 | 465,530.13 350×32
- **signUpLine**: box: 473,612.13 334×21 | 465,626.13 350×21
- **signUp**: box: 696,613.13 48×18 | 691.53,628.13 47.48×16
- **terms**: box: 448,682.13 384×42 | 448,688.13 384×42
- **termsLink**: box: 552,683.13 241×39 | 556.09,690.13 228.91×37
- **privacyLink**: box: 633,704.13 92×18 | 633.92,711.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### hover

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### apple

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Apple here..

- **column**: box: 448,75.88 384×648.25 | 448,69.88 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 588,75.88 104×24 | 588.42,69.88 103.14×24
- **logo**: box: 588,75.88 24×24 | 588.42,69.88 24×24
- **logoIcon**: box: 592,79.88 16×16 | 592.42,73.88 16×16
- **root**: box: 448,123.88 384×600.25 | 448,117.88 384×612.25; height: 600.25px | 612.25px
- **card**: box: 448,123.88 384×534.25 | 448,117.88 384×546.25; height: 534.25px | 546.25px
- **header**: box: 449,148.88 382×56 | 449,134.88 382×52
- **title**: box: 473,148.88 334×28 | 465,134.88 350×28
- **description**: box: 473,184.88 334×20 | 465,166.88 350×20
- **content**: box: 449,228.88 382×404.25 | 449,202.88 382×444.25; height: 404.25px | 444.25px
- **form**: box: 473,228.88 334×404.25 | 465,202.88 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 473,228.88 334×404.25 | 465,202.88 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 473,228.88 334×84 | 465,202.88 350×76
- **apple**: box: 473,228.88 334×36 | 465,202.88 350×32; color: rgb(23, 23, 23) | rgb(10, 10, 10); background-color: rgb(245, 245, 245) | rgb(255, 255, 255)
- **appleIcon**: box: 571,238.88 16×16 | 577.02,210.88 16×16; color: rgb(23, 23, 23) | rgb(10, 10, 10)
- **google**: box: 473,276.88 334×36 | 465,246.88 350×32
- **googleIcon**: box: 566,286.88 16×16 | 571.95,254.88 16×16
- **separator**: box: 473,332.88 334×20 | 465,298.88 350×20
- **separatorLine**: box: 473,342.88 334×1 | 465,308.38 116.41×1
- **separatorText**: box: 579,332.88 122×20 | 589.41,298.88 101.17×20
- **emailField**: box: 473,372.88 334×67.25 | 465,338.88 350×67.25
- **emailLabel**: box: 473,372.88 334×19.25 | 465,338.88 350×19.25
- **email**: box: 473,404.13 334×36 | 465,370.13 350×36
- **passwordRow**: box: 473,468.13 334×20 | 465,434.13 350×20
- **passwordLabel**: box: 473,468.5 68×19.25 | 465,434.5 61.47×19.25
- **forgot**: box: 654,468.13 153×20 | 671.81,434.13 143.19×20
- **password**: box: 473,500.13 334×36 | 465,466.13 350×36
- **login**: box: 473,564.13 334×36 | 465,530.13 350×32
- **signUpLine**: box: 473,612.13 334×21 | 465,626.13 350×21
- **signUp**: box: 696,613.13 48×18 | 691.53,628.13 47.48×16
- **terms**: box: 448,682.13 384×42 | 448,688.13 384×42
- **termsLink**: box: 552,683.13 241×39 | 556.09,690.13 228.91×37
- **privacyLink**: box: 633,704.13 92×18 | 633.92,711.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### google

Behavior, shadcn: focus on button[button] "Login with Google"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Google"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Google here..

- **column**: box: 448,75.88 384×648.25 | 448,69.88 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 588,75.88 104×24 | 588.42,69.88 103.14×24
- **logo**: box: 588,75.88 24×24 | 588.42,69.88 24×24
- **logoIcon**: box: 592,79.88 16×16 | 592.42,73.88 16×16
- **root**: box: 448,123.88 384×600.25 | 448,117.88 384×612.25; height: 600.25px | 612.25px
- **card**: box: 448,123.88 384×534.25 | 448,117.88 384×546.25; height: 534.25px | 546.25px
- **header**: box: 449,148.88 382×56 | 449,134.88 382×52
- **title**: box: 473,148.88 334×28 | 465,134.88 350×28
- **description**: box: 473,184.88 334×20 | 465,166.88 350×20
- **content**: box: 449,228.88 382×404.25 | 449,202.88 382×444.25; height: 404.25px | 444.25px
- **form**: box: 473,228.88 334×404.25 | 465,202.88 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 473,228.88 334×404.25 | 465,202.88 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 473,228.88 334×84 | 465,202.88 350×76
- **apple**: box: 473,228.88 334×36 | 465,202.88 350×32
- **appleIcon**: box: 571,238.88 16×16 | 577.02,210.88 16×16
- **google**: box: 473,276.88 334×36 | 465,246.88 350×32; color: rgb(23, 23, 23) | rgb(10, 10, 10); background-color: rgb(245, 245, 245) | rgb(255, 255, 255)
- **googleIcon**: box: 566,286.88 16×16 | 571.95,254.88 16×16; color: rgb(23, 23, 23) | rgb(10, 10, 10)
- **separator**: box: 473,332.88 334×20 | 465,298.88 350×20
- **separatorLine**: box: 473,342.88 334×1 | 465,308.38 116.41×1
- **separatorText**: box: 579,332.88 122×20 | 589.41,298.88 101.17×20
- **emailField**: box: 473,372.88 334×67.25 | 465,338.88 350×67.25
- **emailLabel**: box: 473,372.88 334×19.25 | 465,338.88 350×19.25
- **email**: box: 473,404.13 334×36 | 465,370.13 350×36
- **passwordRow**: box: 473,468.13 334×20 | 465,434.13 350×20
- **passwordLabel**: box: 473,468.5 68×19.25 | 465,434.5 61.47×19.25
- **forgot**: box: 654,468.13 153×20 | 671.81,434.13 143.19×20
- **password**: box: 473,500.13 334×36 | 465,466.13 350×36
- **login**: box: 473,564.13 334×36 | 465,530.13 350×32
- **signUpLine**: box: 473,612.13 334×21 | 465,626.13 350×21
- **signUp**: box: 696,613.13 48×18 | 691.53,628.13 47.48×16
- **terms**: box: 448,682.13 384×42 | 448,688.13 384×42
- **termsLink**: box: 552,683.13 241×39 | 556.09,690.13 228.91×37
- **privacyLink**: box: 633,704.13 92×18 | 633.92,711.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### loginFocus

Behavior, shadcn: focus on button[submit] "Login"; email invalid; requests: none.

Behavior, RemixCN: focus on button[submit] "Login"; email invalid; requests: none.

- **login**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### scrolled

Behavior, shadcn: focus on body; email invalid; requests: none; wheel: page 0→0.

Behavior, RemixCN: focus on body; email invalid; requests: none; wheel: page 0→0.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

## standalone-desktop-dark

Focus order, the same on both: a "Acme Inc." → button[button] "Login with Apple" → button[button] "Login with Google" → input#email[email] → a "Forgot your password?" → input#password[password] → button[submit] "Login" → a "Sign up" → a "Terms of Service" → a "Privacy Policy" → left the block.

### rest

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

- **page**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **column**: box: 448,75.88 384×648.25 | 448,95.88 384×608.25; height: 648.25px | 608.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **brand**: box: 588,75.88 104×24 | 588.42,95.88 103.14×24; width: 104px | 103.141px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **logo**: tag: div | span; box: 588,75.88 24×24 | 588.42,95.88 24×24
- **logoIcon**: box: 592,79.88 16×16 | 592.42,99.88 16×16
- **root**: box: 448,123.88 384×600.25 | 448,143.88 384×560.25; height: 600.25px | 560.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **card**: box: 448,123.88 384×534.25 | 448,143.88 384×494.25; height: 534.25px | 494.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; row-gap: 24px | 16px; column-gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; border-top: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-right: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-bottom: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-left: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 449,148.88 382×56 | 449,160.88 382×52; height: 56px | 52px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; row-gap: 8px | 4px; column-gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 473,148.88 334×28 | 465,160.88 350×28; width: 334px | 350px; font-weight: 600 | 500
- **description**: box: 473,184.88 334×20 | 465,192.88 350×20; width: 334px | 350px
- **content**: box: 449,228.88 382×404.25 | 449,228.88 382×392.25; height: 404.25px | 392.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px
- **form**: box: 473,228.88 334×404.25 | 465,228.88 350×392.25; width: 334px | 350px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **fieldGroup**: box: 473,228.88 334×404.25 | 465,228.88 350×392.25; width: 334px | 350px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **providers**: box: 473,228.88 334×84 | 465,228.88 350×76; width: 334px | 350px; height: 84px | 76px; font-size: 16px | 14px; line-height: 24px | 20px
- **apple**: box: 473,228.88 334×36 | 465,228.88 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **appleIcon**: box: 571,238.88 16×16 | 577.02,236.88 16×16; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px; paths: <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"></path>
- **google**: box: 473,276.88 334×36 | 465,272.88 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **googleIcon**: box: 566,286.88 16×16 | 571.95,280.88 16×16; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px; paths: <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"></path>
- **separator**: box: 473,332.88 334×20 | 465,324.88 350×20; display: block | flex; width: 334px | 350px; gap: normal | 8px; row-gap: normal | 8px; column-gap: normal | 8px; align-items: normal | center; color: rgb(250, 250, 250) | rgb(161, 161, 161)
- **separatorLine**: box: 473,342.88 334×1 | 465,334.38 116.41×1; width: 334px | 116.406px; color: rgb(250, 250, 250) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 579,332.88 122×20 | 589.41,324.88 101.17×20; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 106px | 0px; text-align: start | center; background-color: rgb(23, 23, 23) | transparent
- **emailField**: box: 473,372.88 334×67.25 | 465,364.88 350×67.25; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px
- **emailLabel**: box: 473,372.88 334×19.25 | 465,364.88 350×19.25; width: 334px | 350px; transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 473,404.13 334×36 | 465,396.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **passwordRow**: box: 473,468.13 334×20 | 465,460.13 350×20; width: 334px | 350px; gap: normal | normal 8px; column-gap: normal | 8px; flex-wrap: nowrap | wrap; font-size: 16px | 14px; line-height: 24px | 20px
- **passwordLabel**: box: 473,468.5 68×19.25 | 465,460.5 61.47×19.25; width: 68px | 61.4688px; transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 654,468.13 153×20 | 671.81,460.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 113px | 0px 0px 0px 137.344px
- **password**: box: 473,500.13 334×36 | 465,492.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **login**: box: 473,564.13 334×36 | 465,556.13 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **signUpLine**: box: 473,612.13 334×21 | 465,600.13 350×21; width: 334px | 350px
- **signUp**: box: 696,613.13 48×18 | 691.53,602.13 47.48×16
- **terms**: box: 448,682.13 384×42 | 448,662.13 384×42
- **termsLink**: box: 552,683.13 241×39 | 556.09,664.13 228.91×37
- **privacyLink**: box: 633,704.13 92×18 | 633.92,685.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### logoFocus

Behavior, shadcn: focus on a "Acme Inc."; email invalid; requests: none.

Behavior, RemixCN: focus on a "Acme Inc."; email invalid; requests: none.

- **brand**: outline: rgba(116, 116, 116, 0.5) auto 1px | rgb(115, 115, 115) solid 2px; outline-offset: 1px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### appleFocus

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none.

- **apple**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emailFocus

Behavior, shadcn: focus on input#email[email]; email invalid; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid; requests: none.

- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emptySubmit

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### badEmail

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### filled

Behavior, shadcn: focus on input#password[password]; email valid; requests: none.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none.

- **password**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### submitted

Behavior, shadcn: focus on body; email invalid; requests: GET document https://ui.shadcn.com/view/new-york-v4/login-03?.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none; status: Demo: nothing was sent. Your app would sign in ada@example.com here..

- **column**: box: 448,75.88 384×648.25 | 448,69.88 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 588,75.88 104×24 | 588.42,69.88 103.14×24
- **logo**: box: 588,75.88 24×24 | 588.42,69.88 24×24
- **logoIcon**: box: 592,79.88 16×16 | 592.42,73.88 16×16
- **root**: box: 448,123.88 384×600.25 | 448,117.88 384×612.25; height: 600.25px | 612.25px
- **card**: box: 448,123.88 384×534.25 | 448,117.88 384×546.25; height: 534.25px | 546.25px
- **header**: box: 449,148.88 382×56 | 449,134.88 382×52
- **title**: box: 473,148.88 334×28 | 465,134.88 350×28
- **description**: box: 473,184.88 334×20 | 465,166.88 350×20
- **content**: box: 449,228.88 382×404.25 | 449,202.88 382×444.25; height: 404.25px | 444.25px
- **form**: box: 473,228.88 334×404.25 | 465,202.88 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 473,228.88 334×404.25 | 465,202.88 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 473,228.88 334×84 | 465,202.88 350×76
- **apple**: box: 473,228.88 334×36 | 465,202.88 350×32
- **appleIcon**: box: 571,238.88 16×16 | 577.02,210.88 16×16
- **google**: box: 473,276.88 334×36 | 465,246.88 350×32
- **googleIcon**: box: 566,286.88 16×16 | 571.95,254.88 16×16
- **separator**: box: 473,332.88 334×20 | 465,298.88 350×20
- **separatorLine**: box: 473,342.88 334×1 | 465,308.38 116.41×1
- **separatorText**: box: 579,332.88 122×20 | 589.41,298.88 101.17×20
- **emailField**: box: 473,372.88 334×67.25 | 465,338.88 350×67.25
- **emailLabel**: box: 473,372.88 334×19.25 | 465,338.88 350×19.25
- **email**: box: 473,404.13 334×36 | 465,370.13 350×36
- **passwordRow**: box: 473,468.13 334×20 | 465,434.13 350×20
- **passwordLabel**: box: 473,468.5 68×19.25 | 465,434.5 61.47×19.25
- **forgot**: box: 654,468.13 153×20 | 671.81,434.13 143.19×20
- **password**: box: 473,500.13 334×36 | 465,466.13 350×36; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px
- **login**: box: 473,564.13 334×36 | 465,530.13 350×32
- **signUpLine**: box: 473,612.13 334×21 | 465,626.13 350×21
- **signUp**: box: 696,613.13 48×18 | 691.53,628.13 47.48×16
- **terms**: box: 448,682.13 384×42 | 448,688.13 384×42
- **termsLink**: box: 552,683.13 241×39 | 556.09,690.13 228.91×37
- **privacyLink**: box: 633,704.13 92×18 | 633.92,711.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### hover

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### apple

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Apple here..

- **column**: box: 448,75.88 384×648.25 | 448,69.88 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 588,75.88 104×24 | 588.42,69.88 103.14×24
- **logo**: box: 588,75.88 24×24 | 588.42,69.88 24×24
- **logoIcon**: box: 592,79.88 16×16 | 592.42,73.88 16×16
- **root**: box: 448,123.88 384×600.25 | 448,117.88 384×612.25; height: 600.25px | 612.25px
- **card**: box: 448,123.88 384×534.25 | 448,117.88 384×546.25; height: 534.25px | 546.25px
- **header**: box: 449,148.88 382×56 | 449,134.88 382×52
- **title**: box: 473,148.88 334×28 | 465,134.88 350×28
- **description**: box: 473,184.88 334×20 | 465,166.88 350×20
- **content**: box: 449,228.88 382×404.25 | 449,202.88 382×444.25; height: 404.25px | 444.25px
- **form**: box: 473,228.88 334×404.25 | 465,202.88 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 473,228.88 334×404.25 | 465,202.88 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 473,228.88 334×84 | 465,202.88 350×76
- **apple**: box: 473,228.88 334×36 | 465,202.88 350×32; background-color: rgba(255, 255, 255, 0.07) | rgba(116, 116, 116, 0.3)
- **appleIcon**: box: 571,238.88 16×16 | 577.02,210.88 16×16
- **google**: box: 473,276.88 334×36 | 465,246.88 350×32
- **googleIcon**: box: 566,286.88 16×16 | 571.95,254.88 16×16
- **separator**: box: 473,332.88 334×20 | 465,298.88 350×20
- **separatorLine**: box: 473,342.88 334×1 | 465,308.38 116.41×1
- **separatorText**: box: 579,332.88 122×20 | 589.41,298.88 101.17×20
- **emailField**: box: 473,372.88 334×67.25 | 465,338.88 350×67.25
- **emailLabel**: box: 473,372.88 334×19.25 | 465,338.88 350×19.25
- **email**: box: 473,404.13 334×36 | 465,370.13 350×36
- **passwordRow**: box: 473,468.13 334×20 | 465,434.13 350×20
- **passwordLabel**: box: 473,468.5 68×19.25 | 465,434.5 61.47×19.25
- **forgot**: box: 654,468.13 153×20 | 671.81,434.13 143.19×20
- **password**: box: 473,500.13 334×36 | 465,466.13 350×36
- **login**: box: 473,564.13 334×36 | 465,530.13 350×32
- **signUpLine**: box: 473,612.13 334×21 | 465,626.13 350×21
- **signUp**: box: 696,613.13 48×18 | 691.53,628.13 47.48×16
- **terms**: box: 448,682.13 384×42 | 448,688.13 384×42
- **termsLink**: box: 552,683.13 241×39 | 556.09,690.13 228.91×37
- **privacyLink**: box: 633,704.13 92×18 | 633.92,711.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### google

Behavior, shadcn: focus on button[button] "Login with Google"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Google"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Google here..

- **column**: box: 448,75.88 384×648.25 | 448,69.88 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 588,75.88 104×24 | 588.42,69.88 103.14×24
- **logo**: box: 588,75.88 24×24 | 588.42,69.88 24×24
- **logoIcon**: box: 592,79.88 16×16 | 592.42,73.88 16×16
- **root**: box: 448,123.88 384×600.25 | 448,117.88 384×612.25; height: 600.25px | 612.25px
- **card**: box: 448,123.88 384×534.25 | 448,117.88 384×546.25; height: 534.25px | 546.25px
- **header**: box: 449,148.88 382×56 | 449,134.88 382×52
- **title**: box: 473,148.88 334×28 | 465,134.88 350×28
- **description**: box: 473,184.88 334×20 | 465,166.88 350×20
- **content**: box: 449,228.88 382×404.25 | 449,202.88 382×444.25; height: 404.25px | 444.25px
- **form**: box: 473,228.88 334×404.25 | 465,202.88 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 473,228.88 334×404.25 | 465,202.88 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 473,228.88 334×84 | 465,202.88 350×76
- **apple**: box: 473,228.88 334×36 | 465,202.88 350×32
- **appleIcon**: box: 571,238.88 16×16 | 577.02,210.88 16×16
- **google**: box: 473,276.88 334×36 | 465,246.88 350×32; background-color: rgba(255, 255, 255, 0.07) | rgba(116, 116, 116, 0.3)
- **googleIcon**: box: 566,286.88 16×16 | 571.95,254.88 16×16
- **separator**: box: 473,332.88 334×20 | 465,298.88 350×20
- **separatorLine**: box: 473,342.88 334×1 | 465,308.38 116.41×1
- **separatorText**: box: 579,332.88 122×20 | 589.41,298.88 101.17×20
- **emailField**: box: 473,372.88 334×67.25 | 465,338.88 350×67.25
- **emailLabel**: box: 473,372.88 334×19.25 | 465,338.88 350×19.25
- **email**: box: 473,404.13 334×36 | 465,370.13 350×36
- **passwordRow**: box: 473,468.13 334×20 | 465,434.13 350×20
- **passwordLabel**: box: 473,468.5 68×19.25 | 465,434.5 61.47×19.25
- **forgot**: box: 654,468.13 153×20 | 671.81,434.13 143.19×20
- **password**: box: 473,500.13 334×36 | 465,466.13 350×36
- **login**: box: 473,564.13 334×36 | 465,530.13 350×32
- **signUpLine**: box: 473,612.13 334×21 | 465,626.13 350×21
- **signUp**: box: 696,613.13 48×18 | 691.53,628.13 47.48×16
- **terms**: box: 448,682.13 384×42 | 448,688.13 384×42
- **termsLink**: box: 552,683.13 241×39 | 556.09,690.13 228.91×37
- **privacyLink**: box: 633,704.13 92×18 | 633.92,711.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### loginFocus

Behavior, shadcn: focus on button[submit] "Login"; email invalid; requests: none.

Behavior, RemixCN: focus on button[submit] "Login"; email invalid; requests: none.

- **login**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### scrolled

Behavior, shadcn: focus on body; email invalid; requests: none; wheel: page 0→0.

Behavior, RemixCN: focus on body; email invalid; requests: none; wheel: page 0→0.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

## standalone-tablet-light

Focus order, the same on both: a "Acme Inc." → button[button] "Login with Apple" → button[button] "Login with Google" → input#email[email] → a "Forgot your password?" → input#password[password] → button[submit] "Login" → a "Sign up" → a "Terms of Service" → a "Privacy Policy" → left the block.

### rest

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

- **page**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **column**: box: 192,187.88 384×648.25 | 192,207.88 384×608.25; height: 648.25px | 608.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **brand**: box: 332,187.88 104×24 | 332.42,207.88 103.14×24; width: 104px | 103.141px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **logo**: tag: div | span; box: 332,187.88 24×24 | 332.42,207.88 24×24; background-color: rgb(0, 0, 0) | rgb(23, 23, 23)
- **logoIcon**: box: 336,191.88 16×16 | 336.42,211.88 16×16
- **root**: box: 192,235.88 384×600.25 | 192,255.88 384×560.25; height: 600.25px | 560.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **card**: box: 192,235.88 384×534.25 | 192,255.88 384×494.25; height: 534.25px | 494.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; row-gap: 24px | 16px; column-gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 193,260.88 382×56 | 193,272.88 382×52; height: 56px | 52px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; row-gap: 8px | 4px; column-gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 217,260.88 334×28 | 209,272.88 350×28; width: 334px | 350px; font-weight: 600 | 500; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **description**: box: 217,296.88 334×20 | 209,304.88 350×20; width: 334px | 350px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **content**: box: 193,340.88 382×404.25 | 193,340.88 382×392.25; height: 404.25px | 392.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 217,340.88 334×404.25 | 209,340.88 350×392.25; width: 334px | 350px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 217,340.88 334×404.25 | 209,340.88 350×392.25; width: 334px | 350px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **providers**: box: 217,340.88 334×84 | 209,340.88 350×76; width: 334px | 350px; height: 84px | 76px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **apple**: box: 217,340.88 334×36 | 209,340.88 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **appleIcon**: box: 315,350.88 16×16 | 321.02,348.88 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px; paths: <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"></path>
- **google**: box: 217,388.88 334×36 | 209,384.88 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **googleIcon**: box: 310,398.88 16×16 | 315.95,392.88 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px; paths: <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"></path>
- **separator**: box: 217,444.88 334×20 | 209,436.88 350×20; display: block | flex; width: 334px | 350px; gap: normal | 8px; row-gap: normal | 8px; column-gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 217,454.88 334×1 | 209,446.38 116.41×1; width: 334px | 116.406px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 323,444.88 122×20 | 333.41,436.88 101.17×20; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 106px | 0px; text-align: start | center; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent
- **emailField**: box: 217,484.88 334×67.25 | 209,476.88 350×67.25; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 217,484.88 334×19.25 | 209,476.88 350×19.25; width: 334px | 350px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 217,516.13 334×36 | 209,508.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **passwordRow**: box: 217,580.13 334×20 | 209,572.13 350×20; width: 334px | 350px; gap: normal | normal 8px; column-gap: normal | 8px; flex-wrap: nowrap | wrap; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 217,580.5 68×19.25 | 209,572.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 398,580.13 153×20 | 415.81,572.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 113px | 0px 0px 0px 137.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 217,612.13 334×36 | 209,604.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **login**: box: 217,676.13 334×36 | 209,668.13 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **signUpLine**: box: 217,724.13 334×21 | 209,712.13 350×21; width: 334px | 350px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **signUp**: box: 440,725.13 48×18 | 435.53,714.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **terms**: box: 192,794.13 384×42 | 192,774.13 384×42; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **termsLink**: box: 296,795.13 241×39 | 300.09,776.13 228.91×37; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **privacyLink**: box: 377,816.13 92×18 | 377.92,797.13 86.09×16; color: rgb(115, 115, 115) | rgb(110, 111, 111)

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### logoFocus

Behavior, shadcn: focus on a "Acme Inc."; email invalid; requests: none.

Behavior, RemixCN: focus on a "Acme Inc."; email invalid; requests: none.

- **brand**: outline: rgba(161, 161, 161, 0.5) auto 1px | rgb(115, 115, 115) solid 2px; outline-offset: 1px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### appleFocus

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none.

- **apple**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emailFocus

Behavior, shadcn: focus on input#email[email]; email invalid; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid; requests: none.

- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emptySubmit

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### badEmail

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### filled

Behavior, shadcn: focus on input#password[password]; email valid; requests: none.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none.

- **password**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### submitted

Behavior, shadcn: focus on body; email invalid; requests: GET document https://ui.shadcn.com/view/new-york-v4/login-03?.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none; status: Demo: nothing was sent. Your app would sign in ada@example.com here..

- **column**: box: 192,187.88 384×648.25 | 192,181.88 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 332,187.88 104×24 | 332.42,181.88 103.14×24
- **logo**: box: 332,187.88 24×24 | 332.42,181.88 24×24
- **logoIcon**: box: 336,191.88 16×16 | 336.42,185.88 16×16
- **root**: box: 192,235.88 384×600.25 | 192,229.88 384×612.25; height: 600.25px | 612.25px
- **card**: box: 192,235.88 384×534.25 | 192,229.88 384×546.25; height: 534.25px | 546.25px
- **header**: box: 193,260.88 382×56 | 193,246.88 382×52
- **title**: box: 217,260.88 334×28 | 209,246.88 350×28
- **description**: box: 217,296.88 334×20 | 209,278.88 350×20
- **content**: box: 193,340.88 382×404.25 | 193,314.88 382×444.25; height: 404.25px | 444.25px
- **form**: box: 217,340.88 334×404.25 | 209,314.88 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 217,340.88 334×404.25 | 209,314.88 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 217,340.88 334×84 | 209,314.88 350×76
- **apple**: box: 217,340.88 334×36 | 209,314.88 350×32
- **appleIcon**: box: 315,350.88 16×16 | 321.02,322.88 16×16
- **google**: box: 217,388.88 334×36 | 209,358.88 350×32
- **googleIcon**: box: 310,398.88 16×16 | 315.95,366.88 16×16
- **separator**: box: 217,444.88 334×20 | 209,410.88 350×20
- **separatorLine**: box: 217,454.88 334×1 | 209,420.38 116.41×1
- **separatorText**: box: 323,444.88 122×20 | 333.41,410.88 101.17×20
- **emailField**: box: 217,484.88 334×67.25 | 209,450.88 350×67.25
- **emailLabel**: box: 217,484.88 334×19.25 | 209,450.88 350×19.25
- **email**: box: 217,516.13 334×36 | 209,482.13 350×36
- **passwordRow**: box: 217,580.13 334×20 | 209,546.13 350×20
- **passwordLabel**: box: 217,580.5 68×19.25 | 209,546.5 61.47×19.25
- **forgot**: box: 398,580.13 153×20 | 415.81,546.13 143.19×20
- **password**: box: 217,612.13 334×36 | 209,578.13 350×36; border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px
- **login**: box: 217,676.13 334×36 | 209,642.13 350×32
- **signUpLine**: box: 217,724.13 334×21 | 209,738.13 350×21
- **signUp**: box: 440,725.13 48×18 | 435.53,740.13 47.48×16
- **terms**: box: 192,794.13 384×42 | 192,800.13 384×42
- **termsLink**: box: 296,795.13 241×39 | 300.09,802.13 228.91×37
- **privacyLink**: box: 377,816.13 92×18 | 377.92,823.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### hover

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### apple

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Apple here..

- **column**: box: 192,187.88 384×648.25 | 192,181.88 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 332,187.88 104×24 | 332.42,181.88 103.14×24
- **logo**: box: 332,187.88 24×24 | 332.42,181.88 24×24
- **logoIcon**: box: 336,191.88 16×16 | 336.42,185.88 16×16
- **root**: box: 192,235.88 384×600.25 | 192,229.88 384×612.25; height: 600.25px | 612.25px
- **card**: box: 192,235.88 384×534.25 | 192,229.88 384×546.25; height: 534.25px | 546.25px
- **header**: box: 193,260.88 382×56 | 193,246.88 382×52
- **title**: box: 217,260.88 334×28 | 209,246.88 350×28
- **description**: box: 217,296.88 334×20 | 209,278.88 350×20
- **content**: box: 193,340.88 382×404.25 | 193,314.88 382×444.25; height: 404.25px | 444.25px
- **form**: box: 217,340.88 334×404.25 | 209,314.88 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 217,340.88 334×404.25 | 209,314.88 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 217,340.88 334×84 | 209,314.88 350×76
- **apple**: box: 217,340.88 334×36 | 209,314.88 350×32; color: rgb(23, 23, 23) | rgb(10, 10, 10); background-color: rgb(245, 245, 245) | rgb(255, 255, 255)
- **appleIcon**: box: 315,350.88 16×16 | 321.02,322.88 16×16; color: rgb(23, 23, 23) | rgb(10, 10, 10)
- **google**: box: 217,388.88 334×36 | 209,358.88 350×32
- **googleIcon**: box: 310,398.88 16×16 | 315.95,366.88 16×16
- **separator**: box: 217,444.88 334×20 | 209,410.88 350×20
- **separatorLine**: box: 217,454.88 334×1 | 209,420.38 116.41×1
- **separatorText**: box: 323,444.88 122×20 | 333.41,410.88 101.17×20
- **emailField**: box: 217,484.88 334×67.25 | 209,450.88 350×67.25
- **emailLabel**: box: 217,484.88 334×19.25 | 209,450.88 350×19.25
- **email**: box: 217,516.13 334×36 | 209,482.13 350×36
- **passwordRow**: box: 217,580.13 334×20 | 209,546.13 350×20
- **passwordLabel**: box: 217,580.5 68×19.25 | 209,546.5 61.47×19.25
- **forgot**: box: 398,580.13 153×20 | 415.81,546.13 143.19×20
- **password**: box: 217,612.13 334×36 | 209,578.13 350×36
- **login**: box: 217,676.13 334×36 | 209,642.13 350×32
- **signUpLine**: box: 217,724.13 334×21 | 209,738.13 350×21
- **signUp**: box: 440,725.13 48×18 | 435.53,740.13 47.48×16
- **terms**: box: 192,794.13 384×42 | 192,800.13 384×42
- **termsLink**: box: 296,795.13 241×39 | 300.09,802.13 228.91×37
- **privacyLink**: box: 377,816.13 92×18 | 377.92,823.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### google

Behavior, shadcn: focus on button[button] "Login with Google"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Google"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Google here..

- **column**: box: 192,187.88 384×648.25 | 192,181.88 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 332,187.88 104×24 | 332.42,181.88 103.14×24
- **logo**: box: 332,187.88 24×24 | 332.42,181.88 24×24
- **logoIcon**: box: 336,191.88 16×16 | 336.42,185.88 16×16
- **root**: box: 192,235.88 384×600.25 | 192,229.88 384×612.25; height: 600.25px | 612.25px
- **card**: box: 192,235.88 384×534.25 | 192,229.88 384×546.25; height: 534.25px | 546.25px
- **header**: box: 193,260.88 382×56 | 193,246.88 382×52
- **title**: box: 217,260.88 334×28 | 209,246.88 350×28
- **description**: box: 217,296.88 334×20 | 209,278.88 350×20
- **content**: box: 193,340.88 382×404.25 | 193,314.88 382×444.25; height: 404.25px | 444.25px
- **form**: box: 217,340.88 334×404.25 | 209,314.88 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 217,340.88 334×404.25 | 209,314.88 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 217,340.88 334×84 | 209,314.88 350×76
- **apple**: box: 217,340.88 334×36 | 209,314.88 350×32
- **appleIcon**: box: 315,350.88 16×16 | 321.02,322.88 16×16
- **google**: box: 217,388.88 334×36 | 209,358.88 350×32; color: rgb(23, 23, 23) | rgb(10, 10, 10); background-color: rgb(245, 245, 245) | rgb(255, 255, 255)
- **googleIcon**: box: 310,398.88 16×16 | 315.95,366.88 16×16; color: rgb(23, 23, 23) | rgb(10, 10, 10)
- **separator**: box: 217,444.88 334×20 | 209,410.88 350×20
- **separatorLine**: box: 217,454.88 334×1 | 209,420.38 116.41×1
- **separatorText**: box: 323,444.88 122×20 | 333.41,410.88 101.17×20
- **emailField**: box: 217,484.88 334×67.25 | 209,450.88 350×67.25
- **emailLabel**: box: 217,484.88 334×19.25 | 209,450.88 350×19.25
- **email**: box: 217,516.13 334×36 | 209,482.13 350×36
- **passwordRow**: box: 217,580.13 334×20 | 209,546.13 350×20
- **passwordLabel**: box: 217,580.5 68×19.25 | 209,546.5 61.47×19.25
- **forgot**: box: 398,580.13 153×20 | 415.81,546.13 143.19×20
- **password**: box: 217,612.13 334×36 | 209,578.13 350×36
- **login**: box: 217,676.13 334×36 | 209,642.13 350×32
- **signUpLine**: box: 217,724.13 334×21 | 209,738.13 350×21
- **signUp**: box: 440,725.13 48×18 | 435.53,740.13 47.48×16
- **terms**: box: 192,794.13 384×42 | 192,800.13 384×42
- **termsLink**: box: 296,795.13 241×39 | 300.09,802.13 228.91×37
- **privacyLink**: box: 377,816.13 92×18 | 377.92,823.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### loginFocus

Behavior, shadcn: focus on button[submit] "Login"; email invalid; requests: none.

Behavior, RemixCN: focus on button[submit] "Login"; email invalid; requests: none.

- **login**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### scrolled

Behavior, shadcn: focus on body; email invalid; requests: none; wheel: page 0→0.

Behavior, RemixCN: focus on body; email invalid; requests: none; wheel: page 0→0.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

## standalone-tablet-dark

Focus order, the same on both: a "Acme Inc." → button[button] "Login with Apple" → button[button] "Login with Google" → input#email[email] → a "Forgot your password?" → input#password[password] → button[submit] "Login" → a "Sign up" → a "Terms of Service" → a "Privacy Policy" → left the block.

### rest

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

- **page**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **column**: box: 192,187.88 384×648.25 | 192,207.88 384×608.25; height: 648.25px | 608.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **brand**: box: 332,187.88 104×24 | 332.42,207.88 103.14×24; width: 104px | 103.141px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **logo**: tag: div | span; box: 332,187.88 24×24 | 332.42,207.88 24×24
- **logoIcon**: box: 336,191.88 16×16 | 336.42,211.88 16×16
- **root**: box: 192,235.88 384×600.25 | 192,255.88 384×560.25; height: 600.25px | 560.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **card**: box: 192,235.88 384×534.25 | 192,255.88 384×494.25; height: 534.25px | 494.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; row-gap: 24px | 16px; column-gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; border-top: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-right: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-bottom: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-left: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 193,260.88 382×56 | 193,272.88 382×52; height: 56px | 52px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; row-gap: 8px | 4px; column-gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 217,260.88 334×28 | 209,272.88 350×28; width: 334px | 350px; font-weight: 600 | 500
- **description**: box: 217,296.88 334×20 | 209,304.88 350×20; width: 334px | 350px
- **content**: box: 193,340.88 382×404.25 | 193,340.88 382×392.25; height: 404.25px | 392.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px
- **form**: box: 217,340.88 334×404.25 | 209,340.88 350×392.25; width: 334px | 350px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **fieldGroup**: box: 217,340.88 334×404.25 | 209,340.88 350×392.25; width: 334px | 350px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **providers**: box: 217,340.88 334×84 | 209,340.88 350×76; width: 334px | 350px; height: 84px | 76px; font-size: 16px | 14px; line-height: 24px | 20px
- **apple**: box: 217,340.88 334×36 | 209,340.88 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **appleIcon**: box: 315,350.88 16×16 | 321.02,348.88 16×16; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px; paths: <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"></path>
- **google**: box: 217,388.88 334×36 | 209,384.88 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **googleIcon**: box: 310,398.88 16×16 | 315.95,392.88 16×16; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px; paths: <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"></path>
- **separator**: box: 217,444.88 334×20 | 209,436.88 350×20; display: block | flex; width: 334px | 350px; gap: normal | 8px; row-gap: normal | 8px; column-gap: normal | 8px; align-items: normal | center; color: rgb(250, 250, 250) | rgb(161, 161, 161)
- **separatorLine**: box: 217,454.88 334×1 | 209,446.38 116.41×1; width: 334px | 116.406px; color: rgb(250, 250, 250) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 323,444.88 122×20 | 333.41,436.88 101.17×20; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 106px | 0px; text-align: start | center; background-color: rgb(23, 23, 23) | transparent
- **emailField**: box: 217,484.88 334×67.25 | 209,476.88 350×67.25; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px
- **emailLabel**: box: 217,484.88 334×19.25 | 209,476.88 350×19.25; width: 334px | 350px; transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 217,516.13 334×36 | 209,508.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **passwordRow**: box: 217,580.13 334×20 | 209,572.13 350×20; width: 334px | 350px; gap: normal | normal 8px; column-gap: normal | 8px; flex-wrap: nowrap | wrap; font-size: 16px | 14px; line-height: 24px | 20px
- **passwordLabel**: box: 217,580.5 68×19.25 | 209,572.5 61.47×19.25; width: 68px | 61.4688px; transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 398,580.13 153×20 | 415.81,572.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 113px | 0px 0px 0px 137.344px
- **password**: box: 217,612.13 334×36 | 209,604.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **login**: box: 217,676.13 334×36 | 209,668.13 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **signUpLine**: box: 217,724.13 334×21 | 209,712.13 350×21; width: 334px | 350px
- **signUp**: box: 440,725.13 48×18 | 435.53,714.13 47.48×16
- **terms**: box: 192,794.13 384×42 | 192,774.13 384×42
- **termsLink**: box: 296,795.13 241×39 | 300.09,776.13 228.91×37
- **privacyLink**: box: 377,816.13 92×18 | 377.92,797.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### logoFocus

Behavior, shadcn: focus on a "Acme Inc."; email invalid; requests: none.

Behavior, RemixCN: focus on a "Acme Inc."; email invalid; requests: none.

- **brand**: outline: rgba(116, 116, 116, 0.5) auto 1px | rgb(115, 115, 115) solid 2px; outline-offset: 1px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### appleFocus

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none.

- **apple**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emailFocus

Behavior, shadcn: focus on input#email[email]; email invalid; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid; requests: none.

- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emptySubmit

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### badEmail

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### filled

Behavior, shadcn: focus on input#password[password]; email valid; requests: none.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none.

- **password**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### submitted

Behavior, shadcn: focus on body; email invalid; requests: GET document https://ui.shadcn.com/view/new-york-v4/login-03?.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none; status: Demo: nothing was sent. Your app would sign in ada@example.com here..

- **column**: box: 192,187.88 384×648.25 | 192,181.88 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 332,187.88 104×24 | 332.42,181.88 103.14×24
- **logo**: box: 332,187.88 24×24 | 332.42,181.88 24×24
- **logoIcon**: box: 336,191.88 16×16 | 336.42,185.88 16×16
- **root**: box: 192,235.88 384×600.25 | 192,229.88 384×612.25; height: 600.25px | 612.25px
- **card**: box: 192,235.88 384×534.25 | 192,229.88 384×546.25; height: 534.25px | 546.25px
- **header**: box: 193,260.88 382×56 | 193,246.88 382×52
- **title**: box: 217,260.88 334×28 | 209,246.88 350×28
- **description**: box: 217,296.88 334×20 | 209,278.88 350×20
- **content**: box: 193,340.88 382×404.25 | 193,314.88 382×444.25; height: 404.25px | 444.25px
- **form**: box: 217,340.88 334×404.25 | 209,314.88 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 217,340.88 334×404.25 | 209,314.88 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 217,340.88 334×84 | 209,314.88 350×76
- **apple**: box: 217,340.88 334×36 | 209,314.88 350×32
- **appleIcon**: box: 315,350.88 16×16 | 321.02,322.88 16×16
- **google**: box: 217,388.88 334×36 | 209,358.88 350×32
- **googleIcon**: box: 310,398.88 16×16 | 315.95,366.88 16×16
- **separator**: box: 217,444.88 334×20 | 209,410.88 350×20
- **separatorLine**: box: 217,454.88 334×1 | 209,420.38 116.41×1
- **separatorText**: box: 323,444.88 122×20 | 333.41,410.88 101.17×20
- **emailField**: box: 217,484.88 334×67.25 | 209,450.88 350×67.25
- **emailLabel**: box: 217,484.88 334×19.25 | 209,450.88 350×19.25
- **email**: box: 217,516.13 334×36 | 209,482.13 350×36
- **passwordRow**: box: 217,580.13 334×20 | 209,546.13 350×20
- **passwordLabel**: box: 217,580.5 68×19.25 | 209,546.5 61.47×19.25
- **forgot**: box: 398,580.13 153×20 | 415.81,546.13 143.19×20
- **password**: box: 217,612.13 334×36 | 209,578.13 350×36; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px
- **login**: box: 217,676.13 334×36 | 209,642.13 350×32
- **signUpLine**: box: 217,724.13 334×21 | 209,738.13 350×21
- **signUp**: box: 440,725.13 48×18 | 435.53,740.13 47.48×16
- **terms**: box: 192,794.13 384×42 | 192,800.13 384×42
- **termsLink**: box: 296,795.13 241×39 | 300.09,802.13 228.91×37
- **privacyLink**: box: 377,816.13 92×18 | 377.92,823.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### hover

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### apple

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Apple here..

- **column**: box: 192,187.88 384×648.25 | 192,181.88 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 332,187.88 104×24 | 332.42,181.88 103.14×24
- **logo**: box: 332,187.88 24×24 | 332.42,181.88 24×24
- **logoIcon**: box: 336,191.88 16×16 | 336.42,185.88 16×16
- **root**: box: 192,235.88 384×600.25 | 192,229.88 384×612.25; height: 600.25px | 612.25px
- **card**: box: 192,235.88 384×534.25 | 192,229.88 384×546.25; height: 534.25px | 546.25px
- **header**: box: 193,260.88 382×56 | 193,246.88 382×52
- **title**: box: 217,260.88 334×28 | 209,246.88 350×28
- **description**: box: 217,296.88 334×20 | 209,278.88 350×20
- **content**: box: 193,340.88 382×404.25 | 193,314.88 382×444.25; height: 404.25px | 444.25px
- **form**: box: 217,340.88 334×404.25 | 209,314.88 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 217,340.88 334×404.25 | 209,314.88 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 217,340.88 334×84 | 209,314.88 350×76
- **apple**: box: 217,340.88 334×36 | 209,314.88 350×32; background-color: rgba(255, 255, 255, 0.07) | rgba(116, 116, 116, 0.3)
- **appleIcon**: box: 315,350.88 16×16 | 321.02,322.88 16×16
- **google**: box: 217,388.88 334×36 | 209,358.88 350×32
- **googleIcon**: box: 310,398.88 16×16 | 315.95,366.88 16×16
- **separator**: box: 217,444.88 334×20 | 209,410.88 350×20
- **separatorLine**: box: 217,454.88 334×1 | 209,420.38 116.41×1
- **separatorText**: box: 323,444.88 122×20 | 333.41,410.88 101.17×20
- **emailField**: box: 217,484.88 334×67.25 | 209,450.88 350×67.25
- **emailLabel**: box: 217,484.88 334×19.25 | 209,450.88 350×19.25
- **email**: box: 217,516.13 334×36 | 209,482.13 350×36
- **passwordRow**: box: 217,580.13 334×20 | 209,546.13 350×20
- **passwordLabel**: box: 217,580.5 68×19.25 | 209,546.5 61.47×19.25
- **forgot**: box: 398,580.13 153×20 | 415.81,546.13 143.19×20
- **password**: box: 217,612.13 334×36 | 209,578.13 350×36
- **login**: box: 217,676.13 334×36 | 209,642.13 350×32
- **signUpLine**: box: 217,724.13 334×21 | 209,738.13 350×21
- **signUp**: box: 440,725.13 48×18 | 435.53,740.13 47.48×16
- **terms**: box: 192,794.13 384×42 | 192,800.13 384×42
- **termsLink**: box: 296,795.13 241×39 | 300.09,802.13 228.91×37
- **privacyLink**: box: 377,816.13 92×18 | 377.92,823.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### google

Behavior, shadcn: focus on button[button] "Login with Google"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Google"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Google here..

- **column**: box: 192,187.88 384×648.25 | 192,181.88 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 332,187.88 104×24 | 332.42,181.88 103.14×24
- **logo**: box: 332,187.88 24×24 | 332.42,181.88 24×24
- **logoIcon**: box: 336,191.88 16×16 | 336.42,185.88 16×16
- **root**: box: 192,235.88 384×600.25 | 192,229.88 384×612.25; height: 600.25px | 612.25px
- **card**: box: 192,235.88 384×534.25 | 192,229.88 384×546.25; height: 534.25px | 546.25px
- **header**: box: 193,260.88 382×56 | 193,246.88 382×52
- **title**: box: 217,260.88 334×28 | 209,246.88 350×28
- **description**: box: 217,296.88 334×20 | 209,278.88 350×20
- **content**: box: 193,340.88 382×404.25 | 193,314.88 382×444.25; height: 404.25px | 444.25px
- **form**: box: 217,340.88 334×404.25 | 209,314.88 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 217,340.88 334×404.25 | 209,314.88 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 217,340.88 334×84 | 209,314.88 350×76
- **apple**: box: 217,340.88 334×36 | 209,314.88 350×32
- **appleIcon**: box: 315,350.88 16×16 | 321.02,322.88 16×16
- **google**: box: 217,388.88 334×36 | 209,358.88 350×32; background-color: rgba(255, 255, 255, 0.07) | rgba(116, 116, 116, 0.3)
- **googleIcon**: box: 310,398.88 16×16 | 315.95,366.88 16×16
- **separator**: box: 217,444.88 334×20 | 209,410.88 350×20
- **separatorLine**: box: 217,454.88 334×1 | 209,420.38 116.41×1
- **separatorText**: box: 323,444.88 122×20 | 333.41,410.88 101.17×20
- **emailField**: box: 217,484.88 334×67.25 | 209,450.88 350×67.25
- **emailLabel**: box: 217,484.88 334×19.25 | 209,450.88 350×19.25
- **email**: box: 217,516.13 334×36 | 209,482.13 350×36
- **passwordRow**: box: 217,580.13 334×20 | 209,546.13 350×20
- **passwordLabel**: box: 217,580.5 68×19.25 | 209,546.5 61.47×19.25
- **forgot**: box: 398,580.13 153×20 | 415.81,546.13 143.19×20
- **password**: box: 217,612.13 334×36 | 209,578.13 350×36
- **login**: box: 217,676.13 334×36 | 209,642.13 350×32
- **signUpLine**: box: 217,724.13 334×21 | 209,738.13 350×21
- **signUp**: box: 440,725.13 48×18 | 435.53,740.13 47.48×16
- **terms**: box: 192,794.13 384×42 | 192,800.13 384×42
- **termsLink**: box: 296,795.13 241×39 | 300.09,802.13 228.91×37
- **privacyLink**: box: 377,816.13 92×18 | 377.92,823.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### loginFocus

Behavior, shadcn: focus on button[submit] "Login"; email invalid; requests: none.

Behavior, RemixCN: focus on button[submit] "Login"; email invalid; requests: none.

- **login**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### scrolled

Behavior, shadcn: focus on body; email invalid; requests: none; wheel: page 0→0.

Behavior, RemixCN: focus on body; email invalid; requests: none; wheel: page 0→0.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

## standalone-phone-light

Focus order, the same on both: a "Acme Inc." → button[button] "Login with Apple" → button[button] "Login with Google" → input#email[email] → a "Forgot your password?" → input#password[password] → button[submit] "Login" → a "Sign up" → a "Terms of Service" → a "Privacy Policy" → left the block.

### rest

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

- **page**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **column**: box: 24,97.88 342×648.25 | 24,117.88 342×608.25; height: 648.25px | 608.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **brand**: box: 143,97.88 104×24 | 143.42,117.88 103.14×24; width: 104px | 103.141px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **logo**: tag: div | span; box: 143,97.88 24×24 | 143.42,117.88 24×24; background-color: rgb(0, 0, 0) | rgb(23, 23, 23)
- **logoIcon**: box: 147,101.88 16×16 | 147.42,121.88 16×16
- **root**: box: 24,145.88 342×600.25 | 24,165.88 342×560.25; height: 600.25px | 560.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **card**: box: 24,145.88 342×534.25 | 24,165.88 342×494.25; height: 534.25px | 494.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; row-gap: 24px | 16px; column-gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 25,170.88 340×56 | 25,182.88 340×52; height: 56px | 52px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; row-gap: 8px | 4px; column-gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 49,170.88 292×28 | 41,182.88 308×28; width: 292px | 308px; font-weight: 600 | 500; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **description**: box: 49,206.88 292×20 | 41,214.88 308×20; width: 292px | 308px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **content**: box: 25,250.88 340×404.25 | 25,250.88 340×392.25; height: 404.25px | 392.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 49,250.88 292×404.25 | 41,250.88 308×392.25; width: 292px | 308px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 49,250.88 292×404.25 | 41,250.88 308×392.25; width: 292px | 308px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **providers**: box: 49,250.88 292×84 | 41,250.88 308×76; width: 292px | 308px; height: 84px | 76px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **apple**: box: 49,250.88 292×36 | 41,250.88 308×32; width: 292px | 308px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **appleIcon**: box: 126,260.88 16×16 | 132.02,258.88 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px; paths: <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"></path>
- **google**: box: 49,298.88 292×36 | 41,294.88 308×32; width: 292px | 308px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **googleIcon**: box: 121,308.88 16×16 | 126.95,302.88 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px; paths: <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"></path>
- **separator**: box: 49,354.88 292×20 | 41,346.88 308×20; display: block | flex; width: 292px | 308px; gap: normal | 8px; row-gap: normal | 8px; column-gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 49,364.88 292×1 | 41,356.38 95.41×1; width: 292px | 95.4062px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 134,354.88 122×20 | 144.41,346.88 101.17×20; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 85px | 0px; text-align: start | center; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent
- **emailField**: box: 49,394.88 292×67.25 | 41,386.88 308×67.25; width: 292px | 308px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 49,394.88 292×19.25 | 41,386.88 308×19.25; width: 292px | 308px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 49,426.13 292×36 | 41,418.13 308×36; width: 292px | 308px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **passwordRow**: box: 49,490.13 292×20 | 41,482.13 308×20; width: 292px | 308px; gap: normal | normal 8px; column-gap: normal | 8px; flex-wrap: nowrap | wrap; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 49,490.5 68×19.25 | 41,482.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 188,490.13 153×20 | 205.81,482.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 71px | 0px 0px 0px 95.3438px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 49,522.13 292×36 | 41,514.13 308×36; width: 292px | 308px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **login**: box: 49,586.13 292×36 | 41,578.13 308×32; width: 292px | 308px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **signUpLine**: box: 49,634.13 292×21 | 41,622.13 308×21; width: 292px | 308px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **signUp**: box: 251,635.13 48×18 | 246.53,624.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **terms**: box: 24,704.13 342×42 | 24,684.13 342×42; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **termsLink**: box: 98,705.13 241×39 | 111.09,686.13 228.91×37; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **privacyLink**: box: 197,726.13 92×18 | 188.92,707.13 86.09×16; color: rgb(115, 115, 115) | rgb(110, 111, 111)

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### logoFocus

Behavior, shadcn: focus on a "Acme Inc."; email invalid; requests: none.

Behavior, RemixCN: focus on a "Acme Inc."; email invalid; requests: none.

- **brand**: outline: rgba(161, 161, 161, 0.5) auto 1px | rgb(115, 115, 115) solid 2px; outline-offset: 1px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### appleFocus

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none.

- **apple**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emailFocus

Behavior, shadcn: focus on input#email[email]; email invalid; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid; requests: none.

- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emptySubmit

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### badEmail

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### filled

Behavior, shadcn: focus on input#password[password]; email valid; requests: none.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none.

- **password**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### submitted

Behavior, shadcn: focus on body; email invalid; requests: GET document https://ui.shadcn.com/view/new-york-v4/login-03?.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none; status: Demo: nothing was sent. Your app would sign in ada@example.com here..

- **column**: box: 24,97.88 342×648.25 | 24,91.88 342×660.25; height: 648.25px | 660.25px
- **brand**: box: 143,97.88 104×24 | 143.42,91.88 103.14×24
- **logo**: box: 143,97.88 24×24 | 143.42,91.88 24×24
- **logoIcon**: box: 147,101.88 16×16 | 147.42,95.88 16×16
- **root**: box: 24,145.88 342×600.25 | 24,139.88 342×612.25; height: 600.25px | 612.25px
- **card**: box: 24,145.88 342×534.25 | 24,139.88 342×546.25; height: 534.25px | 546.25px
- **header**: box: 25,170.88 340×56 | 25,156.88 340×52
- **title**: box: 49,170.88 292×28 | 41,156.88 308×28
- **description**: box: 49,206.88 292×20 | 41,188.88 308×20
- **content**: box: 25,250.88 340×404.25 | 25,224.88 340×444.25; height: 404.25px | 444.25px
- **form**: box: 49,250.88 292×404.25 | 41,224.88 308×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 49,250.88 292×404.25 | 41,224.88 308×444.25; height: 404.25px | 444.25px
- **providers**: box: 49,250.88 292×84 | 41,224.88 308×76
- **apple**: box: 49,250.88 292×36 | 41,224.88 308×32
- **appleIcon**: box: 126,260.88 16×16 | 132.02,232.88 16×16
- **google**: box: 49,298.88 292×36 | 41,268.88 308×32
- **googleIcon**: box: 121,308.88 16×16 | 126.95,276.88 16×16
- **separator**: box: 49,354.88 292×20 | 41,320.88 308×20
- **separatorLine**: box: 49,364.88 292×1 | 41,330.38 95.41×1
- **separatorText**: box: 134,354.88 122×20 | 144.41,320.88 101.17×20
- **emailField**: box: 49,394.88 292×67.25 | 41,360.88 308×67.25
- **emailLabel**: box: 49,394.88 292×19.25 | 41,360.88 308×19.25
- **email**: box: 49,426.13 292×36 | 41,392.13 308×36
- **passwordRow**: box: 49,490.13 292×20 | 41,456.13 308×20
- **passwordLabel**: box: 49,490.5 68×19.25 | 41,456.5 61.47×19.25
- **forgot**: box: 188,490.13 153×20 | 205.81,456.13 143.19×20
- **password**: box: 49,522.13 292×36 | 41,488.13 308×36; border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px
- **login**: box: 49,586.13 292×36 | 41,552.13 308×32
- **signUpLine**: box: 49,634.13 292×21 | 41,648.13 308×21
- **signUp**: box: 251,635.13 48×18 | 246.53,650.13 47.48×16
- **terms**: box: 24,704.13 342×42 | 24,710.13 342×42
- **termsLink**: box: 98,705.13 241×39 | 111.09,712.13 228.91×37
- **privacyLink**: box: 197,726.13 92×18 | 188.92,733.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### hover

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### apple

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Apple here..

- **column**: box: 24,97.88 342×648.25 | 24,91.88 342×660.25; height: 648.25px | 660.25px
- **brand**: box: 143,97.88 104×24 | 143.42,91.88 103.14×24
- **logo**: box: 143,97.88 24×24 | 143.42,91.88 24×24
- **logoIcon**: box: 147,101.88 16×16 | 147.42,95.88 16×16
- **root**: box: 24,145.88 342×600.25 | 24,139.88 342×612.25; height: 600.25px | 612.25px
- **card**: box: 24,145.88 342×534.25 | 24,139.88 342×546.25; height: 534.25px | 546.25px
- **header**: box: 25,170.88 340×56 | 25,156.88 340×52
- **title**: box: 49,170.88 292×28 | 41,156.88 308×28
- **description**: box: 49,206.88 292×20 | 41,188.88 308×20
- **content**: box: 25,250.88 340×404.25 | 25,224.88 340×444.25; height: 404.25px | 444.25px
- **form**: box: 49,250.88 292×404.25 | 41,224.88 308×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 49,250.88 292×404.25 | 41,224.88 308×444.25; height: 404.25px | 444.25px
- **providers**: box: 49,250.88 292×84 | 41,224.88 308×76
- **apple**: box: 49,250.88 292×36 | 41,224.88 308×32; color: rgb(23, 23, 23) | rgb(10, 10, 10); background-color: rgb(245, 245, 245) | rgb(255, 255, 255)
- **appleIcon**: box: 126,260.88 16×16 | 132.02,232.88 16×16; color: rgb(23, 23, 23) | rgb(10, 10, 10)
- **google**: box: 49,298.88 292×36 | 41,268.88 308×32
- **googleIcon**: box: 121,308.88 16×16 | 126.95,276.88 16×16
- **separator**: box: 49,354.88 292×20 | 41,320.88 308×20
- **separatorLine**: box: 49,364.88 292×1 | 41,330.38 95.41×1
- **separatorText**: box: 134,354.88 122×20 | 144.41,320.88 101.17×20
- **emailField**: box: 49,394.88 292×67.25 | 41,360.88 308×67.25
- **emailLabel**: box: 49,394.88 292×19.25 | 41,360.88 308×19.25
- **email**: box: 49,426.13 292×36 | 41,392.13 308×36
- **passwordRow**: box: 49,490.13 292×20 | 41,456.13 308×20
- **passwordLabel**: box: 49,490.5 68×19.25 | 41,456.5 61.47×19.25
- **forgot**: box: 188,490.13 153×20 | 205.81,456.13 143.19×20
- **password**: box: 49,522.13 292×36 | 41,488.13 308×36
- **login**: box: 49,586.13 292×36 | 41,552.13 308×32
- **signUpLine**: box: 49,634.13 292×21 | 41,648.13 308×21
- **signUp**: box: 251,635.13 48×18 | 246.53,650.13 47.48×16
- **terms**: box: 24,704.13 342×42 | 24,710.13 342×42
- **termsLink**: box: 98,705.13 241×39 | 111.09,712.13 228.91×37
- **privacyLink**: box: 197,726.13 92×18 | 188.92,733.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### google

Behavior, shadcn: focus on button[button] "Login with Google"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Google"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Google here..

- **column**: box: 24,97.88 342×648.25 | 24,91.88 342×660.25; height: 648.25px | 660.25px
- **brand**: box: 143,97.88 104×24 | 143.42,91.88 103.14×24
- **logo**: box: 143,97.88 24×24 | 143.42,91.88 24×24
- **logoIcon**: box: 147,101.88 16×16 | 147.42,95.88 16×16
- **root**: box: 24,145.88 342×600.25 | 24,139.88 342×612.25; height: 600.25px | 612.25px
- **card**: box: 24,145.88 342×534.25 | 24,139.88 342×546.25; height: 534.25px | 546.25px
- **header**: box: 25,170.88 340×56 | 25,156.88 340×52
- **title**: box: 49,170.88 292×28 | 41,156.88 308×28
- **description**: box: 49,206.88 292×20 | 41,188.88 308×20
- **content**: box: 25,250.88 340×404.25 | 25,224.88 340×444.25; height: 404.25px | 444.25px
- **form**: box: 49,250.88 292×404.25 | 41,224.88 308×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 49,250.88 292×404.25 | 41,224.88 308×444.25; height: 404.25px | 444.25px
- **providers**: box: 49,250.88 292×84 | 41,224.88 308×76
- **apple**: box: 49,250.88 292×36 | 41,224.88 308×32
- **appleIcon**: box: 126,260.88 16×16 | 132.02,232.88 16×16
- **google**: box: 49,298.88 292×36 | 41,268.88 308×32; color: rgb(23, 23, 23) | rgb(10, 10, 10); background-color: rgb(245, 245, 245) | rgb(255, 255, 255)
- **googleIcon**: box: 121,308.88 16×16 | 126.95,276.88 16×16; color: rgb(23, 23, 23) | rgb(10, 10, 10)
- **separator**: box: 49,354.88 292×20 | 41,320.88 308×20
- **separatorLine**: box: 49,364.88 292×1 | 41,330.38 95.41×1
- **separatorText**: box: 134,354.88 122×20 | 144.41,320.88 101.17×20
- **emailField**: box: 49,394.88 292×67.25 | 41,360.88 308×67.25
- **emailLabel**: box: 49,394.88 292×19.25 | 41,360.88 308×19.25
- **email**: box: 49,426.13 292×36 | 41,392.13 308×36
- **passwordRow**: box: 49,490.13 292×20 | 41,456.13 308×20
- **passwordLabel**: box: 49,490.5 68×19.25 | 41,456.5 61.47×19.25
- **forgot**: box: 188,490.13 153×20 | 205.81,456.13 143.19×20
- **password**: box: 49,522.13 292×36 | 41,488.13 308×36
- **login**: box: 49,586.13 292×36 | 41,552.13 308×32
- **signUpLine**: box: 49,634.13 292×21 | 41,648.13 308×21
- **signUp**: box: 251,635.13 48×18 | 246.53,650.13 47.48×16
- **terms**: box: 24,704.13 342×42 | 24,710.13 342×42
- **termsLink**: box: 98,705.13 241×39 | 111.09,712.13 228.91×37
- **privacyLink**: box: 197,726.13 92×18 | 188.92,733.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### loginFocus

Behavior, shadcn: focus on button[submit] "Login"; email invalid; requests: none.

Behavior, RemixCN: focus on button[submit] "Login"; email invalid; requests: none.

- **login**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### scrolled

Behavior, shadcn: focus on body; email invalid; requests: none; wheel: page 0→0.

Behavior, RemixCN: focus on body; email invalid; requests: none; wheel: page 0→0.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

## standalone-phone-dark

Focus order, the same on both: a "Acme Inc." → button[button] "Login with Apple" → button[button] "Login with Google" → input#email[email] → a "Forgot your password?" → input#password[password] → button[submit] "Login" → a "Sign up" → a "Terms of Service" → a "Privacy Policy" → left the block.

### rest

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

- **page**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **column**: box: 24,97.88 342×648.25 | 24,117.88 342×608.25; height: 648.25px | 608.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **brand**: box: 143,97.88 104×24 | 143.42,117.88 103.14×24; width: 104px | 103.141px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **logo**: tag: div | span; box: 143,97.88 24×24 | 143.42,117.88 24×24
- **logoIcon**: box: 147,101.88 16×16 | 147.42,121.88 16×16
- **root**: box: 24,145.88 342×600.25 | 24,165.88 342×560.25; height: 600.25px | 560.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **card**: box: 24,145.88 342×534.25 | 24,165.88 342×494.25; height: 534.25px | 494.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; row-gap: 24px | 16px; column-gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; border-top: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-right: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-bottom: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-left: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 25,170.88 340×56 | 25,182.88 340×52; height: 56px | 52px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; row-gap: 8px | 4px; column-gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 49,170.88 292×28 | 41,182.88 308×28; width: 292px | 308px; font-weight: 600 | 500
- **description**: box: 49,206.88 292×20 | 41,214.88 308×20; width: 292px | 308px
- **content**: box: 25,250.88 340×404.25 | 25,250.88 340×392.25; height: 404.25px | 392.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px
- **form**: box: 49,250.88 292×404.25 | 41,250.88 308×392.25; width: 292px | 308px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **fieldGroup**: box: 49,250.88 292×404.25 | 41,250.88 308×392.25; width: 292px | 308px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **providers**: box: 49,250.88 292×84 | 41,250.88 308×76; width: 292px | 308px; height: 84px | 76px; font-size: 16px | 14px; line-height: 24px | 20px
- **apple**: box: 49,250.88 292×36 | 41,250.88 308×32; width: 292px | 308px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **appleIcon**: box: 126,260.88 16×16 | 132.02,258.88 16×16; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px; paths: <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"></path>
- **google**: box: 49,298.88 292×36 | 41,294.88 308×32; width: 292px | 308px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **googleIcon**: box: 121,308.88 16×16 | 126.95,302.88 16×16; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px; paths: <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"></path>
- **separator**: box: 49,354.88 292×20 | 41,346.88 308×20; display: block | flex; width: 292px | 308px; gap: normal | 8px; row-gap: normal | 8px; column-gap: normal | 8px; align-items: normal | center; color: rgb(250, 250, 250) | rgb(161, 161, 161)
- **separatorLine**: box: 49,364.88 292×1 | 41,356.38 95.41×1; width: 292px | 95.4062px; color: rgb(250, 250, 250) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 134,354.88 122×20 | 144.41,346.88 101.17×20; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 85px | 0px; text-align: start | center; background-color: rgb(23, 23, 23) | transparent
- **emailField**: box: 49,394.88 292×67.25 | 41,386.88 308×67.25; width: 292px | 308px; font-size: 16px | 14px; line-height: 24px | 20px
- **emailLabel**: box: 49,394.88 292×19.25 | 41,386.88 308×19.25; width: 292px | 308px; transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 49,426.13 292×36 | 41,418.13 308×36; width: 292px | 308px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **passwordRow**: box: 49,490.13 292×20 | 41,482.13 308×20; width: 292px | 308px; gap: normal | normal 8px; column-gap: normal | 8px; flex-wrap: nowrap | wrap; font-size: 16px | 14px; line-height: 24px | 20px
- **passwordLabel**: box: 49,490.5 68×19.25 | 41,482.5 61.47×19.25; width: 68px | 61.4688px; transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 188,490.13 153×20 | 205.81,482.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 71px | 0px 0px 0px 95.3438px
- **password**: box: 49,522.13 292×36 | 41,514.13 308×36; width: 292px | 308px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **login**: box: 49,586.13 292×36 | 41,578.13 308×32; width: 292px | 308px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **signUpLine**: box: 49,634.13 292×21 | 41,622.13 308×21; width: 292px | 308px
- **signUp**: box: 251,635.13 48×18 | 246.53,624.13 47.48×16
- **terms**: box: 24,704.13 342×42 | 24,684.13 342×42
- **termsLink**: box: 98,705.13 241×39 | 111.09,686.13 228.91×37
- **privacyLink**: box: 197,726.13 92×18 | 188.92,707.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### logoFocus

Behavior, shadcn: focus on a "Acme Inc."; email invalid; requests: none.

Behavior, RemixCN: focus on a "Acme Inc."; email invalid; requests: none.

- **brand**: outline: rgba(116, 116, 116, 0.5) auto 1px | rgb(115, 115, 115) solid 2px; outline-offset: 1px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### appleFocus

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none.

- **apple**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emailFocus

Behavior, shadcn: focus on input#email[email]; email invalid; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid; requests: none.

- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emptySubmit

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### badEmail

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### filled

Behavior, shadcn: focus on input#password[password]; email valid; requests: none.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none.

- **password**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### submitted

Behavior, shadcn: focus on body; email invalid; requests: GET document https://ui.shadcn.com/view/new-york-v4/login-03?.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none; status: Demo: nothing was sent. Your app would sign in ada@example.com here..

- **column**: box: 24,97.88 342×648.25 | 24,91.88 342×660.25; height: 648.25px | 660.25px
- **brand**: box: 143,97.88 104×24 | 143.42,91.88 103.14×24
- **logo**: box: 143,97.88 24×24 | 143.42,91.88 24×24
- **logoIcon**: box: 147,101.88 16×16 | 147.42,95.88 16×16
- **root**: box: 24,145.88 342×600.25 | 24,139.88 342×612.25; height: 600.25px | 612.25px
- **card**: box: 24,145.88 342×534.25 | 24,139.88 342×546.25; height: 534.25px | 546.25px
- **header**: box: 25,170.88 340×56 | 25,156.88 340×52
- **title**: box: 49,170.88 292×28 | 41,156.88 308×28
- **description**: box: 49,206.88 292×20 | 41,188.88 308×20
- **content**: box: 25,250.88 340×404.25 | 25,224.88 340×444.25; height: 404.25px | 444.25px
- **form**: box: 49,250.88 292×404.25 | 41,224.88 308×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 49,250.88 292×404.25 | 41,224.88 308×444.25; height: 404.25px | 444.25px
- **providers**: box: 49,250.88 292×84 | 41,224.88 308×76
- **apple**: box: 49,250.88 292×36 | 41,224.88 308×32
- **appleIcon**: box: 126,260.88 16×16 | 132.02,232.88 16×16
- **google**: box: 49,298.88 292×36 | 41,268.88 308×32
- **googleIcon**: box: 121,308.88 16×16 | 126.95,276.88 16×16
- **separator**: box: 49,354.88 292×20 | 41,320.88 308×20
- **separatorLine**: box: 49,364.88 292×1 | 41,330.38 95.41×1
- **separatorText**: box: 134,354.88 122×20 | 144.41,320.88 101.17×20
- **emailField**: box: 49,394.88 292×67.25 | 41,360.88 308×67.25
- **emailLabel**: box: 49,394.88 292×19.25 | 41,360.88 308×19.25
- **email**: box: 49,426.13 292×36 | 41,392.13 308×36
- **passwordRow**: box: 49,490.13 292×20 | 41,456.13 308×20
- **passwordLabel**: box: 49,490.5 68×19.25 | 41,456.5 61.47×19.25
- **forgot**: box: 188,490.13 153×20 | 205.81,456.13 143.19×20
- **password**: box: 49,522.13 292×36 | 41,488.13 308×36; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px
- **login**: box: 49,586.13 292×36 | 41,552.13 308×32
- **signUpLine**: box: 49,634.13 292×21 | 41,648.13 308×21
- **signUp**: box: 251,635.13 48×18 | 246.53,650.13 47.48×16
- **terms**: box: 24,704.13 342×42 | 24,710.13 342×42
- **termsLink**: box: 98,705.13 241×39 | 111.09,712.13 228.91×37
- **privacyLink**: box: 197,726.13 92×18 | 188.92,733.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### hover

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### apple

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Apple here..

- **column**: box: 24,97.88 342×648.25 | 24,91.88 342×660.25; height: 648.25px | 660.25px
- **brand**: box: 143,97.88 104×24 | 143.42,91.88 103.14×24
- **logo**: box: 143,97.88 24×24 | 143.42,91.88 24×24
- **logoIcon**: box: 147,101.88 16×16 | 147.42,95.88 16×16
- **root**: box: 24,145.88 342×600.25 | 24,139.88 342×612.25; height: 600.25px | 612.25px
- **card**: box: 24,145.88 342×534.25 | 24,139.88 342×546.25; height: 534.25px | 546.25px
- **header**: box: 25,170.88 340×56 | 25,156.88 340×52
- **title**: box: 49,170.88 292×28 | 41,156.88 308×28
- **description**: box: 49,206.88 292×20 | 41,188.88 308×20
- **content**: box: 25,250.88 340×404.25 | 25,224.88 340×444.25; height: 404.25px | 444.25px
- **form**: box: 49,250.88 292×404.25 | 41,224.88 308×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 49,250.88 292×404.25 | 41,224.88 308×444.25; height: 404.25px | 444.25px
- **providers**: box: 49,250.88 292×84 | 41,224.88 308×76
- **apple**: box: 49,250.88 292×36 | 41,224.88 308×32; background-color: rgba(255, 255, 255, 0.07) | rgba(116, 116, 116, 0.3)
- **appleIcon**: box: 126,260.88 16×16 | 132.02,232.88 16×16
- **google**: box: 49,298.88 292×36 | 41,268.88 308×32
- **googleIcon**: box: 121,308.88 16×16 | 126.95,276.88 16×16
- **separator**: box: 49,354.88 292×20 | 41,320.88 308×20
- **separatorLine**: box: 49,364.88 292×1 | 41,330.38 95.41×1
- **separatorText**: box: 134,354.88 122×20 | 144.41,320.88 101.17×20
- **emailField**: box: 49,394.88 292×67.25 | 41,360.88 308×67.25
- **emailLabel**: box: 49,394.88 292×19.25 | 41,360.88 308×19.25
- **email**: box: 49,426.13 292×36 | 41,392.13 308×36
- **passwordRow**: box: 49,490.13 292×20 | 41,456.13 308×20
- **passwordLabel**: box: 49,490.5 68×19.25 | 41,456.5 61.47×19.25
- **forgot**: box: 188,490.13 153×20 | 205.81,456.13 143.19×20
- **password**: box: 49,522.13 292×36 | 41,488.13 308×36
- **login**: box: 49,586.13 292×36 | 41,552.13 308×32
- **signUpLine**: box: 49,634.13 292×21 | 41,648.13 308×21
- **signUp**: box: 251,635.13 48×18 | 246.53,650.13 47.48×16
- **terms**: box: 24,704.13 342×42 | 24,710.13 342×42
- **termsLink**: box: 98,705.13 241×39 | 111.09,712.13 228.91×37
- **privacyLink**: box: 197,726.13 92×18 | 188.92,733.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### google

Behavior, shadcn: focus on button[button] "Login with Google"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Google"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Google here..

- **column**: box: 24,97.88 342×648.25 | 24,91.88 342×660.25; height: 648.25px | 660.25px
- **brand**: box: 143,97.88 104×24 | 143.42,91.88 103.14×24
- **logo**: box: 143,97.88 24×24 | 143.42,91.88 24×24
- **logoIcon**: box: 147,101.88 16×16 | 147.42,95.88 16×16
- **root**: box: 24,145.88 342×600.25 | 24,139.88 342×612.25; height: 600.25px | 612.25px
- **card**: box: 24,145.88 342×534.25 | 24,139.88 342×546.25; height: 534.25px | 546.25px
- **header**: box: 25,170.88 340×56 | 25,156.88 340×52
- **title**: box: 49,170.88 292×28 | 41,156.88 308×28
- **description**: box: 49,206.88 292×20 | 41,188.88 308×20
- **content**: box: 25,250.88 340×404.25 | 25,224.88 340×444.25; height: 404.25px | 444.25px
- **form**: box: 49,250.88 292×404.25 | 41,224.88 308×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 49,250.88 292×404.25 | 41,224.88 308×444.25; height: 404.25px | 444.25px
- **providers**: box: 49,250.88 292×84 | 41,224.88 308×76
- **apple**: box: 49,250.88 292×36 | 41,224.88 308×32
- **appleIcon**: box: 126,260.88 16×16 | 132.02,232.88 16×16
- **google**: box: 49,298.88 292×36 | 41,268.88 308×32; background-color: rgba(255, 255, 255, 0.07) | rgba(116, 116, 116, 0.3)
- **googleIcon**: box: 121,308.88 16×16 | 126.95,276.88 16×16
- **separator**: box: 49,354.88 292×20 | 41,320.88 308×20
- **separatorLine**: box: 49,364.88 292×1 | 41,330.38 95.41×1
- **separatorText**: box: 134,354.88 122×20 | 144.41,320.88 101.17×20
- **emailField**: box: 49,394.88 292×67.25 | 41,360.88 308×67.25
- **emailLabel**: box: 49,394.88 292×19.25 | 41,360.88 308×19.25
- **email**: box: 49,426.13 292×36 | 41,392.13 308×36
- **passwordRow**: box: 49,490.13 292×20 | 41,456.13 308×20
- **passwordLabel**: box: 49,490.5 68×19.25 | 41,456.5 61.47×19.25
- **forgot**: box: 188,490.13 153×20 | 205.81,456.13 143.19×20
- **password**: box: 49,522.13 292×36 | 41,488.13 308×36
- **login**: box: 49,586.13 292×36 | 41,552.13 308×32
- **signUpLine**: box: 49,634.13 292×21 | 41,648.13 308×21
- **signUp**: box: 251,635.13 48×18 | 246.53,650.13 47.48×16
- **terms**: box: 24,704.13 342×42 | 24,710.13 342×42
- **termsLink**: box: 98,705.13 241×39 | 111.09,712.13 228.91×37
- **privacyLink**: box: 197,726.13 92×18 | 188.92,733.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### loginFocus

Behavior, shadcn: focus on button[submit] "Login"; email invalid; requests: none.

Behavior, RemixCN: focus on button[submit] "Login"; email invalid; requests: none.

- **login**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### scrolled

Behavior, shadcn: focus on body; email invalid; requests: none; wheel: page 0→0.

Behavior, RemixCN: focus on body; email invalid; requests: none; wheel: page 0→0.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

## gallery-desktop-light

Both galleries' frames were placed with their top 100px below the window's top before each state, so they sit at the same place.

Focus order, the same on both: a "Acme Inc." → button[button] "Login with Apple" → button[button] "Login with Google" → input#email[email] → a "Forgot your password?" → input#password[password] → button[submit] "Login" → a "Sign up" → a "Terms of Service" → a "Privacy Policy" → left the block.

### rest

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

- **page**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **column**: box: 401,140.88 384×648.25 | 401,160.88 384×608.25; height: 648.25px | 608.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **brand**: box: 541,140.88 104×24 | 541.42,160.88 103.14×24; width: 104px | 103.141px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **logo**: tag: div | span; box: 541,140.88 24×24 | 541.42,160.88 24×24; background-color: rgb(0, 0, 0) | rgb(23, 23, 23)
- **logoIcon**: box: 545,144.88 16×16 | 545.42,164.88 16×16
- **root**: box: 401,188.88 384×600.25 | 401,208.88 384×560.25; height: 600.25px | 560.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **card**: box: 401,188.88 384×534.25 | 401,208.88 384×494.25; height: 534.25px | 494.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; row-gap: 24px | 16px; column-gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 402,213.88 382×56 | 402,225.88 382×52; height: 56px | 52px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; row-gap: 8px | 4px; column-gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 426,213.88 334×28 | 418,225.88 350×28; width: 334px | 350px; font-weight: 600 | 500; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **description**: box: 426,249.88 334×20 | 418,257.88 350×20; width: 334px | 350px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **content**: box: 402,293.88 382×404.25 | 402,293.88 382×392.25; height: 404.25px | 392.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 426,293.88 334×404.25 | 418,293.88 350×392.25; width: 334px | 350px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 426,293.88 334×404.25 | 418,293.88 350×392.25; width: 334px | 350px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **providers**: box: 426,293.88 334×84 | 418,293.88 350×76; width: 334px | 350px; height: 84px | 76px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **apple**: box: 426,293.88 334×36 | 418,293.88 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **appleIcon**: box: 524,303.88 16×16 | 530.02,301.88 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px; paths: <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"></path>
- **google**: box: 426,341.88 334×36 | 418,337.88 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **googleIcon**: box: 519,351.88 16×16 | 524.95,345.88 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px; paths: <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"></path>
- **separator**: box: 426,397.88 334×20 | 418,389.88 350×20; display: block | flex; width: 334px | 350px; gap: normal | 8px; row-gap: normal | 8px; column-gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 426,407.88 334×1 | 418,399.38 116.41×1; width: 334px | 116.406px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 532,397.88 122×20 | 542.41,389.88 101.17×20; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 106px | 0px; text-align: start | center; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent
- **emailField**: box: 426,437.88 334×67.25 | 418,429.88 350×67.25; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 426,437.88 334×19.25 | 418,429.88 350×19.25; width: 334px | 350px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 426,469.13 334×36 | 418,461.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **passwordRow**: box: 426,533.13 334×20 | 418,525.13 350×20; width: 334px | 350px; gap: normal | normal 8px; column-gap: normal | 8px; flex-wrap: nowrap | wrap; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 426,533.5 68×19.25 | 418,525.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 607,533.13 153×20 | 624.81,525.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 113px | 0px 0px 0px 137.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 426,565.13 334×36 | 418,557.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **login**: box: 426,629.13 334×36 | 418,621.13 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **signUpLine**: box: 426,677.13 334×21 | 418,665.13 350×21; width: 334px | 350px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **signUp**: box: 649,678.13 48×18 | 644.53,667.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **terms**: box: 401,747.13 384×42 | 401,727.13 384×42; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **termsLink**: box: 505,748.13 241×39 | 509.09,729.13 228.91×37; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **privacyLink**: box: 586,769.13 92×18 | 586.92,750.13 86.09×16; color: rgb(115, 115, 115) | rgb(110, 111, 111)

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### logoFocus

Behavior, shadcn: focus on a "Acme Inc."; email invalid; requests: none.

Behavior, RemixCN: focus on a "Acme Inc."; email invalid; requests: none.

- **brand**: outline: rgba(161, 161, 161, 0.5) auto 1px | rgb(115, 115, 115) solid 2px; outline-offset: 1px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### appleFocus

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none.

- **apple**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emailFocus

Behavior, shadcn: focus on input#email[email]; email invalid; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid; requests: none.

- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emptySubmit

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### badEmail

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### filled

Behavior, shadcn: focus on input#password[password]; email valid; requests: none.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none.

- **password**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### submitted

Behavior, shadcn: focus on body; email invalid; requests: GET document https://ui.shadcn.com/view/new-york-v4/login-03?.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none; status: Demo: nothing was sent. Your app would sign in ada@example.com here..

- **column**: box: 401,140.88 384×648.25 | 401,134.88 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 541,140.88 104×24 | 541.42,134.88 103.14×24
- **logo**: box: 541,140.88 24×24 | 541.42,134.88 24×24
- **logoIcon**: box: 545,144.88 16×16 | 545.42,138.88 16×16
- **root**: box: 401,188.88 384×600.25 | 401,182.88 384×612.25; height: 600.25px | 612.25px
- **card**: box: 401,188.88 384×534.25 | 401,182.88 384×546.25; height: 534.25px | 546.25px
- **header**: box: 402,213.88 382×56 | 402,199.88 382×52
- **title**: box: 426,213.88 334×28 | 418,199.88 350×28
- **description**: box: 426,249.88 334×20 | 418,231.88 350×20
- **content**: box: 402,293.88 382×404.25 | 402,267.88 382×444.25; height: 404.25px | 444.25px
- **form**: box: 426,293.88 334×404.25 | 418,267.88 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 426,293.88 334×404.25 | 418,267.88 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 426,293.88 334×84 | 418,267.88 350×76
- **apple**: box: 426,293.88 334×36 | 418,267.88 350×32
- **appleIcon**: box: 524,303.88 16×16 | 530.02,275.88 16×16
- **google**: box: 426,341.88 334×36 | 418,311.88 350×32
- **googleIcon**: box: 519,351.88 16×16 | 524.95,319.88 16×16
- **separator**: box: 426,397.88 334×20 | 418,363.88 350×20
- **separatorLine**: box: 426,407.88 334×1 | 418,373.38 116.41×1
- **separatorText**: box: 532,397.88 122×20 | 542.41,363.88 101.17×20
- **emailField**: box: 426,437.88 334×67.25 | 418,403.88 350×67.25
- **emailLabel**: box: 426,437.88 334×19.25 | 418,403.88 350×19.25
- **email**: box: 426,469.13 334×36 | 418,435.13 350×36
- **passwordRow**: box: 426,533.13 334×20 | 418,499.13 350×20
- **passwordLabel**: box: 426,533.5 68×19.25 | 418,499.5 61.47×19.25
- **forgot**: box: 607,533.13 153×20 | 624.81,499.13 143.19×20
- **password**: box: 426,565.13 334×36 | 418,531.13 350×36; border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px
- **login**: box: 426,629.13 334×36 | 418,595.13 350×32
- **signUpLine**: box: 426,677.13 334×21 | 418,691.13 350×21
- **signUp**: box: 649,678.13 48×18 | 644.53,693.13 47.48×16
- **terms**: box: 401,747.13 384×42 | 401,753.13 384×42
- **termsLink**: box: 505,748.13 241×39 | 509.09,755.13 228.91×37
- **privacyLink**: box: 586,769.13 92×18 | 586.92,776.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### hover

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### apple

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Apple here..

- **column**: box: 401,140.88 384×648.25 | 401,134.88 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 541,140.88 104×24 | 541.42,134.88 103.14×24
- **logo**: box: 541,140.88 24×24 | 541.42,134.88 24×24
- **logoIcon**: box: 545,144.88 16×16 | 545.42,138.88 16×16
- **root**: box: 401,188.88 384×600.25 | 401,182.88 384×612.25; height: 600.25px | 612.25px
- **card**: box: 401,188.88 384×534.25 | 401,182.88 384×546.25; height: 534.25px | 546.25px
- **header**: box: 402,213.88 382×56 | 402,199.88 382×52
- **title**: box: 426,213.88 334×28 | 418,199.88 350×28
- **description**: box: 426,249.88 334×20 | 418,231.88 350×20
- **content**: box: 402,293.88 382×404.25 | 402,267.88 382×444.25; height: 404.25px | 444.25px
- **form**: box: 426,293.88 334×404.25 | 418,267.88 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 426,293.88 334×404.25 | 418,267.88 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 426,293.88 334×84 | 418,267.88 350×76
- **apple**: box: 426,293.88 334×36 | 418,267.88 350×32; color: rgb(23, 23, 23) | rgb(10, 10, 10); background-color: rgb(245, 245, 245) | rgb(255, 255, 255)
- **appleIcon**: box: 524,303.88 16×16 | 530.02,275.88 16×16; color: rgb(23, 23, 23) | rgb(10, 10, 10)
- **google**: box: 426,341.88 334×36 | 418,311.88 350×32
- **googleIcon**: box: 519,351.88 16×16 | 524.95,319.88 16×16
- **separator**: box: 426,397.88 334×20 | 418,363.88 350×20
- **separatorLine**: box: 426,407.88 334×1 | 418,373.38 116.41×1
- **separatorText**: box: 532,397.88 122×20 | 542.41,363.88 101.17×20
- **emailField**: box: 426,437.88 334×67.25 | 418,403.88 350×67.25
- **emailLabel**: box: 426,437.88 334×19.25 | 418,403.88 350×19.25
- **email**: box: 426,469.13 334×36 | 418,435.13 350×36
- **passwordRow**: box: 426,533.13 334×20 | 418,499.13 350×20
- **passwordLabel**: box: 426,533.5 68×19.25 | 418,499.5 61.47×19.25
- **forgot**: box: 607,533.13 153×20 | 624.81,499.13 143.19×20
- **password**: box: 426,565.13 334×36 | 418,531.13 350×36
- **login**: box: 426,629.13 334×36 | 418,595.13 350×32
- **signUpLine**: box: 426,677.13 334×21 | 418,691.13 350×21
- **signUp**: box: 649,678.13 48×18 | 644.53,693.13 47.48×16
- **terms**: box: 401,747.13 384×42 | 401,753.13 384×42
- **termsLink**: box: 505,748.13 241×39 | 509.09,755.13 228.91×37
- **privacyLink**: box: 586,769.13 92×18 | 586.92,776.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### google

Behavior, shadcn: focus on button[button] "Login with Google"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Google"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Google here..

- **column**: box: 401,140.88 384×648.25 | 401,134.88 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 541,140.88 104×24 | 541.42,134.88 103.14×24
- **logo**: box: 541,140.88 24×24 | 541.42,134.88 24×24
- **logoIcon**: box: 545,144.88 16×16 | 545.42,138.88 16×16
- **root**: box: 401,188.88 384×600.25 | 401,182.88 384×612.25; height: 600.25px | 612.25px
- **card**: box: 401,188.88 384×534.25 | 401,182.88 384×546.25; height: 534.25px | 546.25px
- **header**: box: 402,213.88 382×56 | 402,199.88 382×52
- **title**: box: 426,213.88 334×28 | 418,199.88 350×28
- **description**: box: 426,249.88 334×20 | 418,231.88 350×20
- **content**: box: 402,293.88 382×404.25 | 402,267.88 382×444.25; height: 404.25px | 444.25px
- **form**: box: 426,293.88 334×404.25 | 418,267.88 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 426,293.88 334×404.25 | 418,267.88 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 426,293.88 334×84 | 418,267.88 350×76
- **apple**: box: 426,293.88 334×36 | 418,267.88 350×32
- **appleIcon**: box: 524,303.88 16×16 | 530.02,275.88 16×16
- **google**: box: 426,341.88 334×36 | 418,311.88 350×32; color: rgb(23, 23, 23) | rgb(10, 10, 10); background-color: rgb(245, 245, 245) | rgb(255, 255, 255)
- **googleIcon**: box: 519,351.88 16×16 | 524.95,319.88 16×16; color: rgb(23, 23, 23) | rgb(10, 10, 10)
- **separator**: box: 426,397.88 334×20 | 418,363.88 350×20
- **separatorLine**: box: 426,407.88 334×1 | 418,373.38 116.41×1
- **separatorText**: box: 532,397.88 122×20 | 542.41,363.88 101.17×20
- **emailField**: box: 426,437.88 334×67.25 | 418,403.88 350×67.25
- **emailLabel**: box: 426,437.88 334×19.25 | 418,403.88 350×19.25
- **email**: box: 426,469.13 334×36 | 418,435.13 350×36
- **passwordRow**: box: 426,533.13 334×20 | 418,499.13 350×20
- **passwordLabel**: box: 426,533.5 68×19.25 | 418,499.5 61.47×19.25
- **forgot**: box: 607,533.13 153×20 | 624.81,499.13 143.19×20
- **password**: box: 426,565.13 334×36 | 418,531.13 350×36
- **login**: box: 426,629.13 334×36 | 418,595.13 350×32
- **signUpLine**: box: 426,677.13 334×21 | 418,691.13 350×21
- **signUp**: box: 649,678.13 48×18 | 644.53,693.13 47.48×16
- **terms**: box: 401,747.13 384×42 | 401,753.13 384×42
- **termsLink**: box: 505,748.13 241×39 | 509.09,755.13 228.91×37
- **privacyLink**: box: 586,769.13 92×18 | 586.92,776.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### loginFocus

Behavior, shadcn: focus on button[submit] "Login"; email invalid; requests: none.

Behavior, RemixCN: focus on button[submit] "Login"; email invalid; requests: none.

- **login**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### scrolled

Behavior, shadcn: focus on body; email invalid; requests: none; wheel: page 2656→2656, frame 0→0.

Behavior, RemixCN: focus on body; email invalid; requests: none; wheel: page 2653→2893, frame 0→0.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

## gallery-desktop-dark

Both galleries' frames were placed with their top 100px below the window's top before each state, so they sit at the same place.

Focus order, the same on both: a "Acme Inc." → button[button] "Login with Apple" → button[button] "Login with Google" → input#email[email] → a "Forgot your password?" → input#password[password] → button[submit] "Login" → a "Sign up" → a "Terms of Service" → a "Privacy Policy" → left the block.

### rest

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

- **page**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **column**: box: 401,140.88 384×648.25 | 401,160.88 384×608.25; height: 648.25px | 608.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **brand**: box: 541,140.88 104×24 | 541.42,160.88 103.14×24; width: 104px | 103.141px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **logo**: tag: div | span; box: 541,140.88 24×24 | 541.42,160.88 24×24
- **logoIcon**: box: 545,144.88 16×16 | 545.42,164.88 16×16
- **root**: box: 401,188.88 384×600.25 | 401,208.88 384×560.25; height: 600.25px | 560.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **card**: box: 401,188.88 384×534.25 | 401,208.88 384×494.25; height: 534.25px | 494.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; row-gap: 24px | 16px; column-gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; border-top: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-right: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-bottom: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-left: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 402,213.88 382×56 | 402,225.88 382×52; height: 56px | 52px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; row-gap: 8px | 4px; column-gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 426,213.88 334×28 | 418,225.88 350×28; width: 334px | 350px; font-weight: 600 | 500
- **description**: box: 426,249.88 334×20 | 418,257.88 350×20; width: 334px | 350px
- **content**: box: 402,293.88 382×404.25 | 402,293.88 382×392.25; height: 404.25px | 392.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px
- **form**: box: 426,293.88 334×404.25 | 418,293.88 350×392.25; width: 334px | 350px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **fieldGroup**: box: 426,293.88 334×404.25 | 418,293.88 350×392.25; width: 334px | 350px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **providers**: box: 426,293.88 334×84 | 418,293.88 350×76; width: 334px | 350px; height: 84px | 76px; font-size: 16px | 14px; line-height: 24px | 20px
- **apple**: box: 426,293.88 334×36 | 418,293.88 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **appleIcon**: box: 524,303.88 16×16 | 530.02,301.88 16×16; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px; paths: <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"></path>
- **google**: box: 426,341.88 334×36 | 418,337.88 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **googleIcon**: box: 519,351.88 16×16 | 524.95,345.88 16×16; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px; paths: <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"></path>
- **separator**: box: 426,397.88 334×20 | 418,389.88 350×20; display: block | flex; width: 334px | 350px; gap: normal | 8px; row-gap: normal | 8px; column-gap: normal | 8px; align-items: normal | center; color: rgb(250, 250, 250) | rgb(161, 161, 161)
- **separatorLine**: box: 426,407.88 334×1 | 418,399.38 116.41×1; width: 334px | 116.406px; color: rgb(250, 250, 250) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 532,397.88 122×20 | 542.41,389.88 101.17×20; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 106px | 0px; text-align: start | center; background-color: rgb(23, 23, 23) | transparent
- **emailField**: box: 426,437.88 334×67.25 | 418,429.88 350×67.25; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px
- **emailLabel**: box: 426,437.88 334×19.25 | 418,429.88 350×19.25; width: 334px | 350px; transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 426,469.13 334×36 | 418,461.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **passwordRow**: box: 426,533.13 334×20 | 418,525.13 350×20; width: 334px | 350px; gap: normal | normal 8px; column-gap: normal | 8px; flex-wrap: nowrap | wrap; font-size: 16px | 14px; line-height: 24px | 20px
- **passwordLabel**: box: 426,533.5 68×19.25 | 418,525.5 61.47×19.25; width: 68px | 61.4688px; transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 607,533.13 153×20 | 624.81,525.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 113px | 0px 0px 0px 137.344px
- **password**: box: 426,565.13 334×36 | 418,557.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **login**: box: 426,629.13 334×36 | 418,621.13 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **signUpLine**: box: 426,677.13 334×21 | 418,665.13 350×21; width: 334px | 350px
- **signUp**: box: 649,678.13 48×18 | 644.53,667.13 47.48×16
- **terms**: box: 401,747.13 384×42 | 401,727.13 384×42
- **termsLink**: box: 505,748.13 241×39 | 509.09,729.13 228.91×37
- **privacyLink**: box: 586,769.13 92×18 | 586.92,750.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### logoFocus

Behavior, shadcn: focus on a "Acme Inc."; email invalid; requests: none.

Behavior, RemixCN: focus on a "Acme Inc."; email invalid; requests: none.

- **brand**: outline: rgba(116, 116, 116, 0.5) auto 1px | rgb(115, 115, 115) solid 2px; outline-offset: 1px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### appleFocus

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none.

- **apple**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emailFocus

Behavior, shadcn: focus on input#email[email]; email invalid; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid; requests: none.

- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emptySubmit

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### badEmail

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### filled

Behavior, shadcn: focus on input#password[password]; email valid; requests: none.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none.

- **password**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### submitted

Behavior, shadcn: focus on body; email invalid; requests: GET document https://ui.shadcn.com/view/new-york-v4/login-03?.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none; status: Demo: nothing was sent. Your app would sign in ada@example.com here..

- **column**: box: 401,140.88 384×648.25 | 401,134.88 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 541,140.88 104×24 | 541.42,134.88 103.14×24
- **logo**: box: 541,140.88 24×24 | 541.42,134.88 24×24
- **logoIcon**: box: 545,144.88 16×16 | 545.42,138.88 16×16
- **root**: box: 401,188.88 384×600.25 | 401,182.88 384×612.25; height: 600.25px | 612.25px
- **card**: box: 401,188.88 384×534.25 | 401,182.88 384×546.25; height: 534.25px | 546.25px
- **header**: box: 402,213.88 382×56 | 402,199.88 382×52
- **title**: box: 426,213.88 334×28 | 418,199.88 350×28
- **description**: box: 426,249.88 334×20 | 418,231.88 350×20
- **content**: box: 402,293.88 382×404.25 | 402,267.88 382×444.25; height: 404.25px | 444.25px
- **form**: box: 426,293.88 334×404.25 | 418,267.88 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 426,293.88 334×404.25 | 418,267.88 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 426,293.88 334×84 | 418,267.88 350×76
- **apple**: box: 426,293.88 334×36 | 418,267.88 350×32
- **appleIcon**: box: 524,303.88 16×16 | 530.02,275.88 16×16
- **google**: box: 426,341.88 334×36 | 418,311.88 350×32
- **googleIcon**: box: 519,351.88 16×16 | 524.95,319.88 16×16
- **separator**: box: 426,397.88 334×20 | 418,363.88 350×20
- **separatorLine**: box: 426,407.88 334×1 | 418,373.38 116.41×1
- **separatorText**: box: 532,397.88 122×20 | 542.41,363.88 101.17×20
- **emailField**: box: 426,437.88 334×67.25 | 418,403.88 350×67.25
- **emailLabel**: box: 426,437.88 334×19.25 | 418,403.88 350×19.25
- **email**: box: 426,469.13 334×36 | 418,435.13 350×36
- **passwordRow**: box: 426,533.13 334×20 | 418,499.13 350×20
- **passwordLabel**: box: 426,533.5 68×19.25 | 418,499.5 61.47×19.25
- **forgot**: box: 607,533.13 153×20 | 624.81,499.13 143.19×20
- **password**: box: 426,565.13 334×36 | 418,531.13 350×36; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px
- **login**: box: 426,629.13 334×36 | 418,595.13 350×32
- **signUpLine**: box: 426,677.13 334×21 | 418,691.13 350×21
- **signUp**: box: 649,678.13 48×18 | 644.53,693.13 47.48×16
- **terms**: box: 401,747.13 384×42 | 401,753.13 384×42
- **termsLink**: box: 505,748.13 241×39 | 509.09,755.13 228.91×37
- **privacyLink**: box: 586,769.13 92×18 | 586.92,776.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### hover

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### apple

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Apple here..

- **column**: box: 401,140.88 384×648.25 | 401,134.88 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 541,140.88 104×24 | 541.42,134.88 103.14×24
- **logo**: box: 541,140.88 24×24 | 541.42,134.88 24×24
- **logoIcon**: box: 545,144.88 16×16 | 545.42,138.88 16×16
- **root**: box: 401,188.88 384×600.25 | 401,182.88 384×612.25; height: 600.25px | 612.25px
- **card**: box: 401,188.88 384×534.25 | 401,182.88 384×546.25; height: 534.25px | 546.25px
- **header**: box: 402,213.88 382×56 | 402,199.88 382×52
- **title**: box: 426,213.88 334×28 | 418,199.88 350×28
- **description**: box: 426,249.88 334×20 | 418,231.88 350×20
- **content**: box: 402,293.88 382×404.25 | 402,267.88 382×444.25; height: 404.25px | 444.25px
- **form**: box: 426,293.88 334×404.25 | 418,267.88 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 426,293.88 334×404.25 | 418,267.88 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 426,293.88 334×84 | 418,267.88 350×76
- **apple**: box: 426,293.88 334×36 | 418,267.88 350×32; background-color: rgba(255, 255, 255, 0.07) | rgba(116, 116, 116, 0.3)
- **appleIcon**: box: 524,303.88 16×16 | 530.02,275.88 16×16
- **google**: box: 426,341.88 334×36 | 418,311.88 350×32
- **googleIcon**: box: 519,351.88 16×16 | 524.95,319.88 16×16
- **separator**: box: 426,397.88 334×20 | 418,363.88 350×20
- **separatorLine**: box: 426,407.88 334×1 | 418,373.38 116.41×1
- **separatorText**: box: 532,397.88 122×20 | 542.41,363.88 101.17×20
- **emailField**: box: 426,437.88 334×67.25 | 418,403.88 350×67.25
- **emailLabel**: box: 426,437.88 334×19.25 | 418,403.88 350×19.25
- **email**: box: 426,469.13 334×36 | 418,435.13 350×36
- **passwordRow**: box: 426,533.13 334×20 | 418,499.13 350×20
- **passwordLabel**: box: 426,533.5 68×19.25 | 418,499.5 61.47×19.25
- **forgot**: box: 607,533.13 153×20 | 624.81,499.13 143.19×20
- **password**: box: 426,565.13 334×36 | 418,531.13 350×36
- **login**: box: 426,629.13 334×36 | 418,595.13 350×32
- **signUpLine**: box: 426,677.13 334×21 | 418,691.13 350×21
- **signUp**: box: 649,678.13 48×18 | 644.53,693.13 47.48×16
- **terms**: box: 401,747.13 384×42 | 401,753.13 384×42
- **termsLink**: box: 505,748.13 241×39 | 509.09,755.13 228.91×37
- **privacyLink**: box: 586,769.13 92×18 | 586.92,776.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### google

Behavior, shadcn: focus on button[button] "Login with Google"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Google"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Google here..

- **column**: box: 401,140.88 384×648.25 | 401,134.88 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 541,140.88 104×24 | 541.42,134.88 103.14×24
- **logo**: box: 541,140.88 24×24 | 541.42,134.88 24×24
- **logoIcon**: box: 545,144.88 16×16 | 545.42,138.88 16×16
- **root**: box: 401,188.88 384×600.25 | 401,182.88 384×612.25; height: 600.25px | 612.25px
- **card**: box: 401,188.88 384×534.25 | 401,182.88 384×546.25; height: 534.25px | 546.25px
- **header**: box: 402,213.88 382×56 | 402,199.88 382×52
- **title**: box: 426,213.88 334×28 | 418,199.88 350×28
- **description**: box: 426,249.88 334×20 | 418,231.88 350×20
- **content**: box: 402,293.88 382×404.25 | 402,267.88 382×444.25; height: 404.25px | 444.25px
- **form**: box: 426,293.88 334×404.25 | 418,267.88 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 426,293.88 334×404.25 | 418,267.88 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 426,293.88 334×84 | 418,267.88 350×76
- **apple**: box: 426,293.88 334×36 | 418,267.88 350×32
- **appleIcon**: box: 524,303.88 16×16 | 530.02,275.88 16×16
- **google**: box: 426,341.88 334×36 | 418,311.88 350×32; background-color: rgba(255, 255, 255, 0.07) | rgba(116, 116, 116, 0.3)
- **googleIcon**: box: 519,351.88 16×16 | 524.95,319.88 16×16
- **separator**: box: 426,397.88 334×20 | 418,363.88 350×20
- **separatorLine**: box: 426,407.88 334×1 | 418,373.38 116.41×1
- **separatorText**: box: 532,397.88 122×20 | 542.41,363.88 101.17×20
- **emailField**: box: 426,437.88 334×67.25 | 418,403.88 350×67.25
- **emailLabel**: box: 426,437.88 334×19.25 | 418,403.88 350×19.25
- **email**: box: 426,469.13 334×36 | 418,435.13 350×36
- **passwordRow**: box: 426,533.13 334×20 | 418,499.13 350×20
- **passwordLabel**: box: 426,533.5 68×19.25 | 418,499.5 61.47×19.25
- **forgot**: box: 607,533.13 153×20 | 624.81,499.13 143.19×20
- **password**: box: 426,565.13 334×36 | 418,531.13 350×36
- **login**: box: 426,629.13 334×36 | 418,595.13 350×32
- **signUpLine**: box: 426,677.13 334×21 | 418,691.13 350×21
- **signUp**: box: 649,678.13 48×18 | 644.53,693.13 47.48×16
- **terms**: box: 401,747.13 384×42 | 401,753.13 384×42
- **termsLink**: box: 505,748.13 241×39 | 509.09,755.13 228.91×37
- **privacyLink**: box: 586,769.13 92×18 | 586.92,776.13 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### loginFocus

Behavior, shadcn: focus on button[submit] "Login"; email invalid; requests: none.

Behavior, RemixCN: focus on button[submit] "Login"; email invalid; requests: none.

- **login**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### scrolled

Behavior, shadcn: focus on body; email invalid; requests: none; wheel: page 2656→2656, frame 0→0.

Behavior, RemixCN: focus on body; email invalid; requests: none; wheel: page 2653→2893, frame 0→0.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

## gallery-tablet-light

shadcn's gallery shows a static picture here; its live page was measured at RemixCN's frame size, 718×817.

Focus order, the same on both: a "Acme Inc." → button[button] "Login with Apple" → button[button] "Login with Google" → input#email[email] → a "Forgot your password?" → input#password[password] → button[submit] "Login" → a "Sign up" → a "Terms of Service" → a "Privacy Policy" → left the block.

### rest

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

- **page**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **column**: box: 167,84.38 384×648.25 | 167,104.38 384×608.25; height: 648.25px | 608.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **brand**: box: 307,84.38 104×24 | 307.42,104.38 103.14×24; width: 104px | 103.141px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **logo**: tag: div | span; box: 307,84.38 24×24 | 307.42,104.38 24×24; background-color: rgb(0, 0, 0) | rgb(23, 23, 23)
- **logoIcon**: box: 311,88.38 16×16 | 311.42,108.38 16×16
- **root**: box: 167,132.38 384×600.25 | 167,152.38 384×560.25; height: 600.25px | 560.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **card**: box: 167,132.38 384×534.25 | 167,152.38 384×494.25; height: 534.25px | 494.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; row-gap: 24px | 16px; column-gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 168,157.38 382×56 | 168,169.38 382×52; height: 56px | 52px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; row-gap: 8px | 4px; column-gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 192,157.38 334×28 | 184,169.38 350×28; width: 334px | 350px; font-weight: 600 | 500; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **description**: box: 192,193.38 334×20 | 184,201.38 350×20; width: 334px | 350px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **content**: box: 168,237.38 382×404.25 | 168,237.38 382×392.25; height: 404.25px | 392.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 192,237.38 334×404.25 | 184,237.38 350×392.25; width: 334px | 350px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 192,237.38 334×404.25 | 184,237.38 350×392.25; width: 334px | 350px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **providers**: box: 192,237.38 334×84 | 184,237.38 350×76; width: 334px | 350px; height: 84px | 76px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **apple**: box: 192,237.38 334×36 | 184,237.38 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **appleIcon**: box: 290,247.38 16×16 | 296.02,245.38 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px; paths: <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"></path>
- **google**: box: 192,285.38 334×36 | 184,281.38 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **googleIcon**: box: 285,295.38 16×16 | 290.95,289.38 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px; paths: <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"></path>
- **separator**: box: 192,341.38 334×20 | 184,333.38 350×20; display: block | flex; width: 334px | 350px; gap: normal | 8px; row-gap: normal | 8px; column-gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 192,351.38 334×1 | 184,342.88 116.41×1; width: 334px | 116.406px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 298,341.38 122×20 | 308.41,333.38 101.17×20; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 106px | 0px; text-align: start | center; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent
- **emailField**: box: 192,381.38 334×67.25 | 184,373.38 350×67.25; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 192,381.38 334×19.25 | 184,373.38 350×19.25; width: 334px | 350px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 192,412.63 334×36 | 184,404.63 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **passwordRow**: box: 192,476.63 334×20 | 184,468.63 350×20; width: 334px | 350px; gap: normal | normal 8px; column-gap: normal | 8px; flex-wrap: nowrap | wrap; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 192,477 68×19.25 | 184,469 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 373,476.63 153×20 | 390.81,468.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 113px | 0px 0px 0px 137.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 192,508.63 334×36 | 184,500.63 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **login**: box: 192,572.63 334×36 | 184,564.63 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **signUpLine**: box: 192,620.63 334×21 | 184,608.63 350×21; width: 334px | 350px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **signUp**: box: 415,621.63 48×18 | 410.53,610.63 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **terms**: box: 167,690.63 384×42 | 167,670.63 384×42; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **termsLink**: box: 271,691.63 241×39 | 275.09,672.63 228.91×37; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **privacyLink**: box: 352,712.63 92×18 | 352.92,693.63 86.09×16; color: rgb(115, 115, 115) | rgb(110, 111, 111)

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### logoFocus

Behavior, shadcn: focus on a "Acme Inc."; email invalid; requests: none.

Behavior, RemixCN: focus on a "Acme Inc."; email invalid; requests: none.

- **brand**: outline: rgba(161, 161, 161, 0.5) auto 1px | rgb(115, 115, 115) solid 2px; outline-offset: 1px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### appleFocus

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none.

- **apple**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emailFocus

Behavior, shadcn: focus on input#email[email]; email invalid; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid; requests: none.

- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emptySubmit

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### badEmail

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### filled

Behavior, shadcn: focus on input#password[password]; email valid; requests: none.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none.

- **password**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### submitted

Behavior, shadcn: focus on body; email invalid; requests: GET document https://ui.shadcn.com/view/new-york-v4/login-03?.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none; status: Demo: nothing was sent. Your app would sign in ada@example.com here..

- **column**: box: 167,84.38 384×648.25 | 167,78.38 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 307,84.38 104×24 | 307.42,78.38 103.14×24
- **logo**: box: 307,84.38 24×24 | 307.42,78.38 24×24
- **logoIcon**: box: 311,88.38 16×16 | 311.42,82.38 16×16
- **root**: box: 167,132.38 384×600.25 | 167,126.38 384×612.25; height: 600.25px | 612.25px
- **card**: box: 167,132.38 384×534.25 | 167,126.38 384×546.25; height: 534.25px | 546.25px
- **header**: box: 168,157.38 382×56 | 168,143.38 382×52
- **title**: box: 192,157.38 334×28 | 184,143.38 350×28
- **description**: box: 192,193.38 334×20 | 184,175.38 350×20
- **content**: box: 168,237.38 382×404.25 | 168,211.38 382×444.25; height: 404.25px | 444.25px
- **form**: box: 192,237.38 334×404.25 | 184,211.38 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 192,237.38 334×404.25 | 184,211.38 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 192,237.38 334×84 | 184,211.38 350×76
- **apple**: box: 192,237.38 334×36 | 184,211.38 350×32
- **appleIcon**: box: 290,247.38 16×16 | 296.02,219.38 16×16
- **google**: box: 192,285.38 334×36 | 184,255.38 350×32
- **googleIcon**: box: 285,295.38 16×16 | 290.95,263.38 16×16
- **separator**: box: 192,341.38 334×20 | 184,307.38 350×20
- **separatorLine**: box: 192,351.38 334×1 | 184,316.88 116.41×1
- **separatorText**: box: 298,341.38 122×20 | 308.41,307.38 101.17×20
- **emailField**: box: 192,381.38 334×67.25 | 184,347.38 350×67.25
- **emailLabel**: box: 192,381.38 334×19.25 | 184,347.38 350×19.25
- **email**: box: 192,412.63 334×36 | 184,378.63 350×36
- **passwordRow**: box: 192,476.63 334×20 | 184,442.63 350×20
- **passwordLabel**: box: 192,477 68×19.25 | 184,443 61.47×19.25
- **forgot**: box: 373,476.63 153×20 | 390.81,442.63 143.19×20
- **password**: box: 192,508.63 334×36 | 184,474.63 350×36; border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px
- **login**: box: 192,572.63 334×36 | 184,538.63 350×32
- **signUpLine**: box: 192,620.63 334×21 | 184,634.63 350×21
- **signUp**: box: 415,621.63 48×18 | 410.53,636.63 47.48×16
- **terms**: box: 167,690.63 384×42 | 167,696.63 384×42
- **termsLink**: box: 271,691.63 241×39 | 275.09,698.63 228.91×37
- **privacyLink**: box: 352,712.63 92×18 | 352.92,719.63 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### hover

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### apple

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Apple here..

- **column**: box: 167,84.38 384×648.25 | 167,78.38 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 307,84.38 104×24 | 307.42,78.38 103.14×24
- **logo**: box: 307,84.38 24×24 | 307.42,78.38 24×24
- **logoIcon**: box: 311,88.38 16×16 | 311.42,82.38 16×16
- **root**: box: 167,132.38 384×600.25 | 167,126.38 384×612.25; height: 600.25px | 612.25px
- **card**: box: 167,132.38 384×534.25 | 167,126.38 384×546.25; height: 534.25px | 546.25px
- **header**: box: 168,157.38 382×56 | 168,143.38 382×52
- **title**: box: 192,157.38 334×28 | 184,143.38 350×28
- **description**: box: 192,193.38 334×20 | 184,175.38 350×20
- **content**: box: 168,237.38 382×404.25 | 168,211.38 382×444.25; height: 404.25px | 444.25px
- **form**: box: 192,237.38 334×404.25 | 184,211.38 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 192,237.38 334×404.25 | 184,211.38 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 192,237.38 334×84 | 184,211.38 350×76
- **apple**: box: 192,237.38 334×36 | 184,211.38 350×32; color: rgb(23, 23, 23) | rgb(10, 10, 10); background-color: rgb(245, 245, 245) | rgb(255, 255, 255)
- **appleIcon**: box: 290,247.38 16×16 | 296.02,219.38 16×16; color: rgb(23, 23, 23) | rgb(10, 10, 10)
- **google**: box: 192,285.38 334×36 | 184,255.38 350×32
- **googleIcon**: box: 285,295.38 16×16 | 290.95,263.38 16×16
- **separator**: box: 192,341.38 334×20 | 184,307.38 350×20
- **separatorLine**: box: 192,351.38 334×1 | 184,316.88 116.41×1
- **separatorText**: box: 298,341.38 122×20 | 308.41,307.38 101.17×20
- **emailField**: box: 192,381.38 334×67.25 | 184,347.38 350×67.25
- **emailLabel**: box: 192,381.38 334×19.25 | 184,347.38 350×19.25
- **email**: box: 192,412.63 334×36 | 184,378.63 350×36
- **passwordRow**: box: 192,476.63 334×20 | 184,442.63 350×20
- **passwordLabel**: box: 192,477 68×19.25 | 184,443 61.47×19.25
- **forgot**: box: 373,476.63 153×20 | 390.81,442.63 143.19×20
- **password**: box: 192,508.63 334×36 | 184,474.63 350×36
- **login**: box: 192,572.63 334×36 | 184,538.63 350×32
- **signUpLine**: box: 192,620.63 334×21 | 184,634.63 350×21
- **signUp**: box: 415,621.63 48×18 | 410.53,636.63 47.48×16
- **terms**: box: 167,690.63 384×42 | 167,696.63 384×42
- **termsLink**: box: 271,691.63 241×39 | 275.09,698.63 228.91×37
- **privacyLink**: box: 352,712.63 92×18 | 352.92,719.63 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### google

Behavior, shadcn: focus on button[button] "Login with Google"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Google"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Google here..

- **column**: box: 167,84.38 384×648.25 | 167,78.38 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 307,84.38 104×24 | 307.42,78.38 103.14×24
- **logo**: box: 307,84.38 24×24 | 307.42,78.38 24×24
- **logoIcon**: box: 311,88.38 16×16 | 311.42,82.38 16×16
- **root**: box: 167,132.38 384×600.25 | 167,126.38 384×612.25; height: 600.25px | 612.25px
- **card**: box: 167,132.38 384×534.25 | 167,126.38 384×546.25; height: 534.25px | 546.25px
- **header**: box: 168,157.38 382×56 | 168,143.38 382×52
- **title**: box: 192,157.38 334×28 | 184,143.38 350×28
- **description**: box: 192,193.38 334×20 | 184,175.38 350×20
- **content**: box: 168,237.38 382×404.25 | 168,211.38 382×444.25; height: 404.25px | 444.25px
- **form**: box: 192,237.38 334×404.25 | 184,211.38 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 192,237.38 334×404.25 | 184,211.38 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 192,237.38 334×84 | 184,211.38 350×76
- **apple**: box: 192,237.38 334×36 | 184,211.38 350×32
- **appleIcon**: box: 290,247.38 16×16 | 296.02,219.38 16×16
- **google**: box: 192,285.38 334×36 | 184,255.38 350×32; color: rgb(23, 23, 23) | rgb(10, 10, 10); background-color: rgb(245, 245, 245) | rgb(255, 255, 255)
- **googleIcon**: box: 285,295.38 16×16 | 290.95,263.38 16×16; color: rgb(23, 23, 23) | rgb(10, 10, 10)
- **separator**: box: 192,341.38 334×20 | 184,307.38 350×20
- **separatorLine**: box: 192,351.38 334×1 | 184,316.88 116.41×1
- **separatorText**: box: 298,341.38 122×20 | 308.41,307.38 101.17×20
- **emailField**: box: 192,381.38 334×67.25 | 184,347.38 350×67.25
- **emailLabel**: box: 192,381.38 334×19.25 | 184,347.38 350×19.25
- **email**: box: 192,412.63 334×36 | 184,378.63 350×36
- **passwordRow**: box: 192,476.63 334×20 | 184,442.63 350×20
- **passwordLabel**: box: 192,477 68×19.25 | 184,443 61.47×19.25
- **forgot**: box: 373,476.63 153×20 | 390.81,442.63 143.19×20
- **password**: box: 192,508.63 334×36 | 184,474.63 350×36
- **login**: box: 192,572.63 334×36 | 184,538.63 350×32
- **signUpLine**: box: 192,620.63 334×21 | 184,634.63 350×21
- **signUp**: box: 415,621.63 48×18 | 410.53,636.63 47.48×16
- **terms**: box: 167,690.63 384×42 | 167,696.63 384×42
- **termsLink**: box: 271,691.63 241×39 | 275.09,698.63 228.91×37
- **privacyLink**: box: 352,712.63 92×18 | 352.92,719.63 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### loginFocus

Behavior, shadcn: focus on button[submit] "Login"; email invalid; requests: none.

Behavior, RemixCN: focus on button[submit] "Login"; email invalid; requests: none.

- **login**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### scrolled

Behavior, shadcn: focus on body; email invalid; requests: none; wheel: page 0→0.

Behavior, RemixCN: focus on body; email invalid; requests: none; wheel: page 2393→2633, frame 0→0.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

## gallery-tablet-dark

shadcn's gallery shows a static picture here; its live page was measured at RemixCN's frame size, 718×817.

Focus order, the same on both: a "Acme Inc." → button[button] "Login with Apple" → button[button] "Login with Google" → input#email[email] → a "Forgot your password?" → input#password[password] → button[submit] "Login" → a "Sign up" → a "Terms of Service" → a "Privacy Policy" → left the block.

### rest

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

- **page**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **column**: box: 167,84.38 384×648.25 | 167,104.38 384×608.25; height: 648.25px | 608.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **brand**: box: 307,84.38 104×24 | 307.42,104.38 103.14×24; width: 104px | 103.141px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **logo**: tag: div | span; box: 307,84.38 24×24 | 307.42,104.38 24×24
- **logoIcon**: box: 311,88.38 16×16 | 311.42,108.38 16×16
- **root**: box: 167,132.38 384×600.25 | 167,152.38 384×560.25; height: 600.25px | 560.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **card**: box: 167,132.38 384×534.25 | 167,152.38 384×494.25; height: 534.25px | 494.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; row-gap: 24px | 16px; column-gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; border-top: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-right: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-bottom: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-left: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 168,157.38 382×56 | 168,169.38 382×52; height: 56px | 52px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; row-gap: 8px | 4px; column-gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 192,157.38 334×28 | 184,169.38 350×28; width: 334px | 350px; font-weight: 600 | 500
- **description**: box: 192,193.38 334×20 | 184,201.38 350×20; width: 334px | 350px
- **content**: box: 168,237.38 382×404.25 | 168,237.38 382×392.25; height: 404.25px | 392.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px
- **form**: box: 192,237.38 334×404.25 | 184,237.38 350×392.25; width: 334px | 350px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **fieldGroup**: box: 192,237.38 334×404.25 | 184,237.38 350×392.25; width: 334px | 350px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **providers**: box: 192,237.38 334×84 | 184,237.38 350×76; width: 334px | 350px; height: 84px | 76px; font-size: 16px | 14px; line-height: 24px | 20px
- **apple**: box: 192,237.38 334×36 | 184,237.38 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **appleIcon**: box: 290,247.38 16×16 | 296.02,245.38 16×16; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px; paths: <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"></path>
- **google**: box: 192,285.38 334×36 | 184,281.38 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **googleIcon**: box: 285,295.38 16×16 | 290.95,289.38 16×16; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px; paths: <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"></path>
- **separator**: box: 192,341.38 334×20 | 184,333.38 350×20; display: block | flex; width: 334px | 350px; gap: normal | 8px; row-gap: normal | 8px; column-gap: normal | 8px; align-items: normal | center; color: rgb(250, 250, 250) | rgb(161, 161, 161)
- **separatorLine**: box: 192,351.38 334×1 | 184,342.88 116.41×1; width: 334px | 116.406px; color: rgb(250, 250, 250) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 298,341.38 122×20 | 308.41,333.38 101.17×20; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 106px | 0px; text-align: start | center; background-color: rgb(23, 23, 23) | transparent
- **emailField**: box: 192,381.38 334×67.25 | 184,373.38 350×67.25; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px
- **emailLabel**: box: 192,381.38 334×19.25 | 184,373.38 350×19.25; width: 334px | 350px; transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 192,412.63 334×36 | 184,404.63 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **passwordRow**: box: 192,476.63 334×20 | 184,468.63 350×20; width: 334px | 350px; gap: normal | normal 8px; column-gap: normal | 8px; flex-wrap: nowrap | wrap; font-size: 16px | 14px; line-height: 24px | 20px
- **passwordLabel**: box: 192,477 68×19.25 | 184,469 61.47×19.25; width: 68px | 61.4688px; transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 373,476.63 153×20 | 390.81,468.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 113px | 0px 0px 0px 137.344px
- **password**: box: 192,508.63 334×36 | 184,500.63 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **login**: box: 192,572.63 334×36 | 184,564.63 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **signUpLine**: box: 192,620.63 334×21 | 184,608.63 350×21; width: 334px | 350px
- **signUp**: box: 415,621.63 48×18 | 410.53,610.63 47.48×16
- **terms**: box: 167,690.63 384×42 | 167,670.63 384×42
- **termsLink**: box: 271,691.63 241×39 | 275.09,672.63 228.91×37
- **privacyLink**: box: 352,712.63 92×18 | 352.92,693.63 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### logoFocus

Behavior, shadcn: focus on a "Acme Inc."; email invalid; requests: none.

Behavior, RemixCN: focus on a "Acme Inc."; email invalid; requests: none.

- **brand**: outline: rgba(116, 116, 116, 0.5) auto 1px | rgb(115, 115, 115) solid 2px; outline-offset: 1px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### appleFocus

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none.

- **apple**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emailFocus

Behavior, shadcn: focus on input#email[email]; email invalid; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid; requests: none.

- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emptySubmit

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### badEmail

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### filled

Behavior, shadcn: focus on input#password[password]; email valid; requests: none.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none.

- **password**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### submitted

Behavior, shadcn: focus on body; email invalid; requests: GET document https://ui.shadcn.com/view/new-york-v4/login-03?.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none; status: Demo: nothing was sent. Your app would sign in ada@example.com here..

- **column**: box: 167,84.38 384×648.25 | 167,78.38 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 307,84.38 104×24 | 307.42,78.38 103.14×24
- **logo**: box: 307,84.38 24×24 | 307.42,78.38 24×24
- **logoIcon**: box: 311,88.38 16×16 | 311.42,82.38 16×16
- **root**: box: 167,132.38 384×600.25 | 167,126.38 384×612.25; height: 600.25px | 612.25px
- **card**: box: 167,132.38 384×534.25 | 167,126.38 384×546.25; height: 534.25px | 546.25px
- **header**: box: 168,157.38 382×56 | 168,143.38 382×52
- **title**: box: 192,157.38 334×28 | 184,143.38 350×28
- **description**: box: 192,193.38 334×20 | 184,175.38 350×20
- **content**: box: 168,237.38 382×404.25 | 168,211.38 382×444.25; height: 404.25px | 444.25px
- **form**: box: 192,237.38 334×404.25 | 184,211.38 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 192,237.38 334×404.25 | 184,211.38 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 192,237.38 334×84 | 184,211.38 350×76
- **apple**: box: 192,237.38 334×36 | 184,211.38 350×32
- **appleIcon**: box: 290,247.38 16×16 | 296.02,219.38 16×16
- **google**: box: 192,285.38 334×36 | 184,255.38 350×32
- **googleIcon**: box: 285,295.38 16×16 | 290.95,263.38 16×16
- **separator**: box: 192,341.38 334×20 | 184,307.38 350×20
- **separatorLine**: box: 192,351.38 334×1 | 184,316.88 116.41×1
- **separatorText**: box: 298,341.38 122×20 | 308.41,307.38 101.17×20
- **emailField**: box: 192,381.38 334×67.25 | 184,347.38 350×67.25
- **emailLabel**: box: 192,381.38 334×19.25 | 184,347.38 350×19.25
- **email**: box: 192,412.63 334×36 | 184,378.63 350×36
- **passwordRow**: box: 192,476.63 334×20 | 184,442.63 350×20
- **passwordLabel**: box: 192,477 68×19.25 | 184,443 61.47×19.25
- **forgot**: box: 373,476.63 153×20 | 390.81,442.63 143.19×20
- **password**: box: 192,508.63 334×36 | 184,474.63 350×36; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px
- **login**: box: 192,572.63 334×36 | 184,538.63 350×32
- **signUpLine**: box: 192,620.63 334×21 | 184,634.63 350×21
- **signUp**: box: 415,621.63 48×18 | 410.53,636.63 47.48×16
- **terms**: box: 167,690.63 384×42 | 167,696.63 384×42
- **termsLink**: box: 271,691.63 241×39 | 275.09,698.63 228.91×37
- **privacyLink**: box: 352,712.63 92×18 | 352.92,719.63 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### hover

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### apple

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Apple here..

- **column**: box: 167,84.38 384×648.25 | 167,78.38 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 307,84.38 104×24 | 307.42,78.38 103.14×24
- **logo**: box: 307,84.38 24×24 | 307.42,78.38 24×24
- **logoIcon**: box: 311,88.38 16×16 | 311.42,82.38 16×16
- **root**: box: 167,132.38 384×600.25 | 167,126.38 384×612.25; height: 600.25px | 612.25px
- **card**: box: 167,132.38 384×534.25 | 167,126.38 384×546.25; height: 534.25px | 546.25px
- **header**: box: 168,157.38 382×56 | 168,143.38 382×52
- **title**: box: 192,157.38 334×28 | 184,143.38 350×28
- **description**: box: 192,193.38 334×20 | 184,175.38 350×20
- **content**: box: 168,237.38 382×404.25 | 168,211.38 382×444.25; height: 404.25px | 444.25px
- **form**: box: 192,237.38 334×404.25 | 184,211.38 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 192,237.38 334×404.25 | 184,211.38 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 192,237.38 334×84 | 184,211.38 350×76
- **apple**: box: 192,237.38 334×36 | 184,211.38 350×32; background-color: rgba(255, 255, 255, 0.07) | rgba(116, 116, 116, 0.3)
- **appleIcon**: box: 290,247.38 16×16 | 296.02,219.38 16×16
- **google**: box: 192,285.38 334×36 | 184,255.38 350×32
- **googleIcon**: box: 285,295.38 16×16 | 290.95,263.38 16×16
- **separator**: box: 192,341.38 334×20 | 184,307.38 350×20
- **separatorLine**: box: 192,351.38 334×1 | 184,316.88 116.41×1
- **separatorText**: box: 298,341.38 122×20 | 308.41,307.38 101.17×20
- **emailField**: box: 192,381.38 334×67.25 | 184,347.38 350×67.25
- **emailLabel**: box: 192,381.38 334×19.25 | 184,347.38 350×19.25
- **email**: box: 192,412.63 334×36 | 184,378.63 350×36
- **passwordRow**: box: 192,476.63 334×20 | 184,442.63 350×20
- **passwordLabel**: box: 192,477 68×19.25 | 184,443 61.47×19.25
- **forgot**: box: 373,476.63 153×20 | 390.81,442.63 143.19×20
- **password**: box: 192,508.63 334×36 | 184,474.63 350×36
- **login**: box: 192,572.63 334×36 | 184,538.63 350×32
- **signUpLine**: box: 192,620.63 334×21 | 184,634.63 350×21
- **signUp**: box: 415,621.63 48×18 | 410.53,636.63 47.48×16
- **terms**: box: 167,690.63 384×42 | 167,696.63 384×42
- **termsLink**: box: 271,691.63 241×39 | 275.09,698.63 228.91×37
- **privacyLink**: box: 352,712.63 92×18 | 352.92,719.63 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### google

Behavior, shadcn: focus on button[button] "Login with Google"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Google"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Google here..

- **column**: box: 167,84.38 384×648.25 | 167,78.38 384×660.25; height: 648.25px | 660.25px
- **brand**: box: 307,84.38 104×24 | 307.42,78.38 103.14×24
- **logo**: box: 307,84.38 24×24 | 307.42,78.38 24×24
- **logoIcon**: box: 311,88.38 16×16 | 311.42,82.38 16×16
- **root**: box: 167,132.38 384×600.25 | 167,126.38 384×612.25; height: 600.25px | 612.25px
- **card**: box: 167,132.38 384×534.25 | 167,126.38 384×546.25; height: 534.25px | 546.25px
- **header**: box: 168,157.38 382×56 | 168,143.38 382×52
- **title**: box: 192,157.38 334×28 | 184,143.38 350×28
- **description**: box: 192,193.38 334×20 | 184,175.38 350×20
- **content**: box: 168,237.38 382×404.25 | 168,211.38 382×444.25; height: 404.25px | 444.25px
- **form**: box: 192,237.38 334×404.25 | 184,211.38 350×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 192,237.38 334×404.25 | 184,211.38 350×444.25; height: 404.25px | 444.25px
- **providers**: box: 192,237.38 334×84 | 184,211.38 350×76
- **apple**: box: 192,237.38 334×36 | 184,211.38 350×32
- **appleIcon**: box: 290,247.38 16×16 | 296.02,219.38 16×16
- **google**: box: 192,285.38 334×36 | 184,255.38 350×32; background-color: rgba(255, 255, 255, 0.07) | rgba(116, 116, 116, 0.3)
- **googleIcon**: box: 285,295.38 16×16 | 290.95,263.38 16×16
- **separator**: box: 192,341.38 334×20 | 184,307.38 350×20
- **separatorLine**: box: 192,351.38 334×1 | 184,316.88 116.41×1
- **separatorText**: box: 298,341.38 122×20 | 308.41,307.38 101.17×20
- **emailField**: box: 192,381.38 334×67.25 | 184,347.38 350×67.25
- **emailLabel**: box: 192,381.38 334×19.25 | 184,347.38 350×19.25
- **email**: box: 192,412.63 334×36 | 184,378.63 350×36
- **passwordRow**: box: 192,476.63 334×20 | 184,442.63 350×20
- **passwordLabel**: box: 192,477 68×19.25 | 184,443 61.47×19.25
- **forgot**: box: 373,476.63 153×20 | 390.81,442.63 143.19×20
- **password**: box: 192,508.63 334×36 | 184,474.63 350×36
- **login**: box: 192,572.63 334×36 | 184,538.63 350×32
- **signUpLine**: box: 192,620.63 334×21 | 184,634.63 350×21
- **signUp**: box: 415,621.63 48×18 | 410.53,636.63 47.48×16
- **terms**: box: 167,690.63 384×42 | 167,696.63 384×42
- **termsLink**: box: 271,691.63 241×39 | 275.09,698.63 228.91×37
- **privacyLink**: box: 352,712.63 92×18 | 352.92,719.63 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### loginFocus

Behavior, shadcn: focus on button[submit] "Login"; email invalid; requests: none.

Behavior, RemixCN: focus on button[submit] "Login"; email invalid; requests: none.

- **login**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### scrolled

Behavior, shadcn: focus on body; email invalid; requests: none; wheel: page 0→0.

Behavior, RemixCN: focus on body; email invalid; requests: none; wheel: page 2393→2633, frame 0→0.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

## gallery-phone-light

shadcn's gallery shows a static picture here; its live page was measured at RemixCN's frame size, 340×673.

Focus order, the same on both: a "Acme Inc." → button[button] "Login with Apple" → button[button] "Login with Google" → input#email[email] → a "Forgot your password?" → input#password[password] → button[submit] "Login" → a "Sign up" → a "Terms of Service" → a "Privacy Policy" → left the block.

### rest

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

- **page**: box: 0,0 340×737.25 | 0,0 340×673; height: 737.25px | 673px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **column**: box: 24,24 292×689.25 | 24,32.38 292×608.25; height: 689.25px | 608.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **brand**: box: 118,24 104×24 | 118.42,32.38 103.14×24; width: 104px | 103.141px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **logo**: tag: div | span; box: 118,24 24×24 | 118.42,32.38 24×24; background-color: rgb(0, 0, 0) | rgb(23, 23, 23)
- **logoIcon**: box: 122,28 16×16 | 122.42,36.38 16×16
- **root**: box: 24,72 292×641.25 | 24,80.38 292×560.25; height: 641.25px | 560.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **card**: box: 24,72 292×554.25 | 24,80.38 292×494.25; height: 554.25px | 494.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; row-gap: 24px | 16px; column-gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 25,97 290×76 | 25,97.38 290×52; height: 76px | 52px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; row-gap: 8px | 4px; column-gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 49,97 242×28 | 41,97.38 258×28; width: 242px | 258px; font-weight: 600 | 500; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **description**: box: 49,133 242×40 | 41,129.38 258×20; width: 242px | 258px; height: 40px | 20px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **content**: box: 25,197 290×404.25 | 25,165.38 290×392.25; height: 404.25px | 392.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 49,197 242×404.25 | 41,165.38 258×392.25; width: 242px | 258px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 49,197 242×404.25 | 41,165.38 258×392.25; width: 242px | 258px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **providers**: box: 49,197 242×84 | 41,165.38 258×76; width: 242px | 258px; height: 84px | 76px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **apple**: box: 49,197 242×36 | 41,165.38 258×32; width: 242px | 258px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **appleIcon**: box: 101,207 16×16 | 107.02,173.38 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px; paths: <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"></path>
- **google**: box: 49,245 242×36 | 41,209.38 258×32; width: 242px | 258px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **googleIcon**: box: 96,255 16×16 | 101.95,217.38 16×16; color: rgb(0, 0, 0) | rgb(10, 10, 10); cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(10, 10, 10); stroke-width: 1px | 2px; paths: <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"></path>
- **separator**: box: 49,301 242×20 | 41,261.38 258×20; display: block | flex; width: 242px | 258px; gap: normal | 8px; row-gap: normal | 8px; column-gap: normal | 8px; align-items: normal | center; color: rgb(0, 0, 0) | rgb(110, 111, 111)
- **separatorLine**: box: 49,311 242×1 | 41,270.88 70.41×1; width: 242px | 70.4062px; color: rgb(0, 0, 0) | rgb(110, 111, 111); background-color: rgb(229, 229, 229) | transparent; border-top: none | 1px solid rgb(229, 229, 229)
- **separatorText**: box: 109,301 122×20 | 119.41,261.38 101.17×20; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 60px | 0px; text-align: start | center; color: rgb(115, 115, 115) | rgb(110, 111, 111); background-color: rgb(255, 255, 255) | transparent
- **emailField**: box: 49,341 242×67.25 | 41,301.38 258×67.25; width: 242px | 258px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 49,341 242×19.25 | 41,301.38 258×19.25; width: 242px | 258px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 49,372.25 242×36 | 41,332.63 258×36; width: 242px | 258px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **passwordRow**: box: 49,436.25 242×20 | 41,396.63 258×20; width: 242px | 258px; gap: normal | normal 8px; column-gap: normal | 8px; flex-wrap: nowrap | wrap; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 49,436.63 68×19.25 | 41,397 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 138,436.25 153×20 | 155.81,396.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 21px | 0px 0px 0px 45.3438px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 49,468.25 242×36 | 41,428.63 258×36; width: 242px | 258px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **login**: box: 49,532.25 242×36 | 41,492.63 258×32; width: 242px | 258px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **signUpLine**: box: 49,580.25 242×21 | 41,536.63 258×21; width: 242px | 258px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **signUp**: box: 226,581.25 48×18 | 221.53,538.63 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **terms**: box: 24,650.25 292×63 | 24,598.63 292×42; height: 63px | 42px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **termsLink**: box: 87.5,672.25 110×18 | 57.31,621.63 104.25×16; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **privacyLink**: box: 149,672.25 129.5×39 | 192.7,621.63 86.09×16; color: rgb(115, 115, 115) | rgb(110, 111, 111)

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### logoFocus

Behavior, shadcn: focus on a "Acme Inc."; email invalid; requests: none.

Behavior, RemixCN: focus on a "Acme Inc."; email invalid; requests: none.

- **brand**: outline: rgba(161, 161, 161, 0.5) auto 1px | rgb(115, 115, 115) solid 2px; outline-offset: 1px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### appleFocus

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none.

- **apple**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(229, 229, 229); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emailFocus

Behavior, shadcn: focus on input#email[email]; email invalid; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid; requests: none.

- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emptySubmit

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### badEmail

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### filled

Behavior, shadcn: focus on input#password[password]; email valid; requests: none.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none.

- **password**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### submitted

Behavior, shadcn: focus on body; email invalid; requests: GET document https://ui.shadcn.com/view/new-york-v4/login-03?.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none; status: Demo: nothing was sent. Your app would sign in ada@example.com here..

- **page**: box: 0,0 340×737.25 | 0,0 340×708.25; height: 737.25px | 708.25px
- **column**: box: 24,24 292×689.25 | 24,24 292×660.25; height: 689.25px | 660.25px
- **brand**: box: 118,24 104×24 | 118.42,24 103.14×24
- **logo**: box: 118,24 24×24 | 118.42,24 24×24
- **logoIcon**: box: 122,28 16×16 | 122.42,28 16×16
- **root**: box: 24,72 292×641.25 | 24,72 292×612.25; height: 641.25px | 612.25px
- **card**: box: 24,72 292×554.25 | 24,72 292×546.25; height: 554.25px | 546.25px
- **header**: box: 25,97 290×76 | 25,89 290×52
- **title**: box: 49,97 242×28 | 41,89 258×28
- **description**: box: 49,133 242×40 | 41,121 258×20
- **content**: box: 25,197 290×404.25 | 25,157 290×444.25; height: 404.25px | 444.25px
- **form**: box: 49,197 242×404.25 | 41,157 258×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 49,197 242×404.25 | 41,157 258×444.25; height: 404.25px | 444.25px
- **providers**: box: 49,197 242×84 | 41,157 258×76
- **apple**: box: 49,197 242×36 | 41,157 258×32
- **appleIcon**: box: 101,207 16×16 | 107.02,165 16×16
- **google**: box: 49,245 242×36 | 41,201 258×32
- **googleIcon**: box: 96,255 16×16 | 101.95,209 16×16
- **separator**: box: 49,301 242×20 | 41,253 258×20
- **separatorLine**: box: 49,311 242×1 | 41,262.5 70.41×1
- **separatorText**: box: 109,301 122×20 | 119.41,253 101.17×20
- **emailField**: box: 49,341 242×67.25 | 41,293 258×67.25
- **emailLabel**: box: 49,341 242×19.25 | 41,293 258×19.25
- **email**: box: 49,372.25 242×36 | 41,324.25 258×36
- **passwordRow**: box: 49,436.25 242×20 | 41,388.25 258×20
- **passwordLabel**: box: 49,436.63 68×19.25 | 41,388.63 61.47×19.25
- **forgot**: box: 138,436.25 153×20 | 155.81,388.25 143.19×20
- **password**: box: 49,468.25 242×36 | 41,420.25 258×36; border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115); outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px
- **login**: box: 49,532.25 242×36 | 41,484.25 258×32
- **signUpLine**: box: 49,580.25 242×21 | 41,580.25 258×21
- **signUp**: box: 226,581.25 48×18 | 221.53,582.25 47.48×16
- **terms**: box: 24,650.25 292×63 | 24,642.25 292×42
- **termsLink**: box: 87.5,672.25 110×18 | 57.31,665.25 104.25×16
- **privacyLink**: box: 149,672.25 129.5×39 | 192.7,665.25 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### hover

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### apple

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Apple here..

- **page**: box: 0,0 340×737.25 | 0,0 340×708.25; height: 737.25px | 708.25px
- **column**: box: 24,24 292×689.25 | 24,24 292×660.25; height: 689.25px | 660.25px
- **brand**: box: 118,24 104×24 | 118.42,24 103.14×24
- **logo**: box: 118,24 24×24 | 118.42,24 24×24
- **logoIcon**: box: 122,28 16×16 | 122.42,28 16×16
- **root**: box: 24,72 292×641.25 | 24,72 292×612.25; height: 641.25px | 612.25px
- **card**: box: 24,72 292×554.25 | 24,72 292×546.25; height: 554.25px | 546.25px
- **header**: box: 25,97 290×76 | 25,89 290×52
- **title**: box: 49,97 242×28 | 41,89 258×28
- **description**: box: 49,133 242×40 | 41,121 258×20
- **content**: box: 25,197 290×404.25 | 25,157 290×444.25; height: 404.25px | 444.25px
- **form**: box: 49,197 242×404.25 | 41,157 258×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 49,197 242×404.25 | 41,157 258×444.25; height: 404.25px | 444.25px
- **providers**: box: 49,197 242×84 | 41,157 258×76
- **apple**: box: 49,197 242×36 | 41,157 258×32; color: rgb(23, 23, 23) | rgb(10, 10, 10)
- **appleIcon**: box: 101,207 16×16 | 107.02,165 16×16; color: rgb(23, 23, 23) | rgb(10, 10, 10)
- **google**: box: 49,245 242×36 | 41,201 258×32
- **googleIcon**: box: 96,255 16×16 | 101.95,209 16×16
- **separator**: box: 49,301 242×20 | 41,253 258×20
- **separatorLine**: box: 49,311 242×1 | 41,262.5 70.41×1
- **separatorText**: box: 109,301 122×20 | 119.41,253 101.17×20
- **emailField**: box: 49,341 242×67.25 | 41,293 258×67.25
- **emailLabel**: box: 49,341 242×19.25 | 41,293 258×19.25
- **email**: box: 49,372.25 242×36 | 41,324.25 258×36
- **passwordRow**: box: 49,436.25 242×20 | 41,388.25 258×20
- **passwordLabel**: box: 49,436.63 68×19.25 | 41,388.63 61.47×19.25
- **forgot**: box: 138,436.25 153×20 | 155.81,388.25 143.19×20
- **password**: box: 49,468.25 242×36 | 41,420.25 258×36
- **login**: box: 49,532.25 242×36 | 41,484.25 258×32
- **signUpLine**: box: 49,580.25 242×21 | 41,580.25 258×21
- **signUp**: box: 226,581.25 48×18 | 221.53,582.25 47.48×16
- **terms**: box: 24,650.25 292×63 | 24,642.25 292×42
- **termsLink**: box: 87.5,672.25 110×18 | 57.31,665.25 104.25×16
- **privacyLink**: box: 149,672.25 129.5×39 | 192.7,665.25 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### google

Behavior, shadcn: focus on button[button] "Login with Google"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Google"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Google here..

- **page**: box: 0,0 340×737.25 | 0,0 340×708.25; height: 737.25px | 708.25px
- **column**: box: 24,24 292×689.25 | 24,24 292×660.25; height: 689.25px | 660.25px
- **brand**: box: 118,24 104×24 | 118.42,24 103.14×24
- **logo**: box: 118,24 24×24 | 118.42,24 24×24
- **logoIcon**: box: 122,28 16×16 | 122.42,28 16×16
- **root**: box: 24,72 292×641.25 | 24,72 292×612.25; height: 641.25px | 612.25px
- **card**: box: 24,72 292×554.25 | 24,72 292×546.25; height: 554.25px | 546.25px
- **header**: box: 25,97 290×76 | 25,89 290×52
- **title**: box: 49,97 242×28 | 41,89 258×28
- **description**: box: 49,133 242×40 | 41,121 258×20
- **content**: box: 25,197 290×404.25 | 25,157 290×444.25; height: 404.25px | 444.25px
- **form**: box: 49,197 242×404.25 | 41,157 258×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 49,197 242×404.25 | 41,157 258×444.25; height: 404.25px | 444.25px
- **providers**: box: 49,197 242×84 | 41,157 258×76
- **apple**: box: 49,197 242×36 | 41,157 258×32
- **appleIcon**: box: 101,207 16×16 | 107.02,165 16×16
- **google**: box: 49,245 242×36 | 41,201 258×32; color: rgb(23, 23, 23) | rgb(10, 10, 10)
- **googleIcon**: box: 96,255 16×16 | 101.95,209 16×16; color: rgb(23, 23, 23) | rgb(10, 10, 10)
- **separator**: box: 49,301 242×20 | 41,253 258×20
- **separatorLine**: box: 49,311 242×1 | 41,262.5 70.41×1
- **separatorText**: box: 109,301 122×20 | 119.41,253 101.17×20
- **emailField**: box: 49,341 242×67.25 | 41,293 258×67.25
- **emailLabel**: box: 49,341 242×19.25 | 41,293 258×19.25
- **email**: box: 49,372.25 242×36 | 41,324.25 258×36
- **passwordRow**: box: 49,436.25 242×20 | 41,388.25 258×20
- **passwordLabel**: box: 49,436.63 68×19.25 | 41,388.63 61.47×19.25
- **forgot**: box: 138,436.25 153×20 | 155.81,388.25 143.19×20
- **password**: box: 49,468.25 242×36 | 41,420.25 258×36
- **login**: box: 49,532.25 242×36 | 41,484.25 258×32
- **signUpLine**: box: 49,580.25 242×21 | 41,580.25 258×21
- **signUp**: box: 226,581.25 48×18 | 221.53,582.25 47.48×16
- **terms**: box: 24,650.25 292×63 | 24,642.25 292×42
- **termsLink**: box: 87.5,672.25 110×18 | 57.31,665.25 104.25×16
- **privacyLink**: box: 149,672.25 129.5×39 | 192.7,665.25 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### loginFocus

Behavior, shadcn: focus on button[submit] "Login"; email invalid; requests: none.

Behavior, RemixCN: focus on button[submit] "Login"; email invalid; requests: none.

- **login**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### scrolled

Behavior, shadcn: focus on body; email invalid; requests: none; wheel: page 0→64.

Behavior, RemixCN: focus on body; email invalid; requests: none; wheel: page 2074→2314, frame 0→0.

- **page**: box: 0,-64 340×737.25 | 0,0 340×673
- **column**: box: 24,-40 292×689.25 | 24,32.38 292×608.25
- **brand**: box: 118,-40 104×24 | 118.42,32.38 103.14×24
- **logo**: box: 118,-40 24×24 | 118.42,32.38 24×24
- **logoIcon**: box: 122,-36 16×16 | 122.42,36.38 16×16
- **root**: box: 24,8 292×641.25 | 24,80.38 292×560.25
- **card**: box: 24,8 292×554.25 | 24,80.38 292×494.25
- **header**: box: 25,33 290×76 | 25,97.38 290×52
- **title**: box: 49,33 242×28 | 41,97.38 258×28
- **description**: box: 49,69 242×40 | 41,129.38 258×20
- **content**: box: 25,133 290×404.25 | 25,165.38 290×392.25
- **form**: box: 49,133 242×404.25 | 41,165.38 258×392.25
- **fieldGroup**: box: 49,133 242×404.25 | 41,165.38 258×392.25
- **providers**: box: 49,133 242×84 | 41,165.38 258×76
- **apple**: box: 49,133 242×36 | 41,165.38 258×32
- **appleIcon**: box: 101,143 16×16 | 107.02,173.38 16×16
- **google**: box: 49,181 242×36 | 41,209.38 258×32
- **googleIcon**: box: 96,191 16×16 | 101.95,217.38 16×16
- **separator**: box: 49,237 242×20 | 41,261.38 258×20
- **separatorLine**: box: 49,247 242×1 | 41,270.88 70.41×1
- **separatorText**: box: 109,237 122×20 | 119.41,261.38 101.17×20
- **emailField**: box: 49,277 242×67.25 | 41,301.38 258×67.25
- **emailLabel**: box: 49,277 242×19.25 | 41,301.38 258×19.25
- **email**: box: 49,308.25 242×36 | 41,332.63 258×36
- **passwordRow**: box: 49,372.25 242×20 | 41,396.63 258×20
- **passwordLabel**: box: 49,372.63 68×19.25 | 41,397 61.47×19.25
- **forgot**: box: 138,372.25 153×20 | 155.81,396.63 143.19×20
- **password**: box: 49,404.25 242×36 | 41,428.63 258×36
- **login**: box: 49,468.25 242×36 | 41,492.63 258×32
- **signUpLine**: box: 49,516.25 242×21 | 41,536.63 258×21
- **signUp**: box: 226,517.25 48×18 | 221.53,538.63 47.48×16
- **terms**: box: 24,586.25 292×63 | 24,598.63 292×42
- **termsLink**: box: 87.5,608.25 110×18 | 57.31,621.63 104.25×16
- **privacyLink**: box: 149,608.25 129.5×39 | 192.7,621.63 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

## gallery-phone-dark

shadcn's gallery shows a static picture here; its live page was measured at RemixCN's frame size, 340×673.

Focus order, the same on both: a "Acme Inc." → button[button] "Login with Apple" → button[button] "Login with Google" → input#email[email] → a "Forgot your password?" → input#password[password] → button[submit] "Login" → a "Sign up" → a "Terms of Service" → a "Privacy Policy" → left the block.

### rest

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

- **page**: box: 0,0 340×737.25 | 0,0 340×673; height: 737.25px | 673px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **column**: box: 24,24 292×689.25 | 24,32.38 292×608.25; height: 689.25px | 608.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **brand**: box: 118,24 104×24 | 118.42,32.38 103.14×24; width: 104px | 103.141px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **logo**: tag: div | span; box: 118,24 24×24 | 118.42,32.38 24×24
- **logoIcon**: box: 122,28 16×16 | 122.42,36.38 16×16
- **root**: box: 24,72 292×641.25 | 24,80.38 292×560.25; height: 641.25px | 560.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **card**: box: 24,72 292×554.25 | 24,80.38 292×494.25; height: 554.25px | 494.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; row-gap: 24px | 16px; column-gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; border-top: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-right: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-bottom: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-left: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 25,97 290×76 | 25,97.38 290×52; height: 76px | 52px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; row-gap: 8px | 4px; column-gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 49,97 242×28 | 41,97.38 258×28; width: 242px | 258px; font-weight: 600 | 500
- **description**: box: 49,133 242×40 | 41,129.38 258×20; width: 242px | 258px; height: 40px | 20px
- **content**: box: 25,197 290×404.25 | 25,165.38 290×392.25; height: 404.25px | 392.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px
- **form**: box: 49,197 242×404.25 | 41,165.38 258×392.25; width: 242px | 258px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **fieldGroup**: box: 49,197 242×404.25 | 41,165.38 258×392.25; width: 242px | 258px; height: 404.25px | 392.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **providers**: box: 49,197 242×84 | 41,165.38 258×76; width: 242px | 258px; height: 84px | 76px; font-size: 16px | 14px; line-height: 24px | 20px
- **apple**: box: 49,197 242×36 | 41,165.38 258×32; width: 242px | 258px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **appleIcon**: box: 101,207 16×16 | 107.02,173.38 16×16; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px; paths: <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"></path>
- **google**: box: 49,245 242×36 | 41,209.38 258×32; width: 242px | 258px; height: 36px | 32px; padding: 8px 12px | 4px 10px 4px 8px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **googleIcon**: box: 96,255 16×16 | 101.95,217.38 16×16; cursor: default | pointer; fill: rgb(0, 0, 0) | none; stroke: none | rgb(250, 250, 250); stroke-width: 1px | 2px; paths: <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path> | <path fill="currentColor" stroke="none" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"></path>
- **separator**: box: 49,301 242×20 | 41,261.38 258×20; display: block | flex; width: 242px | 258px; gap: normal | 8px; row-gap: normal | 8px; column-gap: normal | 8px; align-items: normal | center; color: rgb(250, 250, 250) | rgb(161, 161, 161)
- **separatorLine**: box: 49,311 242×1 | 41,270.88 70.41×1; width: 242px | 70.4062px; color: rgb(250, 250, 250) | rgb(161, 161, 161); background-color: rgba(245, 255, 255, 0.1) | transparent; border-top: none | 1px solid rgba(245, 255, 255, 0.1)
- **separatorText**: box: 109,301 122×20 | 119.41,261.38 101.17×20; width: 122px | 101.172px; padding: 0px 8px | 0px; margin: 0px 60px | 0px; text-align: start | center; background-color: rgb(23, 23, 23) | transparent
- **emailField**: box: 49,341 242×67.25 | 41,301.38 258×67.25; width: 242px | 258px; font-size: 16px | 14px; line-height: 24px | 20px
- **emailLabel**: box: 49,341 242×19.25 | 41,301.38 258×19.25; width: 242px | 258px; transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 49,372.25 242×36 | 41,332.63 258×36; width: 242px | 258px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **passwordRow**: box: 49,436.25 242×20 | 41,396.63 258×20; width: 242px | 258px; gap: normal | normal 8px; column-gap: normal | 8px; flex-wrap: nowrap | wrap; font-size: 16px | 14px; line-height: 24px | 20px
- **passwordLabel**: box: 49,436.63 68×19.25 | 41,397 61.47×19.25; width: 68px | 61.4688px; transition: all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 138,436.25 153×20 | 155.81,396.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 21px | 0px 0px 0px 45.3438px
- **password**: box: 49,468.25 242×36 | 41,428.63 258×36; width: 242px | 258px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1)
- **login**: box: 49,532.25 242×36 | 41,492.63 258×32; width: 242px | 258px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; row-gap: 8px | 6px; column-gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1)
- **signUpLine**: box: 49,580.25 242×21 | 41,536.63 258×21; width: 242px | 258px
- **signUp**: box: 226,581.25 48×18 | 221.53,538.63 47.48×16
- **terms**: box: 24,650.25 292×63 | 24,598.63 292×42; height: 63px | 42px
- **termsLink**: box: 87.5,672.25 110×18 | 57.31,621.63 104.25×16
- **privacyLink**: box: 149,672.25 129.5×39 | 192.7,621.63 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### logoFocus

Behavior, shadcn: focus on a "Acme Inc."; email invalid; requests: none.

Behavior, RemixCN: focus on a "Acme Inc."; email invalid; requests: none.

- **brand**: outline: rgba(116, 116, 116, 0.5) auto 1px | rgb(115, 115, 115) solid 2px; outline-offset: 1px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### appleFocus

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none.

- **apple**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emailFocus

Behavior, shadcn: focus on input#email[email]; email invalid; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid; requests: none.

- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### emptySubmit

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please fill out this field.; requests: none.

- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### badEmail

Behavior, shadcn: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

Behavior, RemixCN: focus on input#email[email]; email invalid (:user-invalid), message: Please include an '@' in the email address. 'ada' is missing an '@'.; requests: none.

- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### filled

Behavior, shadcn: focus on input#password[password]; email valid; requests: none.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none.

- **password**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### submitted

Behavior, shadcn: focus on body; email invalid; requests: GET document https://ui.shadcn.com/view/new-york-v4/login-03?.

Behavior, RemixCN: focus on input#password[password]; email valid; requests: none; status: Demo: nothing was sent. Your app would sign in ada@example.com here..

- **page**: box: 0,0 340×737.25 | 0,0 340×708.25; height: 737.25px | 708.25px
- **column**: box: 24,24 292×689.25 | 24,24 292×660.25; height: 689.25px | 660.25px
- **brand**: box: 118,24 104×24 | 118.42,24 103.14×24
- **logo**: box: 118,24 24×24 | 118.42,24 24×24
- **logoIcon**: box: 122,28 16×16 | 122.42,28 16×16
- **root**: box: 24,72 292×641.25 | 24,72 292×612.25; height: 641.25px | 612.25px
- **card**: box: 24,72 292×554.25 | 24,72 292×546.25; height: 554.25px | 546.25px
- **header**: box: 25,97 290×76 | 25,89 290×52
- **title**: box: 49,97 242×28 | 41,89 258×28
- **description**: box: 49,133 242×40 | 41,121 258×20
- **content**: box: 25,197 290×404.25 | 25,157 290×444.25; height: 404.25px | 444.25px
- **form**: box: 49,197 242×404.25 | 41,157 258×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 49,197 242×404.25 | 41,157 258×444.25; height: 404.25px | 444.25px
- **providers**: box: 49,197 242×84 | 41,157 258×76
- **apple**: box: 49,197 242×36 | 41,157 258×32
- **appleIcon**: box: 101,207 16×16 | 107.02,165 16×16
- **google**: box: 49,245 242×36 | 41,201 258×32
- **googleIcon**: box: 96,255 16×16 | 101.95,209 16×16
- **separator**: box: 49,301 242×20 | 41,253 258×20
- **separatorLine**: box: 49,311 242×1 | 41,262.5 70.41×1
- **separatorText**: box: 109,301 122×20 | 119.41,253 101.17×20
- **emailField**: box: 49,341 242×67.25 | 41,293 258×67.25
- **emailLabel**: box: 49,341 242×19.25 | 41,293 258×19.25
- **email**: box: 49,372.25 242×36 | 41,324.25 258×36
- **passwordRow**: box: 49,436.25 242×20 | 41,388.25 258×20
- **passwordLabel**: box: 49,436.63 68×19.25 | 41,388.63 61.47×19.25
- **forgot**: box: 138,436.25 153×20 | 155.81,388.25 143.19×20
- **password**: box: 49,468.25 242×36 | 41,420.25 258×36; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px
- **login**: box: 49,532.25 242×36 | 41,484.25 258×32
- **signUpLine**: box: 49,580.25 242×21 | 41,580.25 258×21
- **signUp**: box: 226,581.25 48×18 | 221.53,582.25 47.48×16
- **terms**: box: 24,650.25 292×63 | 24,642.25 292×42
- **termsLink**: box: 87.5,672.25 110×18 | 57.31,665.25 104.25×16
- **privacyLink**: box: 149,672.25 129.5×39 | 192.7,665.25 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### hover

Behavior, shadcn: focus on body; email invalid; requests: none.

Behavior, RemixCN: focus on body; email invalid; requests: none.

No value differs beyond the rest state.

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### apple

Behavior, shadcn: focus on button[button] "Login with Apple"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Apple"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Apple here..

- **page**: box: 0,0 340×737.25 | 0,0 340×708.25; height: 737.25px | 708.25px
- **column**: box: 24,24 292×689.25 | 24,24 292×660.25; height: 689.25px | 660.25px
- **brand**: box: 118,24 104×24 | 118.42,24 103.14×24
- **logo**: box: 118,24 24×24 | 118.42,24 24×24
- **logoIcon**: box: 122,28 16×16 | 122.42,28 16×16
- **root**: box: 24,72 292×641.25 | 24,72 292×612.25; height: 641.25px | 612.25px
- **card**: box: 24,72 292×554.25 | 24,72 292×546.25; height: 554.25px | 546.25px
- **header**: box: 25,97 290×76 | 25,89 290×52
- **title**: box: 49,97 242×28 | 41,89 258×28
- **description**: box: 49,133 242×40 | 41,121 258×20
- **content**: box: 25,197 290×404.25 | 25,157 290×444.25; height: 404.25px | 444.25px
- **form**: box: 49,197 242×404.25 | 41,157 258×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 49,197 242×404.25 | 41,157 258×444.25; height: 404.25px | 444.25px
- **providers**: box: 49,197 242×84 | 41,157 258×76
- **apple**: box: 49,197 242×36 | 41,157 258×32; background-color: rgba(255, 255, 255, 0.07) | rgba(116, 116, 116, 0.5)
- **appleIcon**: box: 101,207 16×16 | 107.02,165 16×16
- **google**: box: 49,245 242×36 | 41,201 258×32
- **googleIcon**: box: 96,255 16×16 | 101.95,209 16×16
- **separator**: box: 49,301 242×20 | 41,253 258×20
- **separatorLine**: box: 49,311 242×1 | 41,262.5 70.41×1
- **separatorText**: box: 109,301 122×20 | 119.41,253 101.17×20
- **emailField**: box: 49,341 242×67.25 | 41,293 258×67.25
- **emailLabel**: box: 49,341 242×19.25 | 41,293 258×19.25
- **email**: box: 49,372.25 242×36 | 41,324.25 258×36
- **passwordRow**: box: 49,436.25 242×20 | 41,388.25 258×20
- **passwordLabel**: box: 49,436.63 68×19.25 | 41,388.63 61.47×19.25
- **forgot**: box: 138,436.25 153×20 | 155.81,388.25 143.19×20
- **password**: box: 49,468.25 242×36 | 41,420.25 258×36
- **login**: box: 49,532.25 242×36 | 41,484.25 258×32
- **signUpLine**: box: 49,580.25 242×21 | 41,580.25 258×21
- **signUp**: box: 226,581.25 48×18 | 221.53,582.25 47.48×16
- **terms**: box: 24,650.25 292×63 | 24,642.25 292×42
- **termsLink**: box: 87.5,672.25 110×18 | 57.31,665.25 104.25×16
- **privacyLink**: box: 149,672.25 129.5×39 | 192.7,665.25 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### google

Behavior, shadcn: focus on button[button] "Login with Google"; email invalid; requests: none.

Behavior, RemixCN: focus on button[button] "Login with Google"; email invalid; requests: none; status: Demo: nothing was sent. Your app would continue with Google here..

- **page**: box: 0,0 340×737.25 | 0,0 340×708.25; height: 737.25px | 708.25px
- **column**: box: 24,24 292×689.25 | 24,24 292×660.25; height: 689.25px | 660.25px
- **brand**: box: 118,24 104×24 | 118.42,24 103.14×24
- **logo**: box: 118,24 24×24 | 118.42,24 24×24
- **logoIcon**: box: 122,28 16×16 | 122.42,28 16×16
- **root**: box: 24,72 292×641.25 | 24,72 292×612.25; height: 641.25px | 612.25px
- **card**: box: 24,72 292×554.25 | 24,72 292×546.25; height: 554.25px | 546.25px
- **header**: box: 25,97 290×76 | 25,89 290×52
- **title**: box: 49,97 242×28 | 41,89 258×28
- **description**: box: 49,133 242×40 | 41,121 258×20
- **content**: box: 25,197 290×404.25 | 25,157 290×444.25; height: 404.25px | 444.25px
- **form**: box: 49,197 242×404.25 | 41,157 258×444.25; height: 404.25px | 444.25px
- **fieldGroup**: box: 49,197 242×404.25 | 41,157 258×444.25; height: 404.25px | 444.25px
- **providers**: box: 49,197 242×84 | 41,157 258×76
- **apple**: box: 49,197 242×36 | 41,157 258×32
- **appleIcon**: box: 101,207 16×16 | 107.02,165 16×16
- **google**: box: 49,245 242×36 | 41,201 258×32; background-color: rgba(255, 255, 255, 0.07) | rgba(116, 116, 116, 0.5)
- **googleIcon**: box: 96,255 16×16 | 101.95,209 16×16
- **separator**: box: 49,301 242×20 | 41,253 258×20
- **separatorLine**: box: 49,311 242×1 | 41,262.5 70.41×1
- **separatorText**: box: 109,301 122×20 | 119.41,253 101.17×20
- **emailField**: box: 49,341 242×67.25 | 41,293 258×67.25
- **emailLabel**: box: 49,341 242×19.25 | 41,293 258×19.25
- **email**: box: 49,372.25 242×36 | 41,324.25 258×36
- **passwordRow**: box: 49,436.25 242×20 | 41,388.25 258×20
- **passwordLabel**: box: 49,436.63 68×19.25 | 41,388.63 61.47×19.25
- **forgot**: box: 138,436.25 153×20 | 155.81,388.25 143.19×20
- **password**: box: 49,468.25 242×36 | 41,420.25 258×36
- **login**: box: 49,532.25 242×36 | 41,484.25 258×32
- **signUpLine**: box: 49,580.25 242×21 | 41,580.25 258×21
- **signUp**: box: 226,581.25 48×18 | 221.53,582.25 47.48×16
- **terms**: box: 24,650.25 292×63 | 24,642.25 292×42
- **termsLink**: box: 87.5,672.25 110×18 | 57.31,665.25 104.25×16
- **privacyLink**: box: 149,672.25 129.5×39 | 192.7,665.25 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### loginFocus

Behavior, shadcn: focus on button[submit] "Login"; email invalid; requests: none.

Behavior, RemixCN: focus on button[submit] "Login"; email invalid; requests: none.

- **login**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>

### scrolled

Behavior, shadcn: focus on body; email invalid; requests: none; wheel: page 0→64.

Behavior, RemixCN: focus on body; email invalid; requests: none; wheel: page 2074→2314, frame 0→0.

- **page**: box: 0,-64 340×737.25 | 0,0 340×673
- **column**: box: 24,-40 292×689.25 | 24,32.38 292×608.25
- **brand**: box: 118,-40 104×24 | 118.42,32.38 103.14×24
- **logo**: box: 118,-40 24×24 | 118.42,32.38 24×24
- **logoIcon**: box: 122,-36 16×16 | 122.42,36.38 16×16
- **root**: box: 24,8 292×641.25 | 24,80.38 292×560.25
- **card**: box: 24,8 292×554.25 | 24,80.38 292×494.25
- **header**: box: 25,33 290×76 | 25,97.38 290×52
- **title**: box: 49,33 242×28 | 41,97.38 258×28
- **description**: box: 49,69 242×40 | 41,129.38 258×20
- **content**: box: 25,133 290×404.25 | 25,165.38 290×392.25
- **form**: box: 49,133 242×404.25 | 41,165.38 258×392.25
- **fieldGroup**: box: 49,133 242×404.25 | 41,165.38 258×392.25
- **providers**: box: 49,133 242×84 | 41,165.38 258×76
- **apple**: box: 49,133 242×36 | 41,165.38 258×32
- **appleIcon**: box: 101,143 16×16 | 107.02,173.38 16×16
- **google**: box: 49,181 242×36 | 41,209.38 258×32
- **googleIcon**: box: 96,191 16×16 | 101.95,217.38 16×16
- **separator**: box: 49,237 242×20 | 41,261.38 258×20
- **separatorLine**: box: 49,247 242×1 | 41,270.88 70.41×1
- **separatorText**: box: 109,237 122×20 | 119.41,261.38 101.17×20
- **emailField**: box: 49,277 242×67.25 | 41,301.38 258×67.25
- **emailLabel**: box: 49,277 242×19.25 | 41,301.38 258×19.25
- **email**: box: 49,308.25 242×36 | 41,332.63 258×36
- **passwordRow**: box: 49,372.25 242×20 | 41,396.63 258×20
- **passwordLabel**: box: 49,372.63 68×19.25 | 41,397 61.47×19.25
- **forgot**: box: 138,372.25 153×20 | 155.81,396.63 143.19×20
- **password**: box: 49,404.25 242×36 | 41,428.63 258×36
- **login**: box: 49,468.25 242×36 | 41,492.63 258×32
- **signUpLine**: box: 49,516.25 242×21 | 41,536.63 258×21
- **signUp**: box: 226,517.25 48×18 | 221.53,538.63 47.48×16
- **terms**: box: 24,586.25 292×63 | 24,598.63 292×42
- **termsLink**: box: 87.5,608.25 110×18 | 57.31,621.63 104.25×16
- **privacyLink**: box: 149,608.25 129.5×39 | 192.7,621.63 86.09×16

Before → after:

- **logoIcon**: paths: <rect x="4" y="9" width="16" height="6" rx="1.5"></rect><path d="M6 4.5h12M6 19.5h12"></path> | <path d="M7 2h10"></path><path d="M5 6h14"></path><rect width="18" height="12" x="3" y="10" rx="2"></rect>
