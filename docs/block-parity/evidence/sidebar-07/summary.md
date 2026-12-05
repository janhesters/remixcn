# Sidebar 07: shadcn against RemixCN after

Chromium 156.0.8078.4 (shadcn) and 156.0.8078.4 (RemixCN). Colors as painted sRGB; font families left out.

## standalone-desktop-light

Focus order by name differs. shadcn: Acme IncEnterprise → Playground → History → Starred → Settings → Models → Documentation → Settings → Design Engineering → More → Sales & Marketing → More → Travel → More → More → shadcnm@example.com. RemixCN: Acme IncEnterprise → Playground → History → Starred → Settings → Models → Documentation → Settings → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → AMAlex Morganalex@example.com.

Collapsed focus order by name differs. shadcn: Acme IncEnterprise → Playground → Models → Documentation → Settings → shadcnm@example.com → Toggle Sidebar → Build Your Application → outside the block → Acme IncEnterprise. RemixCN: Acme IncEnterprise → Playground → Models → Documentation → Settings → AMAlex Morganalex@example.com → Toggle Sidebar → Build Your Application → outside the block → Acme IncEnterprise.

Same on both: frameShown, frameWidth, frameInnerWidth, background, sections, keyboardStart, pointer, keyboardEnter, keyboardSpace, collapsedKeyboardEnter, reopened, projectMenuHover.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"Acme IncEnterprise\"","button[collapsible-trigger] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","button[collapsible-trigger] \"Models\"","button[collapsible-trigger] \"Documentation\"","button[collapsible-trigger] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["button[sidebar-menu-button] \"Acme IncEnterprise\"","summary[sidebar-menu-button] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","summary[sidebar-menu-button] \"Models\"","summary[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-button] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| behavior | hover | value | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"default"} | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"pointer"} |
| behavior | pointerFocus | value | button[collapsible-trigger] "Playground" | summary[sidebar-menu-button] "Playground" |
| behavior | triggerFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | collapsedTooltip | value | {"text":"ModelsModels","box":{"x":50,"y":94,"width":65,"height":28},"role":null,"styles":{"font-size":"12px","padding":"6px 12px","border-radius":"8px","background-color":"rgb(0, 0, 0)","color":"rgb(255, 255, 255)","box-shadow":"none"}} | {"text":"Models","box":{"x":44,"y":94,"width":62.69,"height":28},"role":"tooltip","styles":{"font-size":"12px","padding":"6px 12px","border-radius":"8px","background-color":"rgb(10, 10, 10)","color":"rgb(255, 255, 255)","box-shadow":"none"}} |
| behavior | collapsedKeyboardTooltip | value | [] | ["Documentation"] |
| behavior | collapsedKeyboardFocus | value | button[collapsible-trigger] "Documentation" | summary[sidebar-menu-button] "Documentation" |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | team | padding | 8px | 6px 8px |
| rest | team | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | team | cursor | default | pointer |
| rest | team | text-align | left | start |
| rest | teamLogo | cursor | default | pointer |
| rest | teamLogo | text-align | left | start |
| rest | teamLogoIcon | cursor | default | pointer |
| rest | teamLogoIcon | text-align | left | start |
| rest | teamText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | teamText | cursor | default | pointer |
| rest | teamText | text-align | left | start |
| rest | teamName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | teamName | cursor | default | pointer |
| rest | teamName | text-align | left | start |
| rest | teamPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | teamPlan | cursor | default | pointer |
| rest | teamPlan | text-align | left | start |
| rest | teamChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | teamChevron | cursor | default | pointer |
| rest | teamChevron | text-align | left | start |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | groupLabel | gap | normal | 8px |
| rest | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| rest | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sub | box.x | 23 | 22 |
| rest | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | subItem | box.x | 34 | 33 |
| rest | subButton | padding | 0px 8px | 4px 8px |
| rest | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| rest | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectButton | text-align | left | start |
| rest | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectIcon | text-align | left | start |
| rest | projectAction | width | 20px | 24px |
| rest | projectAction | height | 20px | 24px |
| rest | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectAction | cursor | default | pointer |
| rest | projectAction | box.x | 223 | 219 |
| rest | projectAction | box.y | 402 | 400 |
| rest | projectAction | box.width | 20 | 24 |
| rest | projectAction | box.height | 20 | 24 |
| rest | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectActionIcon | cursor | default | pointer |
| rest | projectActionIcon | box.x | 225 | 223 |
| rest | moreButton | padding | 8px | 6px 8px |
| rest | moreButton | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| rest | moreButton | cursor | default | pointer |
| rest | moreButton | text-align | left | start |
| rest | moreIcon | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| rest | moreIcon | cursor | default | pointer |
| rest | moreIcon | text-align | left | start |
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
| rest | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbLink | display | inline | block |
| rest | breadcrumbLink | width | auto | 134.672px |
| rest | breadcrumbLink | height | auto | 20px |
| rest | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbLink | box.y | 23 | 22 |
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
| rest | trigger | padding | 8px | 6px 8px |
| rest | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | trigger | cursor | default | pointer |
| rest | trigger | text-align | left | start |
| rest | openTrigger | padding | 8px | 6px 8px |
| rest | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | openTrigger | cursor | default | pointer |
| rest | openTrigger | text-align | left | start |
| rest | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | triggerIcon | cursor | default | pointer |
| rest | triggerIcon | text-align | left | start |
| rest | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| rest | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | chevron | cursor | default | pointer |
| rest | chevron | text-align | left | start |
| rest | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| rest | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | openChevron | cursor | default | pointer |
| rest | openChevron | text-align | left | start |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | team | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | team | cursor | default | pointer |
| collapsed | team | text-align | left | start |
| collapsed | teamLogo | cursor | default | pointer |
| collapsed | teamLogo | text-align | left | start |
| collapsed | teamLogoIcon | cursor | default | pointer |
| collapsed | teamLogoIcon | text-align | left | start |
| collapsed | teamText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | teamText | cursor | default | pointer |
| collapsed | teamText | text-align | left | start |
| collapsed | teamName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | teamName | cursor | default | pointer |
| collapsed | teamName | text-align | left | start |
| collapsed | teamPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | teamPlan | cursor | default | pointer |
| collapsed | teamPlan | text-align | left | start |
| collapsed | teamChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | teamChevron | cursor | default | pointer |
| collapsed | teamChevron | text-align | left | start |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | content | overflow | hidden | hidden auto |
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsed | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| collapsed | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| collapsed | breadcrumbLink | color | rgb(36, 36, 36) | rgb(103, 103, 103) |
| collapsed | breadcrumbLink | box.y | 15 | 14 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparator | box.x | 262 | 253.67 |
| collapsed | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparatorIcon | box.x | 262 | 253.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumbPage | box.x | 286 | 273.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | trigger | cursor | default | pointer |
| collapsed | trigger | text-align | left | start |
| collapsed | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | openTrigger | cursor | default | pointer |
| collapsed | openTrigger | text-align | left | start |
| collapsed | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | triggerIcon | cursor | default | pointer |
| collapsed | triggerIcon | text-align | left | start |
| collapsed | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | chevron | cursor | default | pointer |
| collapsed | chevron | text-align | left | start |
| collapsed | chevron | box.x | 95 | 93.14 |
| collapsed | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | openChevron | cursor | default | pointer |
| collapsed | openChevron | text-align | left | start |
| collapsed | openChevron | box.x | 121 | 118.83 |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"Acme IncEnterprise\"","button[collapsible-trigger] \"Playground\"","button[collapsible-trigger] \"Models\"","button[collapsible-trigger] \"Documentation\"","button[collapsible-trigger] \"Settings\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[dropdown-menu-trigger] \"Acme IncEnterprise\""] | ["button[sidebar-menu-button] \"Acme IncEnterprise\"","summary[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-button] \"Models\"","summary[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-button] \"Settings\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Acme IncEnterpriseTeamsAcme Inc⌘1Acme Co\"","button[sidebar-menu-button] \"Acme IncEnterprise\""] |
| teamMenu | menu | value | {"x":251,"y":8,"width":239,"height":207} | {"x":251,"y":8,"width":239,"height":203} |
| teamMenu | bottomFromTriggerBottom | value | 159 | 155 |
| teamMenu | roles | value | ["menuitem","menuitem","menuitem","separator","menuitem"] | ["group","menuitem","menuitem","menuitem","separator","group","menuitem"] |
| teamMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Acme Inc⌘1" | button role=menuitem[dropdown-menu-item] "Acme Inc⌘1" |
| teamMenu | afterEscape | value | button[dropdown-menu-trigger] "Acme IncEnterprise" | button[sidebar-menu-button] "Acme IncEnterprise" |
| teamMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | team | padding | 8px | 6px 8px |
| teamMenu | team | cursor | default | pointer |
| teamMenu | team | text-align | left | start |
| teamMenu | teamLogo | cursor | default | pointer |
| teamMenu | teamLogo | text-align | left | start |
| teamMenu | teamLogoIcon | cursor | default | pointer |
| teamMenu | teamLogoIcon | text-align | left | start |
| teamMenu | teamText | cursor | default | pointer |
| teamMenu | teamText | text-align | left | start |
| teamMenu | teamName | cursor | default | pointer |
| teamMenu | teamName | text-align | left | start |
| teamMenu | teamPlan | cursor | default | pointer |
| teamMenu | teamPlan | text-align | left | start |
| teamMenu | teamChevron | cursor | default | pointer |
| teamMenu | teamChevron | text-align | left | start |
| teamMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | groupLabel | gap | normal | 8px |
| teamMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| teamMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | sub | box.x | 23 | 22 |
| teamMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | subItem | box.x | 34 | 33 |
| teamMenu | subButton | padding | 0px 8px | 4px 8px |
| teamMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| teamMenu | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | projectButton | text-align | left | start |
| teamMenu | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | projectIcon | text-align | left | start |
| teamMenu | projectAction | width | 20px | 24px |
| teamMenu | projectAction | height | 20px | 24px |
| teamMenu | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | projectAction | cursor | default | pointer |
| teamMenu | projectAction | box.x | 223 | 219 |
| teamMenu | projectAction | box.y | 402 | 400 |
| teamMenu | projectAction | box.width | 20 | 24 |
| teamMenu | projectAction | box.height | 20 | 24 |
| teamMenu | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | projectActionIcon | cursor | default | pointer |
| teamMenu | projectActionIcon | box.x | 225 | 223 |
| teamMenu | moreButton | padding | 8px | 6px 8px |
| teamMenu | moreButton | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| teamMenu | moreButton | cursor | default | pointer |
| teamMenu | moreButton | text-align | left | start |
| teamMenu | moreIcon | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| teamMenu | moreIcon | cursor | default | pointer |
| teamMenu | moreIcon | text-align | left | start |
| teamMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | user | padding | 8px | 6px 8px |
| teamMenu | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | user | cursor | default | pointer |
| teamMenu | user | text-align | left | start |
| teamMenu | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | avatar | border-radius | 10px | 9999px |
| teamMenu | avatar | cursor | default | pointer |
| teamMenu | avatar | overflow | hidden | visible |
| teamMenu | avatar | text-align | left | start |
| teamMenu | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | userText | cursor | default | pointer |
| teamMenu | userText | text-align | left | start |
| teamMenu | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | userName | cursor | default | pointer |
| teamMenu | userName | text-align | left | start |
| teamMenu | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | userEmail | cursor | default | pointer |
| teamMenu | userEmail | text-align | left | start |
| teamMenu | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | userChevron | cursor | default | pointer |
| teamMenu | userChevron | text-align | left | start |
| teamMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | insetHeader | padding | 0px | 0px 16px |
| teamMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | sidebarTrigger | padding | 0px | 4px 0px |
| teamMenu | sidebarTrigger | gap | 8px | normal |
| teamMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | cursor | default | pointer |
| teamMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | sidebarTriggerIcon | cursor | default | pointer |
| teamMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| teamMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| teamMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| teamMenu | breadcrumbList | width | 263px | 247.844px |
| teamMenu | breadcrumbList | gap | 10px | 6px |
| teamMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| teamMenu | breadcrumbList | box.width | 263 | 247.84 |
| teamMenu | breadcrumbLink | display | inline | block |
| teamMenu | breadcrumbLink | width | auto | 134.672px |
| teamMenu | breadcrumbLink | height | auto | 20px |
| teamMenu | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| teamMenu | breadcrumbLink | box.y | 23 | 22 |
| teamMenu | breadcrumbLink | box.width | 139 | 134.67 |
| teamMenu | breadcrumbLink | box.height | 18 | 20 |
| teamMenu | breadcrumbSeparator | display | block | flex |
| teamMenu | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| teamMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| teamMenu | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| teamMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| teamMenu | breadcrumbPage | width | 90px | 87.1719px |
| teamMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | breadcrumbPage | box.x | 494 | 481.67 |
| teamMenu | breadcrumbPage | box.width | 90 | 87.17 |
| teamMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | menu | display | block | flex |
| teamMenu | menu | height | 207px | 203px |
| teamMenu | menu | margin | 0px | 0px 5px 5px 4px |
| teamMenu | menu | font-size | 16px | 14px |
| teamMenu | menu | line-height | 24px | 20px |
| teamMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| teamMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| teamMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| teamMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| teamMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| teamMenu | menu | box.height | 207 | 203 |
| teamMenu | menuLabel | height | 28px | 24px |
| teamMenu | menuLabel | padding | 6px 8px | 4px 6px |
| teamMenu | menuLabel | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| teamMenu | menuLabel | box.height | 28 | 24 |
| teamMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | menuItem | border-radius | 6px | 8px |
| teamMenu | menuItem | box.y | 41 | 37 |
| teamMenu | menuShortcut | width | 13.4062px | 24.0781px |
| teamMenu | menuShortcut | padding | 0px | 0px 0px 0px 8px |
| teamMenu | menuShortcut | margin | 0px 0px 0px 100.594px | 0px 0px 0px 90.5625px |
| teamMenu | menuShortcut | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| teamMenu | menuShortcut | box.x | 463.59 | 452.92 |
| teamMenu | menuShortcut | box.y | 53 | 49 |
| teamMenu | menuShortcut | box.width | 13.41 | 24.08 |
| teamMenu | menuSeparator | font-size | 16px | 14px |
| teamMenu | menuSeparator | line-height | 24px | 20px |
| teamMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| teamMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| teamMenu | menuSeparator | box.y | 165 | 161 |
| teamMenu | trigger | padding | 8px | 6px 8px |
| teamMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | trigger | cursor | default | pointer |
| teamMenu | trigger | text-align | left | start |
| teamMenu | openTrigger | padding | 8px | 6px 8px |
| teamMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | openTrigger | cursor | default | pointer |
| teamMenu | openTrigger | text-align | left | start |
| teamMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | triggerIcon | cursor | default | pointer |
| teamMenu | triggerIcon | text-align | left | start |
| teamMenu | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| teamMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | chevron | cursor | default | pointer |
| teamMenu | chevron | text-align | left | start |
| teamMenu | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| teamMenu | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | openChevron | cursor | default | pointer |
| teamMenu | openChevron | text-align | left | start |
| projectMenu | menu | value | {"x":247,"y":402,"width":192,"height":115} | {"x":247,"y":400,"width":131.94,"height":103} |
| projectMenu | bottomFromTriggerBottom | value | 95 | 79 |
| projectMenu | endFromTriggerEnd | value | 196 | 136 |
| projectMenu | focus | value | div role=menu[dropdown-menu-content] "View ProjectShare ProjectDelete Project" | div role=menu[dropdown-menu-content] "Design Engineering" |
| projectMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "View Project" | a role=menuitem[dropdown-menu-link-item] "View Project" |
| projectMenu | afterEscape | value | button[dropdown-menu-trigger] "More" | button[sidebar-menu-action] "More for Design Engineering" |
| projectMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | team | padding | 8px | 6px 8px |
| projectMenu | team | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | team | cursor | default | pointer |
| projectMenu | team | text-align | left | start |
| projectMenu | teamLogo | cursor | default | pointer |
| projectMenu | teamLogo | text-align | left | start |
| projectMenu | teamLogoIcon | cursor | default | pointer |
| projectMenu | teamLogoIcon | text-align | left | start |
| projectMenu | teamText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | teamText | cursor | default | pointer |
| projectMenu | teamText | text-align | left | start |
| projectMenu | teamName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | teamName | cursor | default | pointer |
| projectMenu | teamName | text-align | left | start |
| projectMenu | teamPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | teamPlan | cursor | default | pointer |
| projectMenu | teamPlan | text-align | left | start |
| projectMenu | teamChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | teamChevron | cursor | default | pointer |
| projectMenu | teamChevron | text-align | left | start |
| projectMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | groupLabel | gap | normal | 8px |
| projectMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| projectMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sub | box.x | 23 | 22 |
| projectMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | subItem | box.x | 34 | 33 |
| projectMenu | subButton | padding | 0px 8px | 4px 8px |
| projectMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| projectMenu | projectAction | box.x | 223 | 219 |
| projectMenu | projectAction | box.y | 402 | 400 |
| projectMenu | projectAction | box.width | 20 | 24 |
| projectMenu | projectAction | box.height | 20 | 24 |
| projectMenu | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | projectActionIcon | cursor | default | pointer |
| projectMenu | projectActionIcon | box.x | 225 | 223 |
| projectMenu | moreButton | padding | 8px | 6px 8px |
| projectMenu | moreButton | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| projectMenu | moreButton | cursor | default | pointer |
| projectMenu | moreButton | text-align | left | start |
| projectMenu | moreIcon | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| projectMenu | moreIcon | cursor | default | pointer |
| projectMenu | moreIcon | text-align | left | start |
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
| projectMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| projectMenu | breadcrumbLink | box.y | 23 | 22 |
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
| projectMenu | menu | width | 192px | 131.938px |
| projectMenu | menu | height | 115px | 103px |
| projectMenu | menu | margin | 0px | 0px 5px 5px 4px |
| projectMenu | menu | font-size | 16px | 14px |
| projectMenu | menu | line-height | 24px | 20px |
| projectMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| projectMenu | menu | box.y | 402 | 400 |
| projectMenu | menu | box.width | 192 | 131.94 |
| projectMenu | menu | box.height | 115 | 103 |
| projectMenu | menuItem | width | 182px | 121.938px |
| projectMenu | menuItem | height | 32px | 28px |
| projectMenu | menuItem | padding | 6px 8px | 4px 6px |
| projectMenu | menuItem | gap | 8px | 6px |
| projectMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menuItem | border-radius | 6px | 8px |
| projectMenu | menuItem | box.y | 407 | 405 |
| projectMenu | menuItem | box.width | 182 | 121.94 |
| projectMenu | menuItem | box.height | 32 | 28 |
| projectMenu | menuItemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| projectMenu | menuItemIcon | box.x | 260 | 258 |
| projectMenu | menuItemIcon | box.y | 415 | 411 |
| projectMenu | menuDestructive | shown | no | yes |
| projectMenu | menuSeparator | width | 190px | 129.938px |
| projectMenu | menuSeparator | font-size | 16px | 14px |
| projectMenu | menuSeparator | line-height | 24px | 20px |
| projectMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| projectMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| projectMenu | menuSeparator | box.y | 475 | 465 |
| projectMenu | menuSeparator | box.width | 190 | 129.94 |
| projectMenu | trigger | padding | 8px | 6px 8px |
| projectMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | trigger | cursor | default | pointer |
| projectMenu | trigger | text-align | left | start |
| projectMenu | openTrigger | padding | 8px | 6px 8px |
| projectMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | openTrigger | cursor | default | pointer |
| projectMenu | openTrigger | text-align | left | start |
| projectMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | triggerIcon | cursor | default | pointer |
| projectMenu | triggerIcon | text-align | left | start |
| projectMenu | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| projectMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | chevron | cursor | default | pointer |
| projectMenu | chevron | text-align | left | start |
| projectMenu | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| projectMenu | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | openChevron | cursor | default | pointer |
| projectMenu | openChevron | text-align | left | start |
| userMenu | menu | value | {"x":251,"y":550,"width":239,"height":242.5} | {"x":251,"y":569.5,"width":239,"height":222.5} |
| userMenu | topFromTriggerTop | value | -194 | -174 |
| userMenu | bottomFromTriggerBottom | value | 1 | 0 |
| userMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| userMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| userMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| userMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| userMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| userMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | team | padding | 8px | 6px 8px |
| userMenu | team | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | team | cursor | default | pointer |
| userMenu | team | text-align | left | start |
| userMenu | teamLogo | cursor | default | pointer |
| userMenu | teamLogo | text-align | left | start |
| userMenu | teamLogoIcon | cursor | default | pointer |
| userMenu | teamLogoIcon | text-align | left | start |
| userMenu | teamText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | teamText | cursor | default | pointer |
| userMenu | teamText | text-align | left | start |
| userMenu | teamName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | teamName | cursor | default | pointer |
| userMenu | teamName | text-align | left | start |
| userMenu | teamPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | teamPlan | cursor | default | pointer |
| userMenu | teamPlan | text-align | left | start |
| userMenu | teamChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | teamChevron | cursor | default | pointer |
| userMenu | teamChevron | text-align | left | start |
| userMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | groupLabel | gap | normal | 8px |
| userMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| userMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sub | box.x | 23 | 22 |
| userMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | subItem | box.x | 34 | 33 |
| userMenu | subButton | padding | 0px 8px | 4px 8px |
| userMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| userMenu | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectButton | text-align | left | start |
| userMenu | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectIcon | text-align | left | start |
| userMenu | projectAction | width | 20px | 24px |
| userMenu | projectAction | height | 20px | 24px |
| userMenu | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectAction | cursor | default | pointer |
| userMenu | projectAction | box.x | 223 | 219 |
| userMenu | projectAction | box.y | 402 | 400 |
| userMenu | projectAction | box.width | 20 | 24 |
| userMenu | projectAction | box.height | 20 | 24 |
| userMenu | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectActionIcon | cursor | default | pointer |
| userMenu | projectActionIcon | box.x | 225 | 223 |
| userMenu | moreButton | padding | 8px | 6px 8px |
| userMenu | moreButton | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| userMenu | moreButton | cursor | default | pointer |
| userMenu | moreButton | text-align | left | start |
| userMenu | moreIcon | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| userMenu | moreIcon | cursor | default | pointer |
| userMenu | moreIcon | text-align | left | start |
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
| userMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| userMenu | breadcrumbLink | box.y | 23 | 22 |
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
| userMenu | menu | box.y | 550 | 569.5 |
| userMenu | menu | box.height | 242.5 | 222.5 |
| userMenu | menuLabel | display | block | flex |
| userMenu | menuLabel | padding | 0px | 6px 4px |
| userMenu | menuLabel | gap | normal | 8px |
| userMenu | menuLabel | font-size | 14px | 12px |
| userMenu | menuLabel | line-height | 20px | 16px |
| userMenu | menuLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuLabel | box.y | 555 | 574.5 |
| userMenu | menuItem | height | 32px | 28px |
| userMenu | menuItem | padding | 6px 8px | 4px 6px |
| userMenu | menuItem | gap | 8px | 6px |
| userMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuItem | border-radius | 6px | 8px |
| userMenu | menuItem | box.y | 609.5 | 629 |
| userMenu | menuItem | box.height | 32 | 28 |
| userMenu | menuItemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| userMenu | menuItemIcon | box.x | 264 | 262 |
| userMenu | menuItemIcon | box.y | 617.5 | 635 |
| userMenu | menuSeparator | font-size | 16px | 14px |
| userMenu | menuSeparator | line-height | 24px | 20px |
| userMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| userMenu | menuSeparator | box.y | 604.5 | 624 |
| userMenu | menuAvatar | font-size | 14px | 12px |
| userMenu | menuAvatar | line-height | 20px | 16px |
| userMenu | menuAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuAvatar | border-radius | 10px | 9999px |
| userMenu | menuAvatar | overflow | hidden | visible |
| userMenu | menuAvatar | text-align | left | start |
| userMenu | menuAvatar | box.y | 561.75 | 581.25 |
| userMenu | trigger | padding | 8px | 6px 8px |
| userMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | trigger | cursor | default | pointer |
| userMenu | trigger | text-align | left | start |
| userMenu | openTrigger | padding | 8px | 6px 8px |
| userMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | openTrigger | cursor | default | pointer |
| userMenu | openTrigger | text-align | left | start |
| userMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | triggerIcon | cursor | default | pointer |
| userMenu | triggerIcon | text-align | left | start |
| userMenu | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| userMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | chevron | cursor | default | pointer |
| userMenu | chevron | text-align | left | start |
| userMenu | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| userMenu | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | openChevron | cursor | default | pointer |
| userMenu | openChevron | text-align | left | start |
| collapsedTeamMenu | menu | value | {"x":44,"y":8,"width":224,"height":207} | {"x":44,"y":8,"width":164,"height":203} |
| collapsedTeamMenu | bottomFromTriggerBottom | value | 175 | 171 |
| collapsedTeamMenu | endFromTriggerEnd | value | 228 | 168 |
| collapsedTeamMenu | roles | value | ["menuitem","menuitem","menuitem","separator","menuitem"] | ["group","menuitem","menuitem","menuitem","separator","group","menuitem"] |
| collapsedTeamMenu | focus | value | div role=menuitem[dropdown-menu-item] "Acme Inc⌘1" | button role=menuitem[dropdown-menu-item] "Acme Inc⌘1" |
| collapsedTeamMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Acme Corp.⌘2" | button role=menuitem[dropdown-menu-item] "Acme Corp.⌘2" |
| collapsedTeamMenu | beforeEnter | value | div role=menuitem[dropdown-menu-item] "Evil Corp.⌘3" | button role=menuitem[dropdown-menu-item] "Evil Corp.⌘3" |
| collapsedTeamMenu | afterEnter | value | {"closed":true,"team":"Evil Corp.Free","focus":"button[dropdown-menu-trigger] \"Evil Corp.Free\"","state":"collapsed"} | {"closed":true,"team":"Evil Corp.Free","focus":"button[sidebar-menu-button] \"Evil Corp.Free\"","state":"collapsed"} |
| collapsedTeamMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | team | cursor | default | pointer |
| collapsedTeamMenu | team | text-align | left | start |
| collapsedTeamMenu | teamLogo | cursor | default | pointer |
| collapsedTeamMenu | teamLogo | text-align | left | start |
| collapsedTeamMenu | teamLogoIcon | cursor | default | pointer |
| collapsedTeamMenu | teamLogoIcon | text-align | left | start |
| collapsedTeamMenu | teamText | cursor | default | pointer |
| collapsedTeamMenu | teamText | text-align | left | start |
| collapsedTeamMenu | teamName | cursor | default | pointer |
| collapsedTeamMenu | teamName | text-align | left | start |
| collapsedTeamMenu | teamPlan | cursor | default | pointer |
| collapsedTeamMenu | teamPlan | text-align | left | start |
| collapsedTeamMenu | teamChevron | cursor | default | pointer |
| collapsedTeamMenu | teamChevron | text-align | left | start |
| collapsedTeamMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | content | overflow | hidden | hidden auto |
| collapsedTeamMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | groupLabel | gap | normal | 8px |
| collapsedTeamMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsedTeamMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | user | cursor | default | pointer |
| collapsedTeamMenu | user | text-align | left | start |
| collapsedTeamMenu | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | avatar | border-radius | 10px | 9999px |
| collapsedTeamMenu | avatar | cursor | default | pointer |
| collapsedTeamMenu | avatar | overflow | hidden | visible |
| collapsedTeamMenu | avatar | text-align | left | start |
| collapsedTeamMenu | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | userText | cursor | default | pointer |
| collapsedTeamMenu | userText | text-align | left | start |
| collapsedTeamMenu | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | userName | cursor | default | pointer |
| collapsedTeamMenu | userName | text-align | left | start |
| collapsedTeamMenu | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | userEmail | cursor | default | pointer |
| collapsedTeamMenu | userEmail | text-align | left | start |
| collapsedTeamMenu | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | userChevron | cursor | default | pointer |
| collapsedTeamMenu | userChevron | text-align | left | start |
| collapsedTeamMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | insetHeader | padding | 0px | 0px 16px |
| collapsedTeamMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | sidebarTrigger | padding | 0px | 4px 0px |
| collapsedTeamMenu | sidebarTrigger | gap | 8px | normal |
| collapsedTeamMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | cursor | default | pointer |
| collapsedTeamMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | sidebarTriggerIcon | cursor | default | pointer |
| collapsedTeamMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsedTeamMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsedTeamMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsedTeamMenu | breadcrumbList | width | 263px | 247.844px |
| collapsedTeamMenu | breadcrumbList | gap | 10px | 6px |
| collapsedTeamMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedTeamMenu | breadcrumbList | box.width | 263 | 247.84 |
| collapsedTeamMenu | breadcrumbLink | display | inline | block |
| collapsedTeamMenu | breadcrumbLink | width | auto | 134.672px |
| collapsedTeamMenu | breadcrumbLink | height | auto | 20px |
| collapsedTeamMenu | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedTeamMenu | breadcrumbLink | box.y | 15 | 14 |
| collapsedTeamMenu | breadcrumbLink | box.width | 139 | 134.67 |
| collapsedTeamMenu | breadcrumbLink | box.height | 18 | 20 |
| collapsedTeamMenu | breadcrumbSeparator | display | block | flex |
| collapsedTeamMenu | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedTeamMenu | breadcrumbSeparator | box.x | 262 | 253.67 |
| collapsedTeamMenu | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedTeamMenu | breadcrumbSeparatorIcon | box.x | 262 | 253.67 |
| collapsedTeamMenu | breadcrumbPage | width | 90px | 87.1719px |
| collapsedTeamMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | breadcrumbPage | box.x | 286 | 273.67 |
| collapsedTeamMenu | breadcrumbPage | box.width | 90 | 87.17 |
| collapsedTeamMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | menu | display | block | flex |
| collapsedTeamMenu | menu | width | 224px | 164px |
| collapsedTeamMenu | menu | height | 207px | 203px |
| collapsedTeamMenu | menu | margin | 0px | 0px 5px 5px 4px |
| collapsedTeamMenu | menu | font-size | 16px | 14px |
| collapsedTeamMenu | menu | line-height | 24px | 20px |
| collapsedTeamMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedTeamMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedTeamMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedTeamMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedTeamMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| collapsedTeamMenu | menu | box.width | 224 | 164 |
| collapsedTeamMenu | menu | box.height | 207 | 203 |
| collapsedTeamMenu | menuLabel | width | 214px | 154px |
| collapsedTeamMenu | menuLabel | height | 28px | 24px |
| collapsedTeamMenu | menuLabel | padding | 6px 8px | 4px 6px |
| collapsedTeamMenu | menuLabel | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedTeamMenu | menuLabel | box.width | 214 | 154 |
| collapsedTeamMenu | menuLabel | box.height | 28 | 24 |
| collapsedTeamMenu | menuItem | width | 214px | 154px |
| collapsedTeamMenu | menuItem | border-radius | 6px | 8px |
| collapsedTeamMenu | menuItem | outline | none | rgb(115, 115, 115) solid 2px |
| collapsedTeamMenu | menuItem | outline-offset | 0px | 2px |
| collapsedTeamMenu | menuItem | box.y | 41 | 37 |
| collapsedTeamMenu | menuItem | box.width | 214 | 154 |
| collapsedTeamMenu | menuShortcut | width | 13.4062px | 24.0781px |
| collapsedTeamMenu | menuShortcut | padding | 0px | 0px 0px 0px 8px |
| collapsedTeamMenu | menuShortcut | margin | 0px 0px 0px 85.5938px | 0px 0px 0px 15.5625px |
| collapsedTeamMenu | menuShortcut | color | rgb(115, 115, 115) | rgb(23, 23, 23) |
| collapsedTeamMenu | menuShortcut | box.x | 241.59 | 170.92 |
| collapsedTeamMenu | menuShortcut | box.y | 53 | 49 |
| collapsedTeamMenu | menuShortcut | box.width | 13.41 | 24.08 |
| collapsedTeamMenu | menuSeparator | width | 222px | 162px |
| collapsedTeamMenu | menuSeparator | font-size | 16px | 14px |
| collapsedTeamMenu | menuSeparator | line-height | 24px | 20px |
| collapsedTeamMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsedTeamMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| collapsedTeamMenu | menuSeparator | box.y | 165 | 161 |
| collapsedTeamMenu | menuSeparator | box.width | 222 | 162 |
| collapsedTeamMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | trigger | cursor | default | pointer |
| collapsedTeamMenu | trigger | text-align | left | start |
| collapsedTeamMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | openTrigger | cursor | default | pointer |
| collapsedTeamMenu | openTrigger | text-align | left | start |
| collapsedTeamMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | triggerIcon | cursor | default | pointer |
| collapsedTeamMenu | triggerIcon | text-align | left | start |
| collapsedTeamMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | chevron | cursor | default | pointer |
| collapsedTeamMenu | chevron | text-align | left | start |
| collapsedTeamMenu | chevron | box.x | 95 | 93.14 |
| collapsedTeamMenu | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | openChevron | cursor | default | pointer |
| collapsedTeamMenu | openChevron | text-align | left | start |
| collapsedTeamMenu | openChevron | box.x | 121 | 118.83 |
| collapsedUserMenu | menu | value | {"x":44,"y":550,"width":224,"height":242.5} | {"x":44,"y":569.5,"width":163.56,"height":222.5} |
| collapsedUserMenu | topFromTriggerTop | value | -210 | -190 |
| collapsedUserMenu | bottomFromTriggerBottom | value | 1 | 0 |
| collapsedUserMenu | endFromTriggerEnd | value | 228 | 168 |
| collapsedUserMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| collapsedUserMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| collapsedUserMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| collapsedUserMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| collapsedUserMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| collapsedUserMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | team | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | team | cursor | default | pointer |
| collapsedUserMenu | team | text-align | left | start |
| collapsedUserMenu | teamLogo | cursor | default | pointer |
| collapsedUserMenu | teamLogo | text-align | left | start |
| collapsedUserMenu | teamLogoIcon | cursor | default | pointer |
| collapsedUserMenu | teamLogoIcon | text-align | left | start |
| collapsedUserMenu | teamLogoIcon | icon | 1ba5795a | 109079b9 |
| collapsedUserMenu | teamText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | teamText | cursor | default | pointer |
| collapsedUserMenu | teamText | text-align | left | start |
| collapsedUserMenu | teamName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | teamName | cursor | default | pointer |
| collapsedUserMenu | teamName | text-align | left | start |
| collapsedUserMenu | teamPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | teamPlan | cursor | default | pointer |
| collapsedUserMenu | teamPlan | text-align | left | start |
| collapsedUserMenu | teamChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | teamChevron | cursor | default | pointer |
| collapsedUserMenu | teamChevron | text-align | left | start |
| collapsedUserMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | content | overflow | hidden | hidden auto |
| collapsedUserMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | groupLabel | gap | normal | 8px |
| collapsedUserMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsedUserMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | user | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsedUserMenu | user | cursor | default | pointer |
| collapsedUserMenu | user | text-align | left | start |
| collapsedUserMenu | avatar | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsedUserMenu | avatar | border-radius | 10px | 9999px |
| collapsedUserMenu | avatar | cursor | default | pointer |
| collapsedUserMenu | avatar | overflow | hidden | visible |
| collapsedUserMenu | avatar | text-align | left | start |
| collapsedUserMenu | userText | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsedUserMenu | userText | cursor | default | pointer |
| collapsedUserMenu | userText | text-align | left | start |
| collapsedUserMenu | userName | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsedUserMenu | userName | cursor | default | pointer |
| collapsedUserMenu | userName | text-align | left | start |
| collapsedUserMenu | userEmail | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsedUserMenu | userEmail | cursor | default | pointer |
| collapsedUserMenu | userEmail | text-align | left | start |
| collapsedUserMenu | userChevron | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsedUserMenu | userChevron | cursor | default | pointer |
| collapsedUserMenu | userChevron | text-align | left | start |
| collapsedUserMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | insetHeader | padding | 0px | 0px 16px |
| collapsedUserMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | sidebarTrigger | padding | 0px | 4px 0px |
| collapsedUserMenu | sidebarTrigger | gap | 8px | normal |
| collapsedUserMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | cursor | default | pointer |
| collapsedUserMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | sidebarTriggerIcon | cursor | default | pointer |
| collapsedUserMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsedUserMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsedUserMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsedUserMenu | breadcrumbList | width | 263px | 247.844px |
| collapsedUserMenu | breadcrumbList | gap | 10px | 6px |
| collapsedUserMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedUserMenu | breadcrumbList | box.width | 263 | 247.84 |
| collapsedUserMenu | breadcrumbLink | display | inline | block |
| collapsedUserMenu | breadcrumbLink | width | auto | 134.672px |
| collapsedUserMenu | breadcrumbLink | height | auto | 20px |
| collapsedUserMenu | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedUserMenu | breadcrumbLink | box.y | 15 | 14 |
| collapsedUserMenu | breadcrumbLink | box.width | 139 | 134.67 |
| collapsedUserMenu | breadcrumbLink | box.height | 18 | 20 |
| collapsedUserMenu | breadcrumbSeparator | display | block | flex |
| collapsedUserMenu | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedUserMenu | breadcrumbSeparator | box.x | 262 | 253.67 |
| collapsedUserMenu | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedUserMenu | breadcrumbSeparatorIcon | box.x | 262 | 253.67 |
| collapsedUserMenu | breadcrumbPage | width | 90px | 87.1719px |
| collapsedUserMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | breadcrumbPage | box.x | 286 | 273.67 |
| collapsedUserMenu | breadcrumbPage | box.width | 90 | 87.17 |
| collapsedUserMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | menu | display | block | flex |
| collapsedUserMenu | menu | width | 224px | 163.562px |
| collapsedUserMenu | menu | height | 242.5px | 222.5px |
| collapsedUserMenu | menu | margin | 0px | 5px 5px 0px 4px |
| collapsedUserMenu | menu | font-size | 16px | 14px |
| collapsedUserMenu | menu | line-height | 24px | 20px |
| collapsedUserMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedUserMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedUserMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedUserMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedUserMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| collapsedUserMenu | menu | box.y | 550 | 569.5 |
| collapsedUserMenu | menu | box.width | 224 | 163.56 |
| collapsedUserMenu | menu | box.height | 242.5 | 222.5 |
| collapsedUserMenu | menuLabel | display | block | flex |
| collapsedUserMenu | menuLabel | width | 214px | 153.562px |
| collapsedUserMenu | menuLabel | padding | 0px | 6px 4px |
| collapsedUserMenu | menuLabel | gap | normal | 8px |
| collapsedUserMenu | menuLabel | font-size | 14px | 12px |
| collapsedUserMenu | menuLabel | line-height | 20px | 16px |
| collapsedUserMenu | menuLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | menuLabel | box.y | 555 | 574.5 |
| collapsedUserMenu | menuLabel | box.width | 214 | 153.56 |
| collapsedUserMenu | menuItem | width | 214px | 153.562px |
| collapsedUserMenu | menuItem | height | 32px | 28px |
| collapsedUserMenu | menuItem | padding | 6px 8px | 4px 6px |
| collapsedUserMenu | menuItem | gap | 8px | 6px |
| collapsedUserMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | menuItem | border-radius | 6px | 8px |
| collapsedUserMenu | menuItem | box.y | 609.5 | 629 |
| collapsedUserMenu | menuItem | box.width | 214 | 153.56 |
| collapsedUserMenu | menuItem | box.height | 32 | 28 |
| collapsedUserMenu | menuItemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| collapsedUserMenu | menuItemIcon | box.x | 57 | 55 |
| collapsedUserMenu | menuItemIcon | box.y | 617.5 | 635 |
| collapsedUserMenu | menuSeparator | width | 222px | 161.562px |
| collapsedUserMenu | menuSeparator | font-size | 16px | 14px |
| collapsedUserMenu | menuSeparator | line-height | 24px | 20px |
| collapsedUserMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsedUserMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| collapsedUserMenu | menuSeparator | box.y | 604.5 | 624 |
| collapsedUserMenu | menuSeparator | box.width | 222 | 161.56 |
| collapsedUserMenu | menuAvatar | font-size | 14px | 12px |
| collapsedUserMenu | menuAvatar | line-height | 20px | 16px |
| collapsedUserMenu | menuAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | menuAvatar | border-radius | 10px | 9999px |
| collapsedUserMenu | menuAvatar | overflow | hidden | visible |
| collapsedUserMenu | menuAvatar | text-align | left | start |
| collapsedUserMenu | menuAvatar | box.y | 561.75 | 581.25 |
| collapsedUserMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | trigger | cursor | default | pointer |
| collapsedUserMenu | trigger | text-align | left | start |
| collapsedUserMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | openTrigger | cursor | default | pointer |
| collapsedUserMenu | openTrigger | text-align | left | start |
| collapsedUserMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | triggerIcon | cursor | default | pointer |
| collapsedUserMenu | triggerIcon | text-align | left | start |
| collapsedUserMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | chevron | cursor | default | pointer |
| collapsedUserMenu | chevron | text-align | left | start |
| collapsedUserMenu | chevron | box.x | 95 | 93.14 |
| collapsedUserMenu | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | openChevron | cursor | default | pointer |
| collapsedUserMenu | openChevron | text-align | left | start |
| collapsedUserMenu | openChevron | box.x | 121 | 118.83 |

## standalone-desktop-dark

Focus order by name differs. shadcn: Acme IncEnterprise → Playground → History → Starred → Settings → Models → Documentation → Settings → Design Engineering → More → Sales & Marketing → More → Travel → More → More → shadcnm@example.com. RemixCN: Acme IncEnterprise → Playground → History → Starred → Settings → Models → Documentation → Settings → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → AMAlex Morganalex@example.com.

Collapsed focus order by name differs. shadcn: Acme IncEnterprise → Playground → Models → Documentation → Settings → shadcnm@example.com → Toggle Sidebar → Build Your Application → outside the block → Acme IncEnterprise. RemixCN: Acme IncEnterprise → Playground → Models → Documentation → Settings → AMAlex Morganalex@example.com → Toggle Sidebar → Build Your Application → outside the block → Acme IncEnterprise.

Same on both: frameShown, frameWidth, frameInnerWidth, sections, keyboardStart, pointer, keyboardEnter, keyboardSpace, collapsedKeyboardEnter, reopened, projectMenuHover.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"Acme IncEnterprise\"","button[collapsible-trigger] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","button[collapsible-trigger] \"Models\"","button[collapsible-trigger] \"Documentation\"","button[collapsible-trigger] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["button[sidebar-menu-button] \"Acme IncEnterprise\"","summary[sidebar-menu-button] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","summary[sidebar-menu-button] \"Models\"","summary[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-button] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| behavior | hover | value | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"default"} | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"pointer"} |
| behavior | pointerFocus | value | button[collapsible-trigger] "Playground" | summary[sidebar-menu-button] "Playground" |
| behavior | triggerFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | collapsedTooltip | value | {"text":"ModelsModels","box":{"x":50,"y":94,"width":65,"height":28},"role":null,"styles":{"font-size":"12px","padding":"6px 12px","border-radius":"8px","background-color":"rgb(250, 250, 250)","color":"rgb(10, 10, 10)","box-shadow":"none"}} | {"text":"Models","box":{"x":44,"y":94,"width":62.69,"height":28},"role":"tooltip","styles":{"font-size":"12px","padding":"6px 12px","border-radius":"8px","background-color":"rgb(250, 250, 250)","color":"rgb(10, 10, 10)","box-shadow":"none"}} |
| behavior | collapsedKeyboardTooltip | value | [] | ["Documentation"] |
| behavior | collapsedKeyboardFocus | value | button[collapsible-trigger] "Documentation" | summary[sidebar-menu-button] "Documentation" |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | team | padding | 8px | 6px 8px |
| rest | team | cursor | default | pointer |
| rest | team | text-align | left | start |
| rest | teamLogo | cursor | default | pointer |
| rest | teamLogo | text-align | left | start |
| rest | teamLogoIcon | cursor | default | pointer |
| rest | teamLogoIcon | text-align | left | start |
| rest | teamText | cursor | default | pointer |
| rest | teamText | text-align | left | start |
| rest | teamName | cursor | default | pointer |
| rest | teamName | text-align | left | start |
| rest | teamPlan | cursor | default | pointer |
| rest | teamPlan | text-align | left | start |
| rest | teamChevron | cursor | default | pointer |
| rest | teamChevron | text-align | left | start |
| rest | groupLabel | gap | normal | 8px |
| rest | sub | box.x | 23 | 22 |
| rest | subItem | box.x | 34 | 33 |
| rest | subButton | padding | 0px 8px | 4px 8px |
| rest | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| rest | projectButton | text-align | left | start |
| rest | projectIcon | text-align | left | start |
| rest | projectAction | width | 20px | 24px |
| rest | projectAction | height | 20px | 24px |
| rest | projectAction | cursor | default | pointer |
| rest | projectAction | box.x | 223 | 219 |
| rest | projectAction | box.y | 402 | 400 |
| rest | projectAction | box.width | 20 | 24 |
| rest | projectAction | box.height | 20 | 24 |
| rest | projectActionIcon | cursor | default | pointer |
| rest | projectActionIcon | box.x | 225 | 223 |
| rest | moreButton | padding | 8px | 6px 8px |
| rest | moreButton | cursor | default | pointer |
| rest | moreButton | text-align | left | start |
| rest | moreIcon | cursor | default | pointer |
| rest | moreIcon | text-align | left | start |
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
| rest | breadcrumbLink | box.y | 23 | 22 |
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
| rest | trigger | padding | 8px | 6px 8px |
| rest | trigger | cursor | default | pointer |
| rest | trigger | text-align | left | start |
| rest | openTrigger | padding | 8px | 6px 8px |
| rest | openTrigger | cursor | default | pointer |
| rest | openTrigger | text-align | left | start |
| rest | triggerIcon | cursor | default | pointer |
| rest | triggerIcon | text-align | left | start |
| rest | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| rest | chevron | cursor | default | pointer |
| rest | chevron | text-align | left | start |
| rest | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| rest | openChevron | cursor | default | pointer |
| rest | openChevron | text-align | left | start |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | team | cursor | default | pointer |
| collapsed | team | text-align | left | start |
| collapsed | teamLogo | cursor | default | pointer |
| collapsed | teamLogo | text-align | left | start |
| collapsed | teamLogoIcon | cursor | default | pointer |
| collapsed | teamLogoIcon | text-align | left | start |
| collapsed | teamText | cursor | default | pointer |
| collapsed | teamText | text-align | left | start |
| collapsed | teamName | cursor | default | pointer |
| collapsed | teamName | text-align | left | start |
| collapsed | teamPlan | cursor | default | pointer |
| collapsed | teamPlan | text-align | left | start |
| collapsed | teamChevron | cursor | default | pointer |
| collapsed | teamChevron | text-align | left | start |
| collapsed | content | overflow | hidden | hidden auto |
| collapsed | groupLabel | gap | normal | 8px |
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
| collapsed | breadcrumbLink | color | rgb(207, 207, 207) | rgb(166, 166, 166) |
| collapsed | breadcrumbLink | box.y | 15 | 14 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | box.x | 262 | 253.67 |
| collapsed | breadcrumbSeparatorIcon | box.x | 262 | 253.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | box.x | 286 | 273.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | trigger | cursor | default | pointer |
| collapsed | trigger | text-align | left | start |
| collapsed | openTrigger | cursor | default | pointer |
| collapsed | openTrigger | text-align | left | start |
| collapsed | triggerIcon | cursor | default | pointer |
| collapsed | triggerIcon | text-align | left | start |
| collapsed | chevron | cursor | default | pointer |
| collapsed | chevron | text-align | left | start |
| collapsed | chevron | box.x | 95 | 93.14 |
| collapsed | openChevron | cursor | default | pointer |
| collapsed | openChevron | text-align | left | start |
| collapsed | openChevron | box.x | 121 | 118.83 |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"Acme IncEnterprise\"","button[collapsible-trigger] \"Playground\"","button[collapsible-trigger] \"Models\"","button[collapsible-trigger] \"Documentation\"","button[collapsible-trigger] \"Settings\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[dropdown-menu-trigger] \"Acme IncEnterprise\""] | ["button[sidebar-menu-button] \"Acme IncEnterprise\"","summary[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-button] \"Models\"","summary[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-button] \"Settings\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Acme IncEnterpriseTeamsAcme Inc⌘1Acme Co\"","button[sidebar-menu-button] \"Acme IncEnterprise\""] |
| teamMenu | menu | value | {"x":251,"y":8,"width":239,"height":207} | {"x":251,"y":8,"width":239,"height":203} |
| teamMenu | bottomFromTriggerBottom | value | 159 | 155 |
| teamMenu | roles | value | ["menuitem","menuitem","menuitem","separator","menuitem"] | ["group","menuitem","menuitem","menuitem","separator","group","menuitem"] |
| teamMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Acme Inc⌘1" | button role=menuitem[dropdown-menu-item] "Acme Inc⌘1" |
| teamMenu | afterEscape | value | button[dropdown-menu-trigger] "Acme IncEnterprise" | button[sidebar-menu-button] "Acme IncEnterprise" |
| teamMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | team | padding | 8px | 6px 8px |
| teamMenu | team | cursor | default | pointer |
| teamMenu | team | text-align | left | start |
| teamMenu | teamLogo | cursor | default | pointer |
| teamMenu | teamLogo | text-align | left | start |
| teamMenu | teamLogoIcon | cursor | default | pointer |
| teamMenu | teamLogoIcon | text-align | left | start |
| teamMenu | teamText | cursor | default | pointer |
| teamMenu | teamText | text-align | left | start |
| teamMenu | teamName | cursor | default | pointer |
| teamMenu | teamName | text-align | left | start |
| teamMenu | teamPlan | cursor | default | pointer |
| teamMenu | teamPlan | text-align | left | start |
| teamMenu | teamChevron | cursor | default | pointer |
| teamMenu | teamChevron | text-align | left | start |
| teamMenu | groupLabel | gap | normal | 8px |
| teamMenu | sub | box.x | 23 | 22 |
| teamMenu | subItem | box.x | 34 | 33 |
| teamMenu | subButton | padding | 0px 8px | 4px 8px |
| teamMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| teamMenu | projectButton | text-align | left | start |
| teamMenu | projectIcon | text-align | left | start |
| teamMenu | projectAction | width | 20px | 24px |
| teamMenu | projectAction | height | 20px | 24px |
| teamMenu | projectAction | cursor | default | pointer |
| teamMenu | projectAction | box.x | 223 | 219 |
| teamMenu | projectAction | box.y | 402 | 400 |
| teamMenu | projectAction | box.width | 20 | 24 |
| teamMenu | projectAction | box.height | 20 | 24 |
| teamMenu | projectActionIcon | cursor | default | pointer |
| teamMenu | projectActionIcon | box.x | 225 | 223 |
| teamMenu | moreButton | padding | 8px | 6px 8px |
| teamMenu | moreButton | cursor | default | pointer |
| teamMenu | moreButton | text-align | left | start |
| teamMenu | moreIcon | cursor | default | pointer |
| teamMenu | moreIcon | text-align | left | start |
| teamMenu | user | padding | 8px | 6px 8px |
| teamMenu | user | cursor | default | pointer |
| teamMenu | user | text-align | left | start |
| teamMenu | avatar | border-radius | 10px | 9999px |
| teamMenu | avatar | cursor | default | pointer |
| teamMenu | avatar | overflow | hidden | visible |
| teamMenu | avatar | text-align | left | start |
| teamMenu | userText | cursor | default | pointer |
| teamMenu | userText | text-align | left | start |
| teamMenu | userName | cursor | default | pointer |
| teamMenu | userName | text-align | left | start |
| teamMenu | userEmail | cursor | default | pointer |
| teamMenu | userEmail | text-align | left | start |
| teamMenu | userChevron | cursor | default | pointer |
| teamMenu | userChevron | text-align | left | start |
| teamMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | insetHeader | padding | 0px | 0px 16px |
| teamMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | sidebarTrigger | padding | 0px | 4px 0px |
| teamMenu | sidebarTrigger | gap | 8px | normal |
| teamMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | cursor | default | pointer |
| teamMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | sidebarTriggerIcon | cursor | default | pointer |
| teamMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| teamMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| teamMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| teamMenu | breadcrumbList | width | 263px | 247.844px |
| teamMenu | breadcrumbList | gap | 10px | 6px |
| teamMenu | breadcrumbList | box.width | 263 | 247.84 |
| teamMenu | breadcrumbLink | display | inline | block |
| teamMenu | breadcrumbLink | width | auto | 134.672px |
| teamMenu | breadcrumbLink | height | auto | 20px |
| teamMenu | breadcrumbLink | box.y | 23 | 22 |
| teamMenu | breadcrumbLink | box.width | 139 | 134.67 |
| teamMenu | breadcrumbLink | box.height | 18 | 20 |
| teamMenu | breadcrumbSeparator | display | block | flex |
| teamMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| teamMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| teamMenu | breadcrumbPage | width | 90px | 87.1719px |
| teamMenu | breadcrumbPage | box.x | 494 | 481.67 |
| teamMenu | breadcrumbPage | box.width | 90 | 87.17 |
| teamMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | menu | display | block | flex |
| teamMenu | menu | height | 207px | 203px |
| teamMenu | menu | margin | 0px | 0px 5px 5px 4px |
| teamMenu | menu | font-size | 16px | 14px |
| teamMenu | menu | line-height | 24px | 20px |
| teamMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| teamMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| teamMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| teamMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| teamMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| teamMenu | menu | box.height | 207 | 203 |
| teamMenu | menuLabel | height | 28px | 24px |
| teamMenu | menuLabel | padding | 6px 8px | 4px 6px |
| teamMenu | menuLabel | box.height | 28 | 24 |
| teamMenu | menuItem | border-radius | 6px | 8px |
| teamMenu | menuItem | box.y | 41 | 37 |
| teamMenu | menuShortcut | width | 13.4062px | 24.0781px |
| teamMenu | menuShortcut | padding | 0px | 0px 0px 0px 8px |
| teamMenu | menuShortcut | margin | 0px 0px 0px 100.594px | 0px 0px 0px 90.5625px |
| teamMenu | menuShortcut | box.x | 463.59 | 452.92 |
| teamMenu | menuShortcut | box.y | 53 | 49 |
| teamMenu | menuShortcut | box.width | 13.41 | 24.08 |
| teamMenu | menuSeparator | font-size | 16px | 14px |
| teamMenu | menuSeparator | line-height | 24px | 20px |
| teamMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| teamMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| teamMenu | menuSeparator | box.y | 165 | 161 |
| teamMenu | trigger | padding | 8px | 6px 8px |
| teamMenu | trigger | cursor | default | pointer |
| teamMenu | trigger | text-align | left | start |
| teamMenu | openTrigger | padding | 8px | 6px 8px |
| teamMenu | openTrigger | cursor | default | pointer |
| teamMenu | openTrigger | text-align | left | start |
| teamMenu | triggerIcon | cursor | default | pointer |
| teamMenu | triggerIcon | text-align | left | start |
| teamMenu | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| teamMenu | chevron | cursor | default | pointer |
| teamMenu | chevron | text-align | left | start |
| teamMenu | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| teamMenu | openChevron | cursor | default | pointer |
| teamMenu | openChevron | text-align | left | start |
| projectMenu | menu | value | {"x":247,"y":402,"width":192,"height":115} | {"x":247,"y":400,"width":131.94,"height":103} |
| projectMenu | bottomFromTriggerBottom | value | 95 | 79 |
| projectMenu | endFromTriggerEnd | value | 196 | 136 |
| projectMenu | focus | value | div role=menu[dropdown-menu-content] "View ProjectShare ProjectDelete Project" | div role=menu[dropdown-menu-content] "Design Engineering" |
| projectMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "View Project" | a role=menuitem[dropdown-menu-link-item] "View Project" |
| projectMenu | afterEscape | value | button[dropdown-menu-trigger] "More" | button[sidebar-menu-action] "More for Design Engineering" |
| projectMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | team | padding | 8px | 6px 8px |
| projectMenu | team | cursor | default | pointer |
| projectMenu | team | text-align | left | start |
| projectMenu | teamLogo | cursor | default | pointer |
| projectMenu | teamLogo | text-align | left | start |
| projectMenu | teamLogoIcon | cursor | default | pointer |
| projectMenu | teamLogoIcon | text-align | left | start |
| projectMenu | teamText | cursor | default | pointer |
| projectMenu | teamText | text-align | left | start |
| projectMenu | teamName | cursor | default | pointer |
| projectMenu | teamName | text-align | left | start |
| projectMenu | teamPlan | cursor | default | pointer |
| projectMenu | teamPlan | text-align | left | start |
| projectMenu | teamChevron | cursor | default | pointer |
| projectMenu | teamChevron | text-align | left | start |
| projectMenu | groupLabel | gap | normal | 8px |
| projectMenu | sub | box.x | 23 | 22 |
| projectMenu | subItem | box.x | 34 | 33 |
| projectMenu | subButton | padding | 0px 8px | 4px 8px |
| projectMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| projectMenu | projectButton | text-align | left | start |
| projectMenu | projectIcon | text-align | left | start |
| projectMenu | projectAction | width | 20px | 24px |
| projectMenu | projectAction | height | 20px | 24px |
| projectMenu | projectAction | background-color | rgba(0, 0, 0, 0) | rgb(38, 38, 38) |
| projectMenu | projectAction | cursor | default | pointer |
| projectMenu | projectAction | box.x | 223 | 219 |
| projectMenu | projectAction | box.y | 402 | 400 |
| projectMenu | projectAction | box.width | 20 | 24 |
| projectMenu | projectAction | box.height | 20 | 24 |
| projectMenu | projectActionIcon | cursor | default | pointer |
| projectMenu | projectActionIcon | box.x | 225 | 223 |
| projectMenu | moreButton | padding | 8px | 6px 8px |
| projectMenu | moreButton | cursor | default | pointer |
| projectMenu | moreButton | text-align | left | start |
| projectMenu | moreIcon | cursor | default | pointer |
| projectMenu | moreIcon | text-align | left | start |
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
| projectMenu | breadcrumbLink | box.y | 23 | 22 |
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
| projectMenu | menu | width | 192px | 131.938px |
| projectMenu | menu | height | 115px | 103px |
| projectMenu | menu | margin | 0px | 0px 5px 5px 4px |
| projectMenu | menu | font-size | 16px | 14px |
| projectMenu | menu | line-height | 24px | 20px |
| projectMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| projectMenu | menu | box.y | 402 | 400 |
| projectMenu | menu | box.width | 192 | 131.94 |
| projectMenu | menu | box.height | 115 | 103 |
| projectMenu | menuItem | width | 182px | 121.938px |
| projectMenu | menuItem | height | 32px | 28px |
| projectMenu | menuItem | padding | 6px 8px | 4px 6px |
| projectMenu | menuItem | gap | 8px | 6px |
| projectMenu | menuItem | border-radius | 6px | 8px |
| projectMenu | menuItem | box.y | 407 | 405 |
| projectMenu | menuItem | box.width | 182 | 121.94 |
| projectMenu | menuItem | box.height | 32 | 28 |
| projectMenu | menuItemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| projectMenu | menuItemIcon | box.x | 260 | 258 |
| projectMenu | menuItemIcon | box.y | 415 | 411 |
| projectMenu | menuDestructive | shown | no | yes |
| projectMenu | menuSeparator | width | 190px | 129.938px |
| projectMenu | menuSeparator | font-size | 16px | 14px |
| projectMenu | menuSeparator | line-height | 24px | 20px |
| projectMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| projectMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| projectMenu | menuSeparator | box.y | 475 | 465 |
| projectMenu | menuSeparator | box.width | 190 | 129.94 |
| projectMenu | trigger | padding | 8px | 6px 8px |
| projectMenu | trigger | cursor | default | pointer |
| projectMenu | trigger | text-align | left | start |
| projectMenu | openTrigger | padding | 8px | 6px 8px |
| projectMenu | openTrigger | cursor | default | pointer |
| projectMenu | openTrigger | text-align | left | start |
| projectMenu | triggerIcon | cursor | default | pointer |
| projectMenu | triggerIcon | text-align | left | start |
| projectMenu | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| projectMenu | chevron | cursor | default | pointer |
| projectMenu | chevron | text-align | left | start |
| projectMenu | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| projectMenu | openChevron | cursor | default | pointer |
| projectMenu | openChevron | text-align | left | start |
| userMenu | menu | value | {"x":251,"y":550,"width":239,"height":242.5} | {"x":251,"y":569.5,"width":239,"height":222.5} |
| userMenu | topFromTriggerTop | value | -194 | -174 |
| userMenu | bottomFromTriggerBottom | value | 1 | 0 |
| userMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| userMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| userMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| userMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| userMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| userMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | team | padding | 8px | 6px 8px |
| userMenu | team | cursor | default | pointer |
| userMenu | team | text-align | left | start |
| userMenu | teamLogo | cursor | default | pointer |
| userMenu | teamLogo | text-align | left | start |
| userMenu | teamLogoIcon | cursor | default | pointer |
| userMenu | teamLogoIcon | text-align | left | start |
| userMenu | teamText | cursor | default | pointer |
| userMenu | teamText | text-align | left | start |
| userMenu | teamName | cursor | default | pointer |
| userMenu | teamName | text-align | left | start |
| userMenu | teamPlan | cursor | default | pointer |
| userMenu | teamPlan | text-align | left | start |
| userMenu | teamChevron | cursor | default | pointer |
| userMenu | teamChevron | text-align | left | start |
| userMenu | groupLabel | gap | normal | 8px |
| userMenu | sub | box.x | 23 | 22 |
| userMenu | subItem | box.x | 34 | 33 |
| userMenu | subButton | padding | 0px 8px | 4px 8px |
| userMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| userMenu | projectButton | text-align | left | start |
| userMenu | projectIcon | text-align | left | start |
| userMenu | projectAction | width | 20px | 24px |
| userMenu | projectAction | height | 20px | 24px |
| userMenu | projectAction | cursor | default | pointer |
| userMenu | projectAction | box.x | 223 | 219 |
| userMenu | projectAction | box.y | 402 | 400 |
| userMenu | projectAction | box.width | 20 | 24 |
| userMenu | projectAction | box.height | 20 | 24 |
| userMenu | projectActionIcon | cursor | default | pointer |
| userMenu | projectActionIcon | box.x | 225 | 223 |
| userMenu | moreButton | padding | 8px | 6px 8px |
| userMenu | moreButton | cursor | default | pointer |
| userMenu | moreButton | text-align | left | start |
| userMenu | moreIcon | cursor | default | pointer |
| userMenu | moreIcon | text-align | left | start |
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
| userMenu | breadcrumbLink | box.y | 23 | 22 |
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
| userMenu | menu | box.y | 550 | 569.5 |
| userMenu | menu | box.height | 242.5 | 222.5 |
| userMenu | menuLabel | display | block | flex |
| userMenu | menuLabel | padding | 0px | 6px 4px |
| userMenu | menuLabel | gap | normal | 8px |
| userMenu | menuLabel | font-size | 14px | 12px |
| userMenu | menuLabel | line-height | 20px | 16px |
| userMenu | menuLabel | box.y | 555 | 574.5 |
| userMenu | menuItem | height | 32px | 28px |
| userMenu | menuItem | padding | 6px 8px | 4px 6px |
| userMenu | menuItem | gap | 8px | 6px |
| userMenu | menuItem | border-radius | 6px | 8px |
| userMenu | menuItem | box.y | 609.5 | 629 |
| userMenu | menuItem | box.height | 32 | 28 |
| userMenu | menuItemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| userMenu | menuItemIcon | box.x | 264 | 262 |
| userMenu | menuItemIcon | box.y | 617.5 | 635 |
| userMenu | menuSeparator | font-size | 16px | 14px |
| userMenu | menuSeparator | line-height | 24px | 20px |
| userMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | menuSeparator | box.y | 604.5 | 624 |
| userMenu | menuAvatar | font-size | 14px | 12px |
| userMenu | menuAvatar | line-height | 20px | 16px |
| userMenu | menuAvatar | border-radius | 10px | 9999px |
| userMenu | menuAvatar | overflow | hidden | visible |
| userMenu | menuAvatar | text-align | left | start |
| userMenu | menuAvatar | box.y | 561.75 | 581.25 |
| userMenu | trigger | padding | 8px | 6px 8px |
| userMenu | trigger | cursor | default | pointer |
| userMenu | trigger | text-align | left | start |
| userMenu | openTrigger | padding | 8px | 6px 8px |
| userMenu | openTrigger | cursor | default | pointer |
| userMenu | openTrigger | text-align | left | start |
| userMenu | triggerIcon | cursor | default | pointer |
| userMenu | triggerIcon | text-align | left | start |
| userMenu | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| userMenu | chevron | cursor | default | pointer |
| userMenu | chevron | text-align | left | start |
| userMenu | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| userMenu | openChevron | cursor | default | pointer |
| userMenu | openChevron | text-align | left | start |
| collapsedTeamMenu | menu | value | {"x":44,"y":8,"width":224,"height":207} | {"x":44,"y":8,"width":164,"height":203} |
| collapsedTeamMenu | bottomFromTriggerBottom | value | 175 | 171 |
| collapsedTeamMenu | endFromTriggerEnd | value | 228 | 168 |
| collapsedTeamMenu | roles | value | ["menuitem","menuitem","menuitem","separator","menuitem"] | ["group","menuitem","menuitem","menuitem","separator","group","menuitem"] |
| collapsedTeamMenu | focus | value | div role=menuitem[dropdown-menu-item] "Acme Inc⌘1" | button role=menuitem[dropdown-menu-item] "Acme Inc⌘1" |
| collapsedTeamMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Acme Corp.⌘2" | button role=menuitem[dropdown-menu-item] "Acme Corp.⌘2" |
| collapsedTeamMenu | beforeEnter | value | div role=menuitem[dropdown-menu-item] "Evil Corp.⌘3" | button role=menuitem[dropdown-menu-item] "Evil Corp.⌘3" |
| collapsedTeamMenu | afterEnter | value | {"closed":true,"team":"Evil Corp.Free","focus":"button[dropdown-menu-trigger] \"Evil Corp.Free\"","state":"collapsed"} | {"closed":true,"team":"Evil Corp.Free","focus":"button[sidebar-menu-button] \"Evil Corp.Free\"","state":"collapsed"} |
| collapsedTeamMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | team | cursor | default | pointer |
| collapsedTeamMenu | team | text-align | left | start |
| collapsedTeamMenu | teamLogo | cursor | default | pointer |
| collapsedTeamMenu | teamLogo | text-align | left | start |
| collapsedTeamMenu | teamLogoIcon | cursor | default | pointer |
| collapsedTeamMenu | teamLogoIcon | text-align | left | start |
| collapsedTeamMenu | teamText | cursor | default | pointer |
| collapsedTeamMenu | teamText | text-align | left | start |
| collapsedTeamMenu | teamName | cursor | default | pointer |
| collapsedTeamMenu | teamName | text-align | left | start |
| collapsedTeamMenu | teamPlan | cursor | default | pointer |
| collapsedTeamMenu | teamPlan | text-align | left | start |
| collapsedTeamMenu | teamChevron | cursor | default | pointer |
| collapsedTeamMenu | teamChevron | text-align | left | start |
| collapsedTeamMenu | content | overflow | hidden | hidden auto |
| collapsedTeamMenu | groupLabel | gap | normal | 8px |
| collapsedTeamMenu | user | cursor | default | pointer |
| collapsedTeamMenu | user | text-align | left | start |
| collapsedTeamMenu | avatar | border-radius | 10px | 9999px |
| collapsedTeamMenu | avatar | cursor | default | pointer |
| collapsedTeamMenu | avatar | overflow | hidden | visible |
| collapsedTeamMenu | avatar | text-align | left | start |
| collapsedTeamMenu | userText | cursor | default | pointer |
| collapsedTeamMenu | userText | text-align | left | start |
| collapsedTeamMenu | userName | cursor | default | pointer |
| collapsedTeamMenu | userName | text-align | left | start |
| collapsedTeamMenu | userEmail | cursor | default | pointer |
| collapsedTeamMenu | userEmail | text-align | left | start |
| collapsedTeamMenu | userChevron | cursor | default | pointer |
| collapsedTeamMenu | userChevron | text-align | left | start |
| collapsedTeamMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | insetHeader | padding | 0px | 0px 16px |
| collapsedTeamMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | sidebarTrigger | padding | 0px | 4px 0px |
| collapsedTeamMenu | sidebarTrigger | gap | 8px | normal |
| collapsedTeamMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | cursor | default | pointer |
| collapsedTeamMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | sidebarTriggerIcon | cursor | default | pointer |
| collapsedTeamMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsedTeamMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsedTeamMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsedTeamMenu | breadcrumbList | width | 263px | 247.844px |
| collapsedTeamMenu | breadcrumbList | gap | 10px | 6px |
| collapsedTeamMenu | breadcrumbList | box.width | 263 | 247.84 |
| collapsedTeamMenu | breadcrumbLink | display | inline | block |
| collapsedTeamMenu | breadcrumbLink | width | auto | 134.672px |
| collapsedTeamMenu | breadcrumbLink | height | auto | 20px |
| collapsedTeamMenu | breadcrumbLink | box.y | 15 | 14 |
| collapsedTeamMenu | breadcrumbLink | box.width | 139 | 134.67 |
| collapsedTeamMenu | breadcrumbLink | box.height | 18 | 20 |
| collapsedTeamMenu | breadcrumbSeparator | display | block | flex |
| collapsedTeamMenu | breadcrumbSeparator | box.x | 262 | 253.67 |
| collapsedTeamMenu | breadcrumbSeparatorIcon | box.x | 262 | 253.67 |
| collapsedTeamMenu | breadcrumbPage | width | 90px | 87.1719px |
| collapsedTeamMenu | breadcrumbPage | box.x | 286 | 273.67 |
| collapsedTeamMenu | breadcrumbPage | box.width | 90 | 87.17 |
| collapsedTeamMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | menu | display | block | flex |
| collapsedTeamMenu | menu | width | 224px | 164px |
| collapsedTeamMenu | menu | height | 207px | 203px |
| collapsedTeamMenu | menu | margin | 0px | 0px 5px 5px 4px |
| collapsedTeamMenu | menu | font-size | 16px | 14px |
| collapsedTeamMenu | menu | line-height | 24px | 20px |
| collapsedTeamMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedTeamMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedTeamMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedTeamMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedTeamMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| collapsedTeamMenu | menu | box.width | 224 | 164 |
| collapsedTeamMenu | menu | box.height | 207 | 203 |
| collapsedTeamMenu | menuLabel | width | 214px | 154px |
| collapsedTeamMenu | menuLabel | height | 28px | 24px |
| collapsedTeamMenu | menuLabel | padding | 6px 8px | 4px 6px |
| collapsedTeamMenu | menuLabel | box.width | 214 | 154 |
| collapsedTeamMenu | menuLabel | box.height | 28 | 24 |
| collapsedTeamMenu | menuItem | width | 214px | 154px |
| collapsedTeamMenu | menuItem | background-color | rgb(64, 64, 64) | rgb(38, 38, 38) |
| collapsedTeamMenu | menuItem | border-radius | 6px | 8px |
| collapsedTeamMenu | menuItem | outline | none | rgb(115, 115, 115) solid 2px |
| collapsedTeamMenu | menuItem | outline-offset | 0px | 2px |
| collapsedTeamMenu | menuItem | box.y | 41 | 37 |
| collapsedTeamMenu | menuItem | box.width | 214 | 154 |
| collapsedTeamMenu | menuShortcut | width | 13.4062px | 24.0781px |
| collapsedTeamMenu | menuShortcut | padding | 0px | 0px 0px 0px 8px |
| collapsedTeamMenu | menuShortcut | margin | 0px 0px 0px 85.5938px | 0px 0px 0px 15.5625px |
| collapsedTeamMenu | menuShortcut | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| collapsedTeamMenu | menuShortcut | box.x | 241.59 | 170.92 |
| collapsedTeamMenu | menuShortcut | box.y | 53 | 49 |
| collapsedTeamMenu | menuShortcut | box.width | 13.41 | 24.08 |
| collapsedTeamMenu | menuSeparator | width | 222px | 162px |
| collapsedTeamMenu | menuSeparator | font-size | 16px | 14px |
| collapsedTeamMenu | menuSeparator | line-height | 24px | 20px |
| collapsedTeamMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsedTeamMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsedTeamMenu | menuSeparator | box.y | 165 | 161 |
| collapsedTeamMenu | menuSeparator | box.width | 222 | 162 |
| collapsedTeamMenu | trigger | cursor | default | pointer |
| collapsedTeamMenu | trigger | text-align | left | start |
| collapsedTeamMenu | openTrigger | cursor | default | pointer |
| collapsedTeamMenu | openTrigger | text-align | left | start |
| collapsedTeamMenu | triggerIcon | cursor | default | pointer |
| collapsedTeamMenu | triggerIcon | text-align | left | start |
| collapsedTeamMenu | chevron | cursor | default | pointer |
| collapsedTeamMenu | chevron | text-align | left | start |
| collapsedTeamMenu | chevron | box.x | 95 | 93.14 |
| collapsedTeamMenu | openChevron | cursor | default | pointer |
| collapsedTeamMenu | openChevron | text-align | left | start |
| collapsedTeamMenu | openChevron | box.x | 121 | 118.83 |
| collapsedUserMenu | menu | value | {"x":44,"y":550,"width":224,"height":242.5} | {"x":44,"y":569.5,"width":163.56,"height":222.5} |
| collapsedUserMenu | topFromTriggerTop | value | -210 | -190 |
| collapsedUserMenu | bottomFromTriggerBottom | value | 1 | 0 |
| collapsedUserMenu | endFromTriggerEnd | value | 228 | 168 |
| collapsedUserMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| collapsedUserMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| collapsedUserMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| collapsedUserMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| collapsedUserMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| collapsedUserMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | team | cursor | default | pointer |
| collapsedUserMenu | team | text-align | left | start |
| collapsedUserMenu | teamLogo | cursor | default | pointer |
| collapsedUserMenu | teamLogo | text-align | left | start |
| collapsedUserMenu | teamLogoIcon | cursor | default | pointer |
| collapsedUserMenu | teamLogoIcon | text-align | left | start |
| collapsedUserMenu | teamLogoIcon | icon | 1ba5795a | 109079b9 |
| collapsedUserMenu | teamText | cursor | default | pointer |
| collapsedUserMenu | teamText | text-align | left | start |
| collapsedUserMenu | teamName | cursor | default | pointer |
| collapsedUserMenu | teamName | text-align | left | start |
| collapsedUserMenu | teamPlan | cursor | default | pointer |
| collapsedUserMenu | teamPlan | text-align | left | start |
| collapsedUserMenu | teamChevron | cursor | default | pointer |
| collapsedUserMenu | teamChevron | text-align | left | start |
| collapsedUserMenu | content | overflow | hidden | hidden auto |
| collapsedUserMenu | groupLabel | gap | normal | 8px |
| collapsedUserMenu | user | cursor | default | pointer |
| collapsedUserMenu | user | text-align | left | start |
| collapsedUserMenu | avatar | border-radius | 10px | 9999px |
| collapsedUserMenu | avatar | cursor | default | pointer |
| collapsedUserMenu | avatar | overflow | hidden | visible |
| collapsedUserMenu | avatar | text-align | left | start |
| collapsedUserMenu | userText | cursor | default | pointer |
| collapsedUserMenu | userText | text-align | left | start |
| collapsedUserMenu | userName | cursor | default | pointer |
| collapsedUserMenu | userName | text-align | left | start |
| collapsedUserMenu | userEmail | cursor | default | pointer |
| collapsedUserMenu | userEmail | text-align | left | start |
| collapsedUserMenu | userChevron | cursor | default | pointer |
| collapsedUserMenu | userChevron | text-align | left | start |
| collapsedUserMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | insetHeader | padding | 0px | 0px 16px |
| collapsedUserMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | sidebarTrigger | padding | 0px | 4px 0px |
| collapsedUserMenu | sidebarTrigger | gap | 8px | normal |
| collapsedUserMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | cursor | default | pointer |
| collapsedUserMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | sidebarTriggerIcon | cursor | default | pointer |
| collapsedUserMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsedUserMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsedUserMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsedUserMenu | breadcrumbList | width | 263px | 247.844px |
| collapsedUserMenu | breadcrumbList | gap | 10px | 6px |
| collapsedUserMenu | breadcrumbList | box.width | 263 | 247.84 |
| collapsedUserMenu | breadcrumbLink | display | inline | block |
| collapsedUserMenu | breadcrumbLink | width | auto | 134.672px |
| collapsedUserMenu | breadcrumbLink | height | auto | 20px |
| collapsedUserMenu | breadcrumbLink | box.y | 15 | 14 |
| collapsedUserMenu | breadcrumbLink | box.width | 139 | 134.67 |
| collapsedUserMenu | breadcrumbLink | box.height | 18 | 20 |
| collapsedUserMenu | breadcrumbSeparator | display | block | flex |
| collapsedUserMenu | breadcrumbSeparator | box.x | 262 | 253.67 |
| collapsedUserMenu | breadcrumbSeparatorIcon | box.x | 262 | 253.67 |
| collapsedUserMenu | breadcrumbPage | width | 90px | 87.1719px |
| collapsedUserMenu | breadcrumbPage | box.x | 286 | 273.67 |
| collapsedUserMenu | breadcrumbPage | box.width | 90 | 87.17 |
| collapsedUserMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | menu | display | block | flex |
| collapsedUserMenu | menu | width | 224px | 163.562px |
| collapsedUserMenu | menu | height | 242.5px | 222.5px |
| collapsedUserMenu | menu | margin | 0px | 5px 5px 0px 4px |
| collapsedUserMenu | menu | font-size | 16px | 14px |
| collapsedUserMenu | menu | line-height | 24px | 20px |
| collapsedUserMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedUserMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedUserMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedUserMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedUserMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| collapsedUserMenu | menu | box.y | 550 | 569.5 |
| collapsedUserMenu | menu | box.width | 224 | 163.56 |
| collapsedUserMenu | menu | box.height | 242.5 | 222.5 |
| collapsedUserMenu | menuLabel | display | block | flex |
| collapsedUserMenu | menuLabel | width | 214px | 153.562px |
| collapsedUserMenu | menuLabel | padding | 0px | 6px 4px |
| collapsedUserMenu | menuLabel | gap | normal | 8px |
| collapsedUserMenu | menuLabel | font-size | 14px | 12px |
| collapsedUserMenu | menuLabel | line-height | 20px | 16px |
| collapsedUserMenu | menuLabel | box.y | 555 | 574.5 |
| collapsedUserMenu | menuLabel | box.width | 214 | 153.56 |
| collapsedUserMenu | menuItem | width | 214px | 153.562px |
| collapsedUserMenu | menuItem | height | 32px | 28px |
| collapsedUserMenu | menuItem | padding | 6px 8px | 4px 6px |
| collapsedUserMenu | menuItem | gap | 8px | 6px |
| collapsedUserMenu | menuItem | border-radius | 6px | 8px |
| collapsedUserMenu | menuItem | box.y | 609.5 | 629 |
| collapsedUserMenu | menuItem | box.width | 214 | 153.56 |
| collapsedUserMenu | menuItem | box.height | 32 | 28 |
| collapsedUserMenu | menuItemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| collapsedUserMenu | menuItemIcon | box.x | 57 | 55 |
| collapsedUserMenu | menuItemIcon | box.y | 617.5 | 635 |
| collapsedUserMenu | menuSeparator | width | 222px | 161.562px |
| collapsedUserMenu | menuSeparator | font-size | 16px | 14px |
| collapsedUserMenu | menuSeparator | line-height | 24px | 20px |
| collapsedUserMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsedUserMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsedUserMenu | menuSeparator | box.y | 604.5 | 624 |
| collapsedUserMenu | menuSeparator | box.width | 222 | 161.56 |
| collapsedUserMenu | menuAvatar | font-size | 14px | 12px |
| collapsedUserMenu | menuAvatar | line-height | 20px | 16px |
| collapsedUserMenu | menuAvatar | border-radius | 10px | 9999px |
| collapsedUserMenu | menuAvatar | overflow | hidden | visible |
| collapsedUserMenu | menuAvatar | text-align | left | start |
| collapsedUserMenu | menuAvatar | box.y | 561.75 | 581.25 |
| collapsedUserMenu | trigger | cursor | default | pointer |
| collapsedUserMenu | trigger | text-align | left | start |
| collapsedUserMenu | openTrigger | cursor | default | pointer |
| collapsedUserMenu | openTrigger | text-align | left | start |
| collapsedUserMenu | triggerIcon | cursor | default | pointer |
| collapsedUserMenu | triggerIcon | text-align | left | start |
| collapsedUserMenu | chevron | cursor | default | pointer |
| collapsedUserMenu | chevron | text-align | left | start |
| collapsedUserMenu | chevron | box.x | 95 | 93.14 |
| collapsedUserMenu | openChevron | cursor | default | pointer |
| collapsedUserMenu | openChevron | text-align | left | start |
| collapsedUserMenu | openChevron | box.x | 121 | 118.83 |

## standalone-tablet-light

Focus order by name differs. shadcn: Acme IncEnterprise → Playground → History → Starred → Settings → Models → Documentation → Settings → Design Engineering → More → Sales & Marketing → More → Travel → More → More → shadcnm@example.com. RemixCN: Acme IncEnterprise → Playground → History → Starred → Settings → Models → Documentation → Settings → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → AMAlex Morganalex@example.com.

Collapsed focus order by name differs. shadcn: Acme IncEnterprise → Playground → Models → Documentation → Settings → shadcnm@example.com → Toggle Sidebar → Build Your Application → outside the block → Acme IncEnterprise. RemixCN: Acme IncEnterprise → Playground → Models → Documentation → Settings → AMAlex Morganalex@example.com → Toggle Sidebar → Build Your Application → outside the block → Acme IncEnterprise.

Same on both: frameShown, frameWidth, frameInnerWidth, background, sections, keyboardStart, pointer, keyboardEnter, keyboardSpace, collapsedKeyboardEnter, reopened, projectMenuHover.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"Acme IncEnterprise\"","button[collapsible-trigger] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","button[collapsible-trigger] \"Models\"","button[collapsible-trigger] \"Documentation\"","button[collapsible-trigger] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["button[sidebar-menu-button] \"Acme IncEnterprise\"","summary[sidebar-menu-button] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","summary[sidebar-menu-button] \"Models\"","summary[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-button] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| behavior | hover | value | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"default"} | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"pointer"} |
| behavior | pointerFocus | value | button[collapsible-trigger] "Playground" | summary[sidebar-menu-button] "Playground" |
| behavior | triggerFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | collapsedTooltip | value | {"text":"ModelsModels","box":{"x":50,"y":94,"width":65,"height":28},"role":null,"styles":{"font-size":"12px","padding":"6px 12px","border-radius":"8px","background-color":"rgb(0, 0, 0)","color":"rgb(255, 255, 255)","box-shadow":"none"}} | {"text":"Models","box":{"x":44,"y":94,"width":62.69,"height":28},"role":"tooltip","styles":{"font-size":"12px","padding":"6px 12px","border-radius":"8px","background-color":"rgb(10, 10, 10)","color":"rgb(255, 255, 255)","box-shadow":"none"}} |
| behavior | collapsedKeyboardTooltip | value | [] | ["Documentation"] |
| behavior | collapsedKeyboardFocus | value | button[collapsible-trigger] "Documentation" | summary[sidebar-menu-button] "Documentation" |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | team | padding | 8px | 6px 8px |
| rest | team | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | team | cursor | default | pointer |
| rest | team | text-align | left | start |
| rest | teamLogo | cursor | default | pointer |
| rest | teamLogo | text-align | left | start |
| rest | teamLogoIcon | cursor | default | pointer |
| rest | teamLogoIcon | text-align | left | start |
| rest | teamText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | teamText | cursor | default | pointer |
| rest | teamText | text-align | left | start |
| rest | teamName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | teamName | cursor | default | pointer |
| rest | teamName | text-align | left | start |
| rest | teamPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | teamPlan | cursor | default | pointer |
| rest | teamPlan | text-align | left | start |
| rest | teamChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | teamChevron | cursor | default | pointer |
| rest | teamChevron | text-align | left | start |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | groupLabel | gap | normal | 8px |
| rest | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| rest | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sub | box.x | 23 | 22 |
| rest | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | subItem | box.x | 34 | 33 |
| rest | subButton | padding | 0px 8px | 4px 8px |
| rest | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| rest | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectButton | text-align | left | start |
| rest | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectIcon | text-align | left | start |
| rest | projectAction | width | 20px | 24px |
| rest | projectAction | height | 20px | 24px |
| rest | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectAction | cursor | default | pointer |
| rest | projectAction | box.x | 223 | 219 |
| rest | projectAction | box.y | 402 | 400 |
| rest | projectAction | box.width | 20 | 24 |
| rest | projectAction | box.height | 20 | 24 |
| rest | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectActionIcon | cursor | default | pointer |
| rest | projectActionIcon | box.x | 225 | 223 |
| rest | moreButton | padding | 8px | 6px 8px |
| rest | moreButton | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| rest | moreButton | cursor | default | pointer |
| rest | moreButton | text-align | left | start |
| rest | moreIcon | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| rest | moreIcon | cursor | default | pointer |
| rest | moreIcon | text-align | left | start |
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
| rest | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbLink | display | inline | block |
| rest | breadcrumbLink | width | auto | 134.672px |
| rest | breadcrumbLink | height | auto | 20px |
| rest | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbLink | box.y | 23 | 22 |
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
| rest | trigger | padding | 8px | 6px 8px |
| rest | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | trigger | cursor | default | pointer |
| rest | trigger | text-align | left | start |
| rest | openTrigger | padding | 8px | 6px 8px |
| rest | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | openTrigger | cursor | default | pointer |
| rest | openTrigger | text-align | left | start |
| rest | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | triggerIcon | cursor | default | pointer |
| rest | triggerIcon | text-align | left | start |
| rest | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| rest | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | chevron | cursor | default | pointer |
| rest | chevron | text-align | left | start |
| rest | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| rest | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | openChevron | cursor | default | pointer |
| rest | openChevron | text-align | left | start |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | team | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | team | cursor | default | pointer |
| collapsed | team | text-align | left | start |
| collapsed | teamLogo | cursor | default | pointer |
| collapsed | teamLogo | text-align | left | start |
| collapsed | teamLogoIcon | cursor | default | pointer |
| collapsed | teamLogoIcon | text-align | left | start |
| collapsed | teamText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | teamText | cursor | default | pointer |
| collapsed | teamText | text-align | left | start |
| collapsed | teamName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | teamName | cursor | default | pointer |
| collapsed | teamName | text-align | left | start |
| collapsed | teamPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | teamPlan | cursor | default | pointer |
| collapsed | teamPlan | text-align | left | start |
| collapsed | teamChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | teamChevron | cursor | default | pointer |
| collapsed | teamChevron | text-align | left | start |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | content | overflow | hidden | hidden auto |
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsed | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| collapsed | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| collapsed | breadcrumbLink | color | rgb(36, 36, 36) | rgb(103, 103, 103) |
| collapsed | breadcrumbLink | box.y | 15 | 14 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparator | box.x | 262 | 253.67 |
| collapsed | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparatorIcon | box.x | 262 | 253.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumbPage | box.x | 286 | 273.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | trigger | cursor | default | pointer |
| collapsed | trigger | text-align | left | start |
| collapsed | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | openTrigger | cursor | default | pointer |
| collapsed | openTrigger | text-align | left | start |
| collapsed | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | triggerIcon | cursor | default | pointer |
| collapsed | triggerIcon | text-align | left | start |
| collapsed | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | chevron | cursor | default | pointer |
| collapsed | chevron | text-align | left | start |
| collapsed | chevron | box.x | 95 | 93.14 |
| collapsed | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | openChevron | cursor | default | pointer |
| collapsed | openChevron | text-align | left | start |
| collapsed | openChevron | box.x | 121 | 118.83 |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"Acme IncEnterprise\"","button[collapsible-trigger] \"Playground\"","button[collapsible-trigger] \"Models\"","button[collapsible-trigger] \"Documentation\"","button[collapsible-trigger] \"Settings\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[dropdown-menu-trigger] \"Acme IncEnterprise\""] | ["button[sidebar-menu-button] \"Acme IncEnterprise\"","summary[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-button] \"Models\"","summary[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-button] \"Settings\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Acme IncEnterpriseTeamsAcme Inc⌘1Acme Co\"","button[sidebar-menu-button] \"Acme IncEnterprise\""] |
| teamMenu | menu | value | {"x":251,"y":8,"width":239,"height":207} | {"x":251,"y":8,"width":239,"height":203} |
| teamMenu | bottomFromTriggerBottom | value | 159 | 155 |
| teamMenu | roles | value | ["menuitem","menuitem","menuitem","separator","menuitem"] | ["group","menuitem","menuitem","menuitem","separator","group","menuitem"] |
| teamMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Acme Inc⌘1" | button role=menuitem[dropdown-menu-item] "Acme Inc⌘1" |
| teamMenu | afterEscape | value | button[dropdown-menu-trigger] "Acme IncEnterprise" | button[sidebar-menu-button] "Acme IncEnterprise" |
| teamMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | team | padding | 8px | 6px 8px |
| teamMenu | team | cursor | default | pointer |
| teamMenu | team | text-align | left | start |
| teamMenu | teamLogo | cursor | default | pointer |
| teamMenu | teamLogo | text-align | left | start |
| teamMenu | teamLogoIcon | cursor | default | pointer |
| teamMenu | teamLogoIcon | text-align | left | start |
| teamMenu | teamText | cursor | default | pointer |
| teamMenu | teamText | text-align | left | start |
| teamMenu | teamName | cursor | default | pointer |
| teamMenu | teamName | text-align | left | start |
| teamMenu | teamPlan | cursor | default | pointer |
| teamMenu | teamPlan | text-align | left | start |
| teamMenu | teamChevron | cursor | default | pointer |
| teamMenu | teamChevron | text-align | left | start |
| teamMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | groupLabel | gap | normal | 8px |
| teamMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| teamMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | sub | box.x | 23 | 22 |
| teamMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | subItem | box.x | 34 | 33 |
| teamMenu | subButton | padding | 0px 8px | 4px 8px |
| teamMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| teamMenu | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | projectButton | text-align | left | start |
| teamMenu | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | projectIcon | text-align | left | start |
| teamMenu | projectAction | width | 20px | 24px |
| teamMenu | projectAction | height | 20px | 24px |
| teamMenu | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | projectAction | cursor | default | pointer |
| teamMenu | projectAction | box.x | 223 | 219 |
| teamMenu | projectAction | box.y | 402 | 400 |
| teamMenu | projectAction | box.width | 20 | 24 |
| teamMenu | projectAction | box.height | 20 | 24 |
| teamMenu | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | projectActionIcon | cursor | default | pointer |
| teamMenu | projectActionIcon | box.x | 225 | 223 |
| teamMenu | moreButton | padding | 8px | 6px 8px |
| teamMenu | moreButton | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| teamMenu | moreButton | cursor | default | pointer |
| teamMenu | moreButton | text-align | left | start |
| teamMenu | moreIcon | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| teamMenu | moreIcon | cursor | default | pointer |
| teamMenu | moreIcon | text-align | left | start |
| teamMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | user | padding | 8px | 6px 8px |
| teamMenu | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | user | cursor | default | pointer |
| teamMenu | user | text-align | left | start |
| teamMenu | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | avatar | border-radius | 10px | 9999px |
| teamMenu | avatar | cursor | default | pointer |
| teamMenu | avatar | overflow | hidden | visible |
| teamMenu | avatar | text-align | left | start |
| teamMenu | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | userText | cursor | default | pointer |
| teamMenu | userText | text-align | left | start |
| teamMenu | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | userName | cursor | default | pointer |
| teamMenu | userName | text-align | left | start |
| teamMenu | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | userEmail | cursor | default | pointer |
| teamMenu | userEmail | text-align | left | start |
| teamMenu | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | userChevron | cursor | default | pointer |
| teamMenu | userChevron | text-align | left | start |
| teamMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | insetHeader | padding | 0px | 0px 16px |
| teamMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | sidebarTrigger | padding | 0px | 4px 0px |
| teamMenu | sidebarTrigger | gap | 8px | normal |
| teamMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | cursor | default | pointer |
| teamMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | sidebarTriggerIcon | cursor | default | pointer |
| teamMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| teamMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| teamMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| teamMenu | breadcrumbList | width | 263px | 247.844px |
| teamMenu | breadcrumbList | gap | 10px | 6px |
| teamMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| teamMenu | breadcrumbList | box.width | 263 | 247.84 |
| teamMenu | breadcrumbLink | display | inline | block |
| teamMenu | breadcrumbLink | width | auto | 134.672px |
| teamMenu | breadcrumbLink | height | auto | 20px |
| teamMenu | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| teamMenu | breadcrumbLink | box.y | 23 | 22 |
| teamMenu | breadcrumbLink | box.width | 139 | 134.67 |
| teamMenu | breadcrumbLink | box.height | 18 | 20 |
| teamMenu | breadcrumbSeparator | display | block | flex |
| teamMenu | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| teamMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| teamMenu | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| teamMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| teamMenu | breadcrumbPage | width | 90px | 87.1719px |
| teamMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | breadcrumbPage | box.x | 494 | 481.67 |
| teamMenu | breadcrumbPage | box.width | 90 | 87.17 |
| teamMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | menu | display | block | flex |
| teamMenu | menu | height | 207px | 203px |
| teamMenu | menu | margin | 0px | 0px 5px 5px 4px |
| teamMenu | menu | font-size | 16px | 14px |
| teamMenu | menu | line-height | 24px | 20px |
| teamMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| teamMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| teamMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| teamMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| teamMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| teamMenu | menu | box.height | 207 | 203 |
| teamMenu | menuLabel | height | 28px | 24px |
| teamMenu | menuLabel | padding | 6px 8px | 4px 6px |
| teamMenu | menuLabel | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| teamMenu | menuLabel | box.height | 28 | 24 |
| teamMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | menuItem | border-radius | 6px | 8px |
| teamMenu | menuItem | box.y | 41 | 37 |
| teamMenu | menuShortcut | width | 13.4062px | 24.0781px |
| teamMenu | menuShortcut | padding | 0px | 0px 0px 0px 8px |
| teamMenu | menuShortcut | margin | 0px 0px 0px 100.594px | 0px 0px 0px 90.5625px |
| teamMenu | menuShortcut | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| teamMenu | menuShortcut | box.x | 463.59 | 452.92 |
| teamMenu | menuShortcut | box.y | 53 | 49 |
| teamMenu | menuShortcut | box.width | 13.41 | 24.08 |
| teamMenu | menuSeparator | font-size | 16px | 14px |
| teamMenu | menuSeparator | line-height | 24px | 20px |
| teamMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| teamMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| teamMenu | menuSeparator | box.y | 165 | 161 |
| teamMenu | trigger | padding | 8px | 6px 8px |
| teamMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | trigger | cursor | default | pointer |
| teamMenu | trigger | text-align | left | start |
| teamMenu | openTrigger | padding | 8px | 6px 8px |
| teamMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | openTrigger | cursor | default | pointer |
| teamMenu | openTrigger | text-align | left | start |
| teamMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | triggerIcon | cursor | default | pointer |
| teamMenu | triggerIcon | text-align | left | start |
| teamMenu | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| teamMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | chevron | cursor | default | pointer |
| teamMenu | chevron | text-align | left | start |
| teamMenu | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| teamMenu | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | openChevron | cursor | default | pointer |
| teamMenu | openChevron | text-align | left | start |
| projectMenu | menu | value | {"x":247,"y":402,"width":192,"height":115} | {"x":247,"y":400,"width":131.94,"height":103} |
| projectMenu | bottomFromTriggerBottom | value | 95 | 79 |
| projectMenu | endFromTriggerEnd | value | 196 | 136 |
| projectMenu | focus | value | div role=menu[dropdown-menu-content] "View ProjectShare ProjectDelete Project" | div role=menu[dropdown-menu-content] "Design Engineering" |
| projectMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "View Project" | a role=menuitem[dropdown-menu-link-item] "View Project" |
| projectMenu | afterEscape | value | button[dropdown-menu-trigger] "More" | button[sidebar-menu-action] "More for Design Engineering" |
| projectMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | team | padding | 8px | 6px 8px |
| projectMenu | team | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | team | cursor | default | pointer |
| projectMenu | team | text-align | left | start |
| projectMenu | teamLogo | cursor | default | pointer |
| projectMenu | teamLogo | text-align | left | start |
| projectMenu | teamLogoIcon | cursor | default | pointer |
| projectMenu | teamLogoIcon | text-align | left | start |
| projectMenu | teamText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | teamText | cursor | default | pointer |
| projectMenu | teamText | text-align | left | start |
| projectMenu | teamName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | teamName | cursor | default | pointer |
| projectMenu | teamName | text-align | left | start |
| projectMenu | teamPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | teamPlan | cursor | default | pointer |
| projectMenu | teamPlan | text-align | left | start |
| projectMenu | teamChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | teamChevron | cursor | default | pointer |
| projectMenu | teamChevron | text-align | left | start |
| projectMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | groupLabel | gap | normal | 8px |
| projectMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| projectMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sub | box.x | 23 | 22 |
| projectMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | subItem | box.x | 34 | 33 |
| projectMenu | subButton | padding | 0px 8px | 4px 8px |
| projectMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| projectMenu | projectAction | box.x | 223 | 219 |
| projectMenu | projectAction | box.y | 402 | 400 |
| projectMenu | projectAction | box.width | 20 | 24 |
| projectMenu | projectAction | box.height | 20 | 24 |
| projectMenu | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | projectActionIcon | cursor | default | pointer |
| projectMenu | projectActionIcon | box.x | 225 | 223 |
| projectMenu | moreButton | padding | 8px | 6px 8px |
| projectMenu | moreButton | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| projectMenu | moreButton | cursor | default | pointer |
| projectMenu | moreButton | text-align | left | start |
| projectMenu | moreIcon | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| projectMenu | moreIcon | cursor | default | pointer |
| projectMenu | moreIcon | text-align | left | start |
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
| projectMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| projectMenu | breadcrumbLink | box.y | 23 | 22 |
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
| projectMenu | menu | width | 192px | 131.938px |
| projectMenu | menu | height | 115px | 103px |
| projectMenu | menu | margin | 0px | 0px 5px 5px 4px |
| projectMenu | menu | font-size | 16px | 14px |
| projectMenu | menu | line-height | 24px | 20px |
| projectMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| projectMenu | menu | box.y | 402 | 400 |
| projectMenu | menu | box.width | 192 | 131.94 |
| projectMenu | menu | box.height | 115 | 103 |
| projectMenu | menuItem | width | 182px | 121.938px |
| projectMenu | menuItem | height | 32px | 28px |
| projectMenu | menuItem | padding | 6px 8px | 4px 6px |
| projectMenu | menuItem | gap | 8px | 6px |
| projectMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menuItem | border-radius | 6px | 8px |
| projectMenu | menuItem | box.y | 407 | 405 |
| projectMenu | menuItem | box.width | 182 | 121.94 |
| projectMenu | menuItem | box.height | 32 | 28 |
| projectMenu | menuItemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| projectMenu | menuItemIcon | box.x | 260 | 258 |
| projectMenu | menuItemIcon | box.y | 415 | 411 |
| projectMenu | menuDestructive | shown | no | yes |
| projectMenu | menuSeparator | width | 190px | 129.938px |
| projectMenu | menuSeparator | font-size | 16px | 14px |
| projectMenu | menuSeparator | line-height | 24px | 20px |
| projectMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| projectMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| projectMenu | menuSeparator | box.y | 475 | 465 |
| projectMenu | menuSeparator | box.width | 190 | 129.94 |
| projectMenu | trigger | padding | 8px | 6px 8px |
| projectMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | trigger | cursor | default | pointer |
| projectMenu | trigger | text-align | left | start |
| projectMenu | openTrigger | padding | 8px | 6px 8px |
| projectMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | openTrigger | cursor | default | pointer |
| projectMenu | openTrigger | text-align | left | start |
| projectMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | triggerIcon | cursor | default | pointer |
| projectMenu | triggerIcon | text-align | left | start |
| projectMenu | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| projectMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | chevron | cursor | default | pointer |
| projectMenu | chevron | text-align | left | start |
| projectMenu | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| projectMenu | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | openChevron | cursor | default | pointer |
| projectMenu | openChevron | text-align | left | start |
| userMenu | menu | value | {"x":251,"y":774,"width":239,"height":242.5} | {"x":251,"y":793.5,"width":239,"height":222.5} |
| userMenu | topFromTriggerTop | value | -194 | -174 |
| userMenu | bottomFromTriggerBottom | value | 1 | 0 |
| userMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| userMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| userMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| userMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| userMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| userMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | team | padding | 8px | 6px 8px |
| userMenu | team | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | team | cursor | default | pointer |
| userMenu | team | text-align | left | start |
| userMenu | teamLogo | cursor | default | pointer |
| userMenu | teamLogo | text-align | left | start |
| userMenu | teamLogoIcon | cursor | default | pointer |
| userMenu | teamLogoIcon | text-align | left | start |
| userMenu | teamText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | teamText | cursor | default | pointer |
| userMenu | teamText | text-align | left | start |
| userMenu | teamName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | teamName | cursor | default | pointer |
| userMenu | teamName | text-align | left | start |
| userMenu | teamPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | teamPlan | cursor | default | pointer |
| userMenu | teamPlan | text-align | left | start |
| userMenu | teamChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | teamChevron | cursor | default | pointer |
| userMenu | teamChevron | text-align | left | start |
| userMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | groupLabel | gap | normal | 8px |
| userMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| userMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sub | box.x | 23 | 22 |
| userMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | subItem | box.x | 34 | 33 |
| userMenu | subButton | padding | 0px 8px | 4px 8px |
| userMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| userMenu | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectButton | text-align | left | start |
| userMenu | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectIcon | text-align | left | start |
| userMenu | projectAction | width | 20px | 24px |
| userMenu | projectAction | height | 20px | 24px |
| userMenu | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectAction | cursor | default | pointer |
| userMenu | projectAction | box.x | 223 | 219 |
| userMenu | projectAction | box.y | 402 | 400 |
| userMenu | projectAction | box.width | 20 | 24 |
| userMenu | projectAction | box.height | 20 | 24 |
| userMenu | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectActionIcon | cursor | default | pointer |
| userMenu | projectActionIcon | box.x | 225 | 223 |
| userMenu | moreButton | padding | 8px | 6px 8px |
| userMenu | moreButton | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| userMenu | moreButton | cursor | default | pointer |
| userMenu | moreButton | text-align | left | start |
| userMenu | moreIcon | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| userMenu | moreIcon | cursor | default | pointer |
| userMenu | moreIcon | text-align | left | start |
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
| userMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| userMenu | breadcrumbLink | box.y | 23 | 22 |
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
| userMenu | menu | box.y | 774 | 793.5 |
| userMenu | menu | box.height | 242.5 | 222.5 |
| userMenu | menuLabel | display | block | flex |
| userMenu | menuLabel | padding | 0px | 6px 4px |
| userMenu | menuLabel | gap | normal | 8px |
| userMenu | menuLabel | font-size | 14px | 12px |
| userMenu | menuLabel | line-height | 20px | 16px |
| userMenu | menuLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuLabel | box.y | 779 | 798.5 |
| userMenu | menuItem | height | 32px | 28px |
| userMenu | menuItem | padding | 6px 8px | 4px 6px |
| userMenu | menuItem | gap | 8px | 6px |
| userMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuItem | border-radius | 6px | 8px |
| userMenu | menuItem | box.y | 833.5 | 853 |
| userMenu | menuItem | box.height | 32 | 28 |
| userMenu | menuItemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| userMenu | menuItemIcon | box.x | 264 | 262 |
| userMenu | menuItemIcon | box.y | 841.5 | 859 |
| userMenu | menuSeparator | font-size | 16px | 14px |
| userMenu | menuSeparator | line-height | 24px | 20px |
| userMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| userMenu | menuSeparator | box.y | 828.5 | 848 |
| userMenu | menuAvatar | font-size | 14px | 12px |
| userMenu | menuAvatar | line-height | 20px | 16px |
| userMenu | menuAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuAvatar | border-radius | 10px | 9999px |
| userMenu | menuAvatar | overflow | hidden | visible |
| userMenu | menuAvatar | text-align | left | start |
| userMenu | menuAvatar | box.y | 785.75 | 805.25 |
| userMenu | trigger | padding | 8px | 6px 8px |
| userMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | trigger | cursor | default | pointer |
| userMenu | trigger | text-align | left | start |
| userMenu | openTrigger | padding | 8px | 6px 8px |
| userMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | openTrigger | cursor | default | pointer |
| userMenu | openTrigger | text-align | left | start |
| userMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | triggerIcon | cursor | default | pointer |
| userMenu | triggerIcon | text-align | left | start |
| userMenu | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| userMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | chevron | cursor | default | pointer |
| userMenu | chevron | text-align | left | start |
| userMenu | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| userMenu | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | openChevron | cursor | default | pointer |
| userMenu | openChevron | text-align | left | start |
| collapsedTeamMenu | menu | value | {"x":44,"y":8,"width":224,"height":207} | {"x":44,"y":8,"width":164,"height":203} |
| collapsedTeamMenu | bottomFromTriggerBottom | value | 175 | 171 |
| collapsedTeamMenu | endFromTriggerEnd | value | 228 | 168 |
| collapsedTeamMenu | roles | value | ["menuitem","menuitem","menuitem","separator","menuitem"] | ["group","menuitem","menuitem","menuitem","separator","group","menuitem"] |
| collapsedTeamMenu | focus | value | div role=menuitem[dropdown-menu-item] "Acme Inc⌘1" | button role=menuitem[dropdown-menu-item] "Acme Inc⌘1" |
| collapsedTeamMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Acme Corp.⌘2" | button role=menuitem[dropdown-menu-item] "Acme Corp.⌘2" |
| collapsedTeamMenu | beforeEnter | value | div role=menuitem[dropdown-menu-item] "Evil Corp.⌘3" | button role=menuitem[dropdown-menu-item] "Evil Corp.⌘3" |
| collapsedTeamMenu | afterEnter | value | {"closed":true,"team":"Evil Corp.Free","focus":"button[dropdown-menu-trigger] \"Evil Corp.Free\"","state":"collapsed"} | {"closed":true,"team":"Evil Corp.Free","focus":"button[sidebar-menu-button] \"Evil Corp.Free\"","state":"collapsed"} |
| collapsedTeamMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | team | cursor | default | pointer |
| collapsedTeamMenu | team | text-align | left | start |
| collapsedTeamMenu | teamLogo | cursor | default | pointer |
| collapsedTeamMenu | teamLogo | text-align | left | start |
| collapsedTeamMenu | teamLogoIcon | cursor | default | pointer |
| collapsedTeamMenu | teamLogoIcon | text-align | left | start |
| collapsedTeamMenu | teamText | cursor | default | pointer |
| collapsedTeamMenu | teamText | text-align | left | start |
| collapsedTeamMenu | teamName | cursor | default | pointer |
| collapsedTeamMenu | teamName | text-align | left | start |
| collapsedTeamMenu | teamPlan | cursor | default | pointer |
| collapsedTeamMenu | teamPlan | text-align | left | start |
| collapsedTeamMenu | teamChevron | cursor | default | pointer |
| collapsedTeamMenu | teamChevron | text-align | left | start |
| collapsedTeamMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | content | overflow | hidden | hidden auto |
| collapsedTeamMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | groupLabel | gap | normal | 8px |
| collapsedTeamMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsedTeamMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | user | cursor | default | pointer |
| collapsedTeamMenu | user | text-align | left | start |
| collapsedTeamMenu | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | avatar | border-radius | 10px | 9999px |
| collapsedTeamMenu | avatar | cursor | default | pointer |
| collapsedTeamMenu | avatar | overflow | hidden | visible |
| collapsedTeamMenu | avatar | text-align | left | start |
| collapsedTeamMenu | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | userText | cursor | default | pointer |
| collapsedTeamMenu | userText | text-align | left | start |
| collapsedTeamMenu | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | userName | cursor | default | pointer |
| collapsedTeamMenu | userName | text-align | left | start |
| collapsedTeamMenu | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | userEmail | cursor | default | pointer |
| collapsedTeamMenu | userEmail | text-align | left | start |
| collapsedTeamMenu | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | userChevron | cursor | default | pointer |
| collapsedTeamMenu | userChevron | text-align | left | start |
| collapsedTeamMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | insetHeader | padding | 0px | 0px 16px |
| collapsedTeamMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | sidebarTrigger | padding | 0px | 4px 0px |
| collapsedTeamMenu | sidebarTrigger | gap | 8px | normal |
| collapsedTeamMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | cursor | default | pointer |
| collapsedTeamMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | sidebarTriggerIcon | cursor | default | pointer |
| collapsedTeamMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsedTeamMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsedTeamMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsedTeamMenu | breadcrumbList | width | 263px | 247.844px |
| collapsedTeamMenu | breadcrumbList | gap | 10px | 6px |
| collapsedTeamMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedTeamMenu | breadcrumbList | box.width | 263 | 247.84 |
| collapsedTeamMenu | breadcrumbLink | display | inline | block |
| collapsedTeamMenu | breadcrumbLink | width | auto | 134.672px |
| collapsedTeamMenu | breadcrumbLink | height | auto | 20px |
| collapsedTeamMenu | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedTeamMenu | breadcrumbLink | box.y | 15 | 14 |
| collapsedTeamMenu | breadcrumbLink | box.width | 139 | 134.67 |
| collapsedTeamMenu | breadcrumbLink | box.height | 18 | 20 |
| collapsedTeamMenu | breadcrumbSeparator | display | block | flex |
| collapsedTeamMenu | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedTeamMenu | breadcrumbSeparator | box.x | 262 | 253.67 |
| collapsedTeamMenu | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedTeamMenu | breadcrumbSeparatorIcon | box.x | 262 | 253.67 |
| collapsedTeamMenu | breadcrumbPage | width | 90px | 87.1719px |
| collapsedTeamMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | breadcrumbPage | box.x | 286 | 273.67 |
| collapsedTeamMenu | breadcrumbPage | box.width | 90 | 87.17 |
| collapsedTeamMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | menu | display | block | flex |
| collapsedTeamMenu | menu | width | 224px | 164px |
| collapsedTeamMenu | menu | height | 207px | 203px |
| collapsedTeamMenu | menu | margin | 0px | 0px 5px 5px 4px |
| collapsedTeamMenu | menu | font-size | 16px | 14px |
| collapsedTeamMenu | menu | line-height | 24px | 20px |
| collapsedTeamMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedTeamMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedTeamMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedTeamMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedTeamMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| collapsedTeamMenu | menu | box.width | 224 | 164 |
| collapsedTeamMenu | menu | box.height | 207 | 203 |
| collapsedTeamMenu | menuLabel | width | 214px | 154px |
| collapsedTeamMenu | menuLabel | height | 28px | 24px |
| collapsedTeamMenu | menuLabel | padding | 6px 8px | 4px 6px |
| collapsedTeamMenu | menuLabel | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedTeamMenu | menuLabel | box.width | 214 | 154 |
| collapsedTeamMenu | menuLabel | box.height | 28 | 24 |
| collapsedTeamMenu | menuItem | width | 214px | 154px |
| collapsedTeamMenu | menuItem | border-radius | 6px | 8px |
| collapsedTeamMenu | menuItem | outline | none | rgb(115, 115, 115) solid 2px |
| collapsedTeamMenu | menuItem | outline-offset | 0px | 2px |
| collapsedTeamMenu | menuItem | box.y | 41 | 37 |
| collapsedTeamMenu | menuItem | box.width | 214 | 154 |
| collapsedTeamMenu | menuShortcut | width | 13.4062px | 24.0781px |
| collapsedTeamMenu | menuShortcut | padding | 0px | 0px 0px 0px 8px |
| collapsedTeamMenu | menuShortcut | margin | 0px 0px 0px 85.5938px | 0px 0px 0px 15.5625px |
| collapsedTeamMenu | menuShortcut | color | rgb(115, 115, 115) | rgb(23, 23, 23) |
| collapsedTeamMenu | menuShortcut | box.x | 241.59 | 170.92 |
| collapsedTeamMenu | menuShortcut | box.y | 53 | 49 |
| collapsedTeamMenu | menuShortcut | box.width | 13.41 | 24.08 |
| collapsedTeamMenu | menuSeparator | width | 222px | 162px |
| collapsedTeamMenu | menuSeparator | font-size | 16px | 14px |
| collapsedTeamMenu | menuSeparator | line-height | 24px | 20px |
| collapsedTeamMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsedTeamMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| collapsedTeamMenu | menuSeparator | box.y | 165 | 161 |
| collapsedTeamMenu | menuSeparator | box.width | 222 | 162 |
| collapsedTeamMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | trigger | cursor | default | pointer |
| collapsedTeamMenu | trigger | text-align | left | start |
| collapsedTeamMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | openTrigger | cursor | default | pointer |
| collapsedTeamMenu | openTrigger | text-align | left | start |
| collapsedTeamMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | triggerIcon | cursor | default | pointer |
| collapsedTeamMenu | triggerIcon | text-align | left | start |
| collapsedTeamMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | chevron | cursor | default | pointer |
| collapsedTeamMenu | chevron | text-align | left | start |
| collapsedTeamMenu | chevron | box.x | 95 | 93.14 |
| collapsedTeamMenu | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | openChevron | cursor | default | pointer |
| collapsedTeamMenu | openChevron | text-align | left | start |
| collapsedTeamMenu | openChevron | box.x | 121 | 118.83 |
| collapsedUserMenu | menu | value | {"x":44,"y":774,"width":224,"height":242.5} | {"x":44,"y":793.5,"width":163.56,"height":222.5} |
| collapsedUserMenu | topFromTriggerTop | value | -210 | -190 |
| collapsedUserMenu | bottomFromTriggerBottom | value | 1 | 0 |
| collapsedUserMenu | endFromTriggerEnd | value | 228 | 168 |
| collapsedUserMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| collapsedUserMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| collapsedUserMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| collapsedUserMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| collapsedUserMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| collapsedUserMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | team | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | team | cursor | default | pointer |
| collapsedUserMenu | team | text-align | left | start |
| collapsedUserMenu | teamLogo | cursor | default | pointer |
| collapsedUserMenu | teamLogo | text-align | left | start |
| collapsedUserMenu | teamLogoIcon | cursor | default | pointer |
| collapsedUserMenu | teamLogoIcon | text-align | left | start |
| collapsedUserMenu | teamLogoIcon | icon | 1ba5795a | 109079b9 |
| collapsedUserMenu | teamText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | teamText | cursor | default | pointer |
| collapsedUserMenu | teamText | text-align | left | start |
| collapsedUserMenu | teamName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | teamName | cursor | default | pointer |
| collapsedUserMenu | teamName | text-align | left | start |
| collapsedUserMenu | teamPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | teamPlan | cursor | default | pointer |
| collapsedUserMenu | teamPlan | text-align | left | start |
| collapsedUserMenu | teamChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | teamChevron | cursor | default | pointer |
| collapsedUserMenu | teamChevron | text-align | left | start |
| collapsedUserMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | content | overflow | hidden | hidden auto |
| collapsedUserMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | groupLabel | gap | normal | 8px |
| collapsedUserMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsedUserMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | user | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsedUserMenu | user | cursor | default | pointer |
| collapsedUserMenu | user | text-align | left | start |
| collapsedUserMenu | avatar | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsedUserMenu | avatar | border-radius | 10px | 9999px |
| collapsedUserMenu | avatar | cursor | default | pointer |
| collapsedUserMenu | avatar | overflow | hidden | visible |
| collapsedUserMenu | avatar | text-align | left | start |
| collapsedUserMenu | userText | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsedUserMenu | userText | cursor | default | pointer |
| collapsedUserMenu | userText | text-align | left | start |
| collapsedUserMenu | userName | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsedUserMenu | userName | cursor | default | pointer |
| collapsedUserMenu | userName | text-align | left | start |
| collapsedUserMenu | userEmail | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsedUserMenu | userEmail | cursor | default | pointer |
| collapsedUserMenu | userEmail | text-align | left | start |
| collapsedUserMenu | userChevron | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsedUserMenu | userChevron | cursor | default | pointer |
| collapsedUserMenu | userChevron | text-align | left | start |
| collapsedUserMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | insetHeader | padding | 0px | 0px 16px |
| collapsedUserMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | sidebarTrigger | padding | 0px | 4px 0px |
| collapsedUserMenu | sidebarTrigger | gap | 8px | normal |
| collapsedUserMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | cursor | default | pointer |
| collapsedUserMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | sidebarTriggerIcon | cursor | default | pointer |
| collapsedUserMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsedUserMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsedUserMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsedUserMenu | breadcrumbList | width | 263px | 247.844px |
| collapsedUserMenu | breadcrumbList | gap | 10px | 6px |
| collapsedUserMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedUserMenu | breadcrumbList | box.width | 263 | 247.84 |
| collapsedUserMenu | breadcrumbLink | display | inline | block |
| collapsedUserMenu | breadcrumbLink | width | auto | 134.672px |
| collapsedUserMenu | breadcrumbLink | height | auto | 20px |
| collapsedUserMenu | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedUserMenu | breadcrumbLink | box.y | 15 | 14 |
| collapsedUserMenu | breadcrumbLink | box.width | 139 | 134.67 |
| collapsedUserMenu | breadcrumbLink | box.height | 18 | 20 |
| collapsedUserMenu | breadcrumbSeparator | display | block | flex |
| collapsedUserMenu | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedUserMenu | breadcrumbSeparator | box.x | 262 | 253.67 |
| collapsedUserMenu | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedUserMenu | breadcrumbSeparatorIcon | box.x | 262 | 253.67 |
| collapsedUserMenu | breadcrumbPage | width | 90px | 87.1719px |
| collapsedUserMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | breadcrumbPage | box.x | 286 | 273.67 |
| collapsedUserMenu | breadcrumbPage | box.width | 90 | 87.17 |
| collapsedUserMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | menu | display | block | flex |
| collapsedUserMenu | menu | width | 224px | 163.562px |
| collapsedUserMenu | menu | height | 242.5px | 222.5px |
| collapsedUserMenu | menu | margin | 0px | 5px 5px 0px 4px |
| collapsedUserMenu | menu | font-size | 16px | 14px |
| collapsedUserMenu | menu | line-height | 24px | 20px |
| collapsedUserMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedUserMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedUserMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedUserMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedUserMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| collapsedUserMenu | menu | box.y | 774 | 793.5 |
| collapsedUserMenu | menu | box.width | 224 | 163.56 |
| collapsedUserMenu | menu | box.height | 242.5 | 222.5 |
| collapsedUserMenu | menuLabel | display | block | flex |
| collapsedUserMenu | menuLabel | width | 214px | 153.562px |
| collapsedUserMenu | menuLabel | padding | 0px | 6px 4px |
| collapsedUserMenu | menuLabel | gap | normal | 8px |
| collapsedUserMenu | menuLabel | font-size | 14px | 12px |
| collapsedUserMenu | menuLabel | line-height | 20px | 16px |
| collapsedUserMenu | menuLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | menuLabel | box.y | 779 | 798.5 |
| collapsedUserMenu | menuLabel | box.width | 214 | 153.56 |
| collapsedUserMenu | menuItem | width | 214px | 153.562px |
| collapsedUserMenu | menuItem | height | 32px | 28px |
| collapsedUserMenu | menuItem | padding | 6px 8px | 4px 6px |
| collapsedUserMenu | menuItem | gap | 8px | 6px |
| collapsedUserMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | menuItem | border-radius | 6px | 8px |
| collapsedUserMenu | menuItem | box.y | 833.5 | 853 |
| collapsedUserMenu | menuItem | box.width | 214 | 153.56 |
| collapsedUserMenu | menuItem | box.height | 32 | 28 |
| collapsedUserMenu | menuItemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| collapsedUserMenu | menuItemIcon | box.x | 57 | 55 |
| collapsedUserMenu | menuItemIcon | box.y | 841.5 | 859 |
| collapsedUserMenu | menuSeparator | width | 222px | 161.562px |
| collapsedUserMenu | menuSeparator | font-size | 16px | 14px |
| collapsedUserMenu | menuSeparator | line-height | 24px | 20px |
| collapsedUserMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsedUserMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| collapsedUserMenu | menuSeparator | box.y | 828.5 | 848 |
| collapsedUserMenu | menuSeparator | box.width | 222 | 161.56 |
| collapsedUserMenu | menuAvatar | font-size | 14px | 12px |
| collapsedUserMenu | menuAvatar | line-height | 20px | 16px |
| collapsedUserMenu | menuAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | menuAvatar | border-radius | 10px | 9999px |
| collapsedUserMenu | menuAvatar | overflow | hidden | visible |
| collapsedUserMenu | menuAvatar | text-align | left | start |
| collapsedUserMenu | menuAvatar | box.y | 785.75 | 805.25 |
| collapsedUserMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | trigger | cursor | default | pointer |
| collapsedUserMenu | trigger | text-align | left | start |
| collapsedUserMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | openTrigger | cursor | default | pointer |
| collapsedUserMenu | openTrigger | text-align | left | start |
| collapsedUserMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | triggerIcon | cursor | default | pointer |
| collapsedUserMenu | triggerIcon | text-align | left | start |
| collapsedUserMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | chevron | cursor | default | pointer |
| collapsedUserMenu | chevron | text-align | left | start |
| collapsedUserMenu | chevron | box.x | 95 | 93.14 |
| collapsedUserMenu | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | openChevron | cursor | default | pointer |
| collapsedUserMenu | openChevron | text-align | left | start |
| collapsedUserMenu | openChevron | box.x | 121 | 118.83 |

## standalone-tablet-dark

Focus order by name differs. shadcn: Acme IncEnterprise → Playground → History → Starred → Settings → Models → Documentation → Settings → Design Engineering → More → Sales & Marketing → More → Travel → More → More → shadcnm@example.com. RemixCN: Acme IncEnterprise → Playground → History → Starred → Settings → Models → Documentation → Settings → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → AMAlex Morganalex@example.com.

Collapsed focus order by name differs. shadcn: Acme IncEnterprise → Playground → Models → Documentation → Settings → shadcnm@example.com → Toggle Sidebar → Build Your Application → outside the block → Acme IncEnterprise. RemixCN: Acme IncEnterprise → Playground → Models → Documentation → Settings → AMAlex Morganalex@example.com → Toggle Sidebar → Build Your Application → outside the block → Acme IncEnterprise.

Same on both: frameShown, frameWidth, frameInnerWidth, sections, keyboardStart, pointer, keyboardEnter, keyboardSpace, collapsedKeyboardEnter, reopened, projectMenuHover.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"Acme IncEnterprise\"","button[collapsible-trigger] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","button[collapsible-trigger] \"Models\"","button[collapsible-trigger] \"Documentation\"","button[collapsible-trigger] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["button[sidebar-menu-button] \"Acme IncEnterprise\"","summary[sidebar-menu-button] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","summary[sidebar-menu-button] \"Models\"","summary[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-button] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| behavior | hover | value | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"default"} | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"pointer"} |
| behavior | pointerFocus | value | button[collapsible-trigger] "Playground" | summary[sidebar-menu-button] "Playground" |
| behavior | triggerFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | collapsedTooltip | value | {"text":"ModelsModels","box":{"x":50,"y":94,"width":65,"height":28},"role":null,"styles":{"font-size":"12px","padding":"6px 12px","border-radius":"8px","background-color":"rgb(250, 250, 250)","color":"rgb(10, 10, 10)","box-shadow":"none"}} | {"text":"Models","box":{"x":44,"y":94,"width":62.69,"height":28},"role":"tooltip","styles":{"font-size":"12px","padding":"6px 12px","border-radius":"8px","background-color":"rgb(250, 250, 250)","color":"rgb(10, 10, 10)","box-shadow":"none"}} |
| behavior | collapsedKeyboardTooltip | value | [] | ["Documentation"] |
| behavior | collapsedKeyboardFocus | value | button[collapsible-trigger] "Documentation" | summary[sidebar-menu-button] "Documentation" |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | team | padding | 8px | 6px 8px |
| rest | team | cursor | default | pointer |
| rest | team | text-align | left | start |
| rest | teamLogo | cursor | default | pointer |
| rest | teamLogo | text-align | left | start |
| rest | teamLogoIcon | cursor | default | pointer |
| rest | teamLogoIcon | text-align | left | start |
| rest | teamText | cursor | default | pointer |
| rest | teamText | text-align | left | start |
| rest | teamName | cursor | default | pointer |
| rest | teamName | text-align | left | start |
| rest | teamPlan | cursor | default | pointer |
| rest | teamPlan | text-align | left | start |
| rest | teamChevron | cursor | default | pointer |
| rest | teamChevron | text-align | left | start |
| rest | groupLabel | gap | normal | 8px |
| rest | sub | box.x | 23 | 22 |
| rest | subItem | box.x | 34 | 33 |
| rest | subButton | padding | 0px 8px | 4px 8px |
| rest | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| rest | projectButton | text-align | left | start |
| rest | projectIcon | text-align | left | start |
| rest | projectAction | width | 20px | 24px |
| rest | projectAction | height | 20px | 24px |
| rest | projectAction | cursor | default | pointer |
| rest | projectAction | box.x | 223 | 219 |
| rest | projectAction | box.y | 402 | 400 |
| rest | projectAction | box.width | 20 | 24 |
| rest | projectAction | box.height | 20 | 24 |
| rest | projectActionIcon | cursor | default | pointer |
| rest | projectActionIcon | box.x | 225 | 223 |
| rest | moreButton | padding | 8px | 6px 8px |
| rest | moreButton | cursor | default | pointer |
| rest | moreButton | text-align | left | start |
| rest | moreIcon | cursor | default | pointer |
| rest | moreIcon | text-align | left | start |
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
| rest | breadcrumbLink | box.y | 23 | 22 |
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
| rest | trigger | padding | 8px | 6px 8px |
| rest | trigger | cursor | default | pointer |
| rest | trigger | text-align | left | start |
| rest | openTrigger | padding | 8px | 6px 8px |
| rest | openTrigger | cursor | default | pointer |
| rest | openTrigger | text-align | left | start |
| rest | triggerIcon | cursor | default | pointer |
| rest | triggerIcon | text-align | left | start |
| rest | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| rest | chevron | cursor | default | pointer |
| rest | chevron | text-align | left | start |
| rest | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| rest | openChevron | cursor | default | pointer |
| rest | openChevron | text-align | left | start |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | team | cursor | default | pointer |
| collapsed | team | text-align | left | start |
| collapsed | teamLogo | cursor | default | pointer |
| collapsed | teamLogo | text-align | left | start |
| collapsed | teamLogoIcon | cursor | default | pointer |
| collapsed | teamLogoIcon | text-align | left | start |
| collapsed | teamText | cursor | default | pointer |
| collapsed | teamText | text-align | left | start |
| collapsed | teamName | cursor | default | pointer |
| collapsed | teamName | text-align | left | start |
| collapsed | teamPlan | cursor | default | pointer |
| collapsed | teamPlan | text-align | left | start |
| collapsed | teamChevron | cursor | default | pointer |
| collapsed | teamChevron | text-align | left | start |
| collapsed | content | overflow | hidden | hidden auto |
| collapsed | groupLabel | gap | normal | 8px |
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
| collapsed | breadcrumbLink | color | rgb(207, 208, 208) | rgb(166, 166, 166) |
| collapsed | breadcrumbLink | box.y | 15 | 14 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | box.x | 262 | 253.67 |
| collapsed | breadcrumbSeparatorIcon | box.x | 262 | 253.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | box.x | 286 | 273.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | trigger | cursor | default | pointer |
| collapsed | trigger | text-align | left | start |
| collapsed | openTrigger | cursor | default | pointer |
| collapsed | openTrigger | text-align | left | start |
| collapsed | triggerIcon | cursor | default | pointer |
| collapsed | triggerIcon | text-align | left | start |
| collapsed | chevron | cursor | default | pointer |
| collapsed | chevron | text-align | left | start |
| collapsed | chevron | box.x | 95 | 93.14 |
| collapsed | openChevron | cursor | default | pointer |
| collapsed | openChevron | text-align | left | start |
| collapsed | openChevron | box.x | 121 | 118.83 |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"Acme IncEnterprise\"","button[collapsible-trigger] \"Playground\"","button[collapsible-trigger] \"Models\"","button[collapsible-trigger] \"Documentation\"","button[collapsible-trigger] \"Settings\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[dropdown-menu-trigger] \"Acme IncEnterprise\""] | ["button[sidebar-menu-button] \"Acme IncEnterprise\"","summary[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-button] \"Models\"","summary[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-button] \"Settings\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Acme IncEnterpriseTeamsAcme Inc⌘1Acme Co\"","button[sidebar-menu-button] \"Acme IncEnterprise\""] |
| teamMenu | menu | value | {"x":251,"y":8,"width":239,"height":207} | {"x":251,"y":8,"width":239,"height":203} |
| teamMenu | bottomFromTriggerBottom | value | 159 | 155 |
| teamMenu | roles | value | ["menuitem","menuitem","menuitem","separator","menuitem"] | ["group","menuitem","menuitem","menuitem","separator","group","menuitem"] |
| teamMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Acme Inc⌘1" | button role=menuitem[dropdown-menu-item] "Acme Inc⌘1" |
| teamMenu | afterEscape | value | button[dropdown-menu-trigger] "Acme IncEnterprise" | button[sidebar-menu-button] "Acme IncEnterprise" |
| teamMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | team | padding | 8px | 6px 8px |
| teamMenu | team | cursor | default | pointer |
| teamMenu | team | text-align | left | start |
| teamMenu | teamLogo | cursor | default | pointer |
| teamMenu | teamLogo | text-align | left | start |
| teamMenu | teamLogoIcon | cursor | default | pointer |
| teamMenu | teamLogoIcon | text-align | left | start |
| teamMenu | teamText | cursor | default | pointer |
| teamMenu | teamText | text-align | left | start |
| teamMenu | teamName | cursor | default | pointer |
| teamMenu | teamName | text-align | left | start |
| teamMenu | teamPlan | cursor | default | pointer |
| teamMenu | teamPlan | text-align | left | start |
| teamMenu | teamChevron | cursor | default | pointer |
| teamMenu | teamChevron | text-align | left | start |
| teamMenu | groupLabel | gap | normal | 8px |
| teamMenu | sub | box.x | 23 | 22 |
| teamMenu | subItem | box.x | 34 | 33 |
| teamMenu | subButton | padding | 0px 8px | 4px 8px |
| teamMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| teamMenu | projectButton | text-align | left | start |
| teamMenu | projectIcon | text-align | left | start |
| teamMenu | projectAction | width | 20px | 24px |
| teamMenu | projectAction | height | 20px | 24px |
| teamMenu | projectAction | cursor | default | pointer |
| teamMenu | projectAction | box.x | 223 | 219 |
| teamMenu | projectAction | box.y | 402 | 400 |
| teamMenu | projectAction | box.width | 20 | 24 |
| teamMenu | projectAction | box.height | 20 | 24 |
| teamMenu | projectActionIcon | cursor | default | pointer |
| teamMenu | projectActionIcon | box.x | 225 | 223 |
| teamMenu | moreButton | padding | 8px | 6px 8px |
| teamMenu | moreButton | cursor | default | pointer |
| teamMenu | moreButton | text-align | left | start |
| teamMenu | moreIcon | cursor | default | pointer |
| teamMenu | moreIcon | text-align | left | start |
| teamMenu | user | padding | 8px | 6px 8px |
| teamMenu | user | cursor | default | pointer |
| teamMenu | user | text-align | left | start |
| teamMenu | avatar | border-radius | 10px | 9999px |
| teamMenu | avatar | cursor | default | pointer |
| teamMenu | avatar | overflow | hidden | visible |
| teamMenu | avatar | text-align | left | start |
| teamMenu | userText | cursor | default | pointer |
| teamMenu | userText | text-align | left | start |
| teamMenu | userName | cursor | default | pointer |
| teamMenu | userName | text-align | left | start |
| teamMenu | userEmail | cursor | default | pointer |
| teamMenu | userEmail | text-align | left | start |
| teamMenu | userChevron | cursor | default | pointer |
| teamMenu | userChevron | text-align | left | start |
| teamMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | insetHeader | padding | 0px | 0px 16px |
| teamMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | sidebarTrigger | padding | 0px | 4px 0px |
| teamMenu | sidebarTrigger | gap | 8px | normal |
| teamMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | cursor | default | pointer |
| teamMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | sidebarTriggerIcon | cursor | default | pointer |
| teamMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| teamMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| teamMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| teamMenu | breadcrumbList | width | 263px | 247.844px |
| teamMenu | breadcrumbList | gap | 10px | 6px |
| teamMenu | breadcrumbList | box.width | 263 | 247.84 |
| teamMenu | breadcrumbLink | display | inline | block |
| teamMenu | breadcrumbLink | width | auto | 134.672px |
| teamMenu | breadcrumbLink | height | auto | 20px |
| teamMenu | breadcrumbLink | box.y | 23 | 22 |
| teamMenu | breadcrumbLink | box.width | 139 | 134.67 |
| teamMenu | breadcrumbLink | box.height | 18 | 20 |
| teamMenu | breadcrumbSeparator | display | block | flex |
| teamMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| teamMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| teamMenu | breadcrumbPage | width | 90px | 87.1719px |
| teamMenu | breadcrumbPage | box.x | 494 | 481.67 |
| teamMenu | breadcrumbPage | box.width | 90 | 87.17 |
| teamMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | menu | display | block | flex |
| teamMenu | menu | height | 207px | 203px |
| teamMenu | menu | margin | 0px | 0px 5px 5px 4px |
| teamMenu | menu | font-size | 16px | 14px |
| teamMenu | menu | line-height | 24px | 20px |
| teamMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| teamMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| teamMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| teamMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| teamMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| teamMenu | menu | box.height | 207 | 203 |
| teamMenu | menuLabel | height | 28px | 24px |
| teamMenu | menuLabel | padding | 6px 8px | 4px 6px |
| teamMenu | menuLabel | box.height | 28 | 24 |
| teamMenu | menuItem | border-radius | 6px | 8px |
| teamMenu | menuItem | box.y | 41 | 37 |
| teamMenu | menuShortcut | width | 13.4062px | 24.0781px |
| teamMenu | menuShortcut | padding | 0px | 0px 0px 0px 8px |
| teamMenu | menuShortcut | margin | 0px 0px 0px 100.594px | 0px 0px 0px 90.5625px |
| teamMenu | menuShortcut | box.x | 463.59 | 452.92 |
| teamMenu | menuShortcut | box.y | 53 | 49 |
| teamMenu | menuShortcut | box.width | 13.41 | 24.08 |
| teamMenu | menuSeparator | font-size | 16px | 14px |
| teamMenu | menuSeparator | line-height | 24px | 20px |
| teamMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| teamMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| teamMenu | menuSeparator | box.y | 165 | 161 |
| teamMenu | trigger | padding | 8px | 6px 8px |
| teamMenu | trigger | cursor | default | pointer |
| teamMenu | trigger | text-align | left | start |
| teamMenu | openTrigger | padding | 8px | 6px 8px |
| teamMenu | openTrigger | cursor | default | pointer |
| teamMenu | openTrigger | text-align | left | start |
| teamMenu | triggerIcon | cursor | default | pointer |
| teamMenu | triggerIcon | text-align | left | start |
| teamMenu | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| teamMenu | chevron | cursor | default | pointer |
| teamMenu | chevron | text-align | left | start |
| teamMenu | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| teamMenu | openChevron | cursor | default | pointer |
| teamMenu | openChevron | text-align | left | start |
| projectMenu | menu | value | {"x":247,"y":402,"width":192,"height":115} | {"x":247,"y":400,"width":131.94,"height":103} |
| projectMenu | bottomFromTriggerBottom | value | 95 | 79 |
| projectMenu | endFromTriggerEnd | value | 196 | 136 |
| projectMenu | focus | value | div role=menu[dropdown-menu-content] "View ProjectShare ProjectDelete Project" | div role=menu[dropdown-menu-content] "Design Engineering" |
| projectMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "View Project" | a role=menuitem[dropdown-menu-link-item] "View Project" |
| projectMenu | afterEscape | value | button[dropdown-menu-trigger] "More" | button[sidebar-menu-action] "More for Design Engineering" |
| projectMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | team | padding | 8px | 6px 8px |
| projectMenu | team | cursor | default | pointer |
| projectMenu | team | text-align | left | start |
| projectMenu | teamLogo | cursor | default | pointer |
| projectMenu | teamLogo | text-align | left | start |
| projectMenu | teamLogoIcon | cursor | default | pointer |
| projectMenu | teamLogoIcon | text-align | left | start |
| projectMenu | teamText | cursor | default | pointer |
| projectMenu | teamText | text-align | left | start |
| projectMenu | teamName | cursor | default | pointer |
| projectMenu | teamName | text-align | left | start |
| projectMenu | teamPlan | cursor | default | pointer |
| projectMenu | teamPlan | text-align | left | start |
| projectMenu | teamChevron | cursor | default | pointer |
| projectMenu | teamChevron | text-align | left | start |
| projectMenu | groupLabel | gap | normal | 8px |
| projectMenu | sub | box.x | 23 | 22 |
| projectMenu | subItem | box.x | 34 | 33 |
| projectMenu | subButton | padding | 0px 8px | 4px 8px |
| projectMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| projectMenu | projectButton | text-align | left | start |
| projectMenu | projectIcon | text-align | left | start |
| projectMenu | projectAction | width | 20px | 24px |
| projectMenu | projectAction | height | 20px | 24px |
| projectMenu | projectAction | background-color | rgba(0, 0, 0, 0) | rgb(38, 38, 38) |
| projectMenu | projectAction | cursor | default | pointer |
| projectMenu | projectAction | box.x | 223 | 219 |
| projectMenu | projectAction | box.y | 402 | 400 |
| projectMenu | projectAction | box.width | 20 | 24 |
| projectMenu | projectAction | box.height | 20 | 24 |
| projectMenu | projectActionIcon | cursor | default | pointer |
| projectMenu | projectActionIcon | box.x | 225 | 223 |
| projectMenu | moreButton | padding | 8px | 6px 8px |
| projectMenu | moreButton | cursor | default | pointer |
| projectMenu | moreButton | text-align | left | start |
| projectMenu | moreIcon | cursor | default | pointer |
| projectMenu | moreIcon | text-align | left | start |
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
| projectMenu | breadcrumbLink | box.y | 23 | 22 |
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
| projectMenu | menu | width | 192px | 131.938px |
| projectMenu | menu | height | 115px | 103px |
| projectMenu | menu | margin | 0px | 0px 5px 5px 4px |
| projectMenu | menu | font-size | 16px | 14px |
| projectMenu | menu | line-height | 24px | 20px |
| projectMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| projectMenu | menu | box.y | 402 | 400 |
| projectMenu | menu | box.width | 192 | 131.94 |
| projectMenu | menu | box.height | 115 | 103 |
| projectMenu | menuItem | width | 182px | 121.938px |
| projectMenu | menuItem | height | 32px | 28px |
| projectMenu | menuItem | padding | 6px 8px | 4px 6px |
| projectMenu | menuItem | gap | 8px | 6px |
| projectMenu | menuItem | border-radius | 6px | 8px |
| projectMenu | menuItem | box.y | 407 | 405 |
| projectMenu | menuItem | box.width | 182 | 121.94 |
| projectMenu | menuItem | box.height | 32 | 28 |
| projectMenu | menuItemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| projectMenu | menuItemIcon | box.x | 260 | 258 |
| projectMenu | menuItemIcon | box.y | 415 | 411 |
| projectMenu | menuDestructive | shown | no | yes |
| projectMenu | menuSeparator | width | 190px | 129.938px |
| projectMenu | menuSeparator | font-size | 16px | 14px |
| projectMenu | menuSeparator | line-height | 24px | 20px |
| projectMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| projectMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| projectMenu | menuSeparator | box.y | 475 | 465 |
| projectMenu | menuSeparator | box.width | 190 | 129.94 |
| projectMenu | trigger | padding | 8px | 6px 8px |
| projectMenu | trigger | cursor | default | pointer |
| projectMenu | trigger | text-align | left | start |
| projectMenu | openTrigger | padding | 8px | 6px 8px |
| projectMenu | openTrigger | cursor | default | pointer |
| projectMenu | openTrigger | text-align | left | start |
| projectMenu | triggerIcon | cursor | default | pointer |
| projectMenu | triggerIcon | text-align | left | start |
| projectMenu | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| projectMenu | chevron | cursor | default | pointer |
| projectMenu | chevron | text-align | left | start |
| projectMenu | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| projectMenu | openChevron | cursor | default | pointer |
| projectMenu | openChevron | text-align | left | start |
| userMenu | menu | value | {"x":251,"y":774,"width":239,"height":242.5} | {"x":251,"y":793.5,"width":239,"height":222.5} |
| userMenu | topFromTriggerTop | value | -194 | -174 |
| userMenu | bottomFromTriggerBottom | value | 1 | 0 |
| userMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| userMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| userMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| userMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| userMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| userMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | team | padding | 8px | 6px 8px |
| userMenu | team | cursor | default | pointer |
| userMenu | team | text-align | left | start |
| userMenu | teamLogo | cursor | default | pointer |
| userMenu | teamLogo | text-align | left | start |
| userMenu | teamLogoIcon | cursor | default | pointer |
| userMenu | teamLogoIcon | text-align | left | start |
| userMenu | teamText | cursor | default | pointer |
| userMenu | teamText | text-align | left | start |
| userMenu | teamName | cursor | default | pointer |
| userMenu | teamName | text-align | left | start |
| userMenu | teamPlan | cursor | default | pointer |
| userMenu | teamPlan | text-align | left | start |
| userMenu | teamChevron | cursor | default | pointer |
| userMenu | teamChevron | text-align | left | start |
| userMenu | groupLabel | gap | normal | 8px |
| userMenu | sub | box.x | 23 | 22 |
| userMenu | subItem | box.x | 34 | 33 |
| userMenu | subButton | padding | 0px 8px | 4px 8px |
| userMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| userMenu | projectButton | text-align | left | start |
| userMenu | projectIcon | text-align | left | start |
| userMenu | projectAction | width | 20px | 24px |
| userMenu | projectAction | height | 20px | 24px |
| userMenu | projectAction | cursor | default | pointer |
| userMenu | projectAction | box.x | 223 | 219 |
| userMenu | projectAction | box.y | 402 | 400 |
| userMenu | projectAction | box.width | 20 | 24 |
| userMenu | projectAction | box.height | 20 | 24 |
| userMenu | projectActionIcon | cursor | default | pointer |
| userMenu | projectActionIcon | box.x | 225 | 223 |
| userMenu | moreButton | padding | 8px | 6px 8px |
| userMenu | moreButton | cursor | default | pointer |
| userMenu | moreButton | text-align | left | start |
| userMenu | moreIcon | cursor | default | pointer |
| userMenu | moreIcon | text-align | left | start |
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
| userMenu | breadcrumbLink | box.y | 23 | 22 |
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
| userMenu | menu | box.y | 774 | 793.5 |
| userMenu | menu | box.height | 242.5 | 222.5 |
| userMenu | menuLabel | display | block | flex |
| userMenu | menuLabel | padding | 0px | 6px 4px |
| userMenu | menuLabel | gap | normal | 8px |
| userMenu | menuLabel | font-size | 14px | 12px |
| userMenu | menuLabel | line-height | 20px | 16px |
| userMenu | menuLabel | box.y | 779 | 798.5 |
| userMenu | menuItem | height | 32px | 28px |
| userMenu | menuItem | padding | 6px 8px | 4px 6px |
| userMenu | menuItem | gap | 8px | 6px |
| userMenu | menuItem | border-radius | 6px | 8px |
| userMenu | menuItem | box.y | 833.5 | 853 |
| userMenu | menuItem | box.height | 32 | 28 |
| userMenu | menuItemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| userMenu | menuItemIcon | box.x | 264 | 262 |
| userMenu | menuItemIcon | box.y | 841.5 | 859 |
| userMenu | menuSeparator | font-size | 16px | 14px |
| userMenu | menuSeparator | line-height | 24px | 20px |
| userMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | menuSeparator | box.y | 828.5 | 848 |
| userMenu | menuAvatar | font-size | 14px | 12px |
| userMenu | menuAvatar | line-height | 20px | 16px |
| userMenu | menuAvatar | border-radius | 10px | 9999px |
| userMenu | menuAvatar | overflow | hidden | visible |
| userMenu | menuAvatar | text-align | left | start |
| userMenu | menuAvatar | box.y | 785.75 | 805.25 |
| userMenu | trigger | padding | 8px | 6px 8px |
| userMenu | trigger | cursor | default | pointer |
| userMenu | trigger | text-align | left | start |
| userMenu | openTrigger | padding | 8px | 6px 8px |
| userMenu | openTrigger | cursor | default | pointer |
| userMenu | openTrigger | text-align | left | start |
| userMenu | triggerIcon | cursor | default | pointer |
| userMenu | triggerIcon | text-align | left | start |
| userMenu | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| userMenu | chevron | cursor | default | pointer |
| userMenu | chevron | text-align | left | start |
| userMenu | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| userMenu | openChevron | cursor | default | pointer |
| userMenu | openChevron | text-align | left | start |
| collapsedTeamMenu | menu | value | {"x":44,"y":8,"width":224,"height":207} | {"x":44,"y":8,"width":164,"height":203} |
| collapsedTeamMenu | bottomFromTriggerBottom | value | 175 | 171 |
| collapsedTeamMenu | endFromTriggerEnd | value | 228 | 168 |
| collapsedTeamMenu | roles | value | ["menuitem","menuitem","menuitem","separator","menuitem"] | ["group","menuitem","menuitem","menuitem","separator","group","menuitem"] |
| collapsedTeamMenu | focus | value | div role=menuitem[dropdown-menu-item] "Acme Inc⌘1" | button role=menuitem[dropdown-menu-item] "Acme Inc⌘1" |
| collapsedTeamMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Acme Corp.⌘2" | button role=menuitem[dropdown-menu-item] "Acme Corp.⌘2" |
| collapsedTeamMenu | beforeEnter | value | div role=menuitem[dropdown-menu-item] "Evil Corp.⌘3" | button role=menuitem[dropdown-menu-item] "Evil Corp.⌘3" |
| collapsedTeamMenu | afterEnter | value | {"closed":true,"team":"Evil Corp.Free","focus":"button[dropdown-menu-trigger] \"Evil Corp.Free\"","state":"collapsed"} | {"closed":true,"team":"Evil Corp.Free","focus":"button[sidebar-menu-button] \"Evil Corp.Free\"","state":"collapsed"} |
| collapsedTeamMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | team | cursor | default | pointer |
| collapsedTeamMenu | team | text-align | left | start |
| collapsedTeamMenu | teamLogo | cursor | default | pointer |
| collapsedTeamMenu | teamLogo | text-align | left | start |
| collapsedTeamMenu | teamLogoIcon | cursor | default | pointer |
| collapsedTeamMenu | teamLogoIcon | text-align | left | start |
| collapsedTeamMenu | teamText | cursor | default | pointer |
| collapsedTeamMenu | teamText | text-align | left | start |
| collapsedTeamMenu | teamName | cursor | default | pointer |
| collapsedTeamMenu | teamName | text-align | left | start |
| collapsedTeamMenu | teamPlan | cursor | default | pointer |
| collapsedTeamMenu | teamPlan | text-align | left | start |
| collapsedTeamMenu | teamChevron | cursor | default | pointer |
| collapsedTeamMenu | teamChevron | text-align | left | start |
| collapsedTeamMenu | content | overflow | hidden | hidden auto |
| collapsedTeamMenu | groupLabel | gap | normal | 8px |
| collapsedTeamMenu | user | cursor | default | pointer |
| collapsedTeamMenu | user | text-align | left | start |
| collapsedTeamMenu | avatar | border-radius | 10px | 9999px |
| collapsedTeamMenu | avatar | cursor | default | pointer |
| collapsedTeamMenu | avatar | overflow | hidden | visible |
| collapsedTeamMenu | avatar | text-align | left | start |
| collapsedTeamMenu | userText | cursor | default | pointer |
| collapsedTeamMenu | userText | text-align | left | start |
| collapsedTeamMenu | userName | cursor | default | pointer |
| collapsedTeamMenu | userName | text-align | left | start |
| collapsedTeamMenu | userEmail | cursor | default | pointer |
| collapsedTeamMenu | userEmail | text-align | left | start |
| collapsedTeamMenu | userChevron | cursor | default | pointer |
| collapsedTeamMenu | userChevron | text-align | left | start |
| collapsedTeamMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | insetHeader | padding | 0px | 0px 16px |
| collapsedTeamMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | sidebarTrigger | padding | 0px | 4px 0px |
| collapsedTeamMenu | sidebarTrigger | gap | 8px | normal |
| collapsedTeamMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | cursor | default | pointer |
| collapsedTeamMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | sidebarTriggerIcon | cursor | default | pointer |
| collapsedTeamMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsedTeamMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsedTeamMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsedTeamMenu | breadcrumbList | width | 263px | 247.844px |
| collapsedTeamMenu | breadcrumbList | gap | 10px | 6px |
| collapsedTeamMenu | breadcrumbList | box.width | 263 | 247.84 |
| collapsedTeamMenu | breadcrumbLink | display | inline | block |
| collapsedTeamMenu | breadcrumbLink | width | auto | 134.672px |
| collapsedTeamMenu | breadcrumbLink | height | auto | 20px |
| collapsedTeamMenu | breadcrumbLink | box.y | 15 | 14 |
| collapsedTeamMenu | breadcrumbLink | box.width | 139 | 134.67 |
| collapsedTeamMenu | breadcrumbLink | box.height | 18 | 20 |
| collapsedTeamMenu | breadcrumbSeparator | display | block | flex |
| collapsedTeamMenu | breadcrumbSeparator | box.x | 262 | 253.67 |
| collapsedTeamMenu | breadcrumbSeparatorIcon | box.x | 262 | 253.67 |
| collapsedTeamMenu | breadcrumbPage | width | 90px | 87.1719px |
| collapsedTeamMenu | breadcrumbPage | box.x | 286 | 273.67 |
| collapsedTeamMenu | breadcrumbPage | box.width | 90 | 87.17 |
| collapsedTeamMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | menu | display | block | flex |
| collapsedTeamMenu | menu | width | 224px | 164px |
| collapsedTeamMenu | menu | height | 207px | 203px |
| collapsedTeamMenu | menu | margin | 0px | 0px 5px 5px 4px |
| collapsedTeamMenu | menu | font-size | 16px | 14px |
| collapsedTeamMenu | menu | line-height | 24px | 20px |
| collapsedTeamMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedTeamMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedTeamMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedTeamMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedTeamMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| collapsedTeamMenu | menu | box.width | 224 | 164 |
| collapsedTeamMenu | menu | box.height | 207 | 203 |
| collapsedTeamMenu | menuLabel | width | 214px | 154px |
| collapsedTeamMenu | menuLabel | height | 28px | 24px |
| collapsedTeamMenu | menuLabel | padding | 6px 8px | 4px 6px |
| collapsedTeamMenu | menuLabel | box.width | 214 | 154 |
| collapsedTeamMenu | menuLabel | box.height | 28 | 24 |
| collapsedTeamMenu | menuItem | width | 214px | 154px |
| collapsedTeamMenu | menuItem | background-color | rgb(64, 64, 64) | rgb(38, 38, 38) |
| collapsedTeamMenu | menuItem | border-radius | 6px | 8px |
| collapsedTeamMenu | menuItem | outline | none | rgb(115, 115, 115) solid 2px |
| collapsedTeamMenu | menuItem | outline-offset | 0px | 2px |
| collapsedTeamMenu | menuItem | box.y | 41 | 37 |
| collapsedTeamMenu | menuItem | box.width | 214 | 154 |
| collapsedTeamMenu | menuShortcut | width | 13.4062px | 24.0781px |
| collapsedTeamMenu | menuShortcut | padding | 0px | 0px 0px 0px 8px |
| collapsedTeamMenu | menuShortcut | margin | 0px 0px 0px 85.5938px | 0px 0px 0px 15.5625px |
| collapsedTeamMenu | menuShortcut | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| collapsedTeamMenu | menuShortcut | box.x | 241.59 | 170.92 |
| collapsedTeamMenu | menuShortcut | box.y | 53 | 49 |
| collapsedTeamMenu | menuShortcut | box.width | 13.41 | 24.08 |
| collapsedTeamMenu | menuSeparator | width | 222px | 162px |
| collapsedTeamMenu | menuSeparator | font-size | 16px | 14px |
| collapsedTeamMenu | menuSeparator | line-height | 24px | 20px |
| collapsedTeamMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsedTeamMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsedTeamMenu | menuSeparator | box.y | 165 | 161 |
| collapsedTeamMenu | menuSeparator | box.width | 222 | 162 |
| collapsedTeamMenu | trigger | cursor | default | pointer |
| collapsedTeamMenu | trigger | text-align | left | start |
| collapsedTeamMenu | openTrigger | cursor | default | pointer |
| collapsedTeamMenu | openTrigger | text-align | left | start |
| collapsedTeamMenu | triggerIcon | cursor | default | pointer |
| collapsedTeamMenu | triggerIcon | text-align | left | start |
| collapsedTeamMenu | chevron | cursor | default | pointer |
| collapsedTeamMenu | chevron | text-align | left | start |
| collapsedTeamMenu | chevron | box.x | 95 | 93.14 |
| collapsedTeamMenu | openChevron | cursor | default | pointer |
| collapsedTeamMenu | openChevron | text-align | left | start |
| collapsedTeamMenu | openChevron | box.x | 121 | 118.83 |
| collapsedUserMenu | menu | value | {"x":44,"y":774,"width":224,"height":242.5} | {"x":44,"y":793.5,"width":163.56,"height":222.5} |
| collapsedUserMenu | topFromTriggerTop | value | -210 | -190 |
| collapsedUserMenu | bottomFromTriggerBottom | value | 1 | 0 |
| collapsedUserMenu | endFromTriggerEnd | value | 228 | 168 |
| collapsedUserMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| collapsedUserMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| collapsedUserMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| collapsedUserMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| collapsedUserMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| collapsedUserMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | team | cursor | default | pointer |
| collapsedUserMenu | team | text-align | left | start |
| collapsedUserMenu | teamLogo | cursor | default | pointer |
| collapsedUserMenu | teamLogo | text-align | left | start |
| collapsedUserMenu | teamLogoIcon | cursor | default | pointer |
| collapsedUserMenu | teamLogoIcon | text-align | left | start |
| collapsedUserMenu | teamLogoIcon | icon | 1ba5795a | 109079b9 |
| collapsedUserMenu | teamText | cursor | default | pointer |
| collapsedUserMenu | teamText | text-align | left | start |
| collapsedUserMenu | teamName | cursor | default | pointer |
| collapsedUserMenu | teamName | text-align | left | start |
| collapsedUserMenu | teamPlan | cursor | default | pointer |
| collapsedUserMenu | teamPlan | text-align | left | start |
| collapsedUserMenu | teamChevron | cursor | default | pointer |
| collapsedUserMenu | teamChevron | text-align | left | start |
| collapsedUserMenu | content | overflow | hidden | hidden auto |
| collapsedUserMenu | groupLabel | gap | normal | 8px |
| collapsedUserMenu | user | cursor | default | pointer |
| collapsedUserMenu | user | text-align | left | start |
| collapsedUserMenu | avatar | border-radius | 10px | 9999px |
| collapsedUserMenu | avatar | cursor | default | pointer |
| collapsedUserMenu | avatar | overflow | hidden | visible |
| collapsedUserMenu | avatar | text-align | left | start |
| collapsedUserMenu | userText | cursor | default | pointer |
| collapsedUserMenu | userText | text-align | left | start |
| collapsedUserMenu | userName | cursor | default | pointer |
| collapsedUserMenu | userName | text-align | left | start |
| collapsedUserMenu | userEmail | cursor | default | pointer |
| collapsedUserMenu | userEmail | text-align | left | start |
| collapsedUserMenu | userChevron | cursor | default | pointer |
| collapsedUserMenu | userChevron | text-align | left | start |
| collapsedUserMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | insetHeader | padding | 0px | 0px 16px |
| collapsedUserMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | sidebarTrigger | padding | 0px | 4px 0px |
| collapsedUserMenu | sidebarTrigger | gap | 8px | normal |
| collapsedUserMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | cursor | default | pointer |
| collapsedUserMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | sidebarTriggerIcon | cursor | default | pointer |
| collapsedUserMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsedUserMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsedUserMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsedUserMenu | breadcrumbList | width | 263px | 247.844px |
| collapsedUserMenu | breadcrumbList | gap | 10px | 6px |
| collapsedUserMenu | breadcrumbList | box.width | 263 | 247.84 |
| collapsedUserMenu | breadcrumbLink | display | inline | block |
| collapsedUserMenu | breadcrumbLink | width | auto | 134.672px |
| collapsedUserMenu | breadcrumbLink | height | auto | 20px |
| collapsedUserMenu | breadcrumbLink | box.y | 15 | 14 |
| collapsedUserMenu | breadcrumbLink | box.width | 139 | 134.67 |
| collapsedUserMenu | breadcrumbLink | box.height | 18 | 20 |
| collapsedUserMenu | breadcrumbSeparator | display | block | flex |
| collapsedUserMenu | breadcrumbSeparator | box.x | 262 | 253.67 |
| collapsedUserMenu | breadcrumbSeparatorIcon | box.x | 262 | 253.67 |
| collapsedUserMenu | breadcrumbPage | width | 90px | 87.1719px |
| collapsedUserMenu | breadcrumbPage | box.x | 286 | 273.67 |
| collapsedUserMenu | breadcrumbPage | box.width | 90 | 87.17 |
| collapsedUserMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | menu | display | block | flex |
| collapsedUserMenu | menu | width | 224px | 163.562px |
| collapsedUserMenu | menu | height | 242.5px | 222.5px |
| collapsedUserMenu | menu | margin | 0px | 5px 5px 0px 4px |
| collapsedUserMenu | menu | font-size | 16px | 14px |
| collapsedUserMenu | menu | line-height | 24px | 20px |
| collapsedUserMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedUserMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedUserMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedUserMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedUserMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| collapsedUserMenu | menu | box.y | 774 | 793.5 |
| collapsedUserMenu | menu | box.width | 224 | 163.56 |
| collapsedUserMenu | menu | box.height | 242.5 | 222.5 |
| collapsedUserMenu | menuLabel | display | block | flex |
| collapsedUserMenu | menuLabel | width | 214px | 153.562px |
| collapsedUserMenu | menuLabel | padding | 0px | 6px 4px |
| collapsedUserMenu | menuLabel | gap | normal | 8px |
| collapsedUserMenu | menuLabel | font-size | 14px | 12px |
| collapsedUserMenu | menuLabel | line-height | 20px | 16px |
| collapsedUserMenu | menuLabel | box.y | 779 | 798.5 |
| collapsedUserMenu | menuLabel | box.width | 214 | 153.56 |
| collapsedUserMenu | menuItem | width | 214px | 153.562px |
| collapsedUserMenu | menuItem | height | 32px | 28px |
| collapsedUserMenu | menuItem | padding | 6px 8px | 4px 6px |
| collapsedUserMenu | menuItem | gap | 8px | 6px |
| collapsedUserMenu | menuItem | border-radius | 6px | 8px |
| collapsedUserMenu | menuItem | box.y | 833.5 | 853 |
| collapsedUserMenu | menuItem | box.width | 214 | 153.56 |
| collapsedUserMenu | menuItem | box.height | 32 | 28 |
| collapsedUserMenu | menuItemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| collapsedUserMenu | menuItemIcon | box.x | 57 | 55 |
| collapsedUserMenu | menuItemIcon | box.y | 841.5 | 859 |
| collapsedUserMenu | menuSeparator | width | 222px | 161.562px |
| collapsedUserMenu | menuSeparator | font-size | 16px | 14px |
| collapsedUserMenu | menuSeparator | line-height | 24px | 20px |
| collapsedUserMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsedUserMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsedUserMenu | menuSeparator | box.y | 828.5 | 848 |
| collapsedUserMenu | menuSeparator | box.width | 222 | 161.56 |
| collapsedUserMenu | menuAvatar | font-size | 14px | 12px |
| collapsedUserMenu | menuAvatar | line-height | 20px | 16px |
| collapsedUserMenu | menuAvatar | border-radius | 10px | 9999px |
| collapsedUserMenu | menuAvatar | overflow | hidden | visible |
| collapsedUserMenu | menuAvatar | text-align | left | start |
| collapsedUserMenu | menuAvatar | box.y | 785.75 | 805.25 |
| collapsedUserMenu | trigger | cursor | default | pointer |
| collapsedUserMenu | trigger | text-align | left | start |
| collapsedUserMenu | openTrigger | cursor | default | pointer |
| collapsedUserMenu | openTrigger | text-align | left | start |
| collapsedUserMenu | triggerIcon | cursor | default | pointer |
| collapsedUserMenu | triggerIcon | text-align | left | start |
| collapsedUserMenu | chevron | cursor | default | pointer |
| collapsedUserMenu | chevron | text-align | left | start |
| collapsedUserMenu | chevron | box.x | 95 | 93.14 |
| collapsedUserMenu | openChevron | cursor | default | pointer |
| collapsedUserMenu | openChevron | text-align | left | start |
| collapsedUserMenu | openChevron | box.x | 121 | 118.83 |

## standalone-phone-light

Focus order by name, the same on both: Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block.

Drawer focus order by name, the same on both: Playground → History → Starred → Settings → Models → Documentation → Settings → Design Engineering.

Same on both: frameShown, frameWidth, frameInnerWidth, background, sections, drawerStillOpen, drawerClosed, drawerProjectMenuHover.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \""] |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[dropdown-menu-trigger] \"Acme IncEnterprise\""} | {"tag":"dialog","role":null,"modal":null,"name":"c221-title","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[sidebar-menu-button] \"Acme IncEnterprise\""} |
| behavior | drawerFocusOrder | value | ["button[collapsible-trigger] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","button[collapsible-trigger] \"Models\"","button[collapsible-trigger] \"Documentation\"","button[collapsible-trigger] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\""] | ["summary[sidebar-menu-button] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","summary[sidebar-menu-button] \"Models\"","summary[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-button] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\""] |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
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
| drawer | inner | shown | no | yes |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | team | padding | 8px | 6px 8px |
| drawer | team | cursor | default | pointer |
| drawer | team | text-align | left | start |
| drawer | teamLogo | cursor | default | pointer |
| drawer | teamLogo | text-align | left | start |
| drawer | teamLogoIcon | cursor | default | pointer |
| drawer | teamLogoIcon | text-align | left | start |
| drawer | teamText | cursor | default | pointer |
| drawer | teamText | text-align | left | start |
| drawer | teamName | cursor | default | pointer |
| drawer | teamName | text-align | left | start |
| drawer | teamPlan | cursor | default | pointer |
| drawer | teamPlan | text-align | left | start |
| drawer | teamChevron | cursor | default | pointer |
| drawer | teamChevron | text-align | left | start |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | groupLabel | gap | normal | 8px |
| drawer | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawer | sub | font-size | 16px | 14px |
| drawer | sub | line-height | 24px | 20px |
| drawer | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sub | box.x | 23 | 22 |
| drawer | subItem | font-size | 16px | 14px |
| drawer | subItem | line-height | 24px | 20px |
| drawer | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | subItem | box.x | 34 | 33 |
| drawer | subButton | padding | 0px 8px | 4px 8px |
| drawer | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| drawer | moreButton | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawer | moreButton | cursor | default | pointer |
| drawer | moreButton | text-align | left | start |
| drawer | moreIcon | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawer | moreIcon | cursor | default | pointer |
| drawer | moreIcon | text-align | left | start |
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
| drawer | trigger | padding | 8px | 6px 8px |
| drawer | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | trigger | cursor | default | pointer |
| drawer | trigger | text-align | left | start |
| drawer | openTrigger | padding | 8px | 6px 8px |
| drawer | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | openTrigger | cursor | default | pointer |
| drawer | openTrigger | text-align | left | start |
| drawer | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | triggerIcon | cursor | default | pointer |
| drawer | triggerIcon | text-align | left | start |
| drawer | chevron | margin | 0px 0px 0px 160px | 0px 0px 0px 161.859px |
| drawer | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | left | start |
| drawer | openChevron | margin | 0px 0px 0px 134px | 0px 0px 0px 136.172px |
| drawer | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | openChevron | cursor | default | pointer |
| drawer | openChevron | text-align | left | start |
| drawerTeamMenu | menu | value | {"x":8,"y":60,"width":271,"height":207} | {"x":8,"y":60,"width":271,"height":203} |
| drawerTeamMenu | bottomFromTriggerBottom | value | 211 | 207 |
| drawerTeamMenu | roles | value | ["menuitem","menuitem","menuitem","separator","menuitem"] | ["group","menuitem","menuitem","menuitem","separator","group","menuitem"] |
| drawerTeamMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Acme Inc⌘1" | button role=menuitem[dropdown-menu-item] "Acme Inc⌘1" |
| drawerTeamMenu | afterEscape | value | button[dropdown-menu-trigger] "Acme IncEnterprise" | button[sidebar-menu-button] "Acme IncEnterprise" |
| drawerTeamMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | inner | shown | no | yes |
| drawerTeamMenu | header | font-size | 16px | 14px |
| drawerTeamMenu | header | line-height | 24px | 20px |
| drawerTeamMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | team | padding | 8px | 6px 8px |
| drawerTeamMenu | team | cursor | default | pointer |
| drawerTeamMenu | team | text-align | left | start |
| drawerTeamMenu | teamLogo | cursor | default | pointer |
| drawerTeamMenu | teamLogo | text-align | left | start |
| drawerTeamMenu | teamLogoIcon | cursor | default | pointer |
| drawerTeamMenu | teamLogoIcon | text-align | left | start |
| drawerTeamMenu | teamText | cursor | default | pointer |
| drawerTeamMenu | teamText | text-align | left | start |
| drawerTeamMenu | teamName | cursor | default | pointer |
| drawerTeamMenu | teamName | text-align | left | start |
| drawerTeamMenu | teamPlan | cursor | default | pointer |
| drawerTeamMenu | teamPlan | text-align | left | start |
| drawerTeamMenu | teamChevron | cursor | default | pointer |
| drawerTeamMenu | teamChevron | text-align | left | start |
| drawerTeamMenu | content | font-size | 16px | 14px |
| drawerTeamMenu | content | line-height | 24px | 20px |
| drawerTeamMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | group | font-size | 16px | 14px |
| drawerTeamMenu | group | line-height | 24px | 20px |
| drawerTeamMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | groupLabel | gap | normal | 8px |
| drawerTeamMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawerTeamMenu | sub | font-size | 16px | 14px |
| drawerTeamMenu | sub | line-height | 24px | 20px |
| drawerTeamMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | sub | box.x | 23 | 22 |
| drawerTeamMenu | subItem | font-size | 16px | 14px |
| drawerTeamMenu | subItem | line-height | 24px | 20px |
| drawerTeamMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | subItem | box.x | 34 | 33 |
| drawerTeamMenu | subButton | padding | 0px 8px | 4px 8px |
| drawerTeamMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| drawerTeamMenu | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | projectButton | text-align | left | start |
| drawerTeamMenu | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | projectIcon | text-align | left | start |
| drawerTeamMenu | projectAction | width | 20px | 24px |
| drawerTeamMenu | projectAction | height | 20px | 24px |
| drawerTeamMenu | projectAction | font-size | 16px | 14px |
| drawerTeamMenu | projectAction | line-height | 24px | 20px |
| drawerTeamMenu | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | projectAction | cursor | default | pointer |
| drawerTeamMenu | projectAction | box.x | 255 | 251 |
| drawerTeamMenu | projectAction | box.y | 402 | 400 |
| drawerTeamMenu | projectAction | box.width | 20 | 24 |
| drawerTeamMenu | projectAction | box.height | 20 | 24 |
| drawerTeamMenu | projectActionIcon | font-size | 16px | 14px |
| drawerTeamMenu | projectActionIcon | line-height | 24px | 20px |
| drawerTeamMenu | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | projectActionIcon | cursor | default | pointer |
| drawerTeamMenu | projectActionIcon | box.x | 257 | 255 |
| drawerTeamMenu | moreButton | padding | 8px | 6px 8px |
| drawerTeamMenu | moreButton | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawerTeamMenu | moreButton | cursor | default | pointer |
| drawerTeamMenu | moreButton | text-align | left | start |
| drawerTeamMenu | moreIcon | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawerTeamMenu | moreIcon | cursor | default | pointer |
| drawerTeamMenu | moreIcon | text-align | left | start |
| drawerTeamMenu | footer | font-size | 16px | 14px |
| drawerTeamMenu | footer | line-height | 24px | 20px |
| drawerTeamMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | user | padding | 8px | 6px 8px |
| drawerTeamMenu | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | user | cursor | default | pointer |
| drawerTeamMenu | user | text-align | left | start |
| drawerTeamMenu | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | avatar | border-radius | 10px | 9999px |
| drawerTeamMenu | avatar | cursor | default | pointer |
| drawerTeamMenu | avatar | overflow | hidden | visible |
| drawerTeamMenu | avatar | text-align | left | start |
| drawerTeamMenu | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | userText | cursor | default | pointer |
| drawerTeamMenu | userText | text-align | left | start |
| drawerTeamMenu | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | userName | cursor | default | pointer |
| drawerTeamMenu | userName | text-align | left | start |
| drawerTeamMenu | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | userEmail | cursor | default | pointer |
| drawerTeamMenu | userEmail | text-align | left | start |
| drawerTeamMenu | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | userChevron | cursor | default | pointer |
| drawerTeamMenu | userChevron | text-align | left | start |
| drawerTeamMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | insetHeader | padding | 0px | 0px 16px |
| drawerTeamMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | sidebarTrigger | padding | 0px | 4px 0px |
| drawerTeamMenu | sidebarTrigger | gap | 8px | normal |
| drawerTeamMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerTeamMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerTeamMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerTeamMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerTeamMenu | sidebarTrigger | cursor | default | pointer |
| drawerTeamMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | sidebarTriggerIcon | cursor | default | pointer |
| drawerTeamMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawerTeamMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerTeamMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawerTeamMenu | breadcrumbList | width | 90px | 87.1719px |
| drawerTeamMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerTeamMenu | breadcrumbList | box.width | 90 | 87.17 |
| drawerTeamMenu | breadcrumbPage | width | 90px | 87.1719px |
| drawerTeamMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | breadcrumbPage | box.width | 90 | 87.17 |
| drawerTeamMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | menu | display | block | flex |
| drawerTeamMenu | menu | height | 207px | 203px |
| drawerTeamMenu | menu | margin | 0px | 4px 5px 5px 0px |
| drawerTeamMenu | menu | font-size | 16px | 14px |
| drawerTeamMenu | menu | line-height | 24px | 20px |
| drawerTeamMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerTeamMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerTeamMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerTeamMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerTeamMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerTeamMenu | menu | box.height | 207 | 203 |
| drawerTeamMenu | menuLabel | height | 28px | 24px |
| drawerTeamMenu | menuLabel | padding | 6px 8px | 4px 6px |
| drawerTeamMenu | menuLabel | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerTeamMenu | menuLabel | box.height | 28 | 24 |
| drawerTeamMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | menuItem | border-radius | 6px | 8px |
| drawerTeamMenu | menuItem | box.y | 93 | 89 |
| drawerTeamMenu | menuShortcut | width | 13.4062px | 24.0781px |
| drawerTeamMenu | menuShortcut | padding | 0px | 0px 0px 0px 8px |
| drawerTeamMenu | menuShortcut | margin | 0px 0px 0px 132.594px | 0px 0px 0px 122.562px |
| drawerTeamMenu | menuShortcut | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerTeamMenu | menuShortcut | box.x | 252.59 | 241.92 |
| drawerTeamMenu | menuShortcut | box.y | 105 | 101 |
| drawerTeamMenu | menuShortcut | box.width | 13.41 | 24.08 |
| drawerTeamMenu | menuSeparator | font-size | 16px | 14px |
| drawerTeamMenu | menuSeparator | line-height | 24px | 20px |
| drawerTeamMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerTeamMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| drawerTeamMenu | menuSeparator | box.y | 217 | 213 |
| drawerTeamMenu | trigger | padding | 8px | 6px 8px |
| drawerTeamMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | trigger | cursor | default | pointer |
| drawerTeamMenu | trigger | text-align | left | start |
| drawerTeamMenu | openTrigger | padding | 8px | 6px 8px |
| drawerTeamMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | openTrigger | cursor | default | pointer |
| drawerTeamMenu | openTrigger | text-align | left | start |
| drawerTeamMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | triggerIcon | cursor | default | pointer |
| drawerTeamMenu | triggerIcon | text-align | left | start |
| drawerTeamMenu | chevron | margin | 0px 0px 0px 160px | 0px 0px 0px 161.859px |
| drawerTeamMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | chevron | cursor | default | pointer |
| drawerTeamMenu | chevron | text-align | left | start |
| drawerTeamMenu | openChevron | margin | 0px 0px 0px 134px | 0px 0px 0px 136.172px |
| drawerTeamMenu | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerTeamMenu | openChevron | cursor | default | pointer |
| drawerTeamMenu | openChevron | text-align | left | start |
| drawerProjectMenu | menu | value | {"x":83,"y":426,"width":192,"height":115} | {"x":143.06,"y":428,"width":131.94,"height":103} |
| drawerProjectMenu | gapFromTriggerEnd | value | -192 | -132 |
| drawerProjectMenu | topFromTriggerTop | value | 24 | 28 |
| drawerProjectMenu | bottomFromTriggerBottom | value | 119 | 107 |
| drawerProjectMenu | focus | value | div role=menu[dropdown-menu-content] "View ProjectShare ProjectDelete Project" | div role=menu[dropdown-menu-content] "Design Engineering" |
| drawerProjectMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "View Project" | a role=menuitem[dropdown-menu-link-item] "View Project" |
| drawerProjectMenu | afterEscape | value | button[dropdown-menu-trigger] "More" | button[sidebar-menu-action] "More for Design Engineering" |
| drawerProjectMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | inner | shown | no | yes |
| drawerProjectMenu | header | font-size | 16px | 14px |
| drawerProjectMenu | header | line-height | 24px | 20px |
| drawerProjectMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | team | padding | 8px | 6px 8px |
| drawerProjectMenu | team | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | team | cursor | default | pointer |
| drawerProjectMenu | team | text-align | left | start |
| drawerProjectMenu | teamLogo | cursor | default | pointer |
| drawerProjectMenu | teamLogo | text-align | left | start |
| drawerProjectMenu | teamLogoIcon | cursor | default | pointer |
| drawerProjectMenu | teamLogoIcon | text-align | left | start |
| drawerProjectMenu | teamText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | teamText | cursor | default | pointer |
| drawerProjectMenu | teamText | text-align | left | start |
| drawerProjectMenu | teamName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | teamName | cursor | default | pointer |
| drawerProjectMenu | teamName | text-align | left | start |
| drawerProjectMenu | teamPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | teamPlan | cursor | default | pointer |
| drawerProjectMenu | teamPlan | text-align | left | start |
| drawerProjectMenu | teamChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | teamChevron | cursor | default | pointer |
| drawerProjectMenu | teamChevron | text-align | left | start |
| drawerProjectMenu | content | font-size | 16px | 14px |
| drawerProjectMenu | content | line-height | 24px | 20px |
| drawerProjectMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | group | font-size | 16px | 14px |
| drawerProjectMenu | group | line-height | 24px | 20px |
| drawerProjectMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | groupLabel | gap | normal | 8px |
| drawerProjectMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawerProjectMenu | sub | font-size | 16px | 14px |
| drawerProjectMenu | sub | line-height | 24px | 20px |
| drawerProjectMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | sub | box.x | 23 | 22 |
| drawerProjectMenu | subItem | font-size | 16px | 14px |
| drawerProjectMenu | subItem | line-height | 24px | 20px |
| drawerProjectMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | subItem | box.x | 34 | 33 |
| drawerProjectMenu | subButton | padding | 0px 8px | 4px 8px |
| drawerProjectMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| drawerProjectMenu | moreButton | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawerProjectMenu | moreButton | cursor | default | pointer |
| drawerProjectMenu | moreButton | text-align | left | start |
| drawerProjectMenu | moreIcon | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawerProjectMenu | moreIcon | cursor | default | pointer |
| drawerProjectMenu | moreIcon | text-align | left | start |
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
| drawerProjectMenu | menu | width | 192px | 131.938px |
| drawerProjectMenu | menu | height | 115px | 103px |
| drawerProjectMenu | menu | margin | 0px | 4px 0px 5px 5px |
| drawerProjectMenu | menu | font-size | 16px | 14px |
| drawerProjectMenu | menu | line-height | 24px | 20px |
| drawerProjectMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerProjectMenu | menu | box.x | 83 | 143.06 |
| drawerProjectMenu | menu | box.y | 426 | 428 |
| drawerProjectMenu | menu | box.width | 192 | 131.94 |
| drawerProjectMenu | menu | box.height | 115 | 103 |
| drawerProjectMenu | menuItem | width | 182px | 121.938px |
| drawerProjectMenu | menuItem | height | 32px | 28px |
| drawerProjectMenu | menuItem | padding | 6px 8px | 4px 6px |
| drawerProjectMenu | menuItem | gap | 8px | 6px |
| drawerProjectMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | menuItem | border-radius | 6px | 8px |
| drawerProjectMenu | menuItem | box.x | 88 | 148.06 |
| drawerProjectMenu | menuItem | box.y | 431 | 433 |
| drawerProjectMenu | menuItem | box.width | 182 | 121.94 |
| drawerProjectMenu | menuItem | box.height | 32 | 28 |
| drawerProjectMenu | menuItemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| drawerProjectMenu | menuItemIcon | box.x | 96 | 154.06 |
| drawerProjectMenu | menuDestructive | shown | no | yes |
| drawerProjectMenu | menuSeparator | width | 190px | 129.938px |
| drawerProjectMenu | menuSeparator | font-size | 16px | 14px |
| drawerProjectMenu | menuSeparator | line-height | 24px | 20px |
| drawerProjectMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerProjectMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| drawerProjectMenu | menuSeparator | box.x | 84 | 144.06 |
| drawerProjectMenu | menuSeparator | box.y | 499 | 493 |
| drawerProjectMenu | menuSeparator | box.width | 190 | 129.94 |
| drawerProjectMenu | trigger | padding | 8px | 6px 8px |
| drawerProjectMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | trigger | cursor | default | pointer |
| drawerProjectMenu | trigger | text-align | left | start |
| drawerProjectMenu | openTrigger | padding | 8px | 6px 8px |
| drawerProjectMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | openTrigger | cursor | default | pointer |
| drawerProjectMenu | openTrigger | text-align | left | start |
| drawerProjectMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | triggerIcon | cursor | default | pointer |
| drawerProjectMenu | triggerIcon | text-align | left | start |
| drawerProjectMenu | chevron | margin | 0px 0px 0px 160px | 0px 0px 0px 161.859px |
| drawerProjectMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | chevron | cursor | default | pointer |
| drawerProjectMenu | chevron | text-align | left | start |
| drawerProjectMenu | openChevron | margin | 0px 0px 0px 134px | 0px 0px 0px 136.172px |
| drawerProjectMenu | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | openChevron | cursor | default | pointer |
| drawerProjectMenu | openChevron | text-align | left | start |
| drawerUserMenu | menu | value | {"x":8,"y":542,"width":271,"height":242.5} | {"x":8,"y":561.5,"width":271,"height":222.5} |
| drawerUserMenu | topFromTriggerTop | value | -246 | -226 |
| drawerUserMenu | bottomFromTriggerBottom | value | -51 | -52 |
| drawerUserMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| drawerUserMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| drawerUserMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| drawerUserMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| drawerUserMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| drawerUserMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | inner | shown | no | yes |
| drawerUserMenu | header | font-size | 16px | 14px |
| drawerUserMenu | header | line-height | 24px | 20px |
| drawerUserMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | team | padding | 8px | 6px 8px |
| drawerUserMenu | team | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | team | cursor | default | pointer |
| drawerUserMenu | team | text-align | left | start |
| drawerUserMenu | teamLogo | cursor | default | pointer |
| drawerUserMenu | teamLogo | text-align | left | start |
| drawerUserMenu | teamLogoIcon | cursor | default | pointer |
| drawerUserMenu | teamLogoIcon | text-align | left | start |
| drawerUserMenu | teamText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | teamText | cursor | default | pointer |
| drawerUserMenu | teamText | text-align | left | start |
| drawerUserMenu | teamName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | teamName | cursor | default | pointer |
| drawerUserMenu | teamName | text-align | left | start |
| drawerUserMenu | teamPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | teamPlan | cursor | default | pointer |
| drawerUserMenu | teamPlan | text-align | left | start |
| drawerUserMenu | teamChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | teamChevron | cursor | default | pointer |
| drawerUserMenu | teamChevron | text-align | left | start |
| drawerUserMenu | content | font-size | 16px | 14px |
| drawerUserMenu | content | line-height | 24px | 20px |
| drawerUserMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | group | font-size | 16px | 14px |
| drawerUserMenu | group | line-height | 24px | 20px |
| drawerUserMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | groupLabel | gap | normal | 8px |
| drawerUserMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawerUserMenu | sub | font-size | 16px | 14px |
| drawerUserMenu | sub | line-height | 24px | 20px |
| drawerUserMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | sub | box.x | 23 | 22 |
| drawerUserMenu | subItem | font-size | 16px | 14px |
| drawerUserMenu | subItem | line-height | 24px | 20px |
| drawerUserMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | subItem | box.x | 34 | 33 |
| drawerUserMenu | subButton | padding | 0px 8px | 4px 8px |
| drawerUserMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| drawerUserMenu | moreButton | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawerUserMenu | moreButton | cursor | default | pointer |
| drawerUserMenu | moreButton | text-align | left | start |
| drawerUserMenu | moreIcon | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawerUserMenu | moreIcon | cursor | default | pointer |
| drawerUserMenu | moreIcon | text-align | left | start |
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
| drawerUserMenu | menu | box.y | 542 | 561.5 |
| drawerUserMenu | menu | box.height | 242.5 | 222.5 |
| drawerUserMenu | menuLabel | display | block | flex |
| drawerUserMenu | menuLabel | padding | 0px | 6px 4px |
| drawerUserMenu | menuLabel | gap | normal | 8px |
| drawerUserMenu | menuLabel | font-size | 14px | 12px |
| drawerUserMenu | menuLabel | line-height | 20px | 16px |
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
| drawerUserMenu | menuAvatar | font-size | 14px | 12px |
| drawerUserMenu | menuAvatar | line-height | 20px | 16px |
| drawerUserMenu | menuAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | menuAvatar | border-radius | 10px | 9999px |
| drawerUserMenu | menuAvatar | overflow | hidden | visible |
| drawerUserMenu | menuAvatar | text-align | left | start |
| drawerUserMenu | menuAvatar | box.y | 553.75 | 573.25 |
| drawerUserMenu | trigger | padding | 8px | 6px 8px |
| drawerUserMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | trigger | cursor | default | pointer |
| drawerUserMenu | trigger | text-align | left | start |
| drawerUserMenu | openTrigger | padding | 8px | 6px 8px |
| drawerUserMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | openTrigger | cursor | default | pointer |
| drawerUserMenu | openTrigger | text-align | left | start |
| drawerUserMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | triggerIcon | cursor | default | pointer |
| drawerUserMenu | triggerIcon | text-align | left | start |
| drawerUserMenu | chevron | margin | 0px 0px 0px 160px | 0px 0px 0px 161.859px |
| drawerUserMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | chevron | cursor | default | pointer |
| drawerUserMenu | chevron | text-align | left | start |
| drawerUserMenu | openChevron | margin | 0px 0px 0px 134px | 0px 0px 0px 136.172px |
| drawerUserMenu | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | openChevron | cursor | default | pointer |
| drawerUserMenu | openChevron | text-align | left | start |

## standalone-phone-dark

Focus order by name, the same on both: Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block.

Drawer focus order by name, the same on both: Playground → History → Starred → Settings → Models → Documentation → Settings → Design Engineering.

Same on both: frameShown, frameWidth, frameInnerWidth, sections, drawerStillOpen, drawerClosed, drawerProjectMenuHover.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \""] |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[dropdown-menu-trigger] \"Acme IncEnterprise\""} | {"tag":"dialog","role":null,"modal":null,"name":"c221-title","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[sidebar-menu-button] \"Acme IncEnterprise\""} |
| behavior | drawerFocusOrder | value | ["button[collapsible-trigger] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","button[collapsible-trigger] \"Models\"","button[collapsible-trigger] \"Documentation\"","button[collapsible-trigger] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\""] | ["summary[sidebar-menu-button] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","summary[sidebar-menu-button] \"Models\"","summary[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-button] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\""] |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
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
| drawer | inner | shown | no | yes |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | team | padding | 8px | 6px 8px |
| drawer | team | cursor | default | pointer |
| drawer | team | text-align | left | start |
| drawer | teamLogo | cursor | default | pointer |
| drawer | teamLogo | text-align | left | start |
| drawer | teamLogoIcon | cursor | default | pointer |
| drawer | teamLogoIcon | text-align | left | start |
| drawer | teamText | cursor | default | pointer |
| drawer | teamText | text-align | left | start |
| drawer | teamName | cursor | default | pointer |
| drawer | teamName | text-align | left | start |
| drawer | teamPlan | cursor | default | pointer |
| drawer | teamPlan | text-align | left | start |
| drawer | teamChevron | cursor | default | pointer |
| drawer | teamChevron | text-align | left | start |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | groupLabel | gap | normal | 8px |
| drawer | sub | font-size | 16px | 14px |
| drawer | sub | line-height | 24px | 20px |
| drawer | sub | box.x | 23 | 22 |
| drawer | subItem | font-size | 16px | 14px |
| drawer | subItem | line-height | 24px | 20px |
| drawer | subItem | box.x | 34 | 33 |
| drawer | subButton | padding | 0px 8px | 4px 8px |
| drawer | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| drawer | projectButton | text-align | left | start |
| drawer | projectIcon | text-align | left | start |
| drawer | projectAction | width | 20px | 24px |
| drawer | projectAction | height | 20px | 24px |
| drawer | projectAction | font-size | 16px | 14px |
| drawer | projectAction | line-height | 24px | 20px |
| drawer | projectAction | cursor | default | pointer |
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
| drawer | trigger | padding | 8px | 6px 8px |
| drawer | trigger | cursor | default | pointer |
| drawer | trigger | text-align | left | start |
| drawer | openTrigger | padding | 8px | 6px 8px |
| drawer | openTrigger | cursor | default | pointer |
| drawer | openTrigger | text-align | left | start |
| drawer | triggerIcon | cursor | default | pointer |
| drawer | triggerIcon | text-align | left | start |
| drawer | chevron | margin | 0px 0px 0px 160px | 0px 0px 0px 161.859px |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | left | start |
| drawer | openChevron | margin | 0px 0px 0px 134px | 0px 0px 0px 136.172px |
| drawer | openChevron | cursor | default | pointer |
| drawer | openChevron | text-align | left | start |
| drawerTeamMenu | menu | value | {"x":8,"y":60,"width":271,"height":207} | {"x":8,"y":60,"width":271,"height":203} |
| drawerTeamMenu | bottomFromTriggerBottom | value | 211 | 207 |
| drawerTeamMenu | roles | value | ["menuitem","menuitem","menuitem","separator","menuitem"] | ["group","menuitem","menuitem","menuitem","separator","group","menuitem"] |
| drawerTeamMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Acme Inc⌘1" | button role=menuitem[dropdown-menu-item] "Acme Inc⌘1" |
| drawerTeamMenu | afterEscape | value | button[dropdown-menu-trigger] "Acme IncEnterprise" | button[sidebar-menu-button] "Acme IncEnterprise" |
| drawerTeamMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerTeamMenu | inner | shown | no | yes |
| drawerTeamMenu | header | font-size | 16px | 14px |
| drawerTeamMenu | header | line-height | 24px | 20px |
| drawerTeamMenu | team | padding | 8px | 6px 8px |
| drawerTeamMenu | team | cursor | default | pointer |
| drawerTeamMenu | team | text-align | left | start |
| drawerTeamMenu | teamLogo | cursor | default | pointer |
| drawerTeamMenu | teamLogo | text-align | left | start |
| drawerTeamMenu | teamLogoIcon | cursor | default | pointer |
| drawerTeamMenu | teamLogoIcon | text-align | left | start |
| drawerTeamMenu | teamText | cursor | default | pointer |
| drawerTeamMenu | teamText | text-align | left | start |
| drawerTeamMenu | teamName | cursor | default | pointer |
| drawerTeamMenu | teamName | text-align | left | start |
| drawerTeamMenu | teamPlan | cursor | default | pointer |
| drawerTeamMenu | teamPlan | text-align | left | start |
| drawerTeamMenu | teamChevron | cursor | default | pointer |
| drawerTeamMenu | teamChevron | text-align | left | start |
| drawerTeamMenu | content | font-size | 16px | 14px |
| drawerTeamMenu | content | line-height | 24px | 20px |
| drawerTeamMenu | group | font-size | 16px | 14px |
| drawerTeamMenu | group | line-height | 24px | 20px |
| drawerTeamMenu | groupLabel | gap | normal | 8px |
| drawerTeamMenu | sub | font-size | 16px | 14px |
| drawerTeamMenu | sub | line-height | 24px | 20px |
| drawerTeamMenu | sub | box.x | 23 | 22 |
| drawerTeamMenu | subItem | font-size | 16px | 14px |
| drawerTeamMenu | subItem | line-height | 24px | 20px |
| drawerTeamMenu | subItem | box.x | 34 | 33 |
| drawerTeamMenu | subButton | padding | 0px 8px | 4px 8px |
| drawerTeamMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| drawerTeamMenu | projectButton | text-align | left | start |
| drawerTeamMenu | projectIcon | text-align | left | start |
| drawerTeamMenu | projectAction | width | 20px | 24px |
| drawerTeamMenu | projectAction | height | 20px | 24px |
| drawerTeamMenu | projectAction | font-size | 16px | 14px |
| drawerTeamMenu | projectAction | line-height | 24px | 20px |
| drawerTeamMenu | projectAction | cursor | default | pointer |
| drawerTeamMenu | projectAction | box.x | 255 | 251 |
| drawerTeamMenu | projectAction | box.y | 402 | 400 |
| drawerTeamMenu | projectAction | box.width | 20 | 24 |
| drawerTeamMenu | projectAction | box.height | 20 | 24 |
| drawerTeamMenu | projectActionIcon | font-size | 16px | 14px |
| drawerTeamMenu | projectActionIcon | line-height | 24px | 20px |
| drawerTeamMenu | projectActionIcon | cursor | default | pointer |
| drawerTeamMenu | projectActionIcon | box.x | 257 | 255 |
| drawerTeamMenu | moreButton | padding | 8px | 6px 8px |
| drawerTeamMenu | moreButton | cursor | default | pointer |
| drawerTeamMenu | moreButton | text-align | left | start |
| drawerTeamMenu | moreIcon | cursor | default | pointer |
| drawerTeamMenu | moreIcon | text-align | left | start |
| drawerTeamMenu | footer | font-size | 16px | 14px |
| drawerTeamMenu | footer | line-height | 24px | 20px |
| drawerTeamMenu | user | padding | 8px | 6px 8px |
| drawerTeamMenu | user | cursor | default | pointer |
| drawerTeamMenu | user | text-align | left | start |
| drawerTeamMenu | avatar | border-radius | 10px | 9999px |
| drawerTeamMenu | avatar | cursor | default | pointer |
| drawerTeamMenu | avatar | overflow | hidden | visible |
| drawerTeamMenu | avatar | text-align | left | start |
| drawerTeamMenu | userText | cursor | default | pointer |
| drawerTeamMenu | userText | text-align | left | start |
| drawerTeamMenu | userName | cursor | default | pointer |
| drawerTeamMenu | userName | text-align | left | start |
| drawerTeamMenu | userEmail | cursor | default | pointer |
| drawerTeamMenu | userEmail | text-align | left | start |
| drawerTeamMenu | userChevron | cursor | default | pointer |
| drawerTeamMenu | userChevron | text-align | left | start |
| drawerTeamMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerTeamMenu | insetHeader | padding | 0px | 0px 16px |
| drawerTeamMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerTeamMenu | sidebarTrigger | padding | 0px | 4px 0px |
| drawerTeamMenu | sidebarTrigger | gap | 8px | normal |
| drawerTeamMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerTeamMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerTeamMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerTeamMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerTeamMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerTeamMenu | sidebarTrigger | cursor | default | pointer |
| drawerTeamMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerTeamMenu | sidebarTriggerIcon | cursor | default | pointer |
| drawerTeamMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawerTeamMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerTeamMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerTeamMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerTeamMenu | breadcrumbList | width | 90px | 87.1719px |
| drawerTeamMenu | breadcrumbList | box.width | 90 | 87.17 |
| drawerTeamMenu | breadcrumbPage | width | 90px | 87.1719px |
| drawerTeamMenu | breadcrumbPage | box.width | 90 | 87.17 |
| drawerTeamMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerTeamMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerTeamMenu | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerTeamMenu | menu | display | block | flex |
| drawerTeamMenu | menu | height | 207px | 203px |
| drawerTeamMenu | menu | margin | 0px | 4px 5px 5px 0px |
| drawerTeamMenu | menu | font-size | 16px | 14px |
| drawerTeamMenu | menu | line-height | 24px | 20px |
| drawerTeamMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerTeamMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerTeamMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerTeamMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerTeamMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerTeamMenu | menu | box.height | 207 | 203 |
| drawerTeamMenu | menuLabel | height | 28px | 24px |
| drawerTeamMenu | menuLabel | padding | 6px 8px | 4px 6px |
| drawerTeamMenu | menuLabel | box.height | 28 | 24 |
| drawerTeamMenu | menuItem | border-radius | 6px | 8px |
| drawerTeamMenu | menuItem | box.y | 93 | 89 |
| drawerTeamMenu | menuShortcut | width | 13.4062px | 24.0781px |
| drawerTeamMenu | menuShortcut | padding | 0px | 0px 0px 0px 8px |
| drawerTeamMenu | menuShortcut | margin | 0px 0px 0px 132.594px | 0px 0px 0px 122.562px |
| drawerTeamMenu | menuShortcut | box.x | 252.59 | 241.92 |
| drawerTeamMenu | menuShortcut | box.y | 105 | 101 |
| drawerTeamMenu | menuShortcut | box.width | 13.41 | 24.08 |
| drawerTeamMenu | menuSeparator | font-size | 16px | 14px |
| drawerTeamMenu | menuSeparator | line-height | 24px | 20px |
| drawerTeamMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerTeamMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerTeamMenu | menuSeparator | box.y | 217 | 213 |
| drawerTeamMenu | trigger | padding | 8px | 6px 8px |
| drawerTeamMenu | trigger | cursor | default | pointer |
| drawerTeamMenu | trigger | text-align | left | start |
| drawerTeamMenu | openTrigger | padding | 8px | 6px 8px |
| drawerTeamMenu | openTrigger | cursor | default | pointer |
| drawerTeamMenu | openTrigger | text-align | left | start |
| drawerTeamMenu | triggerIcon | cursor | default | pointer |
| drawerTeamMenu | triggerIcon | text-align | left | start |
| drawerTeamMenu | chevron | margin | 0px 0px 0px 160px | 0px 0px 0px 161.859px |
| drawerTeamMenu | chevron | cursor | default | pointer |
| drawerTeamMenu | chevron | text-align | left | start |
| drawerTeamMenu | openChevron | margin | 0px 0px 0px 134px | 0px 0px 0px 136.172px |
| drawerTeamMenu | openChevron | cursor | default | pointer |
| drawerTeamMenu | openChevron | text-align | left | start |
| drawerProjectMenu | menu | value | {"x":83,"y":426,"width":192,"height":115} | {"x":143.06,"y":428,"width":131.94,"height":103} |
| drawerProjectMenu | gapFromTriggerEnd | value | -192 | -132 |
| drawerProjectMenu | topFromTriggerTop | value | 24 | 28 |
| drawerProjectMenu | bottomFromTriggerBottom | value | 119 | 107 |
| drawerProjectMenu | focus | value | div role=menu[dropdown-menu-content] "View ProjectShare ProjectDelete Project" | div role=menu[dropdown-menu-content] "Design Engineering" |
| drawerProjectMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "View Project" | a role=menuitem[dropdown-menu-link-item] "View Project" |
| drawerProjectMenu | afterEscape | value | button[dropdown-menu-trigger] "More" | button[sidebar-menu-action] "More for Design Engineering" |
| drawerProjectMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerProjectMenu | inner | shown | no | yes |
| drawerProjectMenu | header | font-size | 16px | 14px |
| drawerProjectMenu | header | line-height | 24px | 20px |
| drawerProjectMenu | team | padding | 8px | 6px 8px |
| drawerProjectMenu | team | cursor | default | pointer |
| drawerProjectMenu | team | text-align | left | start |
| drawerProjectMenu | teamLogo | cursor | default | pointer |
| drawerProjectMenu | teamLogo | text-align | left | start |
| drawerProjectMenu | teamLogoIcon | cursor | default | pointer |
| drawerProjectMenu | teamLogoIcon | text-align | left | start |
| drawerProjectMenu | teamText | cursor | default | pointer |
| drawerProjectMenu | teamText | text-align | left | start |
| drawerProjectMenu | teamName | cursor | default | pointer |
| drawerProjectMenu | teamName | text-align | left | start |
| drawerProjectMenu | teamPlan | cursor | default | pointer |
| drawerProjectMenu | teamPlan | text-align | left | start |
| drawerProjectMenu | teamChevron | cursor | default | pointer |
| drawerProjectMenu | teamChevron | text-align | left | start |
| drawerProjectMenu | content | font-size | 16px | 14px |
| drawerProjectMenu | content | line-height | 24px | 20px |
| drawerProjectMenu | group | font-size | 16px | 14px |
| drawerProjectMenu | group | line-height | 24px | 20px |
| drawerProjectMenu | groupLabel | gap | normal | 8px |
| drawerProjectMenu | sub | font-size | 16px | 14px |
| drawerProjectMenu | sub | line-height | 24px | 20px |
| drawerProjectMenu | sub | box.x | 23 | 22 |
| drawerProjectMenu | subItem | font-size | 16px | 14px |
| drawerProjectMenu | subItem | line-height | 24px | 20px |
| drawerProjectMenu | subItem | box.x | 34 | 33 |
| drawerProjectMenu | subButton | padding | 0px 8px | 4px 8px |
| drawerProjectMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| drawerProjectMenu | projectButton | text-align | left | start |
| drawerProjectMenu | projectIcon | text-align | left | start |
| drawerProjectMenu | projectAction | width | 20px | 24px |
| drawerProjectMenu | projectAction | height | 20px | 24px |
| drawerProjectMenu | projectAction | font-size | 16px | 14px |
| drawerProjectMenu | projectAction | line-height | 24px | 20px |
| drawerProjectMenu | projectAction | background-color | rgba(0, 0, 0, 0) | rgb(38, 38, 38) |
| drawerProjectMenu | projectAction | cursor | default | pointer |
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
| drawerProjectMenu | menu | width | 192px | 131.938px |
| drawerProjectMenu | menu | height | 115px | 103px |
| drawerProjectMenu | menu | margin | 0px | 4px 0px 5px 5px |
| drawerProjectMenu | menu | font-size | 16px | 14px |
| drawerProjectMenu | menu | line-height | 24px | 20px |
| drawerProjectMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerProjectMenu | menu | box.x | 83 | 143.06 |
| drawerProjectMenu | menu | box.y | 426 | 428 |
| drawerProjectMenu | menu | box.width | 192 | 131.94 |
| drawerProjectMenu | menu | box.height | 115 | 103 |
| drawerProjectMenu | menuItem | width | 182px | 121.938px |
| drawerProjectMenu | menuItem | height | 32px | 28px |
| drawerProjectMenu | menuItem | padding | 6px 8px | 4px 6px |
| drawerProjectMenu | menuItem | gap | 8px | 6px |
| drawerProjectMenu | menuItem | border-radius | 6px | 8px |
| drawerProjectMenu | menuItem | box.x | 88 | 148.06 |
| drawerProjectMenu | menuItem | box.y | 431 | 433 |
| drawerProjectMenu | menuItem | box.width | 182 | 121.94 |
| drawerProjectMenu | menuItem | box.height | 32 | 28 |
| drawerProjectMenu | menuItemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| drawerProjectMenu | menuItemIcon | box.x | 96 | 154.06 |
| drawerProjectMenu | menuDestructive | shown | no | yes |
| drawerProjectMenu | menuSeparator | width | 190px | 129.938px |
| drawerProjectMenu | menuSeparator | font-size | 16px | 14px |
| drawerProjectMenu | menuSeparator | line-height | 24px | 20px |
| drawerProjectMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerProjectMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerProjectMenu | menuSeparator | box.x | 84 | 144.06 |
| drawerProjectMenu | menuSeparator | box.y | 499 | 493 |
| drawerProjectMenu | menuSeparator | box.width | 190 | 129.94 |
| drawerProjectMenu | trigger | padding | 8px | 6px 8px |
| drawerProjectMenu | trigger | cursor | default | pointer |
| drawerProjectMenu | trigger | text-align | left | start |
| drawerProjectMenu | openTrigger | padding | 8px | 6px 8px |
| drawerProjectMenu | openTrigger | cursor | default | pointer |
| drawerProjectMenu | openTrigger | text-align | left | start |
| drawerProjectMenu | triggerIcon | cursor | default | pointer |
| drawerProjectMenu | triggerIcon | text-align | left | start |
| drawerProjectMenu | chevron | margin | 0px 0px 0px 160px | 0px 0px 0px 161.859px |
| drawerProjectMenu | chevron | cursor | default | pointer |
| drawerProjectMenu | chevron | text-align | left | start |
| drawerProjectMenu | openChevron | margin | 0px 0px 0px 134px | 0px 0px 0px 136.172px |
| drawerProjectMenu | openChevron | cursor | default | pointer |
| drawerProjectMenu | openChevron | text-align | left | start |
| drawerUserMenu | menu | value | {"x":8,"y":542,"width":271,"height":242.5} | {"x":8,"y":561.5,"width":271,"height":222.5} |
| drawerUserMenu | topFromTriggerTop | value | -246 | -226 |
| drawerUserMenu | bottomFromTriggerBottom | value | -51 | -52 |
| drawerUserMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| drawerUserMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| drawerUserMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| drawerUserMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| drawerUserMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| drawerUserMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | inner | shown | no | yes |
| drawerUserMenu | header | font-size | 16px | 14px |
| drawerUserMenu | header | line-height | 24px | 20px |
| drawerUserMenu | team | padding | 8px | 6px 8px |
| drawerUserMenu | team | cursor | default | pointer |
| drawerUserMenu | team | text-align | left | start |
| drawerUserMenu | teamLogo | cursor | default | pointer |
| drawerUserMenu | teamLogo | text-align | left | start |
| drawerUserMenu | teamLogoIcon | cursor | default | pointer |
| drawerUserMenu | teamLogoIcon | text-align | left | start |
| drawerUserMenu | teamText | cursor | default | pointer |
| drawerUserMenu | teamText | text-align | left | start |
| drawerUserMenu | teamName | cursor | default | pointer |
| drawerUserMenu | teamName | text-align | left | start |
| drawerUserMenu | teamPlan | cursor | default | pointer |
| drawerUserMenu | teamPlan | text-align | left | start |
| drawerUserMenu | teamChevron | cursor | default | pointer |
| drawerUserMenu | teamChevron | text-align | left | start |
| drawerUserMenu | content | font-size | 16px | 14px |
| drawerUserMenu | content | line-height | 24px | 20px |
| drawerUserMenu | group | font-size | 16px | 14px |
| drawerUserMenu | group | line-height | 24px | 20px |
| drawerUserMenu | groupLabel | gap | normal | 8px |
| drawerUserMenu | sub | font-size | 16px | 14px |
| drawerUserMenu | sub | line-height | 24px | 20px |
| drawerUserMenu | sub | box.x | 23 | 22 |
| drawerUserMenu | subItem | font-size | 16px | 14px |
| drawerUserMenu | subItem | line-height | 24px | 20px |
| drawerUserMenu | subItem | box.x | 34 | 33 |
| drawerUserMenu | subButton | padding | 0px 8px | 4px 8px |
| drawerUserMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| drawerUserMenu | projectButton | text-align | left | start |
| drawerUserMenu | projectIcon | text-align | left | start |
| drawerUserMenu | projectAction | width | 20px | 24px |
| drawerUserMenu | projectAction | height | 20px | 24px |
| drawerUserMenu | projectAction | font-size | 16px | 14px |
| drawerUserMenu | projectAction | line-height | 24px | 20px |
| drawerUserMenu | projectAction | cursor | default | pointer |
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
| drawerUserMenu | menu | box.y | 542 | 561.5 |
| drawerUserMenu | menu | box.height | 242.5 | 222.5 |
| drawerUserMenu | menuLabel | display | block | flex |
| drawerUserMenu | menuLabel | padding | 0px | 6px 4px |
| drawerUserMenu | menuLabel | gap | normal | 8px |
| drawerUserMenu | menuLabel | font-size | 14px | 12px |
| drawerUserMenu | menuLabel | line-height | 20px | 16px |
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
| drawerUserMenu | menuAvatar | font-size | 14px | 12px |
| drawerUserMenu | menuAvatar | line-height | 20px | 16px |
| drawerUserMenu | menuAvatar | border-radius | 10px | 9999px |
| drawerUserMenu | menuAvatar | overflow | hidden | visible |
| drawerUserMenu | menuAvatar | text-align | left | start |
| drawerUserMenu | menuAvatar | box.y | 553.75 | 573.25 |
| drawerUserMenu | trigger | padding | 8px | 6px 8px |
| drawerUserMenu | trigger | cursor | default | pointer |
| drawerUserMenu | trigger | text-align | left | start |
| drawerUserMenu | openTrigger | padding | 8px | 6px 8px |
| drawerUserMenu | openTrigger | cursor | default | pointer |
| drawerUserMenu | openTrigger | text-align | left | start |
| drawerUserMenu | triggerIcon | cursor | default | pointer |
| drawerUserMenu | triggerIcon | text-align | left | start |
| drawerUserMenu | chevron | margin | 0px 0px 0px 160px | 0px 0px 0px 161.859px |
| drawerUserMenu | chevron | cursor | default | pointer |
| drawerUserMenu | chevron | text-align | left | start |
| drawerUserMenu | openChevron | margin | 0px 0px 0px 134px | 0px 0px 0px 136.172px |
| drawerUserMenu | openChevron | cursor | default | pointer |
| drawerUserMenu | openChevron | text-align | left | start |

## gallery-desktop-light

Focus order by name differs. shadcn: Acme IncEnterprise → Playground → History → Starred → Settings → Models → Documentation → Settings → Design Engineering → More → Sales & Marketing → More → Travel → More → More → shadcnm@example.com. RemixCN: Acme IncEnterprise → Playground → History → Starred → Settings → Models → Documentation → Settings → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → AMAlex Morganalex@example.com.

Collapsed focus order by name differs. shadcn: Acme IncEnterprise → Playground → Models → Documentation → Settings → shadcnm@example.com → Toggle Sidebar → Build Your Application → outside the block → outside the block. RemixCN: Acme IncEnterprise → Playground → Models → Documentation → Settings → AMAlex Morganalex@example.com → Toggle Sidebar → Build Your Application → outside the block → outside the block.

Same on both: frameShown, frameWidth, frameInnerWidth, background, sections, keyboardStart, pointer, keyboardEnter, keyboardSpace, collapsedKeyboardEnter, reopened, projectMenuHover.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"Acme IncEnterprise\"","button[collapsible-trigger] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","button[collapsible-trigger] \"Models\"","button[collapsible-trigger] \"Documentation\"","button[collapsible-trigger] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["button[sidebar-menu-button] \"Acme IncEnterprise\"","summary[sidebar-menu-button] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","summary[sidebar-menu-button] \"Models\"","summary[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-button] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| behavior | hover | value | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"default"} | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"pointer"} |
| behavior | pointerFocus | value | button[collapsible-trigger] "Playground" | summary[sidebar-menu-button] "Playground" |
| behavior | triggerFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | collapsedTooltip | value | {"text":"ModelsModels","box":{"x":50,"y":94,"width":65,"height":28},"role":null,"styles":{"font-size":"12px","padding":"6px 12px","border-radius":"8px","background-color":"rgb(0, 0, 0)","color":"rgb(255, 255, 255)","box-shadow":"none"}} | {"text":"Models","box":{"x":44,"y":94,"width":62.69,"height":28},"role":"tooltip","styles":{"font-size":"12px","padding":"6px 12px","border-radius":"8px","background-color":"rgb(10, 10, 10)","color":"rgb(255, 255, 255)","box-shadow":"none"}} |
| behavior | collapsedKeyboardTooltip | value | [] | ["Documentation"] |
| behavior | collapsedKeyboardFocus | value | button[collapsible-trigger] "Documentation" | summary[sidebar-menu-button] "Documentation" |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | team | padding | 8px | 6px 8px |
| rest | team | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | team | cursor | default | pointer |
| rest | team | text-align | left | start |
| rest | teamLogo | cursor | default | pointer |
| rest | teamLogo | text-align | left | start |
| rest | teamLogoIcon | cursor | default | pointer |
| rest | teamLogoIcon | text-align | left | start |
| rest | teamText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | teamText | cursor | default | pointer |
| rest | teamText | text-align | left | start |
| rest | teamName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | teamName | cursor | default | pointer |
| rest | teamName | text-align | left | start |
| rest | teamPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | teamPlan | cursor | default | pointer |
| rest | teamPlan | text-align | left | start |
| rest | teamChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | teamChevron | cursor | default | pointer |
| rest | teamChevron | text-align | left | start |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | groupLabel | gap | normal | 8px |
| rest | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| rest | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sub | box.x | 23 | 22 |
| rest | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | subItem | box.x | 34 | 33 |
| rest | subButton | padding | 0px 8px | 4px 8px |
| rest | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| rest | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectButton | text-align | left | start |
| rest | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectIcon | text-align | left | start |
| rest | projectAction | width | 20px | 24px |
| rest | projectAction | height | 20px | 24px |
| rest | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectAction | cursor | default | pointer |
| rest | projectAction | box.x | 223 | 219 |
| rest | projectAction | box.y | 402 | 400 |
| rest | projectAction | box.width | 20 | 24 |
| rest | projectAction | box.height | 20 | 24 |
| rest | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectActionIcon | cursor | default | pointer |
| rest | projectActionIcon | box.x | 225 | 223 |
| rest | moreButton | padding | 8px | 6px 8px |
| rest | moreButton | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| rest | moreButton | cursor | default | pointer |
| rest | moreButton | text-align | left | start |
| rest | moreIcon | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| rest | moreIcon | cursor | default | pointer |
| rest | moreIcon | text-align | left | start |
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
| rest | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbLink | display | inline | block |
| rest | breadcrumbLink | width | auto | 134.672px |
| rest | breadcrumbLink | height | auto | 20px |
| rest | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbLink | box.y | 23 | 22 |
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
| rest | trigger | padding | 8px | 6px 8px |
| rest | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | trigger | cursor | default | pointer |
| rest | trigger | text-align | left | start |
| rest | openTrigger | padding | 8px | 6px 8px |
| rest | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | openTrigger | cursor | default | pointer |
| rest | openTrigger | text-align | left | start |
| rest | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | triggerIcon | cursor | default | pointer |
| rest | triggerIcon | text-align | left | start |
| rest | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| rest | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | chevron | cursor | default | pointer |
| rest | chevron | text-align | left | start |
| rest | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| rest | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | openChevron | cursor | default | pointer |
| rest | openChevron | text-align | left | start |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | team | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | team | cursor | default | pointer |
| collapsed | team | text-align | left | start |
| collapsed | teamLogo | cursor | default | pointer |
| collapsed | teamLogo | text-align | left | start |
| collapsed | teamLogoIcon | cursor | default | pointer |
| collapsed | teamLogoIcon | text-align | left | start |
| collapsed | teamText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | teamText | cursor | default | pointer |
| collapsed | teamText | text-align | left | start |
| collapsed | teamName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | teamName | cursor | default | pointer |
| collapsed | teamName | text-align | left | start |
| collapsed | teamPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | teamPlan | cursor | default | pointer |
| collapsed | teamPlan | text-align | left | start |
| collapsed | teamChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | teamChevron | cursor | default | pointer |
| collapsed | teamChevron | text-align | left | start |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | content | overflow | hidden | hidden auto |
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsed | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| collapsed | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| collapsed | breadcrumbLink | color | rgb(36, 36, 36) | rgb(92, 92, 92) |
| collapsed | breadcrumbLink | box.y | 15 | 14 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparator | box.x | 262 | 253.67 |
| collapsed | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparatorIcon | box.x | 262 | 253.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumbPage | box.x | 286 | 273.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | trigger | cursor | default | pointer |
| collapsed | trigger | text-align | left | start |
| collapsed | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | openTrigger | cursor | default | pointer |
| collapsed | openTrigger | text-align | left | start |
| collapsed | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | triggerIcon | cursor | default | pointer |
| collapsed | triggerIcon | text-align | left | start |
| collapsed | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | chevron | cursor | default | pointer |
| collapsed | chevron | text-align | left | start |
| collapsed | chevron | box.x | 95 | 93.14 |
| collapsed | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | openChevron | cursor | default | pointer |
| collapsed | openChevron | text-align | left | start |
| collapsed | openChevron | box.x | 121 | 118.83 |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"Acme IncEnterprise\"","button[collapsible-trigger] \"Playground\"","button[collapsible-trigger] \"Models\"","button[collapsible-trigger] \"Documentation\"","button[collapsible-trigger] \"Settings\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""] | ["button[sidebar-menu-button] \"Acme IncEnterprise\"","summary[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-button] \"Models\"","summary[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-button] \"Settings\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Acme IncEnterpriseTeamsAcme Inc⌘1Acme Co\"","body \"Acme IncEnterpriseTeamsAcme Inc⌘1Acme Co\""] |
| teamMenu | menu | value | {"x":251,"y":8,"width":239,"height":207} | {"x":251,"y":8,"width":239,"height":203} |
| teamMenu | bottomFromTriggerBottom | value | 159 | 155 |
| teamMenu | roles | value | ["menuitem","menuitem","menuitem","separator","menuitem"] | ["group","menuitem","menuitem","menuitem","separator","group","menuitem"] |
| teamMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Acme Inc⌘1" | button role=menuitem[dropdown-menu-item] "Acme Inc⌘1" |
| teamMenu | afterEscape | value | button[dropdown-menu-trigger] "Acme IncEnterprise" | button[sidebar-menu-button] "Acme IncEnterprise" |
| teamMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | team | padding | 8px | 6px 8px |
| teamMenu | team | cursor | default | pointer |
| teamMenu | team | text-align | left | start |
| teamMenu | teamLogo | cursor | default | pointer |
| teamMenu | teamLogo | text-align | left | start |
| teamMenu | teamLogoIcon | cursor | default | pointer |
| teamMenu | teamLogoIcon | text-align | left | start |
| teamMenu | teamText | cursor | default | pointer |
| teamMenu | teamText | text-align | left | start |
| teamMenu | teamName | cursor | default | pointer |
| teamMenu | teamName | text-align | left | start |
| teamMenu | teamPlan | cursor | default | pointer |
| teamMenu | teamPlan | text-align | left | start |
| teamMenu | teamChevron | cursor | default | pointer |
| teamMenu | teamChevron | text-align | left | start |
| teamMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | groupLabel | gap | normal | 8px |
| teamMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| teamMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | sub | box.x | 23 | 22 |
| teamMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | subItem | box.x | 34 | 33 |
| teamMenu | subButton | padding | 0px 8px | 4px 8px |
| teamMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| teamMenu | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | projectButton | text-align | left | start |
| teamMenu | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | projectIcon | text-align | left | start |
| teamMenu | projectAction | width | 20px | 24px |
| teamMenu | projectAction | height | 20px | 24px |
| teamMenu | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | projectAction | cursor | default | pointer |
| teamMenu | projectAction | box.x | 223 | 219 |
| teamMenu | projectAction | box.y | 402 | 400 |
| teamMenu | projectAction | box.width | 20 | 24 |
| teamMenu | projectAction | box.height | 20 | 24 |
| teamMenu | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | projectActionIcon | cursor | default | pointer |
| teamMenu | projectActionIcon | box.x | 225 | 223 |
| teamMenu | moreButton | padding | 8px | 6px 8px |
| teamMenu | moreButton | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| teamMenu | moreButton | cursor | default | pointer |
| teamMenu | moreButton | text-align | left | start |
| teamMenu | moreIcon | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| teamMenu | moreIcon | cursor | default | pointer |
| teamMenu | moreIcon | text-align | left | start |
| teamMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | user | padding | 8px | 6px 8px |
| teamMenu | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | user | cursor | default | pointer |
| teamMenu | user | text-align | left | start |
| teamMenu | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | avatar | border-radius | 10px | 9999px |
| teamMenu | avatar | cursor | default | pointer |
| teamMenu | avatar | overflow | hidden | visible |
| teamMenu | avatar | text-align | left | start |
| teamMenu | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | userText | cursor | default | pointer |
| teamMenu | userText | text-align | left | start |
| teamMenu | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | userName | cursor | default | pointer |
| teamMenu | userName | text-align | left | start |
| teamMenu | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | userEmail | cursor | default | pointer |
| teamMenu | userEmail | text-align | left | start |
| teamMenu | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | userChevron | cursor | default | pointer |
| teamMenu | userChevron | text-align | left | start |
| teamMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | insetHeader | padding | 0px | 0px 16px |
| teamMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | sidebarTrigger | padding | 0px | 4px 0px |
| teamMenu | sidebarTrigger | gap | 8px | normal |
| teamMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | cursor | default | pointer |
| teamMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | sidebarTriggerIcon | cursor | default | pointer |
| teamMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| teamMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| teamMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| teamMenu | breadcrumbList | width | 263px | 247.844px |
| teamMenu | breadcrumbList | gap | 10px | 6px |
| teamMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| teamMenu | breadcrumbList | box.width | 263 | 247.84 |
| teamMenu | breadcrumbLink | display | inline | block |
| teamMenu | breadcrumbLink | width | auto | 134.672px |
| teamMenu | breadcrumbLink | height | auto | 20px |
| teamMenu | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| teamMenu | breadcrumbLink | box.y | 23 | 22 |
| teamMenu | breadcrumbLink | box.width | 139 | 134.67 |
| teamMenu | breadcrumbLink | box.height | 18 | 20 |
| teamMenu | breadcrumbSeparator | display | block | flex |
| teamMenu | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| teamMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| teamMenu | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| teamMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| teamMenu | breadcrumbPage | width | 90px | 87.1719px |
| teamMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | breadcrumbPage | box.x | 494 | 481.67 |
| teamMenu | breadcrumbPage | box.width | 90 | 87.17 |
| teamMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | menu | display | block | flex |
| teamMenu | menu | height | 207px | 203px |
| teamMenu | menu | margin | 0px | 0px 5px 5px 4px |
| teamMenu | menu | font-size | 16px | 14px |
| teamMenu | menu | line-height | 24px | 20px |
| teamMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| teamMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| teamMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| teamMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| teamMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| teamMenu | menu | box.height | 207 | 203 |
| teamMenu | menuLabel | height | 28px | 24px |
| teamMenu | menuLabel | padding | 6px 8px | 4px 6px |
| teamMenu | menuLabel | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| teamMenu | menuLabel | box.height | 28 | 24 |
| teamMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | menuItem | border-radius | 6px | 8px |
| teamMenu | menuItem | box.y | 41 | 37 |
| teamMenu | menuShortcut | width | 13.4062px | 24.0781px |
| teamMenu | menuShortcut | padding | 0px | 0px 0px 0px 8px |
| teamMenu | menuShortcut | margin | 0px 0px 0px 100.594px | 0px 0px 0px 90.5625px |
| teamMenu | menuShortcut | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| teamMenu | menuShortcut | box.x | 463.59 | 452.92 |
| teamMenu | menuShortcut | box.y | 53 | 49 |
| teamMenu | menuShortcut | box.width | 13.41 | 24.08 |
| teamMenu | menuSeparator | font-size | 16px | 14px |
| teamMenu | menuSeparator | line-height | 24px | 20px |
| teamMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| teamMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| teamMenu | menuSeparator | box.y | 165 | 161 |
| teamMenu | trigger | padding | 8px | 6px 8px |
| teamMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | trigger | cursor | default | pointer |
| teamMenu | trigger | text-align | left | start |
| teamMenu | openTrigger | padding | 8px | 6px 8px |
| teamMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | openTrigger | cursor | default | pointer |
| teamMenu | openTrigger | text-align | left | start |
| teamMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | triggerIcon | cursor | default | pointer |
| teamMenu | triggerIcon | text-align | left | start |
| teamMenu | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| teamMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | chevron | cursor | default | pointer |
| teamMenu | chevron | text-align | left | start |
| teamMenu | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| teamMenu | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| teamMenu | openChevron | cursor | default | pointer |
| teamMenu | openChevron | text-align | left | start |
| projectMenu | menu | value | {"x":247,"y":402,"width":192,"height":115} | {"x":247,"y":400,"width":131.94,"height":103} |
| projectMenu | bottomFromTriggerBottom | value | 95 | 79 |
| projectMenu | endFromTriggerEnd | value | 196 | 136 |
| projectMenu | focus | value | div role=menu[dropdown-menu-content] "View ProjectShare ProjectDelete Project" | div role=menu[dropdown-menu-content] "Design Engineering" |
| projectMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "View Project" | a role=menuitem[dropdown-menu-link-item] "View Project" |
| projectMenu | afterEscape | value | button[dropdown-menu-trigger] "More" | button[sidebar-menu-action] "More for Design Engineering" |
| projectMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | team | padding | 8px | 6px 8px |
| projectMenu | team | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | team | cursor | default | pointer |
| projectMenu | team | text-align | left | start |
| projectMenu | teamLogo | cursor | default | pointer |
| projectMenu | teamLogo | text-align | left | start |
| projectMenu | teamLogoIcon | cursor | default | pointer |
| projectMenu | teamLogoIcon | text-align | left | start |
| projectMenu | teamText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | teamText | cursor | default | pointer |
| projectMenu | teamText | text-align | left | start |
| projectMenu | teamName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | teamName | cursor | default | pointer |
| projectMenu | teamName | text-align | left | start |
| projectMenu | teamPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | teamPlan | cursor | default | pointer |
| projectMenu | teamPlan | text-align | left | start |
| projectMenu | teamChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | teamChevron | cursor | default | pointer |
| projectMenu | teamChevron | text-align | left | start |
| projectMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | groupLabel | gap | normal | 8px |
| projectMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| projectMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | sub | box.x | 23 | 22 |
| projectMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | subItem | box.x | 34 | 33 |
| projectMenu | subButton | padding | 0px 8px | 4px 8px |
| projectMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| projectMenu | projectAction | box.x | 223 | 219 |
| projectMenu | projectAction | box.y | 402 | 400 |
| projectMenu | projectAction | box.width | 20 | 24 |
| projectMenu | projectAction | box.height | 20 | 24 |
| projectMenu | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | projectActionIcon | cursor | default | pointer |
| projectMenu | projectActionIcon | box.x | 225 | 223 |
| projectMenu | moreButton | padding | 8px | 6px 8px |
| projectMenu | moreButton | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| projectMenu | moreButton | cursor | default | pointer |
| projectMenu | moreButton | text-align | left | start |
| projectMenu | moreIcon | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| projectMenu | moreIcon | cursor | default | pointer |
| projectMenu | moreIcon | text-align | left | start |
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
| projectMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| projectMenu | breadcrumbLink | box.y | 23 | 22 |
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
| projectMenu | menu | width | 192px | 131.938px |
| projectMenu | menu | height | 115px | 103px |
| projectMenu | menu | margin | 0px | 0px 5px 5px 4px |
| projectMenu | menu | font-size | 16px | 14px |
| projectMenu | menu | line-height | 24px | 20px |
| projectMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| projectMenu | menu | box.y | 402 | 400 |
| projectMenu | menu | box.width | 192 | 131.94 |
| projectMenu | menu | box.height | 115 | 103 |
| projectMenu | menuItem | width | 182px | 121.938px |
| projectMenu | menuItem | height | 32px | 28px |
| projectMenu | menuItem | padding | 6px 8px | 4px 6px |
| projectMenu | menuItem | gap | 8px | 6px |
| projectMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menuItem | border-radius | 6px | 8px |
| projectMenu | menuItem | box.y | 407 | 405 |
| projectMenu | menuItem | box.width | 182 | 121.94 |
| projectMenu | menuItem | box.height | 32 | 28 |
| projectMenu | menuItemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| projectMenu | menuItemIcon | box.x | 260 | 258 |
| projectMenu | menuItemIcon | box.y | 415 | 411 |
| projectMenu | menuDestructive | shown | no | yes |
| projectMenu | menuSeparator | width | 190px | 129.938px |
| projectMenu | menuSeparator | font-size | 16px | 14px |
| projectMenu | menuSeparator | line-height | 24px | 20px |
| projectMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| projectMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| projectMenu | menuSeparator | box.y | 475 | 465 |
| projectMenu | menuSeparator | box.width | 190 | 129.94 |
| projectMenu | trigger | padding | 8px | 6px 8px |
| projectMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | trigger | cursor | default | pointer |
| projectMenu | trigger | text-align | left | start |
| projectMenu | openTrigger | padding | 8px | 6px 8px |
| projectMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | openTrigger | cursor | default | pointer |
| projectMenu | openTrigger | text-align | left | start |
| projectMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | triggerIcon | cursor | default | pointer |
| projectMenu | triggerIcon | text-align | left | start |
| projectMenu | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| projectMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | chevron | cursor | default | pointer |
| projectMenu | chevron | text-align | left | start |
| projectMenu | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| projectMenu | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | openChevron | cursor | default | pointer |
| projectMenu | openChevron | text-align | left | start |
| userMenu | menu | value | {"x":251,"y":680,"width":239,"height":242.5} | {"x":251,"y":699.5,"width":239,"height":222.5} |
| userMenu | topFromTriggerTop | value | -194 | -174 |
| userMenu | bottomFromTriggerBottom | value | 1 | 0 |
| userMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| userMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| userMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| userMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| userMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| userMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | team | padding | 8px | 6px 8px |
| userMenu | team | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | team | cursor | default | pointer |
| userMenu | team | text-align | left | start |
| userMenu | teamLogo | cursor | default | pointer |
| userMenu | teamLogo | text-align | left | start |
| userMenu | teamLogoIcon | cursor | default | pointer |
| userMenu | teamLogoIcon | text-align | left | start |
| userMenu | teamText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | teamText | cursor | default | pointer |
| userMenu | teamText | text-align | left | start |
| userMenu | teamName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | teamName | cursor | default | pointer |
| userMenu | teamName | text-align | left | start |
| userMenu | teamPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | teamPlan | cursor | default | pointer |
| userMenu | teamPlan | text-align | left | start |
| userMenu | teamChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | teamChevron | cursor | default | pointer |
| userMenu | teamChevron | text-align | left | start |
| userMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | groupLabel | gap | normal | 8px |
| userMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| userMenu | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sub | box.x | 23 | 22 |
| userMenu | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | subItem | box.x | 34 | 33 |
| userMenu | subButton | padding | 0px 8px | 4px 8px |
| userMenu | subButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| userMenu | projectButton | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectButton | text-align | left | start |
| userMenu | projectIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectIcon | text-align | left | start |
| userMenu | projectAction | width | 20px | 24px |
| userMenu | projectAction | height | 20px | 24px |
| userMenu | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectAction | cursor | default | pointer |
| userMenu | projectAction | box.x | 223 | 219 |
| userMenu | projectAction | box.y | 402 | 400 |
| userMenu | projectAction | box.width | 20 | 24 |
| userMenu | projectAction | box.height | 20 | 24 |
| userMenu | projectActionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | projectActionIcon | cursor | default | pointer |
| userMenu | projectActionIcon | box.x | 225 | 223 |
| userMenu | moreButton | padding | 8px | 6px 8px |
| userMenu | moreButton | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| userMenu | moreButton | cursor | default | pointer |
| userMenu | moreButton | text-align | left | start |
| userMenu | moreIcon | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| userMenu | moreIcon | cursor | default | pointer |
| userMenu | moreIcon | text-align | left | start |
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
| userMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| userMenu | breadcrumbLink | box.y | 23 | 22 |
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
| userMenu | menu | box.y | 680 | 699.5 |
| userMenu | menu | box.height | 242.5 | 222.5 |
| userMenu | menuLabel | display | block | flex |
| userMenu | menuLabel | padding | 0px | 6px 4px |
| userMenu | menuLabel | gap | normal | 8px |
| userMenu | menuLabel | font-size | 14px | 12px |
| userMenu | menuLabel | line-height | 20px | 16px |
| userMenu | menuLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuLabel | box.y | 685 | 704.5 |
| userMenu | menuItem | height | 32px | 28px |
| userMenu | menuItem | padding | 6px 8px | 4px 6px |
| userMenu | menuItem | gap | 8px | 6px |
| userMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuItem | border-radius | 6px | 8px |
| userMenu | menuItem | box.y | 739.5 | 759 |
| userMenu | menuItem | box.height | 32 | 28 |
| userMenu | menuItemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| userMenu | menuItemIcon | box.x | 264 | 262 |
| userMenu | menuItemIcon | box.y | 747.5 | 765 |
| userMenu | menuSeparator | font-size | 16px | 14px |
| userMenu | menuSeparator | line-height | 24px | 20px |
| userMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| userMenu | menuSeparator | box.y | 734.5 | 754 |
| userMenu | menuAvatar | font-size | 14px | 12px |
| userMenu | menuAvatar | line-height | 20px | 16px |
| userMenu | menuAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menuAvatar | border-radius | 10px | 9999px |
| userMenu | menuAvatar | overflow | hidden | visible |
| userMenu | menuAvatar | text-align | left | start |
| userMenu | menuAvatar | box.y | 691.75 | 711.25 |
| userMenu | trigger | padding | 8px | 6px 8px |
| userMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | trigger | cursor | default | pointer |
| userMenu | trigger | text-align | left | start |
| userMenu | openTrigger | padding | 8px | 6px 8px |
| userMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | openTrigger | cursor | default | pointer |
| userMenu | openTrigger | text-align | left | start |
| userMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | triggerIcon | cursor | default | pointer |
| userMenu | triggerIcon | text-align | left | start |
| userMenu | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| userMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | chevron | cursor | default | pointer |
| userMenu | chevron | text-align | left | start |
| userMenu | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| userMenu | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | openChevron | cursor | default | pointer |
| userMenu | openChevron | text-align | left | start |
| collapsedTeamMenu | menu | value | {"x":44,"y":8,"width":224,"height":207} | {"x":44,"y":8,"width":164,"height":203} |
| collapsedTeamMenu | bottomFromTriggerBottom | value | 175 | 171 |
| collapsedTeamMenu | endFromTriggerEnd | value | 228 | 168 |
| collapsedTeamMenu | roles | value | ["menuitem","menuitem","menuitem","separator","menuitem"] | ["group","menuitem","menuitem","menuitem","separator","group","menuitem"] |
| collapsedTeamMenu | focus | value | div role=menuitem[dropdown-menu-item] "Acme Inc⌘1" | button role=menuitem[dropdown-menu-item] "Acme Inc⌘1" |
| collapsedTeamMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Acme Corp.⌘2" | button role=menuitem[dropdown-menu-item] "Acme Corp.⌘2" |
| collapsedTeamMenu | beforeEnter | value | div role=menuitem[dropdown-menu-item] "Evil Corp.⌘3" | button role=menuitem[dropdown-menu-item] "Evil Corp.⌘3" |
| collapsedTeamMenu | afterEnter | value | {"closed":true,"team":"Evil Corp.Free","focus":"button[dropdown-menu-trigger] \"Evil Corp.Free\"","state":"collapsed"} | {"closed":true,"team":"Evil Corp.Free","focus":"button[sidebar-menu-button] \"Evil Corp.Free\"","state":"collapsed"} |
| collapsedTeamMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | team | cursor | default | pointer |
| collapsedTeamMenu | team | text-align | left | start |
| collapsedTeamMenu | teamLogo | cursor | default | pointer |
| collapsedTeamMenu | teamLogo | text-align | left | start |
| collapsedTeamMenu | teamLogoIcon | cursor | default | pointer |
| collapsedTeamMenu | teamLogoIcon | text-align | left | start |
| collapsedTeamMenu | teamText | cursor | default | pointer |
| collapsedTeamMenu | teamText | text-align | left | start |
| collapsedTeamMenu | teamName | cursor | default | pointer |
| collapsedTeamMenu | teamName | text-align | left | start |
| collapsedTeamMenu | teamPlan | cursor | default | pointer |
| collapsedTeamMenu | teamPlan | text-align | left | start |
| collapsedTeamMenu | teamChevron | cursor | default | pointer |
| collapsedTeamMenu | teamChevron | text-align | left | start |
| collapsedTeamMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | content | overflow | hidden | hidden auto |
| collapsedTeamMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | groupLabel | gap | normal | 8px |
| collapsedTeamMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsedTeamMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | user | cursor | default | pointer |
| collapsedTeamMenu | user | text-align | left | start |
| collapsedTeamMenu | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | avatar | border-radius | 10px | 9999px |
| collapsedTeamMenu | avatar | cursor | default | pointer |
| collapsedTeamMenu | avatar | overflow | hidden | visible |
| collapsedTeamMenu | avatar | text-align | left | start |
| collapsedTeamMenu | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | userText | cursor | default | pointer |
| collapsedTeamMenu | userText | text-align | left | start |
| collapsedTeamMenu | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | userName | cursor | default | pointer |
| collapsedTeamMenu | userName | text-align | left | start |
| collapsedTeamMenu | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | userEmail | cursor | default | pointer |
| collapsedTeamMenu | userEmail | text-align | left | start |
| collapsedTeamMenu | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | userChevron | cursor | default | pointer |
| collapsedTeamMenu | userChevron | text-align | left | start |
| collapsedTeamMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | insetHeader | padding | 0px | 0px 16px |
| collapsedTeamMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | sidebarTrigger | padding | 0px | 4px 0px |
| collapsedTeamMenu | sidebarTrigger | gap | 8px | normal |
| collapsedTeamMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | cursor | default | pointer |
| collapsedTeamMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | sidebarTriggerIcon | cursor | default | pointer |
| collapsedTeamMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsedTeamMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsedTeamMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsedTeamMenu | breadcrumbList | width | 263px | 247.844px |
| collapsedTeamMenu | breadcrumbList | gap | 10px | 6px |
| collapsedTeamMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedTeamMenu | breadcrumbList | box.width | 263 | 247.84 |
| collapsedTeamMenu | breadcrumbLink | display | inline | block |
| collapsedTeamMenu | breadcrumbLink | width | auto | 134.672px |
| collapsedTeamMenu | breadcrumbLink | height | auto | 20px |
| collapsedTeamMenu | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedTeamMenu | breadcrumbLink | box.y | 15 | 14 |
| collapsedTeamMenu | breadcrumbLink | box.width | 139 | 134.67 |
| collapsedTeamMenu | breadcrumbLink | box.height | 18 | 20 |
| collapsedTeamMenu | breadcrumbSeparator | display | block | flex |
| collapsedTeamMenu | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedTeamMenu | breadcrumbSeparator | box.x | 262 | 253.67 |
| collapsedTeamMenu | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedTeamMenu | breadcrumbSeparatorIcon | box.x | 262 | 253.67 |
| collapsedTeamMenu | breadcrumbPage | width | 90px | 87.1719px |
| collapsedTeamMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | breadcrumbPage | box.x | 286 | 273.67 |
| collapsedTeamMenu | breadcrumbPage | box.width | 90 | 87.17 |
| collapsedTeamMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | menu | display | block | flex |
| collapsedTeamMenu | menu | width | 224px | 164px |
| collapsedTeamMenu | menu | height | 207px | 203px |
| collapsedTeamMenu | menu | margin | 0px | 0px 5px 5px 4px |
| collapsedTeamMenu | menu | font-size | 16px | 14px |
| collapsedTeamMenu | menu | line-height | 24px | 20px |
| collapsedTeamMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedTeamMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedTeamMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedTeamMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedTeamMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| collapsedTeamMenu | menu | box.width | 224 | 164 |
| collapsedTeamMenu | menu | box.height | 207 | 203 |
| collapsedTeamMenu | menuLabel | width | 214px | 154px |
| collapsedTeamMenu | menuLabel | height | 28px | 24px |
| collapsedTeamMenu | menuLabel | padding | 6px 8px | 4px 6px |
| collapsedTeamMenu | menuLabel | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedTeamMenu | menuLabel | box.width | 214 | 154 |
| collapsedTeamMenu | menuLabel | box.height | 28 | 24 |
| collapsedTeamMenu | menuItem | width | 214px | 154px |
| collapsedTeamMenu | menuItem | border-radius | 6px | 8px |
| collapsedTeamMenu | menuItem | outline | none | rgb(115, 115, 115) solid 2px |
| collapsedTeamMenu | menuItem | outline-offset | 0px | 2px |
| collapsedTeamMenu | menuItem | box.y | 41 | 37 |
| collapsedTeamMenu | menuItem | box.width | 214 | 154 |
| collapsedTeamMenu | menuShortcut | width | 13.4062px | 24.0781px |
| collapsedTeamMenu | menuShortcut | padding | 0px | 0px 0px 0px 8px |
| collapsedTeamMenu | menuShortcut | margin | 0px 0px 0px 85.5938px | 0px 0px 0px 15.5625px |
| collapsedTeamMenu | menuShortcut | color | rgb(115, 115, 115) | rgb(23, 23, 23) |
| collapsedTeamMenu | menuShortcut | box.x | 241.59 | 170.92 |
| collapsedTeamMenu | menuShortcut | box.y | 53 | 49 |
| collapsedTeamMenu | menuShortcut | box.width | 13.41 | 24.08 |
| collapsedTeamMenu | menuSeparator | width | 222px | 162px |
| collapsedTeamMenu | menuSeparator | font-size | 16px | 14px |
| collapsedTeamMenu | menuSeparator | line-height | 24px | 20px |
| collapsedTeamMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsedTeamMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| collapsedTeamMenu | menuSeparator | box.y | 165 | 161 |
| collapsedTeamMenu | menuSeparator | box.width | 222 | 162 |
| collapsedTeamMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | trigger | cursor | default | pointer |
| collapsedTeamMenu | trigger | text-align | left | start |
| collapsedTeamMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | openTrigger | cursor | default | pointer |
| collapsedTeamMenu | openTrigger | text-align | left | start |
| collapsedTeamMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | triggerIcon | cursor | default | pointer |
| collapsedTeamMenu | triggerIcon | text-align | left | start |
| collapsedTeamMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | chevron | cursor | default | pointer |
| collapsedTeamMenu | chevron | text-align | left | start |
| collapsedTeamMenu | chevron | box.x | 95 | 93.14 |
| collapsedTeamMenu | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedTeamMenu | openChevron | cursor | default | pointer |
| collapsedTeamMenu | openChevron | text-align | left | start |
| collapsedTeamMenu | openChevron | box.x | 121 | 118.83 |
| collapsedUserMenu | menu | value | {"x":44,"y":680,"width":224,"height":242.5} | {"x":44,"y":699.5,"width":163.56,"height":222.5} |
| collapsedUserMenu | topFromTriggerTop | value | -210 | -190 |
| collapsedUserMenu | bottomFromTriggerBottom | value | 1 | 0 |
| collapsedUserMenu | endFromTriggerEnd | value | 228 | 168 |
| collapsedUserMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| collapsedUserMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| collapsedUserMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| collapsedUserMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| collapsedUserMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| collapsedUserMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | team | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | team | cursor | default | pointer |
| collapsedUserMenu | team | text-align | left | start |
| collapsedUserMenu | teamLogo | cursor | default | pointer |
| collapsedUserMenu | teamLogo | text-align | left | start |
| collapsedUserMenu | teamLogoIcon | cursor | default | pointer |
| collapsedUserMenu | teamLogoIcon | text-align | left | start |
| collapsedUserMenu | teamLogoIcon | icon | 1ba5795a | 109079b9 |
| collapsedUserMenu | teamText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | teamText | cursor | default | pointer |
| collapsedUserMenu | teamText | text-align | left | start |
| collapsedUserMenu | teamName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | teamName | cursor | default | pointer |
| collapsedUserMenu | teamName | text-align | left | start |
| collapsedUserMenu | teamPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | teamPlan | cursor | default | pointer |
| collapsedUserMenu | teamPlan | text-align | left | start |
| collapsedUserMenu | teamChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | teamChevron | cursor | default | pointer |
| collapsedUserMenu | teamChevron | text-align | left | start |
| collapsedUserMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | content | overflow | hidden | hidden auto |
| collapsedUserMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | groupLabel | gap | normal | 8px |
| collapsedUserMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsedUserMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | user | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsedUserMenu | user | cursor | default | pointer |
| collapsedUserMenu | user | text-align | left | start |
| collapsedUserMenu | avatar | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsedUserMenu | avatar | border-radius | 10px | 9999px |
| collapsedUserMenu | avatar | cursor | default | pointer |
| collapsedUserMenu | avatar | overflow | hidden | visible |
| collapsedUserMenu | avatar | text-align | left | start |
| collapsedUserMenu | userText | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsedUserMenu | userText | cursor | default | pointer |
| collapsedUserMenu | userText | text-align | left | start |
| collapsedUserMenu | userName | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsedUserMenu | userName | cursor | default | pointer |
| collapsedUserMenu | userName | text-align | left | start |
| collapsedUserMenu | userEmail | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsedUserMenu | userEmail | cursor | default | pointer |
| collapsedUserMenu | userEmail | text-align | left | start |
| collapsedUserMenu | userChevron | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsedUserMenu | userChevron | cursor | default | pointer |
| collapsedUserMenu | userChevron | text-align | left | start |
| collapsedUserMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | insetHeader | padding | 0px | 0px 16px |
| collapsedUserMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | sidebarTrigger | padding | 0px | 4px 0px |
| collapsedUserMenu | sidebarTrigger | gap | 8px | normal |
| collapsedUserMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | cursor | default | pointer |
| collapsedUserMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | sidebarTriggerIcon | cursor | default | pointer |
| collapsedUserMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsedUserMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsedUserMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsedUserMenu | breadcrumbList | width | 263px | 247.844px |
| collapsedUserMenu | breadcrumbList | gap | 10px | 6px |
| collapsedUserMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedUserMenu | breadcrumbList | box.width | 263 | 247.84 |
| collapsedUserMenu | breadcrumbLink | display | inline | block |
| collapsedUserMenu | breadcrumbLink | width | auto | 134.672px |
| collapsedUserMenu | breadcrumbLink | height | auto | 20px |
| collapsedUserMenu | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedUserMenu | breadcrumbLink | box.y | 15 | 14 |
| collapsedUserMenu | breadcrumbLink | box.width | 139 | 134.67 |
| collapsedUserMenu | breadcrumbLink | box.height | 18 | 20 |
| collapsedUserMenu | breadcrumbSeparator | display | block | flex |
| collapsedUserMenu | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedUserMenu | breadcrumbSeparator | box.x | 262 | 253.67 |
| collapsedUserMenu | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsedUserMenu | breadcrumbSeparatorIcon | box.x | 262 | 253.67 |
| collapsedUserMenu | breadcrumbPage | width | 90px | 87.1719px |
| collapsedUserMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | breadcrumbPage | box.x | 286 | 273.67 |
| collapsedUserMenu | breadcrumbPage | box.width | 90 | 87.17 |
| collapsedUserMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | menu | display | block | flex |
| collapsedUserMenu | menu | width | 224px | 163.562px |
| collapsedUserMenu | menu | height | 242.5px | 222.5px |
| collapsedUserMenu | menu | margin | 0px | 5px 5px 0px 4px |
| collapsedUserMenu | menu | font-size | 16px | 14px |
| collapsedUserMenu | menu | line-height | 24px | 20px |
| collapsedUserMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | menu | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedUserMenu | menu | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedUserMenu | menu | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedUserMenu | menu | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| collapsedUserMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| collapsedUserMenu | menu | box.y | 680 | 699.5 |
| collapsedUserMenu | menu | box.width | 224 | 163.56 |
| collapsedUserMenu | menu | box.height | 242.5 | 222.5 |
| collapsedUserMenu | menuLabel | display | block | flex |
| collapsedUserMenu | menuLabel | width | 214px | 153.562px |
| collapsedUserMenu | menuLabel | padding | 0px | 6px 4px |
| collapsedUserMenu | menuLabel | gap | normal | 8px |
| collapsedUserMenu | menuLabel | font-size | 14px | 12px |
| collapsedUserMenu | menuLabel | line-height | 20px | 16px |
| collapsedUserMenu | menuLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | menuLabel | box.y | 685 | 704.5 |
| collapsedUserMenu | menuLabel | box.width | 214 | 153.56 |
| collapsedUserMenu | menuItem | width | 214px | 153.562px |
| collapsedUserMenu | menuItem | height | 32px | 28px |
| collapsedUserMenu | menuItem | padding | 6px 8px | 4px 6px |
| collapsedUserMenu | menuItem | gap | 8px | 6px |
| collapsedUserMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | menuItem | border-radius | 6px | 8px |
| collapsedUserMenu | menuItem | box.y | 739.5 | 759 |
| collapsedUserMenu | menuItem | box.width | 214 | 153.56 |
| collapsedUserMenu | menuItem | box.height | 32 | 28 |
| collapsedUserMenu | menuItemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| collapsedUserMenu | menuItemIcon | box.x | 57 | 55 |
| collapsedUserMenu | menuItemIcon | box.y | 747.5 | 765 |
| collapsedUserMenu | menuSeparator | width | 222px | 161.562px |
| collapsedUserMenu | menuSeparator | font-size | 16px | 14px |
| collapsedUserMenu | menuSeparator | line-height | 24px | 20px |
| collapsedUserMenu | menuSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | menuSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsedUserMenu | menuSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| collapsedUserMenu | menuSeparator | box.y | 734.5 | 754 |
| collapsedUserMenu | menuSeparator | box.width | 222 | 161.56 |
| collapsedUserMenu | menuAvatar | font-size | 14px | 12px |
| collapsedUserMenu | menuAvatar | line-height | 20px | 16px |
| collapsedUserMenu | menuAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | menuAvatar | border-radius | 10px | 9999px |
| collapsedUserMenu | menuAvatar | overflow | hidden | visible |
| collapsedUserMenu | menuAvatar | text-align | left | start |
| collapsedUserMenu | menuAvatar | box.y | 691.75 | 711.25 |
| collapsedUserMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | trigger | cursor | default | pointer |
| collapsedUserMenu | trigger | text-align | left | start |
| collapsedUserMenu | openTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | openTrigger | cursor | default | pointer |
| collapsedUserMenu | openTrigger | text-align | left | start |
| collapsedUserMenu | triggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | triggerIcon | cursor | default | pointer |
| collapsedUserMenu | triggerIcon | text-align | left | start |
| collapsedUserMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | chevron | cursor | default | pointer |
| collapsedUserMenu | chevron | text-align | left | start |
| collapsedUserMenu | chevron | box.x | 95 | 93.14 |
| collapsedUserMenu | openChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsedUserMenu | openChevron | cursor | default | pointer |
| collapsedUserMenu | openChevron | text-align | left | start |
| collapsedUserMenu | openChevron | box.x | 121 | 118.83 |

## gallery-desktop-dark

Focus order by name differs. shadcn: Acme IncEnterprise → Playground → History → Starred → Settings → Models → Documentation → Settings → Design Engineering → More → Sales & Marketing → More → Travel → More → More → shadcnm@example.com. RemixCN: Acme IncEnterprise → Playground → History → Starred → Settings → Models → Documentation → Settings → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → AMAlex Morganalex@example.com.

Collapsed focus order by name differs. shadcn: Acme IncEnterprise → Playground → Models → Documentation → Settings → shadcnm@example.com → Toggle Sidebar → Build Your Application → outside the block → outside the block. RemixCN: Acme IncEnterprise → Playground → Models → Documentation → Settings → AMAlex Morganalex@example.com → Toggle Sidebar → Build Your Application → outside the block → outside the block.

Same on both: frameShown, frameWidth, frameInnerWidth, sections, keyboardStart, pointer, keyboardEnter, keyboardSpace, collapsedKeyboardEnter, reopened, projectMenuHover.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"Acme IncEnterprise\"","button[collapsible-trigger] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","button[collapsible-trigger] \"Models\"","button[collapsible-trigger] \"Documentation\"","button[collapsible-trigger] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["button[sidebar-menu-button] \"Acme IncEnterprise\"","summary[sidebar-menu-button] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","summary[sidebar-menu-button] \"Models\"","summary[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-button] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| behavior | hover | value | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"default"} | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"pointer"} |
| behavior | pointerFocus | value | button[collapsible-trigger] "Playground" | summary[sidebar-menu-button] "Playground" |
| behavior | triggerFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | collapsedTooltip | value | {"text":"ModelsModels","box":{"x":50,"y":94,"width":65,"height":28},"role":null,"styles":{"font-size":"12px","padding":"6px 12px","border-radius":"8px","background-color":"rgb(250, 250, 250)","color":"rgb(10, 10, 10)","box-shadow":"none"}} | {"text":"Models","box":{"x":44,"y":94,"width":62.69,"height":28},"role":"tooltip","styles":{"font-size":"12px","padding":"6px 12px","border-radius":"8px","background-color":"rgb(250, 250, 250)","color":"rgb(10, 10, 10)","box-shadow":"none"}} |
| behavior | collapsedKeyboardTooltip | value | [] | ["Documentation"] |
| behavior | collapsedKeyboardFocus | value | button[collapsible-trigger] "Documentation" | summary[sidebar-menu-button] "Documentation" |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | team | padding | 8px | 6px 8px |
| rest | team | cursor | default | pointer |
| rest | team | text-align | left | start |
| rest | teamLogo | cursor | default | pointer |
| rest | teamLogo | text-align | left | start |
| rest | teamLogoIcon | cursor | default | pointer |
| rest | teamLogoIcon | text-align | left | start |
| rest | teamText | cursor | default | pointer |
| rest | teamText | text-align | left | start |
| rest | teamName | cursor | default | pointer |
| rest | teamName | text-align | left | start |
| rest | teamPlan | cursor | default | pointer |
| rest | teamPlan | text-align | left | start |
| rest | teamChevron | cursor | default | pointer |
| rest | teamChevron | text-align | left | start |
| rest | groupLabel | gap | normal | 8px |
| rest | sub | box.x | 23 | 22 |
| rest | subItem | box.x | 34 | 33 |
| rest | subButton | padding | 0px 8px | 4px 8px |
| rest | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| rest | projectButton | text-align | left | start |
| rest | projectIcon | text-align | left | start |
| rest | projectAction | width | 20px | 24px |
| rest | projectAction | height | 20px | 24px |
| rest | projectAction | cursor | default | pointer |
| rest | projectAction | box.x | 223 | 219 |
| rest | projectAction | box.y | 402 | 400 |
| rest | projectAction | box.width | 20 | 24 |
| rest | projectAction | box.height | 20 | 24 |
| rest | projectActionIcon | cursor | default | pointer |
| rest | projectActionIcon | box.x | 225 | 223 |
| rest | moreButton | padding | 8px | 6px 8px |
| rest | moreButton | cursor | default | pointer |
| rest | moreButton | text-align | left | start |
| rest | moreIcon | cursor | default | pointer |
| rest | moreIcon | text-align | left | start |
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
| rest | breadcrumbLink | box.y | 23 | 22 |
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
| rest | trigger | padding | 8px | 6px 8px |
| rest | trigger | cursor | default | pointer |
| rest | trigger | text-align | left | start |
| rest | openTrigger | padding | 8px | 6px 8px |
| rest | openTrigger | cursor | default | pointer |
| rest | openTrigger | text-align | left | start |
| rest | triggerIcon | cursor | default | pointer |
| rest | triggerIcon | text-align | left | start |
| rest | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| rest | chevron | cursor | default | pointer |
| rest | chevron | text-align | left | start |
| rest | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| rest | openChevron | cursor | default | pointer |
| rest | openChevron | text-align | left | start |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | team | cursor | default | pointer |
| collapsed | team | text-align | left | start |
| collapsed | teamLogo | cursor | default | pointer |
| collapsed | teamLogo | text-align | left | start |
| collapsed | teamLogoIcon | cursor | default | pointer |
| collapsed | teamLogoIcon | text-align | left | start |
| collapsed | teamText | cursor | default | pointer |
| collapsed | teamText | text-align | left | start |
| collapsed | teamName | cursor | default | pointer |
| collapsed | teamName | text-align | left | start |
| collapsed | teamPlan | cursor | default | pointer |
| collapsed | teamPlan | text-align | left | start |
| collapsed | teamChevron | cursor | default | pointer |
| collapsed | teamChevron | text-align | left | start |
| collapsed | content | overflow | hidden | hidden auto |
| collapsed | groupLabel | gap | normal | 8px |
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
| collapsed | breadcrumbLink | color | rgb(207, 207, 207) | rgb(175, 175, 175) |
| collapsed | breadcrumbLink | box.y | 15 | 14 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | box.x | 262 | 253.67 |
| collapsed | breadcrumbSeparatorIcon | box.x | 262 | 253.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | box.x | 286 | 273.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | trigger | cursor | default | pointer |
| collapsed | trigger | text-align | left | start |
| collapsed | openTrigger | cursor | default | pointer |
| collapsed | openTrigger | text-align | left | start |
| collapsed | triggerIcon | cursor | default | pointer |
| collapsed | triggerIcon | text-align | left | start |
| collapsed | chevron | cursor | default | pointer |
| collapsed | chevron | text-align | left | start |
| collapsed | chevron | box.x | 95 | 93.14 |
| collapsed | openChevron | cursor | default | pointer |
| collapsed | openChevron | text-align | left | start |
| collapsed | openChevron | box.x | 121 | 118.83 |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"Acme IncEnterprise\"","button[collapsible-trigger] \"Playground\"","button[collapsible-trigger] \"Models\"","button[collapsible-trigger] \"Documentation\"","button[collapsible-trigger] \"Settings\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""] | ["button[sidebar-menu-button] \"Acme IncEnterprise\"","summary[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-button] \"Models\"","summary[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-button] \"Settings\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Acme IncEnterpriseTeamsAcme Inc⌘1Acme Co\"","body \"Acme IncEnterpriseTeamsAcme Inc⌘1Acme Co\""] |
| teamMenu | menu | value | {"x":251,"y":8,"width":239,"height":207} | {"x":251,"y":8,"width":239,"height":203} |
| teamMenu | bottomFromTriggerBottom | value | 159 | 155 |
| teamMenu | roles | value | ["menuitem","menuitem","menuitem","separator","menuitem"] | ["group","menuitem","menuitem","menuitem","separator","group","menuitem"] |
| teamMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Acme Inc⌘1" | button role=menuitem[dropdown-menu-item] "Acme Inc⌘1" |
| teamMenu | afterEscape | value | button[dropdown-menu-trigger] "Acme IncEnterprise" | button[sidebar-menu-button] "Acme IncEnterprise" |
| teamMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | team | padding | 8px | 6px 8px |
| teamMenu | team | cursor | default | pointer |
| teamMenu | team | text-align | left | start |
| teamMenu | teamLogo | cursor | default | pointer |
| teamMenu | teamLogo | text-align | left | start |
| teamMenu | teamLogoIcon | cursor | default | pointer |
| teamMenu | teamLogoIcon | text-align | left | start |
| teamMenu | teamText | cursor | default | pointer |
| teamMenu | teamText | text-align | left | start |
| teamMenu | teamName | cursor | default | pointer |
| teamMenu | teamName | text-align | left | start |
| teamMenu | teamPlan | cursor | default | pointer |
| teamMenu | teamPlan | text-align | left | start |
| teamMenu | teamChevron | cursor | default | pointer |
| teamMenu | teamChevron | text-align | left | start |
| teamMenu | groupLabel | gap | normal | 8px |
| teamMenu | sub | box.x | 23 | 22 |
| teamMenu | subItem | box.x | 34 | 33 |
| teamMenu | subButton | padding | 0px 8px | 4px 8px |
| teamMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| teamMenu | projectButton | text-align | left | start |
| teamMenu | projectIcon | text-align | left | start |
| teamMenu | projectAction | width | 20px | 24px |
| teamMenu | projectAction | height | 20px | 24px |
| teamMenu | projectAction | cursor | default | pointer |
| teamMenu | projectAction | box.x | 223 | 219 |
| teamMenu | projectAction | box.y | 402 | 400 |
| teamMenu | projectAction | box.width | 20 | 24 |
| teamMenu | projectAction | box.height | 20 | 24 |
| teamMenu | projectActionIcon | cursor | default | pointer |
| teamMenu | projectActionIcon | box.x | 225 | 223 |
| teamMenu | moreButton | padding | 8px | 6px 8px |
| teamMenu | moreButton | cursor | default | pointer |
| teamMenu | moreButton | text-align | left | start |
| teamMenu | moreIcon | cursor | default | pointer |
| teamMenu | moreIcon | text-align | left | start |
| teamMenu | user | padding | 8px | 6px 8px |
| teamMenu | user | cursor | default | pointer |
| teamMenu | user | text-align | left | start |
| teamMenu | avatar | border-radius | 10px | 9999px |
| teamMenu | avatar | cursor | default | pointer |
| teamMenu | avatar | overflow | hidden | visible |
| teamMenu | avatar | text-align | left | start |
| teamMenu | userText | cursor | default | pointer |
| teamMenu | userText | text-align | left | start |
| teamMenu | userName | cursor | default | pointer |
| teamMenu | userName | text-align | left | start |
| teamMenu | userEmail | cursor | default | pointer |
| teamMenu | userEmail | text-align | left | start |
| teamMenu | userChevron | cursor | default | pointer |
| teamMenu | userChevron | text-align | left | start |
| teamMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | insetHeader | padding | 0px | 0px 16px |
| teamMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | sidebarTrigger | padding | 0px | 4px 0px |
| teamMenu | sidebarTrigger | gap | 8px | normal |
| teamMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| teamMenu | sidebarTrigger | cursor | default | pointer |
| teamMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | sidebarTriggerIcon | cursor | default | pointer |
| teamMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| teamMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| teamMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| teamMenu | breadcrumbList | width | 263px | 247.844px |
| teamMenu | breadcrumbList | gap | 10px | 6px |
| teamMenu | breadcrumbList | box.width | 263 | 247.84 |
| teamMenu | breadcrumbLink | display | inline | block |
| teamMenu | breadcrumbLink | width | auto | 134.672px |
| teamMenu | breadcrumbLink | height | auto | 20px |
| teamMenu | breadcrumbLink | box.y | 23 | 22 |
| teamMenu | breadcrumbLink | box.width | 139 | 134.67 |
| teamMenu | breadcrumbLink | box.height | 18 | 20 |
| teamMenu | breadcrumbSeparator | display | block | flex |
| teamMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| teamMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| teamMenu | breadcrumbPage | width | 90px | 87.1719px |
| teamMenu | breadcrumbPage | box.x | 494 | 481.67 |
| teamMenu | breadcrumbPage | box.width | 90 | 87.17 |
| teamMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| teamMenu | menu | display | block | flex |
| teamMenu | menu | height | 207px | 203px |
| teamMenu | menu | margin | 0px | 0px 5px 5px 4px |
| teamMenu | menu | font-size | 16px | 14px |
| teamMenu | menu | line-height | 24px | 20px |
| teamMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| teamMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| teamMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| teamMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| teamMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| teamMenu | menu | box.height | 207 | 203 |
| teamMenu | menuLabel | height | 28px | 24px |
| teamMenu | menuLabel | padding | 6px 8px | 4px 6px |
| teamMenu | menuLabel | box.height | 28 | 24 |
| teamMenu | menuItem | border-radius | 6px | 8px |
| teamMenu | menuItem | box.y | 41 | 37 |
| teamMenu | menuShortcut | width | 13.4062px | 24.0781px |
| teamMenu | menuShortcut | padding | 0px | 0px 0px 0px 8px |
| teamMenu | menuShortcut | margin | 0px 0px 0px 100.594px | 0px 0px 0px 90.5625px |
| teamMenu | menuShortcut | box.x | 463.59 | 452.92 |
| teamMenu | menuShortcut | box.y | 53 | 49 |
| teamMenu | menuShortcut | box.width | 13.41 | 24.08 |
| teamMenu | menuSeparator | font-size | 16px | 14px |
| teamMenu | menuSeparator | line-height | 24px | 20px |
| teamMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| teamMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| teamMenu | menuSeparator | box.y | 165 | 161 |
| teamMenu | trigger | padding | 8px | 6px 8px |
| teamMenu | trigger | cursor | default | pointer |
| teamMenu | trigger | text-align | left | start |
| teamMenu | openTrigger | padding | 8px | 6px 8px |
| teamMenu | openTrigger | cursor | default | pointer |
| teamMenu | openTrigger | text-align | left | start |
| teamMenu | triggerIcon | cursor | default | pointer |
| teamMenu | triggerIcon | text-align | left | start |
| teamMenu | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| teamMenu | chevron | cursor | default | pointer |
| teamMenu | chevron | text-align | left | start |
| teamMenu | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| teamMenu | openChevron | cursor | default | pointer |
| teamMenu | openChevron | text-align | left | start |
| projectMenu | menu | value | {"x":247,"y":402,"width":192,"height":115} | {"x":247,"y":400,"width":131.94,"height":103} |
| projectMenu | bottomFromTriggerBottom | value | 95 | 79 |
| projectMenu | endFromTriggerEnd | value | 196 | 136 |
| projectMenu | focus | value | div role=menu[dropdown-menu-content] "View ProjectShare ProjectDelete Project" | div role=menu[dropdown-menu-content] "Design Engineering" |
| projectMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "View Project" | a role=menuitem[dropdown-menu-link-item] "View Project" |
| projectMenu | afterEscape | value | button[dropdown-menu-trigger] "More" | button[sidebar-menu-action] "More for Design Engineering" |
| projectMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| projectMenu | team | padding | 8px | 6px 8px |
| projectMenu | team | cursor | default | pointer |
| projectMenu | team | text-align | left | start |
| projectMenu | teamLogo | cursor | default | pointer |
| projectMenu | teamLogo | text-align | left | start |
| projectMenu | teamLogoIcon | cursor | default | pointer |
| projectMenu | teamLogoIcon | text-align | left | start |
| projectMenu | teamText | cursor | default | pointer |
| projectMenu | teamText | text-align | left | start |
| projectMenu | teamName | cursor | default | pointer |
| projectMenu | teamName | text-align | left | start |
| projectMenu | teamPlan | cursor | default | pointer |
| projectMenu | teamPlan | text-align | left | start |
| projectMenu | teamChevron | cursor | default | pointer |
| projectMenu | teamChevron | text-align | left | start |
| projectMenu | groupLabel | gap | normal | 8px |
| projectMenu | sub | box.x | 23 | 22 |
| projectMenu | subItem | box.x | 34 | 33 |
| projectMenu | subButton | padding | 0px 8px | 4px 8px |
| projectMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| projectMenu | projectButton | text-align | left | start |
| projectMenu | projectIcon | text-align | left | start |
| projectMenu | projectAction | width | 20px | 24px |
| projectMenu | projectAction | height | 20px | 24px |
| projectMenu | projectAction | background-color | rgba(0, 0, 0, 0) | rgb(38, 38, 38) |
| projectMenu | projectAction | cursor | default | pointer |
| projectMenu | projectAction | box.x | 223 | 219 |
| projectMenu | projectAction | box.y | 402 | 400 |
| projectMenu | projectAction | box.width | 20 | 24 |
| projectMenu | projectAction | box.height | 20 | 24 |
| projectMenu | projectActionIcon | cursor | default | pointer |
| projectMenu | projectActionIcon | box.x | 225 | 223 |
| projectMenu | moreButton | padding | 8px | 6px 8px |
| projectMenu | moreButton | cursor | default | pointer |
| projectMenu | moreButton | text-align | left | start |
| projectMenu | moreIcon | cursor | default | pointer |
| projectMenu | moreIcon | text-align | left | start |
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
| projectMenu | breadcrumbLink | box.y | 23 | 22 |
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
| projectMenu | menu | width | 192px | 131.938px |
| projectMenu | menu | height | 115px | 103px |
| projectMenu | menu | margin | 0px | 0px 5px 5px 4px |
| projectMenu | menu | font-size | 16px | 14px |
| projectMenu | menu | line-height | 24px | 20px |
| projectMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| projectMenu | menu | box.y | 402 | 400 |
| projectMenu | menu | box.width | 192 | 131.94 |
| projectMenu | menu | box.height | 115 | 103 |
| projectMenu | menuItem | width | 182px | 121.938px |
| projectMenu | menuItem | height | 32px | 28px |
| projectMenu | menuItem | padding | 6px 8px | 4px 6px |
| projectMenu | menuItem | gap | 8px | 6px |
| projectMenu | menuItem | border-radius | 6px | 8px |
| projectMenu | menuItem | box.y | 407 | 405 |
| projectMenu | menuItem | box.width | 182 | 121.94 |
| projectMenu | menuItem | box.height | 32 | 28 |
| projectMenu | menuItemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| projectMenu | menuItemIcon | box.x | 260 | 258 |
| projectMenu | menuItemIcon | box.y | 415 | 411 |
| projectMenu | menuDestructive | shown | no | yes |
| projectMenu | menuSeparator | width | 190px | 129.938px |
| projectMenu | menuSeparator | font-size | 16px | 14px |
| projectMenu | menuSeparator | line-height | 24px | 20px |
| projectMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| projectMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| projectMenu | menuSeparator | box.y | 475 | 465 |
| projectMenu | menuSeparator | box.width | 190 | 129.94 |
| projectMenu | trigger | padding | 8px | 6px 8px |
| projectMenu | trigger | cursor | default | pointer |
| projectMenu | trigger | text-align | left | start |
| projectMenu | openTrigger | padding | 8px | 6px 8px |
| projectMenu | openTrigger | cursor | default | pointer |
| projectMenu | openTrigger | text-align | left | start |
| projectMenu | triggerIcon | cursor | default | pointer |
| projectMenu | triggerIcon | text-align | left | start |
| projectMenu | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| projectMenu | chevron | cursor | default | pointer |
| projectMenu | chevron | text-align | left | start |
| projectMenu | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| projectMenu | openChevron | cursor | default | pointer |
| projectMenu | openChevron | text-align | left | start |
| userMenu | menu | value | {"x":251,"y":680,"width":239,"height":242.5} | {"x":251,"y":699.5,"width":239,"height":222.5} |
| userMenu | topFromTriggerTop | value | -194 | -174 |
| userMenu | bottomFromTriggerBottom | value | 1 | 0 |
| userMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| userMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| userMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| userMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| userMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| userMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | team | padding | 8px | 6px 8px |
| userMenu | team | cursor | default | pointer |
| userMenu | team | text-align | left | start |
| userMenu | teamLogo | cursor | default | pointer |
| userMenu | teamLogo | text-align | left | start |
| userMenu | teamLogoIcon | cursor | default | pointer |
| userMenu | teamLogoIcon | text-align | left | start |
| userMenu | teamText | cursor | default | pointer |
| userMenu | teamText | text-align | left | start |
| userMenu | teamName | cursor | default | pointer |
| userMenu | teamName | text-align | left | start |
| userMenu | teamPlan | cursor | default | pointer |
| userMenu | teamPlan | text-align | left | start |
| userMenu | teamChevron | cursor | default | pointer |
| userMenu | teamChevron | text-align | left | start |
| userMenu | groupLabel | gap | normal | 8px |
| userMenu | sub | box.x | 23 | 22 |
| userMenu | subItem | box.x | 34 | 33 |
| userMenu | subButton | padding | 0px 8px | 4px 8px |
| userMenu | projectButton | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| userMenu | projectButton | text-align | left | start |
| userMenu | projectIcon | text-align | left | start |
| userMenu | projectAction | width | 20px | 24px |
| userMenu | projectAction | height | 20px | 24px |
| userMenu | projectAction | cursor | default | pointer |
| userMenu | projectAction | box.x | 223 | 219 |
| userMenu | projectAction | box.y | 402 | 400 |
| userMenu | projectAction | box.width | 20 | 24 |
| userMenu | projectAction | box.height | 20 | 24 |
| userMenu | projectActionIcon | cursor | default | pointer |
| userMenu | projectActionIcon | box.x | 225 | 223 |
| userMenu | moreButton | padding | 8px | 6px 8px |
| userMenu | moreButton | cursor | default | pointer |
| userMenu | moreButton | text-align | left | start |
| userMenu | moreIcon | cursor | default | pointer |
| userMenu | moreIcon | text-align | left | start |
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
| userMenu | breadcrumbLink | box.y | 23 | 22 |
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
| userMenu | menu | box.y | 680 | 699.5 |
| userMenu | menu | box.height | 242.5 | 222.5 |
| userMenu | menuLabel | display | block | flex |
| userMenu | menuLabel | padding | 0px | 6px 4px |
| userMenu | menuLabel | gap | normal | 8px |
| userMenu | menuLabel | font-size | 14px | 12px |
| userMenu | menuLabel | line-height | 20px | 16px |
| userMenu | menuLabel | box.y | 685 | 704.5 |
| userMenu | menuItem | height | 32px | 28px |
| userMenu | menuItem | padding | 6px 8px | 4px 6px |
| userMenu | menuItem | gap | 8px | 6px |
| userMenu | menuItem | border-radius | 6px | 8px |
| userMenu | menuItem | box.y | 739.5 | 759 |
| userMenu | menuItem | box.height | 32 | 28 |
| userMenu | menuItemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| userMenu | menuItemIcon | box.x | 264 | 262 |
| userMenu | menuItemIcon | box.y | 747.5 | 765 |
| userMenu | menuSeparator | font-size | 16px | 14px |
| userMenu | menuSeparator | line-height | 24px | 20px |
| userMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | menuSeparator | box.y | 734.5 | 754 |
| userMenu | menuAvatar | font-size | 14px | 12px |
| userMenu | menuAvatar | line-height | 20px | 16px |
| userMenu | menuAvatar | border-radius | 10px | 9999px |
| userMenu | menuAvatar | overflow | hidden | visible |
| userMenu | menuAvatar | text-align | left | start |
| userMenu | menuAvatar | box.y | 691.75 | 711.25 |
| userMenu | trigger | padding | 8px | 6px 8px |
| userMenu | trigger | cursor | default | pointer |
| userMenu | trigger | text-align | left | start |
| userMenu | openTrigger | padding | 8px | 6px 8px |
| userMenu | openTrigger | cursor | default | pointer |
| userMenu | openTrigger | text-align | left | start |
| userMenu | triggerIcon | cursor | default | pointer |
| userMenu | triggerIcon | text-align | left | start |
| userMenu | chevron | margin | 0px 0px 0px 128px | 0px 0px 0px 129.859px |
| userMenu | chevron | cursor | default | pointer |
| userMenu | chevron | text-align | left | start |
| userMenu | openChevron | margin | 0px 0px 0px 102px | 0px 0px 0px 104.172px |
| userMenu | openChevron | cursor | default | pointer |
| userMenu | openChevron | text-align | left | start |
| collapsedTeamMenu | menu | value | {"x":44,"y":8,"width":224,"height":207} | {"x":44,"y":8,"width":164,"height":203} |
| collapsedTeamMenu | bottomFromTriggerBottom | value | 175 | 171 |
| collapsedTeamMenu | endFromTriggerEnd | value | 228 | 168 |
| collapsedTeamMenu | roles | value | ["menuitem","menuitem","menuitem","separator","menuitem"] | ["group","menuitem","menuitem","menuitem","separator","group","menuitem"] |
| collapsedTeamMenu | focus | value | div role=menuitem[dropdown-menu-item] "Acme Inc⌘1" | button role=menuitem[dropdown-menu-item] "Acme Inc⌘1" |
| collapsedTeamMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Acme Corp.⌘2" | button role=menuitem[dropdown-menu-item] "Acme Corp.⌘2" |
| collapsedTeamMenu | beforeEnter | value | div role=menuitem[dropdown-menu-item] "Evil Corp.⌘3" | button role=menuitem[dropdown-menu-item] "Evil Corp.⌘3" |
| collapsedTeamMenu | afterEnter | value | {"closed":true,"team":"Evil Corp.Free","focus":"button[dropdown-menu-trigger] \"Evil Corp.Free\"","state":"collapsed"} | {"closed":true,"team":"Evil Corp.Free","focus":"button[sidebar-menu-button] \"Evil Corp.Free\"","state":"collapsed"} |
| collapsedTeamMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | team | cursor | default | pointer |
| collapsedTeamMenu | team | text-align | left | start |
| collapsedTeamMenu | teamLogo | cursor | default | pointer |
| collapsedTeamMenu | teamLogo | text-align | left | start |
| collapsedTeamMenu | teamLogoIcon | cursor | default | pointer |
| collapsedTeamMenu | teamLogoIcon | text-align | left | start |
| collapsedTeamMenu | teamText | cursor | default | pointer |
| collapsedTeamMenu | teamText | text-align | left | start |
| collapsedTeamMenu | teamName | cursor | default | pointer |
| collapsedTeamMenu | teamName | text-align | left | start |
| collapsedTeamMenu | teamPlan | cursor | default | pointer |
| collapsedTeamMenu | teamPlan | text-align | left | start |
| collapsedTeamMenu | teamChevron | cursor | default | pointer |
| collapsedTeamMenu | teamChevron | text-align | left | start |
| collapsedTeamMenu | content | overflow | hidden | hidden auto |
| collapsedTeamMenu | groupLabel | gap | normal | 8px |
| collapsedTeamMenu | user | cursor | default | pointer |
| collapsedTeamMenu | user | text-align | left | start |
| collapsedTeamMenu | avatar | border-radius | 10px | 9999px |
| collapsedTeamMenu | avatar | cursor | default | pointer |
| collapsedTeamMenu | avatar | overflow | hidden | visible |
| collapsedTeamMenu | avatar | text-align | left | start |
| collapsedTeamMenu | userText | cursor | default | pointer |
| collapsedTeamMenu | userText | text-align | left | start |
| collapsedTeamMenu | userName | cursor | default | pointer |
| collapsedTeamMenu | userName | text-align | left | start |
| collapsedTeamMenu | userEmail | cursor | default | pointer |
| collapsedTeamMenu | userEmail | text-align | left | start |
| collapsedTeamMenu | userChevron | cursor | default | pointer |
| collapsedTeamMenu | userChevron | text-align | left | start |
| collapsedTeamMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | insetHeader | padding | 0px | 0px 16px |
| collapsedTeamMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | sidebarTrigger | padding | 0px | 4px 0px |
| collapsedTeamMenu | sidebarTrigger | gap | 8px | normal |
| collapsedTeamMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedTeamMenu | sidebarTrigger | cursor | default | pointer |
| collapsedTeamMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | sidebarTriggerIcon | cursor | default | pointer |
| collapsedTeamMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsedTeamMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsedTeamMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsedTeamMenu | breadcrumbList | width | 263px | 247.844px |
| collapsedTeamMenu | breadcrumbList | gap | 10px | 6px |
| collapsedTeamMenu | breadcrumbList | box.width | 263 | 247.84 |
| collapsedTeamMenu | breadcrumbLink | display | inline | block |
| collapsedTeamMenu | breadcrumbLink | width | auto | 134.672px |
| collapsedTeamMenu | breadcrumbLink | height | auto | 20px |
| collapsedTeamMenu | breadcrumbLink | box.y | 15 | 14 |
| collapsedTeamMenu | breadcrumbLink | box.width | 139 | 134.67 |
| collapsedTeamMenu | breadcrumbLink | box.height | 18 | 20 |
| collapsedTeamMenu | breadcrumbSeparator | display | block | flex |
| collapsedTeamMenu | breadcrumbSeparator | box.x | 262 | 253.67 |
| collapsedTeamMenu | breadcrumbSeparatorIcon | box.x | 262 | 253.67 |
| collapsedTeamMenu | breadcrumbPage | width | 90px | 87.1719px |
| collapsedTeamMenu | breadcrumbPage | box.x | 286 | 273.67 |
| collapsedTeamMenu | breadcrumbPage | box.width | 90 | 87.17 |
| collapsedTeamMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedTeamMenu | menu | display | block | flex |
| collapsedTeamMenu | menu | width | 224px | 164px |
| collapsedTeamMenu | menu | height | 207px | 203px |
| collapsedTeamMenu | menu | margin | 0px | 0px 5px 5px 4px |
| collapsedTeamMenu | menu | font-size | 16px | 14px |
| collapsedTeamMenu | menu | line-height | 24px | 20px |
| collapsedTeamMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedTeamMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedTeamMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedTeamMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedTeamMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| collapsedTeamMenu | menu | box.width | 224 | 164 |
| collapsedTeamMenu | menu | box.height | 207 | 203 |
| collapsedTeamMenu | menuLabel | width | 214px | 154px |
| collapsedTeamMenu | menuLabel | height | 28px | 24px |
| collapsedTeamMenu | menuLabel | padding | 6px 8px | 4px 6px |
| collapsedTeamMenu | menuLabel | box.width | 214 | 154 |
| collapsedTeamMenu | menuLabel | box.height | 28 | 24 |
| collapsedTeamMenu | menuItem | width | 214px | 154px |
| collapsedTeamMenu | menuItem | background-color | rgb(64, 64, 64) | rgb(38, 38, 38) |
| collapsedTeamMenu | menuItem | border-radius | 6px | 8px |
| collapsedTeamMenu | menuItem | outline | none | rgb(115, 115, 115) solid 2px |
| collapsedTeamMenu | menuItem | outline-offset | 0px | 2px |
| collapsedTeamMenu | menuItem | box.y | 41 | 37 |
| collapsedTeamMenu | menuItem | box.width | 214 | 154 |
| collapsedTeamMenu | menuShortcut | width | 13.4062px | 24.0781px |
| collapsedTeamMenu | menuShortcut | padding | 0px | 0px 0px 0px 8px |
| collapsedTeamMenu | menuShortcut | margin | 0px 0px 0px 85.5938px | 0px 0px 0px 15.5625px |
| collapsedTeamMenu | menuShortcut | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| collapsedTeamMenu | menuShortcut | box.x | 241.59 | 170.92 |
| collapsedTeamMenu | menuShortcut | box.y | 53 | 49 |
| collapsedTeamMenu | menuShortcut | box.width | 13.41 | 24.08 |
| collapsedTeamMenu | menuSeparator | width | 222px | 162px |
| collapsedTeamMenu | menuSeparator | font-size | 16px | 14px |
| collapsedTeamMenu | menuSeparator | line-height | 24px | 20px |
| collapsedTeamMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsedTeamMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsedTeamMenu | menuSeparator | box.y | 165 | 161 |
| collapsedTeamMenu | menuSeparator | box.width | 222 | 162 |
| collapsedTeamMenu | trigger | cursor | default | pointer |
| collapsedTeamMenu | trigger | text-align | left | start |
| collapsedTeamMenu | openTrigger | cursor | default | pointer |
| collapsedTeamMenu | openTrigger | text-align | left | start |
| collapsedTeamMenu | triggerIcon | cursor | default | pointer |
| collapsedTeamMenu | triggerIcon | text-align | left | start |
| collapsedTeamMenu | chevron | cursor | default | pointer |
| collapsedTeamMenu | chevron | text-align | left | start |
| collapsedTeamMenu | chevron | box.x | 95 | 93.14 |
| collapsedTeamMenu | openChevron | cursor | default | pointer |
| collapsedTeamMenu | openChevron | text-align | left | start |
| collapsedTeamMenu | openChevron | box.x | 121 | 118.83 |
| collapsedUserMenu | menu | value | {"x":44,"y":680,"width":224,"height":242.5} | {"x":44,"y":699.5,"width":163.56,"height":222.5} |
| collapsedUserMenu | topFromTriggerTop | value | -210 | -190 |
| collapsedUserMenu | bottomFromTriggerBottom | value | 1 | 0 |
| collapsedUserMenu | endFromTriggerEnd | value | 228 | 168 |
| collapsedUserMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| collapsedUserMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| collapsedUserMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| collapsedUserMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| collapsedUserMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| collapsedUserMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | team | cursor | default | pointer |
| collapsedUserMenu | team | text-align | left | start |
| collapsedUserMenu | teamLogo | cursor | default | pointer |
| collapsedUserMenu | teamLogo | text-align | left | start |
| collapsedUserMenu | teamLogoIcon | cursor | default | pointer |
| collapsedUserMenu | teamLogoIcon | text-align | left | start |
| collapsedUserMenu | teamLogoIcon | icon | 1ba5795a | 109079b9 |
| collapsedUserMenu | teamText | cursor | default | pointer |
| collapsedUserMenu | teamText | text-align | left | start |
| collapsedUserMenu | teamName | cursor | default | pointer |
| collapsedUserMenu | teamName | text-align | left | start |
| collapsedUserMenu | teamPlan | cursor | default | pointer |
| collapsedUserMenu | teamPlan | text-align | left | start |
| collapsedUserMenu | teamChevron | cursor | default | pointer |
| collapsedUserMenu | teamChevron | text-align | left | start |
| collapsedUserMenu | content | overflow | hidden | hidden auto |
| collapsedUserMenu | groupLabel | gap | normal | 8px |
| collapsedUserMenu | user | cursor | default | pointer |
| collapsedUserMenu | user | text-align | left | start |
| collapsedUserMenu | avatar | border-radius | 10px | 9999px |
| collapsedUserMenu | avatar | cursor | default | pointer |
| collapsedUserMenu | avatar | overflow | hidden | visible |
| collapsedUserMenu | avatar | text-align | left | start |
| collapsedUserMenu | userText | cursor | default | pointer |
| collapsedUserMenu | userText | text-align | left | start |
| collapsedUserMenu | userName | cursor | default | pointer |
| collapsedUserMenu | userName | text-align | left | start |
| collapsedUserMenu | userEmail | cursor | default | pointer |
| collapsedUserMenu | userEmail | text-align | left | start |
| collapsedUserMenu | userChevron | cursor | default | pointer |
| collapsedUserMenu | userChevron | text-align | left | start |
| collapsedUserMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | insetHeader | padding | 0px | 0px 16px |
| collapsedUserMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | sidebarTrigger | padding | 0px | 4px 0px |
| collapsedUserMenu | sidebarTrigger | gap | 8px | normal |
| collapsedUserMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsedUserMenu | sidebarTrigger | cursor | default | pointer |
| collapsedUserMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | sidebarTriggerIcon | cursor | default | pointer |
| collapsedUserMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsedUserMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsedUserMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsedUserMenu | breadcrumbList | width | 263px | 247.844px |
| collapsedUserMenu | breadcrumbList | gap | 10px | 6px |
| collapsedUserMenu | breadcrumbList | box.width | 263 | 247.84 |
| collapsedUserMenu | breadcrumbLink | display | inline | block |
| collapsedUserMenu | breadcrumbLink | width | auto | 134.672px |
| collapsedUserMenu | breadcrumbLink | height | auto | 20px |
| collapsedUserMenu | breadcrumbLink | box.y | 15 | 14 |
| collapsedUserMenu | breadcrumbLink | box.width | 139 | 134.67 |
| collapsedUserMenu | breadcrumbLink | box.height | 18 | 20 |
| collapsedUserMenu | breadcrumbSeparator | display | block | flex |
| collapsedUserMenu | breadcrumbSeparator | box.x | 262 | 253.67 |
| collapsedUserMenu | breadcrumbSeparatorIcon | box.x | 262 | 253.67 |
| collapsedUserMenu | breadcrumbPage | width | 90px | 87.1719px |
| collapsedUserMenu | breadcrumbPage | box.x | 286 | 273.67 |
| collapsedUserMenu | breadcrumbPage | box.width | 90 | 87.17 |
| collapsedUserMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsedUserMenu | menu | display | block | flex |
| collapsedUserMenu | menu | width | 224px | 163.562px |
| collapsedUserMenu | menu | height | 242.5px | 222.5px |
| collapsedUserMenu | menu | margin | 0px | 5px 5px 0px 4px |
| collapsedUserMenu | menu | font-size | 16px | 14px |
| collapsedUserMenu | menu | line-height | 24px | 20px |
| collapsedUserMenu | menu | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedUserMenu | menu | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedUserMenu | menu | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedUserMenu | menu | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| collapsedUserMenu | menu | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| collapsedUserMenu | menu | box.y | 680 | 699.5 |
| collapsedUserMenu | menu | box.width | 224 | 163.56 |
| collapsedUserMenu | menu | box.height | 242.5 | 222.5 |
| collapsedUserMenu | menuLabel | display | block | flex |
| collapsedUserMenu | menuLabel | width | 214px | 153.562px |
| collapsedUserMenu | menuLabel | padding | 0px | 6px 4px |
| collapsedUserMenu | menuLabel | gap | normal | 8px |
| collapsedUserMenu | menuLabel | font-size | 14px | 12px |
| collapsedUserMenu | menuLabel | line-height | 20px | 16px |
| collapsedUserMenu | menuLabel | box.y | 685 | 704.5 |
| collapsedUserMenu | menuLabel | box.width | 214 | 153.56 |
| collapsedUserMenu | menuItem | width | 214px | 153.562px |
| collapsedUserMenu | menuItem | height | 32px | 28px |
| collapsedUserMenu | menuItem | padding | 6px 8px | 4px 6px |
| collapsedUserMenu | menuItem | gap | 8px | 6px |
| collapsedUserMenu | menuItem | border-radius | 6px | 8px |
| collapsedUserMenu | menuItem | box.y | 739.5 | 759 |
| collapsedUserMenu | menuItem | box.width | 214 | 153.56 |
| collapsedUserMenu | menuItem | box.height | 32 | 28 |
| collapsedUserMenu | menuItemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| collapsedUserMenu | menuItemIcon | box.x | 57 | 55 |
| collapsedUserMenu | menuItemIcon | box.y | 747.5 | 765 |
| collapsedUserMenu | menuSeparator | width | 222px | 161.562px |
| collapsedUserMenu | menuSeparator | font-size | 16px | 14px |
| collapsedUserMenu | menuSeparator | line-height | 24px | 20px |
| collapsedUserMenu | menuSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsedUserMenu | menuSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsedUserMenu | menuSeparator | box.y | 734.5 | 754 |
| collapsedUserMenu | menuSeparator | box.width | 222 | 161.56 |
| collapsedUserMenu | menuAvatar | font-size | 14px | 12px |
| collapsedUserMenu | menuAvatar | line-height | 20px | 16px |
| collapsedUserMenu | menuAvatar | border-radius | 10px | 9999px |
| collapsedUserMenu | menuAvatar | overflow | hidden | visible |
| collapsedUserMenu | menuAvatar | text-align | left | start |
| collapsedUserMenu | menuAvatar | box.y | 691.75 | 711.25 |
| collapsedUserMenu | trigger | cursor | default | pointer |
| collapsedUserMenu | trigger | text-align | left | start |
| collapsedUserMenu | openTrigger | cursor | default | pointer |
| collapsedUserMenu | openTrigger | text-align | left | start |
| collapsedUserMenu | triggerIcon | cursor | default | pointer |
| collapsedUserMenu | triggerIcon | text-align | left | start |
| collapsedUserMenu | chevron | cursor | default | pointer |
| collapsedUserMenu | chevron | text-align | left | start |
| collapsedUserMenu | chevron | box.x | 95 | 93.14 |
| collapsedUserMenu | openChevron | cursor | default | pointer |
| collapsedUserMenu | openChevron | text-align | left | start |
| collapsedUserMenu | openChevron | box.x | 121 | 118.83 |

## gallery-tablet-light

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | frameShown | value | false | true |
| behavior | frameWidth | value | null | 718 |
| behavior | frameInnerWidth | value | null | 718 |
| behavior | background | value | null | rgb(255, 255, 255) |
| behavior | sections | value | null | [] |
| behavior | focusOrder | value | null | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \""] |
| behavior | drawer | value | null | {"tag":"dialog","role":null,"modal":null,"name":"c221-title","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[sidebar-menu-button] \"Acme IncEnterprise\""} |
| behavior | drawerFocusOrder | value | null | ["summary[sidebar-menu-button] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","summary[sidebar-menu-button] \"Models\"","summary[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-button] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\""] |
| behavior | drawerStillOpen | value | null | 1 |
| behavior | drawerClosedFocus | value | null | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerClosed | value | null | true |
| behavior | drawerProjectMenuHover | value | null | {"opacity":"1","color":"rgb(23, 23, 23)","background-color":"rgba(0, 0, 0, 0)"} |
| drawerTeamMenu | menu | value | null | {"x":8,"y":60,"width":271,"height":203} |
| drawerTeamMenu | gapFromTriggerEnd | value | null | -271 |
| drawerTeamMenu | topFromTriggerTop | value | null | 52 |
| drawerTeamMenu | bottomFromTriggerBottom | value | null | 207 |
| drawerTeamMenu | endFromTriggerEnd | value | null | 0 |
| drawerTeamMenu | items | value | null | ["Teams","Acme Inc⌘1","Acme Corp.⌘2","Evil Corp.⌘3","Add team"] |
| drawerTeamMenu | roles | value | null | ["group","menuitem","menuitem","menuitem","separator","group","menuitem"] |
| drawerTeamMenu | focus | value | null | div role=menu[dropdown-menu-content] "TeamsAcme Inc⌘1Acme Corp.⌘2Evil Corp.⌘3A" |
| drawerTeamMenu | afterArrowDown | value | null | button role=menuitem[dropdown-menu-item] "Acme Inc⌘1" |
| drawerTeamMenu | afterEscape | value | null | button[sidebar-menu-button] "Acme IncEnterprise" |
| drawerTeamMenu | closed | value | null | true |
| drawerProjectMenu | menu | value | null | {"x":143.06,"y":428,"width":131.94,"height":103} |
| drawerProjectMenu | gapFromTriggerEnd | value | null | -132 |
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
| behavior | focusOrder | value | null | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \""] |
| behavior | drawer | value | null | {"tag":"dialog","role":null,"modal":null,"name":"c221-title","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[sidebar-menu-button] \"Acme IncEnterprise\""} |
| behavior | drawerFocusOrder | value | null | ["summary[sidebar-menu-button] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","summary[sidebar-menu-button] \"Models\"","summary[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-button] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\""] |
| behavior | drawerStillOpen | value | null | 1 |
| behavior | drawerClosedFocus | value | null | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerClosed | value | null | true |
| behavior | drawerProjectMenuHover | value | null | {"opacity":"1","color":"rgb(250, 250, 250)","background-color":"rgba(0, 0, 0, 0)"} |
| drawerTeamMenu | menu | value | null | {"x":8,"y":60,"width":271,"height":203} |
| drawerTeamMenu | gapFromTriggerEnd | value | null | -271 |
| drawerTeamMenu | topFromTriggerTop | value | null | 52 |
| drawerTeamMenu | bottomFromTriggerBottom | value | null | 207 |
| drawerTeamMenu | endFromTriggerEnd | value | null | 0 |
| drawerTeamMenu | items | value | null | ["Teams","Acme Inc⌘1","Acme Corp.⌘2","Evil Corp.⌘3","Add team"] |
| drawerTeamMenu | roles | value | null | ["group","menuitem","menuitem","menuitem","separator","group","menuitem"] |
| drawerTeamMenu | focus | value | null | div role=menu[dropdown-menu-content] "TeamsAcme Inc⌘1Acme Corp.⌘2Evil Corp.⌘3A" |
| drawerTeamMenu | afterArrowDown | value | null | button role=menuitem[dropdown-menu-item] "Acme Inc⌘1" |
| drawerTeamMenu | afterEscape | value | null | button[sidebar-menu-button] "Acme IncEnterprise" |
| drawerTeamMenu | closed | value | null | true |
| drawerProjectMenu | menu | value | null | {"x":143.06,"y":428,"width":131.94,"height":103} |
| drawerProjectMenu | gapFromTriggerEnd | value | null | -132 |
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
| behavior | focusOrder | value | null | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \""] |
| behavior | drawer | value | null | {"tag":"dialog","role":null,"modal":null,"name":"c221-title","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[sidebar-menu-button] \"Acme IncEnterprise\""} |
| behavior | drawerFocusOrder | value | null | ["summary[sidebar-menu-button] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","summary[sidebar-menu-button] \"Models\"","summary[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-button] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\""] |
| behavior | drawerStillOpen | value | null | 1 |
| behavior | drawerClosedFocus | value | null | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerClosed | value | null | true |
| behavior | drawerProjectMenuHover | value | null | {"opacity":"1","color":"rgb(23, 23, 23)","background-color":"rgba(0, 0, 0, 0)"} |
| drawerTeamMenu | menu | value | null | {"x":8,"y":60,"width":271,"height":203} |
| drawerTeamMenu | gapFromTriggerEnd | value | null | -271 |
| drawerTeamMenu | topFromTriggerTop | value | null | 52 |
| drawerTeamMenu | bottomFromTriggerBottom | value | null | 207 |
| drawerTeamMenu | endFromTriggerEnd | value | null | 0 |
| drawerTeamMenu | items | value | null | ["Teams","Acme Inc⌘1","Acme Corp.⌘2","Evil Corp.⌘3","Add team"] |
| drawerTeamMenu | roles | value | null | ["group","menuitem","menuitem","menuitem","separator","group","menuitem"] |
| drawerTeamMenu | focus | value | null | div role=menu[dropdown-menu-content] "TeamsAcme Inc⌘1Acme Corp.⌘2Evil Corp.⌘3A" |
| drawerTeamMenu | afterArrowDown | value | null | button role=menuitem[dropdown-menu-item] "Acme Inc⌘1" |
| drawerTeamMenu | afterEscape | value | null | button[sidebar-menu-button] "Acme IncEnterprise" |
| drawerTeamMenu | closed | value | null | true |
| drawerProjectMenu | menu | value | null | {"x":143.06,"y":428,"width":131.94,"height":103} |
| drawerProjectMenu | gapFromTriggerEnd | value | null | -132 |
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
| behavior | focusOrder | value | null | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \"","body \"SidebarDisplays the mobile sidebar.Acme \""] |
| behavior | drawer | value | null | {"tag":"dialog","role":null,"modal":null,"name":"c221-title","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[sidebar-menu-button] \"Acme IncEnterprise\""} |
| behavior | drawerFocusOrder | value | null | ["summary[sidebar-menu-button] \"Playground\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","summary[sidebar-menu-button] \"Models\"","summary[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-button] \"Settings\"","a[sidebar-menu-button] \"Design Engineering\""] |
| behavior | drawerStillOpen | value | null | 1 |
| behavior | drawerClosedFocus | value | null | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerClosed | value | null | true |
| behavior | drawerProjectMenuHover | value | null | {"opacity":"1","color":"rgb(250, 250, 250)","background-color":"rgba(0, 0, 0, 0)"} |
| drawerTeamMenu | menu | value | null | {"x":8,"y":60,"width":271,"height":203} |
| drawerTeamMenu | gapFromTriggerEnd | value | null | -271 |
| drawerTeamMenu | topFromTriggerTop | value | null | 52 |
| drawerTeamMenu | bottomFromTriggerBottom | value | null | 207 |
| drawerTeamMenu | endFromTriggerEnd | value | null | 0 |
| drawerTeamMenu | items | value | null | ["Teams","Acme Inc⌘1","Acme Corp.⌘2","Evil Corp.⌘3","Add team"] |
| drawerTeamMenu | roles | value | null | ["group","menuitem","menuitem","menuitem","separator","group","menuitem"] |
| drawerTeamMenu | focus | value | null | div role=menu[dropdown-menu-content] "TeamsAcme Inc⌘1Acme Corp.⌘2Evil Corp.⌘3A" |
| drawerTeamMenu | afterArrowDown | value | null | button role=menuitem[dropdown-menu-item] "Acme Inc⌘1" |
| drawerTeamMenu | afterEscape | value | null | button[sidebar-menu-button] "Acme IncEnterprise" |
| drawerTeamMenu | closed | value | null | true |
| drawerProjectMenu | menu | value | null | {"x":143.06,"y":428,"width":131.94,"height":103} |
| drawerProjectMenu | gapFromTriggerEnd | value | null | -132 |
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
