# Signup 03 capture summary

Generated from [capture.json](capture.json). shadcn is shadcn, New York v4; before is RemixCN before, d774fab; after is RemixCN after, 6a3b4ac. Browser: Chromium 156.0.8078.4. Colors are the bytes Chromium paints. In the gallery at 768 and 390, shadcn's values come from its live page at RemixCN's measured frame size, since its gallery shows a picture there.

## gallery-desktop-dark

RemixCN frame: 1186×930 inside, at 41,130 1186×930 in the window. shadcn: 1186×930 at 41,209 1186×930.

**Focus order, the same on both:** a "Acme Inc." → input[text] "Full Name" → input[email] "Email" → input[password] "Password" → input[password] "Confirm Password" → button[submit] "Create Account" → a "Sign in" → a "Terms of Service" → a "Privacy Policy" → (left the block)

### Behavior

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| logoFocus | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2547 | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2623 |
| nameFocus | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2547 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2623 |
| emptySubmit | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2547 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2623 |
| badEmail | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2547 | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2623 |
| shortPassword | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2547 | focus input[password] "Password" · sent nothing · password: Please lengthen this text to 8 characters or more (you are currently using 5 characters).; confirm-password: Please lengthen this text to 8 characters or more (you are currently using 5 characters). · scroll 0, gallery page 2623 |
| mismatch | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2547 | focus input[password] "Confirm Password" · sent nothing · confirm-password: Passwords don't match. · scroll 0, gallery page 2623 |
| filled | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0, gallery page 2547 | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0, gallery page 2623 |
| submitted | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2547 | focus input[password] "Confirm Password" · sent nothing · status "Demo: nothing was sent. Your app would create an account for ada@example.com here." · every field valid · scroll 0, gallery page 2623 |
| hoverSubmit | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2963 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2623 |
| hoverSignIn | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 3003 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2632 |
| submitFocus | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0, gallery page 2963 | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0, gallery page 2623 |
| scrolled | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2547 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2863 |

### Values that differ, shadcn → after

#### rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| page | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| page | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| column | box | 401,149.13 384×631.75 | 401,165.13 384×599.75 |
| column | height | 631.75px | 599.75px |
| column | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| column | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| brand | box | 541,149.13 104×24 | 541.42,165.13 103.14×24 |
| brand | width | 104px | 103.141px |
| brand | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| brand | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| logo | tag | div | span |
| logo | box | 541,149.13 24×24 | 541.42,165.13 24×24 |
| logo | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| logoIcon | box | 545,153.13 16×16 | 545.42,169.13 16×16 |
| logoIcon | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | box | 401,197.13 384×583.75 | 401,213.13 384×551.75 |
| root | height | 583.75px | 551.75px |
| root | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| card | box | 401,197.13 384×517.75 | 401,213.13 384×485.75 |
| card | height | 517.75px | 485.75px |
| card | padding | 24px 0px | 16px 0px |
| card | gap | 24px | 16px |
| card | row-gap | 24px | 16px |
| card | column-gap | 24px | 16px |
| card | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card | font-size | 16px | 14px |
| card | line-height | 24px | 20px |
| card | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | box-shadow | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none |
| header | box | 402,222.13 382×56 | 402,230.13 382×52 |
| header | height | 56px | 52px |
| header | padding | 0px 24px | 0px 16px |
| header | gap | 8px | 4px |
| header | row-gap | 8px | 4px |
| header | column-gap | 8px | 4px |
| header | align-items | flex-start | start |
| header | grid-template-columns | 334px | 350px |
| header | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| header | font-size | 16px | 14px |
| header | line-height | 24px | 20px |
| header | border-radius | 0px | 14px 14px 0px 0px |
| title | tag | div | h1 |
| title | box | 426,222.13 334×28 | 418,230.13 350×28 |
| title | width | 334px | 350px |
| title | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| title | font-weight | 600 | 500 |
| description | box | 426,258.13 334×20 | 418,262.13 350×20 |
| description | width | 334px | 350px |
| description | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| content | box | 402,302.13 382×387.75 | 402,298.13 382×383.75 |
| content | height | 387.75px | 383.75px |
| content | padding | 0px 24px | 0px 16px |
| content | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| content | font-size | 16px | 14px |
| content | line-height | 24px | 20px |
| form | box | 426,302.13 334×387.75 | 418,298.13 350×383.75 |
| form | width | 334px | 350px |
| form | height | 387.75px | 383.75px |
| form | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| form | font-size | 16px | 14px |
| form | line-height | 24px | 20px |
| fieldGroup | box | 426,302.13 334×387.75 | 418,298.13 350×383.75 |
| fieldGroup | width | 334px | 350px |
| fieldGroup | height | 387.75px | 383.75px |
| fieldGroup | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| fieldGroup | font-size | 16px | 14px |
| fieldGroup | line-height | 24px | 20px |
| nameField | box | 426,302.13 334×67.25 | 418,298.13 350×67.25 |
| nameField | width | 334px | 350px |
| nameField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameField | font-size | 16px | 14px |
| nameField | line-height | 24px | 20px |
| nameLabel | box | 426,302.13 334×19.25 | 418,298.13 350×19.25 |
| nameLabel | width | 334px | 350px |
| nameLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| name | box | 426,333.38 334×36 | 418,329.38 350×36 |
| name | width | 334px | 350px |
| name | padding | 4px 12px | 4px 10px |
| name | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| name | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| name | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-radius | 8px | 10px |
| name | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| emailField | box | 426,397.38 334×67.25 | 418,393.38 350×67.25 |
| emailField | width | 334px | 350px |
| emailField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailField | font-size | 16px | 14px |
| emailField | line-height | 24px | 20px |
| emailLabel | box | 426,397.38 334×19.25 | 418,393.38 350×19.25 |
| emailLabel | width | 334px | 350px |
| emailLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| email | box | 426,428.63 334×36 | 418,424.63 350×36 |
| email | width | 334px | 350px |
| email | padding | 4px 12px | 4px 10px |
| email | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| email | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| email | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-radius | 8px | 10px |
| email | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordBlock | box | 426,492.63 334×100.25 | 418,488.63 350×100.25 |
| passwordBlock | width | 334px | 350px |
| passwordBlock | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordBlock | font-size | 16px | 14px |
| passwordBlock | line-height | 24px | 20px |
| passwordRow | box | 426,492.63 334×67.25 | 418,488.63 350×67.25 |
| passwordRow | width | 334px | 350px |
| passwordRow | grid-template-columns | 159px 159px | 167px 167px |
| passwordRow | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordRow | font-size | 16px | 14px |
| passwordRow | line-height | 24px | 20px |
| passwordField | box | 426,492.63 159×67.25 | 418,488.63 167×67.25 |
| passwordField | width | 159px | 167px |
| passwordField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordField | font-size | 16px | 14px |
| passwordField | line-height | 24px | 20px |
| passwordLabel | box | 426,492.63 159×19.25 | 418,488.63 167×19.25 |
| passwordLabel | width | 159px | 167px |
| passwordLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| password | box | 426,523.88 159×36 | 418,519.88 167×36 |
| password | width | 159px | 167px |
| password | padding | 4px 12px | 4px 10px |
| password | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| password | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| password | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-radius | 8px | 10px |
| password | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirmField | box | 601,492.63 159×67.25 | 601,488.63 167×67.25 |
| confirmField | width | 159px | 167px |
| confirmField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmField | font-size | 16px | 14px |
| confirmField | line-height | 24px | 20px |
| confirmLabel | box | 601,492.63 159×19.25 | 601,488.63 167×19.25 |
| confirmLabel | width | 159px | 167px |
| confirmLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirm | box | 601,523.88 159×36 | 601,519.88 167×36 |
| confirm | width | 159px | 167px |
| confirm | padding | 4px 12px | 4px 10px |
| confirm | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirm | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| confirm | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-radius | 8px | 10px |
| confirm | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordHelp | box | 426,571.88 334×21 | 418,567.88 350×21 |
| passwordHelp | width | 334px | 350px |
| passwordHelp | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submitField | box | 426,620.88 334×69 | 418,616.88 350×65 |
| submitField | width | 334px | 350px |
| submitField | height | 69px | 65px |
| submitField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submitField | font-size | 16px | 14px |
| submitField | line-height | 24px | 20px |
| submit | box | 426,620.88 334×36 | 418,616.88 350×32 |
| submit | width | 334px | 350px |
| submit | height | 36px | 32px |
| submit | padding | 8px 16px | 4px 10px |
| submit | gap | 8px | 6px |
| submit | row-gap | 8px | 6px |
| submit | column-gap | 8px | 6px |
| submit | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submit | text-wrap | nowrap | wrap |
| submit | border-top | none | 1px solid transparent |
| submit | border-right | none | 1px solid transparent |
| submit | border-bottom | none | 1px solid transparent |
| submit | border-left | none | 1px solid transparent |
| submit | border-radius | 8px | 10px |
| submit | cursor | default | pointer |
| submit | transition | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1) |
| status | (part) | absent | present |
| signInLine | box | 426,668.88 334×21 | 418,660.88 350×21 |
| signInLine | width | 334px | 350px |
| signInLine | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLine | text-wrap | wrap | balance |
| signInLink | box | 658,669.88 43×18 | 654.48,662.88 42.81×16 |
| signInLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLink | text-wrap | wrap | balance |
| terms | box | 401,738.88 384×42 | 401,722.88 384×42 |
| terms | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| termsLink | box | 505,739.88 241×39 | 509.09,724.88 228.91×37 |
| termsLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| privacyLink | box | 586,760.88 92×18 | 586.92,745.88 86.09×16 |
| privacyLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |

#### logoFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| brand | outline | rgba(116, 116, 116, 0.5) auto 1px | rgb(115, 115, 115) solid 2px |
| brand | outline-offset | 1px | 2px |

#### nameFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### emptySubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### badEmail, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| email | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| email | outline | none | rgb(115, 115, 115) solid 2px |
| email | outline-offset | - | 2px |

#### shortPassword, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| password | outline | none | rgb(115, 115, 115) solid 2px |
| password | outline-offset | - | 2px |

#### mismatch, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### filled, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### submitted, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| column | box | 401,149.13 384×631.75 | 401,139.13 384×651.75 |
| column | height | 631.75px | 651.75px |
| brand | box | 541,149.13 104×24 | 541.42,139.13 103.14×24 |
| logo | box | 541,149.13 24×24 | 541.42,139.13 24×24 |
| logoIcon | box | 545,153.13 16×16 | 545.42,143.13 16×16 |
| root | box | 401,197.13 384×583.75 | 401,187.13 384×603.75 |
| root | height | 583.75px | 603.75px |
| card | box | 401,197.13 384×517.75 | 401,187.13 384×537.75 |
| card | height | 517.75px | 537.75px |
| header | box | 402,222.13 382×56 | 402,204.13 382×52 |
| title | box | 426,222.13 334×28 | 418,204.13 350×28 |
| description | box | 426,258.13 334×20 | 418,236.13 350×20 |
| content | box | 402,302.13 382×387.75 | 402,272.13 382×435.75 |
| content | height | 387.75px | 435.75px |
| form | box | 426,302.13 334×387.75 | 418,272.13 350×435.75 |
| form | height | 387.75px | 435.75px |
| fieldGroup | box | 426,302.13 334×387.75 | 418,272.13 350×435.75 |
| fieldGroup | height | 387.75px | 435.75px |
| nameField | box | 426,302.13 334×67.25 | 418,272.13 350×67.25 |
| nameLabel | box | 426,302.13 334×19.25 | 418,272.13 350×19.25 |
| name | box | 426,333.38 334×36 | 418,303.38 350×36 |
| emailField | box | 426,397.38 334×67.25 | 418,367.38 350×67.25 |
| emailLabel | box | 426,397.38 334×19.25 | 418,367.38 350×19.25 |
| email | box | 426,428.63 334×36 | 418,398.63 350×36 |
| passwordBlock | box | 426,492.63 334×100.25 | 418,462.63 350×100.25 |
| passwordRow | box | 426,492.63 334×67.25 | 418,462.63 350×67.25 |
| passwordField | box | 426,492.63 159×67.25 | 418,462.63 167×67.25 |
| passwordLabel | box | 426,492.63 159×19.25 | 418,462.63 167×19.25 |
| password | box | 426,523.88 159×36 | 418,493.88 167×36 |
| confirmField | box | 601,492.63 159×67.25 | 601,462.63 167×67.25 |
| confirmLabel | box | 601,492.63 159×19.25 | 601,462.63 167×19.25 |
| confirm | box | 601,523.88 159×36 | 601,493.88 167×36 |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |
| passwordHelp | box | 426,571.88 334×21 | 418,541.88 350×21 |
| submitField | box | 426,620.88 334×69 | 418,590.88 350×117 |
| submitField | height | 69px | 117px |
| submit | box | 426,620.88 334×36 | 418,590.88 350×32 |
| signInLine | box | 426,668.88 334×21 | 418,686.88 350×21 |
| signInLink | box | 658,669.88 43×18 | 654.48,688.88 42.81×16 |
| terms | box | 401,738.88 384×42 | 401,748.88 384×42 |
| termsLink | box | 505,739.88 241×39 | 509.09,750.88 228.91×37 |
| privacyLink | box | 586,760.88 92×18 | 586.92,771.88 86.09×16 |

#### hoverSubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | background-color | rgba(230, 230, 230, 0.9) | rgba(229, 229, 229, 0.8) |

#### submitFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none |
| submit | outline | none | rgb(115, 115, 115) solid 2px |
| submit | outline-offset | - | 2px |

## gallery-desktop-light

RemixCN frame: 1186×930 inside, at 41,130 1186×930 in the window. shadcn: 1186×930 at 41,209 1186×930.

**Focus order, the same on both:** a "Acme Inc." → input[text] "Full Name" → input[email] "Email" → input[password] "Password" → input[password] "Confirm Password" → button[submit] "Create Account" → a "Sign in" → a "Terms of Service" → a "Privacy Policy" → (left the block)

### Behavior

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| logoFocus | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2547 | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2623 |
| nameFocus | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2547 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2623 |
| emptySubmit | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2547 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2623 |
| badEmail | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2547 | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2623 |
| shortPassword | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2547 | focus input[password] "Password" · sent nothing · password: Please lengthen this text to 8 characters or more (you are currently using 5 characters).; confirm-password: Please lengthen this text to 8 characters or more (you are currently using 5 characters). · scroll 0, gallery page 2623 |
| mismatch | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2547 | focus input[password] "Confirm Password" · sent nothing · confirm-password: Passwords don't match. · scroll 0, gallery page 2623 |
| filled | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0, gallery page 2547 | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0, gallery page 2623 |
| submitted | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2547 | focus input[password] "Confirm Password" · sent nothing · status "Demo: nothing was sent. Your app would create an account for ada@example.com here." · every field valid · scroll 0, gallery page 2623 |
| hoverSubmit | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2963 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2623 |
| hoverSignIn | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 3003 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2632 |
| submitFocus | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0, gallery page 2963 | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0, gallery page 2623 |
| scrolled | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2547 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2863 |

### Values that differ, shadcn → after

#### rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| page | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| page | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| column | box | 401,149.13 384×631.75 | 401,165.13 384×599.75 |
| column | height | 631.75px | 599.75px |
| column | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| column | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| brand | box | 541,149.13 104×24 | 541.42,165.13 103.14×24 |
| brand | width | 104px | 103.141px |
| brand | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| logo | tag | div | span |
| logo | box | 541,149.13 24×24 | 541.42,165.13 24×24 |
| logo | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| logo | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) |
| logoIcon | box | 545,153.13 16×16 | 545.42,169.13 16×16 |
| logoIcon | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | box | 401,197.13 384×583.75 | 401,213.13 384×551.75 |
| root | height | 583.75px | 551.75px |
| root | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| card | box | 401,197.13 384×517.75 | 401,213.13 384×485.75 |
| card | height | 517.75px | 485.75px |
| card | padding | 24px 0px | 16px 0px |
| card | gap | 24px | 16px |
| card | row-gap | 24px | 16px |
| card | column-gap | 24px | 16px |
| card | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card | font-size | 16px | 14px |
| card | line-height | 24px | 20px |
| card | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| card | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | box-shadow | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none |
| header | box | 402,222.13 382×56 | 402,230.13 382×52 |
| header | height | 56px | 52px |
| header | padding | 0px 24px | 0px 16px |
| header | gap | 8px | 4px |
| header | row-gap | 8px | 4px |
| header | column-gap | 8px | 4px |
| header | align-items | flex-start | start |
| header | grid-template-columns | 334px | 350px |
| header | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| header | font-size | 16px | 14px |
| header | line-height | 24px | 20px |
| header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| header | border-radius | 0px | 14px 14px 0px 0px |
| title | tag | div | h1 |
| title | box | 426,222.13 334×28 | 418,230.13 350×28 |
| title | width | 334px | 350px |
| title | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| title | font-weight | 600 | 500 |
| title | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| description | box | 426,258.13 334×20 | 418,262.13 350×20 |
| description | width | 334px | 350px |
| description | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| description | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| content | box | 402,302.13 382×387.75 | 402,298.13 382×383.75 |
| content | height | 387.75px | 383.75px |
| content | padding | 0px 24px | 0px 16px |
| content | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| content | font-size | 16px | 14px |
| content | line-height | 24px | 20px |
| content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| form | box | 426,302.13 334×387.75 | 418,298.13 350×383.75 |
| form | width | 334px | 350px |
| form | height | 387.75px | 383.75px |
| form | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| form | font-size | 16px | 14px |
| form | line-height | 24px | 20px |
| form | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| fieldGroup | box | 426,302.13 334×387.75 | 418,298.13 350×383.75 |
| fieldGroup | width | 334px | 350px |
| fieldGroup | height | 387.75px | 383.75px |
| fieldGroup | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| fieldGroup | font-size | 16px | 14px |
| fieldGroup | line-height | 24px | 20px |
| fieldGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| nameField | box | 426,302.13 334×67.25 | 418,298.13 350×67.25 |
| nameField | width | 334px | 350px |
| nameField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameField | font-size | 16px | 14px |
| nameField | line-height | 24px | 20px |
| nameField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| nameLabel | box | 426,302.13 334×19.25 | 418,298.13 350×19.25 |
| nameLabel | width | 334px | 350px |
| nameLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| nameLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| name | box | 426,333.38 334×36 | 418,329.38 350×36 |
| name | width | 334px | 350px |
| name | padding | 4px 12px | 4px 10px |
| name | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| name | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| name | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-radius | 8px | 10px |
| name | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| emailField | box | 426,397.38 334×67.25 | 418,393.38 350×67.25 |
| emailField | width | 334px | 350px |
| emailField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailField | font-size | 16px | 14px |
| emailField | line-height | 24px | 20px |
| emailField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| emailLabel | box | 426,397.38 334×19.25 | 418,393.38 350×19.25 |
| emailLabel | width | 334px | 350px |
| emailLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| emailLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| email | box | 426,428.63 334×36 | 418,424.63 350×36 |
| email | width | 334px | 350px |
| email | padding | 4px 12px | 4px 10px |
| email | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| email | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| email | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-radius | 8px | 10px |
| email | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordBlock | box | 426,492.63 334×100.25 | 418,488.63 350×100.25 |
| passwordBlock | width | 334px | 350px |
| passwordBlock | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordBlock | font-size | 16px | 14px |
| passwordBlock | line-height | 24px | 20px |
| passwordBlock | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordRow | box | 426,492.63 334×67.25 | 418,488.63 350×67.25 |
| passwordRow | width | 334px | 350px |
| passwordRow | grid-template-columns | 159px 159px | 167px 167px |
| passwordRow | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordRow | font-size | 16px | 14px |
| passwordRow | line-height | 24px | 20px |
| passwordRow | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordField | box | 426,492.63 159×67.25 | 418,488.63 167×67.25 |
| passwordField | width | 159px | 167px |
| passwordField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordField | font-size | 16px | 14px |
| passwordField | line-height | 24px | 20px |
| passwordField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordLabel | box | 426,492.63 159×19.25 | 418,488.63 167×19.25 |
| passwordLabel | width | 159px | 167px |
| passwordLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| password | box | 426,523.88 159×36 | 418,519.88 167×36 |
| password | width | 159px | 167px |
| password | padding | 4px 12px | 4px 10px |
| password | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| password | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| password | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-radius | 8px | 10px |
| password | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirmField | box | 601,492.63 159×67.25 | 601,488.63 167×67.25 |
| confirmField | width | 159px | 167px |
| confirmField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmField | font-size | 16px | 14px |
| confirmField | line-height | 24px | 20px |
| confirmField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| confirmLabel | box | 601,492.63 159×19.25 | 601,488.63 167×19.25 |
| confirmLabel | width | 159px | 167px |
| confirmLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| confirmLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirm | box | 601,523.88 159×36 | 601,519.88 167×36 |
| confirm | width | 159px | 167px |
| confirm | padding | 4px 12px | 4px 10px |
| confirm | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| confirm | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-radius | 8px | 10px |
| confirm | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordHelp | box | 426,571.88 334×21 | 418,567.88 350×21 |
| passwordHelp | width | 334px | 350px |
| passwordHelp | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordHelp | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| submitField | box | 426,620.88 334×69 | 418,616.88 350×65 |
| submitField | width | 334px | 350px |
| submitField | height | 69px | 65px |
| submitField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submitField | font-size | 16px | 14px |
| submitField | line-height | 24px | 20px |
| submitField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| submit | box | 426,620.88 334×36 | 418,616.88 350×32 |
| submit | width | 334px | 350px |
| submit | height | 36px | 32px |
| submit | padding | 8px 16px | 4px 10px |
| submit | gap | 8px | 6px |
| submit | row-gap | 8px | 6px |
| submit | column-gap | 8px | 6px |
| submit | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submit | text-wrap | nowrap | wrap |
| submit | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) |
| submit | border-top | none | 1px solid transparent |
| submit | border-right | none | 1px solid transparent |
| submit | border-bottom | none | 1px solid transparent |
| submit | border-left | none | 1px solid transparent |
| submit | border-radius | 8px | 10px |
| submit | cursor | default | pointer |
| submit | transition | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1) |
| status | (part) | absent | present |
| signInLine | box | 426,668.88 334×21 | 418,660.88 350×21 |
| signInLine | width | 334px | 350px |
| signInLine | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLine | text-wrap | wrap | balance |
| signInLine | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| signInLink | box | 658,669.88 43×18 | 654.48,662.88 42.81×16 |
| signInLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLink | text-wrap | wrap | balance |
| signInLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| terms | box | 401,738.88 384×42 | 401,722.88 384×42 |
| terms | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| terms | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| termsLink | box | 505,739.88 241×39 | 509.09,724.88 228.91×37 |
| termsLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| termsLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| privacyLink | box | 586,760.88 92×18 | 586.92,745.88 86.09×16 |
| privacyLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| privacyLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |

#### logoFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| brand | outline | rgba(161, 161, 161, 0.5) auto 1px | rgb(115, 115, 115) solid 2px |
| brand | outline-offset | 1px | 2px |

#### nameFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### emptySubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### badEmail, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| email | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| email | outline | none | rgb(115, 115, 115) solid 2px |
| email | outline-offset | - | 2px |

#### shortPassword, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| password | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | outline | none | rgb(115, 115, 115) solid 2px |
| password | outline-offset | - | 2px |

#### mismatch, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### filled, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### submitted, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| column | box | 401,149.13 384×631.75 | 401,139.13 384×651.75 |
| column | height | 631.75px | 651.75px |
| brand | box | 541,149.13 104×24 | 541.42,139.13 103.14×24 |
| logo | box | 541,149.13 24×24 | 541.42,139.13 24×24 |
| logoIcon | box | 545,153.13 16×16 | 545.42,143.13 16×16 |
| root | box | 401,197.13 384×583.75 | 401,187.13 384×603.75 |
| root | height | 583.75px | 603.75px |
| card | box | 401,197.13 384×517.75 | 401,187.13 384×537.75 |
| card | height | 517.75px | 537.75px |
| header | box | 402,222.13 382×56 | 402,204.13 382×52 |
| title | box | 426,222.13 334×28 | 418,204.13 350×28 |
| description | box | 426,258.13 334×20 | 418,236.13 350×20 |
| content | box | 402,302.13 382×387.75 | 402,272.13 382×435.75 |
| content | height | 387.75px | 435.75px |
| form | box | 426,302.13 334×387.75 | 418,272.13 350×435.75 |
| form | height | 387.75px | 435.75px |
| fieldGroup | box | 426,302.13 334×387.75 | 418,272.13 350×435.75 |
| fieldGroup | height | 387.75px | 435.75px |
| nameField | box | 426,302.13 334×67.25 | 418,272.13 350×67.25 |
| nameLabel | box | 426,302.13 334×19.25 | 418,272.13 350×19.25 |
| name | box | 426,333.38 334×36 | 418,303.38 350×36 |
| emailField | box | 426,397.38 334×67.25 | 418,367.38 350×67.25 |
| emailLabel | box | 426,397.38 334×19.25 | 418,367.38 350×19.25 |
| email | box | 426,428.63 334×36 | 418,398.63 350×36 |
| passwordBlock | box | 426,492.63 334×100.25 | 418,462.63 350×100.25 |
| passwordRow | box | 426,492.63 334×67.25 | 418,462.63 350×67.25 |
| passwordField | box | 426,492.63 159×67.25 | 418,462.63 167×67.25 |
| passwordLabel | box | 426,492.63 159×19.25 | 418,462.63 167×19.25 |
| password | box | 426,523.88 159×36 | 418,493.88 167×36 |
| confirmField | box | 601,492.63 159×67.25 | 601,462.63 167×67.25 |
| confirmLabel | box | 601,492.63 159×19.25 | 601,462.63 167×19.25 |
| confirm | box | 601,523.88 159×36 | 601,493.88 167×36 |
| confirm | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |
| passwordHelp | box | 426,571.88 334×21 | 418,541.88 350×21 |
| submitField | box | 426,620.88 334×69 | 418,590.88 350×117 |
| submitField | height | 69px | 117px |
| submit | box | 426,620.88 334×36 | 418,590.88 350×32 |
| signInLine | box | 426,668.88 334×21 | 418,686.88 350×21 |
| signInLink | box | 658,669.88 43×18 | 654.48,688.88 42.81×16 |
| terms | box | 401,738.88 384×42 | 401,748.88 384×42 |
| termsLink | box | 505,739.88 241×39 | 509.09,750.88 228.91×37 |
| privacyLink | box | 586,760.88 92×18 | 586.92,771.88 86.09×16 |

#### hoverSubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | background-color | rgba(0, 0, 0, 0.9) | rgba(22, 22, 22, 0.8) |

#### hoverSignIn, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| signInLink | color | rgb(0, 0, 0) | rgb(23, 23, 23) |

#### submitFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none |
| submit | outline | none | rgb(115, 115, 115) solid 2px |
| submit | outline-offset | - | 2px |

## gallery-phone-dark

RemixCN frame: 340×673 inside, at 25,202 340×673 in the window. shadcn: live page at 340×673; its gallery shows /r/styles/new-york/signup-03-dark.png 340×213, broken: it never loads.

**Focus order, the same on both:** a "Acme Inc." → input[text] "Full Name" → input[email] "Email" → input[password] "Password" → input[password] "Confirm Password" → button[submit] "Create Account" → a "Sign in" → a "Terms of Service" → a "Privacy Policy" → (left the block)

### Behavior

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| logoFocus | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2042 |
| nameFocus | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2042 |
| emptySubmit | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2042 |
| badEmail | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2042 |
| shortPassword | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Password" · sent nothing · password: Please lengthen this text to 8 characters or more (you are currently using 5 characters).; confirm-password: Please lengthen this text to 8 characters or more (you are currently using 5 characters). · scroll 0, gallery page 2042 |
| mismatch | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · confirm-password: Passwords don't match. · scroll 0, gallery page 2042 |
| filled | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0 | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0, gallery page 2042 |
| submitted | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · status "Demo: nothing was sent. Your app would create an account for ada@example.com here." · every field valid · scroll 0, gallery page 2042 |
| hoverSubmit | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2042 |
| hoverSignIn | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2042 |
| submitFocus | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0 | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0, gallery page 2042 |
| scrolled | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 67 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2282 |

### Values that differ, shadcn → after

#### rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| page | box | 0,0 340×740 | 0,0 340×673 |
| page | height | 740px | 673px |
| page | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| page | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| column | box | 24,24 292×692 | 24,26.63 292×619.75 |
| column | height | 692px | 619.75px |
| column | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| column | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| brand | box | 118,24 104×24 | 118.42,26.63 103.14×24 |
| brand | width | 104px | 103.141px |
| brand | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| brand | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| logo | tag | div | span |
| logo | box | 118,24 24×24 | 118.42,26.63 24×24 |
| logo | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| logoIcon | box | 122,28 16×16 | 122.42,30.63 16×16 |
| logoIcon | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | box | 24,72 292×644 | 24,74.63 292×571.75 |
| root | height | 644px | 571.75px |
| root | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| card | box | 24,72 292×557 | 24,74.63 292×505.75 |
| card | height | 557px | 505.75px |
| card | padding | 24px 0px | 16px 0px |
| card | gap | 24px | 16px |
| card | row-gap | 24px | 16px |
| card | column-gap | 24px | 16px |
| card | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card | font-size | 16px | 14px |
| card | line-height | 24px | 20px |
| card | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | box-shadow | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none |
| header | box | 25,97 290×76 | 25,91.63 290×72 |
| header | height | 76px | 72px |
| header | padding | 0px 24px | 0px 16px |
| header | gap | 8px | 4px |
| header | row-gap | 8px | 4px |
| header | column-gap | 8px | 4px |
| header | align-items | flex-start | start |
| header | grid-template-columns | 242px | 258px |
| header | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| header | font-size | 16px | 14px |
| header | line-height | 24px | 20px |
| header | border-radius | 0px | 14px 14px 0px 0px |
| title | tag | div | h1 |
| title | box | 49,97 242×28 | 41,91.63 258×28 |
| title | width | 242px | 258px |
| title | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| title | font-weight | 600 | 500 |
| description | box | 49,133 242×40 | 41,123.63 258×40 |
| description | width | 242px | 258px |
| description | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| content | box | 25,197 290×407 | 25,179.63 290×383.75 |
| content | height | 407px | 383.75px |
| content | padding | 0px 24px | 0px 16px |
| content | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| content | font-size | 16px | 14px |
| content | line-height | 24px | 20px |
| form | box | 49,197 242×407 | 41,179.63 258×383.75 |
| form | width | 242px | 258px |
| form | height | 407px | 383.75px |
| form | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| form | font-size | 16px | 14px |
| form | line-height | 24px | 20px |
| fieldGroup | box | 49,197 242×407 | 41,179.63 258×383.75 |
| fieldGroup | width | 242px | 258px |
| fieldGroup | height | 407px | 383.75px |
| fieldGroup | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| fieldGroup | font-size | 16px | 14px |
| fieldGroup | line-height | 24px | 20px |
| nameField | box | 49,197 242×67.25 | 41,179.63 258×67.25 |
| nameField | width | 242px | 258px |
| nameField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameField | font-size | 16px | 14px |
| nameField | line-height | 24px | 20px |
| nameLabel | box | 49,197 242×19.25 | 41,179.63 258×19.25 |
| nameLabel | width | 242px | 258px |
| nameLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| name | box | 49,228.25 242×36 | 41,210.88 258×36 |
| name | width | 242px | 258px |
| name | padding | 4px 12px | 4px 10px |
| name | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| name | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| name | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-radius | 8px | 10px |
| name | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| emailField | box | 49,292.25 242×67.25 | 41,274.88 258×67.25 |
| emailField | width | 242px | 258px |
| emailField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailField | font-size | 16px | 14px |
| emailField | line-height | 24px | 20px |
| emailLabel | box | 49,292.25 242×19.25 | 41,274.88 258×19.25 |
| emailLabel | width | 242px | 258px |
| emailLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| email | box | 49,323.5 242×36 | 41,306.13 258×36 |
| email | width | 242px | 258px |
| email | padding | 4px 12px | 4px 10px |
| email | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| email | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| email | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-radius | 8px | 10px |
| email | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordBlock | box | 49,387.5 242×119.5 | 41,370.13 258×100.25 |
| passwordBlock | width | 242px | 258px |
| passwordBlock | height | 119.5px | 100.25px |
| passwordBlock | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordBlock | font-size | 16px | 14px |
| passwordBlock | line-height | 24px | 20px |
| passwordRow | box | 49,387.5 242×86.5 | 41,370.13 258×67.25 |
| passwordRow | width | 242px | 258px |
| passwordRow | height | 86.5px | 67.25px |
| passwordRow | grid-template-columns | 113px 113px | 121px 121px |
| passwordRow | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordRow | font-size | 16px | 14px |
| passwordRow | line-height | 24px | 20px |
| passwordField | box | 49,387.5 113×86.5 | 41,370.13 121×67.25 |
| passwordField | width | 113px | 121px |
| passwordField | height | 86.5px | 67.25px |
| passwordField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordField | font-size | 16px | 14px |
| passwordField | line-height | 24px | 20px |
| passwordLabel | box | 49,387.5 113×19.25 | 41,370.13 121×19.25 |
| passwordLabel | width | 113px | 121px |
| passwordLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| password | box | 49,418.75 113×36 | 41,401.38 121×36 |
| password | width | 113px | 121px |
| password | padding | 4px 12px | 4px 10px |
| password | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| password | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| password | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-radius | 8px | 10px |
| password | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirmField | box | 178,387.5 113×86.5 | 178,370.13 121×67.25 |
| confirmField | width | 113px | 121px |
| confirmField | height | 86.5px | 67.25px |
| confirmField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmField | font-size | 16px | 14px |
| confirmField | line-height | 24px | 20px |
| confirmLabel | box | 178,387.5 113×38.5 | 178,370.13 121×19.25 |
| confirmLabel | width | 113px | 121px |
| confirmLabel | height | 38.5px | 19.25px |
| confirmLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirm | box | 178,438 113×36 | 178,401.38 121×36 |
| confirm | width | 113px | 121px |
| confirm | padding | 4px 12px | 4px 10px |
| confirm | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirm | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| confirm | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-radius | 8px | 10px |
| confirm | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordHelp | box | 49,486 242×21 | 41,449.38 258×21 |
| passwordHelp | width | 242px | 258px |
| passwordHelp | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submitField | box | 49,535 242×69 | 41,498.38 258×65 |
| submitField | width | 242px | 258px |
| submitField | height | 69px | 65px |
| submitField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submitField | font-size | 16px | 14px |
| submitField | line-height | 24px | 20px |
| submit | box | 49,535 242×36 | 41,498.38 258×32 |
| submit | width | 242px | 258px |
| submit | height | 36px | 32px |
| submit | padding | 8px 16px | 4px 10px |
| submit | gap | 8px | 6px |
| submit | row-gap | 8px | 6px |
| submit | column-gap | 8px | 6px |
| submit | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submit | text-wrap | nowrap | wrap |
| submit | border-top | none | 1px solid transparent |
| submit | border-right | none | 1px solid transparent |
| submit | border-bottom | none | 1px solid transparent |
| submit | border-left | none | 1px solid transparent |
| submit | border-radius | 8px | 10px |
| submit | cursor | default | pointer |
| submit | transition | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1) |
| status | (part) | absent | present |
| signInLine | box | 49,583 242×21 | 41,542.38 258×21 |
| signInLine | width | 242px | 258px |
| signInLine | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLine | text-wrap | wrap | balance |
| signInLink | box | 235,584 43×18 | 231.48,544.38 42.81×16 |
| signInLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLink | text-wrap | wrap | balance |
| terms | box | 24,653 292×63 | 24,604.38 292×42 |
| terms | height | 63px | 42px |
| terms | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| termsLink | box | 87.5,675 110×18 | 57.31,627.38 104.25×16 |
| termsLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| privacyLink | box | 149,675 129.5×39 | 192.7,627.38 86.09×16 |
| privacyLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |

#### logoFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| brand | outline | rgba(116, 116, 116, 0.5) auto 1px | rgb(115, 115, 115) solid 2px |
| brand | outline-offset | 1px | 2px |

#### nameFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### emptySubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### badEmail, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| email | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| email | outline | none | rgb(115, 115, 115) solid 2px |
| email | outline-offset | - | 2px |

#### shortPassword, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| password | outline | none | rgb(115, 115, 115) solid 2px |
| password | outline-offset | - | 2px |

#### mismatch, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### filled, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### submitted, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| page | box | 0,0 340×740 | 0,0 340×739.75 |
| page | height | 740px | 739.75px |
| column | box | 24,24 292×692 | 24,24 292×691.75 |
| column | height | 692px | 691.75px |
| brand | box | 118,24 104×24 | 118.42,24 103.14×24 |
| logo | box | 118,24 24×24 | 118.42,24 24×24 |
| logoIcon | box | 122,28 16×16 | 122.42,28 16×16 |
| root | box | 24,72 292×644 | 24,72 292×643.75 |
| root | height | 644px | 643.75px |
| card | box | 24,72 292×557 | 24,72 292×577.75 |
| card | height | 557px | 577.75px |
| header | box | 25,97 290×76 | 25,89 290×72 |
| title | box | 49,97 242×28 | 41,89 258×28 |
| description | box | 49,133 242×40 | 41,121 258×40 |
| content | box | 25,197 290×407 | 25,177 290×455.75 |
| content | height | 407px | 455.75px |
| form | box | 49,197 242×407 | 41,177 258×455.75 |
| form | height | 407px | 455.75px |
| fieldGroup | box | 49,197 242×407 | 41,177 258×455.75 |
| fieldGroup | height | 407px | 455.75px |
| nameField | box | 49,197 242×67.25 | 41,177 258×67.25 |
| nameLabel | box | 49,197 242×19.25 | 41,177 258×19.25 |
| name | box | 49,228.25 242×36 | 41,208.25 258×36 |
| emailField | box | 49,292.25 242×67.25 | 41,272.25 258×67.25 |
| emailLabel | box | 49,292.25 242×19.25 | 41,272.25 258×19.25 |
| email | box | 49,323.5 242×36 | 41,303.5 258×36 |
| passwordBlock | box | 49,387.5 242×119.5 | 41,367.5 258×100.25 |
| passwordRow | box | 49,387.5 242×86.5 | 41,367.5 258×67.25 |
| passwordField | box | 49,387.5 113×86.5 | 41,367.5 121×67.25 |
| passwordLabel | box | 49,387.5 113×19.25 | 41,367.5 121×19.25 |
| password | box | 49,418.75 113×36 | 41,398.75 121×36 |
| confirmField | box | 178,387.5 113×86.5 | 178,367.5 121×67.25 |
| confirmLabel | box | 178,387.5 113×38.5 | 178,367.5 121×19.25 |
| confirm | box | 178,438 113×36 | 178,398.75 121×36 |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |
| passwordHelp | box | 49,486 242×21 | 41,446.75 258×21 |
| submitField | box | 49,535 242×69 | 41,495.75 258×137 |
| submitField | height | 69px | 137px |
| submit | box | 49,535 242×36 | 41,495.75 258×32 |
| signInLine | box | 49,583 242×21 | 41,611.75 258×21 |
| signInLink | box | 235,584 43×18 | 231.48,613.75 42.81×16 |
| terms | box | 24,653 292×63 | 24,673.75 292×42 |
| termsLink | box | 87.5,675 110×18 | 57.31,696.75 104.25×16 |
| privacyLink | box | 149,675 129.5×39 | 192.7,696.75 86.09×16 |

#### hoverSubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | background-color | rgba(230, 230, 230, 0.9) | rgba(229, 229, 229, 0.8) |

#### submitFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none |
| submit | outline | none | rgb(115, 115, 115) solid 2px |
| submit | outline-offset | - | 2px |

#### scrolled, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| page | box | 0,-67 340×740 | 0,0 340×673 |
| column | box | 24,-43 292×692 | 24,26.63 292×619.75 |
| brand | box | 118,-43 104×24 | 118.42,26.63 103.14×24 |
| logo | box | 118,-43 24×24 | 118.42,26.63 24×24 |
| logoIcon | box | 122,-39 16×16 | 122.42,30.63 16×16 |
| root | box | 24,5 292×644 | 24,74.63 292×571.75 |
| card | box | 24,5 292×557 | 24,74.63 292×505.75 |
| header | box | 25,30 290×76 | 25,91.63 290×72 |
| title | box | 49,30 242×28 | 41,91.63 258×28 |
| description | box | 49,66 242×40 | 41,123.63 258×40 |
| content | box | 25,130 290×407 | 25,179.63 290×383.75 |
| form | box | 49,130 242×407 | 41,179.63 258×383.75 |
| fieldGroup | box | 49,130 242×407 | 41,179.63 258×383.75 |
| nameField | box | 49,130 242×67.25 | 41,179.63 258×67.25 |
| nameLabel | box | 49,130 242×19.25 | 41,179.63 258×19.25 |
| name | box | 49,161.25 242×36 | 41,210.88 258×36 |
| emailField | box | 49,225.25 242×67.25 | 41,274.88 258×67.25 |
| emailLabel | box | 49,225.25 242×19.25 | 41,274.88 258×19.25 |
| email | box | 49,256.5 242×36 | 41,306.13 258×36 |
| passwordBlock | box | 49,320.5 242×119.5 | 41,370.13 258×100.25 |
| passwordRow | box | 49,320.5 242×86.5 | 41,370.13 258×67.25 |
| passwordField | box | 49,320.5 113×86.5 | 41,370.13 121×67.25 |
| passwordLabel | box | 49,320.5 113×19.25 | 41,370.13 121×19.25 |
| password | box | 49,351.75 113×36 | 41,401.38 121×36 |
| confirmField | box | 178,320.5 113×86.5 | 178,370.13 121×67.25 |
| confirmLabel | box | 178,320.5 113×38.5 | 178,370.13 121×19.25 |
| confirm | box | 178,371 113×36 | 178,401.38 121×36 |
| passwordHelp | box | 49,419 242×21 | 41,449.38 258×21 |
| submitField | box | 49,468 242×69 | 41,498.38 258×65 |
| submit | box | 49,468 242×36 | 41,498.38 258×32 |
| signInLine | box | 49,516 242×21 | 41,542.38 258×21 |
| signInLink | box | 235,517 43×18 | 231.48,544.38 42.81×16 |
| terms | box | 24,586 292×63 | 24,604.38 292×42 |
| termsLink | box | 87.5,608 110×18 | 57.31,627.38 104.25×16 |
| privacyLink | box | 149,608 129.5×39 | 192.7,627.38 86.09×16 |

## gallery-phone-light

RemixCN frame: 340×673 inside, at 25,202 340×673 in the window. shadcn: live page at 340×673; its gallery shows /r/styles/new-york/signup-03-light.png 340×213, broken: it never loads.

**Focus order, the same on both:** a "Acme Inc." → input[text] "Full Name" → input[email] "Email" → input[password] "Password" → input[password] "Confirm Password" → button[submit] "Create Account" → a "Sign in" → a "Terms of Service" → a "Privacy Policy" → (left the block)

### Behavior

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| logoFocus | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2042 |
| nameFocus | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2042 |
| emptySubmit | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2042 |
| badEmail | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2042 |
| shortPassword | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Password" · sent nothing · password: Please lengthen this text to 8 characters or more (you are currently using 5 characters).; confirm-password: Please lengthen this text to 8 characters or more (you are currently using 5 characters). · scroll 0, gallery page 2042 |
| mismatch | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · confirm-password: Passwords don't match. · scroll 0, gallery page 2042 |
| filled | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0 | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0, gallery page 2042 |
| submitted | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · status "Demo: nothing was sent. Your app would create an account for ada@example.com here." · every field valid · scroll 0, gallery page 2042 |
| hoverSubmit | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2042 |
| hoverSignIn | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2042 |
| submitFocus | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0 | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0, gallery page 2042 |
| scrolled | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 67 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2282 |

### Values that differ, shadcn → after

#### rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| page | box | 0,0 340×740 | 0,0 340×673 |
| page | height | 740px | 673px |
| page | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| page | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| column | box | 24,24 292×692 | 24,26.63 292×619.75 |
| column | height | 692px | 619.75px |
| column | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| column | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| brand | box | 118,24 104×24 | 118.42,26.63 103.14×24 |
| brand | width | 104px | 103.141px |
| brand | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| logo | tag | div | span |
| logo | box | 118,24 24×24 | 118.42,26.63 24×24 |
| logo | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| logo | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) |
| logoIcon | box | 122,28 16×16 | 122.42,30.63 16×16 |
| logoIcon | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | box | 24,72 292×644 | 24,74.63 292×571.75 |
| root | height | 644px | 571.75px |
| root | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| card | box | 24,72 292×557 | 24,74.63 292×505.75 |
| card | height | 557px | 505.75px |
| card | padding | 24px 0px | 16px 0px |
| card | gap | 24px | 16px |
| card | row-gap | 24px | 16px |
| card | column-gap | 24px | 16px |
| card | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card | font-size | 16px | 14px |
| card | line-height | 24px | 20px |
| card | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| card | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | box-shadow | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none |
| header | box | 25,97 290×76 | 25,91.63 290×72 |
| header | height | 76px | 72px |
| header | padding | 0px 24px | 0px 16px |
| header | gap | 8px | 4px |
| header | row-gap | 8px | 4px |
| header | column-gap | 8px | 4px |
| header | align-items | flex-start | start |
| header | grid-template-columns | 242px | 258px |
| header | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| header | font-size | 16px | 14px |
| header | line-height | 24px | 20px |
| header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| header | border-radius | 0px | 14px 14px 0px 0px |
| title | tag | div | h1 |
| title | box | 49,97 242×28 | 41,91.63 258×28 |
| title | width | 242px | 258px |
| title | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| title | font-weight | 600 | 500 |
| title | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| description | box | 49,133 242×40 | 41,123.63 258×40 |
| description | width | 242px | 258px |
| description | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| description | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| content | box | 25,197 290×407 | 25,179.63 290×383.75 |
| content | height | 407px | 383.75px |
| content | padding | 0px 24px | 0px 16px |
| content | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| content | font-size | 16px | 14px |
| content | line-height | 24px | 20px |
| content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| form | box | 49,197 242×407 | 41,179.63 258×383.75 |
| form | width | 242px | 258px |
| form | height | 407px | 383.75px |
| form | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| form | font-size | 16px | 14px |
| form | line-height | 24px | 20px |
| form | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| fieldGroup | box | 49,197 242×407 | 41,179.63 258×383.75 |
| fieldGroup | width | 242px | 258px |
| fieldGroup | height | 407px | 383.75px |
| fieldGroup | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| fieldGroup | font-size | 16px | 14px |
| fieldGroup | line-height | 24px | 20px |
| fieldGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| nameField | box | 49,197 242×67.25 | 41,179.63 258×67.25 |
| nameField | width | 242px | 258px |
| nameField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameField | font-size | 16px | 14px |
| nameField | line-height | 24px | 20px |
| nameField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| nameLabel | box | 49,197 242×19.25 | 41,179.63 258×19.25 |
| nameLabel | width | 242px | 258px |
| nameLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| nameLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| name | box | 49,228.25 242×36 | 41,210.88 258×36 |
| name | width | 242px | 258px |
| name | padding | 4px 12px | 4px 10px |
| name | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| name | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| name | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-radius | 8px | 10px |
| name | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| emailField | box | 49,292.25 242×67.25 | 41,274.88 258×67.25 |
| emailField | width | 242px | 258px |
| emailField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailField | font-size | 16px | 14px |
| emailField | line-height | 24px | 20px |
| emailField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| emailLabel | box | 49,292.25 242×19.25 | 41,274.88 258×19.25 |
| emailLabel | width | 242px | 258px |
| emailLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| emailLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| email | box | 49,323.5 242×36 | 41,306.13 258×36 |
| email | width | 242px | 258px |
| email | padding | 4px 12px | 4px 10px |
| email | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| email | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| email | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-radius | 8px | 10px |
| email | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordBlock | box | 49,387.5 242×119.5 | 41,370.13 258×100.25 |
| passwordBlock | width | 242px | 258px |
| passwordBlock | height | 119.5px | 100.25px |
| passwordBlock | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordBlock | font-size | 16px | 14px |
| passwordBlock | line-height | 24px | 20px |
| passwordBlock | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordRow | box | 49,387.5 242×86.5 | 41,370.13 258×67.25 |
| passwordRow | width | 242px | 258px |
| passwordRow | height | 86.5px | 67.25px |
| passwordRow | grid-template-columns | 113px 113px | 121px 121px |
| passwordRow | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordRow | font-size | 16px | 14px |
| passwordRow | line-height | 24px | 20px |
| passwordRow | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordField | box | 49,387.5 113×86.5 | 41,370.13 121×67.25 |
| passwordField | width | 113px | 121px |
| passwordField | height | 86.5px | 67.25px |
| passwordField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordField | font-size | 16px | 14px |
| passwordField | line-height | 24px | 20px |
| passwordField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordLabel | box | 49,387.5 113×19.25 | 41,370.13 121×19.25 |
| passwordLabel | width | 113px | 121px |
| passwordLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| password | box | 49,418.75 113×36 | 41,401.38 121×36 |
| password | width | 113px | 121px |
| password | padding | 4px 12px | 4px 10px |
| password | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| password | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| password | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-radius | 8px | 10px |
| password | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirmField | box | 178,387.5 113×86.5 | 178,370.13 121×67.25 |
| confirmField | width | 113px | 121px |
| confirmField | height | 86.5px | 67.25px |
| confirmField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmField | font-size | 16px | 14px |
| confirmField | line-height | 24px | 20px |
| confirmField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| confirmLabel | box | 178,387.5 113×38.5 | 178,370.13 121×19.25 |
| confirmLabel | width | 113px | 121px |
| confirmLabel | height | 38.5px | 19.25px |
| confirmLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| confirmLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirm | box | 178,438 113×36 | 178,401.38 121×36 |
| confirm | width | 113px | 121px |
| confirm | padding | 4px 12px | 4px 10px |
| confirm | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| confirm | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-radius | 8px | 10px |
| confirm | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordHelp | box | 49,486 242×21 | 41,449.38 258×21 |
| passwordHelp | width | 242px | 258px |
| passwordHelp | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordHelp | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| submitField | box | 49,535 242×69 | 41,498.38 258×65 |
| submitField | width | 242px | 258px |
| submitField | height | 69px | 65px |
| submitField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submitField | font-size | 16px | 14px |
| submitField | line-height | 24px | 20px |
| submitField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| submit | box | 49,535 242×36 | 41,498.38 258×32 |
| submit | width | 242px | 258px |
| submit | height | 36px | 32px |
| submit | padding | 8px 16px | 4px 10px |
| submit | gap | 8px | 6px |
| submit | row-gap | 8px | 6px |
| submit | column-gap | 8px | 6px |
| submit | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submit | text-wrap | nowrap | wrap |
| submit | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) |
| submit | border-top | none | 1px solid transparent |
| submit | border-right | none | 1px solid transparent |
| submit | border-bottom | none | 1px solid transparent |
| submit | border-left | none | 1px solid transparent |
| submit | border-radius | 8px | 10px |
| submit | cursor | default | pointer |
| submit | transition | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1) |
| status | (part) | absent | present |
| signInLine | box | 49,583 242×21 | 41,542.38 258×21 |
| signInLine | width | 242px | 258px |
| signInLine | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLine | text-wrap | wrap | balance |
| signInLine | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| signInLink | box | 235,584 43×18 | 231.48,544.38 42.81×16 |
| signInLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLink | text-wrap | wrap | balance |
| signInLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| terms | box | 24,653 292×63 | 24,604.38 292×42 |
| terms | height | 63px | 42px |
| terms | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| terms | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| termsLink | box | 87.5,675 110×18 | 57.31,627.38 104.25×16 |
| termsLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| termsLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| privacyLink | box | 149,675 129.5×39 | 192.7,627.38 86.09×16 |
| privacyLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| privacyLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |

#### logoFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| brand | outline | rgba(161, 161, 161, 0.5) auto 1px | rgb(115, 115, 115) solid 2px |
| brand | outline-offset | 1px | 2px |

#### nameFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### emptySubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### badEmail, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| email | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| email | outline | none | rgb(115, 115, 115) solid 2px |
| email | outline-offset | - | 2px |

#### shortPassword, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| password | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | outline | none | rgb(115, 115, 115) solid 2px |
| password | outline-offset | - | 2px |

#### mismatch, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### filled, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### submitted, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| page | box | 0,0 340×740 | 0,0 340×739.75 |
| page | height | 740px | 739.75px |
| column | box | 24,24 292×692 | 24,24 292×691.75 |
| column | height | 692px | 691.75px |
| brand | box | 118,24 104×24 | 118.42,24 103.14×24 |
| logo | box | 118,24 24×24 | 118.42,24 24×24 |
| logoIcon | box | 122,28 16×16 | 122.42,28 16×16 |
| root | box | 24,72 292×644 | 24,72 292×643.75 |
| root | height | 644px | 643.75px |
| card | box | 24,72 292×557 | 24,72 292×577.75 |
| card | height | 557px | 577.75px |
| header | box | 25,97 290×76 | 25,89 290×72 |
| title | box | 49,97 242×28 | 41,89 258×28 |
| description | box | 49,133 242×40 | 41,121 258×40 |
| content | box | 25,197 290×407 | 25,177 290×455.75 |
| content | height | 407px | 455.75px |
| form | box | 49,197 242×407 | 41,177 258×455.75 |
| form | height | 407px | 455.75px |
| fieldGroup | box | 49,197 242×407 | 41,177 258×455.75 |
| fieldGroup | height | 407px | 455.75px |
| nameField | box | 49,197 242×67.25 | 41,177 258×67.25 |
| nameLabel | box | 49,197 242×19.25 | 41,177 258×19.25 |
| name | box | 49,228.25 242×36 | 41,208.25 258×36 |
| emailField | box | 49,292.25 242×67.25 | 41,272.25 258×67.25 |
| emailLabel | box | 49,292.25 242×19.25 | 41,272.25 258×19.25 |
| email | box | 49,323.5 242×36 | 41,303.5 258×36 |
| passwordBlock | box | 49,387.5 242×119.5 | 41,367.5 258×100.25 |
| passwordRow | box | 49,387.5 242×86.5 | 41,367.5 258×67.25 |
| passwordField | box | 49,387.5 113×86.5 | 41,367.5 121×67.25 |
| passwordLabel | box | 49,387.5 113×19.25 | 41,367.5 121×19.25 |
| password | box | 49,418.75 113×36 | 41,398.75 121×36 |
| confirmField | box | 178,387.5 113×86.5 | 178,367.5 121×67.25 |
| confirmLabel | box | 178,387.5 113×38.5 | 178,367.5 121×19.25 |
| confirm | box | 178,438 113×36 | 178,398.75 121×36 |
| confirm | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |
| passwordHelp | box | 49,486 242×21 | 41,446.75 258×21 |
| submitField | box | 49,535 242×69 | 41,495.75 258×137 |
| submitField | height | 69px | 137px |
| submit | box | 49,535 242×36 | 41,495.75 258×32 |
| signInLine | box | 49,583 242×21 | 41,611.75 258×21 |
| signInLink | box | 235,584 43×18 | 231.48,613.75 42.81×16 |
| terms | box | 24,653 292×63 | 24,673.75 292×42 |
| termsLink | box | 87.5,675 110×18 | 57.31,696.75 104.25×16 |
| privacyLink | box | 149,675 129.5×39 | 192.7,696.75 86.09×16 |

#### hoverSubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | background-color | rgba(0, 0, 0, 0.9) | rgba(22, 22, 22, 0.8) |

#### hoverSignIn, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| signInLink | color | rgb(0, 0, 0) | rgb(23, 23, 23) |

#### submitFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none |
| submit | outline | none | rgb(115, 115, 115) solid 2px |
| submit | outline-offset | - | 2px |

#### scrolled, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| page | box | 0,-67 340×740 | 0,0 340×673 |
| column | box | 24,-43 292×692 | 24,26.63 292×619.75 |
| brand | box | 118,-43 104×24 | 118.42,26.63 103.14×24 |
| logo | box | 118,-43 24×24 | 118.42,26.63 24×24 |
| logoIcon | box | 122,-39 16×16 | 122.42,30.63 16×16 |
| root | box | 24,5 292×644 | 24,74.63 292×571.75 |
| card | box | 24,5 292×557 | 24,74.63 292×505.75 |
| header | box | 25,30 290×76 | 25,91.63 290×72 |
| title | box | 49,30 242×28 | 41,91.63 258×28 |
| description | box | 49,66 242×40 | 41,123.63 258×40 |
| content | box | 25,130 290×407 | 25,179.63 290×383.75 |
| form | box | 49,130 242×407 | 41,179.63 258×383.75 |
| fieldGroup | box | 49,130 242×407 | 41,179.63 258×383.75 |
| nameField | box | 49,130 242×67.25 | 41,179.63 258×67.25 |
| nameLabel | box | 49,130 242×19.25 | 41,179.63 258×19.25 |
| name | box | 49,161.25 242×36 | 41,210.88 258×36 |
| emailField | box | 49,225.25 242×67.25 | 41,274.88 258×67.25 |
| emailLabel | box | 49,225.25 242×19.25 | 41,274.88 258×19.25 |
| email | box | 49,256.5 242×36 | 41,306.13 258×36 |
| passwordBlock | box | 49,320.5 242×119.5 | 41,370.13 258×100.25 |
| passwordRow | box | 49,320.5 242×86.5 | 41,370.13 258×67.25 |
| passwordField | box | 49,320.5 113×86.5 | 41,370.13 121×67.25 |
| passwordLabel | box | 49,320.5 113×19.25 | 41,370.13 121×19.25 |
| password | box | 49,351.75 113×36 | 41,401.38 121×36 |
| confirmField | box | 178,320.5 113×86.5 | 178,370.13 121×67.25 |
| confirmLabel | box | 178,320.5 113×38.5 | 178,370.13 121×19.25 |
| confirm | box | 178,371 113×36 | 178,401.38 121×36 |
| passwordHelp | box | 49,419 242×21 | 41,449.38 258×21 |
| submitField | box | 49,468 242×69 | 41,498.38 258×65 |
| submit | box | 49,468 242×36 | 41,498.38 258×32 |
| signInLine | box | 49,516 242×21 | 41,542.38 258×21 |
| signInLink | box | 235,517 43×18 | 231.48,544.38 42.81×16 |
| terms | box | 24,586 292×63 | 24,604.38 292×42 |
| termsLink | box | 87.5,608 110×18 | 57.31,627.38 104.25×16 |
| privacyLink | box | 149,608 129.5×39 | 192.7,627.38 86.09×16 |

## gallery-tablet-dark

RemixCN frame: 718×817 inside, at 25,166 718×817 in the window. shadcn: live page at 718×817; its gallery shows /r/styles/new-york/signup-03-dark.png 718×449, broken: it never loads.

**Focus order, the same on both:** a "Acme Inc." → input[text] "Full Name" → input[email] "Email" → input[password] "Password" → input[password] "Confirm Password" → button[submit] "Create Account" → a "Sign in" → a "Terms of Service" → a "Privacy Policy" → (left the block)

### Behavior

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| logoFocus | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2393 |
| nameFocus | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2393 |
| emptySubmit | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2393 |
| badEmail | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2393 |
| shortPassword | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Password" · sent nothing · password: Please lengthen this text to 8 characters or more (you are currently using 5 characters).; confirm-password: Please lengthen this text to 8 characters or more (you are currently using 5 characters). · scroll 0, gallery page 2393 |
| mismatch | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · confirm-password: Passwords don't match. · scroll 0, gallery page 2393 |
| filled | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0 | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0, gallery page 2393 |
| submitted | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · status "Demo: nothing was sent. Your app would create an account for ada@example.com here." · every field valid · scroll 0, gallery page 2393 |
| hoverSubmit | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2393 |
| hoverSignIn | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2393 |
| submitFocus | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0 | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0, gallery page 2393 |
| scrolled | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2633 |

### Values that differ, shadcn → after

#### rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| page | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| page | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| column | box | 167,92.63 384×631.75 | 167,108.63 384×599.75 |
| column | height | 631.75px | 599.75px |
| column | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| column | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| brand | box | 307,92.63 104×24 | 307.42,108.63 103.14×24 |
| brand | width | 104px | 103.141px |
| brand | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| brand | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| logo | tag | div | span |
| logo | box | 307,92.63 24×24 | 307.42,108.63 24×24 |
| logo | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| logoIcon | box | 311,96.63 16×16 | 311.42,112.63 16×16 |
| logoIcon | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | box | 167,140.63 384×583.75 | 167,156.63 384×551.75 |
| root | height | 583.75px | 551.75px |
| root | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| card | box | 167,140.63 384×517.75 | 167,156.63 384×485.75 |
| card | height | 517.75px | 485.75px |
| card | padding | 24px 0px | 16px 0px |
| card | gap | 24px | 16px |
| card | row-gap | 24px | 16px |
| card | column-gap | 24px | 16px |
| card | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card | font-size | 16px | 14px |
| card | line-height | 24px | 20px |
| card | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | box-shadow | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none |
| header | box | 168,165.63 382×56 | 168,173.63 382×52 |
| header | height | 56px | 52px |
| header | padding | 0px 24px | 0px 16px |
| header | gap | 8px | 4px |
| header | row-gap | 8px | 4px |
| header | column-gap | 8px | 4px |
| header | align-items | flex-start | start |
| header | grid-template-columns | 334px | 350px |
| header | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| header | font-size | 16px | 14px |
| header | line-height | 24px | 20px |
| header | border-radius | 0px | 14px 14px 0px 0px |
| title | tag | div | h1 |
| title | box | 192,165.63 334×28 | 184,173.63 350×28 |
| title | width | 334px | 350px |
| title | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| title | font-weight | 600 | 500 |
| description | box | 192,201.63 334×20 | 184,205.63 350×20 |
| description | width | 334px | 350px |
| description | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| content | box | 168,245.63 382×387.75 | 168,241.63 382×383.75 |
| content | height | 387.75px | 383.75px |
| content | padding | 0px 24px | 0px 16px |
| content | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| content | font-size | 16px | 14px |
| content | line-height | 24px | 20px |
| form | box | 192,245.63 334×387.75 | 184,241.63 350×383.75 |
| form | width | 334px | 350px |
| form | height | 387.75px | 383.75px |
| form | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| form | font-size | 16px | 14px |
| form | line-height | 24px | 20px |
| fieldGroup | box | 192,245.63 334×387.75 | 184,241.63 350×383.75 |
| fieldGroup | width | 334px | 350px |
| fieldGroup | height | 387.75px | 383.75px |
| fieldGroup | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| fieldGroup | font-size | 16px | 14px |
| fieldGroup | line-height | 24px | 20px |
| nameField | box | 192,245.63 334×67.25 | 184,241.63 350×67.25 |
| nameField | width | 334px | 350px |
| nameField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameField | font-size | 16px | 14px |
| nameField | line-height | 24px | 20px |
| nameLabel | box | 192,245.63 334×19.25 | 184,241.63 350×19.25 |
| nameLabel | width | 334px | 350px |
| nameLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| name | box | 192,276.88 334×36 | 184,272.88 350×36 |
| name | width | 334px | 350px |
| name | padding | 4px 12px | 4px 10px |
| name | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| name | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| name | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-radius | 8px | 10px |
| name | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| emailField | box | 192,340.88 334×67.25 | 184,336.88 350×67.25 |
| emailField | width | 334px | 350px |
| emailField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailField | font-size | 16px | 14px |
| emailField | line-height | 24px | 20px |
| emailLabel | box | 192,340.88 334×19.25 | 184,336.88 350×19.25 |
| emailLabel | width | 334px | 350px |
| emailLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| email | box | 192,372.13 334×36 | 184,368.13 350×36 |
| email | width | 334px | 350px |
| email | padding | 4px 12px | 4px 10px |
| email | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| email | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| email | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-radius | 8px | 10px |
| email | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordBlock | box | 192,436.13 334×100.25 | 184,432.13 350×100.25 |
| passwordBlock | width | 334px | 350px |
| passwordBlock | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordBlock | font-size | 16px | 14px |
| passwordBlock | line-height | 24px | 20px |
| passwordRow | box | 192,436.13 334×67.25 | 184,432.13 350×67.25 |
| passwordRow | width | 334px | 350px |
| passwordRow | grid-template-columns | 159px 159px | 167px 167px |
| passwordRow | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordRow | font-size | 16px | 14px |
| passwordRow | line-height | 24px | 20px |
| passwordField | box | 192,436.13 159×67.25 | 184,432.13 167×67.25 |
| passwordField | width | 159px | 167px |
| passwordField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordField | font-size | 16px | 14px |
| passwordField | line-height | 24px | 20px |
| passwordLabel | box | 192,436.13 159×19.25 | 184,432.13 167×19.25 |
| passwordLabel | width | 159px | 167px |
| passwordLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| password | box | 192,467.38 159×36 | 184,463.38 167×36 |
| password | width | 159px | 167px |
| password | padding | 4px 12px | 4px 10px |
| password | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| password | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| password | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-radius | 8px | 10px |
| password | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirmField | box | 367,436.13 159×67.25 | 367,432.13 167×67.25 |
| confirmField | width | 159px | 167px |
| confirmField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmField | font-size | 16px | 14px |
| confirmField | line-height | 24px | 20px |
| confirmLabel | box | 367,436.13 159×19.25 | 367,432.13 167×19.25 |
| confirmLabel | width | 159px | 167px |
| confirmLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirm | box | 367,467.38 159×36 | 367,463.38 167×36 |
| confirm | width | 159px | 167px |
| confirm | padding | 4px 12px | 4px 10px |
| confirm | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirm | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| confirm | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-radius | 8px | 10px |
| confirm | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordHelp | box | 192,515.38 334×21 | 184,511.38 350×21 |
| passwordHelp | width | 334px | 350px |
| passwordHelp | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submitField | box | 192,564.38 334×69 | 184,560.38 350×65 |
| submitField | width | 334px | 350px |
| submitField | height | 69px | 65px |
| submitField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submitField | font-size | 16px | 14px |
| submitField | line-height | 24px | 20px |
| submit | box | 192,564.38 334×36 | 184,560.38 350×32 |
| submit | width | 334px | 350px |
| submit | height | 36px | 32px |
| submit | padding | 8px 16px | 4px 10px |
| submit | gap | 8px | 6px |
| submit | row-gap | 8px | 6px |
| submit | column-gap | 8px | 6px |
| submit | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submit | text-wrap | nowrap | wrap |
| submit | border-top | none | 1px solid transparent |
| submit | border-right | none | 1px solid transparent |
| submit | border-bottom | none | 1px solid transparent |
| submit | border-left | none | 1px solid transparent |
| submit | border-radius | 8px | 10px |
| submit | cursor | default | pointer |
| submit | transition | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1) |
| status | (part) | absent | present |
| signInLine | box | 192,612.38 334×21 | 184,604.38 350×21 |
| signInLine | width | 334px | 350px |
| signInLine | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLine | text-wrap | wrap | balance |
| signInLink | box | 424,613.38 43×18 | 420.48,606.38 42.81×16 |
| signInLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLink | text-wrap | wrap | balance |
| terms | box | 167,682.38 384×42 | 167,666.38 384×42 |
| terms | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| termsLink | box | 271,683.38 241×39 | 275.09,668.38 228.91×37 |
| termsLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| privacyLink | box | 352,704.38 92×18 | 352.92,689.38 86.09×16 |
| privacyLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |

#### logoFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| brand | outline | rgba(116, 116, 116, 0.5) auto 1px | rgb(115, 115, 115) solid 2px |
| brand | outline-offset | 1px | 2px |

#### nameFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### emptySubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### badEmail, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| email | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| email | outline | none | rgb(115, 115, 115) solid 2px |
| email | outline-offset | - | 2px |

#### shortPassword, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| password | outline | none | rgb(115, 115, 115) solid 2px |
| password | outline-offset | - | 2px |

#### mismatch, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### filled, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### submitted, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| column | box | 167,92.63 384×631.75 | 167,82.63 384×651.75 |
| column | height | 631.75px | 651.75px |
| brand | box | 307,92.63 104×24 | 307.42,82.63 103.14×24 |
| logo | box | 307,92.63 24×24 | 307.42,82.63 24×24 |
| logoIcon | box | 311,96.63 16×16 | 311.42,86.63 16×16 |
| root | box | 167,140.63 384×583.75 | 167,130.63 384×603.75 |
| root | height | 583.75px | 603.75px |
| card | box | 167,140.63 384×517.75 | 167,130.63 384×537.75 |
| card | height | 517.75px | 537.75px |
| header | box | 168,165.63 382×56 | 168,147.63 382×52 |
| title | box | 192,165.63 334×28 | 184,147.63 350×28 |
| description | box | 192,201.63 334×20 | 184,179.63 350×20 |
| content | box | 168,245.63 382×387.75 | 168,215.63 382×435.75 |
| content | height | 387.75px | 435.75px |
| form | box | 192,245.63 334×387.75 | 184,215.63 350×435.75 |
| form | height | 387.75px | 435.75px |
| fieldGroup | box | 192,245.63 334×387.75 | 184,215.63 350×435.75 |
| fieldGroup | height | 387.75px | 435.75px |
| nameField | box | 192,245.63 334×67.25 | 184,215.63 350×67.25 |
| nameLabel | box | 192,245.63 334×19.25 | 184,215.63 350×19.25 |
| name | box | 192,276.88 334×36 | 184,246.88 350×36 |
| emailField | box | 192,340.88 334×67.25 | 184,310.88 350×67.25 |
| emailLabel | box | 192,340.88 334×19.25 | 184,310.88 350×19.25 |
| email | box | 192,372.13 334×36 | 184,342.13 350×36 |
| passwordBlock | box | 192,436.13 334×100.25 | 184,406.13 350×100.25 |
| passwordRow | box | 192,436.13 334×67.25 | 184,406.13 350×67.25 |
| passwordField | box | 192,436.13 159×67.25 | 184,406.13 167×67.25 |
| passwordLabel | box | 192,436.13 159×19.25 | 184,406.13 167×19.25 |
| password | box | 192,467.38 159×36 | 184,437.38 167×36 |
| confirmField | box | 367,436.13 159×67.25 | 367,406.13 167×67.25 |
| confirmLabel | box | 367,436.13 159×19.25 | 367,406.13 167×19.25 |
| confirm | box | 367,467.38 159×36 | 367,437.38 167×36 |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |
| passwordHelp | box | 192,515.38 334×21 | 184,485.38 350×21 |
| submitField | box | 192,564.38 334×69 | 184,534.38 350×117 |
| submitField | height | 69px | 117px |
| submit | box | 192,564.38 334×36 | 184,534.38 350×32 |
| signInLine | box | 192,612.38 334×21 | 184,630.38 350×21 |
| signInLink | box | 424,613.38 43×18 | 420.48,632.38 42.81×16 |
| terms | box | 167,682.38 384×42 | 167,692.38 384×42 |
| termsLink | box | 271,683.38 241×39 | 275.09,694.38 228.91×37 |
| privacyLink | box | 352,704.38 92×18 | 352.92,715.38 86.09×16 |

#### hoverSubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | background-color | rgba(230, 230, 230, 0.9) | rgba(229, 229, 229, 0.8) |

#### submitFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none |
| submit | outline | none | rgb(115, 115, 115) solid 2px |
| submit | outline-offset | - | 2px |

## gallery-tablet-light

RemixCN frame: 718×817 inside, at 25,166 718×817 in the window. shadcn: live page at 718×817; its gallery shows /r/styles/new-york/signup-03-light.png 718×449, broken: it never loads.

**Focus order, the same on both:** a "Acme Inc." → input[text] "Full Name" → input[email] "Email" → input[password] "Password" → input[password] "Confirm Password" → button[submit] "Create Account" → a "Sign in" → a "Terms of Service" → a "Privacy Policy" → (left the block)

### Behavior

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| logoFocus | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2393 |
| nameFocus | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2393 |
| emptySubmit | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2393 |
| badEmail | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2393 |
| shortPassword | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Password" · sent nothing · password: Please lengthen this text to 8 characters or more (you are currently using 5 characters).; confirm-password: Please lengthen this text to 8 characters or more (you are currently using 5 characters). · scroll 0, gallery page 2393 |
| mismatch | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · confirm-password: Passwords don't match. · scroll 0, gallery page 2393 |
| filled | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0 | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0, gallery page 2393 |
| submitted | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · status "Demo: nothing was sent. Your app would create an account for ada@example.com here." · every field valid · scroll 0, gallery page 2393 |
| hoverSubmit | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2393 |
| hoverSignIn | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2393 |
| submitFocus | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0 | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0, gallery page 2393 |
| scrolled | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0, gallery page 2633 |

### Values that differ, shadcn → after

#### rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| page | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| page | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| column | box | 167,92.63 384×631.75 | 167,108.63 384×599.75 |
| column | height | 631.75px | 599.75px |
| column | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| column | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| brand | box | 307,92.63 104×24 | 307.42,108.63 103.14×24 |
| brand | width | 104px | 103.141px |
| brand | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| logo | tag | div | span |
| logo | box | 307,92.63 24×24 | 307.42,108.63 24×24 |
| logo | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| logo | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) |
| logoIcon | box | 311,96.63 16×16 | 311.42,112.63 16×16 |
| logoIcon | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | box | 167,140.63 384×583.75 | 167,156.63 384×551.75 |
| root | height | 583.75px | 551.75px |
| root | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| card | box | 167,140.63 384×517.75 | 167,156.63 384×485.75 |
| card | height | 517.75px | 485.75px |
| card | padding | 24px 0px | 16px 0px |
| card | gap | 24px | 16px |
| card | row-gap | 24px | 16px |
| card | column-gap | 24px | 16px |
| card | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card | font-size | 16px | 14px |
| card | line-height | 24px | 20px |
| card | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| card | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | box-shadow | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none |
| header | box | 168,165.63 382×56 | 168,173.63 382×52 |
| header | height | 56px | 52px |
| header | padding | 0px 24px | 0px 16px |
| header | gap | 8px | 4px |
| header | row-gap | 8px | 4px |
| header | column-gap | 8px | 4px |
| header | align-items | flex-start | start |
| header | grid-template-columns | 334px | 350px |
| header | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| header | font-size | 16px | 14px |
| header | line-height | 24px | 20px |
| header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| header | border-radius | 0px | 14px 14px 0px 0px |
| title | tag | div | h1 |
| title | box | 192,165.63 334×28 | 184,173.63 350×28 |
| title | width | 334px | 350px |
| title | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| title | font-weight | 600 | 500 |
| title | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| description | box | 192,201.63 334×20 | 184,205.63 350×20 |
| description | width | 334px | 350px |
| description | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| description | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| content | box | 168,245.63 382×387.75 | 168,241.63 382×383.75 |
| content | height | 387.75px | 383.75px |
| content | padding | 0px 24px | 0px 16px |
| content | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| content | font-size | 16px | 14px |
| content | line-height | 24px | 20px |
| content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| form | box | 192,245.63 334×387.75 | 184,241.63 350×383.75 |
| form | width | 334px | 350px |
| form | height | 387.75px | 383.75px |
| form | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| form | font-size | 16px | 14px |
| form | line-height | 24px | 20px |
| form | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| fieldGroup | box | 192,245.63 334×387.75 | 184,241.63 350×383.75 |
| fieldGroup | width | 334px | 350px |
| fieldGroup | height | 387.75px | 383.75px |
| fieldGroup | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| fieldGroup | font-size | 16px | 14px |
| fieldGroup | line-height | 24px | 20px |
| fieldGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| nameField | box | 192,245.63 334×67.25 | 184,241.63 350×67.25 |
| nameField | width | 334px | 350px |
| nameField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameField | font-size | 16px | 14px |
| nameField | line-height | 24px | 20px |
| nameField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| nameLabel | box | 192,245.63 334×19.25 | 184,241.63 350×19.25 |
| nameLabel | width | 334px | 350px |
| nameLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| nameLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| name | box | 192,276.88 334×36 | 184,272.88 350×36 |
| name | width | 334px | 350px |
| name | padding | 4px 12px | 4px 10px |
| name | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| name | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| name | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-radius | 8px | 10px |
| name | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| emailField | box | 192,340.88 334×67.25 | 184,336.88 350×67.25 |
| emailField | width | 334px | 350px |
| emailField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailField | font-size | 16px | 14px |
| emailField | line-height | 24px | 20px |
| emailField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| emailLabel | box | 192,340.88 334×19.25 | 184,336.88 350×19.25 |
| emailLabel | width | 334px | 350px |
| emailLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| emailLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| email | box | 192,372.13 334×36 | 184,368.13 350×36 |
| email | width | 334px | 350px |
| email | padding | 4px 12px | 4px 10px |
| email | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| email | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| email | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-radius | 8px | 10px |
| email | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordBlock | box | 192,436.13 334×100.25 | 184,432.13 350×100.25 |
| passwordBlock | width | 334px | 350px |
| passwordBlock | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordBlock | font-size | 16px | 14px |
| passwordBlock | line-height | 24px | 20px |
| passwordBlock | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordRow | box | 192,436.13 334×67.25 | 184,432.13 350×67.25 |
| passwordRow | width | 334px | 350px |
| passwordRow | grid-template-columns | 159px 159px | 167px 167px |
| passwordRow | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordRow | font-size | 16px | 14px |
| passwordRow | line-height | 24px | 20px |
| passwordRow | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordField | box | 192,436.13 159×67.25 | 184,432.13 167×67.25 |
| passwordField | width | 159px | 167px |
| passwordField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordField | font-size | 16px | 14px |
| passwordField | line-height | 24px | 20px |
| passwordField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordLabel | box | 192,436.13 159×19.25 | 184,432.13 167×19.25 |
| passwordLabel | width | 159px | 167px |
| passwordLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| password | box | 192,467.38 159×36 | 184,463.38 167×36 |
| password | width | 159px | 167px |
| password | padding | 4px 12px | 4px 10px |
| password | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| password | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| password | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-radius | 8px | 10px |
| password | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirmField | box | 367,436.13 159×67.25 | 367,432.13 167×67.25 |
| confirmField | width | 159px | 167px |
| confirmField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmField | font-size | 16px | 14px |
| confirmField | line-height | 24px | 20px |
| confirmField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| confirmLabel | box | 367,436.13 159×19.25 | 367,432.13 167×19.25 |
| confirmLabel | width | 159px | 167px |
| confirmLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| confirmLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirm | box | 367,467.38 159×36 | 367,463.38 167×36 |
| confirm | width | 159px | 167px |
| confirm | padding | 4px 12px | 4px 10px |
| confirm | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| confirm | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-radius | 8px | 10px |
| confirm | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordHelp | box | 192,515.38 334×21 | 184,511.38 350×21 |
| passwordHelp | width | 334px | 350px |
| passwordHelp | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordHelp | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| submitField | box | 192,564.38 334×69 | 184,560.38 350×65 |
| submitField | width | 334px | 350px |
| submitField | height | 69px | 65px |
| submitField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submitField | font-size | 16px | 14px |
| submitField | line-height | 24px | 20px |
| submitField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| submit | box | 192,564.38 334×36 | 184,560.38 350×32 |
| submit | width | 334px | 350px |
| submit | height | 36px | 32px |
| submit | padding | 8px 16px | 4px 10px |
| submit | gap | 8px | 6px |
| submit | row-gap | 8px | 6px |
| submit | column-gap | 8px | 6px |
| submit | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submit | text-wrap | nowrap | wrap |
| submit | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) |
| submit | border-top | none | 1px solid transparent |
| submit | border-right | none | 1px solid transparent |
| submit | border-bottom | none | 1px solid transparent |
| submit | border-left | none | 1px solid transparent |
| submit | border-radius | 8px | 10px |
| submit | cursor | default | pointer |
| submit | transition | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1) |
| status | (part) | absent | present |
| signInLine | box | 192,612.38 334×21 | 184,604.38 350×21 |
| signInLine | width | 334px | 350px |
| signInLine | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLine | text-wrap | wrap | balance |
| signInLine | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| signInLink | box | 424,613.38 43×18 | 420.48,606.38 42.81×16 |
| signInLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLink | text-wrap | wrap | balance |
| signInLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| terms | box | 167,682.38 384×42 | 167,666.38 384×42 |
| terms | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| terms | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| termsLink | box | 271,683.38 241×39 | 275.09,668.38 228.91×37 |
| termsLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| termsLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| privacyLink | box | 352,704.38 92×18 | 352.92,689.38 86.09×16 |
| privacyLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| privacyLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |

#### logoFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| brand | outline | rgba(161, 161, 161, 0.5) auto 1px | rgb(115, 115, 115) solid 2px |
| brand | outline-offset | 1px | 2px |

#### nameFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### emptySubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### badEmail, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| email | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| email | outline | none | rgb(115, 115, 115) solid 2px |
| email | outline-offset | - | 2px |

#### shortPassword, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| password | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | outline | none | rgb(115, 115, 115) solid 2px |
| password | outline-offset | - | 2px |

#### mismatch, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### filled, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### submitted, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| column | box | 167,92.63 384×631.75 | 167,82.63 384×651.75 |
| column | height | 631.75px | 651.75px |
| brand | box | 307,92.63 104×24 | 307.42,82.63 103.14×24 |
| logo | box | 307,92.63 24×24 | 307.42,82.63 24×24 |
| logoIcon | box | 311,96.63 16×16 | 311.42,86.63 16×16 |
| root | box | 167,140.63 384×583.75 | 167,130.63 384×603.75 |
| root | height | 583.75px | 603.75px |
| card | box | 167,140.63 384×517.75 | 167,130.63 384×537.75 |
| card | height | 517.75px | 537.75px |
| header | box | 168,165.63 382×56 | 168,147.63 382×52 |
| title | box | 192,165.63 334×28 | 184,147.63 350×28 |
| description | box | 192,201.63 334×20 | 184,179.63 350×20 |
| content | box | 168,245.63 382×387.75 | 168,215.63 382×435.75 |
| content | height | 387.75px | 435.75px |
| form | box | 192,245.63 334×387.75 | 184,215.63 350×435.75 |
| form | height | 387.75px | 435.75px |
| fieldGroup | box | 192,245.63 334×387.75 | 184,215.63 350×435.75 |
| fieldGroup | height | 387.75px | 435.75px |
| nameField | box | 192,245.63 334×67.25 | 184,215.63 350×67.25 |
| nameLabel | box | 192,245.63 334×19.25 | 184,215.63 350×19.25 |
| name | box | 192,276.88 334×36 | 184,246.88 350×36 |
| emailField | box | 192,340.88 334×67.25 | 184,310.88 350×67.25 |
| emailLabel | box | 192,340.88 334×19.25 | 184,310.88 350×19.25 |
| email | box | 192,372.13 334×36 | 184,342.13 350×36 |
| passwordBlock | box | 192,436.13 334×100.25 | 184,406.13 350×100.25 |
| passwordRow | box | 192,436.13 334×67.25 | 184,406.13 350×67.25 |
| passwordField | box | 192,436.13 159×67.25 | 184,406.13 167×67.25 |
| passwordLabel | box | 192,436.13 159×19.25 | 184,406.13 167×19.25 |
| password | box | 192,467.38 159×36 | 184,437.38 167×36 |
| confirmField | box | 367,436.13 159×67.25 | 367,406.13 167×67.25 |
| confirmLabel | box | 367,436.13 159×19.25 | 367,406.13 167×19.25 |
| confirm | box | 367,467.38 159×36 | 367,437.38 167×36 |
| confirm | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |
| passwordHelp | box | 192,515.38 334×21 | 184,485.38 350×21 |
| submitField | box | 192,564.38 334×69 | 184,534.38 350×117 |
| submitField | height | 69px | 117px |
| submit | box | 192,564.38 334×36 | 184,534.38 350×32 |
| signInLine | box | 192,612.38 334×21 | 184,630.38 350×21 |
| signInLink | box | 424,613.38 43×18 | 420.48,632.38 42.81×16 |
| terms | box | 167,682.38 384×42 | 167,692.38 384×42 |
| termsLink | box | 271,683.38 241×39 | 275.09,694.38 228.91×37 |
| privacyLink | box | 352,704.38 92×18 | 352.92,715.38 86.09×16 |

#### hoverSubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | background-color | rgba(0, 0, 0, 0.9) | rgba(22, 22, 22, 0.8) |

#### hoverSignIn, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| signInLink | color | rgb(0, 0, 0) | rgb(23, 23, 23) |

#### submitFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none |
| submit | outline | none | rgb(115, 115, 115) solid 2px |
| submit | outline-offset | - | 2px |

## standalone-desktop-dark

**Focus order, the same on both:** a "Acme Inc." → input[text] "Full Name" → input[email] "Email" → input[password] "Password" → input[password] "Confirm Password" → button[submit] "Create Account" → a "Sign in" → a "Terms of Service" → a "Privacy Policy" → (left the block)

### Behavior

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| logoFocus | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| nameFocus | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| emptySubmit | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| badEmail | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| shortPassword | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Password" · sent nothing · password: Please lengthen this text to 8 characters or more (you are currently using 5 characters).; confirm-password: Please lengthen this text to 8 characters or more (you are currently using 5 characters). · scroll 0 |
| mismatch | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · confirm-password: Passwords don't match. · scroll 0 |
| filled | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0 | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0 |
| submitted | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · status "Demo: nothing was sent. Your app would create an account for ada@example.com here." · every field valid · scroll 0 |
| hoverSubmit | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| hoverSignIn | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| submitFocus | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0 | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0 |
| scrolled | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |

### Values that differ, shadcn → after

#### rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| page | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| page | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| column | box | 448,84.13 384×631.75 | 448,100.13 384×599.75 |
| column | height | 631.75px | 599.75px |
| column | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| column | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| brand | box | 588,84.13 104×24 | 588.42,100.13 103.14×24 |
| brand | width | 104px | 103.141px |
| brand | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| brand | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| logo | tag | div | span |
| logo | box | 588,84.13 24×24 | 588.42,100.13 24×24 |
| logo | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| logoIcon | box | 592,88.13 16×16 | 592.42,104.13 16×16 |
| logoIcon | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | box | 448,132.13 384×583.75 | 448,148.13 384×551.75 |
| root | height | 583.75px | 551.75px |
| root | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| card | box | 448,132.13 384×517.75 | 448,148.13 384×485.75 |
| card | height | 517.75px | 485.75px |
| card | padding | 24px 0px | 16px 0px |
| card | gap | 24px | 16px |
| card | row-gap | 24px | 16px |
| card | column-gap | 24px | 16px |
| card | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card | font-size | 16px | 14px |
| card | line-height | 24px | 20px |
| card | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | box-shadow | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none |
| header | box | 449,157.13 382×56 | 449,165.13 382×52 |
| header | height | 56px | 52px |
| header | padding | 0px 24px | 0px 16px |
| header | gap | 8px | 4px |
| header | row-gap | 8px | 4px |
| header | column-gap | 8px | 4px |
| header | align-items | flex-start | start |
| header | grid-template-columns | 334px | 350px |
| header | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| header | font-size | 16px | 14px |
| header | line-height | 24px | 20px |
| header | border-radius | 0px | 14px 14px 0px 0px |
| title | tag | div | h1 |
| title | box | 473,157.13 334×28 | 465,165.13 350×28 |
| title | width | 334px | 350px |
| title | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| title | font-weight | 600 | 500 |
| description | box | 473,193.13 334×20 | 465,197.13 350×20 |
| description | width | 334px | 350px |
| description | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| content | box | 449,237.13 382×387.75 | 449,233.13 382×383.75 |
| content | height | 387.75px | 383.75px |
| content | padding | 0px 24px | 0px 16px |
| content | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| content | font-size | 16px | 14px |
| content | line-height | 24px | 20px |
| form | box | 473,237.13 334×387.75 | 465,233.13 350×383.75 |
| form | width | 334px | 350px |
| form | height | 387.75px | 383.75px |
| form | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| form | font-size | 16px | 14px |
| form | line-height | 24px | 20px |
| fieldGroup | box | 473,237.13 334×387.75 | 465,233.13 350×383.75 |
| fieldGroup | width | 334px | 350px |
| fieldGroup | height | 387.75px | 383.75px |
| fieldGroup | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| fieldGroup | font-size | 16px | 14px |
| fieldGroup | line-height | 24px | 20px |
| nameField | box | 473,237.13 334×67.25 | 465,233.13 350×67.25 |
| nameField | width | 334px | 350px |
| nameField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameField | font-size | 16px | 14px |
| nameField | line-height | 24px | 20px |
| nameLabel | box | 473,237.13 334×19.25 | 465,233.13 350×19.25 |
| nameLabel | width | 334px | 350px |
| nameLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| name | box | 473,268.38 334×36 | 465,264.38 350×36 |
| name | width | 334px | 350px |
| name | padding | 4px 12px | 4px 10px |
| name | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| name | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| name | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-radius | 8px | 10px |
| name | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| emailField | box | 473,332.38 334×67.25 | 465,328.38 350×67.25 |
| emailField | width | 334px | 350px |
| emailField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailField | font-size | 16px | 14px |
| emailField | line-height | 24px | 20px |
| emailLabel | box | 473,332.38 334×19.25 | 465,328.38 350×19.25 |
| emailLabel | width | 334px | 350px |
| emailLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| email | box | 473,363.63 334×36 | 465,359.63 350×36 |
| email | width | 334px | 350px |
| email | padding | 4px 12px | 4px 10px |
| email | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| email | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| email | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-radius | 8px | 10px |
| email | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordBlock | box | 473,427.63 334×100.25 | 465,423.63 350×100.25 |
| passwordBlock | width | 334px | 350px |
| passwordBlock | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordBlock | font-size | 16px | 14px |
| passwordBlock | line-height | 24px | 20px |
| passwordRow | box | 473,427.63 334×67.25 | 465,423.63 350×67.25 |
| passwordRow | width | 334px | 350px |
| passwordRow | grid-template-columns | 159px 159px | 167px 167px |
| passwordRow | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordRow | font-size | 16px | 14px |
| passwordRow | line-height | 24px | 20px |
| passwordField | box | 473,427.63 159×67.25 | 465,423.63 167×67.25 |
| passwordField | width | 159px | 167px |
| passwordField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordField | font-size | 16px | 14px |
| passwordField | line-height | 24px | 20px |
| passwordLabel | box | 473,427.63 159×19.25 | 465,423.63 167×19.25 |
| passwordLabel | width | 159px | 167px |
| passwordLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| password | box | 473,458.88 159×36 | 465,454.88 167×36 |
| password | width | 159px | 167px |
| password | padding | 4px 12px | 4px 10px |
| password | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| password | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| password | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-radius | 8px | 10px |
| password | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirmField | box | 648,427.63 159×67.25 | 648,423.63 167×67.25 |
| confirmField | width | 159px | 167px |
| confirmField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmField | font-size | 16px | 14px |
| confirmField | line-height | 24px | 20px |
| confirmLabel | box | 648,427.63 159×19.25 | 648,423.63 167×19.25 |
| confirmLabel | width | 159px | 167px |
| confirmLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirm | box | 648,458.88 159×36 | 648,454.88 167×36 |
| confirm | width | 159px | 167px |
| confirm | padding | 4px 12px | 4px 10px |
| confirm | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirm | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| confirm | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-radius | 8px | 10px |
| confirm | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordHelp | box | 473,506.88 334×21 | 465,502.88 350×21 |
| passwordHelp | width | 334px | 350px |
| passwordHelp | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submitField | box | 473,555.88 334×69 | 465,551.88 350×65 |
| submitField | width | 334px | 350px |
| submitField | height | 69px | 65px |
| submitField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submitField | font-size | 16px | 14px |
| submitField | line-height | 24px | 20px |
| submit | box | 473,555.88 334×36 | 465,551.88 350×32 |
| submit | width | 334px | 350px |
| submit | height | 36px | 32px |
| submit | padding | 8px 16px | 4px 10px |
| submit | gap | 8px | 6px |
| submit | row-gap | 8px | 6px |
| submit | column-gap | 8px | 6px |
| submit | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submit | text-wrap | nowrap | wrap |
| submit | border-top | none | 1px solid transparent |
| submit | border-right | none | 1px solid transparent |
| submit | border-bottom | none | 1px solid transparent |
| submit | border-left | none | 1px solid transparent |
| submit | border-radius | 8px | 10px |
| submit | cursor | default | pointer |
| submit | transition | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1) |
| status | (part) | absent | present |
| signInLine | box | 473,603.88 334×21 | 465,595.88 350×21 |
| signInLine | width | 334px | 350px |
| signInLine | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLine | text-wrap | wrap | balance |
| signInLink | box | 705,604.88 43×18 | 701.48,597.88 42.81×16 |
| signInLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLink | text-wrap | wrap | balance |
| terms | box | 448,673.88 384×42 | 448,657.88 384×42 |
| terms | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| termsLink | box | 552,674.88 241×39 | 556.09,659.88 228.91×37 |
| termsLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| privacyLink | box | 633,695.88 92×18 | 633.92,680.88 86.09×16 |
| privacyLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |

#### logoFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| brand | outline | rgba(116, 116, 116, 0.5) auto 1px | rgb(115, 115, 115) solid 2px |
| brand | outline-offset | 1px | 2px |

#### nameFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### emptySubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### badEmail, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| email | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| email | outline | none | rgb(115, 115, 115) solid 2px |
| email | outline-offset | - | 2px |

#### shortPassword, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| password | outline | none | rgb(115, 115, 115) solid 2px |
| password | outline-offset | - | 2px |

#### mismatch, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### filled, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### submitted, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| column | box | 448,84.13 384×631.75 | 448,74.13 384×651.75 |
| column | height | 631.75px | 651.75px |
| brand | box | 588,84.13 104×24 | 588.42,74.13 103.14×24 |
| logo | box | 588,84.13 24×24 | 588.42,74.13 24×24 |
| logoIcon | box | 592,88.13 16×16 | 592.42,78.13 16×16 |
| root | box | 448,132.13 384×583.75 | 448,122.13 384×603.75 |
| root | height | 583.75px | 603.75px |
| card | box | 448,132.13 384×517.75 | 448,122.13 384×537.75 |
| card | height | 517.75px | 537.75px |
| header | box | 449,157.13 382×56 | 449,139.13 382×52 |
| title | box | 473,157.13 334×28 | 465,139.13 350×28 |
| description | box | 473,193.13 334×20 | 465,171.13 350×20 |
| content | box | 449,237.13 382×387.75 | 449,207.13 382×435.75 |
| content | height | 387.75px | 435.75px |
| form | box | 473,237.13 334×387.75 | 465,207.13 350×435.75 |
| form | height | 387.75px | 435.75px |
| fieldGroup | box | 473,237.13 334×387.75 | 465,207.13 350×435.75 |
| fieldGroup | height | 387.75px | 435.75px |
| nameField | box | 473,237.13 334×67.25 | 465,207.13 350×67.25 |
| nameLabel | box | 473,237.13 334×19.25 | 465,207.13 350×19.25 |
| name | box | 473,268.38 334×36 | 465,238.38 350×36 |
| emailField | box | 473,332.38 334×67.25 | 465,302.38 350×67.25 |
| emailLabel | box | 473,332.38 334×19.25 | 465,302.38 350×19.25 |
| email | box | 473,363.63 334×36 | 465,333.63 350×36 |
| passwordBlock | box | 473,427.63 334×100.25 | 465,397.63 350×100.25 |
| passwordRow | box | 473,427.63 334×67.25 | 465,397.63 350×67.25 |
| passwordField | box | 473,427.63 159×67.25 | 465,397.63 167×67.25 |
| passwordLabel | box | 473,427.63 159×19.25 | 465,397.63 167×19.25 |
| password | box | 473,458.88 159×36 | 465,428.88 167×36 |
| confirmField | box | 648,427.63 159×67.25 | 648,397.63 167×67.25 |
| confirmLabel | box | 648,427.63 159×19.25 | 648,397.63 167×19.25 |
| confirm | box | 648,458.88 159×36 | 648,428.88 167×36 |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |
| passwordHelp | box | 473,506.88 334×21 | 465,476.88 350×21 |
| submitField | box | 473,555.88 334×69 | 465,525.88 350×117 |
| submitField | height | 69px | 117px |
| submit | box | 473,555.88 334×36 | 465,525.88 350×32 |
| signInLine | box | 473,603.88 334×21 | 465,621.88 350×21 |
| signInLink | box | 705,604.88 43×18 | 701.48,623.88 42.81×16 |
| terms | box | 448,673.88 384×42 | 448,683.88 384×42 |
| termsLink | box | 552,674.88 241×39 | 556.09,685.88 228.91×37 |
| privacyLink | box | 633,695.88 92×18 | 633.92,706.88 86.09×16 |

#### hoverSubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | background-color | rgba(230, 230, 230, 0.9) | rgba(229, 229, 229, 0.8) |

#### submitFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none |
| submit | outline | none | rgb(115, 115, 115) solid 2px |
| submit | outline-offset | - | 2px |

## standalone-desktop-light

**Focus order, the same on both:** a "Acme Inc." → input[text] "Full Name" → input[email] "Email" → input[password] "Password" → input[password] "Confirm Password" → button[submit] "Create Account" → a "Sign in" → a "Terms of Service" → a "Privacy Policy" → (left the block)

### Behavior

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| logoFocus | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| nameFocus | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| emptySubmit | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| badEmail | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| shortPassword | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Password" · sent nothing · password: Please lengthen this text to 8 characters or more (you are currently using 5 characters).; confirm-password: Please lengthen this text to 8 characters or more (you are currently using 5 characters). · scroll 0 |
| mismatch | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · confirm-password: Passwords don't match. · scroll 0 |
| filled | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0 | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0 |
| submitted | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · status "Demo: nothing was sent. Your app would create an account for ada@example.com here." · every field valid · scroll 0 |
| hoverSubmit | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| hoverSignIn | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| submitFocus | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0 | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0 |
| scrolled | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |

### Values that differ, shadcn → after

#### rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| page | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| page | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| column | box | 448,84.13 384×631.75 | 448,100.13 384×599.75 |
| column | height | 631.75px | 599.75px |
| column | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| column | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| brand | box | 588,84.13 104×24 | 588.42,100.13 103.14×24 |
| brand | width | 104px | 103.141px |
| brand | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| logo | tag | div | span |
| logo | box | 588,84.13 24×24 | 588.42,100.13 24×24 |
| logo | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| logo | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) |
| logoIcon | box | 592,88.13 16×16 | 592.42,104.13 16×16 |
| logoIcon | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | box | 448,132.13 384×583.75 | 448,148.13 384×551.75 |
| root | height | 583.75px | 551.75px |
| root | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| card | box | 448,132.13 384×517.75 | 448,148.13 384×485.75 |
| card | height | 517.75px | 485.75px |
| card | padding | 24px 0px | 16px 0px |
| card | gap | 24px | 16px |
| card | row-gap | 24px | 16px |
| card | column-gap | 24px | 16px |
| card | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card | font-size | 16px | 14px |
| card | line-height | 24px | 20px |
| card | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| card | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | box-shadow | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none |
| header | box | 449,157.13 382×56 | 449,165.13 382×52 |
| header | height | 56px | 52px |
| header | padding | 0px 24px | 0px 16px |
| header | gap | 8px | 4px |
| header | row-gap | 8px | 4px |
| header | column-gap | 8px | 4px |
| header | align-items | flex-start | start |
| header | grid-template-columns | 334px | 350px |
| header | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| header | font-size | 16px | 14px |
| header | line-height | 24px | 20px |
| header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| header | border-radius | 0px | 14px 14px 0px 0px |
| title | tag | div | h1 |
| title | box | 473,157.13 334×28 | 465,165.13 350×28 |
| title | width | 334px | 350px |
| title | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| title | font-weight | 600 | 500 |
| title | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| description | box | 473,193.13 334×20 | 465,197.13 350×20 |
| description | width | 334px | 350px |
| description | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| description | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| content | box | 449,237.13 382×387.75 | 449,233.13 382×383.75 |
| content | height | 387.75px | 383.75px |
| content | padding | 0px 24px | 0px 16px |
| content | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| content | font-size | 16px | 14px |
| content | line-height | 24px | 20px |
| content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| form | box | 473,237.13 334×387.75 | 465,233.13 350×383.75 |
| form | width | 334px | 350px |
| form | height | 387.75px | 383.75px |
| form | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| form | font-size | 16px | 14px |
| form | line-height | 24px | 20px |
| form | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| fieldGroup | box | 473,237.13 334×387.75 | 465,233.13 350×383.75 |
| fieldGroup | width | 334px | 350px |
| fieldGroup | height | 387.75px | 383.75px |
| fieldGroup | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| fieldGroup | font-size | 16px | 14px |
| fieldGroup | line-height | 24px | 20px |
| fieldGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| nameField | box | 473,237.13 334×67.25 | 465,233.13 350×67.25 |
| nameField | width | 334px | 350px |
| nameField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameField | font-size | 16px | 14px |
| nameField | line-height | 24px | 20px |
| nameField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| nameLabel | box | 473,237.13 334×19.25 | 465,233.13 350×19.25 |
| nameLabel | width | 334px | 350px |
| nameLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| nameLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| name | box | 473,268.38 334×36 | 465,264.38 350×36 |
| name | width | 334px | 350px |
| name | padding | 4px 12px | 4px 10px |
| name | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| name | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| name | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-radius | 8px | 10px |
| name | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| emailField | box | 473,332.38 334×67.25 | 465,328.38 350×67.25 |
| emailField | width | 334px | 350px |
| emailField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailField | font-size | 16px | 14px |
| emailField | line-height | 24px | 20px |
| emailField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| emailLabel | box | 473,332.38 334×19.25 | 465,328.38 350×19.25 |
| emailLabel | width | 334px | 350px |
| emailLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| emailLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| email | box | 473,363.63 334×36 | 465,359.63 350×36 |
| email | width | 334px | 350px |
| email | padding | 4px 12px | 4px 10px |
| email | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| email | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| email | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-radius | 8px | 10px |
| email | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordBlock | box | 473,427.63 334×100.25 | 465,423.63 350×100.25 |
| passwordBlock | width | 334px | 350px |
| passwordBlock | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordBlock | font-size | 16px | 14px |
| passwordBlock | line-height | 24px | 20px |
| passwordBlock | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordRow | box | 473,427.63 334×67.25 | 465,423.63 350×67.25 |
| passwordRow | width | 334px | 350px |
| passwordRow | grid-template-columns | 159px 159px | 167px 167px |
| passwordRow | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordRow | font-size | 16px | 14px |
| passwordRow | line-height | 24px | 20px |
| passwordRow | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordField | box | 473,427.63 159×67.25 | 465,423.63 167×67.25 |
| passwordField | width | 159px | 167px |
| passwordField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordField | font-size | 16px | 14px |
| passwordField | line-height | 24px | 20px |
| passwordField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordLabel | box | 473,427.63 159×19.25 | 465,423.63 167×19.25 |
| passwordLabel | width | 159px | 167px |
| passwordLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| password | box | 473,458.88 159×36 | 465,454.88 167×36 |
| password | width | 159px | 167px |
| password | padding | 4px 12px | 4px 10px |
| password | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| password | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| password | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-radius | 8px | 10px |
| password | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirmField | box | 648,427.63 159×67.25 | 648,423.63 167×67.25 |
| confirmField | width | 159px | 167px |
| confirmField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmField | font-size | 16px | 14px |
| confirmField | line-height | 24px | 20px |
| confirmField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| confirmLabel | box | 648,427.63 159×19.25 | 648,423.63 167×19.25 |
| confirmLabel | width | 159px | 167px |
| confirmLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| confirmLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirm | box | 648,458.88 159×36 | 648,454.88 167×36 |
| confirm | width | 159px | 167px |
| confirm | padding | 4px 12px | 4px 10px |
| confirm | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| confirm | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-radius | 8px | 10px |
| confirm | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordHelp | box | 473,506.88 334×21 | 465,502.88 350×21 |
| passwordHelp | width | 334px | 350px |
| passwordHelp | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordHelp | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| submitField | box | 473,555.88 334×69 | 465,551.88 350×65 |
| submitField | width | 334px | 350px |
| submitField | height | 69px | 65px |
| submitField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submitField | font-size | 16px | 14px |
| submitField | line-height | 24px | 20px |
| submitField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| submit | box | 473,555.88 334×36 | 465,551.88 350×32 |
| submit | width | 334px | 350px |
| submit | height | 36px | 32px |
| submit | padding | 8px 16px | 4px 10px |
| submit | gap | 8px | 6px |
| submit | row-gap | 8px | 6px |
| submit | column-gap | 8px | 6px |
| submit | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submit | text-wrap | nowrap | wrap |
| submit | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) |
| submit | border-top | none | 1px solid transparent |
| submit | border-right | none | 1px solid transparent |
| submit | border-bottom | none | 1px solid transparent |
| submit | border-left | none | 1px solid transparent |
| submit | border-radius | 8px | 10px |
| submit | cursor | default | pointer |
| submit | transition | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1) |
| status | (part) | absent | present |
| signInLine | box | 473,603.88 334×21 | 465,595.88 350×21 |
| signInLine | width | 334px | 350px |
| signInLine | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLine | text-wrap | wrap | balance |
| signInLine | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| signInLink | box | 705,604.88 43×18 | 701.48,597.88 42.81×16 |
| signInLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLink | text-wrap | wrap | balance |
| signInLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| terms | box | 448,673.88 384×42 | 448,657.88 384×42 |
| terms | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| terms | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| termsLink | box | 552,674.88 241×39 | 556.09,659.88 228.91×37 |
| termsLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| termsLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| privacyLink | box | 633,695.88 92×18 | 633.92,680.88 86.09×16 |
| privacyLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| privacyLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |

#### logoFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| brand | outline | rgba(161, 161, 161, 0.5) auto 1px | rgb(115, 115, 115) solid 2px |
| brand | outline-offset | 1px | 2px |

#### nameFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### emptySubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### badEmail, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| email | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| email | outline | none | rgb(115, 115, 115) solid 2px |
| email | outline-offset | - | 2px |

#### shortPassword, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| password | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | outline | none | rgb(115, 115, 115) solid 2px |
| password | outline-offset | - | 2px |

#### mismatch, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### filled, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### submitted, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| column | box | 448,84.13 384×631.75 | 448,74.13 384×651.75 |
| column | height | 631.75px | 651.75px |
| brand | box | 588,84.13 104×24 | 588.42,74.13 103.14×24 |
| logo | box | 588,84.13 24×24 | 588.42,74.13 24×24 |
| logoIcon | box | 592,88.13 16×16 | 592.42,78.13 16×16 |
| root | box | 448,132.13 384×583.75 | 448,122.13 384×603.75 |
| root | height | 583.75px | 603.75px |
| card | box | 448,132.13 384×517.75 | 448,122.13 384×537.75 |
| card | height | 517.75px | 537.75px |
| header | box | 449,157.13 382×56 | 449,139.13 382×52 |
| title | box | 473,157.13 334×28 | 465,139.13 350×28 |
| description | box | 473,193.13 334×20 | 465,171.13 350×20 |
| content | box | 449,237.13 382×387.75 | 449,207.13 382×435.75 |
| content | height | 387.75px | 435.75px |
| form | box | 473,237.13 334×387.75 | 465,207.13 350×435.75 |
| form | height | 387.75px | 435.75px |
| fieldGroup | box | 473,237.13 334×387.75 | 465,207.13 350×435.75 |
| fieldGroup | height | 387.75px | 435.75px |
| nameField | box | 473,237.13 334×67.25 | 465,207.13 350×67.25 |
| nameLabel | box | 473,237.13 334×19.25 | 465,207.13 350×19.25 |
| name | box | 473,268.38 334×36 | 465,238.38 350×36 |
| emailField | box | 473,332.38 334×67.25 | 465,302.38 350×67.25 |
| emailLabel | box | 473,332.38 334×19.25 | 465,302.38 350×19.25 |
| email | box | 473,363.63 334×36 | 465,333.63 350×36 |
| passwordBlock | box | 473,427.63 334×100.25 | 465,397.63 350×100.25 |
| passwordRow | box | 473,427.63 334×67.25 | 465,397.63 350×67.25 |
| passwordField | box | 473,427.63 159×67.25 | 465,397.63 167×67.25 |
| passwordLabel | box | 473,427.63 159×19.25 | 465,397.63 167×19.25 |
| password | box | 473,458.88 159×36 | 465,428.88 167×36 |
| confirmField | box | 648,427.63 159×67.25 | 648,397.63 167×67.25 |
| confirmLabel | box | 648,427.63 159×19.25 | 648,397.63 167×19.25 |
| confirm | box | 648,458.88 159×36 | 648,428.88 167×36 |
| confirm | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |
| passwordHelp | box | 473,506.88 334×21 | 465,476.88 350×21 |
| submitField | box | 473,555.88 334×69 | 465,525.88 350×117 |
| submitField | height | 69px | 117px |
| submit | box | 473,555.88 334×36 | 465,525.88 350×32 |
| signInLine | box | 473,603.88 334×21 | 465,621.88 350×21 |
| signInLink | box | 705,604.88 43×18 | 701.48,623.88 42.81×16 |
| terms | box | 448,673.88 384×42 | 448,683.88 384×42 |
| termsLink | box | 552,674.88 241×39 | 556.09,685.88 228.91×37 |
| privacyLink | box | 633,695.88 92×18 | 633.92,706.88 86.09×16 |

#### hoverSubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | background-color | rgba(0, 0, 0, 0.9) | rgba(22, 22, 22, 0.8) |

#### hoverSignIn, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| signInLink | color | rgb(0, 0, 0) | rgb(23, 23, 23) |

#### submitFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none |
| submit | outline | none | rgb(115, 115, 115) solid 2px |
| submit | outline-offset | - | 2px |

## standalone-phone-dark

**Focus order, the same on both:** a "Acme Inc." → input[text] "Full Name" → input[email] "Email" → input[password] "Password" → input[password] "Confirm Password" → button[submit] "Create Account" → a "Sign in" → a "Terms of Service" → a "Privacy Policy" → (left the block)

### Behavior

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| logoFocus | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| nameFocus | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| emptySubmit | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| badEmail | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| shortPassword | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Password" · sent nothing · password: Please lengthen this text to 8 characters or more (you are currently using 5 characters).; confirm-password: Please lengthen this text to 8 characters or more (you are currently using 5 characters). · scroll 0 |
| mismatch | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · confirm-password: Passwords don't match. · scroll 0 |
| filled | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0 | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0 |
| submitted | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · status "Demo: nothing was sent. Your app would create an account for ada@example.com here." · every field valid · scroll 0 |
| hoverSubmit | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| hoverSignIn | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| submitFocus | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0 | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0 |
| scrolled | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |

### Values that differ, shadcn → after

#### rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| page | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| page | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| column | box | 24,96.13 342×651.75 | 24,122.13 342×599.75 |
| column | height | 651.75px | 599.75px |
| column | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| column | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| brand | box | 143,96.13 104×24 | 143.42,122.13 103.14×24 |
| brand | width | 104px | 103.141px |
| brand | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| brand | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| logo | tag | div | span |
| logo | box | 143,96.13 24×24 | 143.42,122.13 24×24 |
| logo | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| logoIcon | box | 147,100.13 16×16 | 147.42,126.13 16×16 |
| logoIcon | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | box | 24,144.13 342×603.75 | 24,170.13 342×551.75 |
| root | height | 603.75px | 551.75px |
| root | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| card | box | 24,144.13 342×537.75 | 24,170.13 342×485.75 |
| card | height | 537.75px | 485.75px |
| card | padding | 24px 0px | 16px 0px |
| card | gap | 24px | 16px |
| card | row-gap | 24px | 16px |
| card | column-gap | 24px | 16px |
| card | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card | font-size | 16px | 14px |
| card | line-height | 24px | 20px |
| card | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | box-shadow | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none |
| header | box | 25,169.13 340×76 | 25,187.13 340×52 |
| header | height | 76px | 52px |
| header | padding | 0px 24px | 0px 16px |
| header | gap | 8px | 4px |
| header | row-gap | 8px | 4px |
| header | column-gap | 8px | 4px |
| header | align-items | flex-start | start |
| header | grid-template-columns | 292px | 308px |
| header | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| header | font-size | 16px | 14px |
| header | line-height | 24px | 20px |
| header | border-radius | 0px | 14px 14px 0px 0px |
| title | tag | div | h1 |
| title | box | 49,169.13 292×28 | 41,187.13 308×28 |
| title | width | 292px | 308px |
| title | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| title | font-weight | 600 | 500 |
| description | box | 49,205.13 292×40 | 41,219.13 308×20 |
| description | width | 292px | 308px |
| description | height | 40px | 20px |
| description | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| content | box | 25,269.13 340×387.75 | 25,255.13 340×383.75 |
| content | height | 387.75px | 383.75px |
| content | padding | 0px 24px | 0px 16px |
| content | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| content | font-size | 16px | 14px |
| content | line-height | 24px | 20px |
| form | box | 49,269.13 292×387.75 | 41,255.13 308×383.75 |
| form | width | 292px | 308px |
| form | height | 387.75px | 383.75px |
| form | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| form | font-size | 16px | 14px |
| form | line-height | 24px | 20px |
| fieldGroup | box | 49,269.13 292×387.75 | 41,255.13 308×383.75 |
| fieldGroup | width | 292px | 308px |
| fieldGroup | height | 387.75px | 383.75px |
| fieldGroup | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| fieldGroup | font-size | 16px | 14px |
| fieldGroup | line-height | 24px | 20px |
| nameField | box | 49,269.13 292×67.25 | 41,255.13 308×67.25 |
| nameField | width | 292px | 308px |
| nameField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameField | font-size | 16px | 14px |
| nameField | line-height | 24px | 20px |
| nameLabel | box | 49,269.13 292×19.25 | 41,255.13 308×19.25 |
| nameLabel | width | 292px | 308px |
| nameLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| name | box | 49,300.38 292×36 | 41,286.38 308×36 |
| name | width | 292px | 308px |
| name | padding | 4px 12px | 4px 10px |
| name | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| name | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| name | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-radius | 8px | 10px |
| name | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| emailField | box | 49,364.38 292×67.25 | 41,350.38 308×67.25 |
| emailField | width | 292px | 308px |
| emailField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailField | font-size | 16px | 14px |
| emailField | line-height | 24px | 20px |
| emailLabel | box | 49,364.38 292×19.25 | 41,350.38 308×19.25 |
| emailLabel | width | 292px | 308px |
| emailLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| email | box | 49,395.63 292×36 | 41,381.63 308×36 |
| email | width | 292px | 308px |
| email | padding | 4px 12px | 4px 10px |
| email | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| email | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| email | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-radius | 8px | 10px |
| email | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordBlock | box | 49,459.63 292×100.25 | 41,445.63 308×100.25 |
| passwordBlock | width | 292px | 308px |
| passwordBlock | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordBlock | font-size | 16px | 14px |
| passwordBlock | line-height | 24px | 20px |
| passwordRow | box | 49,459.63 292×67.25 | 41,445.63 308×67.25 |
| passwordRow | width | 292px | 308px |
| passwordRow | grid-template-columns | 138px 138px | 146px 146px |
| passwordRow | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordRow | font-size | 16px | 14px |
| passwordRow | line-height | 24px | 20px |
| passwordField | box | 49,459.63 138×67.25 | 41,445.63 146×67.25 |
| passwordField | width | 138px | 146px |
| passwordField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordField | font-size | 16px | 14px |
| passwordField | line-height | 24px | 20px |
| passwordLabel | box | 49,459.63 138×19.25 | 41,445.63 146×19.25 |
| passwordLabel | width | 138px | 146px |
| passwordLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| password | box | 49,490.88 138×36 | 41,476.88 146×36 |
| password | width | 138px | 146px |
| password | padding | 4px 12px | 4px 10px |
| password | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| password | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| password | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-radius | 8px | 10px |
| password | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirmField | box | 203,459.63 138×67.25 | 203,445.63 146×67.25 |
| confirmField | width | 138px | 146px |
| confirmField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmField | font-size | 16px | 14px |
| confirmField | line-height | 24px | 20px |
| confirmLabel | box | 203,459.63 138×19.25 | 203,445.63 146×19.25 |
| confirmLabel | width | 138px | 146px |
| confirmLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirm | box | 203,490.88 138×36 | 203,476.88 146×36 |
| confirm | width | 138px | 146px |
| confirm | padding | 4px 12px | 4px 10px |
| confirm | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirm | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| confirm | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-radius | 8px | 10px |
| confirm | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordHelp | box | 49,538.88 292×21 | 41,524.88 308×21 |
| passwordHelp | width | 292px | 308px |
| passwordHelp | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submitField | box | 49,587.88 292×69 | 41,573.88 308×65 |
| submitField | width | 292px | 308px |
| submitField | height | 69px | 65px |
| submitField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submitField | font-size | 16px | 14px |
| submitField | line-height | 24px | 20px |
| submit | box | 49,587.88 292×36 | 41,573.88 308×32 |
| submit | width | 292px | 308px |
| submit | height | 36px | 32px |
| submit | padding | 8px 16px | 4px 10px |
| submit | gap | 8px | 6px |
| submit | row-gap | 8px | 6px |
| submit | column-gap | 8px | 6px |
| submit | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submit | text-wrap | nowrap | wrap |
| submit | border-top | none | 1px solid transparent |
| submit | border-right | none | 1px solid transparent |
| submit | border-bottom | none | 1px solid transparent |
| submit | border-left | none | 1px solid transparent |
| submit | border-radius | 8px | 10px |
| submit | cursor | default | pointer |
| submit | transition | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1) |
| status | (part) | absent | present |
| signInLine | box | 49,635.88 292×21 | 41,617.88 308×21 |
| signInLine | width | 292px | 308px |
| signInLine | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLine | text-wrap | wrap | balance |
| signInLink | box | 260,636.88 43×18 | 256.48,619.88 42.81×16 |
| signInLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLink | text-wrap | wrap | balance |
| terms | box | 24,705.88 342×42 | 24,679.88 342×42 |
| terms | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| termsLink | box | 98,706.88 241×39 | 111.09,681.88 228.91×37 |
| termsLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| privacyLink | box | 197,727.88 92×18 | 188.92,702.88 86.09×16 |
| privacyLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |

#### logoFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| brand | outline | rgba(116, 116, 116, 0.5) auto 1px | rgb(115, 115, 115) solid 2px |
| brand | outline-offset | 1px | 2px |

#### nameFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### emptySubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### badEmail, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| email | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| email | outline | none | rgb(115, 115, 115) solid 2px |
| email | outline-offset | - | 2px |

#### shortPassword, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| password | outline | none | rgb(115, 115, 115) solid 2px |
| password | outline-offset | - | 2px |

#### mismatch, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### filled, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### submitted, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| brand | box | 143,96.13 104×24 | 143.42,96.13 103.14×24 |
| logo | box | 143,96.13 24×24 | 143.42,96.13 24×24 |
| logoIcon | box | 147,100.13 16×16 | 147.42,100.13 16×16 |
| header | box | 25,169.13 340×76 | 25,161.13 340×52 |
| title | box | 49,169.13 292×28 | 41,161.13 308×28 |
| description | box | 49,205.13 292×40 | 41,193.13 308×20 |
| content | box | 25,269.13 340×387.75 | 25,229.13 340×435.75 |
| content | height | 387.75px | 435.75px |
| form | box | 49,269.13 292×387.75 | 41,229.13 308×435.75 |
| form | height | 387.75px | 435.75px |
| fieldGroup | box | 49,269.13 292×387.75 | 41,229.13 308×435.75 |
| fieldGroup | height | 387.75px | 435.75px |
| nameField | box | 49,269.13 292×67.25 | 41,229.13 308×67.25 |
| nameLabel | box | 49,269.13 292×19.25 | 41,229.13 308×19.25 |
| name | box | 49,300.38 292×36 | 41,260.38 308×36 |
| emailField | box | 49,364.38 292×67.25 | 41,324.38 308×67.25 |
| emailLabel | box | 49,364.38 292×19.25 | 41,324.38 308×19.25 |
| email | box | 49,395.63 292×36 | 41,355.63 308×36 |
| passwordBlock | box | 49,459.63 292×100.25 | 41,419.63 308×100.25 |
| passwordRow | box | 49,459.63 292×67.25 | 41,419.63 308×67.25 |
| passwordField | box | 49,459.63 138×67.25 | 41,419.63 146×67.25 |
| passwordLabel | box | 49,459.63 138×19.25 | 41,419.63 146×19.25 |
| password | box | 49,490.88 138×36 | 41,450.88 146×36 |
| confirmField | box | 203,459.63 138×67.25 | 203,419.63 146×67.25 |
| confirmLabel | box | 203,459.63 138×19.25 | 203,419.63 146×19.25 |
| confirm | box | 203,490.88 138×36 | 203,450.88 146×36 |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |
| passwordHelp | box | 49,538.88 292×21 | 41,498.88 308×21 |
| submitField | box | 49,587.88 292×69 | 41,547.88 308×117 |
| submitField | height | 69px | 117px |
| submit | box | 49,587.88 292×36 | 41,547.88 308×32 |
| signInLine | box | 49,635.88 292×21 | 41,643.88 308×21 |
| signInLink | box | 260,636.88 43×18 | 256.48,645.88 42.81×16 |
| termsLink | box | 98,706.88 241×39 | 111.09,707.88 228.91×37 |
| privacyLink | box | 197,727.88 92×18 | 188.92,728.88 86.09×16 |

#### hoverSubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | background-color | rgba(230, 230, 230, 0.9) | rgba(229, 229, 229, 0.8) |

#### submitFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none |
| submit | outline | none | rgb(115, 115, 115) solid 2px |
| submit | outline-offset | - | 2px |

## standalone-phone-light

**Focus order, the same on both:** a "Acme Inc." → input[text] "Full Name" → input[email] "Email" → input[password] "Password" → input[password] "Confirm Password" → button[submit] "Create Account" → a "Sign in" → a "Terms of Service" → a "Privacy Policy" → (left the block)

### Behavior

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| logoFocus | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| nameFocus | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| emptySubmit | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| badEmail | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| shortPassword | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Password" · sent nothing · password: Please lengthen this text to 8 characters or more (you are currently using 5 characters).; confirm-password: Please lengthen this text to 8 characters or more (you are currently using 5 characters). · scroll 0 |
| mismatch | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · confirm-password: Passwords don't match. · scroll 0 |
| filled | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0 | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0 |
| submitted | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · status "Demo: nothing was sent. Your app would create an account for ada@example.com here." · every field valid · scroll 0 |
| hoverSubmit | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| hoverSignIn | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| submitFocus | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0 | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0 |
| scrolled | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |

### Values that differ, shadcn → after

#### rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| page | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| page | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| column | box | 24,96.13 342×651.75 | 24,122.13 342×599.75 |
| column | height | 651.75px | 599.75px |
| column | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| column | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| brand | box | 143,96.13 104×24 | 143.42,122.13 103.14×24 |
| brand | width | 104px | 103.141px |
| brand | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| logo | tag | div | span |
| logo | box | 143,96.13 24×24 | 143.42,122.13 24×24 |
| logo | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| logo | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) |
| logoIcon | box | 147,100.13 16×16 | 147.42,126.13 16×16 |
| logoIcon | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | box | 24,144.13 342×603.75 | 24,170.13 342×551.75 |
| root | height | 603.75px | 551.75px |
| root | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| card | box | 24,144.13 342×537.75 | 24,170.13 342×485.75 |
| card | height | 537.75px | 485.75px |
| card | padding | 24px 0px | 16px 0px |
| card | gap | 24px | 16px |
| card | row-gap | 24px | 16px |
| card | column-gap | 24px | 16px |
| card | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card | font-size | 16px | 14px |
| card | line-height | 24px | 20px |
| card | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| card | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | box-shadow | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none |
| header | box | 25,169.13 340×76 | 25,187.13 340×52 |
| header | height | 76px | 52px |
| header | padding | 0px 24px | 0px 16px |
| header | gap | 8px | 4px |
| header | row-gap | 8px | 4px |
| header | column-gap | 8px | 4px |
| header | align-items | flex-start | start |
| header | grid-template-columns | 292px | 308px |
| header | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| header | font-size | 16px | 14px |
| header | line-height | 24px | 20px |
| header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| header | border-radius | 0px | 14px 14px 0px 0px |
| title | tag | div | h1 |
| title | box | 49,169.13 292×28 | 41,187.13 308×28 |
| title | width | 292px | 308px |
| title | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| title | font-weight | 600 | 500 |
| title | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| description | box | 49,205.13 292×40 | 41,219.13 308×20 |
| description | width | 292px | 308px |
| description | height | 40px | 20px |
| description | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| description | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| content | box | 25,269.13 340×387.75 | 25,255.13 340×383.75 |
| content | height | 387.75px | 383.75px |
| content | padding | 0px 24px | 0px 16px |
| content | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| content | font-size | 16px | 14px |
| content | line-height | 24px | 20px |
| content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| form | box | 49,269.13 292×387.75 | 41,255.13 308×383.75 |
| form | width | 292px | 308px |
| form | height | 387.75px | 383.75px |
| form | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| form | font-size | 16px | 14px |
| form | line-height | 24px | 20px |
| form | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| fieldGroup | box | 49,269.13 292×387.75 | 41,255.13 308×383.75 |
| fieldGroup | width | 292px | 308px |
| fieldGroup | height | 387.75px | 383.75px |
| fieldGroup | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| fieldGroup | font-size | 16px | 14px |
| fieldGroup | line-height | 24px | 20px |
| fieldGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| nameField | box | 49,269.13 292×67.25 | 41,255.13 308×67.25 |
| nameField | width | 292px | 308px |
| nameField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameField | font-size | 16px | 14px |
| nameField | line-height | 24px | 20px |
| nameField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| nameLabel | box | 49,269.13 292×19.25 | 41,255.13 308×19.25 |
| nameLabel | width | 292px | 308px |
| nameLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| nameLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| name | box | 49,300.38 292×36 | 41,286.38 308×36 |
| name | width | 292px | 308px |
| name | padding | 4px 12px | 4px 10px |
| name | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| name | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| name | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-radius | 8px | 10px |
| name | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| emailField | box | 49,364.38 292×67.25 | 41,350.38 308×67.25 |
| emailField | width | 292px | 308px |
| emailField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailField | font-size | 16px | 14px |
| emailField | line-height | 24px | 20px |
| emailField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| emailLabel | box | 49,364.38 292×19.25 | 41,350.38 308×19.25 |
| emailLabel | width | 292px | 308px |
| emailLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| emailLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| email | box | 49,395.63 292×36 | 41,381.63 308×36 |
| email | width | 292px | 308px |
| email | padding | 4px 12px | 4px 10px |
| email | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| email | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| email | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-radius | 8px | 10px |
| email | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordBlock | box | 49,459.63 292×100.25 | 41,445.63 308×100.25 |
| passwordBlock | width | 292px | 308px |
| passwordBlock | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordBlock | font-size | 16px | 14px |
| passwordBlock | line-height | 24px | 20px |
| passwordBlock | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordRow | box | 49,459.63 292×67.25 | 41,445.63 308×67.25 |
| passwordRow | width | 292px | 308px |
| passwordRow | grid-template-columns | 138px 138px | 146px 146px |
| passwordRow | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordRow | font-size | 16px | 14px |
| passwordRow | line-height | 24px | 20px |
| passwordRow | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordField | box | 49,459.63 138×67.25 | 41,445.63 146×67.25 |
| passwordField | width | 138px | 146px |
| passwordField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordField | font-size | 16px | 14px |
| passwordField | line-height | 24px | 20px |
| passwordField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordLabel | box | 49,459.63 138×19.25 | 41,445.63 146×19.25 |
| passwordLabel | width | 138px | 146px |
| passwordLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| password | box | 49,490.88 138×36 | 41,476.88 146×36 |
| password | width | 138px | 146px |
| password | padding | 4px 12px | 4px 10px |
| password | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| password | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| password | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-radius | 8px | 10px |
| password | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirmField | box | 203,459.63 138×67.25 | 203,445.63 146×67.25 |
| confirmField | width | 138px | 146px |
| confirmField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmField | font-size | 16px | 14px |
| confirmField | line-height | 24px | 20px |
| confirmField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| confirmLabel | box | 203,459.63 138×19.25 | 203,445.63 146×19.25 |
| confirmLabel | width | 138px | 146px |
| confirmLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| confirmLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirm | box | 203,490.88 138×36 | 203,476.88 146×36 |
| confirm | width | 138px | 146px |
| confirm | padding | 4px 12px | 4px 10px |
| confirm | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| confirm | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-radius | 8px | 10px |
| confirm | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordHelp | box | 49,538.88 292×21 | 41,524.88 308×21 |
| passwordHelp | width | 292px | 308px |
| passwordHelp | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordHelp | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| submitField | box | 49,587.88 292×69 | 41,573.88 308×65 |
| submitField | width | 292px | 308px |
| submitField | height | 69px | 65px |
| submitField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submitField | font-size | 16px | 14px |
| submitField | line-height | 24px | 20px |
| submitField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| submit | box | 49,587.88 292×36 | 41,573.88 308×32 |
| submit | width | 292px | 308px |
| submit | height | 36px | 32px |
| submit | padding | 8px 16px | 4px 10px |
| submit | gap | 8px | 6px |
| submit | row-gap | 8px | 6px |
| submit | column-gap | 8px | 6px |
| submit | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submit | text-wrap | nowrap | wrap |
| submit | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) |
| submit | border-top | none | 1px solid transparent |
| submit | border-right | none | 1px solid transparent |
| submit | border-bottom | none | 1px solid transparent |
| submit | border-left | none | 1px solid transparent |
| submit | border-radius | 8px | 10px |
| submit | cursor | default | pointer |
| submit | transition | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1) |
| status | (part) | absent | present |
| signInLine | box | 49,635.88 292×21 | 41,617.88 308×21 |
| signInLine | width | 292px | 308px |
| signInLine | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLine | text-wrap | wrap | balance |
| signInLine | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| signInLink | box | 260,636.88 43×18 | 256.48,619.88 42.81×16 |
| signInLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLink | text-wrap | wrap | balance |
| signInLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| terms | box | 24,705.88 342×42 | 24,679.88 342×42 |
| terms | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| terms | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| termsLink | box | 98,706.88 241×39 | 111.09,681.88 228.91×37 |
| termsLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| termsLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| privacyLink | box | 197,727.88 92×18 | 188.92,702.88 86.09×16 |
| privacyLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| privacyLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |

#### logoFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| brand | outline | rgba(161, 161, 161, 0.5) auto 1px | rgb(115, 115, 115) solid 2px |
| brand | outline-offset | 1px | 2px |

#### nameFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### emptySubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### badEmail, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| email | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| email | outline | none | rgb(115, 115, 115) solid 2px |
| email | outline-offset | - | 2px |

#### shortPassword, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| password | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | outline | none | rgb(115, 115, 115) solid 2px |
| password | outline-offset | - | 2px |

#### mismatch, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### filled, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### submitted, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| brand | box | 143,96.13 104×24 | 143.42,96.13 103.14×24 |
| logo | box | 143,96.13 24×24 | 143.42,96.13 24×24 |
| logoIcon | box | 147,100.13 16×16 | 147.42,100.13 16×16 |
| header | box | 25,169.13 340×76 | 25,161.13 340×52 |
| title | box | 49,169.13 292×28 | 41,161.13 308×28 |
| description | box | 49,205.13 292×40 | 41,193.13 308×20 |
| content | box | 25,269.13 340×387.75 | 25,229.13 340×435.75 |
| content | height | 387.75px | 435.75px |
| form | box | 49,269.13 292×387.75 | 41,229.13 308×435.75 |
| form | height | 387.75px | 435.75px |
| fieldGroup | box | 49,269.13 292×387.75 | 41,229.13 308×435.75 |
| fieldGroup | height | 387.75px | 435.75px |
| nameField | box | 49,269.13 292×67.25 | 41,229.13 308×67.25 |
| nameLabel | box | 49,269.13 292×19.25 | 41,229.13 308×19.25 |
| name | box | 49,300.38 292×36 | 41,260.38 308×36 |
| emailField | box | 49,364.38 292×67.25 | 41,324.38 308×67.25 |
| emailLabel | box | 49,364.38 292×19.25 | 41,324.38 308×19.25 |
| email | box | 49,395.63 292×36 | 41,355.63 308×36 |
| passwordBlock | box | 49,459.63 292×100.25 | 41,419.63 308×100.25 |
| passwordRow | box | 49,459.63 292×67.25 | 41,419.63 308×67.25 |
| passwordField | box | 49,459.63 138×67.25 | 41,419.63 146×67.25 |
| passwordLabel | box | 49,459.63 138×19.25 | 41,419.63 146×19.25 |
| password | box | 49,490.88 138×36 | 41,450.88 146×36 |
| confirmField | box | 203,459.63 138×67.25 | 203,419.63 146×67.25 |
| confirmLabel | box | 203,459.63 138×19.25 | 203,419.63 146×19.25 |
| confirm | box | 203,490.88 138×36 | 203,450.88 146×36 |
| confirm | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |
| passwordHelp | box | 49,538.88 292×21 | 41,498.88 308×21 |
| submitField | box | 49,587.88 292×69 | 41,547.88 308×117 |
| submitField | height | 69px | 117px |
| submit | box | 49,587.88 292×36 | 41,547.88 308×32 |
| signInLine | box | 49,635.88 292×21 | 41,643.88 308×21 |
| signInLink | box | 260,636.88 43×18 | 256.48,645.88 42.81×16 |
| termsLink | box | 98,706.88 241×39 | 111.09,707.88 228.91×37 |
| privacyLink | box | 197,727.88 92×18 | 188.92,728.88 86.09×16 |

#### hoverSubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | background-color | rgba(0, 0, 0, 0.9) | rgba(22, 22, 22, 0.8) |

#### hoverSignIn, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| signInLink | color | rgb(0, 0, 0) | rgb(23, 23, 23) |

#### submitFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none |
| submit | outline | none | rgb(115, 115, 115) solid 2px |
| submit | outline-offset | - | 2px |

## standalone-tablet-dark

**Focus order, the same on both:** a "Acme Inc." → input[text] "Full Name" → input[email] "Email" → input[password] "Password" → input[password] "Confirm Password" → button[submit] "Create Account" → a "Sign in" → a "Terms of Service" → a "Privacy Policy" → (left the block)

### Behavior

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| logoFocus | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| nameFocus | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| emptySubmit | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| badEmail | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| shortPassword | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Password" · sent nothing · password: Please lengthen this text to 8 characters or more (you are currently using 5 characters).; confirm-password: Please lengthen this text to 8 characters or more (you are currently using 5 characters). · scroll 0 |
| mismatch | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · confirm-password: Passwords don't match. · scroll 0 |
| filled | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0 | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0 |
| submitted | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · status "Demo: nothing was sent. Your app would create an account for ada@example.com here." · every field valid · scroll 0 |
| hoverSubmit | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| hoverSignIn | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| submitFocus | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0 | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0 |
| scrolled | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |

### Values that differ, shadcn → after

#### rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| page | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| page | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| column | box | 192,196.13 384×631.75 | 192,212.13 384×599.75 |
| column | height | 631.75px | 599.75px |
| column | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| column | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| brand | box | 332,196.13 104×24 | 332.42,212.13 103.14×24 |
| brand | width | 104px | 103.141px |
| brand | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| brand | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| logo | tag | div | span |
| logo | box | 332,196.13 24×24 | 332.42,212.13 24×24 |
| logo | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| logoIcon | box | 336,200.13 16×16 | 336.42,216.13 16×16 |
| logoIcon | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | box | 192,244.13 384×583.75 | 192,260.13 384×551.75 |
| root | height | 583.75px | 551.75px |
| root | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| card | box | 192,244.13 384×517.75 | 192,260.13 384×485.75 |
| card | height | 517.75px | 485.75px |
| card | padding | 24px 0px | 16px 0px |
| card | gap | 24px | 16px |
| card | row-gap | 24px | 16px |
| card | column-gap | 24px | 16px |
| card | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card | font-size | 16px | 14px |
| card | line-height | 24px | 20px |
| card | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| card | box-shadow | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none |
| header | box | 193,269.13 382×56 | 193,277.13 382×52 |
| header | height | 56px | 52px |
| header | padding | 0px 24px | 0px 16px |
| header | gap | 8px | 4px |
| header | row-gap | 8px | 4px |
| header | column-gap | 8px | 4px |
| header | align-items | flex-start | start |
| header | grid-template-columns | 334px | 350px |
| header | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| header | font-size | 16px | 14px |
| header | line-height | 24px | 20px |
| header | border-radius | 0px | 14px 14px 0px 0px |
| title | tag | div | h1 |
| title | box | 217,269.13 334×28 | 209,277.13 350×28 |
| title | width | 334px | 350px |
| title | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| title | font-weight | 600 | 500 |
| description | box | 217,305.13 334×20 | 209,309.13 350×20 |
| description | width | 334px | 350px |
| description | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| content | box | 193,349.13 382×387.75 | 193,345.13 382×383.75 |
| content | height | 387.75px | 383.75px |
| content | padding | 0px 24px | 0px 16px |
| content | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| content | font-size | 16px | 14px |
| content | line-height | 24px | 20px |
| form | box | 217,349.13 334×387.75 | 209,345.13 350×383.75 |
| form | width | 334px | 350px |
| form | height | 387.75px | 383.75px |
| form | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| form | font-size | 16px | 14px |
| form | line-height | 24px | 20px |
| fieldGroup | box | 217,349.13 334×387.75 | 209,345.13 350×383.75 |
| fieldGroup | width | 334px | 350px |
| fieldGroup | height | 387.75px | 383.75px |
| fieldGroup | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| fieldGroup | font-size | 16px | 14px |
| fieldGroup | line-height | 24px | 20px |
| nameField | box | 217,349.13 334×67.25 | 209,345.13 350×67.25 |
| nameField | width | 334px | 350px |
| nameField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameField | font-size | 16px | 14px |
| nameField | line-height | 24px | 20px |
| nameLabel | box | 217,349.13 334×19.25 | 209,345.13 350×19.25 |
| nameLabel | width | 334px | 350px |
| nameLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| name | box | 217,380.38 334×36 | 209,376.38 350×36 |
| name | width | 334px | 350px |
| name | padding | 4px 12px | 4px 10px |
| name | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| name | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| name | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| name | border-radius | 8px | 10px |
| name | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| emailField | box | 217,444.38 334×67.25 | 209,440.38 350×67.25 |
| emailField | width | 334px | 350px |
| emailField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailField | font-size | 16px | 14px |
| emailField | line-height | 24px | 20px |
| emailLabel | box | 217,444.38 334×19.25 | 209,440.38 350×19.25 |
| emailLabel | width | 334px | 350px |
| emailLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| email | box | 217,475.63 334×36 | 209,471.63 350×36 |
| email | width | 334px | 350px |
| email | padding | 4px 12px | 4px 10px |
| email | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| email | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| email | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| email | border-radius | 8px | 10px |
| email | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordBlock | box | 217,539.63 334×100.25 | 209,535.63 350×100.25 |
| passwordBlock | width | 334px | 350px |
| passwordBlock | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordBlock | font-size | 16px | 14px |
| passwordBlock | line-height | 24px | 20px |
| passwordRow | box | 217,539.63 334×67.25 | 209,535.63 350×67.25 |
| passwordRow | width | 334px | 350px |
| passwordRow | grid-template-columns | 159px 159px | 167px 167px |
| passwordRow | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordRow | font-size | 16px | 14px |
| passwordRow | line-height | 24px | 20px |
| passwordField | box | 217,539.63 159×67.25 | 209,535.63 167×67.25 |
| passwordField | width | 159px | 167px |
| passwordField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordField | font-size | 16px | 14px |
| passwordField | line-height | 24px | 20px |
| passwordLabel | box | 217,539.63 159×19.25 | 209,535.63 167×19.25 |
| passwordLabel | width | 159px | 167px |
| passwordLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| password | box | 217,570.88 159×36 | 209,566.88 167×36 |
| password | width | 159px | 167px |
| password | padding | 4px 12px | 4px 10px |
| password | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| password | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| password | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| password | border-radius | 8px | 10px |
| password | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirmField | box | 392,539.63 159×67.25 | 392,535.63 167×67.25 |
| confirmField | width | 159px | 167px |
| confirmField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmField | font-size | 16px | 14px |
| confirmField | line-height | 24px | 20px |
| confirmLabel | box | 392,539.63 159×19.25 | 392,535.63 167×19.25 |
| confirmLabel | width | 159px | 167px |
| confirmLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirm | box | 392,570.88 159×36 | 392,566.88 167×36 |
| confirm | width | 159px | 167px |
| confirm | padding | 4px 12px | 4px 10px |
| confirm | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirm | background-color | rgba(255, 255, 255, 0.04) | rgba(116, 116, 116, 0.3) |
| confirm | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| confirm | border-radius | 8px | 10px |
| confirm | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordHelp | box | 217,618.88 334×21 | 209,614.88 350×21 |
| passwordHelp | width | 334px | 350px |
| passwordHelp | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submitField | box | 217,667.88 334×69 | 209,663.88 350×65 |
| submitField | width | 334px | 350px |
| submitField | height | 69px | 65px |
| submitField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submitField | font-size | 16px | 14px |
| submitField | line-height | 24px | 20px |
| submit | box | 217,667.88 334×36 | 209,663.88 350×32 |
| submit | width | 334px | 350px |
| submit | height | 36px | 32px |
| submit | padding | 8px 16px | 4px 10px |
| submit | gap | 8px | 6px |
| submit | row-gap | 8px | 6px |
| submit | column-gap | 8px | 6px |
| submit | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submit | text-wrap | nowrap | wrap |
| submit | border-top | none | 1px solid transparent |
| submit | border-right | none | 1px solid transparent |
| submit | border-bottom | none | 1px solid transparent |
| submit | border-left | none | 1px solid transparent |
| submit | border-radius | 8px | 10px |
| submit | cursor | default | pointer |
| submit | transition | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1) |
| status | (part) | absent | present |
| signInLine | box | 217,715.88 334×21 | 209,707.88 350×21 |
| signInLine | width | 334px | 350px |
| signInLine | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLine | text-wrap | wrap | balance |
| signInLink | box | 449,716.88 43×18 | 445.48,709.88 42.81×16 |
| signInLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLink | text-wrap | wrap | balance |
| terms | box | 192,785.88 384×42 | 192,769.88 384×42 |
| terms | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| termsLink | box | 296,786.88 241×39 | 300.09,771.88 228.91×37 |
| termsLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| privacyLink | box | 377,807.88 92×18 | 377.92,792.88 86.09×16 |
| privacyLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |

#### logoFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| brand | outline | rgba(116, 116, 116, 0.5) auto 1px | rgb(115, 115, 115) solid 2px |
| brand | outline-offset | 1px | 2px |

#### nameFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### emptySubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### badEmail, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| email | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| email | outline | none | rgb(115, 115, 115) solid 2px |
| email | outline-offset | - | 2px |

#### shortPassword, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| password | outline | none | rgb(115, 115, 115) solid 2px |
| password | outline-offset | - | 2px |

#### mismatch, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### filled, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### submitted, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| column | box | 192,196.13 384×631.75 | 192,186.13 384×651.75 |
| column | height | 631.75px | 651.75px |
| brand | box | 332,196.13 104×24 | 332.42,186.13 103.14×24 |
| logo | box | 332,196.13 24×24 | 332.42,186.13 24×24 |
| logoIcon | box | 336,200.13 16×16 | 336.42,190.13 16×16 |
| root | box | 192,244.13 384×583.75 | 192,234.13 384×603.75 |
| root | height | 583.75px | 603.75px |
| card | box | 192,244.13 384×517.75 | 192,234.13 384×537.75 |
| card | height | 517.75px | 537.75px |
| header | box | 193,269.13 382×56 | 193,251.13 382×52 |
| title | box | 217,269.13 334×28 | 209,251.13 350×28 |
| description | box | 217,305.13 334×20 | 209,283.13 350×20 |
| content | box | 193,349.13 382×387.75 | 193,319.13 382×435.75 |
| content | height | 387.75px | 435.75px |
| form | box | 217,349.13 334×387.75 | 209,319.13 350×435.75 |
| form | height | 387.75px | 435.75px |
| fieldGroup | box | 217,349.13 334×387.75 | 209,319.13 350×435.75 |
| fieldGroup | height | 387.75px | 435.75px |
| nameField | box | 217,349.13 334×67.25 | 209,319.13 350×67.25 |
| nameLabel | box | 217,349.13 334×19.25 | 209,319.13 350×19.25 |
| name | box | 217,380.38 334×36 | 209,350.38 350×36 |
| emailField | box | 217,444.38 334×67.25 | 209,414.38 350×67.25 |
| emailLabel | box | 217,444.38 334×19.25 | 209,414.38 350×19.25 |
| email | box | 217,475.63 334×36 | 209,445.63 350×36 |
| passwordBlock | box | 217,539.63 334×100.25 | 209,509.63 350×100.25 |
| passwordRow | box | 217,539.63 334×67.25 | 209,509.63 350×67.25 |
| passwordField | box | 217,539.63 159×67.25 | 209,509.63 167×67.25 |
| passwordLabel | box | 217,539.63 159×19.25 | 209,509.63 167×19.25 |
| password | box | 217,570.88 159×36 | 209,540.88 167×36 |
| confirmField | box | 392,539.63 159×67.25 | 392,509.63 167×67.25 |
| confirmLabel | box | 392,539.63 159×19.25 | 392,509.63 167×19.25 |
| confirm | box | 392,570.88 159×36 | 392,540.88 167×36 |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |
| passwordHelp | box | 217,618.88 334×21 | 209,588.88 350×21 |
| submitField | box | 217,667.88 334×69 | 209,637.88 350×117 |
| submitField | height | 69px | 117px |
| submit | box | 217,667.88 334×36 | 209,637.88 350×32 |
| signInLine | box | 217,715.88 334×21 | 209,733.88 350×21 |
| signInLink | box | 449,716.88 43×18 | 445.48,735.88 42.81×16 |
| terms | box | 192,785.88 384×42 | 192,795.88 384×42 |
| termsLink | box | 296,786.88 241×39 | 300.09,797.88 228.91×37 |
| privacyLink | box | 377,807.88 92×18 | 377.92,818.88 86.09×16 |

#### hoverSubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | background-color | rgba(230, 230, 230, 0.9) | rgba(229, 229, 229, 0.8) |

#### submitFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none |
| submit | outline | none | rgb(115, 115, 115) solid 2px |
| submit | outline-offset | - | 2px |

## standalone-tablet-light

**Focus order, the same on both:** a "Acme Inc." → input[text] "Full Name" → input[email] "Email" → input[password] "Password" → input[password] "Confirm Password" → button[submit] "Create Account" → a "Sign in" → a "Terms of Service" → a "Privacy Policy" → (left the block)

### Behavior

| State | shadcn | RemixCN after |
| --- | --- | --- |
| rest | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| logoFocus | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus a "Acme Inc." · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| nameFocus | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| emptySubmit | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[text] "Full Name" · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| badEmail | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[email] "Email" · sent nothing · email: Please include an '@' in the email address. 'ada' is missing an '@'.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| shortPassword | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Password" · sent nothing · password: Please lengthen this text to 8 characters or more (you are currently using 5 characters).; confirm-password: Please lengthen this text to 8 characters or more (you are currently using 5 characters). · scroll 0 |
| mismatch | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · confirm-password: Passwords don't match. · scroll 0 |
| filled | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0 | focus input[password] "Confirm Password" · sent nothing · every field valid · scroll 0 |
| submitted | focus body · sent GET document https://ui.shadcn.com/view/new-york-v4/signup-03? · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus input[password] "Confirm Password" · sent nothing · status "Demo: nothing was sent. Your app would create an account for ada@example.com here." · every field valid · scroll 0 |
| hoverSubmit | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| hoverSignIn | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |
| submitFocus | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0 | focus button[submit] "Create Account" · sent nothing · every field valid · scroll 0 |
| scrolled | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 | focus body · sent nothing · name: Please fill out this field.; email: Please fill out this field.; password: Please fill out this field.; confirm-password: Please fill out this field. · scroll 0 |

### Values that differ, shadcn → after

#### rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| page | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| page | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| column | box | 192,196.13 384×631.75 | 192,212.13 384×599.75 |
| column | height | 631.75px | 599.75px |
| column | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| column | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| brand | box | 332,196.13 104×24 | 332.42,212.13 103.14×24 |
| brand | width | 104px | 103.141px |
| brand | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| logo | tag | div | span |
| logo | box | 332,196.13 24×24 | 332.42,212.13 24×24 |
| logo | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| logo | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) |
| logoIcon | box | 336,200.13 16×16 | 336.42,216.13 16×16 |
| logoIcon | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | box | 192,244.13 384×583.75 | 192,260.13 384×551.75 |
| root | height | 583.75px | 551.75px |
| root | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| root | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| card | box | 192,244.13 384×517.75 | 192,260.13 384×485.75 |
| card | height | 517.75px | 485.75px |
| card | padding | 24px 0px | 16px 0px |
| card | gap | 24px | 16px |
| card | row-gap | 24px | 16px |
| card | column-gap | 24px | 16px |
| card | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card | font-size | 16px | 14px |
| card | line-height | 24px | 20px |
| card | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| card | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| card | box-shadow | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none |
| header | box | 193,269.13 382×56 | 193,277.13 382×52 |
| header | height | 56px | 52px |
| header | padding | 0px 24px | 0px 16px |
| header | gap | 8px | 4px |
| header | row-gap | 8px | 4px |
| header | column-gap | 8px | 4px |
| header | align-items | flex-start | start |
| header | grid-template-columns | 334px | 350px |
| header | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| header | font-size | 16px | 14px |
| header | line-height | 24px | 20px |
| header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| header | border-radius | 0px | 14px 14px 0px 0px |
| title | tag | div | h1 |
| title | box | 217,269.13 334×28 | 209,277.13 350×28 |
| title | width | 334px | 350px |
| title | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| title | font-weight | 600 | 500 |
| title | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| description | box | 217,305.13 334×20 | 209,309.13 350×20 |
| description | width | 334px | 350px |
| description | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| description | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| content | box | 193,349.13 382×387.75 | 193,345.13 382×383.75 |
| content | height | 387.75px | 383.75px |
| content | padding | 0px 24px | 0px 16px |
| content | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| content | font-size | 16px | 14px |
| content | line-height | 24px | 20px |
| content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| form | box | 217,349.13 334×387.75 | 209,345.13 350×383.75 |
| form | width | 334px | 350px |
| form | height | 387.75px | 383.75px |
| form | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| form | font-size | 16px | 14px |
| form | line-height | 24px | 20px |
| form | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| fieldGroup | box | 217,349.13 334×387.75 | 209,345.13 350×383.75 |
| fieldGroup | width | 334px | 350px |
| fieldGroup | height | 387.75px | 383.75px |
| fieldGroup | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| fieldGroup | font-size | 16px | 14px |
| fieldGroup | line-height | 24px | 20px |
| fieldGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| nameField | box | 217,349.13 334×67.25 | 209,345.13 350×67.25 |
| nameField | width | 334px | 350px |
| nameField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameField | font-size | 16px | 14px |
| nameField | line-height | 24px | 20px |
| nameField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| nameLabel | box | 217,349.13 334×19.25 | 209,345.13 350×19.25 |
| nameLabel | width | 334px | 350px |
| nameLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| nameLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| nameLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| name | box | 217,380.38 334×36 | 209,376.38 350×36 |
| name | width | 334px | 350px |
| name | padding | 4px 12px | 4px 10px |
| name | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| name | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| name | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| name | border-radius | 8px | 10px |
| name | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| emailField | box | 217,444.38 334×67.25 | 209,440.38 350×67.25 |
| emailField | width | 334px | 350px |
| emailField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailField | font-size | 16px | 14px |
| emailField | line-height | 24px | 20px |
| emailField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| emailLabel | box | 217,444.38 334×19.25 | 209,440.38 350×19.25 |
| emailLabel | width | 334px | 350px |
| emailLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| emailLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| emailLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| email | box | 217,475.63 334×36 | 209,471.63 350×36 |
| email | width | 334px | 350px |
| email | padding | 4px 12px | 4px 10px |
| email | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| email | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| email | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| email | border-radius | 8px | 10px |
| email | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordBlock | box | 217,539.63 334×100.25 | 209,535.63 350×100.25 |
| passwordBlock | width | 334px | 350px |
| passwordBlock | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordBlock | font-size | 16px | 14px |
| passwordBlock | line-height | 24px | 20px |
| passwordBlock | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordRow | box | 217,539.63 334×67.25 | 209,535.63 350×67.25 |
| passwordRow | width | 334px | 350px |
| passwordRow | grid-template-columns | 159px 159px | 167px 167px |
| passwordRow | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordRow | font-size | 16px | 14px |
| passwordRow | line-height | 24px | 20px |
| passwordRow | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordField | box | 217,539.63 159×67.25 | 209,535.63 167×67.25 |
| passwordField | width | 159px | 167px |
| passwordField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordField | font-size | 16px | 14px |
| passwordField | line-height | 24px | 20px |
| passwordField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordLabel | box | 217,539.63 159×19.25 | 209,535.63 167×19.25 |
| passwordLabel | width | 159px | 167px |
| passwordLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| passwordLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| password | box | 217,570.88 159×36 | 209,566.88 167×36 |
| password | width | 159px | 167px |
| password | padding | 4px 12px | 4px 10px |
| password | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| password | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| password | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| password | border-radius | 8px | 10px |
| password | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirmField | box | 392,539.63 159×67.25 | 392,535.63 167×67.25 |
| confirmField | width | 159px | 167px |
| confirmField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmField | font-size | 16px | 14px |
| confirmField | line-height | 24px | 20px |
| confirmField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| confirmLabel | box | 392,539.63 159×19.25 | 392,535.63 167×19.25 |
| confirmLabel | width | 159px | 167px |
| confirmLabel | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirmLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| confirmLabel | transition | all | background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1) |
| confirm | box | 392,570.88 159×36 | 392,566.88 167×36 |
| confirm | width | 159px | 167px |
| confirm | padding | 4px 12px | 4px 10px |
| confirm | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| confirm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| confirm | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| confirm | border-radius | 8px | 10px |
| confirm | transition | color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1) |
| passwordHelp | box | 217,618.88 334×21 | 209,614.88 350×21 |
| passwordHelp | width | 334px | 350px |
| passwordHelp | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| passwordHelp | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| submitField | box | 217,667.88 334×69 | 209,663.88 350×65 |
| submitField | width | 334px | 350px |
| submitField | height | 69px | 65px |
| submitField | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submitField | font-size | 16px | 14px |
| submitField | line-height | 24px | 20px |
| submitField | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| submit | box | 217,667.88 334×36 | 209,663.88 350×32 |
| submit | width | 334px | 350px |
| submit | height | 36px | 32px |
| submit | padding | 8px 16px | 4px 10px |
| submit | gap | 8px | 6px |
| submit | row-gap | 8px | 6px |
| submit | column-gap | 8px | 6px |
| submit | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| submit | text-wrap | nowrap | wrap |
| submit | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) |
| submit | border-top | none | 1px solid transparent |
| submit | border-right | none | 1px solid transparent |
| submit | border-bottom | none | 1px solid transparent |
| submit | border-left | none | 1px solid transparent |
| submit | border-radius | 8px | 10px |
| submit | cursor | default | pointer |
| submit | transition | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | color 0.1s cubic-bezier(0, 0, 0.2, 1), background-color 0.1s cubic-bezier(0, 0, 0.2, 1), border-color 0.1s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.1s cubic-bezier(0, 0, 0.2, 1), opacity 0.1s cubic-bezier(0, 0, 0.2, 1), transform 0.1s cubic-bezier(0, 0, 0.2, 1) |
| status | (part) | absent | present |
| signInLine | box | 217,715.88 334×21 | 209,707.88 350×21 |
| signInLine | width | 334px | 350px |
| signInLine | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLine | text-wrap | wrap | balance |
| signInLine | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| signInLink | box | 449,716.88 43×18 | 445.48,709.88 42.81×16 |
| signInLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| signInLink | text-wrap | wrap | balance |
| signInLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| terms | box | 192,785.88 384×42 | 192,769.88 384×42 |
| terms | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| terms | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| termsLink | box | 296,786.88 241×39 | 300.09,771.88 228.91×37 |
| termsLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| termsLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| privacyLink | box | 377,807.88 92×18 | 377.92,792.88 86.09×16 |
| privacyLink | font-family | Geist, "Geist Fallback" | Inter, ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| privacyLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |

#### logoFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| brand | outline | rgba(161, 161, 161, 0.5) auto 1px | rgb(115, 115, 115) solid 2px |
| brand | outline-offset | 1px | 2px |

#### nameFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### emptySubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| name | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| name | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| name | outline | none | rgb(115, 115, 115) solid 2px |
| name | outline-offset | - | 2px |

#### badEmail, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| email | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| email | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| email | outline | none | rgb(115, 115, 115) solid 2px |
| email | outline-offset | - | 2px |

#### shortPassword, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| password | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| password | outline | none | rgb(115, 115, 115) solid 2px |
| password | outline-offset | - | 2px |

#### mismatch, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### filled, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| confirm | border-top | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgb(161, 161, 161) | 1px solid rgb(115, 115, 115) |
| confirm | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |

#### submitted, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| column | box | 192,196.13 384×631.75 | 192,186.13 384×651.75 |
| column | height | 631.75px | 651.75px |
| brand | box | 332,196.13 104×24 | 332.42,186.13 103.14×24 |
| logo | box | 332,196.13 24×24 | 332.42,186.13 24×24 |
| logoIcon | box | 336,200.13 16×16 | 336.42,190.13 16×16 |
| root | box | 192,244.13 384×583.75 | 192,234.13 384×603.75 |
| root | height | 583.75px | 603.75px |
| card | box | 192,244.13 384×517.75 | 192,234.13 384×537.75 |
| card | height | 517.75px | 537.75px |
| header | box | 193,269.13 382×56 | 193,251.13 382×52 |
| title | box | 217,269.13 334×28 | 209,251.13 350×28 |
| description | box | 217,305.13 334×20 | 209,283.13 350×20 |
| content | box | 193,349.13 382×387.75 | 193,319.13 382×435.75 |
| content | height | 387.75px | 435.75px |
| form | box | 217,349.13 334×387.75 | 209,319.13 350×435.75 |
| form | height | 387.75px | 435.75px |
| fieldGroup | box | 217,349.13 334×387.75 | 209,319.13 350×435.75 |
| fieldGroup | height | 387.75px | 435.75px |
| nameField | box | 217,349.13 334×67.25 | 209,319.13 350×67.25 |
| nameLabel | box | 217,349.13 334×19.25 | 209,319.13 350×19.25 |
| name | box | 217,380.38 334×36 | 209,350.38 350×36 |
| emailField | box | 217,444.38 334×67.25 | 209,414.38 350×67.25 |
| emailLabel | box | 217,444.38 334×19.25 | 209,414.38 350×19.25 |
| email | box | 217,475.63 334×36 | 209,445.63 350×36 |
| passwordBlock | box | 217,539.63 334×100.25 | 209,509.63 350×100.25 |
| passwordRow | box | 217,539.63 334×67.25 | 209,509.63 350×67.25 |
| passwordField | box | 217,539.63 159×67.25 | 209,509.63 167×67.25 |
| passwordLabel | box | 217,539.63 159×19.25 | 209,509.63 167×19.25 |
| password | box | 217,570.88 159×36 | 209,540.88 167×36 |
| confirmField | box | 392,539.63 159×67.25 | 392,509.63 167×67.25 |
| confirmLabel | box | 392,539.63 159×19.25 | 392,509.63 167×19.25 |
| confirm | box | 392,570.88 159×36 | 392,540.88 167×36 |
| confirm | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(115, 115, 115) |
| confirm | outline | none | rgb(115, 115, 115) solid 2px |
| confirm | outline-offset | - | 2px |
| passwordHelp | box | 217,618.88 334×21 | 209,588.88 350×21 |
| submitField | box | 217,667.88 334×69 | 209,637.88 350×117 |
| submitField | height | 69px | 117px |
| submit | box | 217,667.88 334×36 | 209,637.88 350×32 |
| signInLine | box | 217,715.88 334×21 | 209,733.88 350×21 |
| signInLink | box | 449,716.88 43×18 | 445.48,735.88 42.81×16 |
| terms | box | 192,785.88 384×42 | 192,795.88 384×42 |
| termsLink | box | 296,786.88 241×39 | 300.09,797.88 228.91×37 |
| privacyLink | box | 377,807.88 92×18 | 377.92,818.88 86.09×16 |

#### hoverSubmit, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | background-color | rgba(0, 0, 0, 0.9) | rgba(22, 22, 22, 0.8) |

#### hoverSignIn, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| signInLink | color | rgb(0, 0, 0) | rgb(23, 23, 23) |

#### submitFocus, beyond rest

| Part | Property | shadcn | after |
| --- | --- | --- | --- |
| submit | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, transparent 0px 0px 0px 0px | none |
| submit | outline | none | rgb(115, 115, 115) solid 2px |
| submit | outline-offset | - | 2px |

## Before → after

Every value that differs between the before and after builds, in every view, width, theme and state.

| View | State | Part | Property | before | after |
| --- | --- | --- | --- | --- | --- |
| gallery-desktop-dark | rest | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-dark | logoFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-dark | nameFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-dark | emptySubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-dark | badEmail | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-dark | shortPassword | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-dark | mismatch | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-dark | filled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-dark | submitted | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-dark | hoverSubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-dark | hoverSignIn | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-dark | submitFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-dark | scrolled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-light | rest | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-light | logoFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-light | nameFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-light | emptySubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-light | badEmail | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-light | shortPassword | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-light | mismatch | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-light | filled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-light | submitted | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-light | hoverSubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-light | hoverSignIn | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-light | submitFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-desktop-light | scrolled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-dark | rest | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-dark | logoFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-dark | nameFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-dark | emptySubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-dark | badEmail | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-dark | shortPassword | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-dark | mismatch | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-dark | filled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-dark | submitted | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-dark | hoverSubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-dark | hoverSignIn | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-dark | submitFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-dark | scrolled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-light | rest | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-light | logoFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-light | nameFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-light | emptySubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-light | badEmail | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-light | shortPassword | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-light | mismatch | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-light | filled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-light | submitted | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-light | hoverSubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-light | hoverSignIn | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-light | submitFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-phone-light | scrolled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-dark | rest | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-dark | logoFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-dark | nameFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-dark | emptySubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-dark | badEmail | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-dark | shortPassword | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-dark | mismatch | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-dark | filled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-dark | submitted | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-dark | hoverSubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-dark | hoverSignIn | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-dark | submitFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-dark | scrolled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-light | rest | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-light | logoFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-light | nameFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-light | emptySubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-light | badEmail | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-light | shortPassword | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-light | mismatch | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-light | filled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-light | submitted | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-light | hoverSubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-light | hoverSignIn | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-light | submitFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| gallery-tablet-light | scrolled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-dark | rest | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-dark | logoFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-dark | nameFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-dark | emptySubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-dark | badEmail | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-dark | shortPassword | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-dark | mismatch | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-dark | filled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-dark | submitted | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-dark | hoverSubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-dark | hoverSignIn | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-dark | submitFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-dark | scrolled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-light | rest | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-light | logoFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-light | nameFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-light | emptySubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-light | badEmail | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-light | shortPassword | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-light | mismatch | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-light | filled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-light | submitted | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-light | hoverSubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-light | hoverSignIn | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-light | submitFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-desktop-light | scrolled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-dark | rest | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-dark | logoFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-dark | nameFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-dark | emptySubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-dark | badEmail | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-dark | shortPassword | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-dark | mismatch | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-dark | filled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-dark | submitted | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-dark | hoverSubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-dark | hoverSignIn | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-dark | submitFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-dark | scrolled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-light | rest | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-light | logoFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-light | nameFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-light | emptySubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-light | badEmail | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-light | shortPassword | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-light | mismatch | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-light | filled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-light | submitted | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-light | hoverSubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-light | hoverSignIn | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-light | submitFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-phone-light | scrolled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-dark | rest | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-dark | logoFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-dark | nameFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-dark | emptySubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-dark | badEmail | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-dark | shortPassword | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-dark | mismatch | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-dark | filled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-dark | submitted | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-dark | hoverSubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-dark | hoverSignIn | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-dark | submitFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-dark | scrolled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-light | rest | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-light | logoFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-light | nameFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-light | emptySubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-light | badEmail | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-light | shortPassword | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-light | mismatch | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-light | filled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-light | submitted | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-light | hoverSubmit | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-light | hoverSignIn | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-light | submitFocus | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
| standalone-tablet-light | scrolled | logoIcon | drawing | rect height=6 rx=1.5 width=16 x=4 y=9; path d=M6 4.5h12M6 19.5h12 | path d=M7 2h10; path d=M5 6h14; rect height=12 rx=2 width=18 x=3 y=10 |
