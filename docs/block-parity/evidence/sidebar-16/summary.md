# Sidebar 16: shadcn against RemixCN after

Chromium 156.0.8078.4 (shadcn) and 156.0.8078.4 (RemixCN). Colors as painted sRGB; font families left out.

## standalone-desktop-light

Focus order by name differs. shadcn: button[button] → Build Your Application → input[sidebar-input] → Acme IncEnterprise → Playground → Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → outside the block → wraps to stop 1, button[button]. RemixCN: Toggle Sidebar → Build Your Application → input[sidebar-input] → Acme IncEnterprise → Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings → Settings pages → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → Support → Feedback → AMAlex Morganalex@example.com → outside the block → Toggle Sidebar.

Collapsed focus order by name differs. shadcn: button[button] → Build Your Application → input[sidebar-input] → Acme IncEnterprise → Playground → Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → outside the block → wraps to stop 1, button[button]. RemixCN: Toggle Sidebar → Build Your Application → input[sidebar-input] → outside the block → Toggle Sidebar.

Motion, projectMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["summary[sidebar-menu-action] \"Models pages\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","summary[sidebar-menu-action] \"Models pages\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Design Engineering\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Design Engineering\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-action] \"More for Design Engineering\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Design Engineering\": CSSTransition backgroundColor 68.45374217954158ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Design Engineering\": CSSTransition color 68.45374217954158ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-action] \"More for Design Engineering\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"Design Engineering\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, userMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, sectionMotion:

- shadcn: ["button[collapsible-trigger] \"Toggle\": CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["summary[sidebar-menu-action] \"Models pages\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","summary[sidebar-menu-action] \"Models pages\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","svg: CSSTransition rotate 200ms ease"]

Motion, reopenMotion:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundTogg\": CSSTransition left 200ms linear"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Platform\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Projects\": CSSTransition visibility 200ms linear","a[sidebar-menu-button] \"Documentation\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Documentation\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["button[button]: CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[button]: CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundTogg\": CSSTransition left 200ms linear"]
- RemixCN: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Platform\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Projects\": CSSTransition visibility 200ms linear"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, links, sidebarSide, sectionsAtRest, layout, scrolled, hover, linkHover, keyboardFocus, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | focusOrder | value | ["button[button]","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","body: the browser's own controls","wraps to stop 1, button[button]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\"","summary[sidebar-menu-action] \"Settings pages\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] |
| behavior | toggles | value | [{"tag":"button","expanded":"true","name":"Toggle","box":{"x":223,"y":166,"width":20,"height":20},"rotate":"90deg","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":298,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":334,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":370,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"}] | [{"tag":"summary","expanded":null,"name":"Playground pages","box":{"x":219,"y":164,"width":24,"height":24},"rotate":"none","iconRotate":"90deg","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Models pages","box":{"x":219,"y":296,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Documentation pages","box":{"x":219,"y":332,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Settings pages","box":{"x":219,"y":368,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"}] |
| behavior | searchField | value | {"type":"text","name":"","role":null,"label":"Search","placeholder":"Type to search..."} | {"type":"text","name":"q","role":"search","label":"Search","placeholder":"Type to search..."} |
| behavior | search | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(161, 161, 161)","background-color":"rgb(255, 255, 255)","color":"rgb(0, 0, 0)","value":"data"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)","color":"rgb(10, 10, 10)","value":"data"} |
| behavior | subFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(10, 10, 10)"} |
| behavior | sections | value | [{"step":"click Models' toggle","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\"","toggles":[{"tag":"button","expanded":"true","name":"Toggle","box":{"x":223,"y":166,"width":20,"height":20},"rotate":"90deg","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"true","name":"Toggle","box":{"x":223,"y":298,"width":20,"height":20},"rotate":"90deg","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":430,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":466,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"}]},{"step":"Tab from Documentation's link","focus":"button[collapsible-trigger] \"Toggle\""},{"step":"Enter","sections":["Playground open","Models open","Documentation open","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\""},{"step":"Space","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\""},{"step":"click Models' toggle again","sections":["Playground open","Models closed","Documentation closed","Settings closed"]}] | [{"step":"click Models' toggle","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"summary[sidebar-menu-action] \"Models pages\"","toggles":[{"tag":"summary","expanded":null,"name":"Playground pages","box":{"x":219,"y":164,"width":24,"height":24},"rotate":"none","iconRotate":"90deg","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Models pages","box":{"x":219,"y":296,"width":24,"height":24},"rotate":"none","iconRotate":"90deg","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Documentation pages","box":{"x":219,"y":428,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Settings pages","box":{"x":219,"y":464,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"}]},{"step":"Tab from Documentation's link","focus":"summary[sidebar-menu-action] \"Documentation pages\""},{"step":"Enter","sections":["Playground open","Models open","Documentation open","Settings closed"],"focus":"summary[sidebar-menu-action] \"Documentation pages\""},{"step":"Space","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"summary[sidebar-menu-action] \"Documentation pages\""},{"step":"click Models' toggle again","sections":["Playground open","Models closed","Documentation closed","Settings closed"]}] |
| behavior | projectAction | value | {"focused":false,"width":"20px","height":"20px","opacity":"1","background-color":"rgba(0, 0, 0, 0)"} | {"focused":false,"width":"24px","height":"24px","opacity":"1","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | projectActionOpen | value | {"focused":false,"background-color":"rgba(0, 0, 0, 0)","opacity":"1"} | {"focused":false,"background-color":"rgb(245, 245, 245)","opacity":"1"} |
| behavior | projectMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"View Project\"","ArrowDown: div role=menuitem[dropdown-menu-item] \"Share Project\"","End: div role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: div role=menuitem[dropdown-menu-item] \"View Project\"","Escape: button[dropdown-menu-trigger] \"More\", menu closed"] | ["Enter: a role=menuitem[dropdown-menu-link-item] \"View Project\"","ArrowDown: button role=menuitem[dropdown-menu-item] \"Share Project\"","End: button role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: a role=menuitem[dropdown-menu-link-item] \"View Project\"","Escape: button[sidebar-menu-action] \"More for Design Engineering\", menu closed"] |
| behavior | userRowOpen | value | {"focused":false,"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"focused":false,"background-color":"rgb(245, 245, 245)","color":"rgb(10, 10, 10)"} |
| behavior | userMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","ArrowDown: div role=menuitem[dropdown-menu-item] \"Account\"","End: div role=menuitem[dropdown-menu-item] \"Log out\"","Home: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[dropdown-menu-trigger] \"shadcnm@example.com\", menu closed"] | ["Enter: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","ArrowDown: button role=menuitem[dropdown-menu-item] \"Account\"","End: button role=menuitem[dropdown-menu-item] \"Log out\"","Home: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[sidebar-menu-button] \"AMAlex Morganalex@example.com\", menu closed"] |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | bar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerTrigger | padding | 0px | 4px 0px |
| rest | headerTrigger | gap | 8px | normal |
| rest | headerTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-radius | 8px | 10px |
| rest | headerTrigger | cursor | default | pointer |
| rest | headerTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerTriggerIcon | cursor | default | pointer |
| rest | separator | height | 56px | 16px |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 0 | 20 |
| rest | separator | box.height | 56 | 16 |
| rest | breadcrumb | width | 263px | 247.844px |
| rest | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumb | box.width | 263 | 247.84 |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbLink | width | 139px | 134.672px |
| rest | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbSeparator | display | list-item | flex |
| rest | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparator | box.x | 222 | 213.67 |
| rest | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.x | 246 | 233.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | searchForm | width | 233px | 221px |
| rest | searchForm | margin | 0px 0px 0px 687px | 0px 0px 0px 714.156px |
| rest | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchForm | box.x | 1031 | 1043 |
| rest | searchForm | box.width | 233 | 221 |
| rest | searchInput | display | inline-block | block |
| rest | searchInput | width | 233px | 221px |
| rest | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| rest | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-radius | 8px | 10px |
| rest | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| rest | searchInput | box.x | 1031 | 1043 |
| rest | searchInput | box.width | 233 | 221 |
| rest | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchIcon | box.x | 1039 | 1051 |
| rest | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brand | padding | 8px | 6px 8px |
| rest | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brand | text-align | left | start |
| rest | logo | text-align | left | start |
| rest | logoIcon | text-align | left | start |
| rest | logoIcon | icon | 1ba5795a | 109079b9 |
| rest | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brandName | text-align | left | start |
| rest | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brandPlan | text-align | left | start |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | groupLabel | gap | normal | 8px |
| rest | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| rest | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | section | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| rest | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | section | text-align | left | start |
| rest | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sectionIcon | text-align | left | start |
| rest | toggle | width | 20px | 24px |
| rest | toggle | height | 20px | 24px |
| rest | toggle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | toggle | cursor | default | pointer |
| rest | toggle | text-align | center | start |
| rest | toggle | rotate | 90deg | none |
| rest | toggle | top | 6px | 4px |
| rest | toggle | box.x | 223 | 219 |
| rest | toggle | box.y | 166 | 164 |
| rest | toggle | box.width | 20 | 24 |
| rest | toggle | box.height | 20 | 24 |
| rest | toggleIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | toggleIcon | cursor | default | pointer |
| rest | toggleIcon | text-align | center | start |
| rest | toggleIcon | rotate | none | 90deg |
| rest | toggleIcon | box.x | 225 | 223 |
| rest | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sub | box.x | 23 | 22 |
| rest | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | subItem | box.x | 34 | 33 |
| rest | subLink | padding | 0px 8px | 4px 8px |
| rest | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectAction | width | 20px | 24px |
| rest | projectAction | height | 20px | 24px |
| rest | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectAction | cursor | default | pointer |
| rest | projectAction | top | 6px | 4px |
| rest | projectAction | box.x | 223 | 219 |
| rest | projectAction | box.y | 458 | 456 |
| rest | projectAction | box.width | 20 | 24 |
| rest | projectAction | box.height | 20 | 24 |
| rest | secondary | padding | 8px | 6px 8px |
| rest | secondary | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | secondary | text-align | left | start |
| rest | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userRow | padding | 8px | 6px 8px |
| rest | userRow | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userRow | cursor | default | pointer |
| rest | userRow | text-align | left | start |
| rest | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | avatar | border-radius | 10px | 9999px |
| rest | avatar | cursor | default | pointer |
| rest | avatar | overflow | hidden | visible |
| rest | avatar | text-align | left | start |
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
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | bar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | headerTrigger | padding | 0px | 4px 0px |
| collapsed | headerTrigger | gap | 8px | normal |
| collapsed | headerTrigger | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsed | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-radius | 8px | 10px |
| collapsed | headerTrigger | cursor | default | pointer |
| collapsed | headerTriggerIcon | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsed | headerTriggerIcon | cursor | default | pointer |
| collapsed | separator | height | 56px | 16px |
| collapsed | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsed | separator | box.y | 0 | 20 |
| collapsed | separator | box.height | 56 | 16 |
| collapsed | breadcrumb | width | 263px | 247.844px |
| collapsed | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumb | box.width | 263 | 247.84 |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbLink | width | 139px | 134.672px |
| collapsed | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbSeparator | display | list-item | flex |
| collapsed | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparator | box.x | 222 | 213.67 |
| collapsed | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumbPage | box.x | 246 | 233.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | searchForm | width | 233px | 221px |
| collapsed | searchForm | margin | 0px 0px 0px 687px | 0px 0px 0px 714.156px |
| collapsed | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchForm | box.x | 1031 | 1043 |
| collapsed | searchForm | box.width | 233 | 221 |
| collapsed | searchInput | display | inline-block | block |
| collapsed | searchInput | width | 233px | 221px |
| collapsed | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| collapsed | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-radius | 8px | 10px |
| collapsed | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| collapsed | searchInput | box.x | 1031 | 1043 |
| collapsed | searchInput | box.width | 233 | 221 |
| collapsed | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchIcon | box.x | 1039 | 1051 |
| collapsed | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brand | padding | 8px | 6px 8px |
| collapsed | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brand | text-align | left | start |
| collapsed | logo | text-align | left | start |
| collapsed | logoIcon | text-align | left | start |
| collapsed | logoIcon | icon | 1ba5795a | 109079b9 |
| collapsed | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brandName | text-align | left | start |
| collapsed | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brandPlan | text-align | left | start |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsed | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | section | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| collapsed | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | section | text-align | left | start |
| collapsed | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sectionIcon | text-align | left | start |
| collapsed | toggle | width | 20px | 24px |
| collapsed | toggle | height | 20px | 24px |
| collapsed | toggle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | toggle | cursor | default | pointer |
| collapsed | toggle | text-align | center | start |
| collapsed | toggle | rotate | 90deg | none |
| collapsed | toggle | top | 6px | 4px |
| collapsed | toggle | box.x | -33 | -37 |
| collapsed | toggle | box.y | 166 | 164 |
| collapsed | toggle | box.width | 20 | 24 |
| collapsed | toggle | box.height | 20 | 24 |
| collapsed | toggleIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | toggleIcon | cursor | default | pointer |
| collapsed | toggleIcon | text-align | center | start |
| collapsed | toggleIcon | rotate | none | 90deg |
| collapsed | toggleIcon | box.x | -31 | -33 |
| collapsed | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sub | box.x | -233 | -234 |
| collapsed | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | subItem | box.x | -222 | -223 |
| collapsed | subLink | padding | 0px 8px | 4px 8px |
| collapsed | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectAction | width | 20px | 24px |
| collapsed | projectAction | height | 20px | 24px |
| collapsed | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectAction | cursor | default | pointer |
| collapsed | projectAction | top | 6px | 4px |
| collapsed | projectAction | box.x | -33 | -37 |
| collapsed | projectAction | box.y | 458 | 456 |
| collapsed | projectAction | box.width | 20 | 24 |
| collapsed | projectAction | box.height | 20 | 24 |
| collapsed | secondary | padding | 8px | 6px 8px |
| collapsed | secondary | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | secondary | text-align | left | start |
| collapsed | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userRow | padding | 8px | 6px 8px |
| collapsed | userRow | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userRow | cursor | default | pointer |
| collapsed | userRow | text-align | left | start |
| collapsed | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | avatar | border-radius | 10px | 9999px |
| collapsed | avatar | cursor | default | pointer |
| collapsed | avatar | overflow | hidden | visible |
| collapsed | avatar | text-align | left | start |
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
| collapsed | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | focusOrder | value | ["button[button]","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","body: the browser's own controls","wraps to stop 1, button[button]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] |
| projectMenu | popup | value | {"box":{"x":247,"y":458,"width":192,"height":115},"name":"labelled by button[dropdown-menu-trigger] \"More\"","items":["menuitem div \"View Project\"","menuitem div \"Share Project\"","menuitem div \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} | {"box":{"x":247,"y":456,"width":192,"height":103},"name":"Design Engineering","items":["menuitem a \"View Project\"","menuitem button \"Share Project\"","menuitem button \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"Design Engineering\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} |
| projectMenu | triggerBox | value | {"x":223,"y":458,"width":20,"height":20} | {"x":219,"y":456,"width":24,"height":24} |
| projectMenu | popup | display | block | flex |
| projectMenu | popup | height | 115px | 103px |
| projectMenu | popup | margin | 0px | 0px 5px 5px 4px |
| projectMenu | popup | font-size | 16px | 14px |
| projectMenu | popup | line-height | 24px | 20px |
| projectMenu | popup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | popup | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | popup | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | popup | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | popup | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | popup | border-radius | 8px | 10px |
| projectMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| projectMenu | popup | position | static | fixed |
| projectMenu | popup | top | auto | 0px |
| projectMenu | popup | box.y | 458 | 456 |
| projectMenu | popup | box.height | 115 | 103 |
| projectMenu | item | height | 32px | 28px |
| projectMenu | item | padding | 6px 8px | 4px 6px |
| projectMenu | item | gap | 8px | 6px |
| projectMenu | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | item | border-radius | 6px | 8px |
| projectMenu | item | box.y | 463 | 461 |
| projectMenu | item | box.height | 32 | 28 |
| projectMenu | itemIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| projectMenu | itemIcon | box.x | 260 | 258 |
| projectMenu | itemIcon | box.y | 471 | 467 |
| projectMenu | separator | font-size | 16px | 14px |
| projectMenu | separator | line-height | 24px | 20px |
| projectMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| projectMenu | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| projectMenu | separator | box.y | 531 | 521 |
| userMenu | popup | value | {"box":{"x":251,"y":550,"width":239,"height":242.5},"name":"labelled by button[dropdown-menu-trigger] \"shadcnm@example.com\"","items":["menuitem div \"Upgrade to Pro\"","menuitem div \"Account\"","menuitem div \"Billing\"","menuitem div \"Notifications\"","menuitem div \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} | {"box":{"x":251,"y":569.5,"width":239,"height":222.5},"name":"labelled by button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","items":["menuitem button \"Upgrade to Pro\"","menuitem button \"Account\"","menuitem button \"Billing\"","menuitem button \"Notifications\"","menuitem button \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} |
| userMenu | popup | display | block | flex |
| userMenu | popup | height | 242.5px | 222.5px |
| userMenu | popup | margin | 0px | 5px 5px 0px 4px |
| userMenu | popup | font-size | 16px | 14px |
| userMenu | popup | line-height | 24px | 20px |
| userMenu | popup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | popup | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | popup | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | popup | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | popup | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| userMenu | popup | position | static | fixed |
| userMenu | popup | top | auto | 0px |
| userMenu | popup | box.y | 550 | 569.5 |
| userMenu | popup | box.height | 242.5 | 222.5 |
| userMenu | label | display | block | flex |
| userMenu | label | padding | 0px | 6px 4px |
| userMenu | label | gap | normal | 8px |
| userMenu | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | label | box.y | 555 | 574.5 |
| userMenu | item | height | 32px | 28px |
| userMenu | item | padding | 6px 8px | 4px 6px |
| userMenu | item | gap | 8px | 6px |
| userMenu | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | item | border-radius | 6px | 8px |
| userMenu | item | box.y | 609.5 | 629 |
| userMenu | item | box.height | 32 | 28 |
| userMenu | itemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| userMenu | itemIcon | box.x | 264 | 262 |
| userMenu | itemIcon | box.y | 617.5 | 635 |
| userMenu | separator | font-size | 16px | 14px |
| userMenu | separator | line-height | 24px | 20px |
| userMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| userMenu | separator | box.y | 604.5 | 624 |

## standalone-desktop-dark

Focus order by name differs. shadcn: button[button] → Build Your Application → input[sidebar-input] → Acme IncEnterprise → Playground → Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → outside the block → wraps to stop 1, button[button]. RemixCN: Toggle Sidebar → Build Your Application → input[sidebar-input] → Acme IncEnterprise → Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings → Settings pages → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → Support → Feedback → AMAlex Morganalex@example.com → outside the block → Toggle Sidebar.

Collapsed focus order by name differs. shadcn: button[button] → Build Your Application → input[sidebar-input] → Acme IncEnterprise → Playground → Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → outside the block → wraps to stop 1, button[button]. RemixCN: Toggle Sidebar → Build Your Application → input[sidebar-input] → outside the block → Toggle Sidebar.

Motion, projectMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["summary[sidebar-menu-action] \"Models pages\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Design Engineering\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Design Engineering\": CSSTransition backgroundColor 44.00273878721865ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-action] \"More for Design Engineering\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"Design Engineering\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, userMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, sectionMotion:

- shadcn: ["button[collapsible-trigger] \"Toggle\": CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["summary[sidebar-menu-action] \"Models pages\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","svg: CSSTransition rotate 200ms ease"]

Motion, reopenMotion:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundTogg\": CSSTransition left 200ms linear"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Platform\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Projects\": CSSTransition visibility 200ms linear","a[sidebar-menu-button] \"Documentation\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["button[button]: CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[button]: CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundTogg\": CSSTransition left 200ms linear"]
- RemixCN: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Platform\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Projects\": CSSTransition visibility 200ms linear"]

Same on both: frameShown, frameWidth, frameInnerWidth, links, sidebarSide, sectionsAtRest, layout, scrolled, hover, linkHover, keyboardFocus, userRowOpen, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | focusOrder | value | ["button[button]","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","body: the browser's own controls","wraps to stop 1, button[button]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\"","summary[sidebar-menu-action] \"Settings pages\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] |
| behavior | toggles | value | [{"tag":"button","expanded":"true","name":"Toggle","box":{"x":223,"y":166,"width":20,"height":20},"rotate":"90deg","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":298,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":334,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":370,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"}] | [{"tag":"summary","expanded":null,"name":"Playground pages","box":{"x":219,"y":164,"width":24,"height":24},"rotate":"none","iconRotate":"90deg","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Models pages","box":{"x":219,"y":296,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Documentation pages","box":{"x":219,"y":332,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Settings pages","box":{"x":219,"y":368,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"}] |
| behavior | searchField | value | {"type":"text","name":"","role":null,"label":"Search","placeholder":"Type to search..."} | {"type":"text","name":"q","role":"search","label":"Search","placeholder":"Type to search..."} |
| behavior | search | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgba(255, 255, 255, 0.04)","color":"rgb(255, 255, 255)","value":"data"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)","color":"rgb(250, 250, 250)","value":"data"} |
| behavior | subFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(250, 250, 250)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(250, 250, 250)"} |
| behavior | sections | value | [{"step":"click Models' toggle","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\"","toggles":[{"tag":"button","expanded":"true","name":"Toggle","box":{"x":223,"y":166,"width":20,"height":20},"rotate":"90deg","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"true","name":"Toggle","box":{"x":223,"y":298,"width":20,"height":20},"rotate":"90deg","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":430,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":466,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"}]},{"step":"Tab from Documentation's link","focus":"button[collapsible-trigger] \"Toggle\""},{"step":"Enter","sections":["Playground open","Models open","Documentation open","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\""},{"step":"Space","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\""},{"step":"click Models' toggle again","sections":["Playground open","Models closed","Documentation closed","Settings closed"]}] | [{"step":"click Models' toggle","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"summary[sidebar-menu-action] \"Models pages\"","toggles":[{"tag":"summary","expanded":null,"name":"Playground pages","box":{"x":219,"y":164,"width":24,"height":24},"rotate":"none","iconRotate":"90deg","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Models pages","box":{"x":219,"y":296,"width":24,"height":24},"rotate":"none","iconRotate":"90deg","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Documentation pages","box":{"x":219,"y":428,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Settings pages","box":{"x":219,"y":464,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"}]},{"step":"Tab from Documentation's link","focus":"summary[sidebar-menu-action] \"Documentation pages\""},{"step":"Enter","sections":["Playground open","Models open","Documentation open","Settings closed"],"focus":"summary[sidebar-menu-action] \"Documentation pages\""},{"step":"Space","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"summary[sidebar-menu-action] \"Documentation pages\""},{"step":"click Models' toggle again","sections":["Playground open","Models closed","Documentation closed","Settings closed"]}] |
| behavior | projectAction | value | {"focused":false,"width":"20px","height":"20px","opacity":"1","background-color":"rgba(0, 0, 0, 0)"} | {"focused":false,"width":"24px","height":"24px","opacity":"1","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | projectActionOpen | value | {"focused":false,"background-color":"rgba(0, 0, 0, 0)","opacity":"1"} | {"focused":false,"background-color":"rgb(38, 38, 38)","opacity":"1"} |
| behavior | projectMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"View Project\"","ArrowDown: div role=menuitem[dropdown-menu-item] \"Share Project\"","End: div role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: div role=menuitem[dropdown-menu-item] \"View Project\"","Escape: button[dropdown-menu-trigger] \"More\", menu closed"] | ["Enter: a role=menuitem[dropdown-menu-link-item] \"View Project\"","ArrowDown: button role=menuitem[dropdown-menu-item] \"Share Project\"","End: button role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: a role=menuitem[dropdown-menu-link-item] \"View Project\"","Escape: button[sidebar-menu-action] \"More for Design Engineering\", menu closed"] |
| behavior | userMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","ArrowDown: div role=menuitem[dropdown-menu-item] \"Account\"","End: div role=menuitem[dropdown-menu-item] \"Log out\"","Home: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[dropdown-menu-trigger] \"shadcnm@example.com\", menu closed"] | ["Enter: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","ArrowDown: button role=menuitem[dropdown-menu-item] \"Account\"","End: button role=menuitem[dropdown-menu-item] \"Log out\"","Home: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[sidebar-menu-button] \"AMAlex Morganalex@example.com\", menu closed"] |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | header | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | bar | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerTrigger | padding | 0px | 4px 0px |
| rest | headerTrigger | gap | 8px | normal |
| rest | headerTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-radius | 8px | 10px |
| rest | headerTrigger | cursor | default | pointer |
| rest | headerTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerTriggerIcon | cursor | default | pointer |
| rest | separator | height | 56px | 16px |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 0 | 20 |
| rest | separator | box.height | 56 | 16 |
| rest | breadcrumb | width | 263px | 247.844px |
| rest | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | breadcrumb | box.width | 263 | 247.84 |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbLink | width | 139px | 134.672px |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbSeparator | display | list-item | flex |
| rest | breadcrumbSeparator | box.x | 222 | 213.67 |
| rest | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | box.x | 246 | 233.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | searchForm | width | 233px | 221px |
| rest | searchForm | margin | 0px 0px 0px 687px | 0px 0px 0px 714.156px |
| rest | searchForm | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | searchForm | box.x | 1031 | 1043 |
| rest | searchForm | box.width | 233 | 221 |
| rest | searchInput | display | inline-block | block |
| rest | searchInput | width | 233px | 221px |
| rest | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| rest | searchInput | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| rest | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-radius | 8px | 10px |
| rest | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| rest | searchInput | box.x | 1031 | 1043 |
| rest | searchInput | box.width | 233 | 221 |
| rest | searchIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | searchIcon | box.x | 1039 | 1051 |
| rest | brand | padding | 8px | 6px 8px |
| rest | brand | text-align | left | start |
| rest | logo | text-align | left | start |
| rest | logoIcon | text-align | left | start |
| rest | logoIcon | icon | 1ba5795a | 109079b9 |
| rest | brandName | text-align | left | start |
| rest | brandPlan | text-align | left | start |
| rest | groupLabel | gap | normal | 8px |
| rest | section | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| rest | section | text-align | left | start |
| rest | sectionIcon | text-align | left | start |
| rest | toggle | width | 20px | 24px |
| rest | toggle | height | 20px | 24px |
| rest | toggle | cursor | default | pointer |
| rest | toggle | text-align | center | start |
| rest | toggle | rotate | 90deg | none |
| rest | toggle | top | 6px | 4px |
| rest | toggle | box.x | 223 | 219 |
| rest | toggle | box.y | 166 | 164 |
| rest | toggle | box.width | 20 | 24 |
| rest | toggle | box.height | 20 | 24 |
| rest | toggleIcon | cursor | default | pointer |
| rest | toggleIcon | text-align | center | start |
| rest | toggleIcon | rotate | none | 90deg |
| rest | toggleIcon | box.x | 225 | 223 |
| rest | sub | box.x | 23 | 22 |
| rest | subItem | box.x | 34 | 33 |
| rest | subLink | padding | 0px 8px | 4px 8px |
| rest | projectAction | width | 20px | 24px |
| rest | projectAction | height | 20px | 24px |
| rest | projectAction | cursor | default | pointer |
| rest | projectAction | top | 6px | 4px |
| rest | projectAction | box.x | 223 | 219 |
| rest | projectAction | box.y | 458 | 456 |
| rest | projectAction | box.width | 20 | 24 |
| rest | projectAction | box.height | 20 | 24 |
| rest | secondary | padding | 8px | 6px 8px |
| rest | secondary | text-align | left | start |
| rest | userRow | padding | 8px | 6px 8px |
| rest | userRow | cursor | default | pointer |
| rest | userRow | text-align | left | start |
| rest | avatar | border-radius | 10px | 9999px |
| rest | avatar | cursor | default | pointer |
| rest | avatar | overflow | hidden | visible |
| rest | avatar | text-align | left | start |
| rest | userName | cursor | default | pointer |
| rest | userName | text-align | left | start |
| rest | userEmail | cursor | default | pointer |
| rest | userEmail | text-align | left | start |
| rest | userChevron | cursor | default | pointer |
| rest | userChevron | text-align | left | start |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | header | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | bar | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | headerTrigger | padding | 0px | 4px 0px |
| collapsed | headerTrigger | gap | 8px | normal |
| collapsed | headerTrigger | background-color | rgba(64, 64, 64, 0.5) | rgba(38, 38, 38, 0.5) |
| collapsed | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-radius | 8px | 10px |
| collapsed | headerTrigger | cursor | default | pointer |
| collapsed | headerTriggerIcon | cursor | default | pointer |
| collapsed | separator | height | 56px | 16px |
| collapsed | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsed | separator | box.y | 0 | 20 |
| collapsed | separator | box.height | 56 | 16 |
| collapsed | breadcrumb | width | 263px | 247.844px |
| collapsed | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | breadcrumb | box.width | 263 | 247.84 |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbLink | width | 139px | 134.672px |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbSeparator | display | list-item | flex |
| collapsed | breadcrumbSeparator | box.x | 222 | 213.67 |
| collapsed | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | box.x | 246 | 233.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | searchForm | width | 233px | 221px |
| collapsed | searchForm | margin | 0px 0px 0px 687px | 0px 0px 0px 714.156px |
| collapsed | searchForm | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | searchForm | box.x | 1031 | 1043 |
| collapsed | searchForm | box.width | 233 | 221 |
| collapsed | searchInput | display | inline-block | block |
| collapsed | searchInput | width | 233px | 221px |
| collapsed | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| collapsed | searchInput | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| collapsed | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-radius | 8px | 10px |
| collapsed | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| collapsed | searchInput | box.x | 1031 | 1043 |
| collapsed | searchInput | box.width | 233 | 221 |
| collapsed | searchIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | searchIcon | box.x | 1039 | 1051 |
| collapsed | brand | padding | 8px | 6px 8px |
| collapsed | brand | text-align | left | start |
| collapsed | logo | text-align | left | start |
| collapsed | logoIcon | text-align | left | start |
| collapsed | logoIcon | icon | 1ba5795a | 109079b9 |
| collapsed | brandName | text-align | left | start |
| collapsed | brandPlan | text-align | left | start |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | section | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| collapsed | section | text-align | left | start |
| collapsed | sectionIcon | text-align | left | start |
| collapsed | toggle | width | 20px | 24px |
| collapsed | toggle | height | 20px | 24px |
| collapsed | toggle | cursor | default | pointer |
| collapsed | toggle | text-align | center | start |
| collapsed | toggle | rotate | 90deg | none |
| collapsed | toggle | top | 6px | 4px |
| collapsed | toggle | box.x | -33 | -37 |
| collapsed | toggle | box.y | 166 | 164 |
| collapsed | toggle | box.width | 20 | 24 |
| collapsed | toggle | box.height | 20 | 24 |
| collapsed | toggleIcon | cursor | default | pointer |
| collapsed | toggleIcon | text-align | center | start |
| collapsed | toggleIcon | rotate | none | 90deg |
| collapsed | toggleIcon | box.x | -31 | -33 |
| collapsed | sub | box.x | -233 | -234 |
| collapsed | subItem | box.x | -222 | -223 |
| collapsed | subLink | padding | 0px 8px | 4px 8px |
| collapsed | projectAction | width | 20px | 24px |
| collapsed | projectAction | height | 20px | 24px |
| collapsed | projectAction | cursor | default | pointer |
| collapsed | projectAction | top | 6px | 4px |
| collapsed | projectAction | box.x | -33 | -37 |
| collapsed | projectAction | box.y | 458 | 456 |
| collapsed | projectAction | box.width | 20 | 24 |
| collapsed | projectAction | box.height | 20 | 24 |
| collapsed | secondary | padding | 8px | 6px 8px |
| collapsed | secondary | text-align | left | start |
| collapsed | userRow | padding | 8px | 6px 8px |
| collapsed | userRow | cursor | default | pointer |
| collapsed | userRow | text-align | left | start |
| collapsed | avatar | border-radius | 10px | 9999px |
| collapsed | avatar | cursor | default | pointer |
| collapsed | avatar | overflow | hidden | visible |
| collapsed | avatar | text-align | left | start |
| collapsed | userName | cursor | default | pointer |
| collapsed | userName | text-align | left | start |
| collapsed | userEmail | cursor | default | pointer |
| collapsed | userEmail | text-align | left | start |
| collapsed | userChevron | cursor | default | pointer |
| collapsed | userChevron | text-align | left | start |
| collapsed | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | focusOrder | value | ["button[button]","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","body: the browser's own controls","wraps to stop 1, button[button]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] |
| projectMenu | popup | value | {"box":{"x":247,"y":458,"width":192,"height":115},"name":"labelled by button[dropdown-menu-trigger] \"More\"","items":["menuitem div \"View Project\"","menuitem div \"Share Project\"","menuitem div \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} | {"box":{"x":247,"y":456,"width":192,"height":103},"name":"Design Engineering","items":["menuitem a \"View Project\"","menuitem button \"Share Project\"","menuitem button \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"Design Engineering\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} |
| projectMenu | triggerBox | value | {"x":223,"y":458,"width":20,"height":20} | {"x":219,"y":456,"width":24,"height":24} |
| projectMenu | popup | display | block | flex |
| projectMenu | popup | height | 115px | 103px |
| projectMenu | popup | margin | 0px | 0px 5px 5px 4px |
| projectMenu | popup | font-size | 16px | 14px |
| projectMenu | popup | line-height | 24px | 20px |
| projectMenu | popup | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | popup | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | popup | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | popup | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | popup | border-radius | 8px | 10px |
| projectMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| projectMenu | popup | position | static | fixed |
| projectMenu | popup | top | auto | 0px |
| projectMenu | popup | box.y | 458 | 456 |
| projectMenu | popup | box.height | 115 | 103 |
| projectMenu | item | height | 32px | 28px |
| projectMenu | item | padding | 6px 8px | 4px 6px |
| projectMenu | item | gap | 8px | 6px |
| projectMenu | item | border-radius | 6px | 8px |
| projectMenu | item | box.y | 463 | 461 |
| projectMenu | item | box.height | 32 | 28 |
| projectMenu | itemIcon | box.x | 260 | 258 |
| projectMenu | itemIcon | box.y | 471 | 467 |
| projectMenu | separator | font-size | 16px | 14px |
| projectMenu | separator | line-height | 24px | 20px |
| projectMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| projectMenu | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| projectMenu | separator | box.y | 531 | 521 |
| userMenu | popup | value | {"box":{"x":251,"y":550,"width":239,"height":242.5},"name":"labelled by button[dropdown-menu-trigger] \"shadcnm@example.com\"","items":["menuitem div \"Upgrade to Pro\"","menuitem div \"Account\"","menuitem div \"Billing\"","menuitem div \"Notifications\"","menuitem div \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} | {"box":{"x":251,"y":569.5,"width":239,"height":222.5},"name":"labelled by button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","items":["menuitem button \"Upgrade to Pro\"","menuitem button \"Account\"","menuitem button \"Billing\"","menuitem button \"Notifications\"","menuitem button \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} |
| userMenu | popup | display | block | flex |
| userMenu | popup | height | 242.5px | 222.5px |
| userMenu | popup | margin | 0px | 5px 5px 0px 4px |
| userMenu | popup | font-size | 16px | 14px |
| userMenu | popup | line-height | 24px | 20px |
| userMenu | popup | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | popup | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | popup | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | popup | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| userMenu | popup | position | static | fixed |
| userMenu | popup | top | auto | 0px |
| userMenu | popup | box.y | 550 | 569.5 |
| userMenu | popup | box.height | 242.5 | 222.5 |
| userMenu | label | display | block | flex |
| userMenu | label | padding | 0px | 6px 4px |
| userMenu | label | gap | normal | 8px |
| userMenu | label | box.y | 555 | 574.5 |
| userMenu | item | height | 32px | 28px |
| userMenu | item | padding | 6px 8px | 4px 6px |
| userMenu | item | gap | 8px | 6px |
| userMenu | item | border-radius | 6px | 8px |
| userMenu | item | box.y | 609.5 | 629 |
| userMenu | item | box.height | 32 | 28 |
| userMenu | itemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| userMenu | itemIcon | box.x | 264 | 262 |
| userMenu | itemIcon | box.y | 617.5 | 635 |
| userMenu | separator | font-size | 16px | 14px |
| userMenu | separator | line-height | 24px | 20px |
| userMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | separator | box.y | 604.5 | 624 |

## standalone-tablet-light

Focus order by name differs. shadcn: button[button] → Build Your Application → input[sidebar-input] → Acme IncEnterprise → Playground → Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → outside the block → wraps to stop 1, button[button]. RemixCN: Toggle Sidebar → Build Your Application → input[sidebar-input] → Acme IncEnterprise → Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings → Settings pages → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → Support → Feedback → AMAlex Morganalex@example.com → outside the block → Toggle Sidebar.

Collapsed focus order by name differs. shadcn: button[button] → Build Your Application → input[sidebar-input] → Acme IncEnterprise → Playground → Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → outside the block → wraps to stop 1, button[button]. RemixCN: Toggle Sidebar → Build Your Application → input[sidebar-input] → outside the block → Toggle Sidebar.

Motion, projectMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["summary[sidebar-menu-action] \"Models pages\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","summary[sidebar-menu-action] \"Models pages\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Design Engineering\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Design Engineering\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-action] \"More for Design Engineering\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Design Engineering\": CSSTransition backgroundColor 68.50091945062776ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Design Engineering\": CSSTransition color 68.50091945062776ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-action] \"More for Design Engineering\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"Design Engineering\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, userMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, sectionMotion:

- shadcn: ["button[collapsible-trigger] \"Toggle\": CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["summary[sidebar-menu-action] \"Models pages\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","summary[sidebar-menu-action] \"Models pages\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","svg: CSSTransition rotate 200ms ease"]

Motion, reopenMotion:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundTogg\": CSSTransition left 200ms linear"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Platform\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Projects\": CSSTransition visibility 200ms linear","a[sidebar-menu-button] \"Documentation\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Documentation\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["button[button]: CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[button]: CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundTogg\": CSSTransition left 200ms linear"]
- RemixCN: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Platform\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Projects\": CSSTransition visibility 200ms linear"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, links, sidebarSide, sectionsAtRest, layout, scrolled, hover, linkHover, keyboardFocus, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | focusOrder | value | ["button[button]","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","body: the browser's own controls","wraps to stop 1, button[button]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\"","summary[sidebar-menu-action] \"Settings pages\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] |
| behavior | toggles | value | [{"tag":"button","expanded":"true","name":"Toggle","box":{"x":223,"y":166,"width":20,"height":20},"rotate":"90deg","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":298,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":334,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":370,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"}] | [{"tag":"summary","expanded":null,"name":"Playground pages","box":{"x":219,"y":164,"width":24,"height":24},"rotate":"none","iconRotate":"90deg","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Models pages","box":{"x":219,"y":296,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Documentation pages","box":{"x":219,"y":332,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Settings pages","box":{"x":219,"y":368,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"}] |
| behavior | searchField | value | {"type":"text","name":"","role":null,"label":"Search","placeholder":"Type to search..."} | {"type":"text","name":"q","role":"search","label":"Search","placeholder":"Type to search..."} |
| behavior | search | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(161, 161, 161)","background-color":"rgb(255, 255, 255)","color":"rgb(0, 0, 0)","value":"data"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)","color":"rgb(10, 10, 10)","value":"data"} |
| behavior | subFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(10, 10, 10)"} |
| behavior | sections | value | [{"step":"click Models' toggle","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\"","toggles":[{"tag":"button","expanded":"true","name":"Toggle","box":{"x":223,"y":166,"width":20,"height":20},"rotate":"90deg","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"true","name":"Toggle","box":{"x":223,"y":298,"width":20,"height":20},"rotate":"90deg","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":430,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":466,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"}]},{"step":"Tab from Documentation's link","focus":"button[collapsible-trigger] \"Toggle\""},{"step":"Enter","sections":["Playground open","Models open","Documentation open","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\""},{"step":"Space","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\""},{"step":"click Models' toggle again","sections":["Playground open","Models closed","Documentation closed","Settings closed"]}] | [{"step":"click Models' toggle","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"summary[sidebar-menu-action] \"Models pages\"","toggles":[{"tag":"summary","expanded":null,"name":"Playground pages","box":{"x":219,"y":164,"width":24,"height":24},"rotate":"none","iconRotate":"90deg","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Models pages","box":{"x":219,"y":296,"width":24,"height":24},"rotate":"none","iconRotate":"90deg","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Documentation pages","box":{"x":219,"y":428,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Settings pages","box":{"x":219,"y":464,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"}]},{"step":"Tab from Documentation's link","focus":"summary[sidebar-menu-action] \"Documentation pages\""},{"step":"Enter","sections":["Playground open","Models open","Documentation open","Settings closed"],"focus":"summary[sidebar-menu-action] \"Documentation pages\""},{"step":"Space","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"summary[sidebar-menu-action] \"Documentation pages\""},{"step":"click Models' toggle again","sections":["Playground open","Models closed","Documentation closed","Settings closed"]}] |
| behavior | projectAction | value | {"focused":false,"width":"20px","height":"20px","opacity":"1","background-color":"rgba(0, 0, 0, 0)"} | {"focused":false,"width":"24px","height":"24px","opacity":"1","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | projectActionOpen | value | {"focused":false,"background-color":"rgba(0, 0, 0, 0)","opacity":"1"} | {"focused":false,"background-color":"rgb(245, 245, 245)","opacity":"1"} |
| behavior | projectMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"View Project\"","ArrowDown: div role=menuitem[dropdown-menu-item] \"Share Project\"","End: div role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: div role=menuitem[dropdown-menu-item] \"View Project\"","Escape: button[dropdown-menu-trigger] \"More\", menu closed"] | ["Enter: a role=menuitem[dropdown-menu-link-item] \"View Project\"","ArrowDown: button role=menuitem[dropdown-menu-item] \"Share Project\"","End: button role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: a role=menuitem[dropdown-menu-link-item] \"View Project\"","Escape: button[sidebar-menu-action] \"More for Design Engineering\", menu closed"] |
| behavior | userRowOpen | value | {"focused":false,"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"focused":false,"background-color":"rgb(245, 245, 245)","color":"rgb(10, 10, 10)"} |
| behavior | userMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","ArrowDown: div role=menuitem[dropdown-menu-item] \"Account\"","End: div role=menuitem[dropdown-menu-item] \"Log out\"","Home: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[dropdown-menu-trigger] \"shadcnm@example.com\", menu closed"] | ["Enter: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","ArrowDown: button role=menuitem[dropdown-menu-item] \"Account\"","End: button role=menuitem[dropdown-menu-item] \"Log out\"","Home: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[sidebar-menu-button] \"AMAlex Morganalex@example.com\", menu closed"] |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | bar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerTrigger | padding | 0px | 4px 0px |
| rest | headerTrigger | gap | 8px | normal |
| rest | headerTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-radius | 8px | 10px |
| rest | headerTrigger | cursor | default | pointer |
| rest | headerTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerTriggerIcon | cursor | default | pointer |
| rest | separator | height | 56px | 16px |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 0 | 20 |
| rest | separator | box.height | 56 | 16 |
| rest | breadcrumb | width | 263px | 247.844px |
| rest | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumb | box.width | 263 | 247.84 |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbLink | width | 139px | 134.672px |
| rest | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbSeparator | display | list-item | flex |
| rest | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparator | box.x | 222 | 213.67 |
| rest | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.x | 246 | 233.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | searchForm | width | 233px | 221px |
| rest | searchForm | margin | 0px 0px 0px 175px | 0px 0px 0px 202.156px |
| rest | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchForm | box.x | 519 | 531 |
| rest | searchForm | box.width | 233 | 221 |
| rest | searchInput | display | inline-block | block |
| rest | searchInput | width | 233px | 221px |
| rest | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| rest | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-radius | 8px | 10px |
| rest | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| rest | searchInput | box.x | 519 | 531 |
| rest | searchInput | box.width | 233 | 221 |
| rest | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchIcon | box.x | 527 | 539 |
| rest | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brand | padding | 8px | 6px 8px |
| rest | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brand | text-align | left | start |
| rest | logo | text-align | left | start |
| rest | logoIcon | text-align | left | start |
| rest | logoIcon | icon | 1ba5795a | 109079b9 |
| rest | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brandName | text-align | left | start |
| rest | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brandPlan | text-align | left | start |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | groupLabel | gap | normal | 8px |
| rest | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| rest | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | section | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| rest | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | section | text-align | left | start |
| rest | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sectionIcon | text-align | left | start |
| rest | toggle | width | 20px | 24px |
| rest | toggle | height | 20px | 24px |
| rest | toggle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | toggle | cursor | default | pointer |
| rest | toggle | text-align | center | start |
| rest | toggle | rotate | 90deg | none |
| rest | toggle | top | 6px | 4px |
| rest | toggle | box.x | 223 | 219 |
| rest | toggle | box.y | 166 | 164 |
| rest | toggle | box.width | 20 | 24 |
| rest | toggle | box.height | 20 | 24 |
| rest | toggleIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | toggleIcon | cursor | default | pointer |
| rest | toggleIcon | text-align | center | start |
| rest | toggleIcon | rotate | none | 90deg |
| rest | toggleIcon | box.x | 225 | 223 |
| rest | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sub | box.x | 23 | 22 |
| rest | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | subItem | box.x | 34 | 33 |
| rest | subLink | padding | 0px 8px | 4px 8px |
| rest | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectAction | width | 20px | 24px |
| rest | projectAction | height | 20px | 24px |
| rest | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectAction | cursor | default | pointer |
| rest | projectAction | top | 6px | 4px |
| rest | projectAction | box.x | 223 | 219 |
| rest | projectAction | box.y | 458 | 456 |
| rest | projectAction | box.width | 20 | 24 |
| rest | projectAction | box.height | 20 | 24 |
| rest | secondary | padding | 8px | 6px 8px |
| rest | secondary | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | secondary | text-align | left | start |
| rest | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userRow | padding | 8px | 6px 8px |
| rest | userRow | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userRow | cursor | default | pointer |
| rest | userRow | text-align | left | start |
| rest | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | avatar | border-radius | 10px | 9999px |
| rest | avatar | cursor | default | pointer |
| rest | avatar | overflow | hidden | visible |
| rest | avatar | text-align | left | start |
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
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | bar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | headerTrigger | padding | 0px | 4px 0px |
| collapsed | headerTrigger | gap | 8px | normal |
| collapsed | headerTrigger | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsed | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-radius | 8px | 10px |
| collapsed | headerTrigger | cursor | default | pointer |
| collapsed | headerTriggerIcon | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsed | headerTriggerIcon | cursor | default | pointer |
| collapsed | separator | height | 56px | 16px |
| collapsed | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsed | separator | box.y | 0 | 20 |
| collapsed | separator | box.height | 56 | 16 |
| collapsed | breadcrumb | width | 263px | 247.844px |
| collapsed | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumb | box.width | 263 | 247.84 |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbLink | width | 139px | 134.672px |
| collapsed | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbSeparator | display | list-item | flex |
| collapsed | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparator | box.x | 222 | 213.67 |
| collapsed | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumbPage | box.x | 246 | 233.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | searchForm | width | 233px | 221px |
| collapsed | searchForm | margin | 0px 0px 0px 175px | 0px 0px 0px 202.156px |
| collapsed | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchForm | box.x | 519 | 531 |
| collapsed | searchForm | box.width | 233 | 221 |
| collapsed | searchInput | display | inline-block | block |
| collapsed | searchInput | width | 233px | 221px |
| collapsed | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| collapsed | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-radius | 8px | 10px |
| collapsed | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| collapsed | searchInput | box.x | 519 | 531 |
| collapsed | searchInput | box.width | 233 | 221 |
| collapsed | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchIcon | box.x | 527 | 539 |
| collapsed | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brand | padding | 8px | 6px 8px |
| collapsed | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brand | text-align | left | start |
| collapsed | logo | text-align | left | start |
| collapsed | logoIcon | text-align | left | start |
| collapsed | logoIcon | icon | 1ba5795a | 109079b9 |
| collapsed | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brandName | text-align | left | start |
| collapsed | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brandPlan | text-align | left | start |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsed | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | section | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| collapsed | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | section | text-align | left | start |
| collapsed | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sectionIcon | text-align | left | start |
| collapsed | toggle | width | 20px | 24px |
| collapsed | toggle | height | 20px | 24px |
| collapsed | toggle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | toggle | cursor | default | pointer |
| collapsed | toggle | text-align | center | start |
| collapsed | toggle | rotate | 90deg | none |
| collapsed | toggle | top | 6px | 4px |
| collapsed | toggle | box.x | -33 | -37 |
| collapsed | toggle | box.y | 166 | 164 |
| collapsed | toggle | box.width | 20 | 24 |
| collapsed | toggle | box.height | 20 | 24 |
| collapsed | toggleIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | toggleIcon | cursor | default | pointer |
| collapsed | toggleIcon | text-align | center | start |
| collapsed | toggleIcon | rotate | none | 90deg |
| collapsed | toggleIcon | box.x | -31 | -33 |
| collapsed | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sub | box.x | -233 | -234 |
| collapsed | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | subItem | box.x | -222 | -223 |
| collapsed | subLink | padding | 0px 8px | 4px 8px |
| collapsed | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectAction | width | 20px | 24px |
| collapsed | projectAction | height | 20px | 24px |
| collapsed | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectAction | cursor | default | pointer |
| collapsed | projectAction | top | 6px | 4px |
| collapsed | projectAction | box.x | -33 | -37 |
| collapsed | projectAction | box.y | 458 | 456 |
| collapsed | projectAction | box.width | 20 | 24 |
| collapsed | projectAction | box.height | 20 | 24 |
| collapsed | secondary | padding | 8px | 6px 8px |
| collapsed | secondary | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | secondary | text-align | left | start |
| collapsed | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userRow | padding | 8px | 6px 8px |
| collapsed | userRow | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userRow | cursor | default | pointer |
| collapsed | userRow | text-align | left | start |
| collapsed | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | avatar | border-radius | 10px | 9999px |
| collapsed | avatar | cursor | default | pointer |
| collapsed | avatar | overflow | hidden | visible |
| collapsed | avatar | text-align | left | start |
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
| collapsed | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | focusOrder | value | ["button[button]","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","body: the browser's own controls","wraps to stop 1, button[button]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] |
| projectMenu | popup | value | {"box":{"x":247,"y":458,"width":192,"height":115},"name":"labelled by button[dropdown-menu-trigger] \"More\"","items":["menuitem div \"View Project\"","menuitem div \"Share Project\"","menuitem div \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} | {"box":{"x":247,"y":456,"width":192,"height":103},"name":"Design Engineering","items":["menuitem a \"View Project\"","menuitem button \"Share Project\"","menuitem button \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"Design Engineering\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} |
| projectMenu | triggerBox | value | {"x":223,"y":458,"width":20,"height":20} | {"x":219,"y":456,"width":24,"height":24} |
| projectMenu | popup | display | block | flex |
| projectMenu | popup | height | 115px | 103px |
| projectMenu | popup | margin | 0px | 0px 5px 5px 4px |
| projectMenu | popup | font-size | 16px | 14px |
| projectMenu | popup | line-height | 24px | 20px |
| projectMenu | popup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | popup | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | popup | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | popup | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | popup | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | popup | border-radius | 8px | 10px |
| projectMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| projectMenu | popup | position | static | fixed |
| projectMenu | popup | top | auto | 0px |
| projectMenu | popup | box.y | 458 | 456 |
| projectMenu | popup | box.height | 115 | 103 |
| projectMenu | item | height | 32px | 28px |
| projectMenu | item | padding | 6px 8px | 4px 6px |
| projectMenu | item | gap | 8px | 6px |
| projectMenu | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | item | border-radius | 6px | 8px |
| projectMenu | item | box.y | 463 | 461 |
| projectMenu | item | box.height | 32 | 28 |
| projectMenu | itemIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| projectMenu | itemIcon | box.x | 260 | 258 |
| projectMenu | itemIcon | box.y | 471 | 467 |
| projectMenu | separator | font-size | 16px | 14px |
| projectMenu | separator | line-height | 24px | 20px |
| projectMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| projectMenu | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| projectMenu | separator | box.y | 531 | 521 |
| userMenu | popup | value | {"box":{"x":251,"y":774,"width":239,"height":242.5},"name":"labelled by button[dropdown-menu-trigger] \"shadcnm@example.com\"","items":["menuitem div \"Upgrade to Pro\"","menuitem div \"Account\"","menuitem div \"Billing\"","menuitem div \"Notifications\"","menuitem div \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} | {"box":{"x":251,"y":793.5,"width":239,"height":222.5},"name":"labelled by button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","items":["menuitem button \"Upgrade to Pro\"","menuitem button \"Account\"","menuitem button \"Billing\"","menuitem button \"Notifications\"","menuitem button \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} |
| userMenu | popup | display | block | flex |
| userMenu | popup | height | 242.5px | 222.5px |
| userMenu | popup | margin | 0px | 5px 5px 0px 4px |
| userMenu | popup | font-size | 16px | 14px |
| userMenu | popup | line-height | 24px | 20px |
| userMenu | popup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | popup | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | popup | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | popup | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | popup | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| userMenu | popup | position | static | fixed |
| userMenu | popup | top | auto | 0px |
| userMenu | popup | box.y | 774 | 793.5 |
| userMenu | popup | box.height | 242.5 | 222.5 |
| userMenu | label | display | block | flex |
| userMenu | label | padding | 0px | 6px 4px |
| userMenu | label | gap | normal | 8px |
| userMenu | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | label | box.y | 779 | 798.5 |
| userMenu | item | height | 32px | 28px |
| userMenu | item | padding | 6px 8px | 4px 6px |
| userMenu | item | gap | 8px | 6px |
| userMenu | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | item | border-radius | 6px | 8px |
| userMenu | item | box.y | 833.5 | 853 |
| userMenu | item | box.height | 32 | 28 |
| userMenu | itemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| userMenu | itemIcon | box.x | 264 | 262 |
| userMenu | itemIcon | box.y | 841.5 | 859 |
| userMenu | separator | font-size | 16px | 14px |
| userMenu | separator | line-height | 24px | 20px |
| userMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| userMenu | separator | box.y | 828.5 | 848 |

## standalone-tablet-dark

Focus order by name differs. shadcn: button[button] → Build Your Application → input[sidebar-input] → Acme IncEnterprise → Playground → Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → outside the block → wraps to stop 1, button[button]. RemixCN: Toggle Sidebar → Build Your Application → input[sidebar-input] → Acme IncEnterprise → Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings → Settings pages → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → Support → Feedback → AMAlex Morganalex@example.com → outside the block → Toggle Sidebar.

Collapsed focus order by name differs. shadcn: button[button] → Build Your Application → input[sidebar-input] → Acme IncEnterprise → Playground → Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → outside the block → wraps to stop 1, button[button]. RemixCN: Toggle Sidebar → Build Your Application → input[sidebar-input] → outside the block → Toggle Sidebar.

Motion, projectMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["summary[sidebar-menu-action] \"Models pages\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Design Engineering\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Design Engineering\": CSSTransition backgroundColor 68.45604454911712ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-action] \"More for Design Engineering\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"Design Engineering\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, userMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, sectionMotion:

- shadcn: ["button[collapsible-trigger] \"Toggle\": CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["summary[sidebar-menu-action] \"Models pages\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","svg: CSSTransition rotate 200ms ease"]

Motion, reopenMotion:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundTogg\": CSSTransition left 200ms linear"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Platform\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Projects\": CSSTransition visibility 200ms linear","a[sidebar-menu-button] \"Documentation\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["button[button]: CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[button]: CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundTogg\": CSSTransition left 200ms linear"]
- RemixCN: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Platform\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Projects\": CSSTransition visibility 200ms linear"]

Same on both: frameShown, frameWidth, frameInnerWidth, links, sidebarSide, sectionsAtRest, layout, scrolled, hover, linkHover, keyboardFocus, userRowOpen, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | focusOrder | value | ["button[button]","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","body: the browser's own controls","wraps to stop 1, button[button]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\"","summary[sidebar-menu-action] \"Settings pages\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] |
| behavior | toggles | value | [{"tag":"button","expanded":"true","name":"Toggle","box":{"x":223,"y":166,"width":20,"height":20},"rotate":"90deg","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":298,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":334,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":370,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"}] | [{"tag":"summary","expanded":null,"name":"Playground pages","box":{"x":219,"y":164,"width":24,"height":24},"rotate":"none","iconRotate":"90deg","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Models pages","box":{"x":219,"y":296,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Documentation pages","box":{"x":219,"y":332,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Settings pages","box":{"x":219,"y":368,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"}] |
| behavior | searchField | value | {"type":"text","name":"","role":null,"label":"Search","placeholder":"Type to search..."} | {"type":"text","name":"q","role":"search","label":"Search","placeholder":"Type to search..."} |
| behavior | search | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgba(255, 255, 255, 0.04)","color":"rgb(255, 255, 255)","value":"data"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)","color":"rgb(250, 250, 250)","value":"data"} |
| behavior | subFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(250, 250, 250)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(250, 250, 250)"} |
| behavior | sections | value | [{"step":"click Models' toggle","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\"","toggles":[{"tag":"button","expanded":"true","name":"Toggle","box":{"x":223,"y":166,"width":20,"height":20},"rotate":"90deg","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"true","name":"Toggle","box":{"x":223,"y":298,"width":20,"height":20},"rotate":"90deg","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":430,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":466,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"}]},{"step":"Tab from Documentation's link","focus":"button[collapsible-trigger] \"Toggle\""},{"step":"Enter","sections":["Playground open","Models open","Documentation open","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\""},{"step":"Space","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\""},{"step":"click Models' toggle again","sections":["Playground open","Models closed","Documentation closed","Settings closed"]}] | [{"step":"click Models' toggle","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"summary[sidebar-menu-action] \"Models pages\"","toggles":[{"tag":"summary","expanded":null,"name":"Playground pages","box":{"x":219,"y":164,"width":24,"height":24},"rotate":"none","iconRotate":"90deg","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Models pages","box":{"x":219,"y":296,"width":24,"height":24},"rotate":"none","iconRotate":"90deg","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Documentation pages","box":{"x":219,"y":428,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Settings pages","box":{"x":219,"y":464,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"}]},{"step":"Tab from Documentation's link","focus":"summary[sidebar-menu-action] \"Documentation pages\""},{"step":"Enter","sections":["Playground open","Models open","Documentation open","Settings closed"],"focus":"summary[sidebar-menu-action] \"Documentation pages\""},{"step":"Space","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"summary[sidebar-menu-action] \"Documentation pages\""},{"step":"click Models' toggle again","sections":["Playground open","Models closed","Documentation closed","Settings closed"]}] |
| behavior | projectAction | value | {"focused":false,"width":"20px","height":"20px","opacity":"1","background-color":"rgba(0, 0, 0, 0)"} | {"focused":false,"width":"24px","height":"24px","opacity":"1","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | projectActionOpen | value | {"focused":false,"background-color":"rgba(0, 0, 0, 0)","opacity":"1"} | {"focused":false,"background-color":"rgb(38, 38, 38)","opacity":"1"} |
| behavior | projectMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"View Project\"","ArrowDown: div role=menuitem[dropdown-menu-item] \"Share Project\"","End: div role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: div role=menuitem[dropdown-menu-item] \"View Project\"","Escape: button[dropdown-menu-trigger] \"More\", menu closed"] | ["Enter: a role=menuitem[dropdown-menu-link-item] \"View Project\"","ArrowDown: button role=menuitem[dropdown-menu-item] \"Share Project\"","End: button role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: a role=menuitem[dropdown-menu-link-item] \"View Project\"","Escape: button[sidebar-menu-action] \"More for Design Engineering\", menu closed"] |
| behavior | userMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","ArrowDown: div role=menuitem[dropdown-menu-item] \"Account\"","End: div role=menuitem[dropdown-menu-item] \"Log out\"","Home: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[dropdown-menu-trigger] \"shadcnm@example.com\", menu closed"] | ["Enter: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","ArrowDown: button role=menuitem[dropdown-menu-item] \"Account\"","End: button role=menuitem[dropdown-menu-item] \"Log out\"","Home: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[sidebar-menu-button] \"AMAlex Morganalex@example.com\", menu closed"] |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | header | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | bar | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerTrigger | padding | 0px | 4px 0px |
| rest | headerTrigger | gap | 8px | normal |
| rest | headerTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-radius | 8px | 10px |
| rest | headerTrigger | cursor | default | pointer |
| rest | headerTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerTriggerIcon | cursor | default | pointer |
| rest | separator | height | 56px | 16px |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 0 | 20 |
| rest | separator | box.height | 56 | 16 |
| rest | breadcrumb | width | 263px | 247.844px |
| rest | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | breadcrumb | box.width | 263 | 247.84 |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbLink | width | 139px | 134.672px |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbSeparator | display | list-item | flex |
| rest | breadcrumbSeparator | box.x | 222 | 213.67 |
| rest | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | box.x | 246 | 233.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | searchForm | width | 233px | 221px |
| rest | searchForm | margin | 0px 0px 0px 175px | 0px 0px 0px 202.156px |
| rest | searchForm | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | searchForm | box.x | 519 | 531 |
| rest | searchForm | box.width | 233 | 221 |
| rest | searchInput | display | inline-block | block |
| rest | searchInput | width | 233px | 221px |
| rest | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| rest | searchInput | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| rest | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-radius | 8px | 10px |
| rest | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| rest | searchInput | box.x | 519 | 531 |
| rest | searchInput | box.width | 233 | 221 |
| rest | searchIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | searchIcon | box.x | 527 | 539 |
| rest | brand | padding | 8px | 6px 8px |
| rest | brand | text-align | left | start |
| rest | logo | text-align | left | start |
| rest | logoIcon | text-align | left | start |
| rest | logoIcon | icon | 1ba5795a | 109079b9 |
| rest | brandName | text-align | left | start |
| rest | brandPlan | text-align | left | start |
| rest | groupLabel | gap | normal | 8px |
| rest | section | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| rest | section | text-align | left | start |
| rest | sectionIcon | text-align | left | start |
| rest | toggle | width | 20px | 24px |
| rest | toggle | height | 20px | 24px |
| rest | toggle | cursor | default | pointer |
| rest | toggle | text-align | center | start |
| rest | toggle | rotate | 90deg | none |
| rest | toggle | top | 6px | 4px |
| rest | toggle | box.x | 223 | 219 |
| rest | toggle | box.y | 166 | 164 |
| rest | toggle | box.width | 20 | 24 |
| rest | toggle | box.height | 20 | 24 |
| rest | toggleIcon | cursor | default | pointer |
| rest | toggleIcon | text-align | center | start |
| rest | toggleIcon | rotate | none | 90deg |
| rest | toggleIcon | box.x | 225 | 223 |
| rest | sub | box.x | 23 | 22 |
| rest | subItem | box.x | 34 | 33 |
| rest | subLink | padding | 0px 8px | 4px 8px |
| rest | projectAction | width | 20px | 24px |
| rest | projectAction | height | 20px | 24px |
| rest | projectAction | cursor | default | pointer |
| rest | projectAction | top | 6px | 4px |
| rest | projectAction | box.x | 223 | 219 |
| rest | projectAction | box.y | 458 | 456 |
| rest | projectAction | box.width | 20 | 24 |
| rest | projectAction | box.height | 20 | 24 |
| rest | secondary | padding | 8px | 6px 8px |
| rest | secondary | text-align | left | start |
| rest | userRow | padding | 8px | 6px 8px |
| rest | userRow | cursor | default | pointer |
| rest | userRow | text-align | left | start |
| rest | avatar | border-radius | 10px | 9999px |
| rest | avatar | cursor | default | pointer |
| rest | avatar | overflow | hidden | visible |
| rest | avatar | text-align | left | start |
| rest | userName | cursor | default | pointer |
| rest | userName | text-align | left | start |
| rest | userEmail | cursor | default | pointer |
| rest | userEmail | text-align | left | start |
| rest | userChevron | cursor | default | pointer |
| rest | userChevron | text-align | left | start |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | header | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | bar | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | headerTrigger | padding | 0px | 4px 0px |
| collapsed | headerTrigger | gap | 8px | normal |
| collapsed | headerTrigger | background-color | rgba(64, 64, 64, 0.5) | rgba(38, 38, 38, 0.5) |
| collapsed | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-radius | 8px | 10px |
| collapsed | headerTrigger | cursor | default | pointer |
| collapsed | headerTriggerIcon | cursor | default | pointer |
| collapsed | separator | height | 56px | 16px |
| collapsed | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsed | separator | box.y | 0 | 20 |
| collapsed | separator | box.height | 56 | 16 |
| collapsed | breadcrumb | width | 263px | 247.844px |
| collapsed | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | breadcrumb | box.width | 263 | 247.84 |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbLink | width | 139px | 134.672px |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbSeparator | display | list-item | flex |
| collapsed | breadcrumbSeparator | box.x | 222 | 213.67 |
| collapsed | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | box.x | 246 | 233.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | searchForm | width | 233px | 221px |
| collapsed | searchForm | margin | 0px 0px 0px 175px | 0px 0px 0px 202.156px |
| collapsed | searchForm | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | searchForm | box.x | 519 | 531 |
| collapsed | searchForm | box.width | 233 | 221 |
| collapsed | searchInput | display | inline-block | block |
| collapsed | searchInput | width | 233px | 221px |
| collapsed | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| collapsed | searchInput | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| collapsed | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-radius | 8px | 10px |
| collapsed | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| collapsed | searchInput | box.x | 519 | 531 |
| collapsed | searchInput | box.width | 233 | 221 |
| collapsed | searchIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | searchIcon | box.x | 527 | 539 |
| collapsed | brand | padding | 8px | 6px 8px |
| collapsed | brand | text-align | left | start |
| collapsed | logo | text-align | left | start |
| collapsed | logoIcon | text-align | left | start |
| collapsed | logoIcon | icon | 1ba5795a | 109079b9 |
| collapsed | brandName | text-align | left | start |
| collapsed | brandPlan | text-align | left | start |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | section | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| collapsed | section | text-align | left | start |
| collapsed | sectionIcon | text-align | left | start |
| collapsed | toggle | width | 20px | 24px |
| collapsed | toggle | height | 20px | 24px |
| collapsed | toggle | cursor | default | pointer |
| collapsed | toggle | text-align | center | start |
| collapsed | toggle | rotate | 90deg | none |
| collapsed | toggle | top | 6px | 4px |
| collapsed | toggle | box.x | -33 | -37 |
| collapsed | toggle | box.y | 166 | 164 |
| collapsed | toggle | box.width | 20 | 24 |
| collapsed | toggle | box.height | 20 | 24 |
| collapsed | toggleIcon | cursor | default | pointer |
| collapsed | toggleIcon | text-align | center | start |
| collapsed | toggleIcon | rotate | none | 90deg |
| collapsed | toggleIcon | box.x | -31 | -33 |
| collapsed | sub | box.x | -233 | -234 |
| collapsed | subItem | box.x | -222 | -223 |
| collapsed | subLink | padding | 0px 8px | 4px 8px |
| collapsed | projectAction | width | 20px | 24px |
| collapsed | projectAction | height | 20px | 24px |
| collapsed | projectAction | cursor | default | pointer |
| collapsed | projectAction | top | 6px | 4px |
| collapsed | projectAction | box.x | -33 | -37 |
| collapsed | projectAction | box.y | 458 | 456 |
| collapsed | projectAction | box.width | 20 | 24 |
| collapsed | projectAction | box.height | 20 | 24 |
| collapsed | secondary | padding | 8px | 6px 8px |
| collapsed | secondary | text-align | left | start |
| collapsed | userRow | padding | 8px | 6px 8px |
| collapsed | userRow | cursor | default | pointer |
| collapsed | userRow | text-align | left | start |
| collapsed | avatar | border-radius | 10px | 9999px |
| collapsed | avatar | cursor | default | pointer |
| collapsed | avatar | overflow | hidden | visible |
| collapsed | avatar | text-align | left | start |
| collapsed | userName | cursor | default | pointer |
| collapsed | userName | text-align | left | start |
| collapsed | userEmail | cursor | default | pointer |
| collapsed | userEmail | text-align | left | start |
| collapsed | userChevron | cursor | default | pointer |
| collapsed | userChevron | text-align | left | start |
| collapsed | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | focusOrder | value | ["button[button]","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","body: the browser's own controls","wraps to stop 1, button[button]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] |
| projectMenu | popup | value | {"box":{"x":247,"y":458,"width":192,"height":115},"name":"labelled by button[dropdown-menu-trigger] \"More\"","items":["menuitem div \"View Project\"","menuitem div \"Share Project\"","menuitem div \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} | {"box":{"x":247,"y":456,"width":192,"height":103},"name":"Design Engineering","items":["menuitem a \"View Project\"","menuitem button \"Share Project\"","menuitem button \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"Design Engineering\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} |
| projectMenu | triggerBox | value | {"x":223,"y":458,"width":20,"height":20} | {"x":219,"y":456,"width":24,"height":24} |
| projectMenu | popup | display | block | flex |
| projectMenu | popup | height | 115px | 103px |
| projectMenu | popup | margin | 0px | 0px 5px 5px 4px |
| projectMenu | popup | font-size | 16px | 14px |
| projectMenu | popup | line-height | 24px | 20px |
| projectMenu | popup | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | popup | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | popup | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | popup | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | popup | border-radius | 8px | 10px |
| projectMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| projectMenu | popup | position | static | fixed |
| projectMenu | popup | top | auto | 0px |
| projectMenu | popup | box.y | 458 | 456 |
| projectMenu | popup | box.height | 115 | 103 |
| projectMenu | item | height | 32px | 28px |
| projectMenu | item | padding | 6px 8px | 4px 6px |
| projectMenu | item | gap | 8px | 6px |
| projectMenu | item | border-radius | 6px | 8px |
| projectMenu | item | box.y | 463 | 461 |
| projectMenu | item | box.height | 32 | 28 |
| projectMenu | itemIcon | box.x | 260 | 258 |
| projectMenu | itemIcon | box.y | 471 | 467 |
| projectMenu | separator | font-size | 16px | 14px |
| projectMenu | separator | line-height | 24px | 20px |
| projectMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| projectMenu | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| projectMenu | separator | box.y | 531 | 521 |
| userMenu | popup | value | {"box":{"x":251,"y":774,"width":239,"height":242.5},"name":"labelled by button[dropdown-menu-trigger] \"shadcnm@example.com\"","items":["menuitem div \"Upgrade to Pro\"","menuitem div \"Account\"","menuitem div \"Billing\"","menuitem div \"Notifications\"","menuitem div \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} | {"box":{"x":251,"y":793.5,"width":239,"height":222.5},"name":"labelled by button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","items":["menuitem button \"Upgrade to Pro\"","menuitem button \"Account\"","menuitem button \"Billing\"","menuitem button \"Notifications\"","menuitem button \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} |
| userMenu | popup | display | block | flex |
| userMenu | popup | height | 242.5px | 222.5px |
| userMenu | popup | margin | 0px | 5px 5px 0px 4px |
| userMenu | popup | font-size | 16px | 14px |
| userMenu | popup | line-height | 24px | 20px |
| userMenu | popup | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | popup | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | popup | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | popup | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| userMenu | popup | position | static | fixed |
| userMenu | popup | top | auto | 0px |
| userMenu | popup | box.y | 774 | 793.5 |
| userMenu | popup | box.height | 242.5 | 222.5 |
| userMenu | label | display | block | flex |
| userMenu | label | padding | 0px | 6px 4px |
| userMenu | label | gap | normal | 8px |
| userMenu | label | box.y | 779 | 798.5 |
| userMenu | item | height | 32px | 28px |
| userMenu | item | padding | 6px 8px | 4px 6px |
| userMenu | item | gap | 8px | 6px |
| userMenu | item | border-radius | 6px | 8px |
| userMenu | item | box.y | 833.5 | 853 |
| userMenu | item | box.height | 32 | 28 |
| userMenu | itemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| userMenu | itemIcon | box.x | 264 | 262 |
| userMenu | itemIcon | box.y | 841.5 | 859 |
| userMenu | separator | font-size | 16px | 14px |
| userMenu | separator | line-height | 24px | 20px |
| userMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | separator | box.y | 828.5 | 848 |

## standalone-phone-light

Focus order by name differs. shadcn: button[button] → input[sidebar-input] → outside the block → wraps to stop 1, button[button]. RemixCN: Toggle Sidebar → input[sidebar-input] → outside the block → Toggle Sidebar.

Drawer focus order by name differs. shadcn: Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → Acme IncEnterprise → Playground → Toggle. RemixCN: Acme IncEnterprise → Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings → Settings pages → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → Support → Feedback → AMAlex Morganalex@example.com → Acme IncEnterprise.

Motion, drawerProjectMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["summary[sidebar-menu-action] \"Models pages\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","summary[sidebar-menu-action] \"Models pages\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-action] \"More for Design Engineering\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-action] \"More for Design Engineering\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"Design Engineering\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerUserMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Acme IncEnterprise\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Acme IncEnterprise\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerCloseMotion:

- shadcn: []
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, links, toggles, layout, scrolled, drawerScrolled, drawerOutsideClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | sidebarSide | value | [] | ["left null null mobile"] |
| behavior | focusOrder | value | ["button[button]","input[sidebar-input]","body: the browser's own controls","wraps to stop 1, button[button]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","input[sidebar-input]","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] |
| behavior | sectionsAtRest | value | [] | ["Playground open","Models closed","Documentation closed","Settings closed"] |
| behavior | searchField | value | {"type":"text","name":"","role":null,"label":"Search","placeholder":"Type to search..."} | {"type":"text","name":"q","role":"search","label":"Search","placeholder":"Type to search..."} |
| behavior | search | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(161, 161, 161)","background-color":"rgb(255, 255, 255)","color":"rgb(0, 0, 0)","value":"data"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)","color":"rgb(10, 10, 10)","value":"data"} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","side":null,"box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"none","border-right":"1px solid rgb(229, 229, 229)","font-size":"16px"},"focus":"button[collapsible-trigger] \"Toggle\"","header":{"x":0,"y":0,"width":390,"height":57}} | {"tag":"dialog","role":null,"modal":null,"name":"c218-title","side":"left","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"none","border-right":"1px solid rgb(229, 229, 229)","font-size":"14px"},"focus":"a[sidebar-menu-button] \"Acme IncEnterprise\"","header":{"x":0,"y":0,"width":390,"height":57}} |
| behavior | drawerFocusOrder | value | ["starts on button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","wraps to stop 1, button[collapsible-trigger] \"Toggle\""] | ["starts on a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\"","summary[sidebar-menu-action] \"Settings pages\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","wraps to stop 1, a[sidebar-menu-button] \"Acme IncEnterprise\""] |
| behavior | drawerSections | value | {"afterClick":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\"","afterSecondClick":["Playground open","Models closed","Documentation closed","Settings closed"]} | {"afterClick":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"summary[sidebar-menu-action] \"Models pages\"","afterSecondClick":["Playground open","Models closed","Documentation closed","Settings closed"]} |
| behavior | drawerProjectMenuEscape | value | {"focus":"button[dropdown-menu-trigger] \"More\"","menuOpen":false,"drawerOpen":true} | {"focus":"button[sidebar-menu-action] \"More for Design Engineering\"","menuOpen":false,"drawerOpen":true} |
| behavior | drawerProjectMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"View Project\", menu open","ArrowDown: div role=menuitem[dropdown-menu-item] \"Share Project\"","End: div role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: div role=menuitem[dropdown-menu-item] \"View Project\"","Escape: button[dropdown-menu-trigger] \"More\", menu closed, drawer open"] | ["Enter: a role=menuitem[dropdown-menu-link-item] \"View Project\", menu open","ArrowDown: button role=menuitem[dropdown-menu-item] \"Share Project\"","End: button role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: a role=menuitem[dropdown-menu-link-item] \"View Project\"","Escape: button[sidebar-menu-action] \"More for Design Engineering\", menu closed, drawer open"] |
| behavior | drawerUserMenuEscape | value | {"focus":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","menuOpen":false,"drawerOpen":true} | {"focus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","menuOpen":false,"drawerOpen":true} |
| behavior | drawerUserMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\", menu open","ArrowDown: div role=menuitem[dropdown-menu-item] \"Account\"","End: div role=menuitem[dropdown-menu-item] \"Log out\"","Home: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[dropdown-menu-trigger] \"shadcnm@example.com\", menu closed, drawer open"] | ["Enter: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\", menu open","ArrowDown: button role=menuitem[dropdown-menu-item] \"Account\"","End: button role=menuitem[dropdown-menu-item] \"Log out\"","Home: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[sidebar-menu-button] \"AMAlex Morganalex@example.com\", menu closed, drawer open"] |
| behavior | drawerClosed | value | false | true |
| behavior | drawerClosedFocus | value | a[sidebar-menu-sub-button] "History" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerOpenBeforeOutside | value | 1 | 0 |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | bar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerTrigger | padding | 0px | 4px 0px |
| rest | headerTrigger | gap | 8px | normal |
| rest | headerTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-radius | 8px | 10px |
| rest | headerTrigger | cursor | default | pointer |
| rest | headerTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerTriggerIcon | cursor | default | pointer |
| rest | separator | height | 56px | 16px |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 0 | 20 |
| rest | separator | box.height | 56 | 16 |
| rest | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchInput | display | inline-block | block |
| rest | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| rest | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-radius | 8px | 10px |
| rest | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| rest | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | bar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | headerTrigger | padding | 0px | 4px 0px |
| drawer | headerTrigger | gap | 8px | normal |
| drawer | headerTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-radius | 8px | 10px |
| drawer | headerTrigger | cursor | default | pointer |
| drawer | headerTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | headerTriggerIcon | cursor | default | pointer |
| drawer | separator | height | 56px | 16px |
| drawer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawer | separator | box.y | 0 | 20 |
| drawer | separator | box.height | 56 | 16 |
| drawer | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchInput | display | inline-block | block |
| drawer | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| drawer | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-radius | 8px | 10px |
| drawer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawer | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebar | gap | 16px | 0px |
| drawer | sidebar | font-size | 16px | 14px |
| drawer | sidebar | line-height | 24px | 20px |
| drawer | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebar | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| drawer | sidebar | overflow | visible | auto |
| drawer | inner | shown | no | yes |
| drawer | sidebarHeader | font-size | 16px | 14px |
| drawer | sidebarHeader | line-height | 24px | 20px |
| drawer | sidebarHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | brand | padding | 8px | 6px 8px |
| drawer | brand | text-align | left | start |
| drawer | logo | text-align | left | start |
| drawer | logoIcon | text-align | left | start |
| drawer | logoIcon | icon | 1ba5795a | 109079b9 |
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
| drawer | menu | font-size | 16px | 14px |
| drawer | menu | line-height | 24px | 20px |
| drawer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menuItem | font-size | 16px | 14px |
| drawer | menuItem | line-height | 24px | 20px |
| drawer | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | section | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| drawer | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | section | text-align | left | start |
| drawer | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sectionIcon | text-align | left | start |
| drawer | toggle | width | 20px | 24px |
| drawer | toggle | height | 20px | 24px |
| drawer | toggle | font-size | 16px | 14px |
| drawer | toggle | line-height | 24px | 20px |
| drawer | toggle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | toggle | cursor | default | pointer |
| drawer | toggle | text-align | center | start |
| drawer | toggle | rotate | 90deg | none |
| drawer | toggle | top | 6px | 4px |
| drawer | toggle | box.x | 255 | 251 |
| drawer | toggle | box.y | 110 | 108 |
| drawer | toggle | box.width | 20 | 24 |
| drawer | toggle | box.height | 20 | 24 |
| drawer | toggleIcon | font-size | 16px | 14px |
| drawer | toggleIcon | line-height | 24px | 20px |
| drawer | toggleIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | toggleIcon | cursor | default | pointer |
| drawer | toggleIcon | text-align | center | start |
| drawer | toggleIcon | rotate | none | 90deg |
| drawer | toggleIcon | box.x | 257 | 255 |
| drawer | sub | font-size | 16px | 14px |
| drawer | sub | line-height | 24px | 20px |
| drawer | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sub | box.x | 23 | 22 |
| drawer | subItem | font-size | 16px | 14px |
| drawer | subItem | line-height | 24px | 20px |
| drawer | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | subItem | box.x | 34 | 33 |
| drawer | subLink | padding | 0px 8px | 4px 8px |
| drawer | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | projectAction | width | 20px | 24px |
| drawer | projectAction | height | 20px | 24px |
| drawer | projectAction | font-size | 16px | 14px |
| drawer | projectAction | line-height | 24px | 20px |
| drawer | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | projectAction | cursor | default | pointer |
| drawer | projectAction | top | 6px | 4px |
| drawer | projectAction | box.x | 255 | 251 |
| drawer | projectAction | box.y | 402 | 400 |
| drawer | projectAction | box.width | 20 | 24 |
| drawer | projectAction | box.height | 20 | 24 |
| drawer | secondary | padding | 8px | 6px 8px |
| drawer | secondary | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | secondary | text-align | left | start |
| drawer | footer | font-size | 16px | 14px |
| drawer | footer | line-height | 24px | 20px |
| drawer | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | userRow | padding | 8px | 6px 8px |
| drawer | userRow | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | userRow | cursor | default | pointer |
| drawer | userRow | text-align | left | start |
| drawer | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | avatar | border-radius | 10px | 9999px |
| drawer | avatar | cursor | default | pointer |
| drawer | avatar | overflow | hidden | visible |
| drawer | avatar | text-align | left | start |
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
| drawer | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | popup | value | {"box":{"x":83,"y":426,"width":192,"height":115},"name":"labelled by button[dropdown-menu-trigger] \"More\"","items":["menuitem div \"View Project\"","menuitem div \"Share Project\"","menuitem div \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} | {"box":{"x":83,"y":428,"width":192,"height":103},"name":"Design Engineering","items":["menuitem a \"View Project\"","menuitem button \"Share Project\"","menuitem button \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"Design Engineering\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} |
| drawerProjectMenu | triggerBox | value | {"x":255,"y":402,"width":20,"height":20} | {"x":251,"y":400,"width":24,"height":24} |
| drawerProjectMenu | popup | display | block | flex |
| drawerProjectMenu | popup | height | 115px | 103px |
| drawerProjectMenu | popup | margin | 0px | 4px 0px 5px 5px |
| drawerProjectMenu | popup | font-size | 16px | 14px |
| drawerProjectMenu | popup | line-height | 24px | 20px |
| drawerProjectMenu | popup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | popup | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | popup | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | popup | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | popup | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | popup | border-radius | 8px | 10px |
| drawerProjectMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerProjectMenu | popup | position | static | fixed |
| drawerProjectMenu | popup | top | auto | 0px |
| drawerProjectMenu | popup | box.y | 426 | 428 |
| drawerProjectMenu | popup | box.height | 115 | 103 |
| drawerProjectMenu | item | height | 32px | 28px |
| drawerProjectMenu | item | padding | 6px 8px | 4px 6px |
| drawerProjectMenu | item | gap | 8px | 6px |
| drawerProjectMenu | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | item | border-radius | 6px | 8px |
| drawerProjectMenu | item | box.y | 431 | 433 |
| drawerProjectMenu | item | box.height | 32 | 28 |
| drawerProjectMenu | itemIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerProjectMenu | itemIcon | box.x | 96 | 94 |
| drawerProjectMenu | separator | font-size | 16px | 14px |
| drawerProjectMenu | separator | line-height | 24px | 20px |
| drawerProjectMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerProjectMenu | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| drawerProjectMenu | separator | box.y | 499 | 493 |
| drawerUserMenu | popup | value | {"box":{"x":8,"y":542,"width":271,"height":242.5},"name":"labelled by button[dropdown-menu-trigger] \"shadcnm@example.com\"","items":["menuitem div \"Upgrade to Pro\"","menuitem div \"Account\"","menuitem div \"Billing\"","menuitem div \"Notifications\"","menuitem div \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} | {"box":{"x":8,"y":561.5,"width":271,"height":222.5},"name":"labelled by button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","items":["menuitem button \"Upgrade to Pro\"","menuitem button \"Account\"","menuitem button \"Billing\"","menuitem button \"Notifications\"","menuitem button \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} |
| drawerUserMenu | popup | display | block | flex |
| drawerUserMenu | popup | height | 242.5px | 222.5px |
| drawerUserMenu | popup | margin | 0px | 5px 0px 4px 5px |
| drawerUserMenu | popup | font-size | 16px | 14px |
| drawerUserMenu | popup | line-height | 24px | 20px |
| drawerUserMenu | popup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | popup | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | popup | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | popup | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | popup | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerUserMenu | popup | position | static | fixed |
| drawerUserMenu | popup | top | auto | 0px |
| drawerUserMenu | popup | box.y | 542 | 561.5 |
| drawerUserMenu | popup | box.height | 242.5 | 222.5 |
| drawerUserMenu | label | display | block | flex |
| drawerUserMenu | label | padding | 0px | 6px 4px |
| drawerUserMenu | label | gap | normal | 8px |
| drawerUserMenu | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | label | box.y | 547 | 566.5 |
| drawerUserMenu | item | height | 32px | 28px |
| drawerUserMenu | item | padding | 6px 8px | 4px 6px |
| drawerUserMenu | item | gap | 8px | 6px |
| drawerUserMenu | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | item | border-radius | 6px | 8px |
| drawerUserMenu | item | box.y | 601.5 | 621 |
| drawerUserMenu | item | box.height | 32 | 28 |
| drawerUserMenu | itemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| drawerUserMenu | itemIcon | box.x | 21 | 19 |
| drawerUserMenu | itemIcon | box.y | 609.5 | 627 |
| drawerUserMenu | separator | font-size | 16px | 14px |
| drawerUserMenu | separator | line-height | 24px | 20px |
| drawerUserMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerUserMenu | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| drawerUserMenu | separator | box.y | 596.5 | 616 |

## standalone-phone-dark

Focus order by name differs. shadcn: button[button] → input[sidebar-input] → outside the block → wraps to stop 1, button[button]. RemixCN: Toggle Sidebar → input[sidebar-input] → outside the block → Toggle Sidebar.

Drawer focus order by name differs. shadcn: Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → Acme IncEnterprise → Playground → Toggle. RemixCN: Acme IncEnterprise → Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings → Settings pages → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → Support → Feedback → AMAlex Morganalex@example.com → Acme IncEnterprise.

Motion, drawerProjectMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["summary[sidebar-menu-action] \"Models pages\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-action] \"More for Design Engineering\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"Design Engineering\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerUserMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Acme IncEnterprise\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerCloseMotion:

- shadcn: []
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, links, toggles, layout, scrolled, drawerScrolled, drawerOutsideClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | sidebarSide | value | [] | ["left null null mobile"] |
| behavior | focusOrder | value | ["button[button]","input[sidebar-input]","body: the browser's own controls","wraps to stop 1, button[button]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","input[sidebar-input]","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] |
| behavior | sectionsAtRest | value | [] | ["Playground open","Models closed","Documentation closed","Settings closed"] |
| behavior | searchField | value | {"type":"text","name":"","role":null,"label":"Search","placeholder":"Type to search..."} | {"type":"text","name":"q","role":"search","label":"Search","placeholder":"Type to search..."} |
| behavior | search | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgba(255, 255, 255, 0.04)","color":"rgb(255, 255, 255)","value":"data"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)","color":"rgb(250, 250, 250)","value":"data"} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","side":null,"box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"none","border-right":"1px solid rgba(245, 255, 255, 0.1)","font-size":"16px"},"focus":"button[collapsible-trigger] \"Toggle\"","header":{"x":0,"y":0,"width":390,"height":57}} | {"tag":"dialog","role":null,"modal":null,"name":"c218-title","side":"left","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"none","border-right":"1px solid rgba(245, 255, 255, 0.1)","font-size":"14px"},"focus":"a[sidebar-menu-button] \"Acme IncEnterprise\"","header":{"x":0,"y":0,"width":390,"height":57}} |
| behavior | drawerFocusOrder | value | ["starts on button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","wraps to stop 1, button[collapsible-trigger] \"Toggle\""] | ["starts on a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\"","summary[sidebar-menu-action] \"Settings pages\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","wraps to stop 1, a[sidebar-menu-button] \"Acme IncEnterprise\""] |
| behavior | drawerSections | value | {"afterClick":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\"","afterSecondClick":["Playground open","Models closed","Documentation closed","Settings closed"]} | {"afterClick":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"summary[sidebar-menu-action] \"Models pages\"","afterSecondClick":["Playground open","Models closed","Documentation closed","Settings closed"]} |
| behavior | drawerProjectMenuEscape | value | {"focus":"button[dropdown-menu-trigger] \"More\"","menuOpen":false,"drawerOpen":true} | {"focus":"button[sidebar-menu-action] \"More for Design Engineering\"","menuOpen":false,"drawerOpen":true} |
| behavior | drawerProjectMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"View Project\", menu open","ArrowDown: div role=menuitem[dropdown-menu-item] \"Share Project\"","End: div role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: div role=menuitem[dropdown-menu-item] \"View Project\"","Escape: button[dropdown-menu-trigger] \"More\", menu closed, drawer open"] | ["Enter: a role=menuitem[dropdown-menu-link-item] \"View Project\", menu open","ArrowDown: button role=menuitem[dropdown-menu-item] \"Share Project\"","End: button role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: a role=menuitem[dropdown-menu-link-item] \"View Project\"","Escape: button[sidebar-menu-action] \"More for Design Engineering\", menu closed, drawer open"] |
| behavior | drawerUserMenuEscape | value | {"focus":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","menuOpen":false,"drawerOpen":true} | {"focus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","menuOpen":false,"drawerOpen":true} |
| behavior | drawerUserMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\", menu open","ArrowDown: div role=menuitem[dropdown-menu-item] \"Account\"","End: div role=menuitem[dropdown-menu-item] \"Log out\"","Home: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[dropdown-menu-trigger] \"shadcnm@example.com\", menu closed, drawer open"] | ["Enter: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\", menu open","ArrowDown: button role=menuitem[dropdown-menu-item] \"Account\"","End: button role=menuitem[dropdown-menu-item] \"Log out\"","Home: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[sidebar-menu-button] \"AMAlex Morganalex@example.com\", menu closed, drawer open"] |
| behavior | drawerClosed | value | false | true |
| behavior | drawerClosedFocus | value | a[sidebar-menu-sub-button] "History" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerOpenBeforeOutside | value | 1 | 0 |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | header | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | bar | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerTrigger | padding | 0px | 4px 0px |
| rest | headerTrigger | gap | 8px | normal |
| rest | headerTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-radius | 8px | 10px |
| rest | headerTrigger | cursor | default | pointer |
| rest | headerTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerTriggerIcon | cursor | default | pointer |
| rest | separator | height | 56px | 16px |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 0 | 20 |
| rest | separator | box.height | 56 | 16 |
| rest | searchForm | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | searchInput | display | inline-block | block |
| rest | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| rest | searchInput | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| rest | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-radius | 8px | 10px |
| rest | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| rest | searchIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | header | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | bar | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | headerTrigger | padding | 0px | 4px 0px |
| drawer | headerTrigger | gap | 8px | normal |
| drawer | headerTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-radius | 8px | 10px |
| drawer | headerTrigger | cursor | default | pointer |
| drawer | headerTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | headerTriggerIcon | cursor | default | pointer |
| drawer | separator | height | 56px | 16px |
| drawer | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawer | separator | box.y | 0 | 20 |
| drawer | separator | box.height | 56 | 16 |
| drawer | searchForm | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | searchInput | display | inline-block | block |
| drawer | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| drawer | searchInput | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| drawer | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-radius | 8px | 10px |
| drawer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawer | searchIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebar | gap | 16px | 0px |
| drawer | sidebar | font-size | 16px | 14px |
| drawer | sidebar | line-height | 24px | 20px |
| drawer | sidebar | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| drawer | sidebar | overflow | visible | auto |
| drawer | inner | shown | no | yes |
| drawer | sidebarHeader | font-size | 16px | 14px |
| drawer | sidebarHeader | line-height | 24px | 20px |
| drawer | brand | padding | 8px | 6px 8px |
| drawer | brand | text-align | left | start |
| drawer | logo | text-align | left | start |
| drawer | logoIcon | text-align | left | start |
| drawer | logoIcon | icon | 1ba5795a | 109079b9 |
| drawer | brandName | text-align | left | start |
| drawer | brandPlan | text-align | left | start |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | groupLabel | gap | normal | 8px |
| drawer | menu | font-size | 16px | 14px |
| drawer | menu | line-height | 24px | 20px |
| drawer | menuItem | font-size | 16px | 14px |
| drawer | menuItem | line-height | 24px | 20px |
| drawer | section | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| drawer | section | text-align | left | start |
| drawer | sectionIcon | text-align | left | start |
| drawer | toggle | width | 20px | 24px |
| drawer | toggle | height | 20px | 24px |
| drawer | toggle | font-size | 16px | 14px |
| drawer | toggle | line-height | 24px | 20px |
| drawer | toggle | cursor | default | pointer |
| drawer | toggle | text-align | center | start |
| drawer | toggle | rotate | 90deg | none |
| drawer | toggle | top | 6px | 4px |
| drawer | toggle | box.x | 255 | 251 |
| drawer | toggle | box.y | 110 | 108 |
| drawer | toggle | box.width | 20 | 24 |
| drawer | toggle | box.height | 20 | 24 |
| drawer | toggleIcon | font-size | 16px | 14px |
| drawer | toggleIcon | line-height | 24px | 20px |
| drawer | toggleIcon | cursor | default | pointer |
| drawer | toggleIcon | text-align | center | start |
| drawer | toggleIcon | rotate | none | 90deg |
| drawer | toggleIcon | box.x | 257 | 255 |
| drawer | sub | font-size | 16px | 14px |
| drawer | sub | line-height | 24px | 20px |
| drawer | sub | box.x | 23 | 22 |
| drawer | subItem | font-size | 16px | 14px |
| drawer | subItem | line-height | 24px | 20px |
| drawer | subItem | box.x | 34 | 33 |
| drawer | subLink | padding | 0px 8px | 4px 8px |
| drawer | projectAction | width | 20px | 24px |
| drawer | projectAction | height | 20px | 24px |
| drawer | projectAction | font-size | 16px | 14px |
| drawer | projectAction | line-height | 24px | 20px |
| drawer | projectAction | cursor | default | pointer |
| drawer | projectAction | top | 6px | 4px |
| drawer | projectAction | box.x | 255 | 251 |
| drawer | projectAction | box.y | 402 | 400 |
| drawer | projectAction | box.width | 20 | 24 |
| drawer | projectAction | box.height | 20 | 24 |
| drawer | secondary | padding | 8px | 6px 8px |
| drawer | secondary | text-align | left | start |
| drawer | footer | font-size | 16px | 14px |
| drawer | footer | line-height | 24px | 20px |
| drawer | userRow | padding | 8px | 6px 8px |
| drawer | userRow | cursor | default | pointer |
| drawer | userRow | text-align | left | start |
| drawer | avatar | border-radius | 10px | 9999px |
| drawer | avatar | cursor | default | pointer |
| drawer | avatar | overflow | hidden | visible |
| drawer | avatar | text-align | left | start |
| drawer | userName | cursor | default | pointer |
| drawer | userName | text-align | left | start |
| drawer | userEmail | cursor | default | pointer |
| drawer | userEmail | text-align | left | start |
| drawer | userChevron | cursor | default | pointer |
| drawer | userChevron | text-align | left | start |
| drawer | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerProjectMenu | popup | value | {"box":{"x":83,"y":426,"width":192,"height":115},"name":"labelled by button[dropdown-menu-trigger] \"More\"","items":["menuitem div \"View Project\"","menuitem div \"Share Project\"","menuitem div \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} | {"box":{"x":83,"y":428,"width":192,"height":103},"name":"Design Engineering","items":["menuitem a \"View Project\"","menuitem button \"Share Project\"","menuitem button \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"Design Engineering\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} |
| drawerProjectMenu | triggerBox | value | {"x":255,"y":402,"width":20,"height":20} | {"x":251,"y":400,"width":24,"height":24} |
| drawerProjectMenu | popup | display | block | flex |
| drawerProjectMenu | popup | height | 115px | 103px |
| drawerProjectMenu | popup | margin | 0px | 4px 0px 5px 5px |
| drawerProjectMenu | popup | font-size | 16px | 14px |
| drawerProjectMenu | popup | line-height | 24px | 20px |
| drawerProjectMenu | popup | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | popup | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | popup | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | popup | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | popup | border-radius | 8px | 10px |
| drawerProjectMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerProjectMenu | popup | position | static | fixed |
| drawerProjectMenu | popup | top | auto | 0px |
| drawerProjectMenu | popup | box.y | 426 | 428 |
| drawerProjectMenu | popup | box.height | 115 | 103 |
| drawerProjectMenu | item | height | 32px | 28px |
| drawerProjectMenu | item | padding | 6px 8px | 4px 6px |
| drawerProjectMenu | item | gap | 8px | 6px |
| drawerProjectMenu | item | border-radius | 6px | 8px |
| drawerProjectMenu | item | box.y | 431 | 433 |
| drawerProjectMenu | item | box.height | 32 | 28 |
| drawerProjectMenu | itemIcon | box.x | 96 | 94 |
| drawerProjectMenu | separator | font-size | 16px | 14px |
| drawerProjectMenu | separator | line-height | 24px | 20px |
| drawerProjectMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerProjectMenu | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerProjectMenu | separator | box.y | 499 | 493 |
| drawerUserMenu | popup | value | {"box":{"x":8,"y":542,"width":271,"height":242.5},"name":"labelled by button[dropdown-menu-trigger] \"shadcnm@example.com\"","items":["menuitem div \"Upgrade to Pro\"","menuitem div \"Account\"","menuitem div \"Billing\"","menuitem div \"Notifications\"","menuitem div \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} | {"box":{"x":8,"y":561.5,"width":271,"height":222.5},"name":"labelled by button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","items":["menuitem button \"Upgrade to Pro\"","menuitem button \"Account\"","menuitem button \"Billing\"","menuitem button \"Notifications\"","menuitem button \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} |
| drawerUserMenu | popup | display | block | flex |
| drawerUserMenu | popup | height | 242.5px | 222.5px |
| drawerUserMenu | popup | margin | 0px | 5px 0px 4px 5px |
| drawerUserMenu | popup | font-size | 16px | 14px |
| drawerUserMenu | popup | line-height | 24px | 20px |
| drawerUserMenu | popup | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | popup | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | popup | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | popup | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerUserMenu | popup | position | static | fixed |
| drawerUserMenu | popup | top | auto | 0px |
| drawerUserMenu | popup | box.y | 542 | 561.5 |
| drawerUserMenu | popup | box.height | 242.5 | 222.5 |
| drawerUserMenu | label | display | block | flex |
| drawerUserMenu | label | padding | 0px | 6px 4px |
| drawerUserMenu | label | gap | normal | 8px |
| drawerUserMenu | label | box.y | 547 | 566.5 |
| drawerUserMenu | item | height | 32px | 28px |
| drawerUserMenu | item | padding | 6px 8px | 4px 6px |
| drawerUserMenu | item | gap | 8px | 6px |
| drawerUserMenu | item | border-radius | 6px | 8px |
| drawerUserMenu | item | box.y | 601.5 | 621 |
| drawerUserMenu | item | box.height | 32 | 28 |
| drawerUserMenu | itemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| drawerUserMenu | itemIcon | box.x | 21 | 19 |
| drawerUserMenu | itemIcon | box.y | 609.5 | 627 |
| drawerUserMenu | separator | font-size | 16px | 14px |
| drawerUserMenu | separator | line-height | 24px | 20px |
| drawerUserMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerUserMenu | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerUserMenu | separator | box.y | 596.5 | 616 |

## gallery-desktop-light

Focus order by name differs. shadcn: button[button] → Build Your Application → input[sidebar-input] → Acme IncEnterprise → Playground → Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → leaves the frame for div role=separator[resizable-handle]. RemixCN: Toggle Sidebar → Build Your Application → input[sidebar-input] → Acme IncEnterprise → Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings → Settings pages → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → Support → Feedback → AMAlex Morganalex@example.com → Width of the Sidebar 16 preview.

Collapsed focus order by name differs. shadcn: button[button] → Build Your Application → input[sidebar-input] → Acme IncEnterprise → Playground → Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → leaves the frame for div role=separator[resizable-handle]. RemixCN: Toggle Sidebar → Build Your Application → input[sidebar-input] → Width of the Sidebar 16 preview.

Motion, projectMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["summary[sidebar-menu-action] \"Models pages\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","summary[sidebar-menu-action] \"Models pages\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Design Engineering\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Design Engineering\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-action] \"More for Design Engineering\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Design Engineering\": CSSTransition backgroundColor 68.54804512216144ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Design Engineering\": CSSTransition color 68.54804512216144ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-action] \"More for Design Engineering\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"Design Engineering\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, userMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"CNshadcnm@example.comUpgrade to ProAccou\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, sectionMotion:

- shadcn: ["button[collapsible-trigger] \"Toggle\": CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["summary[sidebar-menu-action] \"Models pages\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","summary[sidebar-menu-action] \"Models pages\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","svg: CSSTransition rotate 200ms ease"]

Motion, reopenMotion:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundTogg\": CSSTransition left 200ms linear"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Platform\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Projects\": CSSTransition visibility 200ms linear","a[sidebar-menu-button] \"Documentation\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Documentation\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["button[button]: CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[button]: CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundTogg\": CSSTransition left 200ms linear"]
- RemixCN: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Platform\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Projects\": CSSTransition visibility 200ms linear"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, links, sidebarSide, sectionsAtRest, layout, hover, linkHover, keyboardFocus, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | focusOrder | value | ["button[button]","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","leaves the frame for div role=separator[resizable-handle]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\"","summary[sidebar-menu-action] \"Settings pages\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","leaves the frame for div role=separator[resizable-handle] \"Width of the Sidebar 16 preview\""] |
| behavior | toggles | value | [{"tag":"button","expanded":"true","name":"Toggle","box":{"x":223,"y":166,"width":20,"height":20},"rotate":"90deg","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":298,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":334,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":370,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"}] | [{"tag":"summary","expanded":null,"name":"Playground pages","box":{"x":219,"y":164,"width":24,"height":24},"rotate":"none","iconRotate":"90deg","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Models pages","box":{"x":219,"y":296,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Documentation pages","box":{"x":219,"y":332,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Settings pages","box":{"x":219,"y":368,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"}] |
| behavior | searchField | value | {"type":"text","name":"","role":null,"label":"Search","placeholder":"Type to search..."} | {"type":"text","name":"q","role":"search","label":"Search","placeholder":"Type to search..."} |
| behavior | search | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(161, 161, 161)","background-color":"rgb(255, 255, 255)","color":"rgb(0, 0, 0)","value":"data"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)","color":"rgb(10, 10, 10)","value":"data"} |
| behavior | scrolled | value | {"input":"mouse wheel over the page, 240px a turn","before":{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}},"turns":[{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}},{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}},{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}},{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}}],"galleryPage":16654} | {"input":"mouse wheel over the page, 240px a turn","before":{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}},"turns":[{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}},{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}},{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}},{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}}],"galleryPage":17350} |
| behavior | subFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(10, 10, 10)"} |
| behavior | sections | value | [{"step":"click Models' toggle","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\"","toggles":[{"tag":"button","expanded":"true","name":"Toggle","box":{"x":223,"y":166,"width":20,"height":20},"rotate":"90deg","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"true","name":"Toggle","box":{"x":223,"y":298,"width":20,"height":20},"rotate":"90deg","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":430,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":466,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"}]},{"step":"Tab from Documentation's link","focus":"button[collapsible-trigger] \"Toggle\""},{"step":"Enter","sections":["Playground open","Models open","Documentation open","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\""},{"step":"Space","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\""},{"step":"click Models' toggle again","sections":["Playground open","Models closed","Documentation closed","Settings closed"]}] | [{"step":"click Models' toggle","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"summary[sidebar-menu-action] \"Models pages\"","toggles":[{"tag":"summary","expanded":null,"name":"Playground pages","box":{"x":219,"y":164,"width":24,"height":24},"rotate":"none","iconRotate":"90deg","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Models pages","box":{"x":219,"y":296,"width":24,"height":24},"rotate":"none","iconRotate":"90deg","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Documentation pages","box":{"x":219,"y":428,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Settings pages","box":{"x":219,"y":464,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"}]},{"step":"Tab from Documentation's link","focus":"summary[sidebar-menu-action] \"Documentation pages\""},{"step":"Enter","sections":["Playground open","Models open","Documentation open","Settings closed"],"focus":"summary[sidebar-menu-action] \"Documentation pages\""},{"step":"Space","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"summary[sidebar-menu-action] \"Documentation pages\""},{"step":"click Models' toggle again","sections":["Playground open","Models closed","Documentation closed","Settings closed"]}] |
| behavior | projectAction | value | {"focused":false,"width":"20px","height":"20px","opacity":"1","background-color":"rgba(0, 0, 0, 0)"} | {"focused":false,"width":"24px","height":"24px","opacity":"1","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | projectActionOpen | value | {"focused":false,"background-color":"rgba(0, 0, 0, 0)","opacity":"1"} | {"focused":false,"background-color":"rgb(245, 245, 245)","opacity":"1"} |
| behavior | projectMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"View Project\"","ArrowDown: div role=menuitem[dropdown-menu-item] \"Share Project\"","End: div role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: div role=menuitem[dropdown-menu-item] \"View Project\"","Escape: button[dropdown-menu-trigger] \"More\", menu closed"] | ["Enter: a role=menuitem[dropdown-menu-link-item] \"View Project\"","ArrowDown: button role=menuitem[dropdown-menu-item] \"Share Project\"","End: button role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: a role=menuitem[dropdown-menu-link-item] \"View Project\"","Escape: button[sidebar-menu-action] \"More for Design Engineering\", menu closed"] |
| behavior | userRowOpen | value | {"focused":false,"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"focused":false,"background-color":"rgb(245, 245, 245)","color":"rgb(10, 10, 10)"} |
| behavior | userMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","ArrowDown: div role=menuitem[dropdown-menu-item] \"Account\"","End: div role=menuitem[dropdown-menu-item] \"Log out\"","Home: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[dropdown-menu-trigger] \"shadcnm@example.com\", menu closed"] | ["Enter: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","ArrowDown: button role=menuitem[dropdown-menu-item] \"Account\"","End: button role=menuitem[dropdown-menu-item] \"Log out\"","Home: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[sidebar-menu-button] \"AMAlex Morganalex@example.com\", menu closed"] |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | bar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerTrigger | padding | 0px | 4px 0px |
| rest | headerTrigger | gap | 8px | normal |
| rest | headerTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-radius | 8px | 10px |
| rest | headerTrigger | cursor | default | pointer |
| rest | headerTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerTriggerIcon | cursor | default | pointer |
| rest | separator | height | 56px | 16px |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 0 | 20 |
| rest | separator | box.height | 56 | 16 |
| rest | breadcrumb | width | 263px | 247.844px |
| rest | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumb | box.width | 263 | 247.84 |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbLink | width | 139px | 134.672px |
| rest | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbSeparator | display | list-item | flex |
| rest | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparator | box.x | 222 | 213.67 |
| rest | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.x | 246 | 233.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | searchForm | width | 233px | 221px |
| rest | searchForm | margin | 0px 0px 0px 593px | 0px 0px 0px 620.156px |
| rest | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchForm | box.x | 937 | 949 |
| rest | searchForm | box.width | 233 | 221 |
| rest | searchInput | display | inline-block | block |
| rest | searchInput | width | 233px | 221px |
| rest | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| rest | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-radius | 8px | 10px |
| rest | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| rest | searchInput | box.x | 937 | 949 |
| rest | searchInput | box.width | 233 | 221 |
| rest | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchIcon | box.x | 945 | 957 |
| rest | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brand | padding | 8px | 6px 8px |
| rest | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brand | text-align | left | start |
| rest | logo | text-align | left | start |
| rest | logoIcon | text-align | left | start |
| rest | logoIcon | icon | 1ba5795a | 109079b9 |
| rest | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brandName | text-align | left | start |
| rest | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | brandPlan | text-align | left | start |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | groupLabel | gap | normal | 8px |
| rest | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| rest | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | section | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| rest | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | section | text-align | left | start |
| rest | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sectionIcon | text-align | left | start |
| rest | toggle | width | 20px | 24px |
| rest | toggle | height | 20px | 24px |
| rest | toggle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | toggle | cursor | default | pointer |
| rest | toggle | text-align | center | start |
| rest | toggle | rotate | 90deg | none |
| rest | toggle | top | 6px | 4px |
| rest | toggle | box.x | 223 | 219 |
| rest | toggle | box.y | 166 | 164 |
| rest | toggle | box.width | 20 | 24 |
| rest | toggle | box.height | 20 | 24 |
| rest | toggleIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | toggleIcon | cursor | default | pointer |
| rest | toggleIcon | text-align | center | start |
| rest | toggleIcon | rotate | none | 90deg |
| rest | toggleIcon | box.x | 225 | 223 |
| rest | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sub | box.x | 23 | 22 |
| rest | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | subItem | box.x | 34 | 33 |
| rest | subLink | padding | 0px 8px | 4px 8px |
| rest | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectAction | width | 20px | 24px |
| rest | projectAction | height | 20px | 24px |
| rest | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | projectAction | cursor | default | pointer |
| rest | projectAction | top | 6px | 4px |
| rest | projectAction | box.x | 223 | 219 |
| rest | projectAction | box.y | 458 | 456 |
| rest | projectAction | box.width | 20 | 24 |
| rest | projectAction | box.height | 20 | 24 |
| rest | secondary | padding | 8px | 6px 8px |
| rest | secondary | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | secondary | text-align | left | start |
| rest | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userRow | padding | 8px | 6px 8px |
| rest | userRow | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userRow | cursor | default | pointer |
| rest | userRow | text-align | left | start |
| rest | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | avatar | border-radius | 10px | 9999px |
| rest | avatar | cursor | default | pointer |
| rest | avatar | overflow | hidden | visible |
| rest | avatar | text-align | left | start |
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
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | bar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | headerTrigger | padding | 0px | 4px 0px |
| collapsed | headerTrigger | gap | 8px | normal |
| collapsed | headerTrigger | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsed | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-radius | 8px | 10px |
| collapsed | headerTrigger | cursor | default | pointer |
| collapsed | headerTriggerIcon | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| collapsed | headerTriggerIcon | cursor | default | pointer |
| collapsed | separator | height | 56px | 16px |
| collapsed | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsed | separator | box.y | 0 | 20 |
| collapsed | separator | box.height | 56 | 16 |
| collapsed | breadcrumb | width | 263px | 247.844px |
| collapsed | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumb | box.width | 263 | 247.84 |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbLink | width | 139px | 134.672px |
| collapsed | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbSeparator | display | list-item | flex |
| collapsed | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparator | box.x | 222 | 213.67 |
| collapsed | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumbPage | box.x | 246 | 233.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | searchForm | width | 233px | 221px |
| collapsed | searchForm | margin | 0px 0px 0px 593px | 0px 0px 0px 620.156px |
| collapsed | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchForm | box.x | 937 | 949 |
| collapsed | searchForm | box.width | 233 | 221 |
| collapsed | searchInput | display | inline-block | block |
| collapsed | searchInput | width | 233px | 221px |
| collapsed | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| collapsed | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-radius | 8px | 10px |
| collapsed | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| collapsed | searchInput | box.x | 937 | 949 |
| collapsed | searchInput | box.width | 233 | 221 |
| collapsed | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchIcon | box.x | 945 | 957 |
| collapsed | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brand | padding | 8px | 6px 8px |
| collapsed | brand | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brand | text-align | left | start |
| collapsed | logo | text-align | left | start |
| collapsed | logoIcon | text-align | left | start |
| collapsed | logoIcon | icon | 1ba5795a | 109079b9 |
| collapsed | brandName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brandName | text-align | left | start |
| collapsed | brandPlan | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | brandPlan | text-align | left | start |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsed | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | section | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| collapsed | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | section | text-align | left | start |
| collapsed | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sectionIcon | text-align | left | start |
| collapsed | toggle | width | 20px | 24px |
| collapsed | toggle | height | 20px | 24px |
| collapsed | toggle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | toggle | cursor | default | pointer |
| collapsed | toggle | text-align | center | start |
| collapsed | toggle | rotate | 90deg | none |
| collapsed | toggle | top | 6px | 4px |
| collapsed | toggle | box.x | -33 | -37 |
| collapsed | toggle | box.y | 166 | 164 |
| collapsed | toggle | box.width | 20 | 24 |
| collapsed | toggle | box.height | 20 | 24 |
| collapsed | toggleIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | toggleIcon | cursor | default | pointer |
| collapsed | toggleIcon | text-align | center | start |
| collapsed | toggleIcon | rotate | none | 90deg |
| collapsed | toggleIcon | box.x | -31 | -33 |
| collapsed | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sub | box.x | -233 | -234 |
| collapsed | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | subItem | box.x | -222 | -223 |
| collapsed | subLink | padding | 0px 8px | 4px 8px |
| collapsed | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectAction | width | 20px | 24px |
| collapsed | projectAction | height | 20px | 24px |
| collapsed | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | projectAction | cursor | default | pointer |
| collapsed | projectAction | top | 6px | 4px |
| collapsed | projectAction | box.x | -33 | -37 |
| collapsed | projectAction | box.y | 458 | 456 |
| collapsed | projectAction | box.width | 20 | 24 |
| collapsed | projectAction | box.height | 20 | 24 |
| collapsed | secondary | padding | 8px | 6px 8px |
| collapsed | secondary | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | secondary | text-align | left | start |
| collapsed | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userRow | padding | 8px | 6px 8px |
| collapsed | userRow | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userRow | cursor | default | pointer |
| collapsed | userRow | text-align | left | start |
| collapsed | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | avatar | border-radius | 10px | 9999px |
| collapsed | avatar | cursor | default | pointer |
| collapsed | avatar | overflow | hidden | visible |
| collapsed | avatar | text-align | left | start |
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
| collapsed | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | focusOrder | value | ["button[button]","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","leaves the frame for div role=separator[resizable-handle]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","leaves the frame for div role=separator[resizable-handle] \"Width of the Sidebar 16 preview\""] |
| projectMenu | popup | value | {"box":{"x":247,"y":458,"width":192,"height":115},"name":"labelled by button[dropdown-menu-trigger] \"More\"","items":["menuitem div \"View Project\"","menuitem div \"Share Project\"","menuitem div \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} | {"box":{"x":247,"y":456,"width":192,"height":103},"name":"Design Engineering","items":["menuitem a \"View Project\"","menuitem button \"Share Project\"","menuitem button \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"Design Engineering\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} |
| projectMenu | triggerBox | value | {"x":223,"y":458,"width":20,"height":20} | {"x":219,"y":456,"width":24,"height":24} |
| projectMenu | popup | display | block | flex |
| projectMenu | popup | height | 115px | 103px |
| projectMenu | popup | margin | 0px | 0px 5px 5px 4px |
| projectMenu | popup | font-size | 16px | 14px |
| projectMenu | popup | line-height | 24px | 20px |
| projectMenu | popup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | popup | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | popup | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | popup | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | popup | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| projectMenu | popup | border-radius | 8px | 10px |
| projectMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| projectMenu | popup | position | static | fixed |
| projectMenu | popup | top | auto | 0px |
| projectMenu | popup | box.y | 458 | 456 |
| projectMenu | popup | box.height | 115 | 103 |
| projectMenu | item | height | 32px | 28px |
| projectMenu | item | padding | 6px 8px | 4px 6px |
| projectMenu | item | gap | 8px | 6px |
| projectMenu | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | item | border-radius | 6px | 8px |
| projectMenu | item | box.y | 463 | 461 |
| projectMenu | item | box.height | 32 | 28 |
| projectMenu | itemIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| projectMenu | itemIcon | box.x | 260 | 258 |
| projectMenu | itemIcon | box.y | 471 | 467 |
| projectMenu | separator | font-size | 16px | 14px |
| projectMenu | separator | line-height | 24px | 20px |
| projectMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| projectMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| projectMenu | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| projectMenu | separator | box.y | 531 | 521 |
| userMenu | popup | value | {"box":{"x":251,"y":680,"width":239,"height":242.5},"name":"labelled by button[dropdown-menu-trigger] \"shadcnm@example.com\"","items":["menuitem div \"Upgrade to Pro\"","menuitem div \"Account\"","menuitem div \"Billing\"","menuitem div \"Notifications\"","menuitem div \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} | {"box":{"x":251,"y":699.5,"width":239,"height":222.5},"name":"labelled by button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","items":["menuitem button \"Upgrade to Pro\"","menuitem button \"Account\"","menuitem button \"Billing\"","menuitem button \"Notifications\"","menuitem button \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} |
| userMenu | popup | display | block | flex |
| userMenu | popup | height | 242.5px | 222.5px |
| userMenu | popup | margin | 0px | 5px 5px 0px 4px |
| userMenu | popup | font-size | 16px | 14px |
| userMenu | popup | line-height | 24px | 20px |
| userMenu | popup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | popup | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | popup | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | popup | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | popup | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| userMenu | popup | position | static | fixed |
| userMenu | popup | top | auto | 0px |
| userMenu | popup | box.y | 680 | 699.5 |
| userMenu | popup | box.height | 242.5 | 222.5 |
| userMenu | label | display | block | flex |
| userMenu | label | padding | 0px | 6px 4px |
| userMenu | label | gap | normal | 8px |
| userMenu | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | label | box.y | 685 | 704.5 |
| userMenu | item | height | 32px | 28px |
| userMenu | item | padding | 6px 8px | 4px 6px |
| userMenu | item | gap | 8px | 6px |
| userMenu | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | item | border-radius | 6px | 8px |
| userMenu | item | box.y | 739.5 | 759 |
| userMenu | item | box.height | 32 | 28 |
| userMenu | itemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| userMenu | itemIcon | box.x | 264 | 262 |
| userMenu | itemIcon | box.y | 747.5 | 765 |
| userMenu | separator | font-size | 16px | 14px |
| userMenu | separator | line-height | 24px | 20px |
| userMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| userMenu | separator | box.y | 734.5 | 754 |

## gallery-desktop-dark

Focus order by name differs. shadcn: button[button] → Build Your Application → input[sidebar-input] → Acme IncEnterprise → Playground → Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → leaves the frame for div role=separator[resizable-handle]. RemixCN: Toggle Sidebar → Build Your Application → input[sidebar-input] → Acme IncEnterprise → Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings → Settings pages → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → Support → Feedback → AMAlex Morganalex@example.com → Width of the Sidebar 16 preview.

Collapsed focus order by name differs. shadcn: button[button] → Build Your Application → input[sidebar-input] → Acme IncEnterprise → Playground → Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → leaves the frame for div role=separator[resizable-handle]. RemixCN: Toggle Sidebar → Build Your Application → input[sidebar-input] → Width of the Sidebar 16 preview.

Motion, projectMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["summary[sidebar-menu-action] \"Models pages\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Design Engineering\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Design Engineering\": CSSTransition backgroundColor 68.5423008058894ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-action] \"More for Design Engineering\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"Design Engineering\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, userMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"CNshadcnm@example.comUpgrade to ProAccou\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, sectionMotion:

- shadcn: ["button[collapsible-trigger] \"Toggle\": CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["summary[sidebar-menu-action] \"Models pages\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","svg: CSSTransition rotate 200ms ease"]

Motion, reopenMotion:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundTogg\": CSSTransition left 200ms linear"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Platform\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Projects\": CSSTransition visibility 200ms linear","a[sidebar-menu-button] \"Documentation\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["button[button]: CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[button]: CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundTogg\": CSSTransition left 200ms linear"]
- RemixCN: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Acme IncEnterprisePlatformPlaygroundPlay\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Platform\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Projects\": CSSTransition visibility 200ms linear"]

Same on both: frameShown, frameWidth, frameInnerWidth, links, sidebarSide, sectionsAtRest, layout, hover, linkHover, keyboardFocus, userRowOpen, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | focusOrder | value | ["button[button]","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","leaves the frame for div role=separator[resizable-handle]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\"","summary[sidebar-menu-action] \"Settings pages\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","leaves the frame for div role=separator[resizable-handle] \"Width of the Sidebar 16 preview\""] |
| behavior | toggles | value | [{"tag":"button","expanded":"true","name":"Toggle","box":{"x":223,"y":166,"width":20,"height":20},"rotate":"90deg","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":298,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":334,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":370,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"}] | [{"tag":"summary","expanded":null,"name":"Playground pages","box":{"x":219,"y":164,"width":24,"height":24},"rotate":"none","iconRotate":"90deg","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Models pages","box":{"x":219,"y":296,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Documentation pages","box":{"x":219,"y":332,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Settings pages","box":{"x":219,"y":368,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"}] |
| behavior | searchField | value | {"type":"text","name":"","role":null,"label":"Search","placeholder":"Type to search..."} | {"type":"text","name":"q","role":"search","label":"Search","placeholder":"Type to search..."} |
| behavior | search | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgba(255, 255, 255, 0.04)","color":"rgb(255, 255, 255)","value":"data"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)","color":"rgb(250, 250, 250)","value":"data"} |
| behavior | scrolled | value | {"input":"mouse wheel over the page, 240px a turn","before":{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}},"turns":[{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}},{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}},{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}},{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}}],"galleryPage":16654} | {"input":"mouse wheel over the page, 240px a turn","before":{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}},"turns":[{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}},{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}},{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}},{"page":0,"pageMax":0,"header":{"x":0,"y":0,"width":1186,"height":57},"headerPosition":"sticky","sidebar":{"x":0,"y":56,"width":256,"height":874},"panel":{"x":272,"y":251.38,"width":898,"height":662.63}}],"galleryPage":17350} |
| behavior | subFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(250, 250, 250)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(250, 250, 250)"} |
| behavior | sections | value | [{"step":"click Models' toggle","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\"","toggles":[{"tag":"button","expanded":"true","name":"Toggle","box":{"x":223,"y":166,"width":20,"height":20},"rotate":"90deg","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"true","name":"Toggle","box":{"x":223,"y":298,"width":20,"height":20},"rotate":"90deg","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":430,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"},{"tag":"button","expanded":"false","name":"Toggle","box":{"x":223,"y":466,"width":20,"height":20},"rotate":"none","iconRotate":"none","cursor":"default"}]},{"step":"Tab from Documentation's link","focus":"button[collapsible-trigger] \"Toggle\""},{"step":"Enter","sections":["Playground open","Models open","Documentation open","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\""},{"step":"Space","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\""},{"step":"click Models' toggle again","sections":["Playground open","Models closed","Documentation closed","Settings closed"]}] | [{"step":"click Models' toggle","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"summary[sidebar-menu-action] \"Models pages\"","toggles":[{"tag":"summary","expanded":null,"name":"Playground pages","box":{"x":219,"y":164,"width":24,"height":24},"rotate":"none","iconRotate":"90deg","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Models pages","box":{"x":219,"y":296,"width":24,"height":24},"rotate":"none","iconRotate":"90deg","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Documentation pages","box":{"x":219,"y":428,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"},{"tag":"summary","expanded":null,"name":"Settings pages","box":{"x":219,"y":464,"width":24,"height":24},"rotate":"none","iconRotate":"none","cursor":"pointer"}]},{"step":"Tab from Documentation's link","focus":"summary[sidebar-menu-action] \"Documentation pages\""},{"step":"Enter","sections":["Playground open","Models open","Documentation open","Settings closed"],"focus":"summary[sidebar-menu-action] \"Documentation pages\""},{"step":"Space","sections":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"summary[sidebar-menu-action] \"Documentation pages\""},{"step":"click Models' toggle again","sections":["Playground open","Models closed","Documentation closed","Settings closed"]}] |
| behavior | projectAction | value | {"focused":false,"width":"20px","height":"20px","opacity":"1","background-color":"rgba(0, 0, 0, 0)"} | {"focused":false,"width":"24px","height":"24px","opacity":"1","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | projectActionOpen | value | {"focused":false,"background-color":"rgba(0, 0, 0, 0)","opacity":"1"} | {"focused":false,"background-color":"rgb(38, 38, 38)","opacity":"1"} |
| behavior | projectMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"View Project\"","ArrowDown: div role=menuitem[dropdown-menu-item] \"Share Project\"","End: div role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: div role=menuitem[dropdown-menu-item] \"View Project\"","Escape: button[dropdown-menu-trigger] \"More\", menu closed"] | ["Enter: a role=menuitem[dropdown-menu-link-item] \"View Project\"","ArrowDown: button role=menuitem[dropdown-menu-item] \"Share Project\"","End: button role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: a role=menuitem[dropdown-menu-link-item] \"View Project\"","Escape: button[sidebar-menu-action] \"More for Design Engineering\", menu closed"] |
| behavior | userMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","ArrowDown: div role=menuitem[dropdown-menu-item] \"Account\"","End: div role=menuitem[dropdown-menu-item] \"Log out\"","Home: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[dropdown-menu-trigger] \"shadcnm@example.com\", menu closed"] | ["Enter: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","ArrowDown: button role=menuitem[dropdown-menu-item] \"Account\"","End: button role=menuitem[dropdown-menu-item] \"Log out\"","Home: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[sidebar-menu-button] \"AMAlex Morganalex@example.com\", menu closed"] |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | header | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | bar | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerTrigger | padding | 0px | 4px 0px |
| rest | headerTrigger | gap | 8px | normal |
| rest | headerTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-radius | 8px | 10px |
| rest | headerTrigger | cursor | default | pointer |
| rest | headerTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerTriggerIcon | cursor | default | pointer |
| rest | separator | height | 56px | 16px |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 0 | 20 |
| rest | separator | box.height | 56 | 16 |
| rest | breadcrumb | width | 263px | 247.844px |
| rest | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | breadcrumb | box.width | 263 | 247.84 |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbLink | width | 139px | 134.672px |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbSeparator | display | list-item | flex |
| rest | breadcrumbSeparator | box.x | 222 | 213.67 |
| rest | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | box.x | 246 | 233.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | searchForm | width | 233px | 221px |
| rest | searchForm | margin | 0px 0px 0px 593px | 0px 0px 0px 620.156px |
| rest | searchForm | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | searchForm | box.x | 937 | 949 |
| rest | searchForm | box.width | 233 | 221 |
| rest | searchInput | display | inline-block | block |
| rest | searchInput | width | 233px | 221px |
| rest | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| rest | searchInput | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| rest | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-radius | 8px | 10px |
| rest | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| rest | searchInput | box.x | 937 | 949 |
| rest | searchInput | box.width | 233 | 221 |
| rest | searchIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | searchIcon | box.x | 945 | 957 |
| rest | brand | padding | 8px | 6px 8px |
| rest | brand | text-align | left | start |
| rest | logo | text-align | left | start |
| rest | logoIcon | text-align | left | start |
| rest | logoIcon | icon | 1ba5795a | 109079b9 |
| rest | brandName | text-align | left | start |
| rest | brandPlan | text-align | left | start |
| rest | groupLabel | gap | normal | 8px |
| rest | section | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| rest | section | text-align | left | start |
| rest | sectionIcon | text-align | left | start |
| rest | toggle | width | 20px | 24px |
| rest | toggle | height | 20px | 24px |
| rest | toggle | cursor | default | pointer |
| rest | toggle | text-align | center | start |
| rest | toggle | rotate | 90deg | none |
| rest | toggle | top | 6px | 4px |
| rest | toggle | box.x | 223 | 219 |
| rest | toggle | box.y | 166 | 164 |
| rest | toggle | box.width | 20 | 24 |
| rest | toggle | box.height | 20 | 24 |
| rest | toggleIcon | cursor | default | pointer |
| rest | toggleIcon | text-align | center | start |
| rest | toggleIcon | rotate | none | 90deg |
| rest | toggleIcon | box.x | 225 | 223 |
| rest | sub | box.x | 23 | 22 |
| rest | subItem | box.x | 34 | 33 |
| rest | subLink | padding | 0px 8px | 4px 8px |
| rest | projectAction | width | 20px | 24px |
| rest | projectAction | height | 20px | 24px |
| rest | projectAction | cursor | default | pointer |
| rest | projectAction | top | 6px | 4px |
| rest | projectAction | box.x | 223 | 219 |
| rest | projectAction | box.y | 458 | 456 |
| rest | projectAction | box.width | 20 | 24 |
| rest | projectAction | box.height | 20 | 24 |
| rest | secondary | padding | 8px | 6px 8px |
| rest | secondary | text-align | left | start |
| rest | userRow | padding | 8px | 6px 8px |
| rest | userRow | cursor | default | pointer |
| rest | userRow | text-align | left | start |
| rest | avatar | border-radius | 10px | 9999px |
| rest | avatar | cursor | default | pointer |
| rest | avatar | overflow | hidden | visible |
| rest | avatar | text-align | left | start |
| rest | userName | cursor | default | pointer |
| rest | userName | text-align | left | start |
| rest | userEmail | cursor | default | pointer |
| rest | userEmail | text-align | left | start |
| rest | userChevron | cursor | default | pointer |
| rest | userChevron | text-align | left | start |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | header | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | bar | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | headerTrigger | padding | 0px | 4px 0px |
| collapsed | headerTrigger | gap | 8px | normal |
| collapsed | headerTrigger | background-color | rgba(64, 64, 64, 0.5) | rgba(38, 38, 38, 0.5) |
| collapsed | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | headerTrigger | border-radius | 8px | 10px |
| collapsed | headerTrigger | cursor | default | pointer |
| collapsed | headerTriggerIcon | cursor | default | pointer |
| collapsed | separator | height | 56px | 16px |
| collapsed | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsed | separator | box.y | 0 | 20 |
| collapsed | separator | box.height | 56 | 16 |
| collapsed | breadcrumb | width | 263px | 247.844px |
| collapsed | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | breadcrumb | box.width | 263 | 247.84 |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbLink | width | 139px | 134.672px |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbSeparator | display | list-item | flex |
| collapsed | breadcrumbSeparator | box.x | 222 | 213.67 |
| collapsed | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | box.x | 246 | 233.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | searchForm | width | 233px | 221px |
| collapsed | searchForm | margin | 0px 0px 0px 593px | 0px 0px 0px 620.156px |
| collapsed | searchForm | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | searchForm | box.x | 937 | 949 |
| collapsed | searchForm | box.width | 233 | 221 |
| collapsed | searchInput | display | inline-block | block |
| collapsed | searchInput | width | 233px | 221px |
| collapsed | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| collapsed | searchInput | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| collapsed | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-radius | 8px | 10px |
| collapsed | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| collapsed | searchInput | box.x | 937 | 949 |
| collapsed | searchInput | box.width | 233 | 221 |
| collapsed | searchIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | searchIcon | box.x | 945 | 957 |
| collapsed | brand | padding | 8px | 6px 8px |
| collapsed | brand | text-align | left | start |
| collapsed | logo | text-align | left | start |
| collapsed | logoIcon | text-align | left | start |
| collapsed | logoIcon | icon | 1ba5795a | 109079b9 |
| collapsed | brandName | text-align | left | start |
| collapsed | brandPlan | text-align | left | start |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | section | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| collapsed | section | text-align | left | start |
| collapsed | sectionIcon | text-align | left | start |
| collapsed | toggle | width | 20px | 24px |
| collapsed | toggle | height | 20px | 24px |
| collapsed | toggle | cursor | default | pointer |
| collapsed | toggle | text-align | center | start |
| collapsed | toggle | rotate | 90deg | none |
| collapsed | toggle | top | 6px | 4px |
| collapsed | toggle | box.x | -33 | -37 |
| collapsed | toggle | box.y | 166 | 164 |
| collapsed | toggle | box.width | 20 | 24 |
| collapsed | toggle | box.height | 20 | 24 |
| collapsed | toggleIcon | cursor | default | pointer |
| collapsed | toggleIcon | text-align | center | start |
| collapsed | toggleIcon | rotate | none | 90deg |
| collapsed | toggleIcon | box.x | -31 | -33 |
| collapsed | sub | box.x | -233 | -234 |
| collapsed | subItem | box.x | -222 | -223 |
| collapsed | subLink | padding | 0px 8px | 4px 8px |
| collapsed | projectAction | width | 20px | 24px |
| collapsed | projectAction | height | 20px | 24px |
| collapsed | projectAction | cursor | default | pointer |
| collapsed | projectAction | top | 6px | 4px |
| collapsed | projectAction | box.x | -33 | -37 |
| collapsed | projectAction | box.y | 458 | 456 |
| collapsed | projectAction | box.width | 20 | 24 |
| collapsed | projectAction | box.height | 20 | 24 |
| collapsed | secondary | padding | 8px | 6px 8px |
| collapsed | secondary | text-align | left | start |
| collapsed | userRow | padding | 8px | 6px 8px |
| collapsed | userRow | cursor | default | pointer |
| collapsed | userRow | text-align | left | start |
| collapsed | avatar | border-radius | 10px | 9999px |
| collapsed | avatar | cursor | default | pointer |
| collapsed | avatar | overflow | hidden | visible |
| collapsed | avatar | text-align | left | start |
| collapsed | userName | cursor | default | pointer |
| collapsed | userName | text-align | left | start |
| collapsed | userEmail | cursor | default | pointer |
| collapsed | userEmail | text-align | left | start |
| collapsed | userChevron | cursor | default | pointer |
| collapsed | userChevron | text-align | left | start |
| collapsed | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | focusOrder | value | ["button[button]","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","leaves the frame for div role=separator[resizable-handle]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","leaves the frame for div role=separator[resizable-handle] \"Width of the Sidebar 16 preview\""] |
| projectMenu | popup | value | {"box":{"x":247,"y":458,"width":192,"height":115},"name":"labelled by button[dropdown-menu-trigger] \"More\"","items":["menuitem div \"View Project\"","menuitem div \"Share Project\"","menuitem div \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} | {"box":{"x":247,"y":456,"width":192,"height":103},"name":"Design Engineering","items":["menuitem a \"View Project\"","menuitem button \"Share Project\"","menuitem button \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"Design Engineering\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} |
| projectMenu | triggerBox | value | {"x":223,"y":458,"width":20,"height":20} | {"x":219,"y":456,"width":24,"height":24} |
| projectMenu | popup | display | block | flex |
| projectMenu | popup | height | 115px | 103px |
| projectMenu | popup | margin | 0px | 0px 5px 5px 4px |
| projectMenu | popup | font-size | 16px | 14px |
| projectMenu | popup | line-height | 24px | 20px |
| projectMenu | popup | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | popup | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | popup | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | popup | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| projectMenu | popup | border-radius | 8px | 10px |
| projectMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| projectMenu | popup | position | static | fixed |
| projectMenu | popup | top | auto | 0px |
| projectMenu | popup | box.y | 458 | 456 |
| projectMenu | popup | box.height | 115 | 103 |
| projectMenu | item | height | 32px | 28px |
| projectMenu | item | padding | 6px 8px | 4px 6px |
| projectMenu | item | gap | 8px | 6px |
| projectMenu | item | border-radius | 6px | 8px |
| projectMenu | item | box.y | 463 | 461 |
| projectMenu | item | box.height | 32 | 28 |
| projectMenu | itemIcon | box.x | 260 | 258 |
| projectMenu | itemIcon | box.y | 471 | 467 |
| projectMenu | separator | font-size | 16px | 14px |
| projectMenu | separator | line-height | 24px | 20px |
| projectMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| projectMenu | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| projectMenu | separator | box.y | 531 | 521 |
| userMenu | popup | value | {"box":{"x":251,"y":680,"width":239,"height":242.5},"name":"labelled by button[dropdown-menu-trigger] \"shadcnm@example.com\"","items":["menuitem div \"Upgrade to Pro\"","menuitem div \"Account\"","menuitem div \"Billing\"","menuitem div \"Notifications\"","menuitem div \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} | {"box":{"x":251,"y":699.5,"width":239,"height":222.5},"name":"labelled by button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","items":["menuitem button \"Upgrade to Pro\"","menuitem button \"Account\"","menuitem button \"Billing\"","menuitem button \"Notifications\"","menuitem button \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} |
| userMenu | popup | display | block | flex |
| userMenu | popup | height | 242.5px | 222.5px |
| userMenu | popup | margin | 0px | 5px 5px 0px 4px |
| userMenu | popup | font-size | 16px | 14px |
| userMenu | popup | line-height | 24px | 20px |
| userMenu | popup | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | popup | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | popup | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | popup | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| userMenu | popup | position | static | fixed |
| userMenu | popup | top | auto | 0px |
| userMenu | popup | box.y | 680 | 699.5 |
| userMenu | popup | box.height | 242.5 | 222.5 |
| userMenu | label | display | block | flex |
| userMenu | label | padding | 0px | 6px 4px |
| userMenu | label | gap | normal | 8px |
| userMenu | label | box.y | 685 | 704.5 |
| userMenu | item | height | 32px | 28px |
| userMenu | item | padding | 6px 8px | 4px 6px |
| userMenu | item | gap | 8px | 6px |
| userMenu | item | border-radius | 6px | 8px |
| userMenu | item | box.y | 739.5 | 759 |
| userMenu | item | box.height | 32 | 28 |
| userMenu | itemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| userMenu | itemIcon | box.x | 264 | 262 |
| userMenu | itemIcon | box.y | 747.5 | 765 |
| userMenu | separator | font-size | 16px | 14px |
| userMenu | separator | line-height | 24px | 20px |
| userMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | separator | box.y | 734.5 | 754 |

## gallery-tablet-light, against shadcn's frame-tablet-light

Focus order by name differs. shadcn: button[button] → Build Your Application → input[sidebar-input] → outside the block → wraps to stop 1, button[button]. RemixCN: Toggle Sidebar → Build Your Application → input[sidebar-input] → Installation guide.

Drawer focus order by name differs. shadcn: Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → Acme IncEnterprise → Playground → Toggle. RemixCN: Acme IncEnterprise → Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings → Settings pages → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → Support → Feedback → AMAlex Morganalex@example.com → Acme IncEnterprise.

Motion, drawerProjectMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["summary[sidebar-menu-action] \"Models pages\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","summary[sidebar-menu-action] \"Models pages\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-action] \"More for Design Engineering\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-action] \"More for Design Engineering\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"Design Engineering\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerUserMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Acme IncEnterprise\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Acme IncEnterprise\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerCloseMotion:

- shadcn: []
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, links, toggles, layout, drawerOutsideClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | sidebarSide | value | [] | ["left null null mobile"] |
| behavior | focusOrder | value | ["button[button]","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","body: the browser's own controls","wraps to stop 1, button[button]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","leaves the frame for a \"Installation guide\""] |
| behavior | sectionsAtRest | value | [] | ["Playground open","Models closed","Documentation closed","Settings closed"] |
| behavior | searchField | value | {"type":"text","name":"","role":null,"label":"Search","placeholder":"Type to search..."} | {"type":"text","name":"q","role":"search","label":"Search","placeholder":"Type to search..."} |
| behavior | search | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(161, 161, 161)","background-color":"rgb(255, 255, 255)","color":"rgb(0, 0, 0)","value":"data"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)","color":"rgb(10, 10, 10)","value":"data"} |
| behavior | scrolled | value | {"input":"mouse wheel over the page, 240px a turn","before":{"page":0,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":1278.63,"width":686,"height":817}},"turns":[{"page":240,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":1038.63,"width":686,"height":817}},{"page":480,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":798.63,"width":686,"height":817}},{"page":720,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":558.63,"width":686,"height":817}},{"page":960,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":318.63,"width":686,"height":817}}],"galleryPage":null} | {"input":"mouse wheel over the page, 240px a turn","before":{"page":0,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":1278.63,"width":686,"height":817}},"turns":[{"page":240,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":1038.63,"width":686,"height":817}},{"page":480,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":798.63,"width":686,"height":817}},{"page":720,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":558.63,"width":686,"height":817}},{"page":960,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":318.63,"width":686,"height":817}}],"galleryPage":15485} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","side":null,"box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"none","border-right":"1px solid rgb(229, 229, 229)","font-size":"16px"},"focus":"button[collapsible-trigger] \"Toggle\"","header":{"x":0,"y":0,"width":718,"height":57}} | {"tag":"dialog","role":null,"modal":null,"name":"c218-title","side":"left","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"none","border-right":"1px solid rgb(229, 229, 229)","font-size":"14px"},"focus":"a[sidebar-menu-button] \"Acme IncEnterprise\"","header":{"x":0,"y":0,"width":718,"height":57}} |
| behavior | drawerFocusOrder | value | ["starts on button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","wraps to stop 1, button[collapsible-trigger] \"Toggle\""] | ["starts on a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\"","summary[sidebar-menu-action] \"Settings pages\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","wraps to stop 1, a[sidebar-menu-button] \"Acme IncEnterprise\""] |
| behavior | drawerSections | value | {"afterClick":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\"","afterSecondClick":["Playground open","Models closed","Documentation closed","Settings closed"]} | {"afterClick":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"summary[sidebar-menu-action] \"Models pages\"","afterSecondClick":["Playground open","Models closed","Documentation closed","Settings closed"]} |
| behavior | drawerProjectMenuEscape | value | {"focus":"button[dropdown-menu-trigger] \"More\"","menuOpen":false,"drawerOpen":true} | {"focus":"button[sidebar-menu-action] \"More for Design Engineering\"","menuOpen":false,"drawerOpen":true} |
| behavior | drawerProjectMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"View Project\", menu open","ArrowDown: div role=menuitem[dropdown-menu-item] \"Share Project\"","End: div role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: div role=menuitem[dropdown-menu-item] \"View Project\"","Escape: button[dropdown-menu-trigger] \"More\", menu closed, drawer open"] | ["Enter: a role=menuitem[dropdown-menu-link-item] \"View Project\", menu open","ArrowDown: button role=menuitem[dropdown-menu-item] \"Share Project\"","End: button role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: a role=menuitem[dropdown-menu-link-item] \"View Project\"","Escape: button[sidebar-menu-action] \"More for Design Engineering\", menu closed, drawer open"] |
| behavior | drawerUserMenuEscape | value | {"focus":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","menuOpen":false,"drawerOpen":true} | {"focus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","menuOpen":false,"drawerOpen":true} |
| behavior | drawerUserMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\", menu open","ArrowDown: div role=menuitem[dropdown-menu-item] \"Account\"","End: div role=menuitem[dropdown-menu-item] \"Log out\"","Home: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[dropdown-menu-trigger] \"shadcnm@example.com\", menu closed, drawer open"] | ["Enter: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\", menu open","ArrowDown: button role=menuitem[dropdown-menu-item] \"Account\"","End: button role=menuitem[dropdown-menu-item] \"Log out\"","Home: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[sidebar-menu-button] \"AMAlex Morganalex@example.com\", menu closed, drawer open"] |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":0,"before":{"scroller":0,"scrollerMax":0,"page":0,"lastLinkInView":true},"atEnd":{"scroller":0,"scrollerMax":0,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":0,"scrollerMax":0,"page":0,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":0,"before":{"scroller":0,"scrollerMax":0,"page":0,"lastLinkInView":true,"galleryPage":15485},"atEnd":{"scroller":0,"scrollerMax":0,"page":0,"lastLinkInView":true,"galleryPage":15485},"afterExtraTurn":{"scroller":0,"scrollerMax":0,"page":0,"lastLinkInView":true,"galleryPage":15485}} |
| behavior | drawerClosed | value | false | true |
| behavior | drawerClosedFocus | value | a[sidebar-menu-sub-button] "History" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerOpenBeforeOutside | value | 1 | 0 |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | bar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerTrigger | padding | 0px | 4px 0px |
| rest | headerTrigger | gap | 8px | normal |
| rest | headerTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-radius | 8px | 10px |
| rest | headerTrigger | cursor | default | pointer |
| rest | headerTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerTriggerIcon | cursor | default | pointer |
| rest | separator | height | 56px | 16px |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 0 | 20 |
| rest | separator | box.height | 56 | 16 |
| rest | breadcrumb | width | 263px | 247.844px |
| rest | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumb | box.width | 263 | 247.84 |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbLink | width | 139px | 134.672px |
| rest | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbSeparator | display | list-item | flex |
| rest | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparator | box.x | 222 | 213.67 |
| rest | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.x | 246 | 233.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | searchForm | width | 260px | 247px |
| rest | searchForm | margin | 0px 0px 0px 98px | 0px 0px 0px 126.156px |
| rest | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchForm | box.x | 442 | 455 |
| rest | searchForm | box.width | 260 | 247 |
| rest | searchInput | display | inline-block | block |
| rest | searchInput | width | 260px | 247px |
| rest | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| rest | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-radius | 8px | 10px |
| rest | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| rest | searchInput | box.x | 442 | 455 |
| rest | searchInput | box.width | 260 | 247 |
| rest | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchIcon | box.x | 450 | 463 |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | bar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | headerTrigger | padding | 0px | 4px 0px |
| drawer | headerTrigger | gap | 8px | normal |
| drawer | headerTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-radius | 8px | 10px |
| drawer | headerTrigger | cursor | default | pointer |
| drawer | headerTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | headerTriggerIcon | cursor | default | pointer |
| drawer | separator | height | 56px | 16px |
| drawer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawer | separator | box.y | 0 | 20 |
| drawer | separator | box.height | 56 | 16 |
| drawer | breadcrumb | width | 263px | 247.844px |
| drawer | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | breadcrumb | box.width | 263 | 247.84 |
| drawer | breadcrumbList | width | 263px | 247.844px |
| drawer | breadcrumbList | gap | 10px | 6px |
| drawer | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer | breadcrumbList | box.width | 263 | 247.84 |
| drawer | breadcrumbLink | width | 139px | 134.672px |
| drawer | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer | breadcrumbLink | box.width | 139 | 134.67 |
| drawer | breadcrumbSeparator | display | list-item | flex |
| drawer | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer | breadcrumbSeparator | box.x | 222 | 213.67 |
| drawer | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| drawer | breadcrumbPage | width | 90px | 87.1719px |
| drawer | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | breadcrumbPage | box.x | 246 | 233.67 |
| drawer | breadcrumbPage | box.width | 90 | 87.17 |
| drawer | searchForm | width | 260px | 247px |
| drawer | searchForm | margin | 0px 0px 0px 98px | 0px 0px 0px 126.156px |
| drawer | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchForm | box.x | 442 | 455 |
| drawer | searchForm | box.width | 260 | 247 |
| drawer | searchInput | display | inline-block | block |
| drawer | searchInput | width | 260px | 247px |
| drawer | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| drawer | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-radius | 8px | 10px |
| drawer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawer | searchInput | box.x | 442 | 455 |
| drawer | searchInput | box.width | 260 | 247 |
| drawer | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchIcon | box.x | 450 | 463 |
| drawer | sidebar | gap | 16px | 0px |
| drawer | sidebar | font-size | 16px | 14px |
| drawer | sidebar | line-height | 24px | 20px |
| drawer | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebar | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| drawer | sidebar | overflow | visible | auto |
| drawer | inner | shown | no | yes |
| drawer | sidebarHeader | font-size | 16px | 14px |
| drawer | sidebarHeader | line-height | 24px | 20px |
| drawer | sidebarHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | brand | padding | 8px | 6px 8px |
| drawer | brand | text-align | left | start |
| drawer | logo | text-align | left | start |
| drawer | logoIcon | text-align | left | start |
| drawer | logoIcon | icon | 1ba5795a | 109079b9 |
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
| drawer | menu | font-size | 16px | 14px |
| drawer | menu | line-height | 24px | 20px |
| drawer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menuItem | font-size | 16px | 14px |
| drawer | menuItem | line-height | 24px | 20px |
| drawer | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | section | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| drawer | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | section | text-align | left | start |
| drawer | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sectionIcon | text-align | left | start |
| drawer | toggle | width | 20px | 24px |
| drawer | toggle | height | 20px | 24px |
| drawer | toggle | font-size | 16px | 14px |
| drawer | toggle | line-height | 24px | 20px |
| drawer | toggle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | toggle | cursor | default | pointer |
| drawer | toggle | text-align | center | start |
| drawer | toggle | rotate | 90deg | none |
| drawer | toggle | top | 6px | 4px |
| drawer | toggle | box.x | 255 | 251 |
| drawer | toggle | box.y | 110 | 108 |
| drawer | toggle | box.width | 20 | 24 |
| drawer | toggle | box.height | 20 | 24 |
| drawer | toggleIcon | font-size | 16px | 14px |
| drawer | toggleIcon | line-height | 24px | 20px |
| drawer | toggleIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | toggleIcon | cursor | default | pointer |
| drawer | toggleIcon | text-align | center | start |
| drawer | toggleIcon | rotate | none | 90deg |
| drawer | toggleIcon | box.x | 257 | 255 |
| drawer | sub | font-size | 16px | 14px |
| drawer | sub | line-height | 24px | 20px |
| drawer | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sub | box.x | 23 | 22 |
| drawer | subItem | font-size | 16px | 14px |
| drawer | subItem | line-height | 24px | 20px |
| drawer | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | subItem | box.x | 34 | 33 |
| drawer | subLink | padding | 0px 8px | 4px 8px |
| drawer | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | projectAction | width | 20px | 24px |
| drawer | projectAction | height | 20px | 24px |
| drawer | projectAction | font-size | 16px | 14px |
| drawer | projectAction | line-height | 24px | 20px |
| drawer | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | projectAction | cursor | default | pointer |
| drawer | projectAction | top | 6px | 4px |
| drawer | projectAction | box.x | 255 | 251 |
| drawer | projectAction | box.y | 402 | 400 |
| drawer | projectAction | box.width | 20 | 24 |
| drawer | projectAction | box.height | 20 | 24 |
| drawer | secondary | padding | 8px | 6px 8px |
| drawer | secondary | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | secondary | text-align | left | start |
| drawer | footer | font-size | 16px | 14px |
| drawer | footer | line-height | 24px | 20px |
| drawer | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | userRow | padding | 8px | 6px 8px |
| drawer | userRow | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | userRow | cursor | default | pointer |
| drawer | userRow | text-align | left | start |
| drawer | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | avatar | border-radius | 10px | 9999px |
| drawer | avatar | cursor | default | pointer |
| drawer | avatar | overflow | hidden | visible |
| drawer | avatar | text-align | left | start |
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
| drawer | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | popup | value | {"box":{"x":83,"y":426,"width":192,"height":115},"name":"labelled by button[dropdown-menu-trigger] \"More\"","items":["menuitem div \"View Project\"","menuitem div \"Share Project\"","menuitem div \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} | {"box":{"x":83,"y":428,"width":192,"height":103},"name":"Design Engineering","items":["menuitem a \"View Project\"","menuitem button \"Share Project\"","menuitem button \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"Design Engineering\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} |
| drawerProjectMenu | triggerBox | value | {"x":255,"y":402,"width":20,"height":20} | {"x":251,"y":400,"width":24,"height":24} |
| drawerProjectMenu | popup | display | block | flex |
| drawerProjectMenu | popup | height | 115px | 103px |
| drawerProjectMenu | popup | margin | 0px | 4px 0px 5px 5px |
| drawerProjectMenu | popup | font-size | 16px | 14px |
| drawerProjectMenu | popup | line-height | 24px | 20px |
| drawerProjectMenu | popup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | popup | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | popup | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | popup | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | popup | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | popup | border-radius | 8px | 10px |
| drawerProjectMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerProjectMenu | popup | position | static | fixed |
| drawerProjectMenu | popup | top | auto | 0px |
| drawerProjectMenu | popup | box.y | 426 | 428 |
| drawerProjectMenu | popup | box.height | 115 | 103 |
| drawerProjectMenu | item | height | 32px | 28px |
| drawerProjectMenu | item | padding | 6px 8px | 4px 6px |
| drawerProjectMenu | item | gap | 8px | 6px |
| drawerProjectMenu | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | item | border-radius | 6px | 8px |
| drawerProjectMenu | item | box.y | 431 | 433 |
| drawerProjectMenu | item | box.height | 32 | 28 |
| drawerProjectMenu | itemIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerProjectMenu | itemIcon | box.x | 96 | 94 |
| drawerProjectMenu | separator | font-size | 16px | 14px |
| drawerProjectMenu | separator | line-height | 24px | 20px |
| drawerProjectMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerProjectMenu | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| drawerProjectMenu | separator | box.y | 499 | 493 |
| drawerUserMenu | popup | value | {"box":{"x":8,"y":515,"width":271,"height":242.5},"name":"labelled by button[dropdown-menu-trigger] \"shadcnm@example.com\"","items":["menuitem div \"Upgrade to Pro\"","menuitem div \"Account\"","menuitem div \"Billing\"","menuitem div \"Notifications\"","menuitem div \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} | {"box":{"x":8,"y":534.5,"width":271,"height":222.5},"name":"labelled by button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","items":["menuitem button \"Upgrade to Pro\"","menuitem button \"Account\"","menuitem button \"Billing\"","menuitem button \"Notifications\"","menuitem button \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} |
| drawerUserMenu | popup | display | block | flex |
| drawerUserMenu | popup | height | 242.5px | 222.5px |
| drawerUserMenu | popup | margin | 0px | 5px 0px 4px 5px |
| drawerUserMenu | popup | font-size | 16px | 14px |
| drawerUserMenu | popup | line-height | 24px | 20px |
| drawerUserMenu | popup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | popup | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | popup | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | popup | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | popup | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerUserMenu | popup | position | static | fixed |
| drawerUserMenu | popup | top | auto | 0px |
| drawerUserMenu | popup | box.y | 515 | 534.5 |
| drawerUserMenu | popup | box.height | 242.5 | 222.5 |
| drawerUserMenu | label | display | block | flex |
| drawerUserMenu | label | padding | 0px | 6px 4px |
| drawerUserMenu | label | gap | normal | 8px |
| drawerUserMenu | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | label | box.y | 520 | 539.5 |
| drawerUserMenu | item | height | 32px | 28px |
| drawerUserMenu | item | padding | 6px 8px | 4px 6px |
| drawerUserMenu | item | gap | 8px | 6px |
| drawerUserMenu | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | item | border-radius | 6px | 8px |
| drawerUserMenu | item | box.y | 574.5 | 594 |
| drawerUserMenu | item | box.height | 32 | 28 |
| drawerUserMenu | itemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| drawerUserMenu | itemIcon | box.x | 21 | 19 |
| drawerUserMenu | itemIcon | box.y | 582.5 | 600 |
| drawerUserMenu | separator | font-size | 16px | 14px |
| drawerUserMenu | separator | line-height | 24px | 20px |
| drawerUserMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerUserMenu | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| drawerUserMenu | separator | box.y | 569.5 | 589 |

## gallery-tablet-dark, against shadcn's frame-tablet-dark

Focus order by name differs. shadcn: button[button] → Build Your Application → input[sidebar-input] → outside the block → wraps to stop 1, button[button]. RemixCN: Toggle Sidebar → Build Your Application → input[sidebar-input] → Installation guide.

Drawer focus order by name differs. shadcn: Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → Acme IncEnterprise → Playground → Toggle. RemixCN: Acme IncEnterprise → Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings → Settings pages → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → Support → Feedback → AMAlex Morganalex@example.com → Acme IncEnterprise.

Motion, drawerProjectMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["summary[sidebar-menu-action] \"Models pages\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-action] \"More for Design Engineering\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"Design Engineering\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerUserMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Acme IncEnterprise\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerCloseMotion:

- shadcn: []
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, links, toggles, layout, drawerOutsideClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | sidebarSide | value | [] | ["left null null mobile"] |
| behavior | focusOrder | value | ["button[button]","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","body: the browser's own controls","wraps to stop 1, button[button]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","input[sidebar-input]","leaves the frame for a \"Installation guide\""] |
| behavior | sectionsAtRest | value | [] | ["Playground open","Models closed","Documentation closed","Settings closed"] |
| behavior | searchField | value | {"type":"text","name":"","role":null,"label":"Search","placeholder":"Type to search..."} | {"type":"text","name":"q","role":"search","label":"Search","placeholder":"Type to search..."} |
| behavior | search | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgba(255, 255, 255, 0.04)","color":"rgb(255, 255, 255)","value":"data"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)","color":"rgb(250, 250, 250)","value":"data"} |
| behavior | scrolled | value | {"input":"mouse wheel over the page, 240px a turn","before":{"page":0,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":1278.63,"width":686,"height":817}},"turns":[{"page":240,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":1038.63,"width":686,"height":817}},{"page":480,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":798.63,"width":686,"height":817}},{"page":720,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":558.63,"width":686,"height":817}},{"page":960,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":318.63,"width":686,"height":817}}],"galleryPage":null} | {"input":"mouse wheel over the page, 240px a turn","before":{"page":0,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":1278.63,"width":686,"height":817}},"turns":[{"page":240,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":1038.63,"width":686,"height":817}},{"page":480,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":798.63,"width":686,"height":817}},{"page":720,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":558.63,"width":686,"height":817}},{"page":960,"pageMax":1295,"header":{"x":0,"y":0,"width":718,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":318.63,"width":686,"height":817}}],"galleryPage":15485} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","side":null,"box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"none","border-right":"1px solid rgba(245, 255, 255, 0.1)","font-size":"16px"},"focus":"button[collapsible-trigger] \"Toggle\"","header":{"x":0,"y":0,"width":718,"height":57}} | {"tag":"dialog","role":null,"modal":null,"name":"c218-title","side":"left","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"none","border-right":"1px solid rgba(245, 255, 255, 0.1)","font-size":"14px"},"focus":"a[sidebar-menu-button] \"Acme IncEnterprise\"","header":{"x":0,"y":0,"width":718,"height":57}} |
| behavior | drawerFocusOrder | value | ["starts on button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","wraps to stop 1, button[collapsible-trigger] \"Toggle\""] | ["starts on a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\"","summary[sidebar-menu-action] \"Settings pages\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","wraps to stop 1, a[sidebar-menu-button] \"Acme IncEnterprise\""] |
| behavior | drawerSections | value | {"afterClick":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\"","afterSecondClick":["Playground open","Models closed","Documentation closed","Settings closed"]} | {"afterClick":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"summary[sidebar-menu-action] \"Models pages\"","afterSecondClick":["Playground open","Models closed","Documentation closed","Settings closed"]} |
| behavior | drawerProjectMenuEscape | value | {"focus":"button[dropdown-menu-trigger] \"More\"","menuOpen":false,"drawerOpen":true} | {"focus":"button[sidebar-menu-action] \"More for Design Engineering\"","menuOpen":false,"drawerOpen":true} |
| behavior | drawerProjectMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"View Project\", menu open","ArrowDown: div role=menuitem[dropdown-menu-item] \"Share Project\"","End: div role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: div role=menuitem[dropdown-menu-item] \"View Project\"","Escape: button[dropdown-menu-trigger] \"More\", menu closed, drawer open"] | ["Enter: a role=menuitem[dropdown-menu-link-item] \"View Project\", menu open","ArrowDown: button role=menuitem[dropdown-menu-item] \"Share Project\"","End: button role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: a role=menuitem[dropdown-menu-link-item] \"View Project\"","Escape: button[sidebar-menu-action] \"More for Design Engineering\", menu closed, drawer open"] |
| behavior | drawerUserMenuEscape | value | {"focus":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","menuOpen":false,"drawerOpen":true} | {"focus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","menuOpen":false,"drawerOpen":true} |
| behavior | drawerUserMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\", menu open","ArrowDown: div role=menuitem[dropdown-menu-item] \"Account\"","End: div role=menuitem[dropdown-menu-item] \"Log out\"","Home: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[dropdown-menu-trigger] \"shadcnm@example.com\", menu closed, drawer open"] | ["Enter: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\", menu open","ArrowDown: button role=menuitem[dropdown-menu-item] \"Account\"","End: button role=menuitem[dropdown-menu-item] \"Log out\"","Home: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[sidebar-menu-button] \"AMAlex Morganalex@example.com\", menu closed, drawer open"] |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":0,"before":{"scroller":0,"scrollerMax":0,"page":0,"lastLinkInView":true},"atEnd":{"scroller":0,"scrollerMax":0,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":0,"scrollerMax":0,"page":0,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":0,"before":{"scroller":0,"scrollerMax":0,"page":0,"lastLinkInView":true,"galleryPage":15485},"atEnd":{"scroller":0,"scrollerMax":0,"page":0,"lastLinkInView":true,"galleryPage":15485},"afterExtraTurn":{"scroller":0,"scrollerMax":0,"page":0,"lastLinkInView":true,"galleryPage":15485}} |
| behavior | drawerClosed | value | false | true |
| behavior | drawerClosedFocus | value | a[sidebar-menu-sub-button] "History" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerOpenBeforeOutside | value | 1 | 0 |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | header | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | bar | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerTrigger | padding | 0px | 4px 0px |
| rest | headerTrigger | gap | 8px | normal |
| rest | headerTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-radius | 8px | 10px |
| rest | headerTrigger | cursor | default | pointer |
| rest | headerTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerTriggerIcon | cursor | default | pointer |
| rest | separator | height | 56px | 16px |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 0 | 20 |
| rest | separator | box.height | 56 | 16 |
| rest | breadcrumb | width | 263px | 247.844px |
| rest | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | breadcrumb | box.width | 263 | 247.84 |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbLink | width | 139px | 134.672px |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbSeparator | display | list-item | flex |
| rest | breadcrumbSeparator | box.x | 222 | 213.67 |
| rest | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | box.x | 246 | 233.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | searchForm | width | 260px | 247px |
| rest | searchForm | margin | 0px 0px 0px 98px | 0px 0px 0px 126.156px |
| rest | searchForm | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | searchForm | box.x | 442 | 455 |
| rest | searchForm | box.width | 260 | 247 |
| rest | searchInput | display | inline-block | block |
| rest | searchInput | width | 260px | 247px |
| rest | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| rest | searchInput | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| rest | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-radius | 8px | 10px |
| rest | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| rest | searchInput | box.x | 442 | 455 |
| rest | searchInput | box.width | 260 | 247 |
| rest | searchIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | searchIcon | box.x | 450 | 463 |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | header | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | bar | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | headerTrigger | padding | 0px | 4px 0px |
| drawer | headerTrigger | gap | 8px | normal |
| drawer | headerTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-radius | 8px | 10px |
| drawer | headerTrigger | cursor | default | pointer |
| drawer | headerTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | headerTriggerIcon | cursor | default | pointer |
| drawer | separator | height | 56px | 16px |
| drawer | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawer | separator | box.y | 0 | 20 |
| drawer | separator | box.height | 56 | 16 |
| drawer | breadcrumb | width | 263px | 247.844px |
| drawer | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | breadcrumb | box.width | 263 | 247.84 |
| drawer | breadcrumbList | width | 263px | 247.844px |
| drawer | breadcrumbList | gap | 10px | 6px |
| drawer | breadcrumbList | box.width | 263 | 247.84 |
| drawer | breadcrumbLink | width | 139px | 134.672px |
| drawer | breadcrumbLink | box.width | 139 | 134.67 |
| drawer | breadcrumbSeparator | display | list-item | flex |
| drawer | breadcrumbSeparator | box.x | 222 | 213.67 |
| drawer | breadcrumbSeparatorIcon | box.x | 222 | 213.67 |
| drawer | breadcrumbPage | width | 90px | 87.1719px |
| drawer | breadcrumbPage | box.x | 246 | 233.67 |
| drawer | breadcrumbPage | box.width | 90 | 87.17 |
| drawer | searchForm | width | 260px | 247px |
| drawer | searchForm | margin | 0px 0px 0px 98px | 0px 0px 0px 126.156px |
| drawer | searchForm | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | searchForm | box.x | 442 | 455 |
| drawer | searchForm | box.width | 260 | 247 |
| drawer | searchInput | display | inline-block | block |
| drawer | searchInput | width | 260px | 247px |
| drawer | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| drawer | searchInput | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| drawer | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-radius | 8px | 10px |
| drawer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawer | searchInput | box.x | 442 | 455 |
| drawer | searchInput | box.width | 260 | 247 |
| drawer | searchIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | searchIcon | box.x | 450 | 463 |
| drawer | sidebar | gap | 16px | 0px |
| drawer | sidebar | font-size | 16px | 14px |
| drawer | sidebar | line-height | 24px | 20px |
| drawer | sidebar | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| drawer | sidebar | overflow | visible | auto |
| drawer | inner | shown | no | yes |
| drawer | sidebarHeader | font-size | 16px | 14px |
| drawer | sidebarHeader | line-height | 24px | 20px |
| drawer | brand | padding | 8px | 6px 8px |
| drawer | brand | text-align | left | start |
| drawer | logo | text-align | left | start |
| drawer | logoIcon | text-align | left | start |
| drawer | logoIcon | icon | 1ba5795a | 109079b9 |
| drawer | brandName | text-align | left | start |
| drawer | brandPlan | text-align | left | start |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | groupLabel | gap | normal | 8px |
| drawer | menu | font-size | 16px | 14px |
| drawer | menu | line-height | 24px | 20px |
| drawer | menuItem | font-size | 16px | 14px |
| drawer | menuItem | line-height | 24px | 20px |
| drawer | section | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| drawer | section | text-align | left | start |
| drawer | sectionIcon | text-align | left | start |
| drawer | toggle | width | 20px | 24px |
| drawer | toggle | height | 20px | 24px |
| drawer | toggle | font-size | 16px | 14px |
| drawer | toggle | line-height | 24px | 20px |
| drawer | toggle | cursor | default | pointer |
| drawer | toggle | text-align | center | start |
| drawer | toggle | rotate | 90deg | none |
| drawer | toggle | top | 6px | 4px |
| drawer | toggle | box.x | 255 | 251 |
| drawer | toggle | box.y | 110 | 108 |
| drawer | toggle | box.width | 20 | 24 |
| drawer | toggle | box.height | 20 | 24 |
| drawer | toggleIcon | font-size | 16px | 14px |
| drawer | toggleIcon | line-height | 24px | 20px |
| drawer | toggleIcon | cursor | default | pointer |
| drawer | toggleIcon | text-align | center | start |
| drawer | toggleIcon | rotate | none | 90deg |
| drawer | toggleIcon | box.x | 257 | 255 |
| drawer | sub | font-size | 16px | 14px |
| drawer | sub | line-height | 24px | 20px |
| drawer | sub | box.x | 23 | 22 |
| drawer | subItem | font-size | 16px | 14px |
| drawer | subItem | line-height | 24px | 20px |
| drawer | subItem | box.x | 34 | 33 |
| drawer | subLink | padding | 0px 8px | 4px 8px |
| drawer | projectAction | width | 20px | 24px |
| drawer | projectAction | height | 20px | 24px |
| drawer | projectAction | font-size | 16px | 14px |
| drawer | projectAction | line-height | 24px | 20px |
| drawer | projectAction | cursor | default | pointer |
| drawer | projectAction | top | 6px | 4px |
| drawer | projectAction | box.x | 255 | 251 |
| drawer | projectAction | box.y | 402 | 400 |
| drawer | projectAction | box.width | 20 | 24 |
| drawer | projectAction | box.height | 20 | 24 |
| drawer | secondary | padding | 8px | 6px 8px |
| drawer | secondary | text-align | left | start |
| drawer | footer | font-size | 16px | 14px |
| drawer | footer | line-height | 24px | 20px |
| drawer | userRow | padding | 8px | 6px 8px |
| drawer | userRow | cursor | default | pointer |
| drawer | userRow | text-align | left | start |
| drawer | avatar | border-radius | 10px | 9999px |
| drawer | avatar | cursor | default | pointer |
| drawer | avatar | overflow | hidden | visible |
| drawer | avatar | text-align | left | start |
| drawer | userName | cursor | default | pointer |
| drawer | userName | text-align | left | start |
| drawer | userEmail | cursor | default | pointer |
| drawer | userEmail | text-align | left | start |
| drawer | userChevron | cursor | default | pointer |
| drawer | userChevron | text-align | left | start |
| drawer | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerProjectMenu | popup | value | {"box":{"x":83,"y":426,"width":192,"height":115},"name":"labelled by button[dropdown-menu-trigger] \"More\"","items":["menuitem div \"View Project\"","menuitem div \"Share Project\"","menuitem div \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} | {"box":{"x":83,"y":428,"width":192,"height":103},"name":"Design Engineering","items":["menuitem a \"View Project\"","menuitem button \"Share Project\"","menuitem button \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"Design Engineering\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} |
| drawerProjectMenu | triggerBox | value | {"x":255,"y":402,"width":20,"height":20} | {"x":251,"y":400,"width":24,"height":24} |
| drawerProjectMenu | popup | display | block | flex |
| drawerProjectMenu | popup | height | 115px | 103px |
| drawerProjectMenu | popup | margin | 0px | 4px 0px 5px 5px |
| drawerProjectMenu | popup | font-size | 16px | 14px |
| drawerProjectMenu | popup | line-height | 24px | 20px |
| drawerProjectMenu | popup | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | popup | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | popup | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | popup | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | popup | border-radius | 8px | 10px |
| drawerProjectMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerProjectMenu | popup | position | static | fixed |
| drawerProjectMenu | popup | top | auto | 0px |
| drawerProjectMenu | popup | box.y | 426 | 428 |
| drawerProjectMenu | popup | box.height | 115 | 103 |
| drawerProjectMenu | item | height | 32px | 28px |
| drawerProjectMenu | item | padding | 6px 8px | 4px 6px |
| drawerProjectMenu | item | gap | 8px | 6px |
| drawerProjectMenu | item | border-radius | 6px | 8px |
| drawerProjectMenu | item | box.y | 431 | 433 |
| drawerProjectMenu | item | box.height | 32 | 28 |
| drawerProjectMenu | itemIcon | box.x | 96 | 94 |
| drawerProjectMenu | separator | font-size | 16px | 14px |
| drawerProjectMenu | separator | line-height | 24px | 20px |
| drawerProjectMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerProjectMenu | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerProjectMenu | separator | box.y | 499 | 493 |
| drawerUserMenu | popup | value | {"box":{"x":8,"y":515,"width":271,"height":242.5},"name":"labelled by button[dropdown-menu-trigger] \"shadcnm@example.com\"","items":["menuitem div \"Upgrade to Pro\"","menuitem div \"Account\"","menuitem div \"Billing\"","menuitem div \"Notifications\"","menuitem div \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} | {"box":{"x":8,"y":534.5,"width":271,"height":222.5},"name":"labelled by button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","items":["menuitem button \"Upgrade to Pro\"","menuitem button \"Account\"","menuitem button \"Billing\"","menuitem button \"Notifications\"","menuitem button \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} |
| drawerUserMenu | popup | display | block | flex |
| drawerUserMenu | popup | height | 242.5px | 222.5px |
| drawerUserMenu | popup | margin | 0px | 5px 0px 4px 5px |
| drawerUserMenu | popup | font-size | 16px | 14px |
| drawerUserMenu | popup | line-height | 24px | 20px |
| drawerUserMenu | popup | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | popup | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | popup | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | popup | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerUserMenu | popup | position | static | fixed |
| drawerUserMenu | popup | top | auto | 0px |
| drawerUserMenu | popup | box.y | 515 | 534.5 |
| drawerUserMenu | popup | box.height | 242.5 | 222.5 |
| drawerUserMenu | label | display | block | flex |
| drawerUserMenu | label | padding | 0px | 6px 4px |
| drawerUserMenu | label | gap | normal | 8px |
| drawerUserMenu | label | box.y | 520 | 539.5 |
| drawerUserMenu | item | height | 32px | 28px |
| drawerUserMenu | item | padding | 6px 8px | 4px 6px |
| drawerUserMenu | item | gap | 8px | 6px |
| drawerUserMenu | item | border-radius | 6px | 8px |
| drawerUserMenu | item | box.y | 574.5 | 594 |
| drawerUserMenu | item | box.height | 32 | 28 |
| drawerUserMenu | itemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| drawerUserMenu | itemIcon | box.x | 21 | 19 |
| drawerUserMenu | itemIcon | box.y | 582.5 | 600 |
| drawerUserMenu | separator | font-size | 16px | 14px |
| drawerUserMenu | separator | line-height | 24px | 20px |
| drawerUserMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerUserMenu | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerUserMenu | separator | box.y | 569.5 | 589 |

## gallery-phone-light, against shadcn's frame-phone-light

Focus order by name differs. shadcn: button[button] → input[sidebar-input] → outside the block → wraps to stop 1, button[button]. RemixCN: Toggle Sidebar → input[sidebar-input] → Installation guide.

Drawer focus order by name differs. shadcn: Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → Acme IncEnterprise → Playground → Toggle. RemixCN: Acme IncEnterprise → Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings → Settings pages → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → Support → Feedback → AMAlex Morganalex@example.com → Acme IncEnterprise.

Motion, drawerProjectMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["summary[sidebar-menu-action] \"Models pages\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","summary[sidebar-menu-action] \"Models pages\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-action] \"More for Design Engineering\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-action] \"More for Design Engineering\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"Design Engineering\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerUserMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Acme IncEnterprise\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Acme IncEnterprise\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerCloseMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, links, toggles, layout, drawerClosed, drawerOpenBeforeOutside, drawerOutsideClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | sidebarSide | value | [] | ["left null null mobile"] |
| behavior | focusOrder | value | ["button[button]","input[sidebar-input]","body: the browser's own controls","wraps to stop 1, button[button]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","input[sidebar-input]","leaves the frame for a \"Installation guide\""] |
| behavior | sectionsAtRest | value | [] | ["Playground open","Models closed","Documentation closed","Settings closed"] |
| behavior | searchField | value | {"type":"text","name":"","role":null,"label":"Search","placeholder":"Type to search..."} | {"type":"text","name":"q","role":"search","label":"Search","placeholder":"Type to search..."} |
| behavior | search | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(161, 161, 161)","background-color":"rgb(255, 255, 255)","color":"rgb(0, 0, 0)","value":"data"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)","color":"rgb(10, 10, 10)","value":"data"} |
| behavior | scrolled | value | {"input":"mouse wheel over the page, 240px a turn","before":{"page":0,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":640.75,"width":308,"height":673}},"turns":[{"page":240,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":400.75,"width":308,"height":673}},{"page":480,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":160.75,"width":308,"height":673}},{"page":657,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":-16.25,"width":308,"height":673}},{"page":657,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":-16.25,"width":308,"height":673}}],"galleryPage":null} | {"input":"mouse wheel over the page, 240px a turn","before":{"page":0,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":640.75,"width":308,"height":673}},"turns":[{"page":240,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":400.75,"width":308,"height":673}},{"page":480,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":160.75,"width":308,"height":673}},{"page":657,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":-16.25,"width":308,"height":673}},{"page":657,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":-16.25,"width":308,"height":673}}],"galleryPage":13382} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","side":null,"box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"none","border-right":"1px solid rgb(229, 229, 229)","font-size":"16px"},"focus":"button[collapsible-trigger] \"Toggle\"","header":{"x":0,"y":0,"width":340,"height":57}} | {"tag":"dialog","role":null,"modal":null,"name":"c218-title","side":"left","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"none","border-right":"1px solid rgb(229, 229, 229)","font-size":"14px"},"focus":"a[sidebar-menu-button] \"Acme IncEnterprise\"","header":{"x":0,"y":0,"width":340,"height":57}} |
| behavior | drawerFocusOrder | value | ["starts on button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","wraps to stop 1, button[collapsible-trigger] \"Toggle\""] | ["starts on a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\"","summary[sidebar-menu-action] \"Settings pages\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","wraps to stop 1, a[sidebar-menu-button] \"Acme IncEnterprise\""] |
| behavior | drawerSections | value | {"afterClick":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\"","afterSecondClick":["Playground open","Models closed","Documentation closed","Settings closed"]} | {"afterClick":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"summary[sidebar-menu-action] \"Models pages\"","afterSecondClick":["Playground open","Models closed","Documentation closed","Settings closed"]} |
| behavior | drawerProjectMenuEscape | value | {"focus":"button[dropdown-menu-trigger] \"More\"","menuOpen":false,"drawerOpen":true} | {"focus":"button[sidebar-menu-action] \"More for Design Engineering\"","menuOpen":false,"drawerOpen":true} |
| behavior | drawerProjectMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"View Project\", menu open","ArrowDown: div role=menuitem[dropdown-menu-item] \"Share Project\"","End: div role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: div role=menuitem[dropdown-menu-item] \"View Project\"","Escape: button[dropdown-menu-trigger] \"More\", menu closed, drawer open"] | ["Enter: a role=menuitem[dropdown-menu-link-item] \"View Project\", menu open","ArrowDown: button role=menuitem[dropdown-menu-item] \"Share Project\"","End: button role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: a role=menuitem[dropdown-menu-link-item] \"View Project\"","Escape: button[sidebar-menu-action] \"More for Design Engineering\", menu closed, drawer open"] |
| behavior | drawerUserMenuEscape | value | {"focus":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","menuOpen":false,"drawerOpen":true} | {"focus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","menuOpen":false,"drawerOpen":true} |
| behavior | drawerUserMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\", menu open","ArrowDown: div role=menuitem[dropdown-menu-item] \"Account\"","End: div role=menuitem[dropdown-menu-item] \"Log out\"","Home: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[dropdown-menu-trigger] \"shadcnm@example.com\", menu closed, drawer open"] | ["Enter: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\", menu open","ArrowDown: button role=menuitem[dropdown-menu-item] \"Account\"","End: button role=menuitem[dropdown-menu-item] \"Log out\"","Home: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[sidebar-menu-button] \"AMAlex Morganalex@example.com\", menu closed, drawer open"] |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":19,"page":0,"lastLinkInView":false},"atEnd":{"scroller":19,"scrollerMax":19,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":19,"scrollerMax":19,"page":0,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":19,"page":0,"lastLinkInView":false,"galleryPage":13142},"atEnd":{"scroller":19,"scrollerMax":19,"page":0,"lastLinkInView":true,"galleryPage":13142},"afterExtraTurn":{"scroller":19,"scrollerMax":19,"page":0,"lastLinkInView":true,"galleryPage":13142}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | bar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerTrigger | padding | 0px | 4px 0px |
| rest | headerTrigger | gap | 8px | normal |
| rest | headerTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-radius | 8px | 10px |
| rest | headerTrigger | cursor | default | pointer |
| rest | headerTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerTriggerIcon | cursor | default | pointer |
| rest | separator | height | 56px | 16px |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 0 | 20 |
| rest | separator | box.height | 56 | 16 |
| rest | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchInput | display | inline-block | block |
| rest | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| rest | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-radius | 8px | 10px |
| rest | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| rest | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | bar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | headerTrigger | padding | 0px | 4px 0px |
| drawer | headerTrigger | gap | 8px | normal |
| drawer | headerTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-radius | 8px | 10px |
| drawer | headerTrigger | cursor | default | pointer |
| drawer | headerTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | headerTriggerIcon | cursor | default | pointer |
| drawer | separator | height | 56px | 16px |
| drawer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawer | separator | box.y | 0 | 20 |
| drawer | separator | box.height | 56 | 16 |
| drawer | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchInput | display | inline-block | block |
| drawer | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| drawer | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-radius | 8px | 10px |
| drawer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawer | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebar | gap | 16px | 0px |
| drawer | sidebar | font-size | 16px | 14px |
| drawer | sidebar | line-height | 24px | 20px |
| drawer | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebar | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| drawer | sidebar | overflow | visible | auto |
| drawer | inner | shown | no | yes |
| drawer | sidebarHeader | font-size | 16px | 14px |
| drawer | sidebarHeader | line-height | 24px | 20px |
| drawer | sidebarHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | brand | padding | 8px | 6px 8px |
| drawer | brand | text-align | left | start |
| drawer | logo | text-align | left | start |
| drawer | logoIcon | text-align | left | start |
| drawer | logoIcon | icon | 1ba5795a | 109079b9 |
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
| drawer | menu | font-size | 16px | 14px |
| drawer | menu | line-height | 24px | 20px |
| drawer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menuItem | font-size | 16px | 14px |
| drawer | menuItem | line-height | 24px | 20px |
| drawer | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | section | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| drawer | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | section | text-align | left | start |
| drawer | sectionIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sectionIcon | text-align | left | start |
| drawer | toggle | width | 20px | 24px |
| drawer | toggle | height | 20px | 24px |
| drawer | toggle | font-size | 16px | 14px |
| drawer | toggle | line-height | 24px | 20px |
| drawer | toggle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | toggle | cursor | default | pointer |
| drawer | toggle | text-align | center | start |
| drawer | toggle | rotate | 90deg | none |
| drawer | toggle | top | 6px | 4px |
| drawer | toggle | box.x | 255 | 251 |
| drawer | toggle | box.y | 110 | 108 |
| drawer | toggle | box.width | 20 | 24 |
| drawer | toggle | box.height | 20 | 24 |
| drawer | toggleIcon | font-size | 16px | 14px |
| drawer | toggleIcon | line-height | 24px | 20px |
| drawer | toggleIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | toggleIcon | cursor | default | pointer |
| drawer | toggleIcon | text-align | center | start |
| drawer | toggleIcon | rotate | none | 90deg |
| drawer | toggleIcon | box.x | 257 | 255 |
| drawer | sub | font-size | 16px | 14px |
| drawer | sub | line-height | 24px | 20px |
| drawer | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sub | box.x | 23 | 22 |
| drawer | subItem | font-size | 16px | 14px |
| drawer | subItem | line-height | 24px | 20px |
| drawer | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | subItem | box.x | 34 | 33 |
| drawer | subLink | padding | 0px 8px | 4px 8px |
| drawer | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | projectAction | width | 20px | 24px |
| drawer | projectAction | height | 20px | 24px |
| drawer | projectAction | font-size | 16px | 14px |
| drawer | projectAction | line-height | 24px | 20px |
| drawer | projectAction | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | projectAction | cursor | default | pointer |
| drawer | projectAction | top | 6px | 4px |
| drawer | projectAction | box.x | 255 | 251 |
| drawer | projectAction | box.y | 402 | 400 |
| drawer | projectAction | box.width | 20 | 24 |
| drawer | projectAction | box.height | 20 | 24 |
| drawer | secondary | padding | 8px | 6px 8px |
| drawer | secondary | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | secondary | text-align | left | start |
| drawer | footer | font-size | 16px | 14px |
| drawer | footer | line-height | 24px | 20px |
| drawer | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | userRow | padding | 8px | 6px 8px |
| drawer | userRow | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | userRow | cursor | default | pointer |
| drawer | userRow | text-align | left | start |
| drawer | avatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | avatar | border-radius | 10px | 9999px |
| drawer | avatar | cursor | default | pointer |
| drawer | avatar | overflow | hidden | visible |
| drawer | avatar | text-align | left | start |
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
| drawer | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | popup | value | {"box":{"x":83,"y":426,"width":192,"height":115},"name":"labelled by button[dropdown-menu-trigger] \"More\"","items":["menuitem div \"View Project\"","menuitem div \"Share Project\"","menuitem div \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} | {"box":{"x":83,"y":428,"width":192,"height":103},"name":"Design Engineering","items":["menuitem a \"View Project\"","menuitem button \"Share Project\"","menuitem button \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"Design Engineering\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} |
| drawerProjectMenu | triggerBox | value | {"x":255,"y":402,"width":20,"height":20} | {"x":251,"y":400,"width":24,"height":24} |
| drawerProjectMenu | popup | display | block | flex |
| drawerProjectMenu | popup | height | 115px | 103px |
| drawerProjectMenu | popup | margin | 0px | 4px 0px 5px 5px |
| drawerProjectMenu | popup | font-size | 16px | 14px |
| drawerProjectMenu | popup | line-height | 24px | 20px |
| drawerProjectMenu | popup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | popup | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | popup | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | popup | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | popup | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerProjectMenu | popup | border-radius | 8px | 10px |
| drawerProjectMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerProjectMenu | popup | position | static | fixed |
| drawerProjectMenu | popup | top | auto | 0px |
| drawerProjectMenu | popup | box.y | 426 | 428 |
| drawerProjectMenu | popup | box.height | 115 | 103 |
| drawerProjectMenu | item | height | 32px | 28px |
| drawerProjectMenu | item | padding | 6px 8px | 4px 6px |
| drawerProjectMenu | item | gap | 8px | 6px |
| drawerProjectMenu | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | item | border-radius | 6px | 8px |
| drawerProjectMenu | item | box.y | 431 | 433 |
| drawerProjectMenu | item | box.height | 32 | 28 |
| drawerProjectMenu | itemIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerProjectMenu | itemIcon | box.x | 96 | 94 |
| drawerProjectMenu | separator | font-size | 16px | 14px |
| drawerProjectMenu | separator | line-height | 24px | 20px |
| drawerProjectMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerProjectMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerProjectMenu | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| drawerProjectMenu | separator | box.y | 499 | 493 |
| drawerUserMenu | popup | value | {"box":{"x":8,"y":371,"width":271,"height":242.5},"name":"labelled by button[dropdown-menu-trigger] \"shadcnm@example.com\"","items":["menuitem div \"Upgrade to Pro\"","menuitem div \"Account\"","menuitem div \"Billing\"","menuitem div \"Notifications\"","menuitem div \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} | {"box":{"x":8,"y":390.5,"width":271,"height":222.5},"name":"labelled by button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","items":["menuitem button \"Upgrade to Pro\"","menuitem button \"Account\"","menuitem button \"Billing\"","menuitem button \"Notifications\"","menuitem button \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} |
| drawerUserMenu | popup | display | block | flex |
| drawerUserMenu | popup | height | 242.5px | 222.5px |
| drawerUserMenu | popup | margin | 0px | 5px 0px 4px 5px |
| drawerUserMenu | popup | font-size | 16px | 14px |
| drawerUserMenu | popup | line-height | 24px | 20px |
| drawerUserMenu | popup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | popup | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | popup | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | popup | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | popup | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerUserMenu | popup | position | static | fixed |
| drawerUserMenu | popup | top | auto | 0px |
| drawerUserMenu | popup | box.y | 371 | 390.5 |
| drawerUserMenu | popup | box.height | 242.5 | 222.5 |
| drawerUserMenu | label | display | block | flex |
| drawerUserMenu | label | padding | 0px | 6px 4px |
| drawerUserMenu | label | gap | normal | 8px |
| drawerUserMenu | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | label | box.y | 376 | 395.5 |
| drawerUserMenu | item | height | 32px | 28px |
| drawerUserMenu | item | padding | 6px 8px | 4px 6px |
| drawerUserMenu | item | gap | 8px | 6px |
| drawerUserMenu | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | item | border-radius | 6px | 8px |
| drawerUserMenu | item | box.y | 430.5 | 450 |
| drawerUserMenu | item | box.height | 32 | 28 |
| drawerUserMenu | itemIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| drawerUserMenu | itemIcon | box.x | 21 | 19 |
| drawerUserMenu | itemIcon | box.y | 438.5 | 456 |
| drawerUserMenu | separator | font-size | 16px | 14px |
| drawerUserMenu | separator | line-height | 24px | 20px |
| drawerUserMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerUserMenu | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| drawerUserMenu | separator | box.y | 425.5 | 445 |

## gallery-phone-dark, against shadcn's frame-phone-dark

Focus order by name differs. shadcn: button[button] → input[sidebar-input] → outside the block → wraps to stop 1, button[button]. RemixCN: Toggle Sidebar → input[sidebar-input] → Installation guide.

Drawer focus order by name differs. shadcn: Toggle → History → Starred → Settings → Models → Toggle → Documentation → Toggle → Settings → Toggle → Design Engineering → More → Sales & Marketing → More → Travel → More → More → Support → Feedback → shadcnm@example.com → Acme IncEnterprise → Playground → Toggle. RemixCN: Acme IncEnterprise → Playground → Playground pages → History → Starred → Settings → Models → Models pages → Documentation → Documentation pages → Settings → Settings pages → Design Engineering → More for Design Engineering → Sales & Marketing → More for Sales & Marketing → Travel → More for Travel → More → Support → Feedback → AMAlex Morganalex@example.com → Acme IncEnterprise.

Motion, drawerProjectMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["summary[sidebar-menu-action] \"Models pages\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-action] \"More for Design Engineering\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"Design Engineering\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerUserMenu opening:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Acme IncEnterprise\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerCloseMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Acme \"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, links, toggles, layout, drawerClosed, drawerOpenBeforeOutside, drawerOutsideClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | sidebarSide | value | [] | ["left null null mobile"] |
| behavior | focusOrder | value | ["button[button]","input[sidebar-input]","body: the browser's own controls","wraps to stop 1, button[button]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","input[sidebar-input]","leaves the frame for a \"Installation guide\""] |
| behavior | sectionsAtRest | value | [] | ["Playground open","Models closed","Documentation closed","Settings closed"] |
| behavior | searchField | value | {"type":"text","name":"","role":null,"label":"Search","placeholder":"Type to search..."} | {"type":"text","name":"q","role":"search","label":"Search","placeholder":"Type to search..."} |
| behavior | search | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgba(255, 255, 255, 0.04)","color":"rgb(255, 255, 255)","value":"data"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)","color":"rgb(250, 250, 250)","value":"data"} |
| behavior | scrolled | value | {"input":"mouse wheel over the page, 240px a turn","before":{"page":0,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":640.75,"width":308,"height":673}},"turns":[{"page":240,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":400.75,"width":308,"height":673}},{"page":480,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":160.75,"width":308,"height":673}},{"page":657,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":-16.25,"width":308,"height":673}},{"page":657,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":-16.25,"width":308,"height":673}}],"galleryPage":null} | {"input":"mouse wheel over the page, 240px a turn","before":{"page":0,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":640.75,"width":308,"height":673}},"turns":[{"page":240,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":400.75,"width":308,"height":673}},{"page":480,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":160.75,"width":308,"height":673}},{"page":657,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":-16.25,"width":308,"height":673}},{"page":657,"pageMax":657,"header":{"x":0,"y":0,"width":340,"height":57},"headerPosition":"sticky","sidebar":null,"panel":{"x":16,"y":-16.25,"width":308,"height":673}}],"galleryPage":13382} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","side":null,"box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"none","border-right":"1px solid rgba(245, 255, 255, 0.1)","font-size":"16px"},"focus":"button[collapsible-trigger] \"Toggle\"","header":{"x":0,"y":0,"width":340,"height":57}} | {"tag":"dialog","role":null,"modal":null,"name":"c218-title","side":"left","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"none","border-right":"1px solid rgba(245, 255, 255, 0.1)","font-size":"14px"},"focus":"a[sidebar-menu-button] \"Acme IncEnterprise\"","header":{"x":0,"y":0,"width":340,"height":57}} |
| behavior | drawerFocusOrder | value | ["starts on button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Documentation\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Settings\"","button[collapsible-trigger] \"Toggle\"","a[sidebar-menu-button] \"Design Engineering\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[dropdown-menu-trigger] \"More\"","a[sidebar-menu-button] \"Travel\"","button[dropdown-menu-trigger] \"More\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[dropdown-menu-trigger] \"shadcnm@example.com\"","a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","wraps to stop 1, button[collapsible-trigger] \"Toggle\""] | ["starts on a[sidebar-menu-button] \"Acme IncEnterprise\"","a[sidebar-menu-button] \"Playground\"","summary[sidebar-menu-action] \"Playground pages\"","a[sidebar-menu-sub-button] \"History\"","a[sidebar-menu-sub-button] \"Starred\"","a[sidebar-menu-sub-button] \"Settings\"","a[sidebar-menu-button] \"Models\"","summary[sidebar-menu-action] \"Models pages\"","a[sidebar-menu-button] \"Documentation\"","summary[sidebar-menu-action] \"Documentation pages\"","a[sidebar-menu-button] \"Settings\"","summary[sidebar-menu-action] \"Settings pages\"","a[sidebar-menu-button] \"Design Engineering\"","button[sidebar-menu-action] \"More for Design Engineering\"","a[sidebar-menu-button] \"Sales & Marketing\"","button[sidebar-menu-action] \"More for Sales & Marketing\"","a[sidebar-menu-button] \"Travel\"","button[sidebar-menu-action] \"More for Travel\"","button[sidebar-menu-button] \"More\"","a[sidebar-menu-button] \"Support\"","a[sidebar-menu-button] \"Feedback\"","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","wraps to stop 1, a[sidebar-menu-button] \"Acme IncEnterprise\""] |
| behavior | drawerSections | value | {"afterClick":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"button[collapsible-trigger] \"Toggle\"","afterSecondClick":["Playground open","Models closed","Documentation closed","Settings closed"]} | {"afterClick":["Playground open","Models open","Documentation closed","Settings closed"],"focus":"summary[sidebar-menu-action] \"Models pages\"","afterSecondClick":["Playground open","Models closed","Documentation closed","Settings closed"]} |
| behavior | drawerProjectMenuEscape | value | {"focus":"button[dropdown-menu-trigger] \"More\"","menuOpen":false,"drawerOpen":true} | {"focus":"button[sidebar-menu-action] \"More for Design Engineering\"","menuOpen":false,"drawerOpen":true} |
| behavior | drawerProjectMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"View Project\", menu open","ArrowDown: div role=menuitem[dropdown-menu-item] \"Share Project\"","End: div role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: div role=menuitem[dropdown-menu-item] \"View Project\"","Escape: button[dropdown-menu-trigger] \"More\", menu closed, drawer open"] | ["Enter: a role=menuitem[dropdown-menu-link-item] \"View Project\", menu open","ArrowDown: button role=menuitem[dropdown-menu-item] \"Share Project\"","End: button role=menuitem[dropdown-menu-item] \"Delete Project\"","Home: a role=menuitem[dropdown-menu-link-item] \"View Project\"","Escape: button[sidebar-menu-action] \"More for Design Engineering\", menu closed, drawer open"] |
| behavior | drawerUserMenuEscape | value | {"focus":"button[dropdown-menu-trigger] \"shadcnm@example.com\"","menuOpen":false,"drawerOpen":true} | {"focus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","menuOpen":false,"drawerOpen":true} |
| behavior | drawerUserMenuKeys | value | ["Enter: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\", menu open","ArrowDown: div role=menuitem[dropdown-menu-item] \"Account\"","End: div role=menuitem[dropdown-menu-item] \"Log out\"","Home: div role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[dropdown-menu-trigger] \"shadcnm@example.com\", menu closed, drawer open"] | ["Enter: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\", menu open","ArrowDown: button role=menuitem[dropdown-menu-item] \"Account\"","End: button role=menuitem[dropdown-menu-item] \"Log out\"","Home: button role=menuitem[dropdown-menu-item] \"Upgrade to Pro\"","Escape: button[sidebar-menu-button] \"AMAlex Morganalex@example.com\", menu closed, drawer open"] |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":19,"page":0,"lastLinkInView":false},"atEnd":{"scroller":19,"scrollerMax":19,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":19,"scrollerMax":19,"page":0,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":19,"page":0,"lastLinkInView":false,"galleryPage":13142},"atEnd":{"scroller":19,"scrollerMax":19,"page":0,"lastLinkInView":true,"galleryPage":13142},"afterExtraTurn":{"scroller":19,"scrollerMax":19,"page":0,"lastLinkInView":true,"galleryPage":13142}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | header | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | bar | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerTrigger | padding | 0px | 4px 0px |
| rest | headerTrigger | gap | 8px | normal |
| rest | headerTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | headerTrigger | border-radius | 8px | 10px |
| rest | headerTrigger | cursor | default | pointer |
| rest | headerTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerTriggerIcon | cursor | default | pointer |
| rest | separator | height | 56px | 16px |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 0 | 20 |
| rest | separator | box.height | 56 | 16 |
| rest | searchForm | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | searchInput | display | inline-block | block |
| rest | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| rest | searchInput | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| rest | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-radius | 8px | 10px |
| rest | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| rest | searchIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | header | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | bar | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | headerTrigger | padding | 0px | 4px 0px |
| drawer | headerTrigger | gap | 8px | normal |
| drawer | headerTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | headerTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | headerTrigger | border-radius | 8px | 10px |
| drawer | headerTrigger | cursor | default | pointer |
| drawer | headerTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | headerTriggerIcon | cursor | default | pointer |
| drawer | separator | height | 56px | 16px |
| drawer | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawer | separator | box.y | 0 | 20 |
| drawer | separator | box.height | 56 | 16 |
| drawer | searchForm | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | searchInput | display | inline-block | block |
| drawer | searchInput | padding | 4px 12px 4px 28px | 4px 10px 4px 28px |
| drawer | searchInput | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| drawer | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-radius | 8px | 10px |
| drawer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawer | searchIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebar | gap | 16px | 0px |
| drawer | sidebar | font-size | 16px | 14px |
| drawer | sidebar | line-height | 24px | 20px |
| drawer | sidebar | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| drawer | sidebar | overflow | visible | auto |
| drawer | inner | shown | no | yes |
| drawer | sidebarHeader | font-size | 16px | 14px |
| drawer | sidebarHeader | line-height | 24px | 20px |
| drawer | brand | padding | 8px | 6px 8px |
| drawer | brand | text-align | left | start |
| drawer | logo | text-align | left | start |
| drawer | logoIcon | text-align | left | start |
| drawer | logoIcon | icon | 1ba5795a | 109079b9 |
| drawer | brandName | text-align | left | start |
| drawer | brandPlan | text-align | left | start |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | groupLabel | gap | normal | 8px |
| drawer | menu | font-size | 16px | 14px |
| drawer | menu | line-height | 24px | 20px |
| drawer | menuItem | font-size | 16px | 14px |
| drawer | menuItem | line-height | 24px | 20px |
| drawer | section | padding | 8px 32px 8px 8px | 6px 32px 6px 8px |
| drawer | section | text-align | left | start |
| drawer | sectionIcon | text-align | left | start |
| drawer | toggle | width | 20px | 24px |
| drawer | toggle | height | 20px | 24px |
| drawer | toggle | font-size | 16px | 14px |
| drawer | toggle | line-height | 24px | 20px |
| drawer | toggle | cursor | default | pointer |
| drawer | toggle | text-align | center | start |
| drawer | toggle | rotate | 90deg | none |
| drawer | toggle | top | 6px | 4px |
| drawer | toggle | box.x | 255 | 251 |
| drawer | toggle | box.y | 110 | 108 |
| drawer | toggle | box.width | 20 | 24 |
| drawer | toggle | box.height | 20 | 24 |
| drawer | toggleIcon | font-size | 16px | 14px |
| drawer | toggleIcon | line-height | 24px | 20px |
| drawer | toggleIcon | cursor | default | pointer |
| drawer | toggleIcon | text-align | center | start |
| drawer | toggleIcon | rotate | none | 90deg |
| drawer | toggleIcon | box.x | 257 | 255 |
| drawer | sub | font-size | 16px | 14px |
| drawer | sub | line-height | 24px | 20px |
| drawer | sub | box.x | 23 | 22 |
| drawer | subItem | font-size | 16px | 14px |
| drawer | subItem | line-height | 24px | 20px |
| drawer | subItem | box.x | 34 | 33 |
| drawer | subLink | padding | 0px 8px | 4px 8px |
| drawer | projectAction | width | 20px | 24px |
| drawer | projectAction | height | 20px | 24px |
| drawer | projectAction | font-size | 16px | 14px |
| drawer | projectAction | line-height | 24px | 20px |
| drawer | projectAction | cursor | default | pointer |
| drawer | projectAction | top | 6px | 4px |
| drawer | projectAction | box.x | 255 | 251 |
| drawer | projectAction | box.y | 402 | 400 |
| drawer | projectAction | box.width | 20 | 24 |
| drawer | projectAction | box.height | 20 | 24 |
| drawer | secondary | padding | 8px | 6px 8px |
| drawer | secondary | text-align | left | start |
| drawer | footer | font-size | 16px | 14px |
| drawer | footer | line-height | 24px | 20px |
| drawer | userRow | padding | 8px | 6px 8px |
| drawer | userRow | cursor | default | pointer |
| drawer | userRow | text-align | left | start |
| drawer | avatar | border-radius | 10px | 9999px |
| drawer | avatar | cursor | default | pointer |
| drawer | avatar | overflow | hidden | visible |
| drawer | avatar | text-align | left | start |
| drawer | userName | cursor | default | pointer |
| drawer | userName | text-align | left | start |
| drawer | userEmail | cursor | default | pointer |
| drawer | userEmail | text-align | left | start |
| drawer | userChevron | cursor | default | pointer |
| drawer | userChevron | text-align | left | start |
| drawer | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerProjectMenu | popup | value | {"box":{"x":83,"y":426,"width":192,"height":115},"name":"labelled by button[dropdown-menu-trigger] \"More\"","items":["menuitem div \"View Project\"","menuitem div \"Share Project\"","menuitem div \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"View ProjectShare ProjectDelete Project\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} | {"box":{"x":83,"y":428,"width":192,"height":103},"name":"Design Engineering","items":["menuitem a \"View Project\"","menuitem button \"Share Project\"","menuitem button \"Delete Project\""],"focus":"div role=menu[dropdown-menu-content] \"Design Engineering\"","icons":["d2c4db58 16","d4851608 16","e5d5c070 16"]} |
| drawerProjectMenu | triggerBox | value | {"x":255,"y":402,"width":20,"height":20} | {"x":251,"y":400,"width":24,"height":24} |
| drawerProjectMenu | popup | display | block | flex |
| drawerProjectMenu | popup | height | 115px | 103px |
| drawerProjectMenu | popup | margin | 0px | 4px 0px 5px 5px |
| drawerProjectMenu | popup | font-size | 16px | 14px |
| drawerProjectMenu | popup | line-height | 24px | 20px |
| drawerProjectMenu | popup | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | popup | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | popup | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | popup | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerProjectMenu | popup | border-radius | 8px | 10px |
| drawerProjectMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerProjectMenu | popup | position | static | fixed |
| drawerProjectMenu | popup | top | auto | 0px |
| drawerProjectMenu | popup | box.y | 426 | 428 |
| drawerProjectMenu | popup | box.height | 115 | 103 |
| drawerProjectMenu | item | height | 32px | 28px |
| drawerProjectMenu | item | padding | 6px 8px | 4px 6px |
| drawerProjectMenu | item | gap | 8px | 6px |
| drawerProjectMenu | item | border-radius | 6px | 8px |
| drawerProjectMenu | item | box.y | 431 | 433 |
| drawerProjectMenu | item | box.height | 32 | 28 |
| drawerProjectMenu | itemIcon | box.x | 96 | 94 |
| drawerProjectMenu | separator | font-size | 16px | 14px |
| drawerProjectMenu | separator | line-height | 24px | 20px |
| drawerProjectMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerProjectMenu | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerProjectMenu | separator | box.y | 499 | 493 |
| drawerUserMenu | popup | value | {"box":{"x":8,"y":371,"width":271,"height":242.5},"name":"labelled by button[dropdown-menu-trigger] \"shadcnm@example.com\"","items":["menuitem div \"Upgrade to Pro\"","menuitem div \"Account\"","menuitem div \"Billing\"","menuitem div \"Notifications\"","menuitem div \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} | {"box":{"x":8,"y":390.5,"width":271,"height":222.5},"name":"labelled by button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","items":["menuitem button \"Upgrade to Pro\"","menuitem button \"Account\"","menuitem button \"Billing\"","menuitem button \"Notifications\"","menuitem button \"Log out\""],"focus":"div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \"","icons":["d595bc30 16","a0776a72 16","7c101985 16","be371841 16","9baea708 16"]} |
| drawerUserMenu | popup | display | block | flex |
| drawerUserMenu | popup | height | 242.5px | 222.5px |
| drawerUserMenu | popup | margin | 0px | 5px 0px 4px 5px |
| drawerUserMenu | popup | font-size | 16px | 14px |
| drawerUserMenu | popup | line-height | 24px | 20px |
| drawerUserMenu | popup | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | popup | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | popup | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | popup | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | popup | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerUserMenu | popup | position | static | fixed |
| drawerUserMenu | popup | top | auto | 0px |
| drawerUserMenu | popup | box.y | 371 | 390.5 |
| drawerUserMenu | popup | box.height | 242.5 | 222.5 |
| drawerUserMenu | label | display | block | flex |
| drawerUserMenu | label | padding | 0px | 6px 4px |
| drawerUserMenu | label | gap | normal | 8px |
| drawerUserMenu | label | box.y | 376 | 395.5 |
| drawerUserMenu | item | height | 32px | 28px |
| drawerUserMenu | item | padding | 6px 8px | 4px 6px |
| drawerUserMenu | item | gap | 8px | 6px |
| drawerUserMenu | item | border-radius | 6px | 8px |
| drawerUserMenu | item | box.y | 430.5 | 450 |
| drawerUserMenu | item | box.height | 32 | 28 |
| drawerUserMenu | itemIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| drawerUserMenu | itemIcon | box.x | 21 | 19 |
| drawerUserMenu | itemIcon | box.y | 438.5 | 456 |
| drawerUserMenu | separator | font-size | 16px | 14px |
| drawerUserMenu | separator | line-height | 24px | 20px |
| drawerUserMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerUserMenu | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerUserMenu | separator | box.y | 425.5 | 445 |
