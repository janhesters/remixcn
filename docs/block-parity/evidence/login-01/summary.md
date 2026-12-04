# Login 01: shadcn against RemixCN (unchanged by this PR)

Chromium 156.0.8078.4 (shadcn) and 156.0.8078.4 (RemixCN). Each difference reads `shadcn | RemixCN`. Colors as painted sRGB; font families left out. A state lists only what differs from its rest state's list. Positions are x,y in CSS pixels.

## standalone-desktop-light

Focus order, the same on both: input#email[input] → a "Forgot your password?" → input#password[input] → button[button] "Login" → button[button] "Login with Google" → a "Sign up" → left the block.

### rest

- **page**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **column**: box: 448,186.88 384×426.25 | 448,201.88 384×396.25; height: 426.25px | 396.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **root**: box: 448,186.88 384×426.25 | 448,201.88 384×396.25; height: 426.25px | 396.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **card**: box: 448,186.88 384×426.25 | 448,201.88 384×396.25; height: 426.25px | 396.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 449,211.88 382×44 | 449,218.88 382×46; height: 44px | 46px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 473,211.88 334×16 | 465,218.88 350×22; width: 334px | 350px; height: 16px | 22px; font-weight: 600 | 500; line-height: 16px | 22px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **description**: box: 473,235.88 334×20 | 465,244.88 350×20; width: 334px | 350px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **content**: box: 449,279.88 382×308.25 | 449,280.88 382×300.25; height: 308.25px | 300.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 473,279.88 334×308.25 | 465,280.88 350×300.25; width: 334px | 350px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 473,279.88 334×308.25 | 465,280.88 350×300.25; width: 334px | 350px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailField**: box: 473,279.88 334×67.25 | 465,280.88 350×67.25; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 473,279.88 334×19.25 | 465,280.88 350×19.25; width: 334px | 350px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 473,311.13 334×36 | 465,312.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 473,375.13 334×68 | 465,376.13 350×68; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 473,375.13 334×20 | 465,376.13 350×20; width: 334px | 350px; gap: normal | normal 8px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 473,375.5 68×19.25 | 465,376.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 654,375.13 153×20 | 671.81,376.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 113px | 0px 0px 0px 137.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 473,407.13 334×36 | 465,408.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 473,471.13 334×117 | 465,472.13 350×109; width: 334px | 350px; height: 117px | 109px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 473,471.13 334×36 | 465,472.13 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **google**: box: 473,519.13 334×36 | 465,516.13 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **status**: only on RemixCN
- **signupText**: box: 473,567.13 334×21 | 465,560.13 350×21; width: 334px | 350px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **signup**: box: 696,568.13 48×18 | 691.53,562.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111)

### emailFocus

Focus: input#email[input] | input#email[input].
- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### badEmail

Focus: input#email[input] | input#email[input].
- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### filled

Focus: input#password[input] | input#password[input].
- **password**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### validation

- emptySubmit, shadcn: message "Please fill out this field."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- emptySubmit, RemixCN: message "Please fill out this field."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, shadcn: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, RemixCN: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}

### activations

- **submitted**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus input#password[input]; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0
- **pointerSubmit**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login"; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0
- **forgotPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **forgotKeyboard**
  - shadcn: Enter on a "Forgot your password?"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Forgot your password?"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **signupPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **signupKeyboard**
  - shadcn: Enter on a "Sign up"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Sign up"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **google**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0
- **googleKeyboard**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0

### hover

- **forgot**: {"color":"rgb(0, 0, 0)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(10, 10, 10)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}
- **login**: {"color":"rgb(250, 250, 250)","background-color":"rgba(0, 0, 0, 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(250, 250, 250)","background-color":"rgba(22, 22, 22, 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **google**: {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(10, 10, 10)","background-color":"rgb(245, 245, 245)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **signup**: {"color":"rgb(0, 0, 0)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(23, 23, 23)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}

### wheel

- shadcn: 240px down at 640,400; the block's page is 800px tall in 800px; block scroll 0,0 → 0,0
- RemixCN: 240px down at 640,400; the block's page is 800px tall in 800px; block scroll 0,0 → 0,0

## standalone-desktop-dark

Focus order, the same on both: input#email[input] → a "Forgot your password?" → input#password[input] → button[button] "Login" → button[button] "Login with Google" → a "Sign up" → left the block.

### rest

- **page**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **column**: box: 448,186.88 384×426.25 | 448,201.88 384×396.25; height: 426.25px | 396.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **root**: box: 448,186.88 384×426.25 | 448,201.88 384×396.25; height: 426.25px | 396.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **card**: box: 448,186.88 384×426.25 | 448,201.88 384×396.25; height: 426.25px | 396.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; border-top: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-right: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-bottom: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-left: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 449,211.88 382×44 | 449,218.88 382×46; height: 44px | 46px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 473,211.88 334×16 | 465,218.88 350×22; width: 334px | 350px; height: 16px | 22px; font-weight: 600 | 500; line-height: 16px | 22px
- **description**: box: 473,235.88 334×20 | 465,244.88 350×20; width: 334px | 350px
- **content**: box: 449,279.88 382×308.25 | 449,280.88 382×300.25; height: 308.25px | 300.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px
- **form**: box: 473,279.88 334×308.25 | 465,280.88 350×300.25; width: 334px | 350px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **fieldGroup**: box: 473,279.88 334×308.25 | 465,280.88 350×300.25; width: 334px | 350px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **emailField**: box: 473,279.88 334×67.25 | 465,280.88 350×67.25; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px
- **emailLabel**: box: 473,279.88 334×19.25 | 465,280.88 350×19.25; width: 334px | 350px; transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 473,311.13 334×36 | 465,312.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 473,375.13 334×68 | 465,376.13 350×68; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px
- **labelRow**: box: 473,375.13 334×20 | 465,376.13 350×20; width: 334px | 350px; gap: normal | normal 8px; font-size: 16px | 14px; line-height: 24px | 20px
- **passwordLabel**: box: 473,375.5 68×19.25 | 465,376.5 61.47×19.25; width: 68px | 61.4688px; transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 654,375.13 153×20 | 671.81,376.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 113px | 0px 0px 0px 137.344px
- **password**: box: 473,407.13 334×36 | 465,408.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 473,471.13 334×117 | 465,472.13 350×109; width: 334px | 350px; height: 117px | 109px; font-size: 16px | 14px; line-height: 24px | 20px
- **login**: box: 473,471.13 334×36 | 465,472.13 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **google**: box: 473,519.13 334×36 | 465,516.13 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **status**: only on RemixCN
- **signupText**: box: 473,567.13 334×21 | 465,560.13 350×21; width: 334px | 350px
- **signup**: box: 696,568.13 48×18 | 691.53,562.13 47.48×16

### emailFocus

Focus: input#email[input] | input#email[input].
- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### badEmail

Focus: input#email[input] | input#email[input].
- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### filled

Focus: input#password[input] | input#password[input].
- **password**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### validation

- emptySubmit, shadcn: message "Please fill out this field."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- emptySubmit, RemixCN: message "Please fill out this field."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, shadcn: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, RemixCN: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}

### activations

- **submitted**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus input#password[input]; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0
- **pointerSubmit**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login"; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0
- **forgotPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **forgotKeyboard**
  - shadcn: Enter on a "Forgot your password?"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Forgot your password?"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **signupPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **signupKeyboard**
  - shadcn: Enter on a "Sign up"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Sign up"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **google**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0
- **googleKeyboard**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0

### hover

- **forgot**: {"color":"rgb(250, 250, 250)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(250, 250, 250)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}
- **login**: {"color":"rgb(23, 23, 23)","background-color":"rgba(230, 230, 230, 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(23, 23, 23)","background-color":"rgba(229, 229, 229, 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **google**: {"color":"rgb(250, 250, 250)","background-color":"rgba(255, 255, 255, 0.07)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(250, 250, 250)","background-color":"rgba(116, 116, 116, 0.5)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **signup**: {"color":"rgb(229, 229, 229)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(229, 229, 229)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}

### wheel

- shadcn: 240px down at 640,400; the block's page is 800px tall in 800px; block scroll 0,0 → 0,0
- RemixCN: 240px down at 640,400; the block's page is 800px tall in 800px; block scroll 0,0 → 0,0

## standalone-tablet-light

Focus order, the same on both: input#email[input] → a "Forgot your password?" → input#password[input] → button[button] "Login" → button[button] "Login with Google" → a "Sign up" → left the block.

### rest

- **page**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **column**: box: 192,298.88 384×426.25 | 192,313.88 384×396.25; height: 426.25px | 396.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **root**: box: 192,298.88 384×426.25 | 192,313.88 384×396.25; height: 426.25px | 396.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **card**: box: 192,298.88 384×426.25 | 192,313.88 384×396.25; height: 426.25px | 396.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 193,323.88 382×44 | 193,330.88 382×46; height: 44px | 46px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 217,323.88 334×16 | 209,330.88 350×22; width: 334px | 350px; height: 16px | 22px; font-weight: 600 | 500; line-height: 16px | 22px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **description**: box: 217,347.88 334×20 | 209,356.88 350×20; width: 334px | 350px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **content**: box: 193,391.88 382×308.25 | 193,392.88 382×300.25; height: 308.25px | 300.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 217,391.88 334×308.25 | 209,392.88 350×300.25; width: 334px | 350px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 217,391.88 334×308.25 | 209,392.88 350×300.25; width: 334px | 350px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailField**: box: 217,391.88 334×67.25 | 209,392.88 350×67.25; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 217,391.88 334×19.25 | 209,392.88 350×19.25; width: 334px | 350px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 217,423.13 334×36 | 209,424.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 217,487.13 334×68 | 209,488.13 350×68; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 217,487.13 334×20 | 209,488.13 350×20; width: 334px | 350px; gap: normal | normal 8px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 217,487.5 68×19.25 | 209,488.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 398,487.13 153×20 | 415.81,488.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 113px | 0px 0px 0px 137.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 217,519.13 334×36 | 209,520.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 217,583.13 334×117 | 209,584.13 350×109; width: 334px | 350px; height: 117px | 109px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 217,583.13 334×36 | 209,584.13 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **google**: box: 217,631.13 334×36 | 209,628.13 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **status**: only on RemixCN
- **signupText**: box: 217,679.13 334×21 | 209,672.13 350×21; width: 334px | 350px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **signup**: box: 440,680.13 48×18 | 435.53,674.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111)

### emailFocus

Focus: input#email[input] | input#email[input].
- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### badEmail

Focus: input#email[input] | input#email[input].
- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### filled

Focus: input#password[input] | input#password[input].
- **password**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### validation

- emptySubmit, shadcn: message "Please fill out this field."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- emptySubmit, RemixCN: message "Please fill out this field."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, shadcn: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, RemixCN: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}

### activations

- **submitted**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus input#password[input]; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0
- **pointerSubmit**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login"; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0
- **forgotPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **forgotKeyboard**
  - shadcn: Enter on a "Forgot your password?"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Forgot your password?"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **signupPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **signupKeyboard**
  - shadcn: Enter on a "Sign up"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Sign up"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **google**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0
- **googleKeyboard**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0

### hover

- **forgot**: {"color":"rgb(0, 0, 0)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(10, 10, 10)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}
- **login**: {"color":"rgb(250, 250, 250)","background-color":"rgba(0, 0, 0, 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(250, 250, 250)","background-color":"rgba(22, 22, 22, 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **google**: {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(10, 10, 10)","background-color":"rgb(245, 245, 245)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **signup**: {"color":"rgb(0, 0, 0)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(23, 23, 23)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}

### wheel

- shadcn: 240px down at 384,512; the block's page is 1024px tall in 1024px; block scroll 0,0 → 0,0
- RemixCN: 240px down at 384,512; the block's page is 1024px tall in 1024px; block scroll 0,0 → 0,0

## standalone-tablet-dark

Focus order, the same on both: input#email[input] → a "Forgot your password?" → input#password[input] → button[button] "Login" → button[button] "Login with Google" → a "Sign up" → left the block.

### rest

- **page**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **column**: box: 192,298.88 384×426.25 | 192,313.88 384×396.25; height: 426.25px | 396.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **root**: box: 192,298.88 384×426.25 | 192,313.88 384×396.25; height: 426.25px | 396.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **card**: box: 192,298.88 384×426.25 | 192,313.88 384×396.25; height: 426.25px | 396.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; border-top: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-right: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-bottom: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-left: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 193,323.88 382×44 | 193,330.88 382×46; height: 44px | 46px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 217,323.88 334×16 | 209,330.88 350×22; width: 334px | 350px; height: 16px | 22px; font-weight: 600 | 500; line-height: 16px | 22px
- **description**: box: 217,347.88 334×20 | 209,356.88 350×20; width: 334px | 350px
- **content**: box: 193,391.88 382×308.25 | 193,392.88 382×300.25; height: 308.25px | 300.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px
- **form**: box: 217,391.88 334×308.25 | 209,392.88 350×300.25; width: 334px | 350px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **fieldGroup**: box: 217,391.88 334×308.25 | 209,392.88 350×300.25; width: 334px | 350px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **emailField**: box: 217,391.88 334×67.25 | 209,392.88 350×67.25; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px
- **emailLabel**: box: 217,391.88 334×19.25 | 209,392.88 350×19.25; width: 334px | 350px; transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 217,423.13 334×36 | 209,424.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 217,487.13 334×68 | 209,488.13 350×68; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px
- **labelRow**: box: 217,487.13 334×20 | 209,488.13 350×20; width: 334px | 350px; gap: normal | normal 8px; font-size: 16px | 14px; line-height: 24px | 20px
- **passwordLabel**: box: 217,487.5 68×19.25 | 209,488.5 61.47×19.25; width: 68px | 61.4688px; transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 398,487.13 153×20 | 415.81,488.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 113px | 0px 0px 0px 137.344px
- **password**: box: 217,519.13 334×36 | 209,520.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 217,583.13 334×117 | 209,584.13 350×109; width: 334px | 350px; height: 117px | 109px; font-size: 16px | 14px; line-height: 24px | 20px
- **login**: box: 217,583.13 334×36 | 209,584.13 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **google**: box: 217,631.13 334×36 | 209,628.13 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **status**: only on RemixCN
- **signupText**: box: 217,679.13 334×21 | 209,672.13 350×21; width: 334px | 350px
- **signup**: box: 440,680.13 48×18 | 435.53,674.13 47.48×16

### emailFocus

Focus: input#email[input] | input#email[input].
- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### badEmail

Focus: input#email[input] | input#email[input].
- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### filled

Focus: input#password[input] | input#password[input].
- **password**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### validation

- emptySubmit, shadcn: message "Please fill out this field."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- emptySubmit, RemixCN: message "Please fill out this field."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, shadcn: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, RemixCN: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}

### activations

- **submitted**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus input#password[input]; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0
- **pointerSubmit**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login"; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0
- **forgotPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **forgotKeyboard**
  - shadcn: Enter on a "Forgot your password?"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Forgot your password?"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **signupPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **signupKeyboard**
  - shadcn: Enter on a "Sign up"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Sign up"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **google**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0
- **googleKeyboard**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0

### hover

- **forgot**: {"color":"rgb(250, 250, 250)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(250, 250, 250)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}
- **login**: {"color":"rgb(23, 23, 23)","background-color":"rgba(230, 230, 230, 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(23, 23, 23)","background-color":"rgba(229, 229, 229, 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **google**: {"color":"rgb(250, 250, 250)","background-color":"rgba(255, 255, 255, 0.07)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(250, 250, 250)","background-color":"rgba(116, 116, 116, 0.5)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **signup**: {"color":"rgb(229, 229, 229)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(229, 229, 229)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}

### wheel

- shadcn: 240px down at 384,512; the block's page is 1024px tall in 1024px; block scroll 0,0 → 0,0
- RemixCN: 240px down at 384,512; the block's page is 1024px tall in 1024px; block scroll 0,0 → 0,0

## standalone-phone-light

Focus order, the same on both: input#email[input] → a "Forgot your password?" → input#password[input] → button[button] "Login" → button[button] "Login with Google" → a "Sign up" → left the block.

### rest

- **page**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **column**: box: 24,198.88 342×446.25 | 24,223.88 342×396.25; height: 446.25px | 396.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **root**: box: 24,198.88 342×446.25 | 24,223.88 342×396.25; height: 446.25px | 396.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **card**: box: 24,198.88 342×446.25 | 24,223.88 342×396.25; height: 446.25px | 396.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 25,223.88 340×64 | 25,240.88 340×46; height: 64px | 46px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 49,223.88 292×16 | 41,240.88 308×22; width: 292px | 308px; height: 16px | 22px; font-weight: 600 | 500; line-height: 16px | 22px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **description**: box: 49,247.88 292×40 | 41,266.88 308×20; width: 292px | 308px; height: 40px | 20px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **content**: box: 25,311.88 340×308.25 | 25,302.88 340×300.25; height: 308.25px | 300.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 49,311.88 292×308.25 | 41,302.88 308×300.25; width: 292px | 308px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 49,311.88 292×308.25 | 41,302.88 308×300.25; width: 292px | 308px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailField**: box: 49,311.88 292×67.25 | 41,302.88 308×67.25; width: 292px | 308px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 49,311.88 292×19.25 | 41,302.88 308×19.25; width: 292px | 308px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 49,343.13 292×36 | 41,334.13 308×36; width: 292px | 308px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 49,407.13 292×68 | 41,398.13 308×68; width: 292px | 308px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 49,407.13 292×20 | 41,398.13 308×20; width: 292px | 308px; gap: normal | normal 8px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 49,407.5 68×19.25 | 41,398.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 188,407.13 153×20 | 205.81,398.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 71px | 0px 0px 0px 95.3438px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 49,439.13 292×36 | 41,430.13 308×36; width: 292px | 308px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 49,503.13 292×117 | 41,494.13 308×109; width: 292px | 308px; height: 117px | 109px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 49,503.13 292×36 | 41,494.13 308×32; width: 292px | 308px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **google**: box: 49,551.13 292×36 | 41,538.13 308×32; width: 292px | 308px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **status**: only on RemixCN
- **signupText**: box: 49,599.13 292×21 | 41,582.13 308×21; width: 292px | 308px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **signup**: box: 251,600.13 48×18 | 246.53,584.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111)

### emailFocus

Focus: input#email[input] | input#email[input].
- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### badEmail

Focus: input#email[input] | input#email[input].
- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### filled

Focus: input#password[input] | input#password[input].
- **password**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### validation

- emptySubmit, shadcn: message "Please fill out this field."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- emptySubmit, RemixCN: message "Please fill out this field."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, shadcn: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, RemixCN: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}

### activations

- **submitted**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus input#password[input]; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0
- **pointerSubmit**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login"; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0
- **forgotPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **forgotKeyboard**
  - shadcn: Enter on a "Forgot your password?"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Forgot your password?"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **signupPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **signupKeyboard**
  - shadcn: Enter on a "Sign up"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Sign up"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **google**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0
- **googleKeyboard**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0

### hover

- **forgot**: {"color":"rgb(0, 0, 0)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(10, 10, 10)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}
- **login**: {"color":"rgb(250, 250, 250)","background-color":"rgba(0, 0, 0, 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(250, 250, 250)","background-color":"rgba(22, 22, 22, 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **google**: {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(10, 10, 10)","background-color":"rgb(245, 245, 245)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **signup**: {"color":"rgb(0, 0, 0)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(23, 23, 23)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}

### wheel

- shadcn: 240px down at 195,422; the block's page is 844px tall in 844px; block scroll 0,0 → 0,0
- RemixCN: 240px down at 195,422; the block's page is 844px tall in 844px; block scroll 0,0 → 0,0

## standalone-phone-dark

Focus order, the same on both: input#email[input] → a "Forgot your password?" → input#password[input] → button[button] "Login" → button[button] "Login with Google" → a "Sign up" → left the block.

### rest

- **page**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **column**: box: 24,198.88 342×446.25 | 24,223.88 342×396.25; height: 446.25px | 396.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **root**: box: 24,198.88 342×446.25 | 24,223.88 342×396.25; height: 446.25px | 396.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **card**: box: 24,198.88 342×446.25 | 24,223.88 342×396.25; height: 446.25px | 396.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; border-top: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-right: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-bottom: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-left: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 25,223.88 340×64 | 25,240.88 340×46; height: 64px | 46px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 49,223.88 292×16 | 41,240.88 308×22; width: 292px | 308px; height: 16px | 22px; font-weight: 600 | 500; line-height: 16px | 22px
- **description**: box: 49,247.88 292×40 | 41,266.88 308×20; width: 292px | 308px; height: 40px | 20px
- **content**: box: 25,311.88 340×308.25 | 25,302.88 340×300.25; height: 308.25px | 300.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px
- **form**: box: 49,311.88 292×308.25 | 41,302.88 308×300.25; width: 292px | 308px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **fieldGroup**: box: 49,311.88 292×308.25 | 41,302.88 308×300.25; width: 292px | 308px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **emailField**: box: 49,311.88 292×67.25 | 41,302.88 308×67.25; width: 292px | 308px; font-size: 16px | 14px; line-height: 24px | 20px
- **emailLabel**: box: 49,311.88 292×19.25 | 41,302.88 308×19.25; width: 292px | 308px; transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 49,343.13 292×36 | 41,334.13 308×36; width: 292px | 308px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 49,407.13 292×68 | 41,398.13 308×68; width: 292px | 308px; font-size: 16px | 14px; line-height: 24px | 20px
- **labelRow**: box: 49,407.13 292×20 | 41,398.13 308×20; width: 292px | 308px; gap: normal | normal 8px; font-size: 16px | 14px; line-height: 24px | 20px
- **passwordLabel**: box: 49,407.5 68×19.25 | 41,398.5 61.47×19.25; width: 68px | 61.4688px; transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 188,407.13 153×20 | 205.81,398.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 71px | 0px 0px 0px 95.3438px
- **password**: box: 49,439.13 292×36 | 41,430.13 308×36; width: 292px | 308px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 49,503.13 292×117 | 41,494.13 308×109; width: 292px | 308px; height: 117px | 109px; font-size: 16px | 14px; line-height: 24px | 20px
- **login**: box: 49,503.13 292×36 | 41,494.13 308×32; width: 292px | 308px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **google**: box: 49,551.13 292×36 | 41,538.13 308×32; width: 292px | 308px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **status**: only on RemixCN
- **signupText**: box: 49,599.13 292×21 | 41,582.13 308×21; width: 292px | 308px
- **signup**: box: 251,600.13 48×18 | 246.53,584.13 47.48×16

### emailFocus

Focus: input#email[input] | input#email[input].
- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### badEmail

Focus: input#email[input] | input#email[input].
- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### filled

Focus: input#password[input] | input#password[input].
- **password**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### validation

- emptySubmit, shadcn: message "Please fill out this field."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- emptySubmit, RemixCN: message "Please fill out this field."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, shadcn: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, RemixCN: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}

### activations

- **submitted**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus input#password[input]; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0
- **pointerSubmit**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login"; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0
- **forgotPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **forgotKeyboard**
  - shadcn: Enter on a "Forgot your password?"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Forgot your password?"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **signupPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **signupKeyboard**
  - shadcn: Enter on a "Sign up"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Sign up"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
- **google**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0
- **googleKeyboard**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0

### hover

- **forgot**: {"color":"rgb(250, 250, 250)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(250, 250, 250)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}
- **login**: {"color":"rgb(23, 23, 23)","background-color":"rgba(230, 230, 230, 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(23, 23, 23)","background-color":"rgba(229, 229, 229, 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **google**: {"color":"rgb(250, 250, 250)","background-color":"rgba(255, 255, 255, 0.07)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(250, 250, 250)","background-color":"rgba(116, 116, 116, 0.5)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **signup**: {"color":"rgb(229, 229, 229)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(229, 229, 229)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}

### wheel

- shadcn: 240px down at 195,422; the block's page is 844px tall in 844px; block scroll 0,0 → 0,0
- RemixCN: 240px down at 195,422; the block's page is 844px tall in 844px; block scroll 0,0 → 0,0

## gallery-desktop-light

RemixCN's frame measures 1186×930 inside. shadcn's measures 1186×930.

Focus order, the same on both: input#email[input] → a "Forgot your password?" → input#password[input] → button[button] "Login" → button[button] "Login with Google" → a "Sign up" → left the block.

### rest

- **page**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **column**: box: 401,251.88 384×426.25 | 401,266.88 384×396.25; height: 426.25px | 396.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **root**: box: 401,251.88 384×426.25 | 401,266.88 384×396.25; height: 426.25px | 396.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **card**: box: 401,251.88 384×426.25 | 401,266.88 384×396.25; height: 426.25px | 396.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 402,276.88 382×44 | 402,283.88 382×46; height: 44px | 46px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 426,276.88 334×16 | 418,283.88 350×22; width: 334px | 350px; height: 16px | 22px; font-weight: 600 | 500; line-height: 16px | 22px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **description**: box: 426,300.88 334×20 | 418,309.88 350×20; width: 334px | 350px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **content**: box: 402,344.88 382×308.25 | 402,345.88 382×300.25; height: 308.25px | 300.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 426,344.88 334×308.25 | 418,345.88 350×300.25; width: 334px | 350px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 426,344.88 334×308.25 | 418,345.88 350×300.25; width: 334px | 350px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailField**: box: 426,344.88 334×67.25 | 418,345.88 350×67.25; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 426,344.88 334×19.25 | 418,345.88 350×19.25; width: 334px | 350px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 426,376.13 334×36 | 418,377.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 426,440.13 334×68 | 418,441.13 350×68; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 426,440.13 334×20 | 418,441.13 350×20; width: 334px | 350px; gap: normal | normal 8px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 426,440.5 68×19.25 | 418,441.5 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 607,440.13 153×20 | 624.81,441.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 113px | 0px 0px 0px 137.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 426,472.13 334×36 | 418,473.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 426,536.13 334×117 | 418,537.13 350×109; width: 334px | 350px; height: 117px | 109px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 426,536.13 334×36 | 418,537.13 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **google**: box: 426,584.13 334×36 | 418,581.13 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **status**: only on RemixCN
- **signupText**: box: 426,632.13 334×21 | 418,625.13 350×21; width: 334px | 350px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **signup**: box: 649,633.13 48×18 | 644.53,627.13 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111)

### emailFocus

Focus: input#email[input] | input#email[input].
- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### badEmail

Focus: input#email[input] | input#email[input].
- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### filled

Focus: input#password[input] | input#password[input].
- **password**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### validation

- emptySubmit, shadcn: message "Please fill out this field."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- emptySubmit, RemixCN: message "Please fill out this field."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, shadcn: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, RemixCN: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}

### activations

- **submitted**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (frame, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,544 → 0,544
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus input#password[input]; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0; gallery scroll 0,521 → 0,521
- **pointerSubmit**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (frame, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,544 → 0,544
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login"; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0; gallery scroll 0,521 → 0,521
- **forgotPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,544 → 0,544
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,521 → 0,521
- **forgotKeyboard**
  - shadcn: Enter on a "Forgot your password?"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,544 → 0,544
  - RemixCN: Enter on a "Forgot your password?"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,521 → 0,521
- **signupPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,544 → 0,544
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,521 → 0,521
- **signupKeyboard**
  - shadcn: Enter on a "Sign up"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,544 → 0,544
  - RemixCN: Enter on a "Sign up"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,521 → 0,521
- **google**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,544 → 0,544
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0; gallery scroll 0,521 → 0,521
- **googleKeyboard**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,544 → 0,544
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0; gallery scroll 0,521 → 0,521

### hover

- **forgot**: {"color":"rgb(0, 0, 0)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(10, 10, 10)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}
- **login**: {"color":"rgb(250, 250, 250)","background-color":"rgba(0, 0, 0, 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(250, 250, 250)","background-color":"rgba(22, 22, 22, 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **google**: {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(10, 10, 10)","background-color":"rgb(245, 245, 245)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **signup**: {"color":"rgb(0, 0, 0)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(23, 23, 23)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}

### wheel

- shadcn: 240px down at 634,431.8984375; the block's page is 930px tall in 930px; block scroll 0,0 → 0,0; gallery page 5977px tall in 800px, scroll 0,544 → 0,544
- RemixCN: 240px down at 634,439.8984375; the block's page is 930px tall in 930px; block scroll 0,0 → 0,0; gallery page 7012px tall in 800px, scroll 0,521 → 0,761

## gallery-desktop-dark

RemixCN's frame measures 1186×930 inside. shadcn's measures 1186×930.

Focus order, the same on both: input#email[input] → a "Forgot your password?" → input#password[input] → button[button] "Login" → button[button] "Login with Google" → a "Sign up" → left the block.

### rest

- **page**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **column**: box: 401,251.88 384×426.25 | 401,266.88 384×396.25; height: 426.25px | 396.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **root**: box: 401,251.88 384×426.25 | 401,266.88 384×396.25; height: 426.25px | 396.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **card**: box: 401,251.88 384×426.25 | 401,266.88 384×396.25; height: 426.25px | 396.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; border-top: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-right: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-bottom: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-left: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 402,276.88 382×44 | 402,283.88 382×46; height: 44px | 46px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 426,276.88 334×16 | 418,283.88 350×22; width: 334px | 350px; height: 16px | 22px; font-weight: 600 | 500; line-height: 16px | 22px
- **description**: box: 426,300.88 334×20 | 418,309.88 350×20; width: 334px | 350px
- **content**: box: 402,344.88 382×308.25 | 402,345.88 382×300.25; height: 308.25px | 300.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px
- **form**: box: 426,344.88 334×308.25 | 418,345.88 350×300.25; width: 334px | 350px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **fieldGroup**: box: 426,344.88 334×308.25 | 418,345.88 350×300.25; width: 334px | 350px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **emailField**: box: 426,344.88 334×67.25 | 418,345.88 350×67.25; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px
- **emailLabel**: box: 426,344.88 334×19.25 | 418,345.88 350×19.25; width: 334px | 350px; transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 426,376.13 334×36 | 418,377.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 426,440.13 334×68 | 418,441.13 350×68; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px
- **labelRow**: box: 426,440.13 334×20 | 418,441.13 350×20; width: 334px | 350px; gap: normal | normal 8px; font-size: 16px | 14px; line-height: 24px | 20px
- **passwordLabel**: box: 426,440.5 68×19.25 | 418,441.5 61.47×19.25; width: 68px | 61.4688px; transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 607,440.13 153×20 | 624.81,441.13 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 113px | 0px 0px 0px 137.344px
- **password**: box: 426,472.13 334×36 | 418,473.13 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 426,536.13 334×117 | 418,537.13 350×109; width: 334px | 350px; height: 117px | 109px; font-size: 16px | 14px; line-height: 24px | 20px
- **login**: box: 426,536.13 334×36 | 418,537.13 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **google**: box: 426,584.13 334×36 | 418,581.13 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **status**: only on RemixCN
- **signupText**: box: 426,632.13 334×21 | 418,625.13 350×21; width: 334px | 350px
- **signup**: box: 649,633.13 48×18 | 644.53,627.13 47.48×16

### emailFocus

Focus: input#email[input] | input#email[input].
- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### badEmail

Focus: input#email[input] | input#email[input].
- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### filled

Focus: input#password[input] | input#password[input].
- **password**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### validation

- emptySubmit, shadcn: message "Please fill out this field."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- emptySubmit, RemixCN: message "Please fill out this field."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, shadcn: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, RemixCN: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}

### activations

- **submitted**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (frame, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,544 → 0,544
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus input#password[input]; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0; gallery scroll 0,521 → 0,521
- **pointerSubmit**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (frame, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,544 → 0,544
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login"; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0; gallery scroll 0,521 → 0,521
- **forgotPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,544 → 0,544
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,521 → 0,521
- **forgotKeyboard**
  - shadcn: Enter on a "Forgot your password?"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,544 → 0,544
  - RemixCN: Enter on a "Forgot your password?"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,521 → 0,521
- **signupPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,544 → 0,544
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,521 → 0,521
- **signupKeyboard**
  - shadcn: Enter on a "Sign up"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,544 → 0,544
  - RemixCN: Enter on a "Sign up"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,521 → 0,521
- **google**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,544 → 0,544
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0; gallery scroll 0,521 → 0,521
- **googleKeyboard**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,544 → 0,544
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0; gallery scroll 0,521 → 0,521

### hover

- **forgot**: {"color":"rgb(250, 250, 250)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(250, 250, 250)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}
- **login**: {"color":"rgb(23, 23, 23)","background-color":"rgba(230, 230, 230, 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(23, 23, 23)","background-color":"rgba(229, 229, 229, 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **google**: {"color":"rgb(250, 250, 250)","background-color":"rgba(255, 255, 255, 0.07)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(250, 250, 250)","background-color":"rgba(116, 116, 116, 0.5)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **signup**: {"color":"rgb(229, 229, 229)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(229, 229, 229)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}

### wheel

- shadcn: 240px down at 634,431.8984375; the block's page is 930px tall in 930px; block scroll 0,0 → 0,0; gallery page 5977px tall in 800px, scroll 0,544 → 0,544
- RemixCN: 240px down at 634,439.8984375; the block's page is 930px tall in 930px; block scroll 0,0 → 0,0; gallery page 7012px tall in 800px, scroll 0,521 → 0,761

## gallery-tablet-light

shadcn's gallery shows a static picture here (718×449), so this compares shadcn's live page at the frame's size, `frame-tablet-light`.

RemixCN's frame measures 718×817 inside.

Focus order, the same on both: input#email[input] → a "Forgot your password?" → input#password[input] → button[button] "Login" → button[button] "Login with Google" → a "Sign up" → left the block.

### rest

- **page**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **column**: box: 167,195.38 384×426.25 | 167,210.38 384×396.25; height: 426.25px | 396.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **root**: box: 167,195.38 384×426.25 | 167,210.38 384×396.25; height: 426.25px | 396.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **card**: box: 167,195.38 384×426.25 | 167,210.38 384×396.25; height: 426.25px | 396.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 168,220.38 382×44 | 168,227.38 382×46; height: 44px | 46px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 192,220.38 334×16 | 184,227.38 350×22; width: 334px | 350px; height: 16px | 22px; font-weight: 600 | 500; line-height: 16px | 22px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **description**: box: 192,244.38 334×20 | 184,253.38 350×20; width: 334px | 350px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **content**: box: 168,288.38 382×308.25 | 168,289.38 382×300.25; height: 308.25px | 300.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 192,288.38 334×308.25 | 184,289.38 350×300.25; width: 334px | 350px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 192,288.38 334×308.25 | 184,289.38 350×300.25; width: 334px | 350px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailField**: box: 192,288.38 334×67.25 | 184,289.38 350×67.25; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 192,288.38 334×19.25 | 184,289.38 350×19.25; width: 334px | 350px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 192,319.63 334×36 | 184,320.63 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 192,383.63 334×68 | 184,384.63 350×68; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 192,383.63 334×20 | 184,384.63 350×20; width: 334px | 350px; gap: normal | normal 8px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 192,384 68×19.25 | 184,385 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 373,383.63 153×20 | 390.81,384.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 113px | 0px 0px 0px 137.344px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 192,415.63 334×36 | 184,416.63 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 192,479.63 334×117 | 184,480.63 350×109; width: 334px | 350px; height: 117px | 109px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 192,479.63 334×36 | 184,480.63 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **google**: box: 192,527.63 334×36 | 184,524.63 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **status**: only on RemixCN
- **signupText**: box: 192,575.63 334×21 | 184,568.63 350×21; width: 334px | 350px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **signup**: box: 415,576.63 48×18 | 410.53,570.63 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111)

### emailFocus

Focus: input#email[input] | input#email[input].
- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### badEmail

Focus: input#email[input] | input#email[input].
- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### filled

Focus: input#password[input] | input#password[input].
- **password**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### validation

- emptySubmit, shadcn: message "Please fill out this field."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- emptySubmit, RemixCN: message "Please fill out this field."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, shadcn: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, RemixCN: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}

### activations

- **submitted**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus input#password[input]; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0; gallery scroll 0,481 → 0,481
- **pointerSubmit**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login"; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0; gallery scroll 0,481 → 0,481
- **forgotPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,481 → 0,481
- **forgotKeyboard**
  - shadcn: Enter on a "Forgot your password?"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Forgot your password?"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,481 → 0,481
- **signupPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,481 → 0,481
- **signupKeyboard**
  - shadcn: Enter on a "Sign up"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Sign up"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,481 → 0,481
- **google**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0; gallery scroll 0,481 → 0,481
- **googleKeyboard**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0; gallery scroll 0,481 → 0,481

### hover

- **forgot**: {"color":"rgb(0, 0, 0)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(10, 10, 10)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}
- **login**: {"color":"rgb(250, 250, 250)","background-color":"rgba(0, 0, 0, 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(250, 250, 250)","background-color":"rgba(22, 22, 22, 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **google**: {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(10, 10, 10)","background-color":"rgb(245, 245, 245)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **signup**: {"color":"rgb(0, 0, 0)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(23, 23, 23)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}

### wheel

- shadcn: 240px down at 359,408.5; the block's page is 817px tall in 817px; block scroll 0,0 → 0,0
- RemixCN: 240px down at 384,488.59375; the block's page is 817px tall in 817px; block scroll 0,0 → 0,0; gallery page 6552px tall in 1024px, scroll 0,481 → 0,721

## gallery-tablet-dark

shadcn's gallery shows a static picture here (718×449), so this compares shadcn's live page at the frame's size, `frame-tablet-dark`.

RemixCN's frame measures 718×817 inside.

Focus order, the same on both: input#email[input] → a "Forgot your password?" → input#password[input] → button[button] "Login" → button[button] "Login with Google" → a "Sign up" → left the block.

### rest

- **page**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **column**: box: 167,195.38 384×426.25 | 167,210.38 384×396.25; height: 426.25px | 396.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **root**: box: 167,195.38 384×426.25 | 167,210.38 384×396.25; height: 426.25px | 396.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **card**: box: 167,195.38 384×426.25 | 167,210.38 384×396.25; height: 426.25px | 396.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; border-top: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-right: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-bottom: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-left: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 168,220.38 382×44 | 168,227.38 382×46; height: 44px | 46px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 192,220.38 334×16 | 184,227.38 350×22; width: 334px | 350px; height: 16px | 22px; font-weight: 600 | 500; line-height: 16px | 22px
- **description**: box: 192,244.38 334×20 | 184,253.38 350×20; width: 334px | 350px
- **content**: box: 168,288.38 382×308.25 | 168,289.38 382×300.25; height: 308.25px | 300.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px
- **form**: box: 192,288.38 334×308.25 | 184,289.38 350×300.25; width: 334px | 350px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **fieldGroup**: box: 192,288.38 334×308.25 | 184,289.38 350×300.25; width: 334px | 350px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **emailField**: box: 192,288.38 334×67.25 | 184,289.38 350×67.25; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px
- **emailLabel**: box: 192,288.38 334×19.25 | 184,289.38 350×19.25; width: 334px | 350px; transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 192,319.63 334×36 | 184,320.63 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 192,383.63 334×68 | 184,384.63 350×68; width: 334px | 350px; font-size: 16px | 14px; line-height: 24px | 20px
- **labelRow**: box: 192,383.63 334×20 | 184,384.63 350×20; width: 334px | 350px; gap: normal | normal 8px; font-size: 16px | 14px; line-height: 24px | 20px
- **passwordLabel**: box: 192,384 68×19.25 | 184,385 61.47×19.25; width: 68px | 61.4688px; transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 373,383.63 153×20 | 390.81,384.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 113px | 0px 0px 0px 137.344px
- **password**: box: 192,415.63 334×36 | 184,416.63 350×36; width: 334px | 350px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 192,479.63 334×117 | 184,480.63 350×109; width: 334px | 350px; height: 117px | 109px; font-size: 16px | 14px; line-height: 24px | 20px
- **login**: box: 192,479.63 334×36 | 184,480.63 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **google**: box: 192,527.63 334×36 | 184,524.63 350×32; width: 334px | 350px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **status**: only on RemixCN
- **signupText**: box: 192,575.63 334×21 | 184,568.63 350×21; width: 334px | 350px
- **signup**: box: 415,576.63 48×18 | 410.53,570.63 47.48×16

### emailFocus

Focus: input#email[input] | input#email[input].
- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### badEmail

Focus: input#email[input] | input#email[input].
- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### filled

Focus: input#password[input] | input#password[input].
- **password**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### validation

- emptySubmit, shadcn: message "Please fill out this field."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- emptySubmit, RemixCN: message "Please fill out this field."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, shadcn: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, RemixCN: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}

### activations

- **submitted**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus input#password[input]; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0; gallery scroll 0,481 → 0,481
- **pointerSubmit**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login"; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0; gallery scroll 0,481 → 0,481
- **forgotPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,481 → 0,481
- **forgotKeyboard**
  - shadcn: Enter on a "Forgot your password?"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Forgot your password?"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,481 → 0,481
- **signupPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,481 → 0,481
- **signupKeyboard**
  - shadcn: Enter on a "Sign up"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Sign up"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,481 → 0,481
- **google**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0; gallery scroll 0,481 → 0,481
- **googleKeyboard**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0; gallery scroll 0,481 → 0,481

### hover

- **forgot**: {"color":"rgb(250, 250, 250)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(250, 250, 250)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}
- **login**: {"color":"rgb(23, 23, 23)","background-color":"rgba(230, 230, 230, 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(23, 23, 23)","background-color":"rgba(229, 229, 229, 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **google**: {"color":"rgb(250, 250, 250)","background-color":"rgba(255, 255, 255, 0.07)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(250, 250, 250)","background-color":"rgba(116, 116, 116, 0.5)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **signup**: {"color":"rgb(229, 229, 229)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(229, 229, 229)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}

### wheel

- shadcn: 240px down at 359,408.5; the block's page is 817px tall in 817px; block scroll 0,0 → 0,0
- RemixCN: 240px down at 384,488.59375; the block's page is 817px tall in 817px; block scroll 0,0 → 0,0; gallery page 6552px tall in 1024px, scroll 0,481 → 0,721

## gallery-phone-light

shadcn's gallery shows a static picture here (340×213), so this compares shadcn's live page at the frame's size, `frame-phone-light`.

RemixCN's frame measures 340×673 inside.

Focus order, the same on both: input#email[input] → a "Forgot your password?" → input#password[input] → button[button] "Login" → button[button] "Login with Google" → a "Sign up" → left the block.

### rest

- **page**: color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **column**: box: 24,113.38 292×446.25 | 24,128.38 292×416.25; height: 446.25px | 416.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **root**: box: 24,113.38 292×446.25 | 24,128.38 292×416.25; height: 446.25px | 416.25px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **card**: box: 24,113.38 292×446.25 | 24,128.38 292×416.25; height: 446.25px | 416.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 25,138.38 290×64 | 25,145.38 290×66; height: 64px | 66px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 49,138.38 242×16 | 41,145.38 258×22; width: 242px | 258px; height: 16px | 22px; font-weight: 600 | 500; line-height: 16px | 22px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **description**: box: 49,162.38 242×40 | 41,171.38 258×40; width: 242px | 258px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **content**: box: 25,226.38 290×308.25 | 25,227.38 290×300.25; height: 308.25px | 300.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **form**: box: 49,226.38 242×308.25 | 41,227.38 258×300.25; width: 242px | 258px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **fieldGroup**: box: 49,226.38 242×308.25 | 41,227.38 258×300.25; width: 242px | 258px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailField**: box: 49,226.38 242×67.25 | 41,227.38 258×67.25; width: 242px | 258px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **emailLabel**: box: 49,226.38 242×19.25 | 41,227.38 258×19.25; width: 242px | 258px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 49,257.63 242×36 | 41,258.63 258×36; width: 242px | 258px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 49,321.63 242×68 | 41,322.63 258×68; width: 242px | 258px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **labelRow**: box: 49,321.63 242×20 | 41,322.63 258×20; width: 242px | 258px; gap: normal | normal 8px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **passwordLabel**: box: 49,322 68×19.25 | 41,323 61.47×19.25; width: 68px | 61.4688px; color: rgb(0, 0, 0) | rgb(10, 10, 10); transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 138,321.63 153×20 | 155.81,322.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 21px | 0px 0px 0px 45.3438px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **password**: box: 49,353.63 242×36 | 41,354.63 258×36; width: 242px | 258px; padding: 4px 12px | 4px 10px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-top: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-right: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-bottom: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-left: 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 49,417.63 242×117 | 41,418.63 258×109; width: 242px | 258px; height: 117px | 109px; font-size: 16px | 14px; line-height: 24px | 20px; color: rgb(0, 0, 0) | rgb(10, 10, 10)
- **login**: box: 49,417.63 242×36 | 41,418.63 258×32; width: 242px | 258px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgb(0, 0, 0) | rgb(23, 23, 23); border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **google**: box: 49,465.63 242×36 | 41,462.63 258×32; width: 242px | 258px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; color: rgb(0, 0, 0) | rgb(10, 10, 10); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **status**: only on RemixCN
- **signupText**: box: 49,513.63 242×21 | 41,506.63 258×21; width: 242px | 258px; color: rgb(115, 115, 115) | rgb(110, 111, 111)
- **signup**: box: 226,514.63 48×18 | 221.53,508.63 47.48×16; color: rgb(115, 115, 115) | rgb(110, 111, 111)

### emailFocus

Focus: input#email[input] | input#email[input].
- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### badEmail

Focus: input#email[input] | input#email[input].
- **email**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### filled

Focus: input#password[input] | input#password[input].
- **password**: border-top: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### validation

- emptySubmit, shadcn: message "Please fill out this field."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- emptySubmit, RemixCN: message "Please fill out this field."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, shadcn: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, RemixCN: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}

### activations

- **submitted**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus input#password[input]; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0; gallery scroll 0,478 → 0,478
- **pointerSubmit**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login"; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0; gallery scroll 0,478 → 0,478
- **forgotPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,478 → 0,478
- **forgotKeyboard**
  - shadcn: Enter on a "Forgot your password?"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Forgot your password?"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,478 → 0,478
- **signupPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,478 → 0,478
- **signupKeyboard**
  - shadcn: Enter on a "Sign up"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Sign up"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,478 → 0,478
- **google**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0; gallery scroll 0,478 → 0,478
- **googleKeyboard**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0; gallery scroll 0,478 → 0,478

### hover

- **forgot**: {"color":"rgb(0, 0, 0)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(10, 10, 10)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}
- **login**: {"color":"rgb(250, 250, 250)","background-color":"rgba(0, 0, 0, 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(250, 250, 250)","background-color":"rgba(22, 22, 22, 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **google**: {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(10, 10, 10)","background-color":"rgb(245, 245, 245)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **signup**: {"color":"rgb(0, 0, 0)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(23, 23, 23)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}

### wheel

- shadcn: 240px down at 170,336.5; the block's page is 673px tall in 673px; block scroll 0,0 → 0,0
- RemixCN: 240px down at 195,416.59375; the block's page is 673px tall in 673px; block scroll 0,0 → 0,0; gallery page 6326px tall in 844px, scroll 0,478 → 0,718

## gallery-phone-dark

shadcn's gallery shows a static picture here (340×213), so this compares shadcn's live page at the frame's size, `frame-phone-dark`.

RemixCN's frame measures 340×673 inside.

Focus order, the same on both: input#email[input] → a "Forgot your password?" → input#password[input] → button[button] "Login" → button[button] "Login with Google" → a "Sign up" → left the block.

### rest

- **page**: color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **column**: box: 24,113.38 292×446.25 | 24,128.38 292×416.25; height: 446.25px | 416.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **root**: box: 24,113.38 292×446.25 | 24,128.38 292×416.25; height: 446.25px | 416.25px; color: rgb(255, 255, 255) | rgb(250, 250, 250)
- **card**: box: 24,113.38 292×446.25 | 24,128.38 292×416.25; height: 446.25px | 416.25px; padding: 24px 0px | 16px 0px; gap: 24px | 16px; font-size: 16px | 14px; line-height: 24px | 20px; border-top: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-right: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-bottom: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); border-left: 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1); box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none
- **header**: box: 25,138.38 290×64 | 25,145.38 290×66; height: 64px | 66px; padding: 0px 24px | 0px 16px; gap: 8px | 4px; align-items: flex-start | start; font-size: 16px | 14px; line-height: 24px | 20px; border-radius: 0px | 14px 14px 0px 0px
- **title**: tag: div | h1; box: 49,138.38 242×16 | 41,145.38 258×22; width: 242px | 258px; height: 16px | 22px; font-weight: 600 | 500; line-height: 16px | 22px
- **description**: box: 49,162.38 242×40 | 41,171.38 258×40; width: 242px | 258px
- **content**: box: 25,226.38 290×308.25 | 25,227.38 290×300.25; height: 308.25px | 300.25px; padding: 0px 24px | 0px 16px; font-size: 16px | 14px; line-height: 24px | 20px
- **form**: box: 49,226.38 242×308.25 | 41,227.38 258×300.25; width: 242px | 258px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **fieldGroup**: box: 49,226.38 242×308.25 | 41,227.38 258×300.25; width: 242px | 258px; height: 308.25px | 300.25px; font-size: 16px | 14px; line-height: 24px | 20px
- **emailField**: box: 49,226.38 242×67.25 | 41,227.38 258×67.25; width: 242px | 258px; font-size: 16px | 14px; line-height: 24px | 20px
- **emailLabel**: box: 49,226.38 242×19.25 | 41,227.38 258×19.25; width: 242px | 258px; transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **email**: box: 49,257.63 242×36 | 41,258.63 258×36; width: 242px | 258px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **passwordField**: box: 49,321.63 242×68 | 41,322.63 258×68; width: 242px | 258px; font-size: 16px | 14px; line-height: 24px | 20px
- **labelRow**: box: 49,321.63 242×20 | 41,322.63 258×20; width: 242px | 258px; gap: normal | normal 8px; font-size: 16px | 14px; line-height: 24px | 20px
- **passwordLabel**: box: 49,322 68×19.25 | 41,323 61.47×19.25; width: 68px | 61.4688px; transition-property: all | background-color, border-color; transition-duration: 0s | 0.1s; transition-timing-function: ease | cubic-bezier(0, 0, 0.2, 1)
- **forgot**: box: 138,321.63 153×20 | 155.81,322.63 143.19×20; width: 153px | 143.188px; margin: 0px 0px 0px 21px | 0px 0px 0px 45.3438px
- **password**: box: 49,353.63 242×36 | 41,354.63 258×36; width: 242px | 258px; padding: 4px 12px | 4px 10px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; transition-property: color, box-shadow | color, border-color, box-shadow; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **actionsField**: box: 49,417.63 242×117 | 41,418.63 258×109; width: 242px | 258px; height: 117px | 109px; font-size: 16px | 14px; line-height: 24px | 20px
- **login**: box: 49,417.63 242×36 | 41,418.63 258×32; width: 242px | 258px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; border-top: none | 1px solid transparent; border-right: none | 1px solid transparent; border-bottom: none | 1px solid transparent; border-left: none | 1px solid transparent; border-radius: 8px | 10px; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **google**: box: 49,465.63 242×36 | 41,462.63 258×32; width: 242px | 258px; height: 36px | 32px; padding: 8px 16px | 4px 10px; gap: 8px | 6px; background-color: rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3); border-top: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-right: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-bottom: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-left: 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115); border-radius: 8px | 10px; box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none; cursor: default | pointer; transition-property: all | color, background-color, border-color, box-shadow, opacity, transform; transition-duration: 0.15s | 0.1s; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1)
- **status**: only on RemixCN
- **signupText**: box: 49,513.63 242×21 | 41,506.63 258×21; width: 242px | 258px
- **signup**: box: 226,514.63 48×18 | 221.53,508.63 47.48×16

### emailFocus

Focus: input#email[input] | input#email[input].
- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### badEmail

Focus: input#email[input] | input#email[input].
- **email**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### filled

Focus: input#password[input] | input#password[input].
- **password**: box-shadow: transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, transparent 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; outline: none | rgb(115, 115, 115) solid 2px; outline-offset: 0px | 2px

### validation

- emptySubmit, shadcn: message "Please fill out this field."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- emptySubmit, RemixCN: message "Please fill out this field."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, shadcn: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /view/new-york-v4/login-01; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}
- badEmail, RemixCN: message "Please include an '@' in the email address. 'ada' is missing an '@'."; focus input#email[input]; URL /blocks/view/login-01/; validity {"email":{"valid":false,"valueMissing":false,"typeMismatch":true,"ariaInvalid":null,"matchesInvalid":true},"password":{"valid":false,"valueMissing":true,"typeMismatch":false,"ariaInvalid":null,"matchesInvalid":true}}

### activations

- **submitted**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus input#password[input]; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0; gallery scroll 0,478 → 0,478
- **pointerSubmit**
  - shadcn: the document reloaded; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; GET /view/new-york-v4/login-01? (main, navigation); focus body; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login"; fields "ada@example.com", password 13 characters; status "Demo: nothing was sent. Your app would sign in ada@example.com here."; block scroll 0,0 → 0,0; gallery scroll 0,478 → 0,478
- **forgotPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,478 → 0,478
- **forgotKeyboard**
  - shadcn: Enter on a "Forgot your password?"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Forgot your password?"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Forgot your password?"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,478 → 0,478
- **signupPointer**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,478 → 0,478
- **signupKeyboard**
  - shadcn: Enter on a "Sign up"; same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: Enter on a "Sign up"; same document; URL /blocks/view/login-01/ → /blocks/view/login-01/#; no request; focus a "Sign up"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0; gallery scroll 0,478 → 0,478
- **google**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0; gallery scroll 0,478 → 0,478
- **googleKeyboard**
  - shadcn: same document; URL /view/new-york-v4/login-01 → /view/new-york-v4/login-01; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status none; block scroll 0,0 → 0,0
  - RemixCN: same document; URL /blocks/view/login-01/ → /blocks/view/login-01/; no request; focus button[button] "Login with Google"; fields "", password 0 characters; status "Demo: nothing was sent. Your app would continue with Google here."; block scroll 0,0 → 0,0; gallery scroll 0,478 → 0,478

### hover

- **forgot**: {"color":"rgb(250, 250, 250)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(250, 250, 250)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}
- **login**: {"color":"rgb(23, 23, 23)","background-color":"rgba(230, 230, 230, 0.9)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(23, 23, 23)","background-color":"rgba(229, 229, 229, 0.8)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **google**: {"color":"rgb(250, 250, 250)","background-color":"rgba(255, 255, 255, 0.07)","text-decoration-line":"none","cursor":"default","opacity":"1"} | {"color":"rgb(250, 250, 250)","background-color":"rgba(116, 116, 116, 0.5)","text-decoration-line":"none","cursor":"pointer","opacity":"1"}
- **signup**: {"color":"rgb(229, 229, 229)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"} | {"color":"rgb(229, 229, 229)","background-color":"transparent","text-decoration-line":"underline","cursor":"pointer","opacity":"1"}

### wheel

- shadcn: 240px down at 170,336.5; the block's page is 673px tall in 673px; block scroll 0,0 → 0,0
- RemixCN: 240px down at 195,416.59375; the block's page is 673px tall in 673px; block scroll 0,0 → 0,0; gallery page 6326px tall in 844px, scroll 0,478 → 0,718
