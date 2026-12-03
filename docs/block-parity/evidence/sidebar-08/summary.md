# Sidebar 08: shadcn against RemixCN after

Chromium 156.0.8078.4 (shadcn) and 156.0.8078.4 (RemixCN). Colors as painted sRGB; font families left out.

## standalone-desktop-light

Focus order by name differs. shadcn: Acme IncEnterprise → Playground → Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → Toggle Sidebar → Build Your Application. RemixCN: Acme IncEnterprise → Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings → Settings pages → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → Support → Feedback → AMAlex Morganalex@example.com → Toggle Sidebar → Build Your Application.

Collapsed focus order by name differs. shadcn: Acme IncEnterprise → Playground → Toggle → History. RemixCN: Toggle Sidebar → Build Your Application → outside the block → Toggle Sidebar.

Same on both: frameShown, frameWidth, frameInnerWidth, background, hover, secondaryHover, reopened, projectMenuHover, scrolled.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | sections | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | focusOrder | value | ["a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\""] | ["a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\"","summary[sidebar-menu-action] \"Settings pages\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\""] |
| behavior | keyboardStart | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | pointer | value | ["Toggle: closed","Toggle: open","Toggle: closed","Toggle: closed"] | ["Playground pages: closed","Models pages: open","Documentation pages: closed","Settings pages: closed"] |
| behavior | pointerFocus | value | button[collapsible-trigger] "Toggle" | summary[sidebar-menu-action] "Playground pages" |
| behavior | triggerFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","rotate":"none","transform":"none"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","rotate":"none","transform":"none"} |
| behavior | keyboardEnter | value | ["Toggle: open","Toggle: closed","Toggle: open","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: open","Settings pages: closed"] |
| behavior | openToggle | value | {"self":{"rotate":"90deg","transform":"none"},"icon":{"rotate":"none","transform":"none"}} | {"self":{"rotate":"none","transform":"none"},"icon":{"rotate":"90deg","transform":"none"}} |
| behavior | keyboardSpace | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | secondaryFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | projectMenuKeyboard | value | {"triggerFocus":"button[dropdown-menu-trigger] \"More\"","motion":{"changedFrames":5,"firstChangeMs":128,"lastChangeMs":168,"animatedMs":40,"samples":[{"t":1,"value":"menu: none"},{"t":128,"value":"menu: 232,410 182×109 opacity=0 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, -8, 0, 0, 1) scale=none translate=none"},{"t":137,"value":"menu: 239,410 191×115 opacity=0.924824 transform=matrix3d(0.996241, 0, 0, 0, 0, 0.996241, 0, 0, 0, 0, 0.996241, 0, -0.601408, 0, 0, 1) scale=none translate=none"},{"t":141,"value":"menu: 240,410 192×115 opacity=0.969476 transform=matrix3d(0.998474, 0, 0, 0, 0, 0.998474, 0, 0, 0, 0, 0.998474, 0, -0.244196, 0, 0, 1) scale=none translate=none"},{"t":152,"value":"menu: 240,410 192×115 opacity=0.992902 transform=matrix3d(0.999645, 0, 0, 0, 0, 0.999645, 0, 0, 0, 0, 0.999645, 0, -0.0567866, 0, 0, 1) scale=none translate=none"},{"t":168,"value":"menu: 240,410 192×115 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"enter","animation-duration":"0.15s","animation-timing-function":"ease"},"afterEnter":"div role=menuitem[dropdown-menu-item] \"View Project\"","afterArrowDown":"div role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"div role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":7,"firstChangeMs":113,"lastChangeMs":249,"animatedMs":136,"samples":[{"t":14,"value":"menu: 240,410 192×115 opacity=1 transform=none scale=none"},{"t":113,"value":"menu: 240,410 192×115 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) scale=none"},{"t":150,"value":"menu: 240,410 184×110 opacity=0.147897 transform=matrix3d(0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 1) scale=none"},{"t":160,"value":"menu: 240,410 182×109 opacity=0.0071868 transform=matrix3d(0.950359, 0, 0, 0, 0, 0.950359, 0, 0, 0, 0, 0.950359, 0, 0, 0, 0, 1) scale=none"},{"t":193,"value":"menu: 240,410 182×109 opacity=0 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 1) scale=none"},{"t":249,"value":"menu: none"}]},"afterEscape":"button[dropdown-menu-trigger] \"More\"","closed":true} | {"triggerFocus":"button[sidebar-menu-action] \"More for Design Engineering\"","motion":{"changedFrames":7,"firstChangeMs":36,"lastChangeMs":148,"animatedMs":112,"samples":[{"t":3,"value":"menu: none"},{"t":36,"value":"menu: 240,408 192×103 opacity=0 transform=none scale=none translate=none"},{"t":63,"value":"menu: 240,408 192×103 opacity=0.44239 transform=none scale=none translate=none"},{"t":99,"value":"menu: 240,408 192×103 opacity=0.839332 transform=none scale=none translate=none"},{"t":128,"value":"menu: 240,408 192×103 opacity=0.984579 transform=none scale=none translate=none"},{"t":148,"value":"menu: 240,408 192×103 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"a role=menuitem[dropdown-menu-link-item] \"View Project\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":1,"firstChangeMs":18,"lastChangeMs":18,"animatedMs":0,"samples":[{"t":1,"value":"menu: 240,408 192×103 opacity=1 transform=none scale=none"},{"t":18,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-action] \"More for Design Engineering\"","closed":true} |
| behavior | userMenuKeyboard | value | {"triggerFocus":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","motion":{"changedFrames":2,"firstChangeMs":181,"lastChangeMs":189,"animatedMs":8,"samples":[{"t":1,"value":"menu: none"},{"t":181,"value":"menu: 236,554 213×230 opacity=0 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, -8, 0, 0, 1) scale=none translate=none"},{"t":189,"value":"menu: 244,542 224×243 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"enter","animation-duration":"0.15s","animation-timing-function":"ease"},"afterEnter":"div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"div role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"div role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":10,"firstChangeMs":40,"lastChangeMs":171,"animatedMs":131,"samples":[{"t":1,"value":"menu: 244,542 224×243 opacity=1 transform=none scale=none"},{"t":40,"value":"menu: 244,542 224×243 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) scale=none"},{"t":45,"value":"menu: 244,546 220×238 opacity=0.654471 transform=matrix3d(0.982724, 0, 0, 0, 0, 0.982724, 0, 0, 0, 0, 0.982724, 0, 0, 0, 0, 1) scale=none"},{"t":88,"value":"menu: 244,552 214×232 opacity=0.147897 transform=matrix3d(0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 1) scale=none"},{"t":137,"value":"menu: 244,554 213×230 opacity=0.00701043 transform=matrix3d(0.950351, 0, 0, 0, 0, 0.950351, 0, 0, 0, 0, 0.950351, 0, 0, 0, 0, 1) scale=none"},{"t":171,"value":"menu: none"}]},"afterEscape":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","closed":true} | {"triggerFocus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","motion":{"changedFrames":6,"firstChangeMs":26,"lastChangeMs":115,"animatedMs":89,"samples":[{"t":12,"value":"menu: 244,562 224×223 opacity=0 transform=none scale=none translate=none"},{"t":26,"value":"menu: 244,562 224×223 opacity=0.442648 transform=none scale=none translate=none"},{"t":40,"value":"menu: 244,562 224×223 opacity=0.685009 transform=none scale=none translate=none"},{"t":61,"value":"menu: 244,562 224×223 opacity=0.839434 transform=none scale=none translate=none"},{"t":75,"value":"menu: 244,562 224×223 opacity=0.933895 transform=none scale=none translate=none"},{"t":92,"value":"menu: 244,562 224×223 opacity=0.984605 transform=none scale=none translate=none"},{"t":115,"value":"menu: 244,562 224×223 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":1,"firstChangeMs":15,"lastChangeMs":15,"animatedMs":0,"samples":[{"t":1,"value":"menu: 244,562 224×223 opacity=1 transform=none scale=none"},{"t":15,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","closed":true} |
| behavior | toggleMotion | value | {"computed":{"transition-property":"transform, translate, scale, rotate","transition-duration":"0.15s","transition-timing-function":"cubic-bezier(0.4, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"icon":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"open":{"changedFrames":9,"firstChangeMs":27,"lastChangeMs":161,"animatedMs":134,"samples":[{"t":17,"value":"toggle: 216,286 20×20 rotate=0deg transform=none \| icon: 218,288 16×16 rotate=none transform=none"},{"t":27,"value":"toggle: 215,285 21×21 rotate=2.99099deg transform=none \| icon: 218,288 17×17 rotate=none transform=none"},{"t":44,"value":"toggle: 214,284 25×25 rotate=15.8011deg transform=none \| icon: 216,286 20×20 rotate=none transform=none"},{"t":95,"value":"toggle: 214,284 24×24 rotate=75.3591deg transform=none \| icon: 216,286 20×20 rotate=none transform=none"},{"t":128,"value":"toggle: 216,286 21×21 rotate=87.1905deg transform=none \| icon: 218,288 17×17 rotate=none transform=none"},{"t":161,"value":"toggle: 216,286 20×20 rotate=90deg transform=none \| icon: 218,288 16×16 rotate=none transform=none"}]}} | {"computed":{"transition-property":"transform, background-color, color","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"icon":{"transition-property":"rotate","transition-duration":"0.2s","transition-timing-function":"ease","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"open":{"changedFrames":12,"firstChangeMs":29,"lastChangeMs":213,"animatedMs":184,"samples":[{"t":16,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 16×16 rotate=0deg transform=none"},{"t":29,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 215,287 18×18 rotate=6.29408deg transform=none"},{"t":63,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 213,285 22×22 rotate=36.7023deg transform=none"},{"t":116,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 214,286 20×20 rotate=72.1877deg transform=none"},{"t":163,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 17×17 rotate=86.4313deg transform=none"},{"t":213,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 16×16 rotate=90deg transform=none"}]}} |
| behavior | collapseMotion | value | {"container":{"transition-property":"left, right, width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"gap":{"transition-property":"width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"collapse":{"changedFrames":13,"firstChangeMs":93,"lastChangeMs":294,"animatedMs":201,"samples":[{"t":6,"value":"container: 0,0 256×800 \| inset: 256,8 1016×784"},{"t":93,"value":"container: 0,0 256×800 \| inset: 264,8 1008×784"},{"t":125,"value":"container: -43,0 256×800 \| inset: 221,8 1051×784"},{"t":191,"value":"container: -128,0 256×800 \| inset: 136,8 1136×784"},{"t":250,"value":"container: -192,0 256×800 \| inset: 72,8 1200×784"},{"t":294,"value":"container: -256,0 256×800 \| inset: 8,8 1264×784"}]}} | {"container":{"transition-property":"translate, width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"gap":{"transition-property":"width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"collapse":{"changedFrames":11,"firstChangeMs":98,"lastChangeMs":313,"animatedMs":215,"samples":[{"t":3,"value":"container: 0,0 256×800 \| inset: 256,8 1016×784"},{"t":98,"value":"container: 0,0 256×800 \| inset: 264,8 1008×784"},{"t":134,"value":"container: -43,0 256×800 \| inset: 221,8 1051×784"},{"t":210,"value":"container: -128,0 256×800 \| inset: 136,8 1136×784"},{"t":269,"value":"container: -213,0 256×800 \| inset: 51,8 1221×784"},{"t":313,"value":"container: -256,0 256×800 \| inset: 8,8 1264×784"}]}} |
| behavior | reopenMotion | value | {"changedFrames":13,"firstChangeMs":45,"lastChangeMs":223,"animatedMs":178,"samples":[{"t":4,"value":"container: -256,0 256×800 \| inset: 8,8 1264×784"},{"t":45,"value":"container: -256,0 256×800 \| inset: 0,8 1272×784"},{"t":64,"value":"container: -213,0 256×800 \| inset: 43,8 1229×784"},{"t":125,"value":"container: -128,0 256×800 \| inset: 128,8 1144×784"},{"t":183,"value":"container: -64,0 256×800 \| inset: 192,8 1080×784"},{"t":223,"value":"container: 0,0 256×800 \| inset: 256,8 1016×784"}]} | {"changedFrames":12,"firstChangeMs":84,"lastChangeMs":263,"animatedMs":179,"samples":[{"t":65,"value":"container: -256,0 256×800 \| inset: 0,8 1272×784"},{"t":84,"value":"container: -235,0 256×800 \| inset: 21,8 1251×784"},{"t":117,"value":"container: -192,0 256×800 \| inset: 64,8 1208×784"},{"t":165,"value":"container: -128,0 256×800 \| inset: 128,8 1144×784"},{"t":215,"value":"container: -64,0 256×800 \| inset: 192,8 1080×784"},{"t":263,"value":"container: 0,0 256×800 \| inset: 256,8 1016×784"}]} |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brand | padding | 8px | 6px 8px |
| rest | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brand | text-align | left | start |
| rest | brandLogo | text-align | left | start |
| rest | brandLogoIcon | text-align | left | start |
| rest | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| rest | brandText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brandText | text-align | left | start |
| rest | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brandName | text-align | left | start |
| rest | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brandPlan | text-align | left | start |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | groupLabel | gap | normal | 8px |
| rest | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| rest | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| rest | sectionButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sectionButton | text-align | left | start |
| rest | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sectionIcon | text-align | left | start |
| rest | sectionText | width | 73px | 70.8281px |
| rest | sectionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sectionText | overflow | hidden | visible |
| rest | sectionText | text-align | left | start |
| rest | sectionText | box.width | 73 | 70.83 |
| rest | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sub | translate | 1px | none |
| rest | sub | box.x | 31 | 30 |
| rest | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | subItem | box.x | 42 | 41 |
| rest | subButton | padding | 0px 8px | 4px 8px |
| rest | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | subButton | translate | -1px | none |
| rest | projectsGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| rest | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectButton | text-align | left | start |
| rest | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectIcon | text-align | left | start |
| rest | projectAction | width | 20px | 24px |
| rest | projectAction | height | 20px | 24px |
| rest | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectAction | cursor | default | pointer |
| rest | projectAction | inset-inline-start | 200px | 196px |
| rest | projectAction | box.x | 216 | 212 |
| rest | projectAction | box.y | 410 | 408 |
| rest | projectAction | box.width | 20 | 24 |
| rest | projectAction | box.height | 20 | 24 |
| rest | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectActionIcon | cursor | default | pointer |
| rest | projectActionIcon | box.x | 218 | 216 |
| rest | moreButton | padding | 8px | 6px 8px |
| rest | moreButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | moreButton | cursor | default | pointer |
| rest | moreButton | text-align | left | start |
| rest | moreIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | moreIcon | cursor | default | pointer |
| rest | moreIcon | text-align | left | start |
| rest | secondaryGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | secondaryButton | padding | 8px | 6px 8px |
| rest | secondaryButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | secondaryButton | text-align | left | start |
| rest | secondaryIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | secondaryIcon | text-align | left | start |
| rest | secondaryText | width | 45px | 42.0312px |
| rest | secondaryText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | secondaryText | overflow | hidden | visible |
| rest | secondaryText | text-align | left | start |
| rest | secondaryText | box.width | 45 | 42.03 |
| rest | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | user | padding | 8px | 6px 8px |
| rest | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | user | cursor | default | pointer |
| rest | user | text-align | left | start |
| rest | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | avatar | border-radius | 10px | 9999px |
| rest | avatar | cursor | default | pointer |
| rest | avatar | overflow | hidden | visible |
| rest | avatar | text-align | left | start |
| rest | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userText | cursor | default | pointer |
| rest | userText | text-align | left | start |
| rest | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userName | cursor | default | pointer |
| rest | userName | text-align | left | start |
| rest | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userEmail | cursor | default | pointer |
| rest | userEmail | text-align | left | start |
| rest | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userChevron | cursor | default | pointer |
| rest | userChevron | text-align | left | start |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| rest | insetHeader | padding | 0px | 0px 16px |
| rest | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbLink | display | inline | block |
| rest | breadcrumbLink | width | auto | 134.672px |
| rest | breadcrumbLink | height | auto | 20px |
| rest | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbLink | box.y | 31 | 30 |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbLink | box.height | 18 | 20 |
| rest | breadcrumbSeparator | display | block | flex |
| rest | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparator | box.x | 470 | 461.67 |
| rest | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.x | 494 | 481.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | trigger | width | 20px | 24px |
| rest | trigger | height | 20px | 24px |
| rest | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | trigger | cursor | default | pointer |
| rest | trigger | text-align | center | start |
| rest | trigger | inset-inline-start | 200px | 196px |
| rest | trigger | box.x | 216 | 212 |
| rest | trigger | box.y | 250 | 248 |
| rest | trigger | box.width | 20 | 24 |
| rest | trigger | box.height | 20 | 24 |
| rest | openTrigger | width | 20px | 24px |
| rest | openTrigger | height | 20px | 24px |
| rest | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | openTrigger | cursor | default | pointer |
| rest | openTrigger | text-align | center | start |
| rest | openTrigger | rotate | 90deg | none |
| rest | openTrigger | inset-inline-start | 200px | 196px |
| rest | openTrigger | box.x | 216 | 212 |
| rest | openTrigger | box.y | 118 | 116 |
| rest | openTrigger | box.width | 20 | 24 |
| rest | openTrigger | box.height | 20 | 24 |
| rest | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | triggerIcon | cursor | default | pointer |
| rest | triggerIcon | text-align | center | start |
| rest | triggerIcon | box.x | 218 | 216 |
| rest | openTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | openTriggerIcon | cursor | default | pointer |
| rest | openTriggerIcon | text-align | center | start |
| rest | openTriggerIcon | rotate | none | 90deg |
| rest | openTriggerIcon | box.x | 218 | 216 |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | container | translate | none | -100% |
| collapsed | container | inset-inline-start | -256px | 0px |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brand | padding | 8px | 6px 8px |
| collapsed | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brand | text-align | left | start |
| collapsed | brandLogo | text-align | left | start |
| collapsed | brandLogoIcon | text-align | left | start |
| collapsed | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| collapsed | brandText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brandText | text-align | left | start |
| collapsed | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brandName | text-align | left | start |
| collapsed | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brandPlan | text-align | left | start |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsed | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| collapsed | sectionButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sectionButton | text-align | left | start |
| collapsed | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sectionIcon | text-align | left | start |
| collapsed | sectionText | width | 73px | 70.8281px |
| collapsed | sectionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sectionText | overflow | hidden | visible |
| collapsed | sectionText | text-align | left | start |
| collapsed | sectionText | box.width | 73 | 70.83 |
| collapsed | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sub | translate | 1px | none |
| collapsed | sub | box.x | -225 | -226 |
| collapsed | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | subItem | box.x | -214 | -215 |
| collapsed | subButton | padding | 0px 8px | 4px 8px |
| collapsed | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | subButton | translate | -1px | none |
| collapsed | projectsGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| collapsed | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectButton | text-align | left | start |
| collapsed | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectIcon | text-align | left | start |
| collapsed | projectAction | width | 20px | 24px |
| collapsed | projectAction | height | 20px | 24px |
| collapsed | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectAction | cursor | default | pointer |
| collapsed | projectAction | inset-inline-start | 200px | 196px |
| collapsed | projectAction | box.x | -40 | -44 |
| collapsed | projectAction | box.y | 410 | 408 |
| collapsed | projectAction | box.width | 20 | 24 |
| collapsed | projectAction | box.height | 20 | 24 |
| collapsed | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectActionIcon | cursor | default | pointer |
| collapsed | projectActionIcon | box.x | -38 | -40 |
| collapsed | moreButton | padding | 8px | 6px 8px |
| collapsed | moreButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | moreButton | cursor | default | pointer |
| collapsed | moreButton | text-align | left | start |
| collapsed | moreIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | moreIcon | cursor | default | pointer |
| collapsed | moreIcon | text-align | left | start |
| collapsed | secondaryGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | secondaryButton | padding | 8px | 6px 8px |
| collapsed | secondaryButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | secondaryButton | text-align | left | start |
| collapsed | secondaryIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | secondaryIcon | text-align | left | start |
| collapsed | secondaryText | width | 45px | 42.0312px |
| collapsed | secondaryText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | secondaryText | overflow | hidden | visible |
| collapsed | secondaryText | text-align | left | start |
| collapsed | secondaryText | box.width | 45 | 42.03 |
| collapsed | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | user | padding | 8px | 6px 8px |
| collapsed | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | user | cursor | default | pointer |
| collapsed | user | text-align | left | start |
| collapsed | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | avatar | border-radius | 10px | 9999px |
| collapsed | avatar | cursor | default | pointer |
| collapsed | avatar | overflow | hidden | visible |
| collapsed | avatar | text-align | left | start |
| collapsed | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userText | cursor | default | pointer |
| collapsed | userText | text-align | left | start |
| collapsed | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userName | cursor | default | pointer |
| collapsed | userName | text-align | left | start |
| collapsed | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userEmail | cursor | default | pointer |
| collapsed | userEmail | text-align | left | start |
| collapsed | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userChevron | cursor | default | pointer |
| collapsed | userChevron | text-align | left | start |
| collapsed | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| collapsed | insetHeader | padding | 0px | 0px 16px |
| collapsed | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsed | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbLink | display | inline | block |
| collapsed | breadcrumbLink | width | auto | 134.672px |
| collapsed | breadcrumbLink | height | auto | 20px |
| collapsed | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbLink | box.y | 31 | 30 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparator | box.x | 222 | 213.67 |
| collapsed | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumbPage | box.x | 246 | 233.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | trigger | width | 20px | 24px |
| collapsed | trigger | height | 20px | 24px |
| collapsed | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | trigger | cursor | default | pointer |
| collapsed | trigger | text-align | center | start |
| collapsed | trigger | inset-inline-start | 200px | 196px |
| collapsed | trigger | box.x | -40 | -44 |
| collapsed | trigger | box.y | 250 | 248 |
| collapsed | trigger | box.width | 20 | 24 |
| collapsed | trigger | box.height | 20 | 24 |
| collapsed | openTrigger | width | 20px | 24px |
| collapsed | openTrigger | height | 20px | 24px |
| collapsed | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | openTrigger | cursor | default | pointer |
| collapsed | openTrigger | text-align | center | start |
| collapsed | openTrigger | rotate | 90deg | none |
| collapsed | openTrigger | inset-inline-start | 200px | 196px |
| collapsed | openTrigger | box.x | -40 | -44 |
| collapsed | openTrigger | box.y | 118 | 116 |
| collapsed | openTrigger | box.width | 20 | 24 |
| collapsed | openTrigger | box.height | 20 | 24 |
| collapsed | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | triggerIcon | cursor | default | pointer |
| collapsed | triggerIcon | text-align | center | start |
| collapsed | triggerIcon | box.x | -38 | -40 |
| collapsed | openTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | openTriggerIcon | cursor | default | pointer |
| collapsed | openTriggerIcon | text-align | center | start |
| collapsed | openTriggerIcon | rotate | none | 90deg |
| collapsed | openTriggerIcon | box.x | -38 | -40 |
| collapsed | focusOrder | value | ["a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Acme IncEnterprisePlatformPlaygroundPlay\"","button[sidebar-trigger] \"Toggle Sidebar\""] |
| projectMenu | menu | value | {"x":240,"y":410,"width":192,"height":115} | {"x":240,"y":408,"width":192,"height":103} |
| projectMenu | bottomFromTriggerBottom | value | 95 | 79 |
| projectMenu | focus | value | div role=menu[dropdown-menu-content] "View ProjectShare ProjectDelete Project" | div role=menu[dropdown-menu-content] "Design Engineering" |
| projectMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "View Project" | a role=menuitem[dropdown-menu-link-item] "View Project" |
| projectMenu | afterEscape | value | button[dropdown-menu-trigger] "More" | button[sidebar-menu-action] "More for Design Engineering" |
| projectMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | brand | padding | 8px | 6px 8px |
| projectMenu | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | brand | text-align | left | start |
| projectMenu | brandLogo | text-align | left | start |
| projectMenu | brandLogoIcon | text-align | left | start |
| projectMenu | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| projectMenu | brandText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | brandText | text-align | left | start |
| projectMenu | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | brandName | text-align | left | start |
| projectMenu | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | brandPlan | text-align | left | start |
| projectMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | groupLabel | gap | normal | 8px |
| projectMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| projectMenu | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| projectMenu | sectionButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sectionButton | text-align | left | start |
| projectMenu | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sectionIcon | text-align | left | start |
| projectMenu | sectionText | width | 73px | 70.8281px |
| projectMenu | sectionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sectionText | overflow | hidden | visible |
| projectMenu | sectionText | text-align | left | start |
| projectMenu | sectionText | box.width | 73 | 70.83 |
| projectMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sub | translate | 1px | none |
| projectMenu | sub | box.x | 31 | 30 |
| projectMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | subItem | box.x | 42 | 41 |
| projectMenu | subButton | padding | 0px 8px | 4px 8px |
| projectMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | subButton | translate | -1px | none |
| projectMenu | projectsGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| projectMenu | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | projectButton | text-align | left | start |
| projectMenu | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | projectIcon | text-align | left | start |
| projectMenu | projectAction | width | 20px | 24px |
| projectMenu | projectAction | height | 20px | 24px |
| projectMenu | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | projectAction | background-color | rgba(0, 0, 0, 0) | rgb(245, 245, 245) |
| projectMenu | projectAction | cursor | default | pointer |
| projectMenu | projectAction | inset-inline-start | 200px | 196px |
| projectMenu | projectAction | box.x | 216 | 212 |
| projectMenu | projectAction | box.y | 410 | 408 |
| projectMenu | projectAction | box.width | 20 | 24 |
| projectMenu | projectAction | box.height | 20 | 24 |
| projectMenu | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | projectActionIcon | cursor | default | pointer |
| projectMenu | projectActionIcon | box.x | 218 | 216 |
| projectMenu | moreButton | padding | 8px | 6px 8px |
| projectMenu | moreButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | moreButton | cursor | default | pointer |
| projectMenu | moreButton | text-align | left | start |
| projectMenu | moreIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | moreIcon | cursor | default | pointer |
| projectMenu | moreIcon | text-align | left | start |
| projectMenu | secondaryGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | secondaryButton | padding | 8px | 6px 8px |
| projectMenu | secondaryButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | secondaryButton | text-align | left | start |
| projectMenu | secondaryIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | secondaryIcon | text-align | left | start |
| projectMenu | secondaryText | width | 45px | 42.0312px |
| projectMenu | secondaryText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | secondaryText | overflow | hidden | visible |
| projectMenu | secondaryText | text-align | left | start |
| projectMenu | secondaryText | box.width | 45 | 42.03 |
| projectMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | user | padding | 8px | 6px 8px |
| projectMenu | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | user | cursor | default | pointer |
| projectMenu | user | text-align | left | start |
| projectMenu | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | avatar | border-radius | 10px | 9999px |
| projectMenu | avatar | cursor | default | pointer |
| projectMenu | avatar | overflow | hidden | visible |
| projectMenu | avatar | text-align | left | start |
| projectMenu | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | userText | cursor | default | pointer |
| projectMenu | userText | text-align | left | start |
| projectMenu | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | userName | cursor | default | pointer |
| projectMenu | userName | text-align | left | start |
| projectMenu | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | userEmail | cursor | default | pointer |
| projectMenu | userEmail | text-align | left | start |
| projectMenu | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | userChevron | cursor | default | pointer |
| projectMenu | userChevron | text-align | left | start |
| projectMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| projectMenu | insetHeader | padding | 0px | 0px 16px |
| projectMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sidebarTrigger | padding | 0px | 4px 0px |
| projectMenu | sidebarTrigger | gap | 8px | normal |
| projectMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | cursor | default | pointer |
| projectMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sidebarTriggerIcon | cursor | default | pointer |
| projectMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| projectMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| projectMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| projectMenu | breadcrumbList | width | 263px | 247.844px |
| projectMenu | breadcrumbList | gap | 10px | 6px |
| projectMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| projectMenu | breadcrumbList | box.width | 263 | 247.84 |
| projectMenu | breadcrumbLink | display | inline | block |
| projectMenu | breadcrumbLink | width | auto | 134.672px |
| projectMenu | breadcrumbLink | height | auto | 20px |
| projectMenu | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| projectMenu | breadcrumbLink | box.y | 31 | 30 |
| projectMenu | breadcrumbLink | box.width | 139 | 134.67 |
| projectMenu | breadcrumbLink | box.height | 18 | 20 |
| projectMenu | breadcrumbSeparator | display | block | flex |
| projectMenu | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| projectMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| projectMenu | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| projectMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| projectMenu | breadcrumbPage | width | 90px | 87.1719px |
| projectMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | breadcrumbPage | box.x | 494 | 481.67 |
| projectMenu | breadcrumbPage | box.width | 90 | 87.17 |
| projectMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menu | display | block | flex |
| projectMenu | menu | height | 115px | 103px |
| projectMenu | menu | margin | 0px | 0px 5px 5px 4px |
| projectMenu | menu | font-size | 16px | 14px |
| projectMenu | menu | line-height | 24px | 20px |
| projectMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-radius | 8px | 10px |
| projectMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| projectMenu | menu | inset-inline-start | auto | 0px |
| projectMenu | menu | position | static | fixed |
| projectMenu | menu | box.y | 410 | 408 |
| projectMenu | menu | box.height | 115 | 103 |
| projectMenu | menuItem | height | 32px | 28px |
| projectMenu | menuItem | padding | 6px 8px | 4px 6px |
| projectMenu | menuItem | gap | 8px | 6px |
| projectMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menuItem | border-radius | 6px | 8px |
| projectMenu | menuItem | box.y | 415 | 413 |
| projectMenu | menuItem | box.height | 32 | 28 |
| projectMenu | menuItemIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| projectMenu | menuItemIcon | box.x | 253 | 251 |
| projectMenu | menuItemIcon | box.y | 423 | 419 |
| projectMenu | menuSeparator | font-size | 16px | 14px |
| projectMenu | menuSeparator | line-height | 24px | 20px |
| projectMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| projectMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| projectMenu | menuSeparator | box.y | 483 | 473 |
| projectMenu | trigger | width | 20px | 24px |
| projectMenu | trigger | height | 20px | 24px |
| projectMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | trigger | cursor | default | pointer |
| projectMenu | trigger | text-align | center | start |
| projectMenu | trigger | inset-inline-start | 200px | 196px |
| projectMenu | trigger | box.x | 216 | 212 |
| projectMenu | trigger | box.y | 250 | 248 |
| projectMenu | trigger | box.width | 20 | 24 |
| projectMenu | trigger | box.height | 20 | 24 |
| projectMenu | openTrigger | width | 20px | 24px |
| projectMenu | openTrigger | height | 20px | 24px |
| projectMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | openTrigger | cursor | default | pointer |
| projectMenu | openTrigger | text-align | center | start |
| projectMenu | openTrigger | rotate | 90deg | none |
| projectMenu | openTrigger | inset-inline-start | 200px | 196px |
| projectMenu | openTrigger | box.x | 216 | 212 |
| projectMenu | openTrigger | box.y | 118 | 116 |
| projectMenu | openTrigger | box.width | 20 | 24 |
| projectMenu | openTrigger | box.height | 20 | 24 |
| projectMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | triggerIcon | cursor | default | pointer |
| projectMenu | triggerIcon | text-align | center | start |
| projectMenu | triggerIcon | box.x | 218 | 216 |
| projectMenu | openTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | openTriggerIcon | cursor | default | pointer |
| projectMenu | openTriggerIcon | text-align | center | start |
| projectMenu | openTriggerIcon | rotate | none | 90deg |
| projectMenu | openTriggerIcon | box.x | 218 | 216 |
| userMenu | menu | value | {"x":244,"y":542,"width":224,"height":242.5} | {"x":244,"y":561.5,"width":224,"height":222.5} |
| userMenu | topFromTriggerTop | value | -194 | -174 |
| userMenu | bottomFromTriggerBottom | value | 1 | 0 |
| userMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| userMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| userMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| userMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| userMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| userMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | brand | padding | 8px | 6px 8px |
| userMenu | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | brand | text-align | left | start |
| userMenu | brandLogo | text-align | left | start |
| userMenu | brandLogoIcon | text-align | left | start |
| userMenu | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| userMenu | brandText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | brandText | text-align | left | start |
| userMenu | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | brandName | text-align | left | start |
| userMenu | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | brandPlan | text-align | left | start |
| userMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | groupLabel | gap | normal | 8px |
| userMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| userMenu | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| userMenu | sectionButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sectionButton | text-align | left | start |
| userMenu | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sectionIcon | text-align | left | start |
| userMenu | sectionText | width | 73px | 70.8281px |
| userMenu | sectionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sectionText | overflow | hidden | visible |
| userMenu | sectionText | text-align | left | start |
| userMenu | sectionText | box.width | 73 | 70.83 |
| userMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sub | translate | 1px | none |
| userMenu | sub | box.x | 31 | 30 |
| userMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | subItem | box.x | 42 | 41 |
| userMenu | subButton | padding | 0px 8px | 4px 8px |
| userMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | subButton | translate | -1px | none |
| userMenu | projectsGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| userMenu | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectButton | text-align | left | start |
| userMenu | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectIcon | text-align | left | start |
| userMenu | projectAction | width | 20px | 24px |
| userMenu | projectAction | height | 20px | 24px |
| userMenu | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectAction | cursor | default | pointer |
| userMenu | projectAction | inset-inline-start | 200px | 196px |
| userMenu | projectAction | box.x | 216 | 212 |
| userMenu | projectAction | box.y | 410 | 408 |
| userMenu | projectAction | box.width | 20 | 24 |
| userMenu | projectAction | box.height | 20 | 24 |
| userMenu | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectActionIcon | cursor | default | pointer |
| userMenu | projectActionIcon | box.x | 218 | 216 |
| userMenu | moreButton | padding | 8px | 6px 8px |
| userMenu | moreButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | moreButton | cursor | default | pointer |
| userMenu | moreButton | text-align | left | start |
| userMenu | moreIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | moreIcon | cursor | default | pointer |
| userMenu | moreIcon | text-align | left | start |
| userMenu | secondaryGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | secondaryButton | padding | 8px | 6px 8px |
| userMenu | secondaryButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | secondaryButton | text-align | left | start |
| userMenu | secondaryIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | secondaryIcon | text-align | left | start |
| userMenu | secondaryText | width | 45px | 42.0312px |
| userMenu | secondaryText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | secondaryText | overflow | hidden | visible |
| userMenu | secondaryText | text-align | left | start |
| userMenu | secondaryText | box.width | 45 | 42.03 |
| userMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | user | padding | 8px | 6px 8px |
| userMenu | user | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | user | cursor | default | pointer |
| userMenu | user | text-align | left | start |
| userMenu | avatar | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | avatar | border-radius | 10px | 9999px |
| userMenu | avatar | cursor | default | pointer |
| userMenu | avatar | overflow | hidden | visible |
| userMenu | avatar | text-align | left | start |
| userMenu | userText | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userText | cursor | default | pointer |
| userMenu | userText | text-align | left | start |
| userMenu | userName | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userName | cursor | default | pointer |
| userMenu | userName | text-align | left | start |
| userMenu | userEmail | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userEmail | cursor | default | pointer |
| userMenu | userEmail | text-align | left | start |
| userMenu | userChevron | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userChevron | cursor | default | pointer |
| userMenu | userChevron | text-align | left | start |
| userMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| userMenu | insetHeader | padding | 0px | 0px 16px |
| userMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebarTrigger | padding | 0px | 4px 0px |
| userMenu | sidebarTrigger | gap | 8px | normal |
| userMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebarTriggerIcon | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| userMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| userMenu | breadcrumbList | width | 263px | 247.844px |
| userMenu | breadcrumbList | gap | 10px | 6px |
| userMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| userMenu | breadcrumbList | box.width | 263 | 247.84 |
| userMenu | breadcrumbLink | display | inline | block |
| userMenu | breadcrumbLink | width | auto | 134.672px |
| userMenu | breadcrumbLink | height | auto | 20px |
| userMenu | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| userMenu | breadcrumbLink | box.y | 31 | 30 |
| userMenu | breadcrumbLink | box.width | 139 | 134.67 |
| userMenu | breadcrumbLink | box.height | 18 | 20 |
| userMenu | breadcrumbSeparator | display | block | flex |
| userMenu | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| userMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| userMenu | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| userMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| userMenu | breadcrumbPage | width | 90px | 87.1719px |
| userMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | breadcrumbPage | box.x | 494 | 481.67 |
| userMenu | breadcrumbPage | box.width | 90 | 87.17 |
| userMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menu | display | block | flex |
| userMenu | menu | height | 242.5px | 222.5px |
| userMenu | menu | margin | 0px | 5px 5px 0px 4px |
| userMenu | menu | font-size | 16px | 14px |
| userMenu | menu | line-height | 24px | 20px |
| userMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| userMenu | menu | inset-inline-start | auto | 0px |
| userMenu | menu | position | static | fixed |
| userMenu | menu | box.y | 542 | 561.5 |
| userMenu | menu | box.height | 242.5 | 222.5 |
| userMenu | menuLabel | display | block | flex |
| userMenu | menuLabel | padding | 0px | 6px 4px |
| userMenu | menuLabel | gap | normal | 8px |
| userMenu | menuLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuLabel | box.y | 547 | 566.5 |
| userMenu | menuItem | height | 32px | 28px |
| userMenu | menuItem | padding | 6px 8px | 4px 6px |
| userMenu | menuItem | gap | 8px | 6px |
| userMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuItem | border-radius | 6px | 8px |
| userMenu | menuItem | box.y | 601.5 | 621 |
| userMenu | menuItem | box.height | 32 | 28 |
| userMenu | menuItemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| userMenu | menuItemIcon | box.x | 257 | 255 |
| userMenu | menuItemIcon | box.y | 609.5 | 627 |
| userMenu | menuSeparator | font-size | 16px | 14px |
| userMenu | menuSeparator | line-height | 24px | 20px |
| userMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| userMenu | menuSeparator | box.y | 596.5 | 616 |
| userMenu | menuAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuAvatar | border-radius | 10px | 9999px |
| userMenu | menuAvatar | overflow | hidden | visible |
| userMenu | menuAvatar | text-align | left | start |
| userMenu | menuAvatar | box.y | 553.75 | 573.25 |
| userMenu | trigger | width | 20px | 24px |
| userMenu | trigger | height | 20px | 24px |
| userMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | trigger | cursor | default | pointer |
| userMenu | trigger | text-align | center | start |
| userMenu | trigger | inset-inline-start | 200px | 196px |
| userMenu | trigger | box.x | 216 | 212 |
| userMenu | trigger | box.y | 250 | 248 |
| userMenu | trigger | box.width | 20 | 24 |
| userMenu | trigger | box.height | 20 | 24 |
| userMenu | openTrigger | width | 20px | 24px |
| userMenu | openTrigger | height | 20px | 24px |
| userMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | openTrigger | cursor | default | pointer |
| userMenu | openTrigger | text-align | center | start |
| userMenu | openTrigger | rotate | 90deg | none |
| userMenu | openTrigger | inset-inline-start | 200px | 196px |
| userMenu | openTrigger | box.x | 216 | 212 |
| userMenu | openTrigger | box.y | 118 | 116 |
| userMenu | openTrigger | box.width | 20 | 24 |
| userMenu | openTrigger | box.height | 20 | 24 |
| userMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | triggerIcon | cursor | default | pointer |
| userMenu | triggerIcon | text-align | center | start |
| userMenu | triggerIcon | box.x | 218 | 216 |
| userMenu | openTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | openTriggerIcon | cursor | default | pointer |
| userMenu | openTriggerIcon | text-align | center | start |
| userMenu | openTriggerIcon | rotate | none | 90deg |
| userMenu | openTriggerIcon | box.x | 218 | 216 |

## standalone-desktop-dark

Focus order by name differs. shadcn: Acme IncEnterprise → Playground → Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → Toggle Sidebar → Build Your Application. RemixCN: Acme IncEnterprise → Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings → Settings pages → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → Support → Feedback → AMAlex Morganalex@example.com → Toggle Sidebar → Build Your Application.

Collapsed focus order by name differs. shadcn: Acme IncEnterprise → Playground → Toggle → History. RemixCN: Toggle Sidebar → Build Your Application → outside the block → Toggle Sidebar.

Same on both: frameShown, frameWidth, frameInnerWidth, hover, secondaryHover, reopened, projectMenuHover, scrolled.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | sections | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | focusOrder | value | ["a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\""] | ["a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\"","summary[sidebar-menu-action] \"Settings pages\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\""] |
| behavior | keyboardStart | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | pointer | value | ["Toggle: closed","Toggle: open","Toggle: closed","Toggle: closed"] | ["Playground pages: closed","Models pages: open","Documentation pages: closed","Settings pages: closed"] |
| behavior | pointerFocus | value | button[collapsible-trigger] "Toggle" | summary[sidebar-menu-action] "Playground pages" |
| behavior | triggerFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","rotate":"none","transform":"none"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","rotate":"none","transform":"none"} |
| behavior | keyboardEnter | value | ["Toggle: open","Toggle: closed","Toggle: open","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: open","Settings pages: closed"] |
| behavior | openToggle | value | {"self":{"rotate":"90deg","transform":"none"},"icon":{"rotate":"none","transform":"none"}} | {"self":{"rotate":"none","transform":"none"},"icon":{"rotate":"90deg","transform":"none"}} |
| behavior | keyboardSpace | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | secondaryFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | projectMenuKeyboard | value | {"triggerFocus":"button[dropdown-menu-trigger] \"More\"","motion":{"changedFrames":6,"firstChangeMs":92,"lastChangeMs":162,"animatedMs":70,"samples":[{"t":2,"value":"menu: none"},{"t":92,"value":"menu: 232,410 182×109 opacity=0 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, -8, 0, 0, 1) scale=none translate=none"},{"t":107,"value":"menu: 238,410 190×114 opacity=0.741429 transform=matrix3d(0.987071, 0, 0, 0, 0, 0.987071, 0, 0, 0, 0, 0.987071, 0, -2.06857, 0, 0, 1) scale=none translate=none"},{"t":115,"value":"menu: 239,410 191×115 opacity=0.925166 transform=matrix3d(0.996258, 0, 0, 0, 0, 0.996258, 0, 0, 0, 0, 0.996258, 0, -0.598668, 0, 0, 1) scale=none translate=none"},{"t":125,"value":"menu: 240,410 192×115 opacity=0.969476 transform=matrix3d(0.998474, 0, 0, 0, 0, 0.998474, 0, 0, 0, 0, 0.998474, 0, -0.244196, 0, 0, 1) scale=none translate=none"},{"t":145,"value":"menu: 240,410 192×115 opacity=0.992902 transform=matrix3d(0.999645, 0, 0, 0, 0, 0.999645, 0, 0, 0, 0, 0.999645, 0, -0.0567866, 0, 0, 1) scale=none translate=none"},{"t":162,"value":"menu: 240,410 192×115 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"enter","animation-duration":"0.15s","animation-timing-function":"ease"},"afterEnter":"div role=menuitem[dropdown-menu-item] \"View Project\"","afterArrowDown":"div role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"div role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":7,"firstChangeMs":134,"lastChangeMs":239,"animatedMs":105,"samples":[{"t":7,"value":"menu: 240,410 192×115 opacity=1 transform=none scale=none"},{"t":134,"value":"menu: 240,410 192×115 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) scale=none"},{"t":150,"value":"menu: 240,410 184×110 opacity=0.147897 transform=matrix3d(0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 1) scale=none"},{"t":167,"value":"menu: 240,410 183×109 opacity=0.0307234 transform=matrix3d(0.951536, 0, 0, 0, 0, 0.951536, 0, 0, 0, 0, 0.951536, 0, 0, 0, 0, 1) scale=none"},{"t":203,"value":"menu: 240,410 182×109 opacity=0 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 1) scale=none"},{"t":239,"value":"menu: none"}]},"afterEscape":"button[dropdown-menu-trigger] \"More\"","closed":true} | {"triggerFocus":"button[sidebar-menu-action] \"More for Design Engineering\"","motion":{"changedFrames":7,"firstChangeMs":26,"lastChangeMs":136,"animatedMs":110,"samples":[{"t":10,"value":"menu: none"},{"t":26,"value":"menu: 240,408 192×103 opacity=0 transform=none scale=none translate=none"},{"t":56,"value":"menu: 240,408 192×103 opacity=0.441395 transform=none scale=none translate=none"},{"t":91,"value":"menu: 240,408 192×103 opacity=0.839667 transform=none scale=none translate=none"},{"t":123,"value":"menu: 240,408 192×103 opacity=0.984666 transform=none scale=none translate=none"},{"t":136,"value":"menu: 240,408 192×103 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"a role=menuitem[dropdown-menu-link-item] \"View Project\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":1,"firstChangeMs":14,"lastChangeMs":14,"animatedMs":0,"samples":[{"t":2,"value":"menu: 240,408 192×103 opacity=1 transform=none scale=none"},{"t":14,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-action] \"More for Design Engineering\"","closed":true} |
| behavior | userMenuKeyboard | value | {"triggerFocus":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","motion":{"changedFrames":9,"firstChangeMs":69,"lastChangeMs":202,"animatedMs":133,"samples":[{"t":64,"value":"menu: 236,554 213×230 opacity=0 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, -8, 0, 0, 1) scale=none translate=none"},{"t":69,"value":"menu: 237,553 214×232 opacity=0.113024 transform=matrix3d(0.955651, 0, 0, 0, 0, 0.955651, 0, 0, 0, 0, 0.955651, 0, -7.09581, 0, 0, 1) scale=none translate=none"},{"t":81,"value":"menu: 239,550 217×235 opacity=0.347079 transform=matrix3d(0.967354, 0, 0, 0, 0, 0.967354, 0, 0, 0, 0, 0.967354, 0, -5.22337, 0, 0, 1) scale=none translate=none"},{"t":130,"value":"menu: 243,544 222×241 opacity=0.852114 transform=matrix3d(0.992606, 0, 0, 0, 0, 0.992606, 0, 0, 0, 0, 0.992606, 0, -1.18309, 0, 0, 1) scale=none translate=none"},{"t":164,"value":"menu: 244,542 224×242 opacity=0.969479 transform=matrix3d(0.998474, 0, 0, 0, 0, 0.998474, 0, 0, 0, 0, 0.998474, 0, -0.244164, 0, 0, 1) scale=none translate=none"},{"t":202,"value":"menu: 244,542 224×243 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"enter","animation-duration":"0.15s","animation-timing-function":"ease"},"afterEnter":"div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"div role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"div role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":8,"firstChangeMs":78,"lastChangeMs":244,"animatedMs":166,"samples":[{"t":6,"value":"menu: 244,542 224×243 opacity=1 transform=none scale=none"},{"t":78,"value":"menu: 244,542 224×243 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) scale=none"},{"t":89,"value":"menu: 244,549 218×236 opacity=0.424138 transform=matrix3d(0.971207, 0, 0, 0, 0, 0.971207, 0, 0, 0, 0, 0.971207, 0, 0, 0, 0, 1) scale=none"},{"t":114,"value":"menu: 244,553 214×231 opacity=0.075176 transform=matrix3d(0.953759, 0, 0, 0, 0, 0.953759, 0, 0, 0, 0, 0.953759, 0, 0, 0, 0, 1) scale=none"},{"t":151,"value":"menu: 244,554 213×230 opacity=0.00701043 transform=matrix3d(0.950351, 0, 0, 0, 0, 0.950351, 0, 0, 0, 0, 0.950351, 0, 0, 0, 0, 1) scale=none"},{"t":244,"value":"menu: none"}]},"afterEscape":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","closed":true} | {"triggerFocus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","motion":{"changedFrames":7,"firstChangeMs":36,"lastChangeMs":142,"animatedMs":106,"samples":[{"t":1,"value":"menu: none"},{"t":36,"value":"menu: 244,562 224×223 opacity=0 transform=none scale=none translate=none"},{"t":66,"value":"menu: 244,562 224×223 opacity=0.441099 transform=none scale=none translate=none"},{"t":88,"value":"menu: 244,562 224×223 opacity=0.838823 transform=none scale=none translate=none"},{"t":127,"value":"menu: 244,562 224×223 opacity=0.984636 transform=none scale=none translate=none"},{"t":142,"value":"menu: 244,562 224×223 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":1,"firstChangeMs":17,"lastChangeMs":17,"animatedMs":0,"samples":[{"t":1,"value":"menu: 244,562 224×223 opacity=1 transform=none scale=none"},{"t":17,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","closed":true} |
| behavior | toggleMotion | value | {"computed":{"transition-property":"transform, translate, scale, rotate","transition-duration":"0.15s","transition-timing-function":"cubic-bezier(0.4, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"icon":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"open":{"changedFrames":10,"firstChangeMs":15,"lastChangeMs":165,"animatedMs":150,"samples":[{"t":2,"value":"toggle: 216,286 20×20 rotate=none transform=none \| icon: 218,288 16×16 rotate=none transform=none"},{"t":15,"value":"toggle: 216,286 20×20 rotate=0deg transform=none \| icon: 218,288 16×16 rotate=none transform=none"},{"t":33,"value":"toggle: 216,286 21×21 rotate=2.93052deg transform=none \| icon: 218,288 17×17 rotate=none transform=none"},{"t":81,"value":"toggle: 213,283 27×27 rotate=62.6169deg transform=none \| icon: 215,285 22×22 rotate=none transform=none"},{"t":133,"value":"toggle: 216,286 21×21 rotate=87.1812deg transform=none \| icon: 218,288 17×17 rotate=none transform=none"},{"t":165,"value":"toggle: 216,286 20×20 rotate=90deg transform=none \| icon: 218,288 16×16 rotate=none transform=none"}]}} | {"computed":{"transition-property":"transform, background-color, color","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"icon":{"transition-property":"rotate","transition-duration":"0.2s","transition-timing-function":"ease","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"open":{"changedFrames":11,"firstChangeMs":17,"lastChangeMs":253,"animatedMs":236,"samples":[{"t":3,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 16×16 rotate=none transform=none"},{"t":17,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 16×16 rotate=0deg transform=none"},{"t":56,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 214,286 20×20 rotate=19.8281deg transform=none"},{"t":103,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 213,285 21×21 rotate=63.4848deg transform=none"},{"t":191,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 215,287 18×18 rotate=83.2496deg transform=none"},{"t":253,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 16×16 rotate=90deg transform=none"}]}} |
| behavior | collapseMotion | value | {"container":{"transition-property":"left, right, width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"gap":{"transition-property":"width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"collapse":{"changedFrames":13,"firstChangeMs":77,"lastChangeMs":277,"animatedMs":200,"samples":[{"t":6,"value":"container: 0,0 256×800 \| inset: 256,8 1016×784"},{"t":77,"value":"container: 0,0 256×800 \| inset: 264,8 1008×784"},{"t":110,"value":"container: -43,0 256×800 \| inset: 221,8 1051×784"},{"t":175,"value":"container: -128,0 256×800 \| inset: 136,8 1136×784"},{"t":228,"value":"container: -192,0 256×800 \| inset: 72,8 1200×784"},{"t":277,"value":"container: -256,0 256×800 \| inset: 8,8 1264×784"}]}} | {"container":{"transition-property":"translate, width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"gap":{"transition-property":"width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"collapse":{"changedFrames":12,"firstChangeMs":127,"lastChangeMs":349,"animatedMs":222,"samples":[{"t":3,"value":"container: 0,0 256×800 \| inset: 256,8 1016×784"},{"t":127,"value":"container: 0,0 256×800 \| inset: 264,8 1008×784"},{"t":168,"value":"container: -43,0 256×800 \| inset: 221,8 1051×784"},{"t":232,"value":"container: -107,0 256×800 \| inset: 157,8 1115×784"},{"t":291,"value":"container: -192,0 256×800 \| inset: 72,8 1200×784"},{"t":349,"value":"container: -256,0 256×800 \| inset: 8,8 1264×784"}]}} |
| behavior | reopenMotion | value | {"changedFrames":12,"firstChangeMs":28,"lastChangeMs":209,"animatedMs":181,"samples":[{"t":20,"value":"container: -256,0 256×800 \| inset: 0,8 1272×784"},{"t":28,"value":"container: -235,0 256×800 \| inset: 21,8 1251×784"},{"t":60,"value":"container: -192,0 256×800 \| inset: 64,8 1208×784"},{"t":112,"value":"container: -128,0 256×800 \| inset: 128,8 1144×784"},{"t":162,"value":"container: -64,0 256×800 \| inset: 192,8 1080×784"},{"t":209,"value":"container: 0,0 256×800 \| inset: 256,8 1016×784"}]} | {"changedFrames":13,"firstChangeMs":47,"lastChangeMs":254,"animatedMs":207,"samples":[{"t":3,"value":"container: -256,0 256×800 \| inset: 8,8 1264×784"},{"t":47,"value":"container: -256,0 256×800 \| inset: 0,8 1272×784"},{"t":94,"value":"container: -213,0 256×800 \| inset: 43,8 1229×784"},{"t":155,"value":"container: -128,0 256×800 \| inset: 128,8 1144×784"},{"t":205,"value":"container: -64,0 256×800 \| inset: 192,8 1080×784"},{"t":254,"value":"container: 0,0 256×800 \| inset: 256,8 1016×784"}]} |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | brand | padding | 8px | 6px 8px |
| rest | brand | text-align | left | start |
| rest | brandLogo | text-align | left | start |
| rest | brandLogoIcon | text-align | left | start |
| rest | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| rest | brandText | text-align | left | start |
| rest | brandName | text-align | left | start |
| rest | brandPlan | text-align | left | start |
| rest | groupLabel | gap | normal | 8px |
| rest | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| rest | sectionButton | text-align | left | start |
| rest | sectionIcon | text-align | left | start |
| rest | sectionText | width | 73px | 70.8281px |
| rest | sectionText | overflow | hidden | visible |
| rest | sectionText | text-align | left | start |
| rest | sectionText | box.width | 73 | 70.83 |
| rest | sub | translate | 1px | none |
| rest | sub | box.x | 31 | 30 |
| rest | subItem | box.x | 42 | 41 |
| rest | subButton | padding | 0px 8px | 4px 8px |
| rest | subButton | translate | -1px | none |
| rest | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| rest | projectButton | text-align | left | start |
| rest | projectIcon | text-align | left | start |
| rest | projectAction | width | 20px | 24px |
| rest | projectAction | height | 20px | 24px |
| rest | projectAction | cursor | default | pointer |
| rest | projectAction | inset-inline-start | 200px | 196px |
| rest | projectAction | box.x | 216 | 212 |
| rest | projectAction | box.y | 410 | 408 |
| rest | projectAction | box.width | 20 | 24 |
| rest | projectAction | box.height | 20 | 24 |
| rest | projectActionIcon | cursor | default | pointer |
| rest | projectActionIcon | box.x | 218 | 216 |
| rest | moreButton | padding | 8px | 6px 8px |
| rest | moreButton | cursor | default | pointer |
| rest | moreButton | text-align | left | start |
| rest | moreIcon | cursor | default | pointer |
| rest | moreIcon | text-align | left | start |
| rest | secondaryButton | padding | 8px | 6px 8px |
| rest | secondaryButton | text-align | left | start |
| rest | secondaryIcon | text-align | left | start |
| rest | secondaryText | width | 45px | 42.0312px |
| rest | secondaryText | overflow | hidden | visible |
| rest | secondaryText | text-align | left | start |
| rest | secondaryText | box.width | 45 | 42.03 |
| rest | user | padding | 8px | 6px 8px |
| rest | user | cursor | default | pointer |
| rest | user | text-align | left | start |
| rest | avatar | border-radius | 10px | 9999px |
| rest | avatar | cursor | default | pointer |
| rest | avatar | overflow | hidden | visible |
| rest | avatar | text-align | left | start |
| rest | userText | cursor | default | pointer |
| rest | userText | text-align | left | start |
| rest | userName | cursor | default | pointer |
| rest | userName | text-align | left | start |
| rest | userEmail | cursor | default | pointer |
| rest | userEmail | text-align | left | start |
| rest | userChevron | cursor | default | pointer |
| rest | userChevron | text-align | left | start |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| rest | insetHeader | padding | 0px | 0px 16px |
| rest | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbLink | display | inline | block |
| rest | breadcrumbLink | width | auto | 134.672px |
| rest | breadcrumbLink | height | auto | 20px |
| rest | breadcrumbLink | box.y | 31 | 30 |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbLink | box.height | 18 | 20 |
| rest | breadcrumbSeparator | display | block | flex |
| rest | breadcrumbSeparator | box.x | 470 | 461.67 |
| rest | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | box.x | 494 | 481.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | trigger | width | 20px | 24px |
| rest | trigger | height | 20px | 24px |
| rest | trigger | cursor | default | pointer |
| rest | trigger | text-align | center | start |
| rest | trigger | inset-inline-start | 200px | 196px |
| rest | trigger | box.x | 216 | 212 |
| rest | trigger | box.y | 250 | 248 |
| rest | trigger | box.width | 20 | 24 |
| rest | trigger | box.height | 20 | 24 |
| rest | openTrigger | width | 20px | 24px |
| rest | openTrigger | height | 20px | 24px |
| rest | openTrigger | cursor | default | pointer |
| rest | openTrigger | text-align | center | start |
| rest | openTrigger | rotate | 90deg | none |
| rest | openTrigger | inset-inline-start | 200px | 196px |
| rest | openTrigger | box.x | 216 | 212 |
| rest | openTrigger | box.y | 118 | 116 |
| rest | openTrigger | box.width | 20 | 24 |
| rest | openTrigger | box.height | 20 | 24 |
| rest | triggerIcon | cursor | default | pointer |
| rest | triggerIcon | text-align | center | start |
| rest | triggerIcon | box.x | 218 | 216 |
| rest | openTriggerIcon | cursor | default | pointer |
| rest | openTriggerIcon | text-align | center | start |
| rest | openTriggerIcon | rotate | none | 90deg |
| rest | openTriggerIcon | box.x | 218 | 216 |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | container | translate | none | -100% |
| collapsed | container | inset-inline-start | -256px | 0px |
| collapsed | brand | padding | 8px | 6px 8px |
| collapsed | brand | text-align | left | start |
| collapsed | brandLogo | text-align | left | start |
| collapsed | brandLogoIcon | text-align | left | start |
| collapsed | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| collapsed | brandText | text-align | left | start |
| collapsed | brandName | text-align | left | start |
| collapsed | brandPlan | text-align | left | start |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| collapsed | sectionButton | text-align | left | start |
| collapsed | sectionIcon | text-align | left | start |
| collapsed | sectionText | width | 73px | 70.8281px |
| collapsed | sectionText | overflow | hidden | visible |
| collapsed | sectionText | text-align | left | start |
| collapsed | sectionText | box.width | 73 | 70.83 |
| collapsed | sub | translate | 1px | none |
| collapsed | sub | box.x | -225 | -226 |
| collapsed | subItem | box.x | -214 | -215 |
| collapsed | subButton | padding | 0px 8px | 4px 8px |
| collapsed | subButton | translate | -1px | none |
| collapsed | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| collapsed | projectButton | text-align | left | start |
| collapsed | projectIcon | text-align | left | start |
| collapsed | projectAction | width | 20px | 24px |
| collapsed | projectAction | height | 20px | 24px |
| collapsed | projectAction | cursor | default | pointer |
| collapsed | projectAction | inset-inline-start | 200px | 196px |
| collapsed | projectAction | box.x | -40 | -44 |
| collapsed | projectAction | box.y | 410 | 408 |
| collapsed | projectAction | box.width | 20 | 24 |
| collapsed | projectAction | box.height | 20 | 24 |
| collapsed | projectActionIcon | cursor | default | pointer |
| collapsed | projectActionIcon | box.x | -38 | -40 |
| collapsed | moreButton | padding | 8px | 6px 8px |
| collapsed | moreButton | cursor | default | pointer |
| collapsed | moreButton | text-align | left | start |
| collapsed | moreIcon | cursor | default | pointer |
| collapsed | moreIcon | text-align | left | start |
| collapsed | secondaryButton | padding | 8px | 6px 8px |
| collapsed | secondaryButton | text-align | left | start |
| collapsed | secondaryIcon | text-align | left | start |
| collapsed | secondaryText | width | 45px | 42.0312px |
| collapsed | secondaryText | overflow | hidden | visible |
| collapsed | secondaryText | text-align | left | start |
| collapsed | secondaryText | box.width | 45 | 42.03 |
| collapsed | user | padding | 8px | 6px 8px |
| collapsed | user | cursor | default | pointer |
| collapsed | user | text-align | left | start |
| collapsed | avatar | border-radius | 10px | 9999px |
| collapsed | avatar | cursor | default | pointer |
| collapsed | avatar | overflow | hidden | visible |
| collapsed | avatar | text-align | left | start |
| collapsed | userText | cursor | default | pointer |
| collapsed | userText | text-align | left | start |
| collapsed | userName | cursor | default | pointer |
| collapsed | userName | text-align | left | start |
| collapsed | userEmail | cursor | default | pointer |
| collapsed | userEmail | text-align | left | start |
| collapsed | userChevron | cursor | default | pointer |
| collapsed | userChevron | text-align | left | start |
| collapsed | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| collapsed | insetHeader | padding | 0px | 0px 16px |
| collapsed | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsed | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbLink | display | inline | block |
| collapsed | breadcrumbLink | width | auto | 134.672px |
| collapsed | breadcrumbLink | height | auto | 20px |
| collapsed | breadcrumbLink | box.y | 31 | 30 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | box.x | 222 | 213.67 |
| collapsed | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | box.x | 246 | 233.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | trigger | width | 20px | 24px |
| collapsed | trigger | height | 20px | 24px |
| collapsed | trigger | cursor | default | pointer |
| collapsed | trigger | text-align | center | start |
| collapsed | trigger | inset-inline-start | 200px | 196px |
| collapsed | trigger | box.x | -40 | -44 |
| collapsed | trigger | box.y | 250 | 248 |
| collapsed | trigger | box.width | 20 | 24 |
| collapsed | trigger | box.height | 20 | 24 |
| collapsed | openTrigger | width | 20px | 24px |
| collapsed | openTrigger | height | 20px | 24px |
| collapsed | openTrigger | cursor | default | pointer |
| collapsed | openTrigger | text-align | center | start |
| collapsed | openTrigger | rotate | 90deg | none |
| collapsed | openTrigger | inset-inline-start | 200px | 196px |
| collapsed | openTrigger | box.x | -40 | -44 |
| collapsed | openTrigger | box.y | 118 | 116 |
| collapsed | openTrigger | box.width | 20 | 24 |
| collapsed | openTrigger | box.height | 20 | 24 |
| collapsed | triggerIcon | cursor | default | pointer |
| collapsed | triggerIcon | text-align | center | start |
| collapsed | triggerIcon | box.x | -38 | -40 |
| collapsed | openTriggerIcon | cursor | default | pointer |
| collapsed | openTriggerIcon | text-align | center | start |
| collapsed | openTriggerIcon | rotate | none | 90deg |
| collapsed | openTriggerIcon | box.x | -38 | -40 |
| collapsed | focusOrder | value | ["a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Acme IncEnterprisePlatformPlaygroundPlay\"","button[sidebar-trigger] \"Toggle Sidebar\""] |
| projectMenu | menu | value | {"x":240,"y":410,"width":192,"height":115} | {"x":240,"y":408,"width":192,"height":103} |
| projectMenu | bottomFromTriggerBottom | value | 95 | 79 |
| projectMenu | focus | value | div role=menu[dropdown-menu-content] "View ProjectShare ProjectDelete Project" | div role=menu[dropdown-menu-content] "Design Engineering" |
| projectMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "View Project" | a role=menuitem[dropdown-menu-link-item] "View Project" |
| projectMenu | afterEscape | value | button[dropdown-menu-trigger] "More" | button[sidebar-menu-action] "More for Design Engineering" |
| projectMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | brand | padding | 8px | 6px 8px |
| projectMenu | brand | text-align | left | start |
| projectMenu | brandLogo | text-align | left | start |
| projectMenu | brandLogoIcon | text-align | left | start |
| projectMenu | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| projectMenu | brandText | text-align | left | start |
| projectMenu | brandName | text-align | left | start |
| projectMenu | brandPlan | text-align | left | start |
| projectMenu | groupLabel | gap | normal | 8px |
| projectMenu | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| projectMenu | sectionButton | text-align | left | start |
| projectMenu | sectionIcon | text-align | left | start |
| projectMenu | sectionText | width | 73px | 70.8281px |
| projectMenu | sectionText | overflow | hidden | visible |
| projectMenu | sectionText | text-align | left | start |
| projectMenu | sectionText | box.width | 73 | 70.83 |
| projectMenu | sub | translate | 1px | none |
| projectMenu | sub | box.x | 31 | 30 |
| projectMenu | subItem | box.x | 42 | 41 |
| projectMenu | subButton | padding | 0px 8px | 4px 8px |
| projectMenu | subButton | translate | -1px | none |
| projectMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| projectMenu | projectButton | text-align | left | start |
| projectMenu | projectIcon | text-align | left | start |
| projectMenu | projectAction | width | 20px | 24px |
| projectMenu | projectAction | height | 20px | 24px |
| projectMenu | projectAction | background-color | rgba(0, 0, 0, 0) | rgb(38, 38, 38) |
| projectMenu | projectAction | cursor | default | pointer |
| projectMenu | projectAction | inset-inline-start | 200px | 196px |
| projectMenu | projectAction | box.x | 216 | 212 |
| projectMenu | projectAction | box.y | 410 | 408 |
| projectMenu | projectAction | box.width | 20 | 24 |
| projectMenu | projectAction | box.height | 20 | 24 |
| projectMenu | projectActionIcon | cursor | default | pointer |
| projectMenu | projectActionIcon | box.x | 218 | 216 |
| projectMenu | moreButton | padding | 8px | 6px 8px |
| projectMenu | moreButton | cursor | default | pointer |
| projectMenu | moreButton | text-align | left | start |
| projectMenu | moreIcon | cursor | default | pointer |
| projectMenu | moreIcon | text-align | left | start |
| projectMenu | secondaryButton | padding | 8px | 6px 8px |
| projectMenu | secondaryButton | text-align | left | start |
| projectMenu | secondaryIcon | text-align | left | start |
| projectMenu | secondaryText | width | 45px | 42.0312px |
| projectMenu | secondaryText | overflow | hidden | visible |
| projectMenu | secondaryText | text-align | left | start |
| projectMenu | secondaryText | box.width | 45 | 42.03 |
| projectMenu | user | padding | 8px | 6px 8px |
| projectMenu | user | cursor | default | pointer |
| projectMenu | user | text-align | left | start |
| projectMenu | avatar | border-radius | 10px | 9999px |
| projectMenu | avatar | cursor | default | pointer |
| projectMenu | avatar | overflow | hidden | visible |
| projectMenu | avatar | text-align | left | start |
| projectMenu | userText | cursor | default | pointer |
| projectMenu | userText | text-align | left | start |
| projectMenu | userName | cursor | default | pointer |
| projectMenu | userName | text-align | left | start |
| projectMenu | userEmail | cursor | default | pointer |
| projectMenu | userEmail | text-align | left | start |
| projectMenu | userChevron | cursor | default | pointer |
| projectMenu | userChevron | text-align | left | start |
| projectMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| projectMenu | insetHeader | padding | 0px | 0px 16px |
| projectMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | sidebarTrigger | padding | 0px | 4px 0px |
| projectMenu | sidebarTrigger | gap | 8px | normal |
| projectMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | cursor | default | pointer |
| projectMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | sidebarTriggerIcon | cursor | default | pointer |
| projectMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| projectMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| projectMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| projectMenu | breadcrumbList | width | 263px | 247.844px |
| projectMenu | breadcrumbList | gap | 10px | 6px |
| projectMenu | breadcrumbList | box.width | 263 | 247.84 |
| projectMenu | breadcrumbLink | display | inline | block |
| projectMenu | breadcrumbLink | width | auto | 134.672px |
| projectMenu | breadcrumbLink | height | auto | 20px |
| projectMenu | breadcrumbLink | box.y | 31 | 30 |
| projectMenu | breadcrumbLink | box.width | 139 | 134.67 |
| projectMenu | breadcrumbLink | box.height | 18 | 20 |
| projectMenu | breadcrumbSeparator | display | block | flex |
| projectMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| projectMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| projectMenu | breadcrumbPage | width | 90px | 87.1719px |
| projectMenu | breadcrumbPage | box.x | 494 | 481.67 |
| projectMenu | breadcrumbPage | box.width | 90 | 87.17 |
| projectMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | menu | display | block | flex |
| projectMenu | menu | height | 115px | 103px |
| projectMenu | menu | margin | 0px | 0px 5px 5px 4px |
| projectMenu | menu | font-size | 16px | 14px |
| projectMenu | menu | line-height | 24px | 20px |
| projectMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-radius | 8px | 10px |
| projectMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| projectMenu | menu | inset-inline-start | auto | 0px |
| projectMenu | menu | position | static | fixed |
| projectMenu | menu | box.y | 410 | 408 |
| projectMenu | menu | box.height | 115 | 103 |
| projectMenu | menuItem | height | 32px | 28px |
| projectMenu | menuItem | padding | 6px 8px | 4px 6px |
| projectMenu | menuItem | gap | 8px | 6px |
| projectMenu | menuItem | border-radius | 6px | 8px |
| projectMenu | menuItem | box.y | 415 | 413 |
| projectMenu | menuItem | box.height | 32 | 28 |
| projectMenu | menuItemIcon | box.x | 253 | 251 |
| projectMenu | menuItemIcon | box.y | 423 | 419 |
| projectMenu | menuSeparator | font-size | 16px | 14px |
| projectMenu | menuSeparator | line-height | 24px | 20px |
| projectMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| projectMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| projectMenu | menuSeparator | box.y | 483 | 473 |
| projectMenu | trigger | width | 20px | 24px |
| projectMenu | trigger | height | 20px | 24px |
| projectMenu | trigger | cursor | default | pointer |
| projectMenu | trigger | text-align | center | start |
| projectMenu | trigger | inset-inline-start | 200px | 196px |
| projectMenu | trigger | box.x | 216 | 212 |
| projectMenu | trigger | box.y | 250 | 248 |
| projectMenu | trigger | box.width | 20 | 24 |
| projectMenu | trigger | box.height | 20 | 24 |
| projectMenu | openTrigger | width | 20px | 24px |
| projectMenu | openTrigger | height | 20px | 24px |
| projectMenu | openTrigger | cursor | default | pointer |
| projectMenu | openTrigger | text-align | center | start |
| projectMenu | openTrigger | rotate | 90deg | none |
| projectMenu | openTrigger | inset-inline-start | 200px | 196px |
| projectMenu | openTrigger | box.x | 216 | 212 |
| projectMenu | openTrigger | box.y | 118 | 116 |
| projectMenu | openTrigger | box.width | 20 | 24 |
| projectMenu | openTrigger | box.height | 20 | 24 |
| projectMenu | triggerIcon | cursor | default | pointer |
| projectMenu | triggerIcon | text-align | center | start |
| projectMenu | triggerIcon | box.x | 218 | 216 |
| projectMenu | openTriggerIcon | cursor | default | pointer |
| projectMenu | openTriggerIcon | text-align | center | start |
| projectMenu | openTriggerIcon | rotate | none | 90deg |
| projectMenu | openTriggerIcon | box.x | 218 | 216 |
| userMenu | menu | value | {"x":244,"y":542,"width":224,"height":242.5} | {"x":244,"y":561.5,"width":224,"height":222.5} |
| userMenu | topFromTriggerTop | value | -194 | -174 |
| userMenu | bottomFromTriggerBottom | value | 1 | 0 |
| userMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| userMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| userMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| userMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| userMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| userMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | brand | padding | 8px | 6px 8px |
| userMenu | brand | text-align | left | start |
| userMenu | brandLogo | text-align | left | start |
| userMenu | brandLogoIcon | text-align | left | start |
| userMenu | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| userMenu | brandText | text-align | left | start |
| userMenu | brandName | text-align | left | start |
| userMenu | brandPlan | text-align | left | start |
| userMenu | groupLabel | gap | normal | 8px |
| userMenu | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| userMenu | sectionButton | text-align | left | start |
| userMenu | sectionIcon | text-align | left | start |
| userMenu | sectionText | width | 73px | 70.8281px |
| userMenu | sectionText | overflow | hidden | visible |
| userMenu | sectionText | text-align | left | start |
| userMenu | sectionText | box.width | 73 | 70.83 |
| userMenu | sub | translate | 1px | none |
| userMenu | sub | box.x | 31 | 30 |
| userMenu | subItem | box.x | 42 | 41 |
| userMenu | subButton | padding | 0px 8px | 4px 8px |
| userMenu | subButton | translate | -1px | none |
| userMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| userMenu | projectButton | text-align | left | start |
| userMenu | projectIcon | text-align | left | start |
| userMenu | projectAction | width | 20px | 24px |
| userMenu | projectAction | height | 20px | 24px |
| userMenu | projectAction | cursor | default | pointer |
| userMenu | projectAction | inset-inline-start | 200px | 196px |
| userMenu | projectAction | box.x | 216 | 212 |
| userMenu | projectAction | box.y | 410 | 408 |
| userMenu | projectAction | box.width | 20 | 24 |
| userMenu | projectAction | box.height | 20 | 24 |
| userMenu | projectActionIcon | cursor | default | pointer |
| userMenu | projectActionIcon | box.x | 218 | 216 |
| userMenu | moreButton | padding | 8px | 6px 8px |
| userMenu | moreButton | cursor | default | pointer |
| userMenu | moreButton | text-align | left | start |
| userMenu | moreIcon | cursor | default | pointer |
| userMenu | moreIcon | text-align | left | start |
| userMenu | secondaryButton | padding | 8px | 6px 8px |
| userMenu | secondaryButton | text-align | left | start |
| userMenu | secondaryIcon | text-align | left | start |
| userMenu | secondaryText | width | 45px | 42.0312px |
| userMenu | secondaryText | overflow | hidden | visible |
| userMenu | secondaryText | text-align | left | start |
| userMenu | secondaryText | box.width | 45 | 42.03 |
| userMenu | user | padding | 8px | 6px 8px |
| userMenu | user | cursor | default | pointer |
| userMenu | user | text-align | left | start |
| userMenu | avatar | border-radius | 10px | 9999px |
| userMenu | avatar | cursor | default | pointer |
| userMenu | avatar | overflow | hidden | visible |
| userMenu | avatar | text-align | left | start |
| userMenu | userText | cursor | default | pointer |
| userMenu | userText | text-align | left | start |
| userMenu | userName | cursor | default | pointer |
| userMenu | userName | text-align | left | start |
| userMenu | userEmail | cursor | default | pointer |
| userMenu | userEmail | text-align | left | start |
| userMenu | userChevron | cursor | default | pointer |
| userMenu | userChevron | text-align | left | start |
| userMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| userMenu | insetHeader | padding | 0px | 0px 16px |
| userMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | sidebarTrigger | padding | 0px | 4px 0px |
| userMenu | sidebarTrigger | gap | 8px | normal |
| userMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | sidebarTriggerIcon | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| userMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | breadcrumbList | width | 263px | 247.844px |
| userMenu | breadcrumbList | gap | 10px | 6px |
| userMenu | breadcrumbList | box.width | 263 | 247.84 |
| userMenu | breadcrumbLink | display | inline | block |
| userMenu | breadcrumbLink | width | auto | 134.672px |
| userMenu | breadcrumbLink | height | auto | 20px |
| userMenu | breadcrumbLink | box.y | 31 | 30 |
| userMenu | breadcrumbLink | box.width | 139 | 134.67 |
| userMenu | breadcrumbLink | box.height | 18 | 20 |
| userMenu | breadcrumbSeparator | display | block | flex |
| userMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| userMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| userMenu | breadcrumbPage | width | 90px | 87.1719px |
| userMenu | breadcrumbPage | box.x | 494 | 481.67 |
| userMenu | breadcrumbPage | box.width | 90 | 87.17 |
| userMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | menu | display | block | flex |
| userMenu | menu | height | 242.5px | 222.5px |
| userMenu | menu | margin | 0px | 5px 5px 0px 4px |
| userMenu | menu | font-size | 16px | 14px |
| userMenu | menu | line-height | 24px | 20px |
| userMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| userMenu | menu | inset-inline-start | auto | 0px |
| userMenu | menu | position | static | fixed |
| userMenu | menu | box.y | 542 | 561.5 |
| userMenu | menu | box.height | 242.5 | 222.5 |
| userMenu | menuLabel | display | block | flex |
| userMenu | menuLabel | padding | 0px | 6px 4px |
| userMenu | menuLabel | gap | normal | 8px |
| userMenu | menuLabel | box.y | 547 | 566.5 |
| userMenu | menuItem | height | 32px | 28px |
| userMenu | menuItem | padding | 6px 8px | 4px 6px |
| userMenu | menuItem | gap | 8px | 6px |
| userMenu | menuItem | border-radius | 6px | 8px |
| userMenu | menuItem | box.y | 601.5 | 621 |
| userMenu | menuItem | box.height | 32 | 28 |
| userMenu | menuItemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| userMenu | menuItemIcon | box.x | 257 | 255 |
| userMenu | menuItemIcon | box.y | 609.5 | 627 |
| userMenu | menuSeparator | font-size | 16px | 14px |
| userMenu | menuSeparator | line-height | 24px | 20px |
| userMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | menuSeparator | box.y | 596.5 | 616 |
| userMenu | menuAvatar | border-radius | 10px | 9999px |
| userMenu | menuAvatar | overflow | hidden | visible |
| userMenu | menuAvatar | text-align | left | start |
| userMenu | menuAvatar | box.y | 553.75 | 573.25 |
| userMenu | trigger | width | 20px | 24px |
| userMenu | trigger | height | 20px | 24px |
| userMenu | trigger | cursor | default | pointer |
| userMenu | trigger | text-align | center | start |
| userMenu | trigger | inset-inline-start | 200px | 196px |
| userMenu | trigger | box.x | 216 | 212 |
| userMenu | trigger | box.y | 250 | 248 |
| userMenu | trigger | box.width | 20 | 24 |
| userMenu | trigger | box.height | 20 | 24 |
| userMenu | openTrigger | width | 20px | 24px |
| userMenu | openTrigger | height | 20px | 24px |
| userMenu | openTrigger | cursor | default | pointer |
| userMenu | openTrigger | text-align | center | start |
| userMenu | openTrigger | rotate | 90deg | none |
| userMenu | openTrigger | inset-inline-start | 200px | 196px |
| userMenu | openTrigger | box.x | 216 | 212 |
| userMenu | openTrigger | box.y | 118 | 116 |
| userMenu | openTrigger | box.width | 20 | 24 |
| userMenu | openTrigger | box.height | 20 | 24 |
| userMenu | triggerIcon | cursor | default | pointer |
| userMenu | triggerIcon | text-align | center | start |
| userMenu | triggerIcon | box.x | 218 | 216 |
| userMenu | openTriggerIcon | cursor | default | pointer |
| userMenu | openTriggerIcon | text-align | center | start |
| userMenu | openTriggerIcon | rotate | none | 90deg |
| userMenu | openTriggerIcon | box.x | 218 | 216 |

## standalone-tablet-light

Focus order by name differs. shadcn: Acme IncEnterprise → Playground → Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → Toggle Sidebar → Build Your Application. RemixCN: Acme IncEnterprise → Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings → Settings pages → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → Support → Feedback → AMAlex Morganalex@example.com → Toggle Sidebar → Build Your Application.

Collapsed focus order by name differs. shadcn: Acme IncEnterprise → Playground → Toggle → History. RemixCN: Toggle Sidebar → Build Your Application → outside the block → Toggle Sidebar.

Same on both: frameShown, frameWidth, frameInnerWidth, background, hover, secondaryHover, reopened, projectMenuHover, scrolled.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | sections | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | focusOrder | value | ["a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\""] | ["a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\"","summary[sidebar-menu-action] \"Settings pages\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\""] |
| behavior | keyboardStart | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | pointer | value | ["Toggle: closed","Toggle: open","Toggle: closed","Toggle: closed"] | ["Playground pages: closed","Models pages: open","Documentation pages: closed","Settings pages: closed"] |
| behavior | pointerFocus | value | button[collapsible-trigger] "Toggle" | summary[sidebar-menu-action] "Playground pages" |
| behavior | triggerFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","rotate":"none","transform":"none"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","rotate":"none","transform":"none"} |
| behavior | keyboardEnter | value | ["Toggle: open","Toggle: closed","Toggle: open","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: open","Settings pages: closed"] |
| behavior | openToggle | value | {"self":{"rotate":"90deg","transform":"none"},"icon":{"rotate":"none","transform":"none"}} | {"self":{"rotate":"none","transform":"none"},"icon":{"rotate":"90deg","transform":"none"}} |
| behavior | keyboardSpace | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | secondaryFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | projectMenuKeyboard | value | {"triggerFocus":"button[dropdown-menu-trigger] \"More\"","motion":{"changedFrames":8,"firstChangeMs":110,"lastChangeMs":229,"animatedMs":119,"samples":[{"t":93,"value":"menu: 232,410 182×109 opacity=0 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, -8, 0, 0, 1) scale=none translate=none"},{"t":110,"value":"menu: 233,410 183×110 opacity=0.112667 transform=matrix3d(0.955633, 0, 0, 0, 0, 0.955633, 0, 0, 0, 0, 0.955633, 0, -7.09866, 0, 0, 1) scale=none translate=none"},{"t":137,"value":"menu: 235,410 186×111 opacity=0.346593 transform=matrix3d(0.96733, 0, 0, 0, 0, 0.96733, 0, 0, 0, 0, 0.96733, 0, -5.22726, 0, 0, 1) scale=none translate=none"},{"t":160,"value":"menu: 239,410 191×114 opacity=0.85248 transform=matrix3d(0.992624, 0, 0, 0, 0, 0.992624, 0, 0, 0, 0, 0.992624, 0, -1.18016, 0, 0, 1) scale=none translate=none"},{"t":196,"value":"menu: 240,410 192×115 opacity=0.969416 transform=matrix3d(0.998471, 0, 0, 0, 0, 0.998471, 0, 0, 0, 0, 0.998471, 0, -0.244673, 0, 0, 1) scale=none translate=none"},{"t":229,"value":"menu: 240,410 192×115 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"enter","animation-duration":"0.15s","animation-timing-function":"ease"},"afterEnter":"div role=menuitem[dropdown-menu-item] \"View Project\"","afterArrowDown":"div role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"div role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":8,"firstChangeMs":98,"lastChangeMs":244,"animatedMs":146,"samples":[{"t":7,"value":"menu: 240,410 192×115 opacity=1 transform=none scale=none"},{"t":98,"value":"menu: 240,410 192×115 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) scale=none"},{"t":106,"value":"menu: 240,410 185×111 opacity=0.259383 transform=matrix3d(0.962969, 0, 0, 0, 0, 0.962969, 0, 0, 0, 0, 0.962969, 0, 0, 0, 0, 1) scale=none"},{"t":137,"value":"menu: 240,410 183×109 opacity=0.0309231 transform=matrix3d(0.951546, 0, 0, 0, 0, 0.951546, 0, 0, 0, 0, 0.951546, 0, 0, 0, 0, 1) scale=none"},{"t":169,"value":"menu: 240,410 182×109 opacity=2.37132e-07 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 1) scale=none"},{"t":244,"value":"menu: none"}]},"afterEscape":"button[dropdown-menu-trigger] \"More\"","closed":true} | {"triggerFocus":"button[sidebar-menu-action] \"More for Design Engineering\"","motion":{"changedFrames":7,"firstChangeMs":92,"lastChangeMs":225,"animatedMs":133,"samples":[{"t":1,"value":"menu: none"},{"t":92,"value":"menu: 240,408 192×103 opacity=0 transform=none scale=none translate=none"},{"t":137,"value":"menu: 240,408 192×103 opacity=0.441155 transform=none scale=none translate=none"},{"t":164,"value":"menu: 240,408 192×103 opacity=0.838845 transform=none scale=none translate=none"},{"t":197,"value":"menu: 240,408 192×103 opacity=0.984642 transform=none scale=none translate=none"},{"t":225,"value":"menu: 240,408 192×103 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"a role=menuitem[dropdown-menu-link-item] \"View Project\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":1,"firstChangeMs":39,"lastChangeMs":39,"animatedMs":0,"samples":[{"t":1,"value":"menu: 240,408 192×103 opacity=1 transform=none scale=none"},{"t":39,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-action] \"More for Design Engineering\"","closed":true} |
| behavior | userMenuKeyboard | value | {"triggerFocus":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","motion":{"changedFrames":10,"firstChangeMs":201,"lastChangeMs":347,"animatedMs":146,"samples":[{"t":193,"value":"menu: 236,778 213×230 opacity=0 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, -8, 0, 0, 1) scale=none translate=none"},{"t":201,"value":"menu: 237,777 214×232 opacity=0.112712 transform=matrix3d(0.955636, 0, 0, 0, 0, 0.955636, 0, 0, 0, 0, 0.955636, 0, -7.09831, 0, 0, 1) scale=none translate=none"},{"t":208,"value":"menu: 239,774 217×235 opacity=0.345134 transform=matrix3d(0.967257, 0, 0, 0, 0, 0.967257, 0, 0, 0, 0, 0.967257, 0, -5.23893, 0, 0, 1) scale=none translate=none"},{"t":258,"value":"menu: 243,768 222×241 opacity=0.851963 transform=matrix3d(0.992598, 0, 0, 0, 0, 0.992598, 0, 0, 0, 0, 0.992598, 0, -1.18429, 0, 0, 1) scale=none translate=none"},{"t":308,"value":"menu: 244,766 224×242 opacity=0.992879 transform=matrix3d(0.999644, 0, 0, 0, 0, 0.999644, 0, 0, 0, 0, 0.999644, 0, -0.0569702, 0, 0, 1) scale=none translate=none"},{"t":347,"value":"menu: 244,766 224×243 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"enter","animation-duration":"0.15s","animation-timing-function":"ease"},"afterEnter":"div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"div role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"div role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":6,"firstChangeMs":84,"lastChangeMs":398,"animatedMs":314,"samples":[{"t":3,"value":"menu: 244,766 224×243 opacity=1 transform=none scale=none"},{"t":84,"value":"menu: 244,766 224×243 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) scale=none"},{"t":113,"value":"menu: 244,776 214×232 opacity=0.147897 transform=matrix3d(0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 1) scale=none"},{"t":140,"value":"menu: 244,777 214×231 opacity=0.075176 transform=matrix3d(0.953759, 0, 0, 0, 0, 0.953759, 0, 0, 0, 0, 0.953759, 0, 0, 0, 0, 1) scale=none"},{"t":151,"value":"menu: 244,778 213×230 opacity=0.00709832 transform=matrix3d(0.950355, 0, 0, 0, 0, 0.950355, 0, 0, 0, 0, 0.950355, 0, 0, 0, 0, 1) scale=none"},{"t":201,"value":"menu: 244,778 213×230 opacity=0 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 1) scale=none"},{"t":398,"value":"menu: none"}]},"afterEscape":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","closed":true} | {"triggerFocus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","motion":{"changedFrames":6,"firstChangeMs":50,"lastChangeMs":133,"animatedMs":83,"samples":[{"t":25,"value":"menu: 244,786 224×223 opacity=0 transform=none scale=none translate=none"},{"t":50,"value":"menu: 244,786 224×223 opacity=0.440231 transform=none scale=none translate=none"},{"t":68,"value":"menu: 244,786 224×223 opacity=0.684653 transform=none scale=none translate=none"},{"t":86,"value":"menu: 244,786 224×223 opacity=0.839209 transform=none scale=none translate=none"},{"t":100,"value":"menu: 244,786 224×223 opacity=0.934188 transform=none scale=none translate=none"},{"t":119,"value":"menu: 244,786 224×223 opacity=0.984737 transform=none scale=none translate=none"},{"t":133,"value":"menu: 244,786 224×223 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":1,"firstChangeMs":33,"lastChangeMs":33,"animatedMs":0,"samples":[{"t":1,"value":"menu: 244,786 224×223 opacity=1 transform=none scale=none"},{"t":33,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","closed":true} |
| behavior | toggleMotion | value | {"computed":{"transition-property":"transform, translate, scale, rotate","transition-duration":"0.15s","transition-timing-function":"cubic-bezier(0.4, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"icon":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"open":{"changedFrames":10,"firstChangeMs":18,"lastChangeMs":162,"animatedMs":144,"samples":[{"t":1,"value":"toggle: 216,286 20×20 rotate=none transform=none \| icon: 218,288 16×16 rotate=none transform=none"},{"t":18,"value":"toggle: 216,286 20×20 rotate=0deg transform=none \| icon: 218,288 16×16 rotate=none transform=none"},{"t":29,"value":"toggle: 215,285 21×21 rotate=2.97115deg transform=none \| icon: 218,288 17×17 rotate=none transform=none"},{"t":78,"value":"toggle: 213,283 27×27 rotate=62.519deg transform=none \| icon: 215,285 22×22 rotate=none transform=none"},{"t":127,"value":"toggle: 216,286 21×21 rotate=87.2001deg transform=none \| icon: 218,288 17×17 rotate=none transform=none"},{"t":162,"value":"toggle: 216,286 20×20 rotate=90deg transform=none \| icon: 218,288 16×16 rotate=none transform=none"}]}} | {"computed":{"transition-property":"transform, background-color, color","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"icon":{"transition-property":"rotate","transition-duration":"0.2s","transition-timing-function":"ease","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"open":{"changedFrames":13,"firstChangeMs":5,"lastChangeMs":204,"animatedMs":199,"samples":[{"t":1,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 16×16 rotate=none transform=none"},{"t":5,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 16×16 rotate=0deg transform=none"},{"t":37,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 214,286 20×20 rotate=19.8281deg transform=none"},{"t":105,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 214,286 20×20 rotate=72.2163deg transform=none"},{"t":154,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 17×17 rotate=86.4257deg transform=none"},{"t":204,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 16×16 rotate=90deg transform=none"}]}} |
| behavior | collapseMotion | value | {"container":{"transition-property":"left, right, width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"gap":{"transition-property":"width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"collapse":{"changedFrames":13,"firstChangeMs":74,"lastChangeMs":298,"animatedMs":224,"samples":[{"t":5,"value":"container: 0,0 256×1024 \| inset: 256,8 504×1008"},{"t":74,"value":"container: 0,0 256×1024 \| inset: 264,8 496×1008"},{"t":109,"value":"container: -43,0 256×1024 \| inset: 221,8 539×1008"},{"t":177,"value":"container: -128,0 256×1024 \| inset: 136,8 624×1008"},{"t":242,"value":"container: -192,0 256×1024 \| inset: 72,8 688×1008"},{"t":298,"value":"container: -256,0 256×1024 \| inset: 8,8 752×1008"}]}} | {"container":{"transition-property":"translate, width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"gap":{"transition-property":"width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"collapse":{"changedFrames":13,"firstChangeMs":100,"lastChangeMs":305,"animatedMs":205,"samples":[{"t":5,"value":"container: 0,0 256×1024 \| inset: 256,8 504×1008"},{"t":100,"value":"container: 0,0 256×1024 \| inset: 264,8 496×1008"},{"t":138,"value":"container: -43,0 256×1024 \| inset: 221,8 539×1008"},{"t":210,"value":"container: -128,0 256×1024 \| inset: 136,8 624×1008"},{"t":255,"value":"container: -192,0 256×1024 \| inset: 72,8 688×1008"},{"t":305,"value":"container: -256,0 256×1024 \| inset: 8,8 752×1008"}]}} |
| behavior | reopenMotion | value | {"changedFrames":10,"firstChangeMs":41,"lastChangeMs":215,"animatedMs":174,"samples":[{"t":39,"value":"container: -256,0 256×1024 \| inset: 0,8 760×1008"},{"t":41,"value":"container: -235,0 256×1024 \| inset: 21,8 739×1008"},{"t":80,"value":"container: -192,0 256×1024 \| inset: 64,8 696×1008"},{"t":125,"value":"container: -107,0 256×1024 \| inset: 149,8 611×1008"},{"t":184,"value":"container: -43,0 256×1024 \| inset: 213,8 547×1008"},{"t":215,"value":"container: 0,0 256×1024 \| inset: 256,8 504×1008"}]} | {"changedFrames":13,"firstChangeMs":20,"lastChangeMs":226,"animatedMs":206,"samples":[{"t":2,"value":"container: -256,0 256×1024 \| inset: 8,8 752×1008"},{"t":20,"value":"container: -256,0 256×1024 \| inset: 0,8 760×1008"},{"t":57,"value":"container: -213,0 256×1024 \| inset: 43,8 717×1008"},{"t":121,"value":"container: -128,0 256×1024 \| inset: 128,8 632×1008"},{"t":172,"value":"container: -64,0 256×1024 \| inset: 192,8 568×1008"},{"t":226,"value":"container: 0,0 256×1024 \| inset: 256,8 504×1008"}]} |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brand | padding | 8px | 6px 8px |
| rest | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brand | text-align | left | start |
| rest | brandLogo | text-align | left | start |
| rest | brandLogoIcon | text-align | left | start |
| rest | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| rest | brandText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brandText | text-align | left | start |
| rest | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brandName | text-align | left | start |
| rest | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brandPlan | text-align | left | start |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | groupLabel | gap | normal | 8px |
| rest | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| rest | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| rest | sectionButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sectionButton | text-align | left | start |
| rest | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sectionIcon | text-align | left | start |
| rest | sectionText | width | 73px | 70.8281px |
| rest | sectionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sectionText | overflow | hidden | visible |
| rest | sectionText | text-align | left | start |
| rest | sectionText | box.width | 73 | 70.83 |
| rest | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sub | translate | 1px | none |
| rest | sub | box.x | 31 | 30 |
| rest | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | subItem | box.x | 42 | 41 |
| rest | subButton | padding | 0px 8px | 4px 8px |
| rest | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | subButton | translate | -1px | none |
| rest | projectsGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| rest | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectButton | text-align | left | start |
| rest | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectIcon | text-align | left | start |
| rest | projectAction | width | 20px | 24px |
| rest | projectAction | height | 20px | 24px |
| rest | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectAction | cursor | default | pointer |
| rest | projectAction | inset-inline-start | 200px | 196px |
| rest | projectAction | box.x | 216 | 212 |
| rest | projectAction | box.y | 410 | 408 |
| rest | projectAction | box.width | 20 | 24 |
| rest | projectAction | box.height | 20 | 24 |
| rest | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectActionIcon | cursor | default | pointer |
| rest | projectActionIcon | box.x | 218 | 216 |
| rest | moreButton | padding | 8px | 6px 8px |
| rest | moreButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | moreButton | cursor | default | pointer |
| rest | moreButton | text-align | left | start |
| rest | moreIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | moreIcon | cursor | default | pointer |
| rest | moreIcon | text-align | left | start |
| rest | secondaryGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | secondaryButton | padding | 8px | 6px 8px |
| rest | secondaryButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | secondaryButton | text-align | left | start |
| rest | secondaryIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | secondaryIcon | text-align | left | start |
| rest | secondaryText | width | 45px | 42.0312px |
| rest | secondaryText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | secondaryText | overflow | hidden | visible |
| rest | secondaryText | text-align | left | start |
| rest | secondaryText | box.width | 45 | 42.03 |
| rest | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | user | padding | 8px | 6px 8px |
| rest | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | user | cursor | default | pointer |
| rest | user | text-align | left | start |
| rest | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | avatar | border-radius | 10px | 9999px |
| rest | avatar | cursor | default | pointer |
| rest | avatar | overflow | hidden | visible |
| rest | avatar | text-align | left | start |
| rest | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userText | cursor | default | pointer |
| rest | userText | text-align | left | start |
| rest | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userName | cursor | default | pointer |
| rest | userName | text-align | left | start |
| rest | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userEmail | cursor | default | pointer |
| rest | userEmail | text-align | left | start |
| rest | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userChevron | cursor | default | pointer |
| rest | userChevron | text-align | left | start |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| rest | insetHeader | padding | 0px | 0px 16px |
| rest | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbLink | display | inline | block |
| rest | breadcrumbLink | width | auto | 134.672px |
| rest | breadcrumbLink | height | auto | 20px |
| rest | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbLink | box.y | 31 | 30 |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbLink | box.height | 18 | 20 |
| rest | breadcrumbSeparator | display | block | flex |
| rest | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparator | box.x | 470 | 461.67 |
| rest | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.x | 494 | 481.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | trigger | width | 20px | 24px |
| rest | trigger | height | 20px | 24px |
| rest | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | trigger | cursor | default | pointer |
| rest | trigger | text-align | center | start |
| rest | trigger | inset-inline-start | 200px | 196px |
| rest | trigger | box.x | 216 | 212 |
| rest | trigger | box.y | 250 | 248 |
| rest | trigger | box.width | 20 | 24 |
| rest | trigger | box.height | 20 | 24 |
| rest | openTrigger | width | 20px | 24px |
| rest | openTrigger | height | 20px | 24px |
| rest | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | openTrigger | cursor | default | pointer |
| rest | openTrigger | text-align | center | start |
| rest | openTrigger | rotate | 90deg | none |
| rest | openTrigger | inset-inline-start | 200px | 196px |
| rest | openTrigger | box.x | 216 | 212 |
| rest | openTrigger | box.y | 118 | 116 |
| rest | openTrigger | box.width | 20 | 24 |
| rest | openTrigger | box.height | 20 | 24 |
| rest | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | triggerIcon | cursor | default | pointer |
| rest | triggerIcon | text-align | center | start |
| rest | triggerIcon | box.x | 218 | 216 |
| rest | openTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | openTriggerIcon | cursor | default | pointer |
| rest | openTriggerIcon | text-align | center | start |
| rest | openTriggerIcon | rotate | none | 90deg |
| rest | openTriggerIcon | box.x | 218 | 216 |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | container | translate | none | -100% |
| collapsed | container | inset-inline-start | -256px | 0px |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brand | padding | 8px | 6px 8px |
| collapsed | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brand | text-align | left | start |
| collapsed | brandLogo | text-align | left | start |
| collapsed | brandLogoIcon | text-align | left | start |
| collapsed | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| collapsed | brandText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brandText | text-align | left | start |
| collapsed | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brandName | text-align | left | start |
| collapsed | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brandPlan | text-align | left | start |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsed | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| collapsed | sectionButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sectionButton | text-align | left | start |
| collapsed | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sectionIcon | text-align | left | start |
| collapsed | sectionText | width | 73px | 70.8281px |
| collapsed | sectionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sectionText | overflow | hidden | visible |
| collapsed | sectionText | text-align | left | start |
| collapsed | sectionText | box.width | 73 | 70.83 |
| collapsed | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sub | translate | 1px | none |
| collapsed | sub | box.x | -225 | -226 |
| collapsed | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | subItem | box.x | -214 | -215 |
| collapsed | subButton | padding | 0px 8px | 4px 8px |
| collapsed | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | subButton | translate | -1px | none |
| collapsed | projectsGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| collapsed | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectButton | text-align | left | start |
| collapsed | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectIcon | text-align | left | start |
| collapsed | projectAction | width | 20px | 24px |
| collapsed | projectAction | height | 20px | 24px |
| collapsed | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectAction | cursor | default | pointer |
| collapsed | projectAction | inset-inline-start | 200px | 196px |
| collapsed | projectAction | box.x | -40 | -44 |
| collapsed | projectAction | box.y | 410 | 408 |
| collapsed | projectAction | box.width | 20 | 24 |
| collapsed | projectAction | box.height | 20 | 24 |
| collapsed | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectActionIcon | cursor | default | pointer |
| collapsed | projectActionIcon | box.x | -38 | -40 |
| collapsed | moreButton | padding | 8px | 6px 8px |
| collapsed | moreButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | moreButton | cursor | default | pointer |
| collapsed | moreButton | text-align | left | start |
| collapsed | moreIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | moreIcon | cursor | default | pointer |
| collapsed | moreIcon | text-align | left | start |
| collapsed | secondaryGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | secondaryButton | padding | 8px | 6px 8px |
| collapsed | secondaryButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | secondaryButton | text-align | left | start |
| collapsed | secondaryIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | secondaryIcon | text-align | left | start |
| collapsed | secondaryText | width | 45px | 42.0312px |
| collapsed | secondaryText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | secondaryText | overflow | hidden | visible |
| collapsed | secondaryText | text-align | left | start |
| collapsed | secondaryText | box.width | 45 | 42.03 |
| collapsed | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | user | padding | 8px | 6px 8px |
| collapsed | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | user | cursor | default | pointer |
| collapsed | user | text-align | left | start |
| collapsed | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | avatar | border-radius | 10px | 9999px |
| collapsed | avatar | cursor | default | pointer |
| collapsed | avatar | overflow | hidden | visible |
| collapsed | avatar | text-align | left | start |
| collapsed | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userText | cursor | default | pointer |
| collapsed | userText | text-align | left | start |
| collapsed | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userName | cursor | default | pointer |
| collapsed | userName | text-align | left | start |
| collapsed | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userEmail | cursor | default | pointer |
| collapsed | userEmail | text-align | left | start |
| collapsed | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userChevron | cursor | default | pointer |
| collapsed | userChevron | text-align | left | start |
| collapsed | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| collapsed | insetHeader | padding | 0px | 0px 16px |
| collapsed | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsed | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbLink | display | inline | block |
| collapsed | breadcrumbLink | width | auto | 134.672px |
| collapsed | breadcrumbLink | height | auto | 20px |
| collapsed | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbLink | box.y | 31 | 30 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparator | box.x | 222 | 213.67 |
| collapsed | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumbPage | box.x | 246 | 233.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | trigger | width | 20px | 24px |
| collapsed | trigger | height | 20px | 24px |
| collapsed | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | trigger | cursor | default | pointer |
| collapsed | trigger | text-align | center | start |
| collapsed | trigger | inset-inline-start | 200px | 196px |
| collapsed | trigger | box.x | -40 | -44 |
| collapsed | trigger | box.y | 250 | 248 |
| collapsed | trigger | box.width | 20 | 24 |
| collapsed | trigger | box.height | 20 | 24 |
| collapsed | openTrigger | width | 20px | 24px |
| collapsed | openTrigger | height | 20px | 24px |
| collapsed | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | openTrigger | cursor | default | pointer |
| collapsed | openTrigger | text-align | center | start |
| collapsed | openTrigger | rotate | 90deg | none |
| collapsed | openTrigger | inset-inline-start | 200px | 196px |
| collapsed | openTrigger | box.x | -40 | -44 |
| collapsed | openTrigger | box.y | 118 | 116 |
| collapsed | openTrigger | box.width | 20 | 24 |
| collapsed | openTrigger | box.height | 20 | 24 |
| collapsed | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | triggerIcon | cursor | default | pointer |
| collapsed | triggerIcon | text-align | center | start |
| collapsed | triggerIcon | box.x | -38 | -40 |
| collapsed | openTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | openTriggerIcon | cursor | default | pointer |
| collapsed | openTriggerIcon | text-align | center | start |
| collapsed | openTriggerIcon | rotate | none | 90deg |
| collapsed | openTriggerIcon | box.x | -38 | -40 |
| collapsed | focusOrder | value | ["a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Acme IncEnterprisePlatformPlaygroundPlay\"","button[sidebar-trigger] \"Toggle Sidebar\""] |
| projectMenu | menu | value | {"x":240,"y":410,"width":192,"height":115} | {"x":240,"y":408,"width":192,"height":103} |
| projectMenu | bottomFromTriggerBottom | value | 95 | 79 |
| projectMenu | focus | value | div role=menu[dropdown-menu-content] "View ProjectShare ProjectDelete Project" | div role=menu[dropdown-menu-content] "Design Engineering" |
| projectMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "View Project" | a role=menuitem[dropdown-menu-link-item] "View Project" |
| projectMenu | afterEscape | value | button[dropdown-menu-trigger] "More" | button[sidebar-menu-action] "More for Design Engineering" |
| projectMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | brand | padding | 8px | 6px 8px |
| projectMenu | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | brand | text-align | left | start |
| projectMenu | brandLogo | text-align | left | start |
| projectMenu | brandLogoIcon | text-align | left | start |
| projectMenu | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| projectMenu | brandText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | brandText | text-align | left | start |
| projectMenu | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | brandName | text-align | left | start |
| projectMenu | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | brandPlan | text-align | left | start |
| projectMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | groupLabel | gap | normal | 8px |
| projectMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| projectMenu | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| projectMenu | sectionButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sectionButton | text-align | left | start |
| projectMenu | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sectionIcon | text-align | left | start |
| projectMenu | sectionText | width | 73px | 70.8281px |
| projectMenu | sectionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sectionText | overflow | hidden | visible |
| projectMenu | sectionText | text-align | left | start |
| projectMenu | sectionText | box.width | 73 | 70.83 |
| projectMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sub | translate | 1px | none |
| projectMenu | sub | box.x | 31 | 30 |
| projectMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | subItem | box.x | 42 | 41 |
| projectMenu | subButton | padding | 0px 8px | 4px 8px |
| projectMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | subButton | translate | -1px | none |
| projectMenu | projectsGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| projectMenu | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | projectButton | text-align | left | start |
| projectMenu | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | projectIcon | text-align | left | start |
| projectMenu | projectAction | width | 20px | 24px |
| projectMenu | projectAction | height | 20px | 24px |
| projectMenu | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | projectAction | background-color | rgba(0, 0, 0, 0) | rgb(245, 245, 245) |
| projectMenu | projectAction | cursor | default | pointer |
| projectMenu | projectAction | inset-inline-start | 200px | 196px |
| projectMenu | projectAction | box.x | 216 | 212 |
| projectMenu | projectAction | box.y | 410 | 408 |
| projectMenu | projectAction | box.width | 20 | 24 |
| projectMenu | projectAction | box.height | 20 | 24 |
| projectMenu | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | projectActionIcon | cursor | default | pointer |
| projectMenu | projectActionIcon | box.x | 218 | 216 |
| projectMenu | moreButton | padding | 8px | 6px 8px |
| projectMenu | moreButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | moreButton | cursor | default | pointer |
| projectMenu | moreButton | text-align | left | start |
| projectMenu | moreIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | moreIcon | cursor | default | pointer |
| projectMenu | moreIcon | text-align | left | start |
| projectMenu | secondaryGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | secondaryButton | padding | 8px | 6px 8px |
| projectMenu | secondaryButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | secondaryButton | text-align | left | start |
| projectMenu | secondaryIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | secondaryIcon | text-align | left | start |
| projectMenu | secondaryText | width | 45px | 42.0312px |
| projectMenu | secondaryText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | secondaryText | overflow | hidden | visible |
| projectMenu | secondaryText | text-align | left | start |
| projectMenu | secondaryText | box.width | 45 | 42.03 |
| projectMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | user | padding | 8px | 6px 8px |
| projectMenu | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | user | cursor | default | pointer |
| projectMenu | user | text-align | left | start |
| projectMenu | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | avatar | border-radius | 10px | 9999px |
| projectMenu | avatar | cursor | default | pointer |
| projectMenu | avatar | overflow | hidden | visible |
| projectMenu | avatar | text-align | left | start |
| projectMenu | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | userText | cursor | default | pointer |
| projectMenu | userText | text-align | left | start |
| projectMenu | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | userName | cursor | default | pointer |
| projectMenu | userName | text-align | left | start |
| projectMenu | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | userEmail | cursor | default | pointer |
| projectMenu | userEmail | text-align | left | start |
| projectMenu | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | userChevron | cursor | default | pointer |
| projectMenu | userChevron | text-align | left | start |
| projectMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| projectMenu | insetHeader | padding | 0px | 0px 16px |
| projectMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sidebarTrigger | padding | 0px | 4px 0px |
| projectMenu | sidebarTrigger | gap | 8px | normal |
| projectMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | cursor | default | pointer |
| projectMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sidebarTriggerIcon | cursor | default | pointer |
| projectMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| projectMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| projectMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| projectMenu | breadcrumbList | width | 263px | 247.844px |
| projectMenu | breadcrumbList | gap | 10px | 6px |
| projectMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| projectMenu | breadcrumbList | box.width | 263 | 247.84 |
| projectMenu | breadcrumbLink | display | inline | block |
| projectMenu | breadcrumbLink | width | auto | 134.672px |
| projectMenu | breadcrumbLink | height | auto | 20px |
| projectMenu | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| projectMenu | breadcrumbLink | box.y | 31 | 30 |
| projectMenu | breadcrumbLink | box.width | 139 | 134.67 |
| projectMenu | breadcrumbLink | box.height | 18 | 20 |
| projectMenu | breadcrumbSeparator | display | block | flex |
| projectMenu | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| projectMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| projectMenu | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| projectMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| projectMenu | breadcrumbPage | width | 90px | 87.1719px |
| projectMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | breadcrumbPage | box.x | 494 | 481.67 |
| projectMenu | breadcrumbPage | box.width | 90 | 87.17 |
| projectMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menu | display | block | flex |
| projectMenu | menu | height | 115px | 103px |
| projectMenu | menu | margin | 0px | 0px 5px 5px 4px |
| projectMenu | menu | font-size | 16px | 14px |
| projectMenu | menu | line-height | 24px | 20px |
| projectMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-radius | 8px | 10px |
| projectMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| projectMenu | menu | inset-inline-start | auto | 0px |
| projectMenu | menu | position | static | fixed |
| projectMenu | menu | box.y | 410 | 408 |
| projectMenu | menu | box.height | 115 | 103 |
| projectMenu | menuItem | height | 32px | 28px |
| projectMenu | menuItem | padding | 6px 8px | 4px 6px |
| projectMenu | menuItem | gap | 8px | 6px |
| projectMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menuItem | border-radius | 6px | 8px |
| projectMenu | menuItem | box.y | 415 | 413 |
| projectMenu | menuItem | box.height | 32 | 28 |
| projectMenu | menuItemIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| projectMenu | menuItemIcon | box.x | 253 | 251 |
| projectMenu | menuItemIcon | box.y | 423 | 419 |
| projectMenu | menuSeparator | font-size | 16px | 14px |
| projectMenu | menuSeparator | line-height | 24px | 20px |
| projectMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| projectMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| projectMenu | menuSeparator | box.y | 483 | 473 |
| projectMenu | trigger | width | 20px | 24px |
| projectMenu | trigger | height | 20px | 24px |
| projectMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | trigger | cursor | default | pointer |
| projectMenu | trigger | text-align | center | start |
| projectMenu | trigger | inset-inline-start | 200px | 196px |
| projectMenu | trigger | box.x | 216 | 212 |
| projectMenu | trigger | box.y | 250 | 248 |
| projectMenu | trigger | box.width | 20 | 24 |
| projectMenu | trigger | box.height | 20 | 24 |
| projectMenu | openTrigger | width | 20px | 24px |
| projectMenu | openTrigger | height | 20px | 24px |
| projectMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | openTrigger | cursor | default | pointer |
| projectMenu | openTrigger | text-align | center | start |
| projectMenu | openTrigger | rotate | 90deg | none |
| projectMenu | openTrigger | inset-inline-start | 200px | 196px |
| projectMenu | openTrigger | box.x | 216 | 212 |
| projectMenu | openTrigger | box.y | 118 | 116 |
| projectMenu | openTrigger | box.width | 20 | 24 |
| projectMenu | openTrigger | box.height | 20 | 24 |
| projectMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | triggerIcon | cursor | default | pointer |
| projectMenu | triggerIcon | text-align | center | start |
| projectMenu | triggerIcon | box.x | 218 | 216 |
| projectMenu | openTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | openTriggerIcon | cursor | default | pointer |
| projectMenu | openTriggerIcon | text-align | center | start |
| projectMenu | openTriggerIcon | rotate | none | 90deg |
| projectMenu | openTriggerIcon | box.x | 218 | 216 |
| userMenu | menu | value | {"x":244,"y":766,"width":224,"height":242.5} | {"x":244,"y":785.5,"width":224,"height":222.5} |
| userMenu | topFromTriggerTop | value | -194 | -174 |
| userMenu | bottomFromTriggerBottom | value | 1 | 0 |
| userMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| userMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| userMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| userMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| userMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| userMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | brand | padding | 8px | 6px 8px |
| userMenu | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | brand | text-align | left | start |
| userMenu | brandLogo | text-align | left | start |
| userMenu | brandLogoIcon | text-align | left | start |
| userMenu | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| userMenu | brandText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | brandText | text-align | left | start |
| userMenu | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | brandName | text-align | left | start |
| userMenu | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | brandPlan | text-align | left | start |
| userMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | groupLabel | gap | normal | 8px |
| userMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| userMenu | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| userMenu | sectionButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sectionButton | text-align | left | start |
| userMenu | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sectionIcon | text-align | left | start |
| userMenu | sectionText | width | 73px | 70.8281px |
| userMenu | sectionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sectionText | overflow | hidden | visible |
| userMenu | sectionText | text-align | left | start |
| userMenu | sectionText | box.width | 73 | 70.83 |
| userMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sub | translate | 1px | none |
| userMenu | sub | box.x | 31 | 30 |
| userMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | subItem | box.x | 42 | 41 |
| userMenu | subButton | padding | 0px 8px | 4px 8px |
| userMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | subButton | translate | -1px | none |
| userMenu | projectsGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| userMenu | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectButton | text-align | left | start |
| userMenu | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectIcon | text-align | left | start |
| userMenu | projectAction | width | 20px | 24px |
| userMenu | projectAction | height | 20px | 24px |
| userMenu | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectAction | cursor | default | pointer |
| userMenu | projectAction | inset-inline-start | 200px | 196px |
| userMenu | projectAction | box.x | 216 | 212 |
| userMenu | projectAction | box.y | 410 | 408 |
| userMenu | projectAction | box.width | 20 | 24 |
| userMenu | projectAction | box.height | 20 | 24 |
| userMenu | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectActionIcon | cursor | default | pointer |
| userMenu | projectActionIcon | box.x | 218 | 216 |
| userMenu | moreButton | padding | 8px | 6px 8px |
| userMenu | moreButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | moreButton | cursor | default | pointer |
| userMenu | moreButton | text-align | left | start |
| userMenu | moreIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | moreIcon | cursor | default | pointer |
| userMenu | moreIcon | text-align | left | start |
| userMenu | secondaryGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | secondaryButton | padding | 8px | 6px 8px |
| userMenu | secondaryButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | secondaryButton | text-align | left | start |
| userMenu | secondaryIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | secondaryIcon | text-align | left | start |
| userMenu | secondaryText | width | 45px | 42.0312px |
| userMenu | secondaryText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | secondaryText | overflow | hidden | visible |
| userMenu | secondaryText | text-align | left | start |
| userMenu | secondaryText | box.width | 45 | 42.03 |
| userMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | user | padding | 8px | 6px 8px |
| userMenu | user | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | user | cursor | default | pointer |
| userMenu | user | text-align | left | start |
| userMenu | avatar | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | avatar | border-radius | 10px | 9999px |
| userMenu | avatar | cursor | default | pointer |
| userMenu | avatar | overflow | hidden | visible |
| userMenu | avatar | text-align | left | start |
| userMenu | userText | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userText | cursor | default | pointer |
| userMenu | userText | text-align | left | start |
| userMenu | userName | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userName | cursor | default | pointer |
| userMenu | userName | text-align | left | start |
| userMenu | userEmail | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userEmail | cursor | default | pointer |
| userMenu | userEmail | text-align | left | start |
| userMenu | userChevron | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userChevron | cursor | default | pointer |
| userMenu | userChevron | text-align | left | start |
| userMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| userMenu | insetHeader | padding | 0px | 0px 16px |
| userMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebarTrigger | padding | 0px | 4px 0px |
| userMenu | sidebarTrigger | gap | 8px | normal |
| userMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebarTriggerIcon | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| userMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| userMenu | breadcrumbList | width | 263px | 247.844px |
| userMenu | breadcrumbList | gap | 10px | 6px |
| userMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| userMenu | breadcrumbList | box.width | 263 | 247.84 |
| userMenu | breadcrumbLink | display | inline | block |
| userMenu | breadcrumbLink | width | auto | 134.672px |
| userMenu | breadcrumbLink | height | auto | 20px |
| userMenu | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| userMenu | breadcrumbLink | box.y | 31 | 30 |
| userMenu | breadcrumbLink | box.width | 139 | 134.67 |
| userMenu | breadcrumbLink | box.height | 18 | 20 |
| userMenu | breadcrumbSeparator | display | block | flex |
| userMenu | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| userMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| userMenu | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| userMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| userMenu | breadcrumbPage | width | 90px | 87.1719px |
| userMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | breadcrumbPage | box.x | 494 | 481.67 |
| userMenu | breadcrumbPage | box.width | 90 | 87.17 |
| userMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menu | display | block | flex |
| userMenu | menu | height | 242.5px | 222.5px |
| userMenu | menu | margin | 0px | 5px 5px 0px 4px |
| userMenu | menu | font-size | 16px | 14px |
| userMenu | menu | line-height | 24px | 20px |
| userMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| userMenu | menu | inset-inline-start | auto | 0px |
| userMenu | menu | position | static | fixed |
| userMenu | menu | box.y | 766 | 785.5 |
| userMenu | menu | box.height | 242.5 | 222.5 |
| userMenu | menuLabel | display | block | flex |
| userMenu | menuLabel | padding | 0px | 6px 4px |
| userMenu | menuLabel | gap | normal | 8px |
| userMenu | menuLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuLabel | box.y | 771 | 790.5 |
| userMenu | menuItem | height | 32px | 28px |
| userMenu | menuItem | padding | 6px 8px | 4px 6px |
| userMenu | menuItem | gap | 8px | 6px |
| userMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuItem | border-radius | 6px | 8px |
| userMenu | menuItem | box.y | 825.5 | 845 |
| userMenu | menuItem | box.height | 32 | 28 |
| userMenu | menuItemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| userMenu | menuItemIcon | box.x | 257 | 255 |
| userMenu | menuItemIcon | box.y | 833.5 | 851 |
| userMenu | menuSeparator | font-size | 16px | 14px |
| userMenu | menuSeparator | line-height | 24px | 20px |
| userMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| userMenu | menuSeparator | box.y | 820.5 | 840 |
| userMenu | menuAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuAvatar | border-radius | 10px | 9999px |
| userMenu | menuAvatar | overflow | hidden | visible |
| userMenu | menuAvatar | text-align | left | start |
| userMenu | menuAvatar | box.y | 777.75 | 797.25 |
| userMenu | trigger | width | 20px | 24px |
| userMenu | trigger | height | 20px | 24px |
| userMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | trigger | cursor | default | pointer |
| userMenu | trigger | text-align | center | start |
| userMenu | trigger | inset-inline-start | 200px | 196px |
| userMenu | trigger | box.x | 216 | 212 |
| userMenu | trigger | box.y | 250 | 248 |
| userMenu | trigger | box.width | 20 | 24 |
| userMenu | trigger | box.height | 20 | 24 |
| userMenu | openTrigger | width | 20px | 24px |
| userMenu | openTrigger | height | 20px | 24px |
| userMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | openTrigger | cursor | default | pointer |
| userMenu | openTrigger | text-align | center | start |
| userMenu | openTrigger | rotate | 90deg | none |
| userMenu | openTrigger | inset-inline-start | 200px | 196px |
| userMenu | openTrigger | box.x | 216 | 212 |
| userMenu | openTrigger | box.y | 118 | 116 |
| userMenu | openTrigger | box.width | 20 | 24 |
| userMenu | openTrigger | box.height | 20 | 24 |
| userMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | triggerIcon | cursor | default | pointer |
| userMenu | triggerIcon | text-align | center | start |
| userMenu | triggerIcon | box.x | 218 | 216 |
| userMenu | openTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | openTriggerIcon | cursor | default | pointer |
| userMenu | openTriggerIcon | text-align | center | start |
| userMenu | openTriggerIcon | rotate | none | 90deg |
| userMenu | openTriggerIcon | box.x | 218 | 216 |

## standalone-tablet-dark

Focus order by name differs. shadcn: Acme IncEnterprise → Playground → Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → Toggle Sidebar → Build Your Application. RemixCN: Acme IncEnterprise → Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings → Settings pages → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → Support → Feedback → AMAlex Morganalex@example.com → Toggle Sidebar → Build Your Application.

Collapsed focus order by name differs. shadcn: Acme IncEnterprise → Playground → Toggle → History. RemixCN: Toggle Sidebar → Build Your Application → outside the block → Toggle Sidebar.

Same on both: frameShown, frameWidth, frameInnerWidth, hover, secondaryHover, reopened, projectMenuHover, scrolled.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | sections | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | focusOrder | value | ["a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\""] | ["a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\"","summary[sidebar-menu-action] \"Settings pages\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\""] |
| behavior | keyboardStart | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | pointer | value | ["Toggle: closed","Toggle: open","Toggle: closed","Toggle: closed"] | ["Playground pages: closed","Models pages: open","Documentation pages: closed","Settings pages: closed"] |
| behavior | pointerFocus | value | button[collapsible-trigger] "Toggle" | summary[sidebar-menu-action] "Playground pages" |
| behavior | triggerFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","rotate":"none","transform":"none"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","rotate":"none","transform":"none"} |
| behavior | keyboardEnter | value | ["Toggle: open","Toggle: closed","Toggle: open","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: open","Settings pages: closed"] |
| behavior | openToggle | value | {"self":{"rotate":"90deg","transform":"none"},"icon":{"rotate":"none","transform":"none"}} | {"self":{"rotate":"none","transform":"none"},"icon":{"rotate":"90deg","transform":"none"}} |
| behavior | keyboardSpace | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | secondaryFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | projectMenuKeyboard | value | {"triggerFocus":"button[dropdown-menu-trigger] \"More\"","motion":{"changedFrames":10,"firstChangeMs":58,"lastChangeMs":199,"animatedMs":141,"samples":[{"t":50,"value":"menu: 232,410 182×109 opacity=0 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, -8, 0, 0, 1) scale=none translate=none"},{"t":58,"value":"menu: 233,410 183×110 opacity=0.112645 transform=matrix3d(0.955632, 0, 0, 0, 0, 0.955632, 0, 0, 0, 0, 0.955632, 0, -7.09884, 0, 0, 1) scale=none translate=none"},{"t":66,"value":"menu: 235,410 186×111 opacity=0.346562 transform=matrix3d(0.967328, 0, 0, 0, 0, 0.967328, 0, 0, 0, 0, 0.967328, 0, -5.2275, 0, 0, 1) scale=none translate=none"},{"t":114,"value":"menu: 239,410 191×114 opacity=0.851931 transform=matrix3d(0.992597, 0, 0, 0, 0, 0.992597, 0, 0, 0, 0, 0.992597, 0, -1.18455, 0, 0, 1) scale=none translate=none"},{"t":166,"value":"menu: 240,410 192×115 opacity=0.992873 transform=matrix3d(0.999644, 0, 0, 0, 0, 0.999644, 0, 0, 0, 0, 0.999644, 0, -0.0570126, 0, 0, 1) scale=none translate=none"},{"t":199,"value":"menu: 240,410 192×115 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"enter","animation-duration":"0.15s","animation-timing-function":"ease"},"afterEnter":"div role=menuitem[dropdown-menu-item] \"View Project\"","afterArrowDown":"div role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"div role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":12,"firstChangeMs":22,"lastChangeMs":238,"animatedMs":216,"samples":[{"t":1,"value":"menu: 240,410 192×115 opacity=1 transform=none scale=none"},{"t":22,"value":"menu: 240,410 192×115 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) scale=none"},{"t":41,"value":"menu: 240,410 189×113 opacity=0.655991 transform=matrix3d(0.9828, 0, 0, 0, 0, 0.9828, 0, 0, 0, 0, 0.9828, 0, 0, 0, 0, 1) scale=none"},{"t":93,"value":"menu: 240,410 184×110 opacity=0.148436 transform=matrix3d(0.957422, 0, 0, 0, 0, 0.957422, 0, 0, 0, 0, 0.957422, 0, 0, 0, 0, 1) scale=none"},{"t":153,"value":"menu: 240,410 182×109 opacity=0.00709832 transform=matrix3d(0.950355, 0, 0, 0, 0, 0.950355, 0, 0, 0, 0, 0.950355, 0, 0, 0, 0, 1) scale=none"},{"t":238,"value":"menu: none"}]},"afterEscape":"button[dropdown-menu-trigger] \"More\"","closed":true} | {"triggerFocus":"button[sidebar-menu-action] \"More for Design Engineering\"","motion":{"changedFrames":7,"firstChangeMs":28,"lastChangeMs":125,"animatedMs":97,"samples":[{"t":8,"value":"menu: none"},{"t":28,"value":"menu: 240,408 192×103 opacity=0 transform=none scale=none translate=none"},{"t":44,"value":"menu: 240,408 192×103 opacity=0.440231 transform=none scale=none translate=none"},{"t":81,"value":"menu: 240,408 192×103 opacity=0.839209 transform=none scale=none translate=none"},{"t":110,"value":"menu: 240,408 192×103 opacity=0.984546 transform=none scale=none translate=none"},{"t":125,"value":"menu: 240,408 192×103 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"a role=menuitem[dropdown-menu-link-item] \"View Project\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":1,"firstChangeMs":8,"lastChangeMs":8,"animatedMs":0,"samples":[{"t":1,"value":"menu: 240,408 192×103 opacity=1 transform=none scale=none"},{"t":8,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-action] \"More for Design Engineering\"","closed":true} |
| behavior | userMenuKeyboard | value | {"triggerFocus":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","motion":{"changedFrames":6,"firstChangeMs":101,"lastChangeMs":168,"animatedMs":67,"samples":[{"t":2,"value":"menu: none"},{"t":101,"value":"menu: 236,778 213×230 opacity=0 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, -8, 0, 0, 1) scale=none translate=none"},{"t":106,"value":"menu: 243,768 222×241 opacity=0.852103 transform=matrix3d(0.992605, 0, 0, 0, 0, 0.992605, 0, 0, 0, 0, 0.992605, 0, -1.18317, 0, 0, 1) scale=none translate=none"},{"t":117,"value":"menu: 243,767 223×242 opacity=0.924824 transform=matrix3d(0.996241, 0, 0, 0, 0, 0.996241, 0, 0, 0, 0, 0.996241, 0, -0.601408, 0, 0, 1) scale=none translate=none"},{"t":135,"value":"menu: 244,766 224×242 opacity=0.969277 transform=matrix3d(0.998464, 0, 0, 0, 0, 0.998464, 0, 0, 0, 0, 0.998464, 0, -0.245787, 0, 0, 1) scale=none translate=none"},{"t":151,"value":"menu: 244,766 224×242 opacity=0.992813 transform=matrix3d(0.999641, 0, 0, 0, 0, 0.999641, 0, 0, 0, 0, 0.999641, 0, -0.0574944, 0, 0, 1) scale=none translate=none"},{"t":168,"value":"menu: 244,766 224×243 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"enter","animation-duration":"0.15s","animation-timing-function":"ease"},"afterEnter":"div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"div role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"div role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":10,"firstChangeMs":40,"lastChangeMs":196,"animatedMs":156,"samples":[{"t":1,"value":"menu: 244,766 224×243 opacity=1 transform=none scale=none"},{"t":40,"value":"menu: 244,766 224×243 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) scale=none"},{"t":47,"value":"menu: 244,770 220×238 opacity=0.654471 transform=matrix3d(0.982724, 0, 0, 0, 0, 0.982724, 0, 0, 0, 0, 0.982724, 0, 0, 0, 0, 1) scale=none"},{"t":96,"value":"menu: 244,776 214×232 opacity=0.147359 transform=matrix3d(0.957368, 0, 0, 0, 0, 0.957368, 0, 0, 0, 0, 0.957368, 0, 0, 0, 0, 1) scale=none"},{"t":142,"value":"menu: 244,778 213×230 opacity=0.00709832 transform=matrix3d(0.950355, 0, 0, 0, 0, 0.950355, 0, 0, 0, 0, 0.950355, 0, 0, 0, 0, 1) scale=none"},{"t":196,"value":"menu: none"}]},"afterEscape":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","closed":true} | {"triggerFocus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","motion":{"changedFrames":6,"firstChangeMs":20,"lastChangeMs":107,"animatedMs":87,"samples":[{"t":9,"value":"menu: 244,786 224×223 opacity=0 transform=none scale=none translate=none"},{"t":20,"value":"menu: 244,786 224×223 opacity=0.441782 transform=none scale=none translate=none"},{"t":38,"value":"menu: 244,786 224×223 opacity=0.684468 transform=none scale=none translate=none"},{"t":56,"value":"menu: 244,786 224×223 opacity=0.839819 transform=none scale=none translate=none"},{"t":76,"value":"menu: 244,786 224×223 opacity=0.93412 transform=none scale=none translate=none"},{"t":89,"value":"menu: 244,786 224×223 opacity=0.984706 transform=none scale=none translate=none"},{"t":107,"value":"menu: 244,786 224×223 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":1,"firstChangeMs":17,"lastChangeMs":17,"animatedMs":0,"samples":[{"t":1,"value":"menu: 244,786 224×223 opacity=1 transform=none scale=none"},{"t":17,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","closed":true} |
| behavior | toggleMotion | value | {"computed":{"transition-property":"transform, translate, scale, rotate","transition-duration":"0.15s","transition-timing-function":"cubic-bezier(0.4, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"icon":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"open":{"changedFrames":10,"firstChangeMs":16,"lastChangeMs":164,"animatedMs":148,"samples":[{"t":1,"value":"toggle: 216,286 20×20 rotate=none transform=none \| icon: 218,288 16×16 rotate=none transform=none"},{"t":16,"value":"toggle: 216,286 20×20 rotate=0deg transform=none \| icon: 218,288 16×16 rotate=none transform=none"},{"t":32,"value":"toggle: 215,285 21×21 rotate=2.95502deg transform=none \| icon: 218,288 17×17 rotate=none transform=none"},{"t":84,"value":"toggle: 213,283 27×27 rotate=62.5784deg transform=none \| icon: 215,285 22×22 rotate=none transform=none"},{"t":130,"value":"toggle: 216,286 21×21 rotate=87.1926deg transform=none \| icon: 218,288 17×17 rotate=none transform=none"},{"t":164,"value":"toggle: 216,286 20×20 rotate=90deg transform=none \| icon: 218,288 16×16 rotate=none transform=none"}]}} | {"computed":{"transition-property":"transform, background-color, color","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"icon":{"transition-property":"rotate","transition-duration":"0.2s","transition-timing-function":"ease","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"open":{"changedFrames":12,"firstChangeMs":24,"lastChangeMs":206,"animatedMs":182,"samples":[{"t":12,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 16×16 rotate=0deg transform=none"},{"t":24,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 215,287 18×18 rotate=6.33244deg transform=none"},{"t":58,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 213,285 22×22 rotate=36.766deg transform=none"},{"t":106,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 214,286 20×20 rotate=72.2163deg transform=none"},{"t":156,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 17×17 rotate=86.4257deg transform=none"},{"t":206,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 16×16 rotate=90deg transform=none"}]}} |
| behavior | collapseMotion | value | {"container":{"transition-property":"left, right, width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"gap":{"transition-property":"width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"collapse":{"changedFrames":13,"firstChangeMs":56,"lastChangeMs":247,"animatedMs":191,"samples":[{"t":1,"value":"container: 0,0 256×1024 \| inset: 256,8 504×1008"},{"t":56,"value":"container: 0,0 256×1024 \| inset: 264,8 496×1008"},{"t":83,"value":"container: -43,0 256×1024 \| inset: 221,8 539×1008"},{"t":148,"value":"container: -128,0 256×1024 \| inset: 136,8 624×1008"},{"t":200,"value":"container: -192,0 256×1024 \| inset: 72,8 688×1008"},{"t":247,"value":"container: -256,0 256×1024 \| inset: 8,8 752×1008"}]}} | {"container":{"transition-property":"translate, width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"gap":{"transition-property":"width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"collapse":{"changedFrames":13,"firstChangeMs":96,"lastChangeMs":308,"animatedMs":212,"samples":[{"t":1,"value":"container: 0,0 256×1024 \| inset: 256,8 504×1008"},{"t":96,"value":"container: 0,0 256×1024 \| inset: 264,8 496×1008"},{"t":141,"value":"container: -43,0 256×1024 \| inset: 221,8 539×1008"},{"t":205,"value":"container: -128,0 256×1024 \| inset: 136,8 624×1008"},{"t":255,"value":"container: -192,0 256×1024 \| inset: 72,8 688×1008"},{"t":308,"value":"container: -256,0 256×1024 \| inset: 8,8 752×1008"}]}} |
| behavior | reopenMotion | value | {"changedFrames":13,"firstChangeMs":20,"lastChangeMs":227,"animatedMs":207,"samples":[{"t":3,"value":"container: -256,0 256×1024 \| inset: 8,8 752×1008"},{"t":20,"value":"container: -256,0 256×1024 \| inset: 0,8 760×1008"},{"t":64,"value":"container: -213,0 256×1024 \| inset: 43,8 717×1008"},{"t":121,"value":"container: -128,0 256×1024 \| inset: 128,8 632×1008"},{"t":172,"value":"container: -64,0 256×1024 \| inset: 192,8 568×1008"},{"t":227,"value":"container: 0,0 256×1024 \| inset: 256,8 504×1008"}]} | {"changedFrames":12,"firstChangeMs":81,"lastChangeMs":270,"animatedMs":189,"samples":[{"t":44,"value":"container: -256,0 256×1024 \| inset: 0,8 760×1008"},{"t":81,"value":"container: -235,0 256×1024 \| inset: 21,8 739×1008"},{"t":115,"value":"container: -192,0 256×1024 \| inset: 64,8 696×1008"},{"t":173,"value":"container: -128,0 256×1024 \| inset: 128,8 632×1008"},{"t":214,"value":"container: -64,0 256×1024 \| inset: 192,8 568×1008"},{"t":270,"value":"container: 0,0 256×1024 \| inset: 256,8 504×1008"}]} |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | brand | padding | 8px | 6px 8px |
| rest | brand | text-align | left | start |
| rest | brandLogo | text-align | left | start |
| rest | brandLogoIcon | text-align | left | start |
| rest | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| rest | brandText | text-align | left | start |
| rest | brandName | text-align | left | start |
| rest | brandPlan | text-align | left | start |
| rest | groupLabel | gap | normal | 8px |
| rest | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| rest | sectionButton | text-align | left | start |
| rest | sectionIcon | text-align | left | start |
| rest | sectionText | width | 73px | 70.8281px |
| rest | sectionText | overflow | hidden | visible |
| rest | sectionText | text-align | left | start |
| rest | sectionText | box.width | 73 | 70.83 |
| rest | sub | translate | 1px | none |
| rest | sub | box.x | 31 | 30 |
| rest | subItem | box.x | 42 | 41 |
| rest | subButton | padding | 0px 8px | 4px 8px |
| rest | subButton | translate | -1px | none |
| rest | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| rest | projectButton | text-align | left | start |
| rest | projectIcon | text-align | left | start |
| rest | projectAction | width | 20px | 24px |
| rest | projectAction | height | 20px | 24px |
| rest | projectAction | cursor | default | pointer |
| rest | projectAction | inset-inline-start | 200px | 196px |
| rest | projectAction | box.x | 216 | 212 |
| rest | projectAction | box.y | 410 | 408 |
| rest | projectAction | box.width | 20 | 24 |
| rest | projectAction | box.height | 20 | 24 |
| rest | projectActionIcon | cursor | default | pointer |
| rest | projectActionIcon | box.x | 218 | 216 |
| rest | moreButton | padding | 8px | 6px 8px |
| rest | moreButton | cursor | default | pointer |
| rest | moreButton | text-align | left | start |
| rest | moreIcon | cursor | default | pointer |
| rest | moreIcon | text-align | left | start |
| rest | secondaryButton | padding | 8px | 6px 8px |
| rest | secondaryButton | text-align | left | start |
| rest | secondaryIcon | text-align | left | start |
| rest | secondaryText | width | 45px | 42.0312px |
| rest | secondaryText | overflow | hidden | visible |
| rest | secondaryText | text-align | left | start |
| rest | secondaryText | box.width | 45 | 42.03 |
| rest | user | padding | 8px | 6px 8px |
| rest | user | cursor | default | pointer |
| rest | user | text-align | left | start |
| rest | avatar | border-radius | 10px | 9999px |
| rest | avatar | cursor | default | pointer |
| rest | avatar | overflow | hidden | visible |
| rest | avatar | text-align | left | start |
| rest | userText | cursor | default | pointer |
| rest | userText | text-align | left | start |
| rest | userName | cursor | default | pointer |
| rest | userName | text-align | left | start |
| rest | userEmail | cursor | default | pointer |
| rest | userEmail | text-align | left | start |
| rest | userChevron | cursor | default | pointer |
| rest | userChevron | text-align | left | start |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| rest | insetHeader | padding | 0px | 0px 16px |
| rest | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbLink | display | inline | block |
| rest | breadcrumbLink | width | auto | 134.672px |
| rest | breadcrumbLink | height | auto | 20px |
| rest | breadcrumbLink | box.y | 31 | 30 |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbLink | box.height | 18 | 20 |
| rest | breadcrumbSeparator | display | block | flex |
| rest | breadcrumbSeparator | box.x | 470 | 461.67 |
| rest | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | box.x | 494 | 481.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | trigger | width | 20px | 24px |
| rest | trigger | height | 20px | 24px |
| rest | trigger | cursor | default | pointer |
| rest | trigger | text-align | center | start |
| rest | trigger | inset-inline-start | 200px | 196px |
| rest | trigger | box.x | 216 | 212 |
| rest | trigger | box.y | 250 | 248 |
| rest | trigger | box.width | 20 | 24 |
| rest | trigger | box.height | 20 | 24 |
| rest | openTrigger | width | 20px | 24px |
| rest | openTrigger | height | 20px | 24px |
| rest | openTrigger | cursor | default | pointer |
| rest | openTrigger | text-align | center | start |
| rest | openTrigger | rotate | 90deg | none |
| rest | openTrigger | inset-inline-start | 200px | 196px |
| rest | openTrigger | box.x | 216 | 212 |
| rest | openTrigger | box.y | 118 | 116 |
| rest | openTrigger | box.width | 20 | 24 |
| rest | openTrigger | box.height | 20 | 24 |
| rest | triggerIcon | cursor | default | pointer |
| rest | triggerIcon | text-align | center | start |
| rest | triggerIcon | box.x | 218 | 216 |
| rest | openTriggerIcon | cursor | default | pointer |
| rest | openTriggerIcon | text-align | center | start |
| rest | openTriggerIcon | rotate | none | 90deg |
| rest | openTriggerIcon | box.x | 218 | 216 |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | container | translate | none | -100% |
| collapsed | container | inset-inline-start | -256px | 0px |
| collapsed | brand | padding | 8px | 6px 8px |
| collapsed | brand | text-align | left | start |
| collapsed | brandLogo | text-align | left | start |
| collapsed | brandLogoIcon | text-align | left | start |
| collapsed | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| collapsed | brandText | text-align | left | start |
| collapsed | brandName | text-align | left | start |
| collapsed | brandPlan | text-align | left | start |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| collapsed | sectionButton | text-align | left | start |
| collapsed | sectionIcon | text-align | left | start |
| collapsed | sectionText | width | 73px | 70.8281px |
| collapsed | sectionText | overflow | hidden | visible |
| collapsed | sectionText | text-align | left | start |
| collapsed | sectionText | box.width | 73 | 70.83 |
| collapsed | sub | translate | 1px | none |
| collapsed | sub | box.x | -225 | -226 |
| collapsed | subItem | box.x | -214 | -215 |
| collapsed | subButton | padding | 0px 8px | 4px 8px |
| collapsed | subButton | translate | -1px | none |
| collapsed | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| collapsed | projectButton | text-align | left | start |
| collapsed | projectIcon | text-align | left | start |
| collapsed | projectAction | width | 20px | 24px |
| collapsed | projectAction | height | 20px | 24px |
| collapsed | projectAction | cursor | default | pointer |
| collapsed | projectAction | inset-inline-start | 200px | 196px |
| collapsed | projectAction | box.x | -40 | -44 |
| collapsed | projectAction | box.y | 410 | 408 |
| collapsed | projectAction | box.width | 20 | 24 |
| collapsed | projectAction | box.height | 20 | 24 |
| collapsed | projectActionIcon | cursor | default | pointer |
| collapsed | projectActionIcon | box.x | -38 | -40 |
| collapsed | moreButton | padding | 8px | 6px 8px |
| collapsed | moreButton | cursor | default | pointer |
| collapsed | moreButton | text-align | left | start |
| collapsed | moreIcon | cursor | default | pointer |
| collapsed | moreIcon | text-align | left | start |
| collapsed | secondaryButton | padding | 8px | 6px 8px |
| collapsed | secondaryButton | text-align | left | start |
| collapsed | secondaryIcon | text-align | left | start |
| collapsed | secondaryText | width | 45px | 42.0312px |
| collapsed | secondaryText | overflow | hidden | visible |
| collapsed | secondaryText | text-align | left | start |
| collapsed | secondaryText | box.width | 45 | 42.03 |
| collapsed | user | padding | 8px | 6px 8px |
| collapsed | user | cursor | default | pointer |
| collapsed | user | text-align | left | start |
| collapsed | avatar | border-radius | 10px | 9999px |
| collapsed | avatar | cursor | default | pointer |
| collapsed | avatar | overflow | hidden | visible |
| collapsed | avatar | text-align | left | start |
| collapsed | userText | cursor | default | pointer |
| collapsed | userText | text-align | left | start |
| collapsed | userName | cursor | default | pointer |
| collapsed | userName | text-align | left | start |
| collapsed | userEmail | cursor | default | pointer |
| collapsed | userEmail | text-align | left | start |
| collapsed | userChevron | cursor | default | pointer |
| collapsed | userChevron | text-align | left | start |
| collapsed | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| collapsed | insetHeader | padding | 0px | 0px 16px |
| collapsed | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsed | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbLink | display | inline | block |
| collapsed | breadcrumbLink | width | auto | 134.672px |
| collapsed | breadcrumbLink | height | auto | 20px |
| collapsed | breadcrumbLink | box.y | 31 | 30 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | box.x | 222 | 213.67 |
| collapsed | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | box.x | 246 | 233.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | trigger | width | 20px | 24px |
| collapsed | trigger | height | 20px | 24px |
| collapsed | trigger | cursor | default | pointer |
| collapsed | trigger | text-align | center | start |
| collapsed | trigger | inset-inline-start | 200px | 196px |
| collapsed | trigger | box.x | -40 | -44 |
| collapsed | trigger | box.y | 250 | 248 |
| collapsed | trigger | box.width | 20 | 24 |
| collapsed | trigger | box.height | 20 | 24 |
| collapsed | openTrigger | width | 20px | 24px |
| collapsed | openTrigger | height | 20px | 24px |
| collapsed | openTrigger | cursor | default | pointer |
| collapsed | openTrigger | text-align | center | start |
| collapsed | openTrigger | rotate | 90deg | none |
| collapsed | openTrigger | inset-inline-start | 200px | 196px |
| collapsed | openTrigger | box.x | -40 | -44 |
| collapsed | openTrigger | box.y | 118 | 116 |
| collapsed | openTrigger | box.width | 20 | 24 |
| collapsed | openTrigger | box.height | 20 | 24 |
| collapsed | triggerIcon | cursor | default | pointer |
| collapsed | triggerIcon | text-align | center | start |
| collapsed | triggerIcon | box.x | -38 | -40 |
| collapsed | openTriggerIcon | cursor | default | pointer |
| collapsed | openTriggerIcon | text-align | center | start |
| collapsed | openTriggerIcon | rotate | none | 90deg |
| collapsed | openTriggerIcon | box.x | -38 | -40 |
| collapsed | focusOrder | value | ["a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Acme IncEnterprisePlatformPlaygroundPlay\"","button[sidebar-trigger] \"Toggle Sidebar\""] |
| projectMenu | menu | value | {"x":240,"y":410,"width":192,"height":115} | {"x":240,"y":408,"width":192,"height":103} |
| projectMenu | bottomFromTriggerBottom | value | 95 | 79 |
| projectMenu | focus | value | div role=menu[dropdown-menu-content] "View ProjectShare ProjectDelete Project" | div role=menu[dropdown-menu-content] "Design Engineering" |
| projectMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "View Project" | a role=menuitem[dropdown-menu-link-item] "View Project" |
| projectMenu | afterEscape | value | button[dropdown-menu-trigger] "More" | button[sidebar-menu-action] "More for Design Engineering" |
| projectMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | brand | padding | 8px | 6px 8px |
| projectMenu | brand | text-align | left | start |
| projectMenu | brandLogo | text-align | left | start |
| projectMenu | brandLogoIcon | text-align | left | start |
| projectMenu | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| projectMenu | brandText | text-align | left | start |
| projectMenu | brandName | text-align | left | start |
| projectMenu | brandPlan | text-align | left | start |
| projectMenu | groupLabel | gap | normal | 8px |
| projectMenu | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| projectMenu | sectionButton | text-align | left | start |
| projectMenu | sectionIcon | text-align | left | start |
| projectMenu | sectionText | width | 73px | 70.8281px |
| projectMenu | sectionText | overflow | hidden | visible |
| projectMenu | sectionText | text-align | left | start |
| projectMenu | sectionText | box.width | 73 | 70.83 |
| projectMenu | sub | translate | 1px | none |
| projectMenu | sub | box.x | 31 | 30 |
| projectMenu | subItem | box.x | 42 | 41 |
| projectMenu | subButton | padding | 0px 8px | 4px 8px |
| projectMenu | subButton | translate | -1px | none |
| projectMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| projectMenu | projectButton | text-align | left | start |
| projectMenu | projectIcon | text-align | left | start |
| projectMenu | projectAction | width | 20px | 24px |
| projectMenu | projectAction | height | 20px | 24px |
| projectMenu | projectAction | background-color | rgba(0, 0, 0, 0) | rgb(38, 38, 38) |
| projectMenu | projectAction | cursor | default | pointer |
| projectMenu | projectAction | inset-inline-start | 200px | 196px |
| projectMenu | projectAction | box.x | 216 | 212 |
| projectMenu | projectAction | box.y | 410 | 408 |
| projectMenu | projectAction | box.width | 20 | 24 |
| projectMenu | projectAction | box.height | 20 | 24 |
| projectMenu | projectActionIcon | cursor | default | pointer |
| projectMenu | projectActionIcon | box.x | 218 | 216 |
| projectMenu | moreButton | padding | 8px | 6px 8px |
| projectMenu | moreButton | cursor | default | pointer |
| projectMenu | moreButton | text-align | left | start |
| projectMenu | moreIcon | cursor | default | pointer |
| projectMenu | moreIcon | text-align | left | start |
| projectMenu | secondaryButton | padding | 8px | 6px 8px |
| projectMenu | secondaryButton | text-align | left | start |
| projectMenu | secondaryIcon | text-align | left | start |
| projectMenu | secondaryText | width | 45px | 42.0312px |
| projectMenu | secondaryText | overflow | hidden | visible |
| projectMenu | secondaryText | text-align | left | start |
| projectMenu | secondaryText | box.width | 45 | 42.03 |
| projectMenu | user | padding | 8px | 6px 8px |
| projectMenu | user | cursor | default | pointer |
| projectMenu | user | text-align | left | start |
| projectMenu | avatar | border-radius | 10px | 9999px |
| projectMenu | avatar | cursor | default | pointer |
| projectMenu | avatar | overflow | hidden | visible |
| projectMenu | avatar | text-align | left | start |
| projectMenu | userText | cursor | default | pointer |
| projectMenu | userText | text-align | left | start |
| projectMenu | userName | cursor | default | pointer |
| projectMenu | userName | text-align | left | start |
| projectMenu | userEmail | cursor | default | pointer |
| projectMenu | userEmail | text-align | left | start |
| projectMenu | userChevron | cursor | default | pointer |
| projectMenu | userChevron | text-align | left | start |
| projectMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| projectMenu | insetHeader | padding | 0px | 0px 16px |
| projectMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | sidebarTrigger | padding | 0px | 4px 0px |
| projectMenu | sidebarTrigger | gap | 8px | normal |
| projectMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | cursor | default | pointer |
| projectMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | sidebarTriggerIcon | cursor | default | pointer |
| projectMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| projectMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| projectMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| projectMenu | breadcrumbList | width | 263px | 247.844px |
| projectMenu | breadcrumbList | gap | 10px | 6px |
| projectMenu | breadcrumbList | box.width | 263 | 247.84 |
| projectMenu | breadcrumbLink | display | inline | block |
| projectMenu | breadcrumbLink | width | auto | 134.672px |
| projectMenu | breadcrumbLink | height | auto | 20px |
| projectMenu | breadcrumbLink | box.y | 31 | 30 |
| projectMenu | breadcrumbLink | box.width | 139 | 134.67 |
| projectMenu | breadcrumbLink | box.height | 18 | 20 |
| projectMenu | breadcrumbSeparator | display | block | flex |
| projectMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| projectMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| projectMenu | breadcrumbPage | width | 90px | 87.1719px |
| projectMenu | breadcrumbPage | box.x | 494 | 481.67 |
| projectMenu | breadcrumbPage | box.width | 90 | 87.17 |
| projectMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | menu | display | block | flex |
| projectMenu | menu | height | 115px | 103px |
| projectMenu | menu | margin | 0px | 0px 5px 5px 4px |
| projectMenu | menu | font-size | 16px | 14px |
| projectMenu | menu | line-height | 24px | 20px |
| projectMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-radius | 8px | 10px |
| projectMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| projectMenu | menu | inset-inline-start | auto | 0px |
| projectMenu | menu | position | static | fixed |
| projectMenu | menu | box.y | 410 | 408 |
| projectMenu | menu | box.height | 115 | 103 |
| projectMenu | menuItem | height | 32px | 28px |
| projectMenu | menuItem | padding | 6px 8px | 4px 6px |
| projectMenu | menuItem | gap | 8px | 6px |
| projectMenu | menuItem | border-radius | 6px | 8px |
| projectMenu | menuItem | box.y | 415 | 413 |
| projectMenu | menuItem | box.height | 32 | 28 |
| projectMenu | menuItemIcon | box.x | 253 | 251 |
| projectMenu | menuItemIcon | box.y | 423 | 419 |
| projectMenu | menuSeparator | font-size | 16px | 14px |
| projectMenu | menuSeparator | line-height | 24px | 20px |
| projectMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| projectMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| projectMenu | menuSeparator | box.y | 483 | 473 |
| projectMenu | trigger | width | 20px | 24px |
| projectMenu | trigger | height | 20px | 24px |
| projectMenu | trigger | cursor | default | pointer |
| projectMenu | trigger | text-align | center | start |
| projectMenu | trigger | inset-inline-start | 200px | 196px |
| projectMenu | trigger | box.x | 216 | 212 |
| projectMenu | trigger | box.y | 250 | 248 |
| projectMenu | trigger | box.width | 20 | 24 |
| projectMenu | trigger | box.height | 20 | 24 |
| projectMenu | openTrigger | width | 20px | 24px |
| projectMenu | openTrigger | height | 20px | 24px |
| projectMenu | openTrigger | cursor | default | pointer |
| projectMenu | openTrigger | text-align | center | start |
| projectMenu | openTrigger | rotate | 90deg | none |
| projectMenu | openTrigger | inset-inline-start | 200px | 196px |
| projectMenu | openTrigger | box.x | 216 | 212 |
| projectMenu | openTrigger | box.y | 118 | 116 |
| projectMenu | openTrigger | box.width | 20 | 24 |
| projectMenu | openTrigger | box.height | 20 | 24 |
| projectMenu | triggerIcon | cursor | default | pointer |
| projectMenu | triggerIcon | text-align | center | start |
| projectMenu | triggerIcon | box.x | 218 | 216 |
| projectMenu | openTriggerIcon | cursor | default | pointer |
| projectMenu | openTriggerIcon | text-align | center | start |
| projectMenu | openTriggerIcon | rotate | none | 90deg |
| projectMenu | openTriggerIcon | box.x | 218 | 216 |
| userMenu | menu | value | {"x":244,"y":766,"width":224,"height":242.5} | {"x":244,"y":785.5,"width":224,"height":222.5} |
| userMenu | topFromTriggerTop | value | -194 | -174 |
| userMenu | bottomFromTriggerBottom | value | 1 | 0 |
| userMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| userMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| userMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| userMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| userMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| userMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | brand | padding | 8px | 6px 8px |
| userMenu | brand | text-align | left | start |
| userMenu | brandLogo | text-align | left | start |
| userMenu | brandLogoIcon | text-align | left | start |
| userMenu | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| userMenu | brandText | text-align | left | start |
| userMenu | brandName | text-align | left | start |
| userMenu | brandPlan | text-align | left | start |
| userMenu | groupLabel | gap | normal | 8px |
| userMenu | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| userMenu | sectionButton | text-align | left | start |
| userMenu | sectionIcon | text-align | left | start |
| userMenu | sectionText | width | 73px | 70.8281px |
| userMenu | sectionText | overflow | hidden | visible |
| userMenu | sectionText | text-align | left | start |
| userMenu | sectionText | box.width | 73 | 70.83 |
| userMenu | sub | translate | 1px | none |
| userMenu | sub | box.x | 31 | 30 |
| userMenu | subItem | box.x | 42 | 41 |
| userMenu | subButton | padding | 0px 8px | 4px 8px |
| userMenu | subButton | translate | -1px | none |
| userMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| userMenu | projectButton | text-align | left | start |
| userMenu | projectIcon | text-align | left | start |
| userMenu | projectAction | width | 20px | 24px |
| userMenu | projectAction | height | 20px | 24px |
| userMenu | projectAction | cursor | default | pointer |
| userMenu | projectAction | inset-inline-start | 200px | 196px |
| userMenu | projectAction | box.x | 216 | 212 |
| userMenu | projectAction | box.y | 410 | 408 |
| userMenu | projectAction | box.width | 20 | 24 |
| userMenu | projectAction | box.height | 20 | 24 |
| userMenu | projectActionIcon | cursor | default | pointer |
| userMenu | projectActionIcon | box.x | 218 | 216 |
| userMenu | moreButton | padding | 8px | 6px 8px |
| userMenu | moreButton | cursor | default | pointer |
| userMenu | moreButton | text-align | left | start |
| userMenu | moreIcon | cursor | default | pointer |
| userMenu | moreIcon | text-align | left | start |
| userMenu | secondaryButton | padding | 8px | 6px 8px |
| userMenu | secondaryButton | text-align | left | start |
| userMenu | secondaryIcon | text-align | left | start |
| userMenu | secondaryText | width | 45px | 42.0312px |
| userMenu | secondaryText | overflow | hidden | visible |
| userMenu | secondaryText | text-align | left | start |
| userMenu | secondaryText | box.width | 45 | 42.03 |
| userMenu | user | padding | 8px | 6px 8px |
| userMenu | user | cursor | default | pointer |
| userMenu | user | text-align | left | start |
| userMenu | avatar | border-radius | 10px | 9999px |
| userMenu | avatar | cursor | default | pointer |
| userMenu | avatar | overflow | hidden | visible |
| userMenu | avatar | text-align | left | start |
| userMenu | userText | cursor | default | pointer |
| userMenu | userText | text-align | left | start |
| userMenu | userName | cursor | default | pointer |
| userMenu | userName | text-align | left | start |
| userMenu | userEmail | cursor | default | pointer |
| userMenu | userEmail | text-align | left | start |
| userMenu | userChevron | cursor | default | pointer |
| userMenu | userChevron | text-align | left | start |
| userMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| userMenu | insetHeader | padding | 0px | 0px 16px |
| userMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | sidebarTrigger | padding | 0px | 4px 0px |
| userMenu | sidebarTrigger | gap | 8px | normal |
| userMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | sidebarTriggerIcon | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| userMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | breadcrumbList | width | 263px | 247.844px |
| userMenu | breadcrumbList | gap | 10px | 6px |
| userMenu | breadcrumbList | box.width | 263 | 247.84 |
| userMenu | breadcrumbLink | display | inline | block |
| userMenu | breadcrumbLink | width | auto | 134.672px |
| userMenu | breadcrumbLink | height | auto | 20px |
| userMenu | breadcrumbLink | box.y | 31 | 30 |
| userMenu | breadcrumbLink | box.width | 139 | 134.67 |
| userMenu | breadcrumbLink | box.height | 18 | 20 |
| userMenu | breadcrumbSeparator | display | block | flex |
| userMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| userMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| userMenu | breadcrumbPage | width | 90px | 87.1719px |
| userMenu | breadcrumbPage | box.x | 494 | 481.67 |
| userMenu | breadcrumbPage | box.width | 90 | 87.17 |
| userMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | menu | display | block | flex |
| userMenu | menu | height | 242.5px | 222.5px |
| userMenu | menu | margin | 0px | 5px 5px 0px 4px |
| userMenu | menu | font-size | 16px | 14px |
| userMenu | menu | line-height | 24px | 20px |
| userMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| userMenu | menu | inset-inline-start | auto | 0px |
| userMenu | menu | position | static | fixed |
| userMenu | menu | box.y | 766 | 785.5 |
| userMenu | menu | box.height | 242.5 | 222.5 |
| userMenu | menuLabel | display | block | flex |
| userMenu | menuLabel | padding | 0px | 6px 4px |
| userMenu | menuLabel | gap | normal | 8px |
| userMenu | menuLabel | box.y | 771 | 790.5 |
| userMenu | menuItem | height | 32px | 28px |
| userMenu | menuItem | padding | 6px 8px | 4px 6px |
| userMenu | menuItem | gap | 8px | 6px |
| userMenu | menuItem | border-radius | 6px | 8px |
| userMenu | menuItem | box.y | 825.5 | 845 |
| userMenu | menuItem | box.height | 32 | 28 |
| userMenu | menuItemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| userMenu | menuItemIcon | box.x | 257 | 255 |
| userMenu | menuItemIcon | box.y | 833.5 | 851 |
| userMenu | menuSeparator | font-size | 16px | 14px |
| userMenu | menuSeparator | line-height | 24px | 20px |
| userMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | menuSeparator | box.y | 820.5 | 840 |
| userMenu | menuAvatar | border-radius | 10px | 9999px |
| userMenu | menuAvatar | overflow | hidden | visible |
| userMenu | menuAvatar | text-align | left | start |
| userMenu | menuAvatar | box.y | 777.75 | 797.25 |
| userMenu | trigger | width | 20px | 24px |
| userMenu | trigger | height | 20px | 24px |
| userMenu | trigger | cursor | default | pointer |
| userMenu | trigger | text-align | center | start |
| userMenu | trigger | inset-inline-start | 200px | 196px |
| userMenu | trigger | box.x | 216 | 212 |
| userMenu | trigger | box.y | 250 | 248 |
| userMenu | trigger | box.width | 20 | 24 |
| userMenu | trigger | box.height | 20 | 24 |
| userMenu | openTrigger | width | 20px | 24px |
| userMenu | openTrigger | height | 20px | 24px |
| userMenu | openTrigger | cursor | default | pointer |
| userMenu | openTrigger | text-align | center | start |
| userMenu | openTrigger | rotate | 90deg | none |
| userMenu | openTrigger | inset-inline-start | 200px | 196px |
| userMenu | openTrigger | box.x | 216 | 212 |
| userMenu | openTrigger | box.y | 118 | 116 |
| userMenu | openTrigger | box.width | 20 | 24 |
| userMenu | openTrigger | box.height | 20 | 24 |
| userMenu | triggerIcon | cursor | default | pointer |
| userMenu | triggerIcon | text-align | center | start |
| userMenu | triggerIcon | box.x | 218 | 216 |
| userMenu | openTriggerIcon | cursor | default | pointer |
| userMenu | openTriggerIcon | text-align | center | start |
| userMenu | openTriggerIcon | rotate | none | 90deg |
| userMenu | openTriggerIcon | box.x | 218 | 216 |

## standalone-phone-light

Focus order by name, the same on both: Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block.

Drawer focus order by name differs. shadcn: History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering. RemixCN: Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings.

Same on both: frameShown, frameWidth, frameInnerWidth, background, sections, drawerStillOpen, drawerCloseFrom, drawerClosed, drawerProjectMenuHover, scrolled, drawerHelpShotFocus.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \""] |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[collapsible-trigger] \"Toggle\""} | {"tag":"dialog","role":null,"modal":null,"name":"c211-title","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"a[sidebar-menu-button] \"Acme IncEnterprise\""} |
| behavior | drawerFocusOrder | value | ["a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\""] | ["a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\""] |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerScroll | value | {"start":{"pageScrollY":0,"contentScrollTop":0,"contentOverflows":false},"frame":null,"overDrawer":{"point":{"x":144,"y":300},"pageHit":"a[sidebar-menu-button]","frameHit":"a in sidebar-menu-button","received":["sidebar-menu-button"],"pageScrollY":0,"contentScrollTop":0,"contentOverflows":false},"overBackdrop":{"point":{"x":318,"y":300},"pageHit":"div[sheet-overlay]","frameHit":"div in sheet-overlay","received":["sheet-overlay"],"pageScrollY":0,"contentScrollTop":0,"contentOverflows":false},"drawerStillOpen":1,"escapeAfterWheelCloses":false} | {"start":{"pageScrollY":0,"contentScrollTop":0,"contentOverflows":false},"frame":null,"overDrawer":{"point":{"x":144,"y":300},"pageHit":"a[sidebar-menu-button]","frameHit":"a in sidebar-menu-button","received":["sidebar-menu-button"],"pageScrollY":0,"contentScrollTop":0,"contentOverflows":false},"overBackdrop":{"point":{"x":318,"y":300},"pageHit":"dialog[sidebar]","frameHit":"dialog in sidebar","received":["sidebar"],"pageScrollY":0,"contentScrollTop":0,"contentOverflows":false},"drawerStillOpen":1,"escapeAfterWheelCloses":true} |
| behavior | drawerProjectMenuKeyboard | value | {"triggerFocus":"button[dropdown-menu-trigger] \"More\"","motion":{"changedFrames":10,"firstChangeMs":45,"lastChangeMs":202,"animatedMs":157,"samples":[{"t":32,"value":"menu: 93,418 182×109 opacity=0 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, 0, -8, 0, 1) scale=none translate=none"},{"t":45,"value":"menu: 92,419 183×110 opacity=0.112645 transform=matrix3d(0.955632, 0, 0, 0, 0, 0.955632, 0, 0, 0, 0, 0.955632, 0, 0, -7.09884, 0, 1) scale=none translate=none"},{"t":62,"value":"menu: 89,421 186×111 opacity=0.346562 transform=matrix3d(0.967328, 0, 0, 0, 0, 0.967328, 0, 0, 0, 0, 0.967328, 0, 0, -5.2275, 0, 1) scale=none translate=none"},{"t":123,"value":"menu: 84,425 191×114 opacity=0.851931 transform=matrix3d(0.992597, 0, 0, 0, 0, 0.992597, 0, 0, 0, 0, 0.992597, 0, 0, -1.18455, 0, 1) scale=none translate=none"},{"t":163,"value":"menu: 83,426 192×115 opacity=0.992873 transform=matrix3d(0.999644, 0, 0, 0, 0, 0.999644, 0, 0, 0, 0, 0.999644, 0, 0, -0.0570126, 0, 1) scale=none translate=none"},{"t":202,"value":"menu: 83,426 192×115 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"enter","animation-duration":"0.15s","animation-timing-function":"ease"},"afterEnter":"div role=menuitem[dropdown-menu-item] \"View Project\"","afterArrowDown":"div role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"div role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":11,"firstChangeMs":11,"lastChangeMs":175,"animatedMs":164,"samples":[{"t":3,"value":"menu: 83,426 192×115 opacity=1 transform=none scale=none"},{"t":11,"value":"menu: 83,426 192×115 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) scale=none"},{"t":39,"value":"menu: 86,426 189×113 opacity=0.652951 transform=matrix3d(0.982648, 0, 0, 0, 0, 0.982648, 0, 0, 0, 0, 0.982648, 0, 0, 0, 0, 1) scale=none"},{"t":88,"value":"menu: 91,426 184×110 opacity=0.147897 transform=matrix3d(0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 1) scale=none"},{"t":137,"value":"menu: 93,426 182×109 opacity=0.00701043 transform=matrix3d(0.950351, 0, 0, 0, 0, 0.950351, 0, 0, 0, 0, 0.950351, 0, 0, 0, 0, 1) scale=none"},{"t":175,"value":"menu: none"}]},"afterEscape":"button[dropdown-menu-trigger] \"More\"","closed":true} | {"triggerFocus":"button[sidebar-menu-action] \"More for Design Engineering\"","motion":{"changedFrames":5,"firstChangeMs":29,"lastChangeMs":125,"animatedMs":96,"samples":[{"t":19,"value":"menu: 83,428 192×103 opacity=0 transform=none scale=none translate=none"},{"t":29,"value":"menu: 83,428 192×103 opacity=0.440157 transform=none scale=none translate=none"},{"t":46,"value":"menu: 83,428 192×103 opacity=0.684606 transform=none scale=none translate=none"},{"t":67,"value":"menu: 83,428 192×103 opacity=0.83918 transform=none scale=none translate=none"},{"t":90,"value":"menu: 83,428 192×103 opacity=0.933746 transform=none scale=none translate=none"},{"t":125,"value":"menu: 83,428 192×103 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"a role=menuitem[dropdown-menu-link-item] \"View Project\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":1,"firstChangeMs":19,"lastChangeMs":19,"animatedMs":0,"samples":[{"t":1,"value":"menu: 83,428 192×103 opacity=1 transform=none scale=none"},{"t":19,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-action] \"More for Design Engineering\"","closed":true} |
| behavior | drawerUserMenuKeyboard | value | {"triggerFocus":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","motion":{"changedFrames":10,"firstChangeMs":54,"lastChangeMs":189,"animatedMs":135,"samples":[{"t":47,"value":"menu: 22,562 257×230 opacity=0 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, 0, 8, 0, 1) scale=none translate=none"},{"t":54,"value":"menu: 22,562 257×230 opacity=0.00027422 transform=matrix3d(0.950014, 0, 0, 0, 0, 0.950014, 0, 0, 0, 0, 0.950014, 0, 0, 7.99781, 0, 1) scale=none translate=none"},{"t":58,"value":"menu: 20,560 259×232 opacity=0.114141 transform=matrix3d(0.955707, 0, 0, 0, 0, 0.955707, 0, 0, 0, 0, 0.955707, 0, 0, 7.08687, 0, 1) scale=none translate=none"},{"t":105,"value":"menu: 12,547 267×239 opacity=0.741445 transform=matrix3d(0.987072, 0, 0, 0, 0, 0.987072, 0, 0, 0, 0, 0.987072, 0, 0, 2.06844, 0, 1) scale=none translate=none"},{"t":154,"value":"menu: 8,543 271×242 opacity=0.969479 transform=matrix3d(0.998474, 0, 0, 0, 0, 0.998474, 0, 0, 0, 0, 0.998474, 0, 0, 0.244164, 0, 1) scale=none translate=none"},{"t":189,"value":"menu: 8,542 271×243 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"enter","animation-duration":"0.15s","animation-timing-function":"ease"},"afterEnter":"div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"div role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"div role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":11,"firstChangeMs":21,"lastChangeMs":175,"animatedMs":154,"samples":[{"t":1,"value":"menu: 8,542 271×243 opacity=1 transform=none scale=none"},{"t":21,"value":"menu: 8,542 271×243 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) scale=none"},{"t":40,"value":"menu: 13,546 266×238 opacity=0.654471 transform=matrix3d(0.982724, 0, 0, 0, 0, 0.982724, 0, 0, 0, 0, 0.982724, 0, 0, 0, 0, 1) scale=none"},{"t":90,"value":"menu: 20,552 259×232 opacity=0.147897 transform=matrix3d(0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 1) scale=none"},{"t":141,"value":"menu: 21,554 258×230 opacity=0.00701043 transform=matrix3d(0.950351, 0, 0, 0, 0, 0.950351, 0, 0, 0, 0, 0.950351, 0, 0, 0, 0, 1) scale=none"},{"t":175,"value":"menu: none"}]},"afterEscape":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","closed":true} | {"triggerFocus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","motion":{"changedFrames":2,"firstChangeMs":134,"lastChangeMs":201,"animatedMs":67,"samples":[{"t":36,"value":"menu: 10,774 271×223 opacity=0 transform=none scale=none translate=none"},{"t":134,"value":"menu: 8,562 271×223 opacity=0.934273 transform=none scale=none translate=none"},{"t":201,"value":"menu: 8,562 271×223 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":1,"firstChangeMs":12,"lastChangeMs":12,"animatedMs":0,"samples":[{"t":1,"value":"menu: 8,562 271×223 opacity=1 transform=none scale=none"},{"t":12,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","closed":true} |
| behavior | drawerOpenMotion | value | {"changedFrames":13,"firstChangeMs":291,"lastChangeMs":560,"animatedMs":269,"samples":[{"t":11,"value":"drawer: none \| overlay: none \| backdrop: none"},{"t":291,"value":"drawer: -288,0 288×844 opacity=1 transform=matrix(1, 0, 0, 1, -288, 0) translate=none background-color=lab(98.26 0 0) \| overlay: 0,0 390×844 opacity=0 transform=matrix(1, 0, 0, 1, 0, 0) translate=none background-color=oklab(0 0 0 / 0.5) \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"},{"t":353,"value":"drawer: -65,0 288×844 opacity=1 transform=matrix(1, 0, 0, 1, -64.711, 0) translate=none background-color=lab(98.26 0 0) \| overlay: 0,0 390×844 opacity=1 transform=none translate=none background-color=oklab(0 0 0 / 0.5) \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"},{"t":459,"value":"drawer: -7,0 288×844 opacity=1 transform=matrix(1, 0, 0, 1, -7.13859, 0) translate=none background-color=lab(98.26 0 0) \| overlay: 0,0 390×844 opacity=1 transform=none translate=none background-color=oklab(0 0 0 / 0.5) \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"},{"t":511,"value":"drawer: -2,0 288×844 opacity=1 transform=matrix(1, 0, 0, 1, -1.63286, 0) translate=none background-color=lab(98.26 0 0) \| overlay: 0,0 390×844 opacity=1 transform=none translate=none background-color=oklab(0 0 0 / 0.5) \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"},{"t":560,"value":"drawer: 0,0 288×844 opacity=1 transform=none translate=none background-color=lab(98.26 0 0) \| overlay: 0,0 390×844 opacity=1 transform=none translate=none background-color=oklab(0 0 0 / 0.5) \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"}]} | {"changedFrames":12,"firstChangeMs":61,"lastChangeMs":288,"animatedMs":227,"samples":[{"t":11,"value":"drawer: none \| overlay: none \| backdrop: none"},{"t":61,"value":"drawer: -40,0 288×844 opacity=0 transform=none translate=-40px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":101,"value":"drawer: -37,0 288×844 opacity=0.0852782 transform=none translate=-36.5889px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0.685412 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":147,"value":"drawer: -14,0 288×844 opacity=0.646507 transform=none translate=-14.1397px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0.984672 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":232,"value":"drawer: -1,0 288×844 opacity=0.983353 transform=none translate=-0.665898px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":288,"value":"drawer: 0,0 288×844 opacity=1 transform=none translate=none background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"}]} |
| behavior | drawerMotion | value | {"transition-property":"color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to, opacity, box-shadow, transform, translate, scale, rotate, filter, -webkit-backdrop-filter, backdrop-filter, display, content-visibility, overlay, pointer-events","transition-duration":"0.5s","transition-timing-function":"cubic-bezier(0.4, 0, 0.2, 1)","animation-name":"enter","animation-duration":"0.5s","animation-timing-function":"cubic-bezier(0.4, 0, 0.2, 1)"} | {"transition-property":"opacity, translate, display, overlay","transition-duration":"0.2s","transition-timing-function":"cubic-bezier(0.4, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"} |
| behavior | drawerCloseMotion | value | {"changedFrames":18,"firstChangeMs":36,"lastChangeMs":351,"animatedMs":315,"samples":[{"t":24,"value":"drawer: 0,0 288×844 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) translate=none background-color=lab(98.26 0 0) \| overlay: 0,0 390×844 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) translate=none background-color=oklab(0 0 0 / 0.5) \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"},{"t":36,"value":"drawer: -2,0 288×844 opacity=1 transform=matrix(1, 0, 0, 1, -2.06791, 0) translate=none background-color=lab(98.26 0 0) \| overlay: 0,0 390×844 opacity=0.887733 transform=matrix(1, 0, 0, 1, 0, 0) translate=none background-color=oklab(0 0 0 / 0.5) \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"},{"t":90,"value":"drawer: -50,0 288×844 opacity=1 transform=matrix(1, 0, 0, 1, -50.192, 0) translate=none background-color=lab(98.26 0 0) \| overlay: 0,0 390×844 opacity=0.25992 transform=matrix(1, 0, 0, 1, 0, 0) translate=none background-color=oklab(0 0 0 / 0.5) \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"},{"t":168,"value":"drawer: -223,0 288×844 opacity=1 transform=matrix(1, 0, 0, 1, -223.282, 0) translate=none background-color=lab(98.26 0 0) \| overlay: 0,0 390×844 opacity=1.03281e-07 transform=matrix(1, 0, 0, 1, 0, 0) translate=none background-color=oklab(0 0 0 / 0.5) \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"},{"t":272,"value":"drawer: -283,0 288×844 opacity=1 transform=matrix(1, 0, 0, 1, -283.194, 0) translate=none background-color=lab(98.26 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"},{"t":351,"value":"drawer: none \| overlay: none \| backdrop: none"}]} | {"changedFrames":12,"firstChangeMs":49,"lastChangeMs":236,"animatedMs":187,"samples":[{"t":28,"value":"drawer: 0,0 288×844 opacity=1 transform=none translate=0px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":49,"value":"drawer: -1,0 288×844 opacity=0.982893 transform=none translate=-0.684261px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0.559769 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":88,"value":"drawer: -18,0 288×844 opacity=0.542377 transform=none translate=-18.3049px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0.0658119 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":147,"value":"drawer: -34,0 288×844 opacity=0.137954 transform=none translate=-34.4819px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":186,"value":"drawer: -39,0 288×844 opacity=0.0166109 transform=none translate=-39.3356px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":236,"value":"drawer: none \| overlay: none \| backdrop: none"}]} |
| behavior | drawerKeyboardStart | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerToggleFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | drawerKeyboardEnter | value | ["Toggle: open","Toggle: closed","Toggle: open","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: open","Settings pages: closed"] |
| behavior | drawerKeyboardSpace | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerPointer | value | ["Toggle: open","Toggle: open","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: open","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerPointerBack | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerHelpFocus | value | {"focused":true,"inView":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","height":"28px","font-size":"12px"} | {"focused":true,"inView":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","height":"28px","font-size":"12px"} |
| behavior | drawerHelpOrder | value | ["a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | insetHeader | padding | 0px | 0px 16px |
| rest | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | breadcrumbList | width | 90px | 87.1719px |
| rest | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbList | box.width | 90 | 87.17 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebar | gap | 16px | 0px |
| drawer | sidebar | font-size | 16px | 14px |
| drawer | sidebar | line-height | 24px | 20px |
| drawer | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebar | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| drawer | sidebar | overflow | visible | auto |
| drawer | inner | shown | no | yes |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | brand | padding | 8px | 6px 8px |
| drawer | brand | text-align | left | start |
| drawer | brandLogo | text-align | left | start |
| drawer | brandLogoIcon | text-align | left | start |
| drawer | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| drawer | brandText | text-align | left | start |
| drawer | brandName | text-align | left | start |
| drawer | brandPlan | text-align | left | start |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | groupLabel | gap | normal | 8px |
| drawer | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawer | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| drawer | sectionButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sectionButton | text-align | left | start |
| drawer | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sectionIcon | text-align | left | start |
| drawer | sectionText | width | 73px | 70.8281px |
| drawer | sectionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sectionText | overflow | hidden | visible |
| drawer | sectionText | text-align | left | start |
| drawer | sectionText | box.width | 73 | 70.83 |
| drawer | sub | font-size | 16px | 14px |
| drawer | sub | line-height | 24px | 20px |
| drawer | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sub | translate | 1px | none |
| drawer | sub | box.x | 23 | 22 |
| drawer | subItem | font-size | 16px | 14px |
| drawer | subItem | line-height | 24px | 20px |
| drawer | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | subItem | box.x | 34 | 33 |
| drawer | subButton | padding | 0px 8px | 4px 8px |
| drawer | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | subButton | translate | -1px | none |
| drawer | projectsGroup | font-size | 16px | 14px |
| drawer | projectsGroup | line-height | 24px | 20px |
| drawer | projectsGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| drawer | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | projectButton | text-align | left | start |
| drawer | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | projectIcon | text-align | left | start |
| drawer | projectAction | width | 20px | 24px |
| drawer | projectAction | height | 20px | 24px |
| drawer | projectAction | font-size | 16px | 14px |
| drawer | projectAction | line-height | 24px | 20px |
| drawer | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | projectAction | cursor | default | pointer |
| drawer | projectAction | inset-inline-start | 247px | 243px |
| drawer | projectAction | box.x | 255 | 251 |
| drawer | projectAction | box.y | 402 | 400 |
| drawer | projectAction | box.width | 20 | 24 |
| drawer | projectAction | box.height | 20 | 24 |
| drawer | projectActionIcon | font-size | 16px | 14px |
| drawer | projectActionIcon | line-height | 24px | 20px |
| drawer | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | projectActionIcon | cursor | default | pointer |
| drawer | projectActionIcon | box.x | 257 | 255 |
| drawer | moreButton | padding | 8px | 6px 8px |
| drawer | moreButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | moreButton | cursor | default | pointer |
| drawer | moreButton | text-align | left | start |
| drawer | moreIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | moreIcon | cursor | default | pointer |
| drawer | moreIcon | text-align | left | start |
| drawer | secondaryGroup | font-size | 16px | 14px |
| drawer | secondaryGroup | line-height | 24px | 20px |
| drawer | secondaryGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | secondaryButton | padding | 8px | 6px 8px |
| drawer | secondaryButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | secondaryButton | text-align | left | start |
| drawer | secondaryIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | secondaryIcon | text-align | left | start |
| drawer | secondaryText | width | 45px | 42.0312px |
| drawer | secondaryText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | secondaryText | overflow | hidden | visible |
| drawer | secondaryText | text-align | left | start |
| drawer | secondaryText | box.width | 45 | 42.03 |
| drawer | footer | font-size | 16px | 14px |
| drawer | footer | line-height | 24px | 20px |
| drawer | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | user | padding | 8px | 6px 8px |
| drawer | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | user | cursor | default | pointer |
| drawer | user | text-align | left | start |
| drawer | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | avatar | border-radius | 10px | 9999px |
| drawer | avatar | cursor | default | pointer |
| drawer | avatar | overflow | hidden | visible |
| drawer | avatar | text-align | left | start |
| drawer | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | userText | cursor | default | pointer |
| drawer | userText | text-align | left | start |
| drawer | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | userName | cursor | default | pointer |
| drawer | userName | text-align | left | start |
| drawer | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | userEmail | cursor | default | pointer |
| drawer | userEmail | text-align | left | start |
| drawer | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | userChevron | cursor | default | pointer |
| drawer | userChevron | text-align | left | start |
| drawer | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | insetHeader | padding | 0px | 0px 16px |
| drawer | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTrigger | padding | 0px | 4px 0px |
| drawer | sidebarTrigger | gap | 8px | normal |
| drawer | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | cursor | default | pointer |
| drawer | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTriggerIcon | cursor | default | pointer |
| drawer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawer | breadcrumbList | width | 90px | 87.1719px |
| drawer | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer | breadcrumbList | box.width | 90 | 87.17 |
| drawer | breadcrumbPage | width | 90px | 87.1719px |
| drawer | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | breadcrumbPage | box.width | 90 | 87.17 |
| drawer | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | trigger | width | 20px | 24px |
| drawer | trigger | height | 20px | 24px |
| drawer | trigger | font-size | 16px | 14px |
| drawer | trigger | line-height | 24px | 20px |
| drawer | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | trigger | cursor | default | pointer |
| drawer | trigger | text-align | center | start |
| drawer | trigger | inset-inline-start | 247px | 243px |
| drawer | trigger | box.x | 255 | 251 |
| drawer | trigger | box.y | 242 | 240 |
| drawer | trigger | box.width | 20 | 24 |
| drawer | trigger | box.height | 20 | 24 |
| drawer | openTrigger | width | 20px | 24px |
| drawer | openTrigger | height | 20px | 24px |
| drawer | openTrigger | font-size | 16px | 14px |
| drawer | openTrigger | line-height | 24px | 20px |
| drawer | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | openTrigger | cursor | default | pointer |
| drawer | openTrigger | text-align | center | start |
| drawer | openTrigger | rotate | 90deg | none |
| drawer | openTrigger | inset-inline-start | 247px | 243px |
| drawer | openTrigger | box.x | 255 | 251 |
| drawer | openTrigger | box.y | 110 | 108 |
| drawer | openTrigger | box.width | 20 | 24 |
| drawer | openTrigger | box.height | 20 | 24 |
| drawer | triggerIcon | font-size | 16px | 14px |
| drawer | triggerIcon | line-height | 24px | 20px |
| drawer | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | triggerIcon | cursor | default | pointer |
| drawer | triggerIcon | text-align | center | start |
| drawer | triggerIcon | box.x | 257 | 255 |
| drawer | openTriggerIcon | font-size | 16px | 14px |
| drawer | openTriggerIcon | line-height | 24px | 20px |
| drawer | openTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | openTriggerIcon | cursor | default | pointer |
| drawer | openTriggerIcon | text-align | center | start |
| drawer | openTriggerIcon | rotate | none | 90deg |
| drawer | openTriggerIcon | box.x | 257 | 255 |
| drawerProjectMenu | menu | value | {"x":83,"y":426,"width":192,"height":115} | {"x":83,"y":428,"width":192,"height":103} |
| drawerProjectMenu | topFromTriggerTop | value | 24 | 28 |
| drawerProjectMenu | bottomFromTriggerBottom | value | 119 | 107 |
| drawerProjectMenu | focus | value | div role=menu[dropdown-menu-content] "View ProjectShare ProjectDelete Project" | div role=menu[dropdown-menu-content] "Design Engineering" |
| drawerProjectMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "View Project" | a role=menuitem[dropdown-menu-link-item] "View Project" |
| drawerProjectMenu | afterEscape | value | button[dropdown-menu-trigger] "More" | button[sidebar-menu-action] "More for Design Engineering" |
| drawerProjectMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | sidebar | gap | 16px | 0px |
| drawerProjectMenu | sidebar | font-size | 16px | 14px |
| drawerProjectMenu | sidebar | line-height | 24px | 20px |
| drawerProjectMenu | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | sidebar | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| drawerProjectMenu | sidebar | overflow | visible | auto |
| drawerProjectMenu | inner | shown | no | yes |
| drawerProjectMenu | header | font-size | 16px | 14px |
| drawerProjectMenu | header | line-height | 24px | 20px |
| drawerProjectMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | brand | padding | 8px | 6px 8px |
| drawerProjectMenu | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | brand | text-align | left | start |
| drawerProjectMenu | brandLogo | text-align | left | start |
| drawerProjectMenu | brandLogoIcon | text-align | left | start |
| drawerProjectMenu | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| drawerProjectMenu | brandText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | brandText | text-align | left | start |
| drawerProjectMenu | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | brandName | text-align | left | start |
| drawerProjectMenu | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | brandPlan | text-align | left | start |
| drawerProjectMenu | content | font-size | 16px | 14px |
| drawerProjectMenu | content | line-height | 24px | 20px |
| drawerProjectMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | group | font-size | 16px | 14px |
| drawerProjectMenu | group | line-height | 24px | 20px |
| drawerProjectMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | groupLabel | gap | normal | 8px |
| drawerProjectMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawerProjectMenu | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| drawerProjectMenu | sectionButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | sectionButton | text-align | left | start |
| drawerProjectMenu | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | sectionIcon | text-align | left | start |
| drawerProjectMenu | sectionText | width | 73px | 70.8281px |
| drawerProjectMenu | sectionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | sectionText | overflow | hidden | visible |
| drawerProjectMenu | sectionText | text-align | left | start |
| drawerProjectMenu | sectionText | box.width | 73 | 70.83 |
| drawerProjectMenu | sub | font-size | 16px | 14px |
| drawerProjectMenu | sub | line-height | 24px | 20px |
| drawerProjectMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | sub | translate | 1px | none |
| drawerProjectMenu | sub | box.x | 23 | 22 |
| drawerProjectMenu | subItem | font-size | 16px | 14px |
| drawerProjectMenu | subItem | line-height | 24px | 20px |
| drawerProjectMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | subItem | box.x | 34 | 33 |
| drawerProjectMenu | subButton | padding | 0px 8px | 4px 8px |
| drawerProjectMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | subButton | translate | -1px | none |
| drawerProjectMenu | projectsGroup | font-size | 16px | 14px |
| drawerProjectMenu | projectsGroup | line-height | 24px | 20px |
| drawerProjectMenu | projectsGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| drawerProjectMenu | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | projectButton | text-align | left | start |
| drawerProjectMenu | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | projectIcon | text-align | left | start |
| drawerProjectMenu | projectAction | width | 20px | 24px |
| drawerProjectMenu | projectAction | height | 20px | 24px |
| drawerProjectMenu | projectAction | font-size | 16px | 14px |
| drawerProjectMenu | projectAction | line-height | 24px | 20px |
| drawerProjectMenu | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | projectAction | background-color | rgba(0, 0, 0, 0) | rgb(245, 245, 245) |
| drawerProjectMenu | projectAction | cursor | default | pointer |
| drawerProjectMenu | projectAction | inset-inline-start | 247px | 243px |
| drawerProjectMenu | projectAction | box.x | 255 | 251 |
| drawerProjectMenu | projectAction | box.y | 402 | 400 |
| drawerProjectMenu | projectAction | box.width | 20 | 24 |
| drawerProjectMenu | projectAction | box.height | 20 | 24 |
| drawerProjectMenu | projectActionIcon | font-size | 16px | 14px |
| drawerProjectMenu | projectActionIcon | line-height | 24px | 20px |
| drawerProjectMenu | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | projectActionIcon | cursor | default | pointer |
| drawerProjectMenu | projectActionIcon | box.x | 257 | 255 |
| drawerProjectMenu | moreButton | padding | 8px | 6px 8px |
| drawerProjectMenu | moreButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | moreButton | cursor | default | pointer |
| drawerProjectMenu | moreButton | text-align | left | start |
| drawerProjectMenu | moreIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | moreIcon | cursor | default | pointer |
| drawerProjectMenu | moreIcon | text-align | left | start |
| drawerProjectMenu | secondaryGroup | font-size | 16px | 14px |
| drawerProjectMenu | secondaryGroup | line-height | 24px | 20px |
| drawerProjectMenu | secondaryGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | secondaryButton | padding | 8px | 6px 8px |
| drawerProjectMenu | secondaryButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | secondaryButton | text-align | left | start |
| drawerProjectMenu | secondaryIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | secondaryIcon | text-align | left | start |
| drawerProjectMenu | secondaryText | width | 45px | 42.0312px |
| drawerProjectMenu | secondaryText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | secondaryText | overflow | hidden | visible |
| drawerProjectMenu | secondaryText | text-align | left | start |
| drawerProjectMenu | secondaryText | box.width | 45 | 42.03 |
| drawerProjectMenu | footer | font-size | 16px | 14px |
| drawerProjectMenu | footer | line-height | 24px | 20px |
| drawerProjectMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | user | padding | 8px | 6px 8px |
| drawerProjectMenu | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | user | cursor | default | pointer |
| drawerProjectMenu | user | text-align | left | start |
| drawerProjectMenu | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | avatar | border-radius | 10px | 9999px |
| drawerProjectMenu | avatar | cursor | default | pointer |
| drawerProjectMenu | avatar | overflow | hidden | visible |
| drawerProjectMenu | avatar | text-align | left | start |
| drawerProjectMenu | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | userText | cursor | default | pointer |
| drawerProjectMenu | userText | text-align | left | start |
| drawerProjectMenu | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | userName | cursor | default | pointer |
| drawerProjectMenu | userName | text-align | left | start |
| drawerProjectMenu | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | userEmail | cursor | default | pointer |
| drawerProjectMenu | userEmail | text-align | left | start |
| drawerProjectMenu | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | userChevron | cursor | default | pointer |
| drawerProjectMenu | userChevron | text-align | left | start |
| drawerProjectMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | insetHeader | padding | 0px | 0px 16px |
| drawerProjectMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | sidebarTrigger | padding | 0px | 4px 0px |
| drawerProjectMenu | sidebarTrigger | gap | 8px | normal |
| drawerProjectMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerProjectMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerProjectMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerProjectMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerProjectMenu | sidebarTrigger | cursor | default | pointer |
| drawerProjectMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | sidebarTriggerIcon | cursor | default | pointer |
| drawerProjectMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawerProjectMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerProjectMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawerProjectMenu | breadcrumbList | width | 90px | 87.1719px |
| drawerProjectMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerProjectMenu | breadcrumbList | box.width | 90 | 87.17 |
| drawerProjectMenu | breadcrumbPage | width | 90px | 87.1719px |
| drawerProjectMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | breadcrumbPage | box.width | 90 | 87.17 |
| drawerProjectMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | menu | display | block | flex |
| drawerProjectMenu | menu | height | 115px | 103px |
| drawerProjectMenu | menu | margin | 0px | 4px 0px 5px 5px |
| drawerProjectMenu | menu | font-size | 16px | 14px |
| drawerProjectMenu | menu | line-height | 24px | 20px |
| drawerProjectMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | menu | border-radius | 8px | 10px |
| drawerProjectMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerProjectMenu | menu | inset-inline-start | auto | 0px |
| drawerProjectMenu | menu | position | static | fixed |
| drawerProjectMenu | menu | box.y | 426 | 428 |
| drawerProjectMenu | menu | box.height | 115 | 103 |
| drawerProjectMenu | menuItem | height | 32px | 28px |
| drawerProjectMenu | menuItem | padding | 6px 8px | 4px 6px |
| drawerProjectMenu | menuItem | gap | 8px | 6px |
| drawerProjectMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | menuItem | border-radius | 6px | 8px |
| drawerProjectMenu | menuItem | box.y | 431 | 433 |
| drawerProjectMenu | menuItem | box.height | 32 | 28 |
| drawerProjectMenu | menuItemIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerProjectMenu | menuItemIcon | box.x | 96 | 94 |
| drawerProjectMenu | menuSeparator | font-size | 16px | 14px |
| drawerProjectMenu | menuSeparator | line-height | 24px | 20px |
| drawerProjectMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerProjectMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| drawerProjectMenu | menuSeparator | box.y | 499 | 493 |
| drawerProjectMenu | trigger | width | 20px | 24px |
| drawerProjectMenu | trigger | height | 20px | 24px |
| drawerProjectMenu | trigger | font-size | 16px | 14px |
| drawerProjectMenu | trigger | line-height | 24px | 20px |
| drawerProjectMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | trigger | cursor | default | pointer |
| drawerProjectMenu | trigger | text-align | center | start |
| drawerProjectMenu | trigger | inset-inline-start | 247px | 243px |
| drawerProjectMenu | trigger | box.x | 255 | 251 |
| drawerProjectMenu | trigger | box.y | 242 | 240 |
| drawerProjectMenu | trigger | box.width | 20 | 24 |
| drawerProjectMenu | trigger | box.height | 20 | 24 |
| drawerProjectMenu | openTrigger | width | 20px | 24px |
| drawerProjectMenu | openTrigger | height | 20px | 24px |
| drawerProjectMenu | openTrigger | font-size | 16px | 14px |
| drawerProjectMenu | openTrigger | line-height | 24px | 20px |
| drawerProjectMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | openTrigger | cursor | default | pointer |
| drawerProjectMenu | openTrigger | text-align | center | start |
| drawerProjectMenu | openTrigger | rotate | 90deg | none |
| drawerProjectMenu | openTrigger | inset-inline-start | 247px | 243px |
| drawerProjectMenu | openTrigger | box.x | 255 | 251 |
| drawerProjectMenu | openTrigger | box.y | 110 | 108 |
| drawerProjectMenu | openTrigger | box.width | 20 | 24 |
| drawerProjectMenu | openTrigger | box.height | 20 | 24 |
| drawerProjectMenu | triggerIcon | font-size | 16px | 14px |
| drawerProjectMenu | triggerIcon | line-height | 24px | 20px |
| drawerProjectMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | triggerIcon | cursor | default | pointer |
| drawerProjectMenu | triggerIcon | text-align | center | start |
| drawerProjectMenu | triggerIcon | box.x | 257 | 255 |
| drawerProjectMenu | openTriggerIcon | font-size | 16px | 14px |
| drawerProjectMenu | openTriggerIcon | line-height | 24px | 20px |
| drawerProjectMenu | openTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | openTriggerIcon | cursor | default | pointer |
| drawerProjectMenu | openTriggerIcon | text-align | center | start |
| drawerProjectMenu | openTriggerIcon | rotate | none | 90deg |
| drawerProjectMenu | openTriggerIcon | box.x | 257 | 255 |
| drawerUserMenu | menu | value | {"x":8,"y":542,"width":271,"height":242.5} | {"x":8,"y":561.5,"width":271,"height":222.5} |
| drawerUserMenu | topFromTriggerTop | value | -246 | -226 |
| drawerUserMenu | bottomFromTriggerBottom | value | -51 | -52 |
| drawerUserMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| drawerUserMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| drawerUserMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| drawerUserMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| drawerUserMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| drawerUserMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | sidebar | gap | 16px | 0px |
| drawerUserMenu | sidebar | font-size | 16px | 14px |
| drawerUserMenu | sidebar | line-height | 24px | 20px |
| drawerUserMenu | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | sidebar | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| drawerUserMenu | sidebar | overflow | visible | auto |
| drawerUserMenu | inner | shown | no | yes |
| drawerUserMenu | header | font-size | 16px | 14px |
| drawerUserMenu | header | line-height | 24px | 20px |
| drawerUserMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | brand | padding | 8px | 6px 8px |
| drawerUserMenu | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | brand | text-align | left | start |
| drawerUserMenu | brandLogo | text-align | left | start |
| drawerUserMenu | brandLogoIcon | text-align | left | start |
| drawerUserMenu | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| drawerUserMenu | brandText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | brandText | text-align | left | start |
| drawerUserMenu | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | brandName | text-align | left | start |
| drawerUserMenu | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | brandPlan | text-align | left | start |
| drawerUserMenu | content | font-size | 16px | 14px |
| drawerUserMenu | content | line-height | 24px | 20px |
| drawerUserMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | group | font-size | 16px | 14px |
| drawerUserMenu | group | line-height | 24px | 20px |
| drawerUserMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | groupLabel | gap | normal | 8px |
| drawerUserMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawerUserMenu | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| drawerUserMenu | sectionButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | sectionButton | text-align | left | start |
| drawerUserMenu | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | sectionIcon | text-align | left | start |
| drawerUserMenu | sectionText | width | 73px | 70.8281px |
| drawerUserMenu | sectionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | sectionText | overflow | hidden | visible |
| drawerUserMenu | sectionText | text-align | left | start |
| drawerUserMenu | sectionText | box.width | 73 | 70.83 |
| drawerUserMenu | sub | font-size | 16px | 14px |
| drawerUserMenu | sub | line-height | 24px | 20px |
| drawerUserMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | sub | translate | 1px | none |
| drawerUserMenu | sub | box.x | 23 | 22 |
| drawerUserMenu | subItem | font-size | 16px | 14px |
| drawerUserMenu | subItem | line-height | 24px | 20px |
| drawerUserMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | subItem | box.x | 34 | 33 |
| drawerUserMenu | subButton | padding | 0px 8px | 4px 8px |
| drawerUserMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | subButton | translate | -1px | none |
| drawerUserMenu | projectsGroup | font-size | 16px | 14px |
| drawerUserMenu | projectsGroup | line-height | 24px | 20px |
| drawerUserMenu | projectsGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| drawerUserMenu | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | projectButton | text-align | left | start |
| drawerUserMenu | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | projectIcon | text-align | left | start |
| drawerUserMenu | projectAction | width | 20px | 24px |
| drawerUserMenu | projectAction | height | 20px | 24px |
| drawerUserMenu | projectAction | font-size | 16px | 14px |
| drawerUserMenu | projectAction | line-height | 24px | 20px |
| drawerUserMenu | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | projectAction | cursor | default | pointer |
| drawerUserMenu | projectAction | inset-inline-start | 247px | 243px |
| drawerUserMenu | projectAction | box.x | 255 | 251 |
| drawerUserMenu | projectAction | box.y | 402 | 400 |
| drawerUserMenu | projectAction | box.width | 20 | 24 |
| drawerUserMenu | projectAction | box.height | 20 | 24 |
| drawerUserMenu | projectActionIcon | font-size | 16px | 14px |
| drawerUserMenu | projectActionIcon | line-height | 24px | 20px |
| drawerUserMenu | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | projectActionIcon | cursor | default | pointer |
| drawerUserMenu | projectActionIcon | box.x | 257 | 255 |
| drawerUserMenu | moreButton | padding | 8px | 6px 8px |
| drawerUserMenu | moreButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | moreButton | cursor | default | pointer |
| drawerUserMenu | moreButton | text-align | left | start |
| drawerUserMenu | moreIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | moreIcon | cursor | default | pointer |
| drawerUserMenu | moreIcon | text-align | left | start |
| drawerUserMenu | secondaryGroup | font-size | 16px | 14px |
| drawerUserMenu | secondaryGroup | line-height | 24px | 20px |
| drawerUserMenu | secondaryGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | secondaryButton | padding | 8px | 6px 8px |
| drawerUserMenu | secondaryButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | secondaryButton | text-align | left | start |
| drawerUserMenu | secondaryIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | secondaryIcon | text-align | left | start |
| drawerUserMenu | secondaryText | width | 45px | 42.0312px |
| drawerUserMenu | secondaryText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | secondaryText | overflow | hidden | visible |
| drawerUserMenu | secondaryText | text-align | left | start |
| drawerUserMenu | secondaryText | box.width | 45 | 42.03 |
| drawerUserMenu | footer | font-size | 16px | 14px |
| drawerUserMenu | footer | line-height | 24px | 20px |
| drawerUserMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | user | padding | 8px | 6px 8px |
| drawerUserMenu | user | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | user | cursor | default | pointer |
| drawerUserMenu | user | text-align | left | start |
| drawerUserMenu | avatar | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | avatar | border-radius | 10px | 9999px |
| drawerUserMenu | avatar | cursor | default | pointer |
| drawerUserMenu | avatar | overflow | hidden | visible |
| drawerUserMenu | avatar | text-align | left | start |
| drawerUserMenu | userText | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | userText | cursor | default | pointer |
| drawerUserMenu | userText | text-align | left | start |
| drawerUserMenu | userName | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | userName | cursor | default | pointer |
| drawerUserMenu | userName | text-align | left | start |
| drawerUserMenu | userEmail | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | userEmail | cursor | default | pointer |
| drawerUserMenu | userEmail | text-align | left | start |
| drawerUserMenu | userChevron | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | userChevron | cursor | default | pointer |
| drawerUserMenu | userChevron | text-align | left | start |
| drawerUserMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | insetHeader | padding | 0px | 0px 16px |
| drawerUserMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | sidebarTrigger | padding | 0px | 4px 0px |
| drawerUserMenu | sidebarTrigger | gap | 8px | normal |
| drawerUserMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | cursor | default | pointer |
| drawerUserMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | sidebarTriggerIcon | cursor | default | pointer |
| drawerUserMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawerUserMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerUserMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawerUserMenu | breadcrumbList | width | 90px | 87.1719px |
| drawerUserMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerUserMenu | breadcrumbList | box.width | 90 | 87.17 |
| drawerUserMenu | breadcrumbPage | width | 90px | 87.1719px |
| drawerUserMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | breadcrumbPage | box.width | 90 | 87.17 |
| drawerUserMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | menu | display | block | flex |
| drawerUserMenu | menu | height | 242.5px | 222.5px |
| drawerUserMenu | menu | margin | 0px | 5px 0px 4px 5px |
| drawerUserMenu | menu | font-size | 16px | 14px |
| drawerUserMenu | menu | line-height | 24px | 20px |
| drawerUserMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerUserMenu | menu | inset-inline-start | auto | 0px |
| drawerUserMenu | menu | position | static | fixed |
| drawerUserMenu | menu | box.y | 542 | 561.5 |
| drawerUserMenu | menu | box.height | 242.5 | 222.5 |
| drawerUserMenu | menuLabel | display | block | flex |
| drawerUserMenu | menuLabel | padding | 0px | 6px 4px |
| drawerUserMenu | menuLabel | gap | normal | 8px |
| drawerUserMenu | menuLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | menuLabel | box.y | 547 | 566.5 |
| drawerUserMenu | menuItem | height | 32px | 28px |
| drawerUserMenu | menuItem | padding | 6px 8px | 4px 6px |
| drawerUserMenu | menuItem | gap | 8px | 6px |
| drawerUserMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | menuItem | border-radius | 6px | 8px |
| drawerUserMenu | menuItem | box.y | 601.5 | 621 |
| drawerUserMenu | menuItem | box.height | 32 | 28 |
| drawerUserMenu | menuItemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| drawerUserMenu | menuItemIcon | box.x | 21 | 19 |
| drawerUserMenu | menuItemIcon | box.y | 609.5 | 627 |
| drawerUserMenu | menuSeparator | font-size | 16px | 14px |
| drawerUserMenu | menuSeparator | line-height | 24px | 20px |
| drawerUserMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerUserMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| drawerUserMenu | menuSeparator | box.y | 596.5 | 616 |
| drawerUserMenu | menuAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | menuAvatar | border-radius | 10px | 9999px |
| drawerUserMenu | menuAvatar | overflow | hidden | visible |
| drawerUserMenu | menuAvatar | text-align | left | start |
| drawerUserMenu | menuAvatar | box.y | 553.75 | 573.25 |
| drawerUserMenu | trigger | width | 20px | 24px |
| drawerUserMenu | trigger | height | 20px | 24px |
| drawerUserMenu | trigger | font-size | 16px | 14px |
| drawerUserMenu | trigger | line-height | 24px | 20px |
| drawerUserMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | trigger | cursor | default | pointer |
| drawerUserMenu | trigger | text-align | center | start |
| drawerUserMenu | trigger | inset-inline-start | 247px | 243px |
| drawerUserMenu | trigger | box.x | 255 | 251 |
| drawerUserMenu | trigger | box.y | 242 | 240 |
| drawerUserMenu | trigger | box.width | 20 | 24 |
| drawerUserMenu | trigger | box.height | 20 | 24 |
| drawerUserMenu | openTrigger | width | 20px | 24px |
| drawerUserMenu | openTrigger | height | 20px | 24px |
| drawerUserMenu | openTrigger | font-size | 16px | 14px |
| drawerUserMenu | openTrigger | line-height | 24px | 20px |
| drawerUserMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | openTrigger | cursor | default | pointer |
| drawerUserMenu | openTrigger | text-align | center | start |
| drawerUserMenu | openTrigger | rotate | 90deg | none |
| drawerUserMenu | openTrigger | inset-inline-start | 247px | 243px |
| drawerUserMenu | openTrigger | box.x | 255 | 251 |
| drawerUserMenu | openTrigger | box.y | 110 | 108 |
| drawerUserMenu | openTrigger | box.width | 20 | 24 |
| drawerUserMenu | openTrigger | box.height | 20 | 24 |
| drawerUserMenu | triggerIcon | font-size | 16px | 14px |
| drawerUserMenu | triggerIcon | line-height | 24px | 20px |
| drawerUserMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | triggerIcon | cursor | default | pointer |
| drawerUserMenu | triggerIcon | text-align | center | start |
| drawerUserMenu | triggerIcon | box.x | 257 | 255 |
| drawerUserMenu | openTriggerIcon | font-size | 16px | 14px |
| drawerUserMenu | openTriggerIcon | line-height | 24px | 20px |
| drawerUserMenu | openTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | openTriggerIcon | cursor | default | pointer |
| drawerUserMenu | openTriggerIcon | text-align | center | start |
| drawerUserMenu | openTriggerIcon | rotate | none | 90deg |
| drawerUserMenu | openTriggerIcon | box.x | 257 | 255 |

## standalone-phone-dark

Focus order by name, the same on both: Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block.

Drawer focus order by name differs. shadcn: History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering. RemixCN: Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings.

Same on both: frameShown, frameWidth, frameInnerWidth, sections, drawerStillOpen, drawerCloseFrom, drawerClosed, drawerProjectMenuHover, scrolled, drawerHelpShotFocus.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \""] |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[collapsible-trigger] \"Toggle\""} | {"tag":"dialog","role":null,"modal":null,"name":"c211-title","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"a[sidebar-menu-button] \"Acme IncEnterprise\""} |
| behavior | drawerFocusOrder | value | ["a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\""] | ["a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\""] |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerScroll | value | {"start":{"pageScrollY":0,"contentScrollTop":0,"contentOverflows":false},"frame":null,"overDrawer":{"point":{"x":144,"y":300},"pageHit":"a[sidebar-menu-button]","frameHit":"a in sidebar-menu-button","received":["sidebar-menu-button"],"pageScrollY":0,"contentScrollTop":0,"contentOverflows":false},"overBackdrop":{"point":{"x":318,"y":300},"pageHit":"div[sheet-overlay]","frameHit":"div in sheet-overlay","received":["sheet-overlay"],"pageScrollY":0,"contentScrollTop":0,"contentOverflows":false},"drawerStillOpen":1,"escapeAfterWheelCloses":false} | {"start":{"pageScrollY":0,"contentScrollTop":0,"contentOverflows":false},"frame":null,"overDrawer":{"point":{"x":144,"y":300},"pageHit":"a[sidebar-menu-button]","frameHit":"a in sidebar-menu-button","received":["sidebar-menu-button"],"pageScrollY":0,"contentScrollTop":0,"contentOverflows":false},"overBackdrop":{"point":{"x":318,"y":300},"pageHit":"dialog[sidebar]","frameHit":"dialog in sidebar","received":["sidebar"],"pageScrollY":0,"contentScrollTop":0,"contentOverflows":false},"drawerStillOpen":1,"escapeAfterWheelCloses":true} |
| behavior | drawerProjectMenuKeyboard | value | {"triggerFocus":"button[dropdown-menu-trigger] \"More\"","motion":{"changedFrames":10,"firstChangeMs":60,"lastChangeMs":184,"animatedMs":124,"samples":[{"t":1,"value":"menu: none"},{"t":60,"value":"menu: 93,418 182×109 opacity=0 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, 0, -8, 0, 1) scale=none translate=none"},{"t":68,"value":"menu: 89,421 186×111 opacity=0.347049 transform=matrix3d(0.967352, 0, 0, 0, 0, 0.967352, 0, 0, 0, 0, 0.967352, 0, 0, -5.22361, 0, 1) scale=none translate=none"},{"t":101,"value":"menu: 84,425 191×114 opacity=0.852641 transform=matrix3d(0.992632, 0, 0, 0, 0, 0.992632, 0, 0, 0, 0, 0.992632, 0, 0, -1.17887, 0, 1) scale=none translate=none"},{"t":151,"value":"menu: 83,426 192×115 opacity=0.99299 transform=matrix3d(0.999649, 0, 0, 0, 0, 0.999649, 0, 0, 0, 0, 0.999649, 0, 0, -0.0560834, 0, 1) scale=none translate=none"},{"t":184,"value":"menu: 83,426 192×115 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"enter","animation-duration":"0.15s","animation-timing-function":"ease"},"afterEnter":"div role=menuitem[dropdown-menu-item] \"View Project\"","afterArrowDown":"div role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"div role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":11,"firstChangeMs":14,"lastChangeMs":175,"animatedMs":161,"samples":[{"t":1,"value":"menu: 83,426 192×115 opacity=1 transform=none scale=none"},{"t":14,"value":"menu: 83,426 192×115 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) scale=none"},{"t":41,"value":"menu: 86,426 189×113 opacity=0.654471 transform=matrix3d(0.982724, 0, 0, 0, 0, 0.982724, 0, 0, 0, 0, 0.982724, 0, 0, 0, 0, 1) scale=none"},{"t":92,"value":"menu: 91,426 184×110 opacity=0.147897 transform=matrix3d(0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 1) scale=none"},{"t":141,"value":"menu: 93,426 182×109 opacity=0.0071868 transform=matrix3d(0.950359, 0, 0, 0, 0, 0.950359, 0, 0, 0, 0, 0.950359, 0, 0, 0, 0, 1) scale=none"},{"t":175,"value":"menu: none"}]},"afterEscape":"button[dropdown-menu-trigger] \"More\"","closed":true} | {"triggerFocus":"button[sidebar-menu-action] \"More for Design Engineering\"","motion":{"changedFrames":5,"firstChangeMs":54,"lastChangeMs":132,"animatedMs":78,"samples":[{"t":26,"value":"menu: 83,428 192×103 opacity=0 transform=none scale=none translate=none"},{"t":54,"value":"menu: 83,428 192×103 opacity=0.44204 transform=none scale=none translate=none"},{"t":77,"value":"menu: 83,428 192×103 opacity=0.684629 transform=none scale=none translate=none"},{"t":96,"value":"menu: 83,428 192×103 opacity=0.93418 transform=none scale=none translate=none"},{"t":115,"value":"menu: 83,428 192×103 opacity=0.984733 transform=none scale=none translate=none"},{"t":132,"value":"menu: 83,428 192×103 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"a role=menuitem[dropdown-menu-link-item] \"View Project\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":1,"firstChangeMs":16,"lastChangeMs":16,"animatedMs":0,"samples":[{"t":1,"value":"menu: 83,428 192×103 opacity=1 transform=none scale=none"},{"t":16,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-action] \"More for Design Engineering\"","closed":true} |
| behavior | drawerUserMenuKeyboard | value | {"triggerFocus":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","motion":{"changedFrames":10,"firstChangeMs":39,"lastChangeMs":192,"animatedMs":153,"samples":[{"t":32,"value":"menu: 22,562 257×230 opacity=0 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, 0, 8, 0, 1) scale=none translate=none"},{"t":39,"value":"menu: 20,560 259×232 opacity=0.112645 transform=matrix3d(0.955632, 0, 0, 0, 0, 0.955632, 0, 0, 0, 0, 0.955632, 0, 0, 7.09884, 0, 1) scale=none translate=none"},{"t":56,"value":"menu: 17,555 262×235 opacity=0.345043 transform=matrix3d(0.967252, 0, 0, 0, 0, 0.967252, 0, 0, 0, 0, 0.967252, 0, 0, 5.23966, 0, 1) scale=none translate=none"},{"t":106,"value":"menu: 10,545 269×241 opacity=0.851931 transform=matrix3d(0.992597, 0, 0, 0, 0, 0.992597, 0, 0, 0, 0, 0.992597, 0, 0, 1.18455, 0, 1) scale=none translate=none"},{"t":156,"value":"menu: 8,542 271×242 opacity=0.992873 transform=matrix3d(0.999644, 0, 0, 0, 0, 0.999644, 0, 0, 0, 0, 0.999644, 0, 0, 0.0570126, 0, 1) scale=none translate=none"},{"t":192,"value":"menu: 8,542 271×243 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"enter","animation-duration":"0.15s","animation-timing-function":"ease"},"afterEnter":"div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"div role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"div role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":11,"firstChangeMs":12,"lastChangeMs":176,"animatedMs":164,"samples":[{"t":1,"value":"menu: 8,542 271×243 opacity=1 transform=none scale=none"},{"t":12,"value":"menu: 8,542 271×243 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) scale=none"},{"t":43,"value":"menu: 13,546 266×238 opacity=0.652951 transform=matrix3d(0.982648, 0, 0, 0, 0, 0.982648, 0, 0, 0, 0, 0.982648, 0, 0, 0, 0, 1) scale=none"},{"t":93,"value":"menu: 20,552 259×232 opacity=0.147359 transform=matrix3d(0.957368, 0, 0, 0, 0, 0.957368, 0, 0, 0, 0, 0.957368, 0, 0, 0, 0, 1) scale=none"},{"t":142,"value":"menu: 21,554 258×230 opacity=0.00701043 transform=matrix3d(0.950351, 0, 0, 0, 0, 0.950351, 0, 0, 0, 0, 0.950351, 0, 0, 0, 0, 1) scale=none"},{"t":176,"value":"menu: none"}]},"afterEscape":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","closed":true} | {"triggerFocus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","motion":{"changedFrames":6,"firstChangeMs":40,"lastChangeMs":122,"animatedMs":82,"samples":[{"t":16,"value":"menu: 10,774 271×223 opacity=0 transform=none scale=none translate=none"},{"t":40,"value":"menu: 8,562 271×223 opacity=0.441671 transform=none scale=none translate=none"},{"t":55,"value":"menu: 8,562 271×223 opacity=0.684399 transform=none scale=none translate=none"},{"t":71,"value":"menu: 8,562 271×223 opacity=0.839049 transform=none scale=none translate=none"},{"t":89,"value":"menu: 8,562 271×223 opacity=0.934095 transform=none scale=none translate=none"},{"t":105,"value":"menu: 8,562 271×223 opacity=0.984504 transform=none scale=none translate=none"},{"t":122,"value":"menu: 8,562 271×223 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":1,"firstChangeMs":8,"lastChangeMs":8,"animatedMs":0,"samples":[{"t":2,"value":"menu: 8,562 271×223 opacity=1 transform=none scale=none"},{"t":8,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","closed":true} |
| behavior | drawerOpenMotion | value | {"changedFrames":26,"firstChangeMs":146,"lastChangeMs":549,"animatedMs":403,"samples":[{"t":15,"value":"drawer: none \| overlay: none \| backdrop: none"},{"t":146,"value":"drawer: -288,0 288×844 opacity=1 transform=matrix(1, 0, 0, 1, -288, 0) translate=none background-color=lab(7.78201 -0.0000149012 0) \| overlay: 0,0 390×844 opacity=0 transform=matrix(1, 0, 0, 1, 0, 0) translate=none background-color=oklab(0 0 0 / 0.5) \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"},{"t":214,"value":"drawer: -156,0 288×844 opacity=1 transform=matrix(1, 0, 0, 1, -156.261, 0) translate=none background-color=lab(7.78201 -0.0000149012 0) \| overlay: 0,0 390×844 opacity=1 transform=none translate=none background-color=oklab(0 0 0 / 0.5) \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"},{"t":331,"value":"drawer: -44,0 288×844 opacity=1 transform=matrix(1, 0, 0, 1, -43.9036, 0) translate=none background-color=lab(7.78201 -0.0000149012 0) \| overlay: 0,0 390×844 opacity=1 transform=none translate=none background-color=oklab(0 0 0 / 0.5) \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"},{"t":448,"value":"drawer: -7,0 288×844 opacity=1 transform=matrix(1, 0, 0, 1, -7.13859, 0) translate=none background-color=lab(7.78201 -0.0000149012 0) \| overlay: 0,0 390×844 opacity=1 transform=none translate=none background-color=oklab(0 0 0 / 0.5) \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"},{"t":549,"value":"drawer: 0,0 288×844 opacity=1 transform=none translate=none background-color=lab(7.78201 -0.0000149012 0) \| overlay: 0,0 390×844 opacity=1 transform=none translate=none background-color=oklab(0 0 0 / 0.5) \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"}]} | {"changedFrames":9,"firstChangeMs":99,"lastChangeMs":326,"animatedMs":227,"samples":[{"t":7,"value":"drawer: none \| overlay: none \| backdrop: none"},{"t":99,"value":"drawer: -40,0 288×844 opacity=0 transform=none translate=-40px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=0 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":142,"value":"drawer: -39,0 288×844 opacity=0.0171563 transform=none translate=-39.3137px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=0.440637 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":226,"value":"drawer: -9,0 288×844 opacity=0.775669 transform=none translate=-8.97326px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":274,"value":"drawer: -2,0 288×844 opacity=0.959215 transform=none translate=-1.63139px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":326,"value":"drawer: 0,0 288×844 opacity=1 transform=none translate=none background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"}]} |
| behavior | drawerMotion | value | {"transition-property":"color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to, opacity, box-shadow, transform, translate, scale, rotate, filter, -webkit-backdrop-filter, backdrop-filter, display, content-visibility, overlay, pointer-events","transition-duration":"0.5s","transition-timing-function":"cubic-bezier(0.4, 0, 0.2, 1)","animation-name":"enter","animation-duration":"0.5s","animation-timing-function":"cubic-bezier(0.4, 0, 0.2, 1)"} | {"transition-property":"opacity, translate, display, overlay","transition-duration":"0.2s","transition-timing-function":"cubic-bezier(0.4, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"} |
| behavior | drawerCloseMotion | value | {"changedFrames":19,"firstChangeMs":35,"lastChangeMs":331,"animatedMs":296,"samples":[{"t":17,"value":"drawer: 0,0 288×844 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) translate=none background-color=lab(7.78201 -0.0000149012 0) \| overlay: 0,0 390×844 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) translate=none background-color=oklab(0 0 0 / 0.5) \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"},{"t":35,"value":"drawer: -2,0 288×844 opacity=1 transform=matrix(1, 0, 0, 1, -2.05895, 0) translate=none background-color=lab(7.78201 -0.0000149012 0) \| overlay: 0,0 390×844 opacity=0.888111 transform=matrix(1, 0, 0, 1, 0, 0) translate=none background-color=oklab(0 0 0 / 0.5) \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"},{"t":98,"value":"drawer: -88,0 288×844 opacity=1 transform=matrix(1, 0, 0, 1, -88.1163, 0) translate=none background-color=lab(7.78201 -0.0000149012 0) \| overlay: 0,0 390×844 opacity=0.148436 transform=matrix(1, 0, 0, 1, 0, 0) translate=none background-color=oklab(0 0 0 / 0.5) \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"},{"t":196,"value":"drawer: -241,0 288×844 opacity=1 transform=matrix(1, 0, 0, 1, -241.032, 0) translate=none background-color=lab(7.78201 -0.0000149012 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"},{"t":266,"value":"drawer: -283,0 288×844 opacity=1 transform=matrix(1, 0, 0, 1, -283.207, 0) translate=none background-color=lab(7.78201 -0.0000149012 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=rgba(0, 0, 0, 0)"},{"t":331,"value":"drawer: none \| overlay: none \| backdrop: none"}]} | {"changedFrames":12,"firstChangeMs":38,"lastChangeMs":239,"animatedMs":201,"samples":[{"t":28,"value":"drawer: 0,0 288×844 opacity=1 transform=none translate=0px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":38,"value":"drawer: -1,0 288×844 opacity=0.982794 transform=none translate=-0.688244px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=0.558956 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":74,"value":"drawer: -9,0 288×844 opacity=0.764143 transform=none translate=-9.4343px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=0.161199 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":134,"value":"drawer: -31,0 288×844 opacity=0.224193 transform=none translate=-31.0323px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=0 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":189,"value":"drawer: -39,0 288×844 opacity=0.0166711 transform=none translate=-39.3332px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=0 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":239,"value":"drawer: none \| overlay: none \| backdrop: none"}]} |
| behavior | drawerKeyboardStart | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerToggleFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | drawerKeyboardEnter | value | ["Toggle: open","Toggle: closed","Toggle: open","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: open","Settings pages: closed"] |
| behavior | drawerKeyboardSpace | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerPointer | value | ["Toggle: open","Toggle: open","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: open","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerPointerBack | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerHelpFocus | value | {"focused":true,"inView":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","height":"28px","font-size":"12px"} | {"focused":true,"inView":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","height":"28px","font-size":"12px"} |
| behavior | drawerHelpOrder | value | ["a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | insetHeader | padding | 0px | 0px 16px |
| rest | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | breadcrumbList | width | 90px | 87.1719px |
| rest | breadcrumbList | box.width | 90 | 87.17 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebar | gap | 16px | 0px |
| drawer | sidebar | font-size | 16px | 14px |
| drawer | sidebar | line-height | 24px | 20px |
| drawer | sidebar | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| drawer | sidebar | overflow | visible | auto |
| drawer | inner | shown | no | yes |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | brand | padding | 8px | 6px 8px |
| drawer | brand | text-align | left | start |
| drawer | brandLogo | text-align | left | start |
| drawer | brandLogoIcon | text-align | left | start |
| drawer | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| drawer | brandText | text-align | left | start |
| drawer | brandName | text-align | left | start |
| drawer | brandPlan | text-align | left | start |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | groupLabel | gap | normal | 8px |
| drawer | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| drawer | sectionButton | text-align | left | start |
| drawer | sectionIcon | text-align | left | start |
| drawer | sectionText | width | 73px | 70.8281px |
| drawer | sectionText | overflow | hidden | visible |
| drawer | sectionText | text-align | left | start |
| drawer | sectionText | box.width | 73 | 70.83 |
| drawer | sub | font-size | 16px | 14px |
| drawer | sub | line-height | 24px | 20px |
| drawer | sub | translate | 1px | none |
| drawer | sub | box.x | 23 | 22 |
| drawer | subItem | font-size | 16px | 14px |
| drawer | subItem | line-height | 24px | 20px |
| drawer | subItem | box.x | 34 | 33 |
| drawer | subButton | padding | 0px 8px | 4px 8px |
| drawer | subButton | translate | -1px | none |
| drawer | projectsGroup | font-size | 16px | 14px |
| drawer | projectsGroup | line-height | 24px | 20px |
| drawer | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| drawer | projectButton | text-align | left | start |
| drawer | projectIcon | text-align | left | start |
| drawer | projectAction | width | 20px | 24px |
| drawer | projectAction | height | 20px | 24px |
| drawer | projectAction | font-size | 16px | 14px |
| drawer | projectAction | line-height | 24px | 20px |
| drawer | projectAction | cursor | default | pointer |
| drawer | projectAction | inset-inline-start | 247px | 243px |
| drawer | projectAction | box.x | 255 | 251 |
| drawer | projectAction | box.y | 402 | 400 |
| drawer | projectAction | box.width | 20 | 24 |
| drawer | projectAction | box.height | 20 | 24 |
| drawer | projectActionIcon | font-size | 16px | 14px |
| drawer | projectActionIcon | line-height | 24px | 20px |
| drawer | projectActionIcon | cursor | default | pointer |
| drawer | projectActionIcon | box.x | 257 | 255 |
| drawer | moreButton | padding | 8px | 6px 8px |
| drawer | moreButton | cursor | default | pointer |
| drawer | moreButton | text-align | left | start |
| drawer | moreIcon | cursor | default | pointer |
| drawer | moreIcon | text-align | left | start |
| drawer | secondaryGroup | font-size | 16px | 14px |
| drawer | secondaryGroup | line-height | 24px | 20px |
| drawer | secondaryButton | padding | 8px | 6px 8px |
| drawer | secondaryButton | text-align | left | start |
| drawer | secondaryIcon | text-align | left | start |
| drawer | secondaryText | width | 45px | 42.0312px |
| drawer | secondaryText | overflow | hidden | visible |
| drawer | secondaryText | text-align | left | start |
| drawer | secondaryText | box.width | 45 | 42.03 |
| drawer | footer | font-size | 16px | 14px |
| drawer | footer | line-height | 24px | 20px |
| drawer | user | padding | 8px | 6px 8px |
| drawer | user | cursor | default | pointer |
| drawer | user | text-align | left | start |
| drawer | avatar | border-radius | 10px | 9999px |
| drawer | avatar | cursor | default | pointer |
| drawer | avatar | overflow | hidden | visible |
| drawer | avatar | text-align | left | start |
| drawer | userText | cursor | default | pointer |
| drawer | userText | text-align | left | start |
| drawer | userName | cursor | default | pointer |
| drawer | userName | text-align | left | start |
| drawer | userEmail | cursor | default | pointer |
| drawer | userEmail | text-align | left | start |
| drawer | userChevron | cursor | default | pointer |
| drawer | userChevron | text-align | left | start |
| drawer | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | insetHeader | padding | 0px | 0px 16px |
| drawer | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTrigger | padding | 0px | 4px 0px |
| drawer | sidebarTrigger | gap | 8px | normal |
| drawer | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | cursor | default | pointer |
| drawer | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTriggerIcon | cursor | default | pointer |
| drawer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawer | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawer | breadcrumbList | width | 90px | 87.1719px |
| drawer | breadcrumbList | box.width | 90 | 87.17 |
| drawer | breadcrumbPage | width | 90px | 87.1719px |
| drawer | breadcrumbPage | box.width | 90 | 87.17 |
| drawer | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | trigger | width | 20px | 24px |
| drawer | trigger | height | 20px | 24px |
| drawer | trigger | font-size | 16px | 14px |
| drawer | trigger | line-height | 24px | 20px |
| drawer | trigger | cursor | default | pointer |
| drawer | trigger | text-align | center | start |
| drawer | trigger | inset-inline-start | 247px | 243px |
| drawer | trigger | box.x | 255 | 251 |
| drawer | trigger | box.y | 242 | 240 |
| drawer | trigger | box.width | 20 | 24 |
| drawer | trigger | box.height | 20 | 24 |
| drawer | openTrigger | width | 20px | 24px |
| drawer | openTrigger | height | 20px | 24px |
| drawer | openTrigger | font-size | 16px | 14px |
| drawer | openTrigger | line-height | 24px | 20px |
| drawer | openTrigger | cursor | default | pointer |
| drawer | openTrigger | text-align | center | start |
| drawer | openTrigger | rotate | 90deg | none |
| drawer | openTrigger | inset-inline-start | 247px | 243px |
| drawer | openTrigger | box.x | 255 | 251 |
| drawer | openTrigger | box.y | 110 | 108 |
| drawer | openTrigger | box.width | 20 | 24 |
| drawer | openTrigger | box.height | 20 | 24 |
| drawer | triggerIcon | font-size | 16px | 14px |
| drawer | triggerIcon | line-height | 24px | 20px |
| drawer | triggerIcon | cursor | default | pointer |
| drawer | triggerIcon | text-align | center | start |
| drawer | triggerIcon | box.x | 257 | 255 |
| drawer | openTriggerIcon | font-size | 16px | 14px |
| drawer | openTriggerIcon | line-height | 24px | 20px |
| drawer | openTriggerIcon | cursor | default | pointer |
| drawer | openTriggerIcon | text-align | center | start |
| drawer | openTriggerIcon | rotate | none | 90deg |
| drawer | openTriggerIcon | box.x | 257 | 255 |
| drawerProjectMenu | menu | value | {"x":83,"y":426,"width":192,"height":115} | {"x":83,"y":428,"width":192,"height":103} |
| drawerProjectMenu | topFromTriggerTop | value | 24 | 28 |
| drawerProjectMenu | bottomFromTriggerBottom | value | 119 | 107 |
| drawerProjectMenu | focus | value | div role=menu[dropdown-menu-content] "View ProjectShare ProjectDelete Project" | div role=menu[dropdown-menu-content] "Design Engineering" |
| drawerProjectMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "View Project" | a role=menuitem[dropdown-menu-link-item] "View Project" |
| drawerProjectMenu | afterEscape | value | button[dropdown-menu-trigger] "More" | button[sidebar-menu-action] "More for Design Engineering" |
| drawerProjectMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerProjectMenu | sidebar | gap | 16px | 0px |
| drawerProjectMenu | sidebar | font-size | 16px | 14px |
| drawerProjectMenu | sidebar | line-height | 24px | 20px |
| drawerProjectMenu | sidebar | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| drawerProjectMenu | sidebar | overflow | visible | auto |
| drawerProjectMenu | inner | shown | no | yes |
| drawerProjectMenu | header | font-size | 16px | 14px |
| drawerProjectMenu | header | line-height | 24px | 20px |
| drawerProjectMenu | brand | padding | 8px | 6px 8px |
| drawerProjectMenu | brand | text-align | left | start |
| drawerProjectMenu | brandLogo | text-align | left | start |
| drawerProjectMenu | brandLogoIcon | text-align | left | start |
| drawerProjectMenu | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| drawerProjectMenu | brandText | text-align | left | start |
| drawerProjectMenu | brandName | text-align | left | start |
| drawerProjectMenu | brandPlan | text-align | left | start |
| drawerProjectMenu | content | font-size | 16px | 14px |
| drawerProjectMenu | content | line-height | 24px | 20px |
| drawerProjectMenu | group | font-size | 16px | 14px |
| drawerProjectMenu | group | line-height | 24px | 20px |
| drawerProjectMenu | groupLabel | gap | normal | 8px |
| drawerProjectMenu | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| drawerProjectMenu | sectionButton | text-align | left | start |
| drawerProjectMenu | sectionIcon | text-align | left | start |
| drawerProjectMenu | sectionText | width | 73px | 70.8281px |
| drawerProjectMenu | sectionText | overflow | hidden | visible |
| drawerProjectMenu | sectionText | text-align | left | start |
| drawerProjectMenu | sectionText | box.width | 73 | 70.83 |
| drawerProjectMenu | sub | font-size | 16px | 14px |
| drawerProjectMenu | sub | line-height | 24px | 20px |
| drawerProjectMenu | sub | translate | 1px | none |
| drawerProjectMenu | sub | box.x | 23 | 22 |
| drawerProjectMenu | subItem | font-size | 16px | 14px |
| drawerProjectMenu | subItem | line-height | 24px | 20px |
| drawerProjectMenu | subItem | box.x | 34 | 33 |
| drawerProjectMenu | subButton | padding | 0px 8px | 4px 8px |
| drawerProjectMenu | subButton | translate | -1px | none |
| drawerProjectMenu | projectsGroup | font-size | 16px | 14px |
| drawerProjectMenu | projectsGroup | line-height | 24px | 20px |
| drawerProjectMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| drawerProjectMenu | projectButton | text-align | left | start |
| drawerProjectMenu | projectIcon | text-align | left | start |
| drawerProjectMenu | projectAction | width | 20px | 24px |
| drawerProjectMenu | projectAction | height | 20px | 24px |
| drawerProjectMenu | projectAction | font-size | 16px | 14px |
| drawerProjectMenu | projectAction | line-height | 24px | 20px |
| drawerProjectMenu | projectAction | background-color | rgba(0, 0, 0, 0) | rgb(38, 38, 38) |
| drawerProjectMenu | projectAction | cursor | default | pointer |
| drawerProjectMenu | projectAction | inset-inline-start | 247px | 243px |
| drawerProjectMenu | projectAction | box.x | 255 | 251 |
| drawerProjectMenu | projectAction | box.y | 402 | 400 |
| drawerProjectMenu | projectAction | box.width | 20 | 24 |
| drawerProjectMenu | projectAction | box.height | 20 | 24 |
| drawerProjectMenu | projectActionIcon | font-size | 16px | 14px |
| drawerProjectMenu | projectActionIcon | line-height | 24px | 20px |
| drawerProjectMenu | projectActionIcon | cursor | default | pointer |
| drawerProjectMenu | projectActionIcon | box.x | 257 | 255 |
| drawerProjectMenu | moreButton | padding | 8px | 6px 8px |
| drawerProjectMenu | moreButton | cursor | default | pointer |
| drawerProjectMenu | moreButton | text-align | left | start |
| drawerProjectMenu | moreIcon | cursor | default | pointer |
| drawerProjectMenu | moreIcon | text-align | left | start |
| drawerProjectMenu | secondaryGroup | font-size | 16px | 14px |
| drawerProjectMenu | secondaryGroup | line-height | 24px | 20px |
| drawerProjectMenu | secondaryButton | padding | 8px | 6px 8px |
| drawerProjectMenu | secondaryButton | text-align | left | start |
| drawerProjectMenu | secondaryIcon | text-align | left | start |
| drawerProjectMenu | secondaryText | width | 45px | 42.0312px |
| drawerProjectMenu | secondaryText | overflow | hidden | visible |
| drawerProjectMenu | secondaryText | text-align | left | start |
| drawerProjectMenu | secondaryText | box.width | 45 | 42.03 |
| drawerProjectMenu | footer | font-size | 16px | 14px |
| drawerProjectMenu | footer | line-height | 24px | 20px |
| drawerProjectMenu | user | padding | 8px | 6px 8px |
| drawerProjectMenu | user | cursor | default | pointer |
| drawerProjectMenu | user | text-align | left | start |
| drawerProjectMenu | avatar | border-radius | 10px | 9999px |
| drawerProjectMenu | avatar | cursor | default | pointer |
| drawerProjectMenu | avatar | overflow | hidden | visible |
| drawerProjectMenu | avatar | text-align | left | start |
| drawerProjectMenu | userText | cursor | default | pointer |
| drawerProjectMenu | userText | text-align | left | start |
| drawerProjectMenu | userName | cursor | default | pointer |
| drawerProjectMenu | userName | text-align | left | start |
| drawerProjectMenu | userEmail | cursor | default | pointer |
| drawerProjectMenu | userEmail | text-align | left | start |
| drawerProjectMenu | userChevron | cursor | default | pointer |
| drawerProjectMenu | userChevron | text-align | left | start |
| drawerProjectMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerProjectMenu | insetHeader | padding | 0px | 0px 16px |
| drawerProjectMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerProjectMenu | sidebarTrigger | padding | 0px | 4px 0px |
| drawerProjectMenu | sidebarTrigger | gap | 8px | normal |
| drawerProjectMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerProjectMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerProjectMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerProjectMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerProjectMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerProjectMenu | sidebarTrigger | cursor | default | pointer |
| drawerProjectMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerProjectMenu | sidebarTriggerIcon | cursor | default | pointer |
| drawerProjectMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawerProjectMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerProjectMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerProjectMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerProjectMenu | breadcrumbList | width | 90px | 87.1719px |
| drawerProjectMenu | breadcrumbList | box.width | 90 | 87.17 |
| drawerProjectMenu | breadcrumbPage | width | 90px | 87.1719px |
| drawerProjectMenu | breadcrumbPage | box.width | 90 | 87.17 |
| drawerProjectMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerProjectMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerProjectMenu | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerProjectMenu | menu | display | block | flex |
| drawerProjectMenu | menu | height | 115px | 103px |
| drawerProjectMenu | menu | margin | 0px | 4px 0px 5px 5px |
| drawerProjectMenu | menu | font-size | 16px | 14px |
| drawerProjectMenu | menu | line-height | 24px | 20px |
| drawerProjectMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | menu | border-radius | 8px | 10px |
| drawerProjectMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerProjectMenu | menu | inset-inline-start | auto | 0px |
| drawerProjectMenu | menu | position | static | fixed |
| drawerProjectMenu | menu | box.y | 426 | 428 |
| drawerProjectMenu | menu | box.height | 115 | 103 |
| drawerProjectMenu | menuItem | height | 32px | 28px |
| drawerProjectMenu | menuItem | padding | 6px 8px | 4px 6px |
| drawerProjectMenu | menuItem | gap | 8px | 6px |
| drawerProjectMenu | menuItem | border-radius | 6px | 8px |
| drawerProjectMenu | menuItem | box.y | 431 | 433 |
| drawerProjectMenu | menuItem | box.height | 32 | 28 |
| drawerProjectMenu | menuItemIcon | box.x | 96 | 94 |
| drawerProjectMenu | menuSeparator | font-size | 16px | 14px |
| drawerProjectMenu | menuSeparator | line-height | 24px | 20px |
| drawerProjectMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerProjectMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerProjectMenu | menuSeparator | box.y | 499 | 493 |
| drawerProjectMenu | trigger | width | 20px | 24px |
| drawerProjectMenu | trigger | height | 20px | 24px |
| drawerProjectMenu | trigger | font-size | 16px | 14px |
| drawerProjectMenu | trigger | line-height | 24px | 20px |
| drawerProjectMenu | trigger | cursor | default | pointer |
| drawerProjectMenu | trigger | text-align | center | start |
| drawerProjectMenu | trigger | inset-inline-start | 247px | 243px |
| drawerProjectMenu | trigger | box.x | 255 | 251 |
| drawerProjectMenu | trigger | box.y | 242 | 240 |
| drawerProjectMenu | trigger | box.width | 20 | 24 |
| drawerProjectMenu | trigger | box.height | 20 | 24 |
| drawerProjectMenu | openTrigger | width | 20px | 24px |
| drawerProjectMenu | openTrigger | height | 20px | 24px |
| drawerProjectMenu | openTrigger | font-size | 16px | 14px |
| drawerProjectMenu | openTrigger | line-height | 24px | 20px |
| drawerProjectMenu | openTrigger | cursor | default | pointer |
| drawerProjectMenu | openTrigger | text-align | center | start |
| drawerProjectMenu | openTrigger | rotate | 90deg | none |
| drawerProjectMenu | openTrigger | inset-inline-start | 247px | 243px |
| drawerProjectMenu | openTrigger | box.x | 255 | 251 |
| drawerProjectMenu | openTrigger | box.y | 110 | 108 |
| drawerProjectMenu | openTrigger | box.width | 20 | 24 |
| drawerProjectMenu | openTrigger | box.height | 20 | 24 |
| drawerProjectMenu | triggerIcon | font-size | 16px | 14px |
| drawerProjectMenu | triggerIcon | line-height | 24px | 20px |
| drawerProjectMenu | triggerIcon | cursor | default | pointer |
| drawerProjectMenu | triggerIcon | text-align | center | start |
| drawerProjectMenu | triggerIcon | box.x | 257 | 255 |
| drawerProjectMenu | openTriggerIcon | font-size | 16px | 14px |
| drawerProjectMenu | openTriggerIcon | line-height | 24px | 20px |
| drawerProjectMenu | openTriggerIcon | cursor | default | pointer |
| drawerProjectMenu | openTriggerIcon | text-align | center | start |
| drawerProjectMenu | openTriggerIcon | rotate | none | 90deg |
| drawerProjectMenu | openTriggerIcon | box.x | 257 | 255 |
| drawerUserMenu | menu | value | {"x":8,"y":542,"width":271,"height":242.5} | {"x":8,"y":561.5,"width":271,"height":222.5} |
| drawerUserMenu | topFromTriggerTop | value | -246 | -226 |
| drawerUserMenu | bottomFromTriggerBottom | value | -51 | -52 |
| drawerUserMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| drawerUserMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| drawerUserMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| drawerUserMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| drawerUserMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| drawerUserMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | sidebar | gap | 16px | 0px |
| drawerUserMenu | sidebar | font-size | 16px | 14px |
| drawerUserMenu | sidebar | line-height | 24px | 20px |
| drawerUserMenu | sidebar | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| drawerUserMenu | sidebar | overflow | visible | auto |
| drawerUserMenu | inner | shown | no | yes |
| drawerUserMenu | header | font-size | 16px | 14px |
| drawerUserMenu | header | line-height | 24px | 20px |
| drawerUserMenu | brand | padding | 8px | 6px 8px |
| drawerUserMenu | brand | text-align | left | start |
| drawerUserMenu | brandLogo | text-align | left | start |
| drawerUserMenu | brandLogoIcon | text-align | left | start |
| drawerUserMenu | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| drawerUserMenu | brandText | text-align | left | start |
| drawerUserMenu | brandName | text-align | left | start |
| drawerUserMenu | brandPlan | text-align | left | start |
| drawerUserMenu | content | font-size | 16px | 14px |
| drawerUserMenu | content | line-height | 24px | 20px |
| drawerUserMenu | group | font-size | 16px | 14px |
| drawerUserMenu | group | line-height | 24px | 20px |
| drawerUserMenu | groupLabel | gap | normal | 8px |
| drawerUserMenu | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| drawerUserMenu | sectionButton | text-align | left | start |
| drawerUserMenu | sectionIcon | text-align | left | start |
| drawerUserMenu | sectionText | width | 73px | 70.8281px |
| drawerUserMenu | sectionText | overflow | hidden | visible |
| drawerUserMenu | sectionText | text-align | left | start |
| drawerUserMenu | sectionText | box.width | 73 | 70.83 |
| drawerUserMenu | sub | font-size | 16px | 14px |
| drawerUserMenu | sub | line-height | 24px | 20px |
| drawerUserMenu | sub | translate | 1px | none |
| drawerUserMenu | sub | box.x | 23 | 22 |
| drawerUserMenu | subItem | font-size | 16px | 14px |
| drawerUserMenu | subItem | line-height | 24px | 20px |
| drawerUserMenu | subItem | box.x | 34 | 33 |
| drawerUserMenu | subButton | padding | 0px 8px | 4px 8px |
| drawerUserMenu | subButton | translate | -1px | none |
| drawerUserMenu | projectsGroup | font-size | 16px | 14px |
| drawerUserMenu | projectsGroup | line-height | 24px | 20px |
| drawerUserMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| drawerUserMenu | projectButton | text-align | left | start |
| drawerUserMenu | projectIcon | text-align | left | start |
| drawerUserMenu | projectAction | width | 20px | 24px |
| drawerUserMenu | projectAction | height | 20px | 24px |
| drawerUserMenu | projectAction | font-size | 16px | 14px |
| drawerUserMenu | projectAction | line-height | 24px | 20px |
| drawerUserMenu | projectAction | cursor | default | pointer |
| drawerUserMenu | projectAction | inset-inline-start | 247px | 243px |
| drawerUserMenu | projectAction | box.x | 255 | 251 |
| drawerUserMenu | projectAction | box.y | 402 | 400 |
| drawerUserMenu | projectAction | box.width | 20 | 24 |
| drawerUserMenu | projectAction | box.height | 20 | 24 |
| drawerUserMenu | projectActionIcon | font-size | 16px | 14px |
| drawerUserMenu | projectActionIcon | line-height | 24px | 20px |
| drawerUserMenu | projectActionIcon | cursor | default | pointer |
| drawerUserMenu | projectActionIcon | box.x | 257 | 255 |
| drawerUserMenu | moreButton | padding | 8px | 6px 8px |
| drawerUserMenu | moreButton | cursor | default | pointer |
| drawerUserMenu | moreButton | text-align | left | start |
| drawerUserMenu | moreIcon | cursor | default | pointer |
| drawerUserMenu | moreIcon | text-align | left | start |
| drawerUserMenu | secondaryGroup | font-size | 16px | 14px |
| drawerUserMenu | secondaryGroup | line-height | 24px | 20px |
| drawerUserMenu | secondaryButton | padding | 8px | 6px 8px |
| drawerUserMenu | secondaryButton | text-align | left | start |
| drawerUserMenu | secondaryIcon | text-align | left | start |
| drawerUserMenu | secondaryText | width | 45px | 42.0312px |
| drawerUserMenu | secondaryText | overflow | hidden | visible |
| drawerUserMenu | secondaryText | text-align | left | start |
| drawerUserMenu | secondaryText | box.width | 45 | 42.03 |
| drawerUserMenu | footer | font-size | 16px | 14px |
| drawerUserMenu | footer | line-height | 24px | 20px |
| drawerUserMenu | user | padding | 8px | 6px 8px |
| drawerUserMenu | user | cursor | default | pointer |
| drawerUserMenu | user | text-align | left | start |
| drawerUserMenu | avatar | border-radius | 10px | 9999px |
| drawerUserMenu | avatar | cursor | default | pointer |
| drawerUserMenu | avatar | overflow | hidden | visible |
| drawerUserMenu | avatar | text-align | left | start |
| drawerUserMenu | userText | cursor | default | pointer |
| drawerUserMenu | userText | text-align | left | start |
| drawerUserMenu | userName | cursor | default | pointer |
| drawerUserMenu | userName | text-align | left | start |
| drawerUserMenu | userEmail | cursor | default | pointer |
| drawerUserMenu | userEmail | text-align | left | start |
| drawerUserMenu | userChevron | cursor | default | pointer |
| drawerUserMenu | userChevron | text-align | left | start |
| drawerUserMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | insetHeader | padding | 0px | 0px 16px |
| drawerUserMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | sidebarTrigger | padding | 0px | 4px 0px |
| drawerUserMenu | sidebarTrigger | gap | 8px | normal |
| drawerUserMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | cursor | default | pointer |
| drawerUserMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | sidebarTriggerIcon | cursor | default | pointer |
| drawerUserMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawerUserMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerUserMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerUserMenu | breadcrumbList | width | 90px | 87.1719px |
| drawerUserMenu | breadcrumbList | box.width | 90 | 87.17 |
| drawerUserMenu | breadcrumbPage | width | 90px | 87.1719px |
| drawerUserMenu | breadcrumbPage | box.width | 90 | 87.17 |
| drawerUserMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | menu | display | block | flex |
| drawerUserMenu | menu | height | 242.5px | 222.5px |
| drawerUserMenu | menu | margin | 0px | 5px 0px 4px 5px |
| drawerUserMenu | menu | font-size | 16px | 14px |
| drawerUserMenu | menu | line-height | 24px | 20px |
| drawerUserMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerUserMenu | menu | inset-inline-start | auto | 0px |
| drawerUserMenu | menu | position | static | fixed |
| drawerUserMenu | menu | box.y | 542 | 561.5 |
| drawerUserMenu | menu | box.height | 242.5 | 222.5 |
| drawerUserMenu | menuLabel | display | block | flex |
| drawerUserMenu | menuLabel | padding | 0px | 6px 4px |
| drawerUserMenu | menuLabel | gap | normal | 8px |
| drawerUserMenu | menuLabel | box.y | 547 | 566.5 |
| drawerUserMenu | menuItem | height | 32px | 28px |
| drawerUserMenu | menuItem | padding | 6px 8px | 4px 6px |
| drawerUserMenu | menuItem | gap | 8px | 6px |
| drawerUserMenu | menuItem | border-radius | 6px | 8px |
| drawerUserMenu | menuItem | box.y | 601.5 | 621 |
| drawerUserMenu | menuItem | box.height | 32 | 28 |
| drawerUserMenu | menuItemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| drawerUserMenu | menuItemIcon | box.x | 21 | 19 |
| drawerUserMenu | menuItemIcon | box.y | 609.5 | 627 |
| drawerUserMenu | menuSeparator | font-size | 16px | 14px |
| drawerUserMenu | menuSeparator | line-height | 24px | 20px |
| drawerUserMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerUserMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerUserMenu | menuSeparator | box.y | 596.5 | 616 |
| drawerUserMenu | menuAvatar | border-radius | 10px | 9999px |
| drawerUserMenu | menuAvatar | overflow | hidden | visible |
| drawerUserMenu | menuAvatar | text-align | left | start |
| drawerUserMenu | menuAvatar | box.y | 553.75 | 573.25 |
| drawerUserMenu | trigger | width | 20px | 24px |
| drawerUserMenu | trigger | height | 20px | 24px |
| drawerUserMenu | trigger | font-size | 16px | 14px |
| drawerUserMenu | trigger | line-height | 24px | 20px |
| drawerUserMenu | trigger | cursor | default | pointer |
| drawerUserMenu | trigger | text-align | center | start |
| drawerUserMenu | trigger | inset-inline-start | 247px | 243px |
| drawerUserMenu | trigger | box.x | 255 | 251 |
| drawerUserMenu | trigger | box.y | 242 | 240 |
| drawerUserMenu | trigger | box.width | 20 | 24 |
| drawerUserMenu | trigger | box.height | 20 | 24 |
| drawerUserMenu | openTrigger | width | 20px | 24px |
| drawerUserMenu | openTrigger | height | 20px | 24px |
| drawerUserMenu | openTrigger | font-size | 16px | 14px |
| drawerUserMenu | openTrigger | line-height | 24px | 20px |
| drawerUserMenu | openTrigger | cursor | default | pointer |
| drawerUserMenu | openTrigger | text-align | center | start |
| drawerUserMenu | openTrigger | rotate | 90deg | none |
| drawerUserMenu | openTrigger | inset-inline-start | 247px | 243px |
| drawerUserMenu | openTrigger | box.x | 255 | 251 |
| drawerUserMenu | openTrigger | box.y | 110 | 108 |
| drawerUserMenu | openTrigger | box.width | 20 | 24 |
| drawerUserMenu | openTrigger | box.height | 20 | 24 |
| drawerUserMenu | triggerIcon | font-size | 16px | 14px |
| drawerUserMenu | triggerIcon | line-height | 24px | 20px |
| drawerUserMenu | triggerIcon | cursor | default | pointer |
| drawerUserMenu | triggerIcon | text-align | center | start |
| drawerUserMenu | triggerIcon | box.x | 257 | 255 |
| drawerUserMenu | openTriggerIcon | font-size | 16px | 14px |
| drawerUserMenu | openTriggerIcon | line-height | 24px | 20px |
| drawerUserMenu | openTriggerIcon | cursor | default | pointer |
| drawerUserMenu | openTriggerIcon | text-align | center | start |
| drawerUserMenu | openTriggerIcon | rotate | none | 90deg |
| drawerUserMenu | openTriggerIcon | box.x | 257 | 255 |

## gallery-desktop-light

Focus order by name differs. shadcn: Acme IncEnterprise → Playground → Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → Toggle Sidebar → Build Your Application. RemixCN: Acme IncEnterprise → Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings → Settings pages → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → Support → Feedback → AMAlex Morganalex@example.com → Toggle Sidebar → Build Your Application.

Collapsed focus order by name differs. shadcn: Acme IncEnterprise → Playground → Toggle → History. RemixCN: Toggle Sidebar → Build Your Application → outside the block → outside the block.

Same on both: frameShown, frameWidth, frameInnerWidth, background, hover, secondaryHover, reopened, projectMenuHover, scrolled.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | sections | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | focusOrder | value | ["a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\""] | ["a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\"","summary[sidebar-menu-action] \"Settings pages\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\""] |
| behavior | keyboardStart | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | pointer | value | ["Toggle: closed","Toggle: open","Toggle: closed","Toggle: closed"] | ["Playground pages: closed","Models pages: open","Documentation pages: closed","Settings pages: closed"] |
| behavior | pointerFocus | value | button[collapsible-trigger] "Toggle" | summary[sidebar-menu-action] "Playground pages" |
| behavior | triggerFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","rotate":"none","transform":"none"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","rotate":"none","transform":"none"} |
| behavior | keyboardEnter | value | ["Toggle: open","Toggle: closed","Toggle: open","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: open","Settings pages: closed"] |
| behavior | openToggle | value | {"self":{"rotate":"90deg","transform":"none"},"icon":{"rotate":"none","transform":"none"}} | {"self":{"rotate":"none","transform":"none"},"icon":{"rotate":"90deg","transform":"none"}} |
| behavior | keyboardSpace | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | secondaryFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | projectMenuKeyboard | value | {"triggerFocus":"button[dropdown-menu-trigger] \"More\"","motion":{"changedFrames":10,"firstChangeMs":56,"lastChangeMs":206,"animatedMs":150,"samples":[{"t":50,"value":"menu: 232,410 182×109 opacity=0 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, -8, 0, 0, 1) scale=none translate=none"},{"t":56,"value":"menu: 233,410 183×110 opacity=0.110804 transform=matrix3d(0.95554, 0, 0, 0, 0, 0.95554, 0, 0, 0, 0, 0.95554, 0, -7.11357, 0, 0, 1) scale=none translate=none"},{"t":71,"value":"menu: 235,410 186×111 opacity=0.344039 transform=matrix3d(0.967202, 0, 0, 0, 0, 0.967202, 0, 0, 0, 0, 0.967202, 0, -5.24769, 0, 0, 1) scale=none translate=none"},{"t":121,"value":"menu: 239,410 191×114 opacity=0.852114 transform=matrix3d(0.992606, 0, 0, 0, 0, 0.992606, 0, 0, 0, 0, 0.992606, 0, -1.18309, 0, 0, 1) scale=none translate=none"},{"t":171,"value":"menu: 240,410 192×115 opacity=0.992903 transform=matrix3d(0.999645, 0, 0, 0, 0, 0.999645, 0, 0, 0, 0, 0.999645, 0, -0.0567725, 0, 0, 1) scale=none translate=none"},{"t":206,"value":"menu: 240,410 192×115 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"enter","animation-duration":"0.15s","animation-timing-function":"ease"},"afterEnter":"div role=menuitem[dropdown-menu-item] \"View Project\"","afterArrowDown":"div role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"div role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":11,"firstChangeMs":23,"lastChangeMs":175,"animatedMs":152,"samples":[{"t":1,"value":"menu: 240,410 192×115 opacity=1 transform=none scale=none"},{"t":23,"value":"menu: 240,410 192×115 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) scale=none"},{"t":36,"value":"menu: 240,410 189×113 opacity=0.654471 transform=matrix3d(0.982724, 0, 0, 0, 0, 0.982724, 0, 0, 0, 0, 0.982724, 0, 0, 0, 0, 1) scale=none"},{"t":86,"value":"menu: 240,410 184×110 opacity=0.147897 transform=matrix3d(0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 1) scale=none"},{"t":137,"value":"menu: 240,410 182×109 opacity=0.00709832 transform=matrix3d(0.950355, 0, 0, 0, 0, 0.950355, 0, 0, 0, 0, 0.950355, 0, 0, 0, 0, 1) scale=none"},{"t":175,"value":"menu: none"}]},"afterEscape":"button[dropdown-menu-trigger] \"More\"","closed":true} | {"triggerFocus":"button[sidebar-menu-action] \"More for Design Engineering\"","motion":{"changedFrames":6,"firstChangeMs":140,"lastChangeMs":219,"animatedMs":79,"samples":[{"t":105,"value":"menu: 240,408 192×103 opacity=0 transform=none scale=none translate=none"},{"t":140,"value":"menu: 240,408 192×103 opacity=0.441542 transform=none scale=none translate=none"},{"t":154,"value":"menu: 240,408 192×103 opacity=0.684319 transform=none scale=none translate=none"},{"t":168,"value":"menu: 240,408 192×103 opacity=0.838998 transform=none scale=none translate=none"},{"t":186,"value":"menu: 240,408 192×103 opacity=0.934065 transform=none scale=none translate=none"},{"t":202,"value":"menu: 240,408 192×103 opacity=0.984682 transform=none scale=none translate=none"},{"t":219,"value":"menu: 240,408 192×103 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"a role=menuitem[dropdown-menu-link-item] \"View Project\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":1,"firstChangeMs":19,"lastChangeMs":19,"animatedMs":0,"samples":[{"t":3,"value":"menu: 240,408 192×103 opacity=1 transform=none scale=none"},{"t":19,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-action] \"More for Design Engineering\"","closed":true} |
| behavior | userMenuKeyboard | value | {"triggerFocus":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","motion":{"changedFrames":10,"firstChangeMs":46,"lastChangeMs":196,"animatedMs":150,"samples":[{"t":39,"value":"menu: 236,684 213×230 opacity=0 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, -8, 0, 0, 1) scale=none translate=none"},{"t":46,"value":"menu: 236,684 213×230 opacity=0.00018232 transform=matrix3d(0.950009, 0, 0, 0, 0, 0.950009, 0, 0, 0, 0, 0.950009, 0, -7.99854, 0, 0, 1) scale=none translate=none"},{"t":62,"value":"menu: 239,680 217×235 opacity=0.346562 transform=matrix3d(0.967328, 0, 0, 0, 0, 0.967328, 0, 0, 0, 0, 0.967328, 0, -5.2275, 0, 0, 1) scale=none translate=none"},{"t":112,"value":"menu: 243,674 222×241 opacity=0.851931 transform=matrix3d(0.992597, 0, 0, 0, 0, 0.992597, 0, 0, 0, 0, 0.992597, 0, -1.18455, 0, 0, 1) scale=none translate=none"},{"t":162,"value":"menu: 244,672 224×242 opacity=0.992873 transform=matrix3d(0.999644, 0, 0, 0, 0, 0.999644, 0, 0, 0, 0, 0.999644, 0, -0.0570126, 0, 0, 1) scale=none translate=none"},{"t":196,"value":"menu: 244,672 224×243 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"enter","animation-duration":"0.15s","animation-timing-function":"ease"},"afterEnter":"div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"div role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"div role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":11,"firstChangeMs":21,"lastChangeMs":211,"animatedMs":190,"samples":[{"t":1,"value":"menu: 244,672 224×243 opacity=1 transform=none scale=none"},{"t":21,"value":"menu: 244,672 224×243 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) scale=none"},{"t":43,"value":"menu: 244,676 220×238 opacity=0.654471 transform=matrix3d(0.982724, 0, 0, 0, 0, 0.982724, 0, 0, 0, 0, 0.982724, 0, 0, 0, 0, 1) scale=none"},{"t":95,"value":"menu: 244,682 214×232 opacity=0.147897 transform=matrix3d(0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 1) scale=none"},{"t":143,"value":"menu: 244,684 213×230 opacity=0.00701043 transform=matrix3d(0.950351, 0, 0, 0, 0, 0.950351, 0, 0, 0, 0, 0.950351, 0, 0, 0, 0, 1) scale=none"},{"t":211,"value":"menu: none"}]},"afterEscape":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","closed":true} | {"triggerFocus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","motion":{"changedFrames":7,"firstChangeMs":33,"lastChangeMs":141,"animatedMs":108,"samples":[{"t":4,"value":"menu: none"},{"t":33,"value":"menu: 244,692 224×223 opacity=0 transform=none scale=none translate=none"},{"t":56,"value":"menu: 244,692 224×223 opacity=0.442464 transform=none scale=none translate=none"},{"t":89,"value":"menu: 244,692 224×223 opacity=0.838633 transform=none scale=none translate=none"},{"t":124,"value":"menu: 244,692 224×223 opacity=0.984586 transform=none scale=none translate=none"},{"t":141,"value":"menu: 244,692 224×223 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":1,"firstChangeMs":19,"lastChangeMs":19,"animatedMs":0,"samples":[{"t":1,"value":"menu: 244,692 224×223 opacity=1 transform=none scale=none"},{"t":19,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","closed":true} |
| behavior | toggleMotion | value | {"computed":{"transition-property":"transform, translate, scale, rotate","transition-duration":"0.15s","transition-timing-function":"cubic-bezier(0.4, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"icon":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"open":{"changedFrames":10,"firstChangeMs":17,"lastChangeMs":164,"animatedMs":147,"samples":[{"t":0,"value":"toggle: 216,286 20×20 rotate=none transform=none \| icon: 218,288 16×16 rotate=none transform=none"},{"t":17,"value":"toggle: 216,286 20×20 rotate=0deg transform=none \| icon: 218,288 16×16 rotate=none transform=none"},{"t":29,"value":"toggle: 215,285 21×21 rotate=2.96187deg transform=none \| icon: 218,288 17×17 rotate=none transform=none"},{"t":79,"value":"toggle: 213,283 27×27 rotate=62.5952deg transform=none \| icon: 215,285 22×22 rotate=none transform=none"},{"t":129,"value":"toggle: 216,286 21×21 rotate=87.1958deg transform=none \| icon: 218,288 17×17 rotate=none transform=none"},{"t":164,"value":"toggle: 216,286 20×20 rotate=90deg transform=none \| icon: 218,288 16×16 rotate=none transform=none"}]}} | {"computed":{"transition-property":"transform, background-color, color","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"icon":{"transition-property":"rotate","transition-duration":"0.2s","transition-timing-function":"ease","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"open":{"changedFrames":13,"firstChangeMs":5,"lastChangeMs":204,"animatedMs":199,"samples":[{"t":1,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 16×16 rotate=none transform=none"},{"t":5,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 16×16 rotate=0deg transform=none"},{"t":37,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 214,286 20×20 rotate=19.9257deg transform=none"},{"t":104,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 214,286 20×20 rotate=72.2163deg transform=none"},{"t":154,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 17×17 rotate=86.4413deg transform=none"},{"t":204,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 16×16 rotate=90deg transform=none"}]}} |
| behavior | collapseMotion | value | {"container":{"transition-property":"left, right, width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"gap":{"transition-property":"width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"collapse":{"changedFrames":13,"firstChangeMs":55,"lastChangeMs":262,"animatedMs":207,"samples":[{"t":10,"value":"container: 0,0 256×930 \| inset: 256,8 922×914"},{"t":55,"value":"container: 0,0 256×930 \| inset: 264,8 914×914"},{"t":96,"value":"container: -43,0 256×930 \| inset: 221,8 957×914"},{"t":164,"value":"container: -128,0 256×930 \| inset: 136,8 1042×914"},{"t":211,"value":"container: -192,0 256×930 \| inset: 72,8 1106×914"},{"t":262,"value":"container: -256,0 256×930 \| inset: 8,8 1170×914"}]}} | {"container":{"transition-property":"translate, width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"gap":{"transition-property":"width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"collapse":{"changedFrames":13,"firstChangeMs":103,"lastChangeMs":308,"animatedMs":205,"samples":[{"t":11,"value":"container: 0,0 256×930 \| inset: 256,8 922×914"},{"t":103,"value":"container: 0,0 256×930 \| inset: 264,8 914×914"},{"t":143,"value":"container: -43,0 256×930 \| inset: 221,8 957×914"},{"t":207,"value":"container: -128,0 256×930 \| inset: 136,8 1042×914"},{"t":257,"value":"container: -192,0 256×930 \| inset: 72,8 1106×914"},{"t":308,"value":"container: -256,0 256×930 \| inset: 8,8 1170×914"}]}} |
| behavior | reopenMotion | value | {"changedFrames":11,"firstChangeMs":24,"lastChangeMs":218,"animatedMs":194,"samples":[{"t":15,"value":"container: -256,0 256×930 \| inset: 0,8 1178×914"},{"t":24,"value":"container: -235,0 256×930 \| inset: 21,8 1157×914"},{"t":67,"value":"container: -192,0 256×930 \| inset: 64,8 1114×914"},{"t":128,"value":"container: -128,0 256×930 \| inset: 128,8 1050×914"},{"t":181,"value":"container: -43,0 256×930 \| inset: 213,8 965×914"},{"t":218,"value":"container: 0,0 256×930 \| inset: 256,8 922×914"}]} | {"changedFrames":12,"firstChangeMs":31,"lastChangeMs":212,"animatedMs":181,"samples":[{"t":13,"value":"container: -256,0 256×930 \| inset: 0,8 1178×914"},{"t":31,"value":"container: -235,0 256×930 \| inset: 21,8 1157×914"},{"t":62,"value":"container: -192,0 256×930 \| inset: 64,8 1114×914"},{"t":113,"value":"container: -128,0 256×930 \| inset: 128,8 1050×914"},{"t":161,"value":"container: -64,0 256×930 \| inset: 192,8 986×914"},{"t":212,"value":"container: 0,0 256×930 \| inset: 256,8 922×914"}]} |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brand | padding | 8px | 6px 8px |
| rest | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brand | text-align | left | start |
| rest | brandLogo | text-align | left | start |
| rest | brandLogoIcon | text-align | left | start |
| rest | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| rest | brandText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brandText | text-align | left | start |
| rest | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brandName | text-align | left | start |
| rest | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brandPlan | text-align | left | start |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | groupLabel | gap | normal | 8px |
| rest | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| rest | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| rest | sectionButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sectionButton | text-align | left | start |
| rest | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sectionIcon | text-align | left | start |
| rest | sectionText | width | 73px | 70.8281px |
| rest | sectionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sectionText | overflow | hidden | visible |
| rest | sectionText | text-align | left | start |
| rest | sectionText | box.width | 73 | 70.83 |
| rest | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sub | translate | 1px | none |
| rest | sub | box.x | 31 | 30 |
| rest | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | subItem | box.x | 42 | 41 |
| rest | subButton | padding | 0px 8px | 4px 8px |
| rest | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | subButton | translate | -1px | none |
| rest | projectsGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| rest | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectButton | text-align | left | start |
| rest | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectIcon | text-align | left | start |
| rest | projectAction | width | 20px | 24px |
| rest | projectAction | height | 20px | 24px |
| rest | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectAction | cursor | default | pointer |
| rest | projectAction | inset-inline-start | 200px | 196px |
| rest | projectAction | box.x | 216 | 212 |
| rest | projectAction | box.y | 410 | 408 |
| rest | projectAction | box.width | 20 | 24 |
| rest | projectAction | box.height | 20 | 24 |
| rest | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectActionIcon | cursor | default | pointer |
| rest | projectActionIcon | box.x | 218 | 216 |
| rest | moreButton | padding | 8px | 6px 8px |
| rest | moreButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | moreButton | cursor | default | pointer |
| rest | moreButton | text-align | left | start |
| rest | moreIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | moreIcon | cursor | default | pointer |
| rest | moreIcon | text-align | left | start |
| rest | secondaryGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | secondaryButton | padding | 8px | 6px 8px |
| rest | secondaryButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | secondaryButton | text-align | left | start |
| rest | secondaryIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | secondaryIcon | text-align | left | start |
| rest | secondaryText | width | 45px | 42.0312px |
| rest | secondaryText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | secondaryText | overflow | hidden | visible |
| rest | secondaryText | text-align | left | start |
| rest | secondaryText | box.width | 45 | 42.03 |
| rest | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | user | padding | 8px | 6px 8px |
| rest | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | user | cursor | default | pointer |
| rest | user | text-align | left | start |
| rest | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | avatar | border-radius | 10px | 9999px |
| rest | avatar | cursor | default | pointer |
| rest | avatar | overflow | hidden | visible |
| rest | avatar | text-align | left | start |
| rest | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userText | cursor | default | pointer |
| rest | userText | text-align | left | start |
| rest | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userName | cursor | default | pointer |
| rest | userName | text-align | left | start |
| rest | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userEmail | cursor | default | pointer |
| rest | userEmail | text-align | left | start |
| rest | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userChevron | cursor | default | pointer |
| rest | userChevron | text-align | left | start |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| rest | insetHeader | padding | 0px | 0px 16px |
| rest | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbLink | display | inline | block |
| rest | breadcrumbLink | width | auto | 134.672px |
| rest | breadcrumbLink | height | auto | 20px |
| rest | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbLink | box.y | 31 | 30 |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbLink | box.height | 18 | 20 |
| rest | breadcrumbSeparator | display | block | flex |
| rest | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparator | box.x | 470 | 461.67 |
| rest | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.x | 494 | 481.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | trigger | width | 20px | 24px |
| rest | trigger | height | 20px | 24px |
| rest | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | trigger | cursor | default | pointer |
| rest | trigger | text-align | center | start |
| rest | trigger | inset-inline-start | 200px | 196px |
| rest | trigger | box.x | 216 | 212 |
| rest | trigger | box.y | 250 | 248 |
| rest | trigger | box.width | 20 | 24 |
| rest | trigger | box.height | 20 | 24 |
| rest | openTrigger | width | 20px | 24px |
| rest | openTrigger | height | 20px | 24px |
| rest | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | openTrigger | cursor | default | pointer |
| rest | openTrigger | text-align | center | start |
| rest | openTrigger | rotate | 90deg | none |
| rest | openTrigger | inset-inline-start | 200px | 196px |
| rest | openTrigger | box.x | 216 | 212 |
| rest | openTrigger | box.y | 118 | 116 |
| rest | openTrigger | box.width | 20 | 24 |
| rest | openTrigger | box.height | 20 | 24 |
| rest | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | triggerIcon | cursor | default | pointer |
| rest | triggerIcon | text-align | center | start |
| rest | triggerIcon | box.x | 218 | 216 |
| rest | openTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | openTriggerIcon | cursor | default | pointer |
| rest | openTriggerIcon | text-align | center | start |
| rest | openTriggerIcon | rotate | none | 90deg |
| rest | openTriggerIcon | box.x | 218 | 216 |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | container | translate | none | -100% |
| collapsed | container | inset-inline-start | -256px | 0px |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brand | padding | 8px | 6px 8px |
| collapsed | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brand | text-align | left | start |
| collapsed | brandLogo | text-align | left | start |
| collapsed | brandLogoIcon | text-align | left | start |
| collapsed | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| collapsed | brandText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brandText | text-align | left | start |
| collapsed | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brandName | text-align | left | start |
| collapsed | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brandPlan | text-align | left | start |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsed | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| collapsed | sectionButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sectionButton | text-align | left | start |
| collapsed | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sectionIcon | text-align | left | start |
| collapsed | sectionText | width | 73px | 70.8281px |
| collapsed | sectionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sectionText | overflow | hidden | visible |
| collapsed | sectionText | text-align | left | start |
| collapsed | sectionText | box.width | 73 | 70.83 |
| collapsed | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sub | translate | 1px | none |
| collapsed | sub | box.x | -225 | -226 |
| collapsed | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | subItem | box.x | -214 | -215 |
| collapsed | subButton | padding | 0px 8px | 4px 8px |
| collapsed | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | subButton | translate | -1px | none |
| collapsed | projectsGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| collapsed | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectButton | text-align | left | start |
| collapsed | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectIcon | text-align | left | start |
| collapsed | projectAction | width | 20px | 24px |
| collapsed | projectAction | height | 20px | 24px |
| collapsed | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectAction | cursor | default | pointer |
| collapsed | projectAction | inset-inline-start | 200px | 196px |
| collapsed | projectAction | box.x | -40 | -44 |
| collapsed | projectAction | box.y | 410 | 408 |
| collapsed | projectAction | box.width | 20 | 24 |
| collapsed | projectAction | box.height | 20 | 24 |
| collapsed | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectActionIcon | cursor | default | pointer |
| collapsed | projectActionIcon | box.x | -38 | -40 |
| collapsed | moreButton | padding | 8px | 6px 8px |
| collapsed | moreButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | moreButton | cursor | default | pointer |
| collapsed | moreButton | text-align | left | start |
| collapsed | moreIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | moreIcon | cursor | default | pointer |
| collapsed | moreIcon | text-align | left | start |
| collapsed | secondaryGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | secondaryButton | padding | 8px | 6px 8px |
| collapsed | secondaryButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | secondaryButton | text-align | left | start |
| collapsed | secondaryIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | secondaryIcon | text-align | left | start |
| collapsed | secondaryText | width | 45px | 42.0312px |
| collapsed | secondaryText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | secondaryText | overflow | hidden | visible |
| collapsed | secondaryText | text-align | left | start |
| collapsed | secondaryText | box.width | 45 | 42.03 |
| collapsed | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | user | padding | 8px | 6px 8px |
| collapsed | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | user | cursor | default | pointer |
| collapsed | user | text-align | left | start |
| collapsed | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | avatar | border-radius | 10px | 9999px |
| collapsed | avatar | cursor | default | pointer |
| collapsed | avatar | overflow | hidden | visible |
| collapsed | avatar | text-align | left | start |
| collapsed | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userText | cursor | default | pointer |
| collapsed | userText | text-align | left | start |
| collapsed | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userName | cursor | default | pointer |
| collapsed | userName | text-align | left | start |
| collapsed | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userEmail | cursor | default | pointer |
| collapsed | userEmail | text-align | left | start |
| collapsed | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userChevron | cursor | default | pointer |
| collapsed | userChevron | text-align | left | start |
| collapsed | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| collapsed | insetHeader | padding | 0px | 0px 16px |
| collapsed | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsed | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbLink | display | inline | block |
| collapsed | breadcrumbLink | width | auto | 134.672px |
| collapsed | breadcrumbLink | height | auto | 20px |
| collapsed | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbLink | box.y | 31 | 30 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparator | box.x | 222 | 213.67 |
| collapsed | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumbPage | box.x | 246 | 233.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | trigger | width | 20px | 24px |
| collapsed | trigger | height | 20px | 24px |
| collapsed | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | trigger | cursor | default | pointer |
| collapsed | trigger | text-align | center | start |
| collapsed | trigger | inset-inline-start | 200px | 196px |
| collapsed | trigger | box.x | -40 | -44 |
| collapsed | trigger | box.y | 250 | 248 |
| collapsed | trigger | box.width | 20 | 24 |
| collapsed | trigger | box.height | 20 | 24 |
| collapsed | openTrigger | width | 20px | 24px |
| collapsed | openTrigger | height | 20px | 24px |
| collapsed | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | openTrigger | cursor | default | pointer |
| collapsed | openTrigger | text-align | center | start |
| collapsed | openTrigger | rotate | 90deg | none |
| collapsed | openTrigger | inset-inline-start | 200px | 196px |
| collapsed | openTrigger | box.x | -40 | -44 |
| collapsed | openTrigger | box.y | 118 | 116 |
| collapsed | openTrigger | box.width | 20 | 24 |
| collapsed | openTrigger | box.height | 20 | 24 |
| collapsed | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | triggerIcon | cursor | default | pointer |
| collapsed | triggerIcon | text-align | center | start |
| collapsed | triggerIcon | box.x | -38 | -40 |
| collapsed | openTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | openTriggerIcon | cursor | default | pointer |
| collapsed | openTriggerIcon | text-align | center | start |
| collapsed | openTriggerIcon | rotate | none | 90deg |
| collapsed | openTriggerIcon | box.x | -38 | -40 |
| collapsed | focusOrder | value | ["a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Acme IncEnterprisePlatformPlaygroundPlay\"","body \"Acme IncEnterprisePlatformPlaygroundPlay\""] |
| projectMenu | menu | value | {"x":240,"y":410,"width":192,"height":115} | {"x":240,"y":408,"width":192,"height":103} |
| projectMenu | bottomFromTriggerBottom | value | 95 | 79 |
| projectMenu | focus | value | div role=menu[dropdown-menu-content] "View ProjectShare ProjectDelete Project" | div role=menu[dropdown-menu-content] "Design Engineering" |
| projectMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "View Project" | body "Acme IncEnterprisePlatformPlaygroundPlay" |
| projectMenu | afterEscape | value | button[dropdown-menu-trigger] "More" | body "Acme IncEnterprisePlatformPlaygroundPlay" |
| projectMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | brand | padding | 8px | 6px 8px |
| projectMenu | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | brand | text-align | left | start |
| projectMenu | brandLogo | text-align | left | start |
| projectMenu | brandLogoIcon | text-align | left | start |
| projectMenu | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| projectMenu | brandText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | brandText | text-align | left | start |
| projectMenu | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | brandName | text-align | left | start |
| projectMenu | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | brandPlan | text-align | left | start |
| projectMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | groupLabel | gap | normal | 8px |
| projectMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| projectMenu | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| projectMenu | sectionButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sectionButton | text-align | left | start |
| projectMenu | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sectionIcon | text-align | left | start |
| projectMenu | sectionText | width | 73px | 70.8281px |
| projectMenu | sectionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sectionText | overflow | hidden | visible |
| projectMenu | sectionText | text-align | left | start |
| projectMenu | sectionText | box.width | 73 | 70.83 |
| projectMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sub | translate | 1px | none |
| projectMenu | sub | box.x | 31 | 30 |
| projectMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | subItem | box.x | 42 | 41 |
| projectMenu | subButton | padding | 0px 8px | 4px 8px |
| projectMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | subButton | translate | -1px | none |
| projectMenu | projectsGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| projectMenu | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | projectButton | text-align | left | start |
| projectMenu | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | projectIcon | text-align | left | start |
| projectMenu | projectAction | width | 20px | 24px |
| projectMenu | projectAction | height | 20px | 24px |
| projectMenu | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | projectAction | background-color | rgba(0, 0, 0, 0) | rgb(245, 245, 245) |
| projectMenu | projectAction | cursor | default | pointer |
| projectMenu | projectAction | inset-inline-start | 200px | 196px |
| projectMenu | projectAction | box.x | 216 | 212 |
| projectMenu | projectAction | box.y | 410 | 408 |
| projectMenu | projectAction | box.width | 20 | 24 |
| projectMenu | projectAction | box.height | 20 | 24 |
| projectMenu | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | projectActionIcon | cursor | default | pointer |
| projectMenu | projectActionIcon | box.x | 218 | 216 |
| projectMenu | moreButton | padding | 8px | 6px 8px |
| projectMenu | moreButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | moreButton | cursor | default | pointer |
| projectMenu | moreButton | text-align | left | start |
| projectMenu | moreIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | moreIcon | cursor | default | pointer |
| projectMenu | moreIcon | text-align | left | start |
| projectMenu | secondaryGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | secondaryButton | padding | 8px | 6px 8px |
| projectMenu | secondaryButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | secondaryButton | text-align | left | start |
| projectMenu | secondaryIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | secondaryIcon | text-align | left | start |
| projectMenu | secondaryText | width | 45px | 42.0312px |
| projectMenu | secondaryText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | secondaryText | overflow | hidden | visible |
| projectMenu | secondaryText | text-align | left | start |
| projectMenu | secondaryText | box.width | 45 | 42.03 |
| projectMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | user | padding | 8px | 6px 8px |
| projectMenu | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | user | cursor | default | pointer |
| projectMenu | user | text-align | left | start |
| projectMenu | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | avatar | border-radius | 10px | 9999px |
| projectMenu | avatar | cursor | default | pointer |
| projectMenu | avatar | overflow | hidden | visible |
| projectMenu | avatar | text-align | left | start |
| projectMenu | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | userText | cursor | default | pointer |
| projectMenu | userText | text-align | left | start |
| projectMenu | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | userName | cursor | default | pointer |
| projectMenu | userName | text-align | left | start |
| projectMenu | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | userEmail | cursor | default | pointer |
| projectMenu | userEmail | text-align | left | start |
| projectMenu | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | userChevron | cursor | default | pointer |
| projectMenu | userChevron | text-align | left | start |
| projectMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| projectMenu | insetHeader | padding | 0px | 0px 16px |
| projectMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sidebarTrigger | padding | 0px | 4px 0px |
| projectMenu | sidebarTrigger | gap | 8px | normal |
| projectMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | cursor | default | pointer |
| projectMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sidebarTriggerIcon | cursor | default | pointer |
| projectMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| projectMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| projectMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| projectMenu | breadcrumbList | width | 263px | 247.844px |
| projectMenu | breadcrumbList | gap | 10px | 6px |
| projectMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| projectMenu | breadcrumbList | box.width | 263 | 247.84 |
| projectMenu | breadcrumbLink | display | inline | block |
| projectMenu | breadcrumbLink | width | auto | 134.672px |
| projectMenu | breadcrumbLink | height | auto | 20px |
| projectMenu | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| projectMenu | breadcrumbLink | box.y | 31 | 30 |
| projectMenu | breadcrumbLink | box.width | 139 | 134.67 |
| projectMenu | breadcrumbLink | box.height | 18 | 20 |
| projectMenu | breadcrumbSeparator | display | block | flex |
| projectMenu | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| projectMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| projectMenu | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| projectMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| projectMenu | breadcrumbPage | width | 90px | 87.1719px |
| projectMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | breadcrumbPage | box.x | 494 | 481.67 |
| projectMenu | breadcrumbPage | box.width | 90 | 87.17 |
| projectMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menu | display | block | flex |
| projectMenu | menu | height | 115px | 103px |
| projectMenu | menu | margin | 0px | 0px 5px 5px 4px |
| projectMenu | menu | font-size | 16px | 14px |
| projectMenu | menu | line-height | 24px | 20px |
| projectMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-radius | 8px | 10px |
| projectMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| projectMenu | menu | inset-inline-start | auto | 0px |
| projectMenu | menu | position | static | fixed |
| projectMenu | menu | box.y | 410 | 408 |
| projectMenu | menu | box.height | 115 | 103 |
| projectMenu | menuItem | height | 32px | 28px |
| projectMenu | menuItem | padding | 6px 8px | 4px 6px |
| projectMenu | menuItem | gap | 8px | 6px |
| projectMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menuItem | border-radius | 6px | 8px |
| projectMenu | menuItem | box.y | 415 | 413 |
| projectMenu | menuItem | box.height | 32 | 28 |
| projectMenu | menuItemIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| projectMenu | menuItemIcon | box.x | 253 | 251 |
| projectMenu | menuItemIcon | box.y | 423 | 419 |
| projectMenu | menuSeparator | font-size | 16px | 14px |
| projectMenu | menuSeparator | line-height | 24px | 20px |
| projectMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| projectMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| projectMenu | menuSeparator | box.y | 483 | 473 |
| projectMenu | trigger | width | 20px | 24px |
| projectMenu | trigger | height | 20px | 24px |
| projectMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | trigger | cursor | default | pointer |
| projectMenu | trigger | text-align | center | start |
| projectMenu | trigger | inset-inline-start | 200px | 196px |
| projectMenu | trigger | box.x | 216 | 212 |
| projectMenu | trigger | box.y | 250 | 248 |
| projectMenu | trigger | box.width | 20 | 24 |
| projectMenu | trigger | box.height | 20 | 24 |
| projectMenu | openTrigger | width | 20px | 24px |
| projectMenu | openTrigger | height | 20px | 24px |
| projectMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | openTrigger | cursor | default | pointer |
| projectMenu | openTrigger | text-align | center | start |
| projectMenu | openTrigger | rotate | 90deg | none |
| projectMenu | openTrigger | inset-inline-start | 200px | 196px |
| projectMenu | openTrigger | box.x | 216 | 212 |
| projectMenu | openTrigger | box.y | 118 | 116 |
| projectMenu | openTrigger | box.width | 20 | 24 |
| projectMenu | openTrigger | box.height | 20 | 24 |
| projectMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | triggerIcon | cursor | default | pointer |
| projectMenu | triggerIcon | text-align | center | start |
| projectMenu | triggerIcon | box.x | 218 | 216 |
| projectMenu | openTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | openTriggerIcon | cursor | default | pointer |
| projectMenu | openTriggerIcon | text-align | center | start |
| projectMenu | openTriggerIcon | rotate | none | 90deg |
| projectMenu | openTriggerIcon | box.x | 218 | 216 |
| userMenu | menu | value | {"x":244,"y":672,"width":224,"height":242.5} | {"x":244,"y":691.5,"width":224,"height":222.5} |
| userMenu | topFromTriggerTop | value | -194 | -174 |
| userMenu | bottomFromTriggerBottom | value | 1 | 0 |
| userMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| userMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| userMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| userMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| userMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| userMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | brand | padding | 8px | 6px 8px |
| userMenu | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | brand | text-align | left | start |
| userMenu | brandLogo | text-align | left | start |
| userMenu | brandLogoIcon | text-align | left | start |
| userMenu | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| userMenu | brandText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | brandText | text-align | left | start |
| userMenu | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | brandName | text-align | left | start |
| userMenu | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | brandPlan | text-align | left | start |
| userMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | groupLabel | gap | normal | 8px |
| userMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| userMenu | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| userMenu | sectionButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sectionButton | text-align | left | start |
| userMenu | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sectionIcon | text-align | left | start |
| userMenu | sectionText | width | 73px | 70.8281px |
| userMenu | sectionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sectionText | overflow | hidden | visible |
| userMenu | sectionText | text-align | left | start |
| userMenu | sectionText | box.width | 73 | 70.83 |
| userMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sub | translate | 1px | none |
| userMenu | sub | box.x | 31 | 30 |
| userMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | subItem | box.x | 42 | 41 |
| userMenu | subButton | padding | 0px 8px | 4px 8px |
| userMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | subButton | translate | -1px | none |
| userMenu | projectsGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| userMenu | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectButton | text-align | left | start |
| userMenu | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectIcon | text-align | left | start |
| userMenu | projectAction | width | 20px | 24px |
| userMenu | projectAction | height | 20px | 24px |
| userMenu | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectAction | cursor | default | pointer |
| userMenu | projectAction | inset-inline-start | 200px | 196px |
| userMenu | projectAction | box.x | 216 | 212 |
| userMenu | projectAction | box.y | 410 | 408 |
| userMenu | projectAction | box.width | 20 | 24 |
| userMenu | projectAction | box.height | 20 | 24 |
| userMenu | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectActionIcon | cursor | default | pointer |
| userMenu | projectActionIcon | box.x | 218 | 216 |
| userMenu | moreButton | padding | 8px | 6px 8px |
| userMenu | moreButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | moreButton | cursor | default | pointer |
| userMenu | moreButton | text-align | left | start |
| userMenu | moreIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | moreIcon | cursor | default | pointer |
| userMenu | moreIcon | text-align | left | start |
| userMenu | secondaryGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | secondaryButton | padding | 8px | 6px 8px |
| userMenu | secondaryButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | secondaryButton | text-align | left | start |
| userMenu | secondaryIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | secondaryIcon | text-align | left | start |
| userMenu | secondaryText | width | 45px | 42.0312px |
| userMenu | secondaryText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | secondaryText | overflow | hidden | visible |
| userMenu | secondaryText | text-align | left | start |
| userMenu | secondaryText | box.width | 45 | 42.03 |
| userMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | user | padding | 8px | 6px 8px |
| userMenu | user | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | user | cursor | default | pointer |
| userMenu | user | text-align | left | start |
| userMenu | avatar | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | avatar | border-radius | 10px | 9999px |
| userMenu | avatar | cursor | default | pointer |
| userMenu | avatar | overflow | hidden | visible |
| userMenu | avatar | text-align | left | start |
| userMenu | userText | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userText | cursor | default | pointer |
| userMenu | userText | text-align | left | start |
| userMenu | userName | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userName | cursor | default | pointer |
| userMenu | userName | text-align | left | start |
| userMenu | userEmail | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userEmail | cursor | default | pointer |
| userMenu | userEmail | text-align | left | start |
| userMenu | userChevron | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userChevron | cursor | default | pointer |
| userMenu | userChevron | text-align | left | start |
| userMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| userMenu | insetHeader | padding | 0px | 0px 16px |
| userMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebarTrigger | padding | 0px | 4px 0px |
| userMenu | sidebarTrigger | gap | 8px | normal |
| userMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebarTriggerIcon | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| userMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| userMenu | breadcrumbList | width | 263px | 247.844px |
| userMenu | breadcrumbList | gap | 10px | 6px |
| userMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| userMenu | breadcrumbList | box.width | 263 | 247.84 |
| userMenu | breadcrumbLink | display | inline | block |
| userMenu | breadcrumbLink | width | auto | 134.672px |
| userMenu | breadcrumbLink | height | auto | 20px |
| userMenu | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| userMenu | breadcrumbLink | box.y | 31 | 30 |
| userMenu | breadcrumbLink | box.width | 139 | 134.67 |
| userMenu | breadcrumbLink | box.height | 18 | 20 |
| userMenu | breadcrumbSeparator | display | block | flex |
| userMenu | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| userMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| userMenu | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| userMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| userMenu | breadcrumbPage | width | 90px | 87.1719px |
| userMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | breadcrumbPage | box.x | 494 | 481.67 |
| userMenu | breadcrumbPage | box.width | 90 | 87.17 |
| userMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menu | display | block | flex |
| userMenu | menu | height | 242.5px | 222.5px |
| userMenu | menu | margin | 0px | 5px 5px 0px 4px |
| userMenu | menu | font-size | 16px | 14px |
| userMenu | menu | line-height | 24px | 20px |
| userMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| userMenu | menu | inset-inline-start | auto | 0px |
| userMenu | menu | position | static | fixed |
| userMenu | menu | box.y | 672 | 691.5 |
| userMenu | menu | box.height | 242.5 | 222.5 |
| userMenu | menuLabel | display | block | flex |
| userMenu | menuLabel | padding | 0px | 6px 4px |
| userMenu | menuLabel | gap | normal | 8px |
| userMenu | menuLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuLabel | box.y | 677 | 696.5 |
| userMenu | menuItem | height | 32px | 28px |
| userMenu | menuItem | padding | 6px 8px | 4px 6px |
| userMenu | menuItem | gap | 8px | 6px |
| userMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuItem | border-radius | 6px | 8px |
| userMenu | menuItem | box.y | 731.5 | 751 |
| userMenu | menuItem | box.height | 32 | 28 |
| userMenu | menuItemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| userMenu | menuItemIcon | box.x | 257 | 255 |
| userMenu | menuItemIcon | box.y | 739.5 | 757 |
| userMenu | menuSeparator | font-size | 16px | 14px |
| userMenu | menuSeparator | line-height | 24px | 20px |
| userMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| userMenu | menuSeparator | box.y | 726.5 | 746 |
| userMenu | menuAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuAvatar | border-radius | 10px | 9999px |
| userMenu | menuAvatar | overflow | hidden | visible |
| userMenu | menuAvatar | text-align | left | start |
| userMenu | menuAvatar | box.y | 683.75 | 703.25 |
| userMenu | trigger | width | 20px | 24px |
| userMenu | trigger | height | 20px | 24px |
| userMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | trigger | cursor | default | pointer |
| userMenu | trigger | text-align | center | start |
| userMenu | trigger | inset-inline-start | 200px | 196px |
| userMenu | trigger | box.x | 216 | 212 |
| userMenu | trigger | box.y | 250 | 248 |
| userMenu | trigger | box.width | 20 | 24 |
| userMenu | trigger | box.height | 20 | 24 |
| userMenu | openTrigger | width | 20px | 24px |
| userMenu | openTrigger | height | 20px | 24px |
| userMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | openTrigger | cursor | default | pointer |
| userMenu | openTrigger | text-align | center | start |
| userMenu | openTrigger | rotate | 90deg | none |
| userMenu | openTrigger | inset-inline-start | 200px | 196px |
| userMenu | openTrigger | box.x | 216 | 212 |
| userMenu | openTrigger | box.y | 118 | 116 |
| userMenu | openTrigger | box.width | 20 | 24 |
| userMenu | openTrigger | box.height | 20 | 24 |
| userMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | triggerIcon | cursor | default | pointer |
| userMenu | triggerIcon | text-align | center | start |
| userMenu | triggerIcon | box.x | 218 | 216 |
| userMenu | openTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | openTriggerIcon | cursor | default | pointer |
| userMenu | openTriggerIcon | text-align | center | start |
| userMenu | openTriggerIcon | rotate | none | 90deg |
| userMenu | openTriggerIcon | box.x | 218 | 216 |

## gallery-desktop-dark

Focus order by name differs. shadcn: Acme IncEnterprise → Playground → Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → Toggle Sidebar → Build Your Application. RemixCN: Acme IncEnterprise → Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings → Settings pages → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → Support → Feedback → AMAlex Morganalex@example.com → Toggle Sidebar → Build Your Application.

Collapsed focus order by name differs. shadcn: Acme IncEnterprise → Playground → Toggle → History. RemixCN: Toggle Sidebar → Build Your Application → outside the block → outside the block.

Same on both: frameShown, frameWidth, frameInnerWidth, hover, secondaryHover, reopened, projectMenuHover, scrolled.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | sections | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | focusOrder | value | ["a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\""] | ["a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\"","summary[sidebar-menu-action] \"Settings pages\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\""] |
| behavior | keyboardStart | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | pointer | value | ["Toggle: closed","Toggle: open","Toggle: closed","Toggle: closed"] | ["Playground pages: closed","Models pages: open","Documentation pages: closed","Settings pages: closed"] |
| behavior | pointerFocus | value | button[collapsible-trigger] "Toggle" | summary[sidebar-menu-action] "Playground pages" |
| behavior | triggerFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","rotate":"none","transform":"none"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","rotate":"none","transform":"none"} |
| behavior | keyboardEnter | value | ["Toggle: open","Toggle: closed","Toggle: open","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: open","Settings pages: closed"] |
| behavior | openToggle | value | {"self":{"rotate":"90deg","transform":"none"},"icon":{"rotate":"none","transform":"none"}} | {"self":{"rotate":"none","transform":"none"},"icon":{"rotate":"90deg","transform":"none"}} |
| behavior | keyboardSpace | value | ["Toggle: open","Toggle: closed","Toggle: closed","Toggle: closed"] | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | secondaryFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | projectMenuKeyboard | value | {"triggerFocus":"button[dropdown-menu-trigger] \"More\"","motion":{"changedFrames":9,"firstChangeMs":60,"lastChangeMs":192,"animatedMs":132,"samples":[{"t":51,"value":"menu: 232,410 182×109 opacity=0 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, -8, 0, 0, 1) scale=none translate=none"},{"t":60,"value":"menu: 233,410 183×110 opacity=0.113024 transform=matrix3d(0.955651, 0, 0, 0, 0, 0.955651, 0, 0, 0, 0, 0.955651, 0, -7.09581, 0, 0, 1) scale=none translate=none"},{"t":76,"value":"menu: 235,410 186×111 opacity=0.345559 transform=matrix3d(0.967278, 0, 0, 0, 0, 0.967278, 0, 0, 0, 0, 0.967278, 0, -5.23553, 0, 0, 1) scale=none translate=none"},{"t":125,"value":"menu: 239,410 191×114 opacity=0.852114 transform=matrix3d(0.992606, 0, 0, 0, 0, 0.992606, 0, 0, 0, 0, 0.992606, 0, -1.18309, 0, 0, 1) scale=none translate=none"},{"t":160,"value":"menu: 240,410 192×115 opacity=0.969479 transform=matrix3d(0.998474, 0, 0, 0, 0, 0.998474, 0, 0, 0, 0, 0.998474, 0, -0.244164, 0, 0, 1) scale=none translate=none"},{"t":192,"value":"menu: 240,410 192×115 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"enter","animation-duration":"0.15s","animation-timing-function":"ease"},"afterEnter":"div role=menuitem[dropdown-menu-item] \"View Project\"","afterArrowDown":"div role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"div role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":11,"firstChangeMs":15,"lastChangeMs":173,"animatedMs":158,"samples":[{"t":1,"value":"menu: 240,410 192×115 opacity=1 transform=none scale=none"},{"t":15,"value":"menu: 240,410 192×115 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) scale=none"},{"t":39,"value":"menu: 240,410 189×113 opacity=0.652951 transform=matrix3d(0.982648, 0, 0, 0, 0, 0.982648, 0, 0, 0, 0, 0.982648, 0, 0, 0, 0, 1) scale=none"},{"t":88,"value":"menu: 240,410 184×110 opacity=0.147897 transform=matrix3d(0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 0.957395, 0, 0, 0, 0, 1) scale=none"},{"t":138,"value":"menu: 240,410 182×109 opacity=0.00709832 transform=matrix3d(0.950355, 0, 0, 0, 0, 0.950355, 0, 0, 0, 0, 0.950355, 0, 0, 0, 0, 1) scale=none"},{"t":173,"value":"menu: none"}]},"afterEscape":"button[dropdown-menu-trigger] \"More\"","closed":true} | {"triggerFocus":"button[sidebar-menu-action] \"More for Design Engineering\"","motion":{"changedFrames":6,"firstChangeMs":22,"lastChangeMs":106,"animatedMs":84,"samples":[{"t":9,"value":"menu: 240,408 192×103 opacity=0 transform=none scale=none translate=none"},{"t":22,"value":"menu: 240,408 192×103 opacity=0.442077 transform=none scale=none translate=none"},{"t":39,"value":"menu: 240,408 192×103 opacity=0.685802 transform=none scale=none translate=none"},{"t":56,"value":"menu: 240,408 192×103 opacity=0.839209 transform=none scale=none translate=none"},{"t":73,"value":"menu: 240,408 192×103 opacity=0.933763 transform=none scale=none translate=none"},{"t":89,"value":"menu: 240,408 192×103 opacity=0.984737 transform=none scale=none translate=none"},{"t":106,"value":"menu: 240,408 192×103 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"a role=menuitem[dropdown-menu-link-item] \"View Project\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":1,"firstChangeMs":11,"lastChangeMs":11,"animatedMs":0,"samples":[{"t":2,"value":"menu: 240,408 192×103 opacity=1 transform=none scale=none"},{"t":11,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-action] \"More for Design Engineering\"","closed":true} |
| behavior | userMenuKeyboard | value | {"triggerFocus":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","motion":{"changedFrames":10,"firstChangeMs":35,"lastChangeMs":174,"animatedMs":139,"samples":[{"t":30,"value":"menu: 236,684 213×230 opacity=0 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, -8, 0, 0, 1) scale=none translate=none"},{"t":35,"value":"menu: 236,684 213×230 opacity=5.33419e-06 transform=matrix3d(0.95, 0, 0, 0, 0, 0.95, 0, 0, 0, 0, 0.95, 0, -7.99996, 0, 0, 1) scale=none translate=none"},{"t":39,"value":"menu: 237,683 214×232 opacity=0.113024 transform=matrix3d(0.955651, 0, 0, 0, 0, 0.955651, 0, 0, 0, 0, 0.955651, 0, -7.09581, 0, 0, 1) scale=none translate=none"},{"t":89,"value":"menu: 242,675 221×239 opacity=0.740633 transform=matrix3d(0.987032, 0, 0, 0, 0, 0.987032, 0, 0, 0, 0, 0.987032, 0, -2.07493, 0, 0, 1) scale=none translate=none"},{"t":140,"value":"menu: 244,672 224×242 opacity=0.969281 transform=matrix3d(0.998464, 0, 0, 0, 0, 0.998464, 0, 0, 0, 0, 0.998464, 0, -0.245756, 0, 0, 1) scale=none translate=none"},{"t":174,"value":"menu: 244,672 224×243 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"enter","animation-duration":"0.15s","animation-timing-function":"ease"},"afterEnter":"div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"div role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"div role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":11,"firstChangeMs":12,"lastChangeMs":179,"animatedMs":167,"samples":[{"t":0,"value":"menu: 244,672 224×243 opacity=1 transform=none scale=none"},{"t":12,"value":"menu: 244,672 224×243 opacity=1 transform=matrix(1, 0, 0, 1, 0, 0) scale=none"},{"t":45,"value":"menu: 244,676 220×238 opacity=0.651432 transform=matrix3d(0.982572, 0, 0, 0, 0, 0.982572, 0, 0, 0, 0, 0.982572, 0, 0, 0, 0, 1) scale=none"},{"t":95,"value":"menu: 244,682 214×232 opacity=0.147359 transform=matrix3d(0.957368, 0, 0, 0, 0, 0.957368, 0, 0, 0, 0, 0.957368, 0, 0, 0, 0, 1) scale=none"},{"t":145,"value":"menu: 244,684 213×230 opacity=0.00701043 transform=matrix3d(0.950351, 0, 0, 0, 0, 0.950351, 0, 0, 0, 0, 0.950351, 0, 0, 0, 0, 1) scale=none"},{"t":179,"value":"menu: none"}]},"afterEscape":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","closed":true} | {"triggerFocus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","motion":{"changedFrames":7,"firstChangeMs":25,"lastChangeMs":136,"animatedMs":111,"samples":[{"t":2,"value":"menu: none"},{"t":25,"value":"menu: 244,692 224×223 opacity=0 transform=none scale=none translate=none"},{"t":55,"value":"menu: 244,692 224×223 opacity=0.441745 transform=none scale=none translate=none"},{"t":86,"value":"menu: 244,692 224×223 opacity=0.839804 transform=none scale=none translate=none"},{"t":119,"value":"menu: 244,692 224×223 opacity=0.984512 transform=none scale=none translate=none"},{"t":136,"value":"menu: 244,692 224×223 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":1,"firstChangeMs":11,"lastChangeMs":11,"animatedMs":0,"samples":[{"t":1,"value":"menu: 244,692 224×223 opacity=1 transform=none scale=none"},{"t":11,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","closed":true} |
| behavior | toggleMotion | value | {"computed":{"transition-property":"transform, translate, scale, rotate","transition-duration":"0.15s","transition-timing-function":"cubic-bezier(0.4, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"icon":{"transition-property":"all","transition-duration":"0s","transition-timing-function":"ease","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"open":{"changedFrames":10,"firstChangeMs":11,"lastChangeMs":155,"animatedMs":144,"samples":[{"t":1,"value":"toggle: 216,286 20×20 rotate=none transform=none \| icon: 218,288 16×16 rotate=none transform=none"},{"t":11,"value":"toggle: 216,286 20×20 rotate=0deg transform=none \| icon: 218,288 16×16 rotate=none transform=none"},{"t":22,"value":"toggle: 215,285 21×21 rotate=2.98815deg transform=none \| icon: 218,288 17×17 rotate=none transform=none"},{"t":72,"value":"toggle: 213,283 27×27 rotate=62.5606deg transform=none \| icon: 215,285 22×22 rotate=none transform=none"},{"t":121,"value":"toggle: 216,286 21×21 rotate=87.1892deg transform=none \| icon: 218,288 17×17 rotate=none transform=none"},{"t":155,"value":"toggle: 216,286 20×20 rotate=90deg transform=none \| icon: 218,288 16×16 rotate=none transform=none"}]}} | {"computed":{"transition-property":"transform, background-color, color","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"icon":{"transition-property":"rotate","transition-duration":"0.2s","transition-timing-function":"ease","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"open":{"changedFrames":12,"firstChangeMs":30,"lastChangeMs":214,"animatedMs":184,"samples":[{"t":15,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 16×16 rotate=0deg transform=none"},{"t":30,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 215,287 18×18 rotate=6.33244deg transform=none"},{"t":64,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 213,285 22×22 rotate=36.766deg transform=none"},{"t":114,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 214,286 20×20 rotate=72.2163deg transform=none"},{"t":165,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 17×17 rotate=86.4413deg transform=none"},{"t":214,"value":"toggle: 212,284 24×24 rotate=none transform=none \| icon: 216,288 16×16 rotate=90deg transform=none"}]}} |
| behavior | collapseMotion | value | {"container":{"transition-property":"left, right, width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"gap":{"transition-property":"width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"collapse":{"changedFrames":13,"firstChangeMs":46,"lastChangeMs":244,"animatedMs":198,"samples":[{"t":10,"value":"container: 0,0 256×930 \| inset: 256,8 922×914"},{"t":46,"value":"container: 0,0 256×930 \| inset: 264,8 914×914"},{"t":78,"value":"container: -43,0 256×930 \| inset: 221,8 957×914"},{"t":144,"value":"container: -128,0 256×930 \| inset: 136,8 1042×914"},{"t":193,"value":"container: -192,0 256×930 \| inset: 72,8 1106×914"},{"t":244,"value":"container: -256,0 256×930 \| inset: 8,8 1170×914"}]}} | {"container":{"transition-property":"translate, width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"gap":{"transition-property":"width","transition-duration":"0.2s","transition-timing-function":"linear","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"collapse":{"changedFrames":12,"firstChangeMs":77,"lastChangeMs":292,"animatedMs":215,"samples":[{"t":7,"value":"container: 0,0 256×930 \| inset: 256,8 922×914"},{"t":77,"value":"container: 0,0 256×930 \| inset: 264,8 914×914"},{"t":141,"value":"container: -64,0 256×930 \| inset: 200,8 978×914"},{"t":192,"value":"container: -128,0 256×930 \| inset: 136,8 1042×914"},{"t":242,"value":"container: -192,0 256×930 \| inset: 72,8 1106×914"},{"t":292,"value":"container: -256,0 256×930 \| inset: 8,8 1170×914"}]}} |
| behavior | reopenMotion | value | {"changedFrames":13,"firstChangeMs":19,"lastChangeMs":220,"animatedMs":201,"samples":[{"t":2,"value":"container: -256,0 256×930 \| inset: 8,8 1170×914"},{"t":19,"value":"container: -256,0 256×930 \| inset: 0,8 1178×914"},{"t":53,"value":"container: -213,0 256×930 \| inset: 43,8 1135×914"},{"t":121,"value":"container: -128,0 256×930 \| inset: 128,8 1050×914"},{"t":169,"value":"container: -64,0 256×930 \| inset: 192,8 986×914"},{"t":220,"value":"container: 0,0 256×930 \| inset: 256,8 922×914"}]} | {"changedFrames":12,"firstChangeMs":42,"lastChangeMs":223,"animatedMs":181,"samples":[{"t":17,"value":"container: -256,0 256×930 \| inset: 0,8 1178×914"},{"t":42,"value":"container: -235,0 256×930 \| inset: 21,8 1157×914"},{"t":73,"value":"container: -192,0 256×930 \| inset: 64,8 1114×914"},{"t":123,"value":"container: -128,0 256×930 \| inset: 128,8 1050×914"},{"t":174,"value":"container: -64,0 256×930 \| inset: 192,8 986×914"},{"t":223,"value":"container: 0,0 256×930 \| inset: 256,8 922×914"}]} |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | brand | padding | 8px | 6px 8px |
| rest | brand | text-align | left | start |
| rest | brandLogo | text-align | left | start |
| rest | brandLogoIcon | text-align | left | start |
| rest | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| rest | brandText | text-align | left | start |
| rest | brandName | text-align | left | start |
| rest | brandPlan | text-align | left | start |
| rest | groupLabel | gap | normal | 8px |
| rest | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| rest | sectionButton | text-align | left | start |
| rest | sectionIcon | text-align | left | start |
| rest | sectionText | width | 73px | 70.8281px |
| rest | sectionText | overflow | hidden | visible |
| rest | sectionText | text-align | left | start |
| rest | sectionText | box.width | 73 | 70.83 |
| rest | sub | translate | 1px | none |
| rest | sub | box.x | 31 | 30 |
| rest | subItem | box.x | 42 | 41 |
| rest | subButton | padding | 0px 8px | 4px 8px |
| rest | subButton | translate | -1px | none |
| rest | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| rest | projectButton | text-align | left | start |
| rest | projectIcon | text-align | left | start |
| rest | projectAction | width | 20px | 24px |
| rest | projectAction | height | 20px | 24px |
| rest | projectAction | cursor | default | pointer |
| rest | projectAction | inset-inline-start | 200px | 196px |
| rest | projectAction | box.x | 216 | 212 |
| rest | projectAction | box.y | 410 | 408 |
| rest | projectAction | box.width | 20 | 24 |
| rest | projectAction | box.height | 20 | 24 |
| rest | projectActionIcon | cursor | default | pointer |
| rest | projectActionIcon | box.x | 218 | 216 |
| rest | moreButton | padding | 8px | 6px 8px |
| rest | moreButton | cursor | default | pointer |
| rest | moreButton | text-align | left | start |
| rest | moreIcon | cursor | default | pointer |
| rest | moreIcon | text-align | left | start |
| rest | secondaryButton | padding | 8px | 6px 8px |
| rest | secondaryButton | text-align | left | start |
| rest | secondaryIcon | text-align | left | start |
| rest | secondaryText | width | 45px | 42.0312px |
| rest | secondaryText | overflow | hidden | visible |
| rest | secondaryText | text-align | left | start |
| rest | secondaryText | box.width | 45 | 42.03 |
| rest | user | padding | 8px | 6px 8px |
| rest | user | cursor | default | pointer |
| rest | user | text-align | left | start |
| rest | avatar | border-radius | 10px | 9999px |
| rest | avatar | cursor | default | pointer |
| rest | avatar | overflow | hidden | visible |
| rest | avatar | text-align | left | start |
| rest | userText | cursor | default | pointer |
| rest | userText | text-align | left | start |
| rest | userName | cursor | default | pointer |
| rest | userName | text-align | left | start |
| rest | userEmail | cursor | default | pointer |
| rest | userEmail | text-align | left | start |
| rest | userChevron | cursor | default | pointer |
| rest | userChevron | text-align | left | start |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| rest | insetHeader | padding | 0px | 0px 16px |
| rest | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbLink | display | inline | block |
| rest | breadcrumbLink | width | auto | 134.672px |
| rest | breadcrumbLink | height | auto | 20px |
| rest | breadcrumbLink | box.y | 31 | 30 |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbLink | box.height | 18 | 20 |
| rest | breadcrumbSeparator | display | block | flex |
| rest | breadcrumbSeparator | box.x | 470 | 461.67 |
| rest | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | box.x | 494 | 481.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | trigger | width | 20px | 24px |
| rest | trigger | height | 20px | 24px |
| rest | trigger | cursor | default | pointer |
| rest | trigger | text-align | center | start |
| rest | trigger | inset-inline-start | 200px | 196px |
| rest | trigger | box.x | 216 | 212 |
| rest | trigger | box.y | 250 | 248 |
| rest | trigger | box.width | 20 | 24 |
| rest | trigger | box.height | 20 | 24 |
| rest | openTrigger | width | 20px | 24px |
| rest | openTrigger | height | 20px | 24px |
| rest | openTrigger | cursor | default | pointer |
| rest | openTrigger | text-align | center | start |
| rest | openTrigger | rotate | 90deg | none |
| rest | openTrigger | inset-inline-start | 200px | 196px |
| rest | openTrigger | box.x | 216 | 212 |
| rest | openTrigger | box.y | 118 | 116 |
| rest | openTrigger | box.width | 20 | 24 |
| rest | openTrigger | box.height | 20 | 24 |
| rest | triggerIcon | cursor | default | pointer |
| rest | triggerIcon | text-align | center | start |
| rest | triggerIcon | box.x | 218 | 216 |
| rest | openTriggerIcon | cursor | default | pointer |
| rest | openTriggerIcon | text-align | center | start |
| rest | openTriggerIcon | rotate | none | 90deg |
| rest | openTriggerIcon | box.x | 218 | 216 |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | container | translate | none | -100% |
| collapsed | container | inset-inline-start | -256px | 0px |
| collapsed | brand | padding | 8px | 6px 8px |
| collapsed | brand | text-align | left | start |
| collapsed | brandLogo | text-align | left | start |
| collapsed | brandLogoIcon | text-align | left | start |
| collapsed | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| collapsed | brandText | text-align | left | start |
| collapsed | brandName | text-align | left | start |
| collapsed | brandPlan | text-align | left | start |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| collapsed | sectionButton | text-align | left | start |
| collapsed | sectionIcon | text-align | left | start |
| collapsed | sectionText | width | 73px | 70.8281px |
| collapsed | sectionText | overflow | hidden | visible |
| collapsed | sectionText | text-align | left | start |
| collapsed | sectionText | box.width | 73 | 70.83 |
| collapsed | sub | translate | 1px | none |
| collapsed | sub | box.x | -225 | -226 |
| collapsed | subItem | box.x | -214 | -215 |
| collapsed | subButton | padding | 0px 8px | 4px 8px |
| collapsed | subButton | translate | -1px | none |
| collapsed | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| collapsed | projectButton | text-align | left | start |
| collapsed | projectIcon | text-align | left | start |
| collapsed | projectAction | width | 20px | 24px |
| collapsed | projectAction | height | 20px | 24px |
| collapsed | projectAction | cursor | default | pointer |
| collapsed | projectAction | inset-inline-start | 200px | 196px |
| collapsed | projectAction | box.x | -40 | -44 |
| collapsed | projectAction | box.y | 410 | 408 |
| collapsed | projectAction | box.width | 20 | 24 |
| collapsed | projectAction | box.height | 20 | 24 |
| collapsed | projectActionIcon | cursor | default | pointer |
| collapsed | projectActionIcon | box.x | -38 | -40 |
| collapsed | moreButton | padding | 8px | 6px 8px |
| collapsed | moreButton | cursor | default | pointer |
| collapsed | moreButton | text-align | left | start |
| collapsed | moreIcon | cursor | default | pointer |
| collapsed | moreIcon | text-align | left | start |
| collapsed | secondaryButton | padding | 8px | 6px 8px |
| collapsed | secondaryButton | text-align | left | start |
| collapsed | secondaryIcon | text-align | left | start |
| collapsed | secondaryText | width | 45px | 42.0312px |
| collapsed | secondaryText | overflow | hidden | visible |
| collapsed | secondaryText | text-align | left | start |
| collapsed | secondaryText | box.width | 45 | 42.03 |
| collapsed | user | padding | 8px | 6px 8px |
| collapsed | user | cursor | default | pointer |
| collapsed | user | text-align | left | start |
| collapsed | avatar | border-radius | 10px | 9999px |
| collapsed | avatar | cursor | default | pointer |
| collapsed | avatar | overflow | hidden | visible |
| collapsed | avatar | text-align | left | start |
| collapsed | userText | cursor | default | pointer |
| collapsed | userText | text-align | left | start |
| collapsed | userName | cursor | default | pointer |
| collapsed | userName | text-align | left | start |
| collapsed | userEmail | cursor | default | pointer |
| collapsed | userEmail | text-align | left | start |
| collapsed | userChevron | cursor | default | pointer |
| collapsed | userChevron | text-align | left | start |
| collapsed | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| collapsed | insetHeader | padding | 0px | 0px 16px |
| collapsed | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsed | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbLink | display | inline | block |
| collapsed | breadcrumbLink | width | auto | 134.672px |
| collapsed | breadcrumbLink | height | auto | 20px |
| collapsed | breadcrumbLink | box.y | 31 | 30 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | box.x | 222 | 213.67 |
| collapsed | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | box.x | 246 | 233.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | trigger | width | 20px | 24px |
| collapsed | trigger | height | 20px | 24px |
| collapsed | trigger | cursor | default | pointer |
| collapsed | trigger | text-align | center | start |
| collapsed | trigger | inset-inline-start | 200px | 196px |
| collapsed | trigger | box.x | -40 | -44 |
| collapsed | trigger | box.y | 250 | 248 |
| collapsed | trigger | box.width | 20 | 24 |
| collapsed | trigger | box.height | 20 | 24 |
| collapsed | openTrigger | width | 20px | 24px |
| collapsed | openTrigger | height | 20px | 24px |
| collapsed | openTrigger | cursor | default | pointer |
| collapsed | openTrigger | text-align | center | start |
| collapsed | openTrigger | rotate | 90deg | none |
| collapsed | openTrigger | inset-inline-start | 200px | 196px |
| collapsed | openTrigger | box.x | -40 | -44 |
| collapsed | openTrigger | box.y | 118 | 116 |
| collapsed | openTrigger | box.width | 20 | 24 |
| collapsed | openTrigger | box.height | 20 | 24 |
| collapsed | triggerIcon | cursor | default | pointer |
| collapsed | triggerIcon | text-align | center | start |
| collapsed | triggerIcon | box.x | -38 | -40 |
| collapsed | openTriggerIcon | cursor | default | pointer |
| collapsed | openTriggerIcon | text-align | center | start |
| collapsed | openTriggerIcon | rotate | none | 90deg |
| collapsed | openTriggerIcon | box.x | -38 | -40 |
| collapsed | focusOrder | value | ["a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Acme IncEnterprisePlatformPlaygroundPlay\"","body \"Acme IncEnterprisePlatformPlaygroundPlay\""] |
| projectMenu | menu | value | {"x":240,"y":410,"width":192,"height":115} | {"x":240,"y":408,"width":192,"height":103} |
| projectMenu | bottomFromTriggerBottom | value | 95 | 79 |
| projectMenu | focus | value | div role=menu[dropdown-menu-content] "View ProjectShare ProjectDelete Project" | div role=menu[dropdown-menu-content] "Design Engineering" |
| projectMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "View Project" | body "Acme IncEnterprisePlatformPlaygroundPlay" |
| projectMenu | afterEscape | value | button[dropdown-menu-trigger] "More" | body "Acme IncEnterprisePlatformPlaygroundPlay" |
| projectMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | brand | padding | 8px | 6px 8px |
| projectMenu | brand | text-align | left | start |
| projectMenu | brandLogo | text-align | left | start |
| projectMenu | brandLogoIcon | text-align | left | start |
| projectMenu | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| projectMenu | brandText | text-align | left | start |
| projectMenu | brandName | text-align | left | start |
| projectMenu | brandPlan | text-align | left | start |
| projectMenu | groupLabel | gap | normal | 8px |
| projectMenu | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| projectMenu | sectionButton | text-align | left | start |
| projectMenu | sectionIcon | text-align | left | start |
| projectMenu | sectionText | width | 73px | 70.8281px |
| projectMenu | sectionText | overflow | hidden | visible |
| projectMenu | sectionText | text-align | left | start |
| projectMenu | sectionText | box.width | 73 | 70.83 |
| projectMenu | sub | translate | 1px | none |
| projectMenu | sub | box.x | 31 | 30 |
| projectMenu | subItem | box.x | 42 | 41 |
| projectMenu | subButton | padding | 0px 8px | 4px 8px |
| projectMenu | subButton | translate | -1px | none |
| projectMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| projectMenu | projectButton | text-align | left | start |
| projectMenu | projectIcon | text-align | left | start |
| projectMenu | projectAction | width | 20px | 24px |
| projectMenu | projectAction | height | 20px | 24px |
| projectMenu | projectAction | background-color | rgba(0, 0, 0, 0) | rgb(38, 38, 38) |
| projectMenu | projectAction | cursor | default | pointer |
| projectMenu | projectAction | inset-inline-start | 200px | 196px |
| projectMenu | projectAction | box.x | 216 | 212 |
| projectMenu | projectAction | box.y | 410 | 408 |
| projectMenu | projectAction | box.width | 20 | 24 |
| projectMenu | projectAction | box.height | 20 | 24 |
| projectMenu | projectActionIcon | cursor | default | pointer |
| projectMenu | projectActionIcon | box.x | 218 | 216 |
| projectMenu | moreButton | padding | 8px | 6px 8px |
| projectMenu | moreButton | cursor | default | pointer |
| projectMenu | moreButton | text-align | left | start |
| projectMenu | moreIcon | cursor | default | pointer |
| projectMenu | moreIcon | text-align | left | start |
| projectMenu | secondaryButton | padding | 8px | 6px 8px |
| projectMenu | secondaryButton | text-align | left | start |
| projectMenu | secondaryIcon | text-align | left | start |
| projectMenu | secondaryText | width | 45px | 42.0312px |
| projectMenu | secondaryText | overflow | hidden | visible |
| projectMenu | secondaryText | text-align | left | start |
| projectMenu | secondaryText | box.width | 45 | 42.03 |
| projectMenu | user | padding | 8px | 6px 8px |
| projectMenu | user | cursor | default | pointer |
| projectMenu | user | text-align | left | start |
| projectMenu | avatar | border-radius | 10px | 9999px |
| projectMenu | avatar | cursor | default | pointer |
| projectMenu | avatar | overflow | hidden | visible |
| projectMenu | avatar | text-align | left | start |
| projectMenu | userText | cursor | default | pointer |
| projectMenu | userText | text-align | left | start |
| projectMenu | userName | cursor | default | pointer |
| projectMenu | userName | text-align | left | start |
| projectMenu | userEmail | cursor | default | pointer |
| projectMenu | userEmail | text-align | left | start |
| projectMenu | userChevron | cursor | default | pointer |
| projectMenu | userChevron | text-align | left | start |
| projectMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| projectMenu | insetHeader | padding | 0px | 0px 16px |
| projectMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | sidebarTrigger | padding | 0px | 4px 0px |
| projectMenu | sidebarTrigger | gap | 8px | normal |
| projectMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| projectMenu | sidebarTrigger | cursor | default | pointer |
| projectMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | sidebarTriggerIcon | cursor | default | pointer |
| projectMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| projectMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| projectMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| projectMenu | breadcrumbList | width | 263px | 247.844px |
| projectMenu | breadcrumbList | gap | 10px | 6px |
| projectMenu | breadcrumbList | box.width | 263 | 247.84 |
| projectMenu | breadcrumbLink | display | inline | block |
| projectMenu | breadcrumbLink | width | auto | 134.672px |
| projectMenu | breadcrumbLink | height | auto | 20px |
| projectMenu | breadcrumbLink | box.y | 31 | 30 |
| projectMenu | breadcrumbLink | box.width | 139 | 134.67 |
| projectMenu | breadcrumbLink | box.height | 18 | 20 |
| projectMenu | breadcrumbSeparator | display | block | flex |
| projectMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| projectMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| projectMenu | breadcrumbPage | width | 90px | 87.1719px |
| projectMenu | breadcrumbPage | box.x | 494 | 481.67 |
| projectMenu | breadcrumbPage | box.width | 90 | 87.17 |
| projectMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | menu | display | block | flex |
| projectMenu | menu | height | 115px | 103px |
| projectMenu | menu | margin | 0px | 0px 5px 5px 4px |
| projectMenu | menu | font-size | 16px | 14px |
| projectMenu | menu | line-height | 24px | 20px |
| projectMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-radius | 8px | 10px |
| projectMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| projectMenu | menu | inset-inline-start | auto | 0px |
| projectMenu | menu | position | static | fixed |
| projectMenu | menu | box.y | 410 | 408 |
| projectMenu | menu | box.height | 115 | 103 |
| projectMenu | menuItem | height | 32px | 28px |
| projectMenu | menuItem | padding | 6px 8px | 4px 6px |
| projectMenu | menuItem | gap | 8px | 6px |
| projectMenu | menuItem | border-radius | 6px | 8px |
| projectMenu | menuItem | box.y | 415 | 413 |
| projectMenu | menuItem | box.height | 32 | 28 |
| projectMenu | menuItemIcon | box.x | 253 | 251 |
| projectMenu | menuItemIcon | box.y | 423 | 419 |
| projectMenu | menuSeparator | font-size | 16px | 14px |
| projectMenu | menuSeparator | line-height | 24px | 20px |
| projectMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| projectMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| projectMenu | menuSeparator | box.y | 483 | 473 |
| projectMenu | trigger | width | 20px | 24px |
| projectMenu | trigger | height | 20px | 24px |
| projectMenu | trigger | cursor | default | pointer |
| projectMenu | trigger | text-align | center | start |
| projectMenu | trigger | inset-inline-start | 200px | 196px |
| projectMenu | trigger | box.x | 216 | 212 |
| projectMenu | trigger | box.y | 250 | 248 |
| projectMenu | trigger | box.width | 20 | 24 |
| projectMenu | trigger | box.height | 20 | 24 |
| projectMenu | openTrigger | width | 20px | 24px |
| projectMenu | openTrigger | height | 20px | 24px |
| projectMenu | openTrigger | cursor | default | pointer |
| projectMenu | openTrigger | text-align | center | start |
| projectMenu | openTrigger | rotate | 90deg | none |
| projectMenu | openTrigger | inset-inline-start | 200px | 196px |
| projectMenu | openTrigger | box.x | 216 | 212 |
| projectMenu | openTrigger | box.y | 118 | 116 |
| projectMenu | openTrigger | box.width | 20 | 24 |
| projectMenu | openTrigger | box.height | 20 | 24 |
| projectMenu | triggerIcon | cursor | default | pointer |
| projectMenu | triggerIcon | text-align | center | start |
| projectMenu | triggerIcon | box.x | 218 | 216 |
| projectMenu | openTriggerIcon | cursor | default | pointer |
| projectMenu | openTriggerIcon | text-align | center | start |
| projectMenu | openTriggerIcon | rotate | none | 90deg |
| projectMenu | openTriggerIcon | box.x | 218 | 216 |
| userMenu | menu | value | {"x":244,"y":672,"width":224,"height":242.5} | {"x":244,"y":691.5,"width":224,"height":222.5} |
| userMenu | topFromTriggerTop | value | -194 | -174 |
| userMenu | bottomFromTriggerBottom | value | 1 | 0 |
| userMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| userMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| userMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| userMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| userMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| userMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | brand | padding | 8px | 6px 8px |
| userMenu | brand | text-align | left | start |
| userMenu | brandLogo | text-align | left | start |
| userMenu | brandLogoIcon | text-align | left | start |
| userMenu | brandLogoIcon | icon | 1ba5795a | 109079b9 |
| userMenu | brandText | text-align | left | start |
| userMenu | brandName | text-align | left | start |
| userMenu | brandPlan | text-align | left | start |
| userMenu | groupLabel | gap | normal | 8px |
| userMenu | sectionButton | padding | 8px 32px 8px 8px | 6px 8px |
| userMenu | sectionButton | text-align | left | start |
| userMenu | sectionIcon | text-align | left | start |
| userMenu | sectionText | width | 73px | 70.8281px |
| userMenu | sectionText | overflow | hidden | visible |
| userMenu | sectionText | text-align | left | start |
| userMenu | sectionText | box.width | 73 | 70.83 |
| userMenu | sub | translate | 1px | none |
| userMenu | sub | box.x | 31 | 30 |
| userMenu | subItem | box.x | 42 | 41 |
| userMenu | subButton | padding | 0px 8px | 4px 8px |
| userMenu | subButton | translate | -1px | none |
| userMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| userMenu | projectButton | text-align | left | start |
| userMenu | projectIcon | text-align | left | start |
| userMenu | projectAction | width | 20px | 24px |
| userMenu | projectAction | height | 20px | 24px |
| userMenu | projectAction | cursor | default | pointer |
| userMenu | projectAction | inset-inline-start | 200px | 196px |
| userMenu | projectAction | box.x | 216 | 212 |
| userMenu | projectAction | box.y | 410 | 408 |
| userMenu | projectAction | box.width | 20 | 24 |
| userMenu | projectAction | box.height | 20 | 24 |
| userMenu | projectActionIcon | cursor | default | pointer |
| userMenu | projectActionIcon | box.x | 218 | 216 |
| userMenu | moreButton | padding | 8px | 6px 8px |
| userMenu | moreButton | cursor | default | pointer |
| userMenu | moreButton | text-align | left | start |
| userMenu | moreIcon | cursor | default | pointer |
| userMenu | moreIcon | text-align | left | start |
| userMenu | secondaryButton | padding | 8px | 6px 8px |
| userMenu | secondaryButton | text-align | left | start |
| userMenu | secondaryIcon | text-align | left | start |
| userMenu | secondaryText | width | 45px | 42.0312px |
| userMenu | secondaryText | overflow | hidden | visible |
| userMenu | secondaryText | text-align | left | start |
| userMenu | secondaryText | box.width | 45 | 42.03 |
| userMenu | user | padding | 8px | 6px 8px |
| userMenu | user | cursor | default | pointer |
| userMenu | user | text-align | left | start |
| userMenu | avatar | border-radius | 10px | 9999px |
| userMenu | avatar | cursor | default | pointer |
| userMenu | avatar | overflow | hidden | visible |
| userMenu | avatar | text-align | left | start |
| userMenu | userText | cursor | default | pointer |
| userMenu | userText | text-align | left | start |
| userMenu | userName | cursor | default | pointer |
| userMenu | userName | text-align | left | start |
| userMenu | userEmail | cursor | default | pointer |
| userMenu | userEmail | text-align | left | start |
| userMenu | userChevron | cursor | default | pointer |
| userMenu | userChevron | text-align | left | start |
| userMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | inset | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px |
| userMenu | insetHeader | padding | 0px | 0px 16px |
| userMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | sidebarTrigger | padding | 0px | 4px 0px |
| userMenu | sidebarTrigger | gap | 8px | normal |
| userMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | sidebarTriggerIcon | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| userMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | breadcrumbList | width | 263px | 247.844px |
| userMenu | breadcrumbList | gap | 10px | 6px |
| userMenu | breadcrumbList | box.width | 263 | 247.84 |
| userMenu | breadcrumbLink | display | inline | block |
| userMenu | breadcrumbLink | width | auto | 134.672px |
| userMenu | breadcrumbLink | height | auto | 20px |
| userMenu | breadcrumbLink | box.y | 31 | 30 |
| userMenu | breadcrumbLink | box.width | 139 | 134.67 |
| userMenu | breadcrumbLink | box.height | 18 | 20 |
| userMenu | breadcrumbSeparator | display | block | flex |
| userMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| userMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| userMenu | breadcrumbPage | width | 90px | 87.1719px |
| userMenu | breadcrumbPage | box.x | 494 | 481.67 |
| userMenu | breadcrumbPage | box.width | 90 | 87.17 |
| userMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | menu | display | block | flex |
| userMenu | menu | height | 242.5px | 222.5px |
| userMenu | menu | margin | 0px | 5px 5px 0px 4px |
| userMenu | menu | font-size | 16px | 14px |
| userMenu | menu | line-height | 24px | 20px |
| userMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| userMenu | menu | inset-inline-start | auto | 0px |
| userMenu | menu | position | static | fixed |
| userMenu | menu | box.y | 672 | 691.5 |
| userMenu | menu | box.height | 242.5 | 222.5 |
| userMenu | menuLabel | display | block | flex |
| userMenu | menuLabel | padding | 0px | 6px 4px |
| userMenu | menuLabel | gap | normal | 8px |
| userMenu | menuLabel | box.y | 677 | 696.5 |
| userMenu | menuItem | height | 32px | 28px |
| userMenu | menuItem | padding | 6px 8px | 4px 6px |
| userMenu | menuItem | gap | 8px | 6px |
| userMenu | menuItem | border-radius | 6px | 8px |
| userMenu | menuItem | box.y | 731.5 | 751 |
| userMenu | menuItem | box.height | 32 | 28 |
| userMenu | menuItemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| userMenu | menuItemIcon | box.x | 257 | 255 |
| userMenu | menuItemIcon | box.y | 739.5 | 757 |
| userMenu | menuSeparator | font-size | 16px | 14px |
| userMenu | menuSeparator | line-height | 24px | 20px |
| userMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | menuSeparator | box.y | 726.5 | 746 |
| userMenu | menuAvatar | border-radius | 10px | 9999px |
| userMenu | menuAvatar | overflow | hidden | visible |
| userMenu | menuAvatar | text-align | left | start |
| userMenu | menuAvatar | box.y | 683.75 | 703.25 |
| userMenu | trigger | width | 20px | 24px |
| userMenu | trigger | height | 20px | 24px |
| userMenu | trigger | cursor | default | pointer |
| userMenu | trigger | text-align | center | start |
| userMenu | trigger | inset-inline-start | 200px | 196px |
| userMenu | trigger | box.x | 216 | 212 |
| userMenu | trigger | box.y | 250 | 248 |
| userMenu | trigger | box.width | 20 | 24 |
| userMenu | trigger | box.height | 20 | 24 |
| userMenu | openTrigger | width | 20px | 24px |
| userMenu | openTrigger | height | 20px | 24px |
| userMenu | openTrigger | cursor | default | pointer |
| userMenu | openTrigger | text-align | center | start |
| userMenu | openTrigger | rotate | 90deg | none |
| userMenu | openTrigger | inset-inline-start | 200px | 196px |
| userMenu | openTrigger | box.x | 216 | 212 |
| userMenu | openTrigger | box.y | 118 | 116 |
| userMenu | openTrigger | box.width | 20 | 24 |
| userMenu | openTrigger | box.height | 20 | 24 |
| userMenu | triggerIcon | cursor | default | pointer |
| userMenu | triggerIcon | text-align | center | start |
| userMenu | triggerIcon | box.x | 218 | 216 |
| userMenu | openTriggerIcon | cursor | default | pointer |
| userMenu | openTriggerIcon | text-align | center | start |
| userMenu | openTriggerIcon | rotate | none | 90deg |
| userMenu | openTriggerIcon | box.x | 218 | 216 |

## gallery-tablet-light

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | frameShown | value | false | true |
| behavior | frameWidth | value | null | 718 |
| behavior | frameInnerWidth | value | null | 718 |
| behavior | background | value | null | rgb(255, 255, 255) |
| behavior | sections | value | null | [] |
| behavior | focusOrder | value | null | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \""] |
| behavior | drawer | value | null | {"tag":"dialog","role":null,"modal":null,"name":"c211-title","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"a[sidebar-menu-button] \"Acme IncEnterprise\""} |
| behavior | drawerFocusOrder | value | null | ["a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\""] |
| behavior | drawerStillOpen | value | null | 1 |
| behavior | drawerCloseFrom | value | null | a[sidebar-menu-button] "Feedback" |
| behavior | drawerClosedFocus | value | null | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerClosed | value | null | true |
| behavior | drawerProjectMenuHover | value | null | {"opacity":"1","color":"rgb(23, 23, 23)","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | scrolled | value | null | {"page":{"scrollHeight":2103,"clientHeight":817,"scrollable":true,"scrolledBy":1286,"atEnd":{"container":null,"drawer":null,"inset":{"x":0,"y":-1286,"width":718,"height":2102.63},"insetHeader":{"x":0,"y":-1286,"width":718,"height":64},"trigger":{"x":12,"y":-1268,"width":28,"height":28},"footer":null}},"content":null} |
| behavior | drawerScroll | value | null | {"start":{"pageScrollY":0,"contentScrollTop":0,"contentOverflows":false},"frame":{"x":25,"y":64,"width":718,"height":817},"overDrawer":{"point":{"x":169,"y":364},"pageHit":"iframe","frameHit":"a in sidebar-menu-button","received":["sidebar-menu-button"],"receivedByGalleryPage":[],"galleryScrolledBy":0,"pageScrollY":0,"contentScrollTop":0,"contentOverflows":false},"overBackdrop":{"point":{"x":343,"y":364},"pageHit":"iframe","frameHit":"dialog in sidebar","received":[],"receivedByGalleryPage":["div"],"galleryScrolledBy":600,"pageScrollY":0,"contentScrollTop":0,"contentOverflows":false},"drawerStillOpen":1,"escapeAfterWheelCloses":true} |
| behavior | drawerProjectMenuKeyboard | value | null | {"triggerFocus":"button[sidebar-menu-action] \"More for Design Engineering\"","motion":{"changedFrames":4,"firstChangeMs":49,"lastChangeMs":122,"animatedMs":73,"samples":[{"t":14,"value":"menu: 83,428 192×103 opacity=0 transform=none scale=none translate=none"},{"t":49,"value":"menu: 83,428 192×103 opacity=0.440988 transform=none scale=none translate=none"},{"t":74,"value":"menu: 83,428 192×103 opacity=0.839507 transform=none scale=none translate=none"},{"t":101,"value":"menu: 83,428 192×103 opacity=0.984625 transform=none scale=none translate=none"},{"t":122,"value":"menu: 83,428 192×103 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"a role=menuitem[dropdown-menu-link-item] \"View Project\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":1,"firstChangeMs":5,"lastChangeMs":5,"animatedMs":0,"samples":[{"t":1,"value":"menu: 83,428 192×103 opacity=1 transform=none scale=none"},{"t":5,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-action] \"More for Design Engineering\"","closed":true} |
| behavior | drawerUserMenuKeyboard | value | null | {"triggerFocus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","motion":{"changedFrames":4,"firstChangeMs":49,"lastChangeMs":129,"animatedMs":80,"samples":[{"t":14,"value":"menu: 10,747 271×223 opacity=0 transform=none scale=none translate=none"},{"t":49,"value":"menu: 8,535 271×223 opacity=0.684549 transform=none scale=none translate=none"},{"t":74,"value":"menu: 8,535 271×223 opacity=0.839143 transform=none scale=none translate=none"},{"t":103,"value":"menu: 8,535 271×223 opacity=0.984529 transform=none scale=none translate=none"},{"t":129,"value":"menu: 8,535 271×223 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":1,"firstChangeMs":11,"lastChangeMs":11,"animatedMs":0,"samples":[{"t":1,"value":"menu: 8,535 271×223 opacity=1 transform=none scale=none"},{"t":11,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","closed":true} |
| behavior | drawerOpenMotion | value | null | {"changedFrames":7,"firstChangeMs":112,"lastChangeMs":337,"animatedMs":225,"samples":[{"t":4,"value":"drawer: none \| overlay: none \| backdrop: none"},{"t":112,"value":"drawer: -40,0 288×817 opacity=0 transform=none translate=-40px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":136,"value":"drawer: -39,0 288×817 opacity=0.0173949 transform=none translate=-39.3042px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0.442574 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":216,"value":"drawer: -14,0 288×817 opacity=0.646139 transform=none translate=-14.1544px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0.984598 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":310,"value":"drawer: 0,0 288×817 opacity=0.996128 transform=none translate=-0.154859px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":337,"value":"drawer: 0,0 288×817 opacity=1 transform=none translate=none background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"}]} |
| behavior | drawerMotion | value | null | {"transition-property":"opacity, translate, display, overlay","transition-duration":"0.2s","transition-timing-function":"cubic-bezier(0.4, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"} |
| behavior | drawerCloseMotion | value | null | {"changedFrames":10,"firstChangeMs":65,"lastChangeMs":249,"animatedMs":184,"samples":[{"t":23,"value":"drawer: 0,0 288×817 opacity=1 transform=none translate=0px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":65,"value":"drawer: -3,0 288×817 opacity=0.914465 transform=none translate=-3.42138px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0.314118 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":101,"value":"drawer: -18,0 288×817 opacity=0.542285 transform=none translate=-18.3086px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0.0657822 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":166,"value":"drawer: -37,0 288×817 opacity=0.0793134 transform=none translate=-36.8275px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":214,"value":"drawer: -40,0 288×817 opacity=0.00388109 transform=none translate=-39.8448px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":249,"value":"drawer: none \| overlay: none \| backdrop: none"}]} |
| behavior | drawerKeyboardStart | value | null | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerToggleFocus | value | null | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | drawerKeyboardEnter | value | null | ["Playground pages: open","Models pages: closed","Documentation pages: open","Settings pages: closed"] |
| behavior | drawerKeyboardSpace | value | null | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerPointer | value | null | ["Playground pages: open","Models pages: open","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerPointerBack | value | null | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerHelpFocus | value | null | {"focused":true,"inView":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","height":"28px","font-size":"12px"} |
| behavior | drawerHelpShotFocus | value | null | a[sidebar-menu-button] "Feedback" |
| behavior | drawerHelpOrder | value | null | ["a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| drawerProjectMenu | menu | value | null | {"x":83,"y":428,"width":192,"height":103} |
| drawerProjectMenu | gapFromTriggerEnd | value | null | -192 |
| drawerProjectMenu | topFromTriggerTop | value | null | 28 |
| drawerProjectMenu | bottomFromTriggerBottom | value | null | 107 |
| drawerProjectMenu | endFromTriggerEnd | value | null | 0 |
| drawerProjectMenu | items | value | null | ["View Project","Share Project","Delete Project"] |
| drawerProjectMenu | roles | value | null | ["menuitem","menuitem","separator","menuitem"] |
| drawerProjectMenu | focus | value | null | div role=menu[dropdown-menu-content] "Design Engineering" |
| drawerProjectMenu | afterArrowDown | value | null | a role=menuitem[dropdown-menu-link-item] "View Project" |
| drawerProjectMenu | afterEscape | value | null | button[sidebar-menu-action] "More for Design Engineering" |
| drawerProjectMenu | closed | value | null | true |
| drawerUserMenu | menu | value | null | {"x":8,"y":534.5,"width":271,"height":222.5} |
| drawerUserMenu | gapFromTriggerEnd | value | null | -271 |
| drawerUserMenu | topFromTriggerTop | value | null | -226 |
| drawerUserMenu | bottomFromTriggerBottom | value | null | -52 |
| drawerUserMenu | endFromTriggerEnd | value | null | 0 |
| drawerUserMenu | items | value | null | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| drawerUserMenu | roles | value | null | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| drawerUserMenu | focus | value | null | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| drawerUserMenu | afterArrowDown | value | null | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| drawerUserMenu | afterEscape | value | null | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| drawerUserMenu | closed | value | null | true |

## gallery-tablet-dark

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | frameShown | value | false | true |
| behavior | frameWidth | value | null | 718 |
| behavior | frameInnerWidth | value | null | 718 |
| behavior | background | value | null | rgb(10, 10, 10) |
| behavior | sections | value | null | [] |
| behavior | focusOrder | value | null | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \""] |
| behavior | drawer | value | null | {"tag":"dialog","role":null,"modal":null,"name":"c211-title","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"a[sidebar-menu-button] \"Acme IncEnterprise\""} |
| behavior | drawerFocusOrder | value | null | ["a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\""] |
| behavior | drawerStillOpen | value | null | 1 |
| behavior | drawerCloseFrom | value | null | a[sidebar-menu-button] "Feedback" |
| behavior | drawerClosedFocus | value | null | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerClosed | value | null | true |
| behavior | drawerProjectMenuHover | value | null | {"opacity":"1","color":"rgb(250, 250, 250)","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | scrolled | value | null | {"page":{"scrollHeight":2103,"clientHeight":817,"scrollable":true,"scrolledBy":1286,"atEnd":{"container":null,"drawer":null,"inset":{"x":0,"y":-1286,"width":718,"height":2102.63},"insetHeader":{"x":0,"y":-1286,"width":718,"height":64},"trigger":{"x":12,"y":-1268,"width":28,"height":28},"footer":null}},"content":null} |
| behavior | drawerScroll | value | null | {"start":{"pageScrollY":0,"contentScrollTop":0,"contentOverflows":false},"frame":{"x":25,"y":64,"width":718,"height":817},"overDrawer":{"point":{"x":169,"y":364},"pageHit":"iframe","frameHit":"a in sidebar-menu-button","received":["sidebar-menu-button"],"receivedByGalleryPage":[],"galleryScrolledBy":0,"pageScrollY":0,"contentScrollTop":0,"contentOverflows":false},"overBackdrop":{"point":{"x":343,"y":364},"pageHit":"iframe","frameHit":"dialog in sidebar","received":[],"receivedByGalleryPage":["div"],"galleryScrolledBy":600,"pageScrollY":0,"contentScrollTop":0,"contentOverflows":false},"drawerStillOpen":1,"escapeAfterWheelCloses":true} |
| behavior | drawerProjectMenuKeyboard | value | null | {"triggerFocus":"button[sidebar-menu-action] \"More for Design Engineering\"","motion":{"changedFrames":3,"firstChangeMs":50,"lastChangeMs":113,"animatedMs":63,"samples":[{"t":14,"value":"menu: 83,428 192×103 opacity=0 transform=none scale=none translate=none"},{"t":50,"value":"menu: 83,428 192×103 opacity=0.684802 transform=none scale=none translate=none"},{"t":82,"value":"menu: 83,428 192×103 opacity=0.934243 transform=none scale=none translate=none"},{"t":113,"value":"menu: 83,428 192×103 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"a role=menuitem[dropdown-menu-link-item] \"View Project\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":1,"firstChangeMs":14,"lastChangeMs":14,"animatedMs":0,"samples":[{"t":1,"value":"menu: 83,428 192×103 opacity=1 transform=none scale=none"},{"t":14,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-action] \"More for Design Engineering\"","closed":true} |
| behavior | drawerUserMenuKeyboard | value | null | {"triggerFocus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","motion":{"changedFrames":5,"firstChangeMs":64,"lastChangeMs":153,"animatedMs":89,"samples":[{"t":20,"value":"menu: 10,747 271×223 opacity=0 transform=none scale=none translate=none"},{"t":64,"value":"menu: 8,535 271×223 opacity=0.68579 transform=none scale=none translate=none"},{"t":97,"value":"menu: 8,535 271×223 opacity=0.839201 transform=none scale=none translate=none"},{"t":103,"value":"menu: 8,535 271×223 opacity=0.934184 transform=none scale=none translate=none"},{"t":124,"value":"menu: 8,535 271×223 opacity=0.984544 transform=none scale=none translate=none"},{"t":153,"value":"menu: 8,535 271×223 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":1,"firstChangeMs":8,"lastChangeMs":8,"animatedMs":0,"samples":[{"t":1,"value":"menu: 8,535 271×223 opacity=1 transform=none scale=none"},{"t":8,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","closed":true} |
| behavior | drawerOpenMotion | value | null | {"changedFrames":9,"firstChangeMs":74,"lastChangeMs":297,"animatedMs":223,"samples":[{"t":5,"value":"drawer: none \| overlay: none \| backdrop: none"},{"t":74,"value":"drawer: -40,0 288×817 opacity=0 transform=none translate=-40px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=0 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":89,"value":"drawer: -39,0 288×817 opacity=0.0172538 transform=none translate=-39.3098px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=0.441431 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":194,"value":"drawer: -6,0 288×817 opacity=0.862323 transform=none translate=-5.50708px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":256,"value":"drawer: 0,0 288×817 opacity=0.996147 transform=none translate=-0.15413px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":297,"value":"drawer: 0,0 288×817 opacity=1 transform=none translate=none background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"}]} |
| behavior | drawerMotion | value | null | {"transition-property":"opacity, translate, display, overlay","transition-duration":"0.2s","transition-timing-function":"cubic-bezier(0.4, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"} |
| behavior | drawerCloseMotion | value | null | {"changedFrames":9,"firstChangeMs":64,"lastChangeMs":222,"animatedMs":158,"samples":[{"t":21,"value":"drawer: 0,0 288×817 opacity=1 transform=none translate=0px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":64,"value":"drawer: -3,0 288×817 opacity=0.914453 transform=none translate=-3.42188px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=0.314095 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":92,"value":"drawer: -18,0 288×817 opacity=0.543571 transform=none translate=-18.2572px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=0.0661988 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":156,"value":"drawer: -37,0 288×817 opacity=0.0790233 transform=none translate=-36.8391px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=0 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":188,"value":"drawer: -39,0 288×817 opacity=0.0166012 transform=none translate=-39.3359px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=0 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":222,"value":"drawer: none \| overlay: none \| backdrop: none"}]} |
| behavior | drawerKeyboardStart | value | null | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerToggleFocus | value | null | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | drawerKeyboardEnter | value | null | ["Playground pages: open","Models pages: closed","Documentation pages: open","Settings pages: closed"] |
| behavior | drawerKeyboardSpace | value | null | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerPointer | value | null | ["Playground pages: open","Models pages: open","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerPointerBack | value | null | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerHelpFocus | value | null | {"focused":true,"inView":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","height":"28px","font-size":"12px"} |
| behavior | drawerHelpShotFocus | value | null | a[sidebar-menu-button] "Feedback" |
| behavior | drawerHelpOrder | value | null | ["a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| drawerProjectMenu | menu | value | null | {"x":83,"y":428,"width":192,"height":103} |
| drawerProjectMenu | gapFromTriggerEnd | value | null | -192 |
| drawerProjectMenu | topFromTriggerTop | value | null | 28 |
| drawerProjectMenu | bottomFromTriggerBottom | value | null | 107 |
| drawerProjectMenu | endFromTriggerEnd | value | null | 0 |
| drawerProjectMenu | items | value | null | ["View Project","Share Project","Delete Project"] |
| drawerProjectMenu | roles | value | null | ["menuitem","menuitem","separator","menuitem"] |
| drawerProjectMenu | focus | value | null | div role=menu[dropdown-menu-content] "Design Engineering" |
| drawerProjectMenu | afterArrowDown | value | null | a role=menuitem[dropdown-menu-link-item] "View Project" |
| drawerProjectMenu | afterEscape | value | null | button[sidebar-menu-action] "More for Design Engineering" |
| drawerProjectMenu | closed | value | null | true |
| drawerUserMenu | menu | value | null | {"x":8,"y":534.5,"width":271,"height":222.5} |
| drawerUserMenu | gapFromTriggerEnd | value | null | -271 |
| drawerUserMenu | topFromTriggerTop | value | null | -226 |
| drawerUserMenu | bottomFromTriggerBottom | value | null | -52 |
| drawerUserMenu | endFromTriggerEnd | value | null | 0 |
| drawerUserMenu | items | value | null | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| drawerUserMenu | roles | value | null | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| drawerUserMenu | focus | value | null | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| drawerUserMenu | afterArrowDown | value | null | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| drawerUserMenu | afterEscape | value | null | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| drawerUserMenu | closed | value | null | true |

## gallery-phone-light

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | frameShown | value | false | true |
| behavior | frameWidth | value | null | 340 |
| behavior | frameInnerWidth | value | null | 340 |
| behavior | background | value | null | rgb(255, 255, 255) |
| behavior | sections | value | null | [] |
| behavior | focusOrder | value | null | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \""] |
| behavior | drawer | value | null | {"tag":"dialog","role":null,"modal":null,"name":"c211-title","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"a[sidebar-menu-button] \"Acme IncEnterprise\""} |
| behavior | drawerFocusOrder | value | null | ["a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\""] |
| behavior | drawerStillOpen | value | null | 1 |
| behavior | drawerCloseFrom | value | null | a[sidebar-menu-button] "Feedback" |
| behavior | drawerClosedFocus | value | null | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerClosed | value | null | true |
| behavior | drawerProjectMenuHover | value | null | {"opacity":"1","color":"rgb(23, 23, 23)","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | scrolled | value | null | {"page":{"scrollHeight":1321,"clientHeight":673,"scrollable":true,"scrolledBy":648,"atEnd":{"container":null,"drawer":null,"inset":{"x":0,"y":-648,"width":340,"height":1320.75},"insetHeader":{"x":0,"y":-648,"width":340,"height":64},"trigger":{"x":12,"y":-630,"width":28,"height":28},"footer":null}},"content":null} |
| behavior | drawerScroll | value | null | {"start":{"pageScrollY":0,"contentScrollTop":11,"contentOverflows":true},"frame":{"x":25,"y":64,"width":340,"height":673},"overDrawer":{"point":{"x":169,"y":364},"pageHit":"iframe","frameHit":"a in sidebar-menu-button","received":["sidebar-menu-button"],"receivedByGalleryPage":[],"galleryScrolledBy":0,"pageScrollY":0,"contentScrollTop":19,"contentOverflows":true},"overBackdrop":{"point":{"x":343,"y":364},"pageHit":"iframe","frameHit":"dialog in sidebar","received":[],"receivedByGalleryPage":[],"galleryScrolledBy":600,"pageScrollY":0,"contentScrollTop":19,"contentOverflows":true},"drawerStillOpen":1,"escapeAfterWheelCloses":true} |
| behavior | drawerProjectMenuKeyboard | value | null | {"triggerFocus":"button[sidebar-menu-action] \"More for Design Engineering\"","motion":{"changedFrames":6,"firstChangeMs":41,"lastChangeMs":154,"animatedMs":113,"samples":[{"t":3,"value":"menu: none"},{"t":41,"value":"menu: 83,428 192×103 opacity=0 transform=none scale=none translate=none"},{"t":74,"value":"menu: 83,428 192×103 opacity=0.442445 transform=none scale=none translate=none"},{"t":91,"value":"menu: 83,428 192×103 opacity=0.686032 transform=none scale=none translate=none"},{"t":115,"value":"menu: 83,428 192×103 opacity=0.934273 transform=none scale=none translate=none"},{"t":137,"value":"menu: 83,428 192×103 opacity=0.984584 transform=none scale=none translate=none"},{"t":154,"value":"menu: 83,428 192×103 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"a role=menuitem[dropdown-menu-link-item] \"View Project\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":1,"firstChangeMs":12,"lastChangeMs":12,"animatedMs":0,"samples":[{"t":1,"value":"menu: 83,428 192×103 opacity=1 transform=none scale=none"},{"t":12,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-action] \"More for Design Engineering\"","closed":true} |
| behavior | drawerUserMenuKeyboard | value | null | {"triggerFocus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","motion":{"changedFrames":6,"firstChangeMs":84,"lastChangeMs":158,"animatedMs":74,"samples":[{"t":58,"value":"menu: 10,603 271×223 opacity=0 transform=none scale=none translate=none"},{"t":84,"value":"menu: 8,391 271×223 opacity=0.442151 transform=none scale=none translate=none"},{"t":90,"value":"menu: 8,391 271×223 opacity=0.684699 transform=none scale=none translate=none"},{"t":109,"value":"menu: 8,391 271×223 opacity=0.839238 transform=none scale=none translate=none"},{"t":121,"value":"menu: 8,391 271×223 opacity=0.93378 transform=none scale=none translate=none"},{"t":139,"value":"menu: 8,391 271×223 opacity=0.984744 transform=none scale=none translate=none"},{"t":158,"value":"menu: 8,391 271×223 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":1,"firstChangeMs":27,"lastChangeMs":27,"animatedMs":0,"samples":[{"t":1,"value":"menu: 8,391 271×223 opacity=1 transform=none scale=none"},{"t":27,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","closed":true} |
| behavior | drawerOpenMotion | value | null | {"changedFrames":12,"firstChangeMs":110,"lastChangeMs":353,"animatedMs":243,"samples":[{"t":15,"value":"drawer: none \| overlay: none \| backdrop: none"},{"t":110,"value":"drawer: -40,0 288×673 opacity=0 transform=none translate=-40px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":189,"value":"drawer: -31,0 288×673 opacity=0.236863 transform=none translate=-30.5255px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0.839412 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":240,"value":"drawer: -9,0 288×673 opacity=0.775706 transform=none translate=-8.97175px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":291,"value":"drawer: -2,0 288×673 opacity=0.95941 transform=none translate=-1.6236px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":353,"value":"drawer: 0,0 288×673 opacity=1 transform=none translate=none background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"}]} |
| behavior | drawerMotion | value | null | {"transition-property":"opacity, translate, display, overlay","transition-duration":"0.2s","transition-timing-function":"cubic-bezier(0.4, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"} |
| behavior | drawerCloseMotion | value | null | {"changedFrames":11,"firstChangeMs":70,"lastChangeMs":249,"animatedMs":179,"samples":[{"t":39,"value":"drawer: 0,0 288×673 opacity=1 transform=none translate=0px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":70,"value":"drawer: -1,0 288×673 opacity=0.982557 transform=none translate=-0.697715px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0.557039 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":118,"value":"drawer: -18,0 288×673 opacity=0.543059 transform=none translate=-18.2776px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0.0660328 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":168,"value":"drawer: -35,0 288×673 opacity=0.137325 transform=none translate=-34.507px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":216,"value":"drawer: -39,0 288×673 opacity=0.0166668 transform=none translate=-39.3333px background-color=oklch(0.985 0 0) \| overlay: none \| backdrop:  opacity=0 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":249,"value":"drawer: none \| overlay: none \| backdrop: none"}]} |
| behavior | drawerKeyboardStart | value | null | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerToggleFocus | value | null | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | drawerKeyboardEnter | value | null | ["Playground pages: open","Models pages: closed","Documentation pages: open","Settings pages: closed"] |
| behavior | drawerKeyboardSpace | value | null | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerPointer | value | null | ["Playground pages: open","Models pages: open","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerPointerBack | value | null | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerHelpFocus | value | null | {"focused":true,"inView":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","height":"28px","font-size":"12px"} |
| behavior | drawerHelpShotFocus | value | null | a[sidebar-menu-button] "Feedback" |
| behavior | drawerHelpOrder | value | null | ["a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| drawerProjectMenu | menu | value | null | {"x":83,"y":428,"width":192,"height":103} |
| drawerProjectMenu | gapFromTriggerEnd | value | null | -192 |
| drawerProjectMenu | topFromTriggerTop | value | null | 28 |
| drawerProjectMenu | bottomFromTriggerBottom | value | null | 107 |
| drawerProjectMenu | endFromTriggerEnd | value | null | 0 |
| drawerProjectMenu | items | value | null | ["View Project","Share Project","Delete Project"] |
| drawerProjectMenu | roles | value | null | ["menuitem","menuitem","separator","menuitem"] |
| drawerProjectMenu | focus | value | null | div role=menu[dropdown-menu-content] "Design Engineering" |
| drawerProjectMenu | afterArrowDown | value | null | a role=menuitem[dropdown-menu-link-item] "View Project" |
| drawerProjectMenu | afterEscape | value | null | button[sidebar-menu-action] "More for Design Engineering" |
| drawerProjectMenu | closed | value | null | true |
| drawerUserMenu | menu | value | null | {"x":8,"y":390.5,"width":271,"height":222.5} |
| drawerUserMenu | gapFromTriggerEnd | value | null | -271 |
| drawerUserMenu | topFromTriggerTop | value | null | -226 |
| drawerUserMenu | bottomFromTriggerBottom | value | null | -52 |
| drawerUserMenu | endFromTriggerEnd | value | null | 0 |
| drawerUserMenu | items | value | null | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| drawerUserMenu | roles | value | null | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| drawerUserMenu | focus | value | null | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| drawerUserMenu | afterArrowDown | value | null | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| drawerUserMenu | afterEscape | value | null | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| drawerUserMenu | closed | value | null | true |

## gallery-phone-dark

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | frameShown | value | false | true |
| behavior | frameWidth | value | null | 340 |
| behavior | frameInnerWidth | value | null | 340 |
| behavior | background | value | null | rgb(10, 10, 10) |
| behavior | sections | value | null | [] |
| behavior | focusOrder | value | null | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \""] |
| behavior | drawer | value | null | {"tag":"dialog","role":null,"modal":null,"name":"c211-title","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"a[sidebar-menu-button] \"Acme IncEnterprise\""} |
| behavior | drawerFocusOrder | value | null | ["a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\""] |
| behavior | drawerStillOpen | value | null | 1 |
| behavior | drawerCloseFrom | value | null | a[sidebar-menu-button] "Feedback" |
| behavior | drawerClosedFocus | value | null | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerClosed | value | null | true |
| behavior | drawerProjectMenuHover | value | null | {"opacity":"1","color":"rgb(250, 250, 250)","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | scrolled | value | null | {"page":{"scrollHeight":1321,"clientHeight":673,"scrollable":true,"scrolledBy":648,"atEnd":{"container":null,"drawer":null,"inset":{"x":0,"y":-648,"width":340,"height":1320.75},"insetHeader":{"x":0,"y":-648,"width":340,"height":64},"trigger":{"x":12,"y":-630,"width":28,"height":28},"footer":null}},"content":null} |
| behavior | drawerScroll | value | null | {"start":{"pageScrollY":0,"contentScrollTop":11,"contentOverflows":true},"frame":{"x":25,"y":64,"width":340,"height":673},"overDrawer":{"point":{"x":169,"y":364},"pageHit":"iframe","frameHit":"a in sidebar-menu-button","received":["sidebar-menu-button"],"receivedByGalleryPage":[],"galleryScrolledBy":0,"pageScrollY":0,"contentScrollTop":19,"contentOverflows":true},"overBackdrop":{"point":{"x":343,"y":364},"pageHit":"iframe","frameHit":"dialog in sidebar","received":[],"receivedByGalleryPage":[],"galleryScrolledBy":600,"pageScrollY":0,"contentScrollTop":19,"contentOverflows":true},"drawerStillOpen":1,"escapeAfterWheelCloses":true} |
| behavior | drawerProjectMenuKeyboard | value | null | {"triggerFocus":"button[sidebar-menu-action] \"More for Design Engineering\"","motion":{"changedFrames":6,"firstChangeMs":38,"lastChangeMs":120,"animatedMs":82,"samples":[{"t":12,"value":"menu: 83,428 192×103 opacity=0 transform=none scale=none translate=none"},{"t":38,"value":"menu: 83,428 192×103 opacity=0.441616 transform=none scale=none translate=none"},{"t":53,"value":"menu: 83,428 192×103 opacity=0.685515 transform=none scale=none translate=none"},{"t":70,"value":"menu: 83,428 192×103 opacity=0.839027 transform=none scale=none translate=none"},{"t":87,"value":"menu: 83,428 192×103 opacity=0.934082 transform=none scale=none translate=none"},{"t":103,"value":"menu: 83,428 192×103 opacity=0.984499 transform=none scale=none translate=none"},{"t":120,"value":"menu: 83,428 192×103 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"a role=menuitem[dropdown-menu-link-item] \"View Project\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Share Project\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Delete Project\"","closeMotion":{"changedFrames":1,"firstChangeMs":8,"lastChangeMs":8,"animatedMs":0,"samples":[{"t":1,"value":"menu: 83,428 192×103 opacity=1 transform=none scale=none"},{"t":8,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-action] \"More for Design Engineering\"","closed":true} |
| behavior | drawerUserMenuKeyboard | value | null | {"triggerFocus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","motion":{"changedFrames":5,"firstChangeMs":53,"lastChangeMs":118,"animatedMs":65,"samples":[{"t":18,"value":"menu: 10,603 271×223 opacity=0 transform=none scale=none translate=none"},{"t":53,"value":"menu: 8,391 271×223 opacity=0.685285 transform=none scale=none translate=none"},{"t":66,"value":"menu: 8,391 271×223 opacity=0.838881 transform=none scale=none translate=none"},{"t":82,"value":"menu: 8,391 271×223 opacity=0.934421 transform=none scale=none translate=none"},{"t":99,"value":"menu: 8,391 271×223 opacity=0.984651 transform=none scale=none translate=none"},{"t":118,"value":"menu: 8,391 271×223 opacity=1 transform=none scale=none translate=none"}]},"opened":true,"menuMotion":{"transition-property":"opacity","transition-duration":"0.1s","transition-timing-function":"cubic-bezier(0, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"},"afterEnter":"button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","afterArrowDown":"button role=menuitem[dropdown-menu-item] \"Account\"","afterEnd":"button role=menuitem[dropdown-menu-item] \"Log out\"","closeMotion":{"changedFrames":1,"firstChangeMs":9,"lastChangeMs":9,"animatedMs":0,"samples":[{"t":2,"value":"menu: 8,391 271×223 opacity=1 transform=none scale=none"},{"t":9,"value":"menu: none"}]},"afterEscape":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","closed":true} |
| behavior | drawerOpenMotion | value | null | {"changedFrames":13,"firstChangeMs":76,"lastChangeMs":281,"animatedMs":205,"samples":[{"t":14,"value":"drawer: none \| overlay: none \| backdrop: none"},{"t":76,"value":"drawer: -40,0 288×673 opacity=0 transform=none translate=-40px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=0 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":114,"value":"drawer: -37,0 288×673 opacity=0.0850972 transform=none translate=-36.5961px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=0.685078 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":180,"value":"drawer: -9,0 288×673 opacity=0.775763 transform=none translate=-8.96948px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":230,"value":"drawer: -2,0 288×673 opacity=0.959243 transform=none translate=-1.63029px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":281,"value":"drawer: 0,0 288×673 opacity=1 transform=none translate=none background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"}]} |
| behavior | drawerMotion | value | null | {"transition-property":"opacity, translate, display, overlay","transition-duration":"0.2s","transition-timing-function":"cubic-bezier(0.4, 0, 0.2, 1)","animation-name":"none","animation-duration":"0s","animation-timing-function":"ease"} |
| behavior | drawerCloseMotion | value | null | {"changedFrames":13,"firstChangeMs":37,"lastChangeMs":235,"animatedMs":198,"samples":[{"t":17,"value":"drawer: 0,0 288×673 opacity=1 transform=none translate=0px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=1 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":37,"value":"drawer: -1,0 288×673 opacity=0.982601 transform=none translate=-0.695979px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=0.557389 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":67,"value":"drawer: -9,0 288×673 opacity=0.764322 transform=none translate=-9.42713px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=0.161308 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":134,"value":"drawer: -35,0 288×673 opacity=0.137405 transform=none translate=-34.5038px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=0 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":184,"value":"drawer: -39,0 288×673 opacity=0.0165798 transform=none translate=-39.3368px background-color=oklch(0.205 0 0) \| overlay: none \| backdrop:  opacity=0 transform=none translate=none background-color=oklch(0 0 0 / 0.1)"},{"t":235,"value":"drawer: none \| overlay: none \| backdrop: none"}]} |
| behavior | drawerKeyboardStart | value | null | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerToggleFocus | value | null | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | drawerKeyboardEnter | value | null | ["Playground pages: open","Models pages: closed","Documentation pages: open","Settings pages: closed"] |
| behavior | drawerKeyboardSpace | value | null | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerPointer | value | null | ["Playground pages: open","Models pages: open","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerPointerBack | value | null | ["Playground pages: open","Models pages: closed","Documentation pages: closed","Settings pages: closed"] |
| behavior | drawerHelpFocus | value | null | {"focused":true,"inView":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","height":"28px","font-size":"12px"} |
| behavior | drawerHelpShotFocus | value | null | a[sidebar-menu-button] "Feedback" |
| behavior | drawerHelpOrder | value | null | ["a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| drawerProjectMenu | menu | value | null | {"x":83,"y":428,"width":192,"height":103} |
| drawerProjectMenu | gapFromTriggerEnd | value | null | -192 |
| drawerProjectMenu | topFromTriggerTop | value | null | 28 |
| drawerProjectMenu | bottomFromTriggerBottom | value | null | 107 |
| drawerProjectMenu | endFromTriggerEnd | value | null | 0 |
| drawerProjectMenu | items | value | null | ["View Project","Share Project","Delete Project"] |
| drawerProjectMenu | roles | value | null | ["menuitem","menuitem","separator","menuitem"] |
| drawerProjectMenu | focus | value | null | div role=menu[dropdown-menu-content] "Design Engineering" |
| drawerProjectMenu | afterArrowDown | value | null | a role=menuitem[dropdown-menu-link-item] "View Project" |
| drawerProjectMenu | afterEscape | value | null | button[sidebar-menu-action] "More for Design Engineering" |
| drawerProjectMenu | closed | value | null | true |
| drawerUserMenu | menu | value | null | {"x":8,"y":390.5,"width":271,"height":222.5} |
| drawerUserMenu | gapFromTriggerEnd | value | null | -271 |
| drawerUserMenu | topFromTriggerTop | value | null | -226 |
| drawerUserMenu | bottomFromTriggerBottom | value | null | -52 |
| drawerUserMenu | endFromTriggerEnd | value | null | 0 |
| drawerUserMenu | items | value | null | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| drawerUserMenu | roles | value | null | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| drawerUserMenu | focus | value | null | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| drawerUserMenu | afterArrowDown | value | null | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| drawerUserMenu | afterEscape | value | null | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| drawerUserMenu | closed | value | null | true |
