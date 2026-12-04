# Sidebar 14: shadcn against RemixCN after

Chromium 156.0.8078.4 (shadcn) and 156.0.8078.4 (RemixCN). Colors as painted sRGB; font families left out.

## standalone-desktop-light

Focus order by name differs. shadcn: Build Your Application → Toggle Sidebar → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → outside the block → Build Your Application. RemixCN: Build Your Application → Toggle Sidebar → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → outside the block → Build Your Application.

Collapsed focus order by name differs. shadcn: Build Your Application → Toggle Sidebar → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → outside the block → Build Your Application. RemixCN: Build Your Application → Toggle Sidebar → outside the block → Build Your Application.

Motion, railMotion:

- shadcn: []
- RemixCN: []

Motion, reopenMotion:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition right 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition left 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Table of ContentsGetting StartedInstalla\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Table of Contents\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition right 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition left 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 26.351273177294928ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 26.351273177294928ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Table of ContentsGetting StartedInstalla\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Table of Contents\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 68.6065917803967ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, sidebarSide, hover, linkHover, keyboardFocus, afterEnter, railBox, scrolled, reopened, railCollapse, railReopen.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | links | value | ["a Getting Started","a Installation","a Project Structure","a Build Your Application","a Routing","a Data Fetching","a Rendering","a Caching","a Styling","a Optimizing","a Configuring","a Testing","a Authentication","a Deploying","a Upgrading","a Examples","a API Reference","a Components","a File Conventions","a Functions","a next.config.js Options","a CLI","a Edge Runtime","a Architecture","a Accessibility","a Fast Refresh","a Next.js Compiler","a Supported Browsers","a Turbopack","a Community","a Contribution Guide"] | ["a Getting Started","a Installation","a Project Structure","a Build Your Application","a Routing","a Data Fetching aria-current=page","a Rendering","a Caching","a Styling","a Optimizing","a Configuring","a Testing","a Authentication","a Deploying","a Upgrading","a Examples","a API Reference","a Components","a File Conventions","a Functions","a Configuration Options","a CLI","a Edge Runtime","a Architecture","a Accessibility","a Fast Refresh","a Compiler","a Supported Browsers","a Bundler","a Community","a Contribution Guide"] |
| behavior | focusOrder | value | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"next.config.js Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Next.js Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Turbopack\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","body: the browser's own controls","wraps to stop 1, a[breadcrumb-link] \"Build Your Application\""] | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"Configuration Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Bundler\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","body: the browser's own controls","wraps to stop 1, a[breadcrumb-link] \"Build Your Application\""] |
| behavior | subFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} |
| behavior | sectionFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(10, 10, 10)"} |
| behavior | activeFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} |
| behavior | rail | value | {"cursor":"e-resize","background-color":"rgba(0, 0, 0, 0)","position":"absolute","width":"16px","transform":"none","translate":"-50%","after":{"left":"8px","width":"2px","background":"rgb(229, 229, 229)","inset":"0px 6px 0px 8px"}} | {"cursor":"e-resize","background-color":"rgba(0, 0, 0, 0)","position":"absolute","width":"16px","transform":"none","translate":"-50%","after":{"left":"7px","width":"2px","background":"rgb(229, 229, 229)","inset":"0px 7px"}} |
| behavior | triggerKeyboard | value | {"tabsToTrigger":2,"focusStyles":{"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(0, 0, 0)"},"name":"Toggle Sidebar","expandedBefore":null,"afterEnter":{"state":"collapsed","expanded":null,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""},"afterSpace":{"state":"expanded","expanded":null,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""}} | {"tabsToTrigger":2,"focusStyles":{"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(10, 10, 10)"},"name":"Toggle Sidebar","expandedBefore":"true","afterEnter":{"state":"collapsed","expanded":"false","focus":"button[sidebar-trigger] \"Toggle Sidebar\""},"afterSpace":{"state":"expanded","expanded":"true","focus":"button[sidebar-trigger] \"Toggle Sidebar\""}} |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | rotate | 180deg | none |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | groupLabel | gap | normal | 8px |
| rest | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| rest | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | section | padding | 8px | 6px 8px |
| rest | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | section | text-align | left | start |
| rest | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sub | box.x | 1048 | 1047 |
| rest | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | subItem | box.x | 1059 | 1058 |
| rest | subLink | padding | 0px 8px | 4px 8px |
| rest | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | activeSubLink | padding | 0px 8px | 4px 8px |
| rest | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | margin | 0px -4px 0px 697px | 0px -4px 0px 712.156px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTrigger | rotate | 180deg | none |
| rest | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| rest | breadcrumb | width | 263px | 247.844px |
| rest | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumb | box.width | 263 | 247.84 |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbItem | display | block | flex |
| rest | breadcrumbItem | width | 139px | 134.672px |
| rest | breadcrumbItem | gap | 6px | 4px |
| rest | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbItem | box.width | 139 | 134.67 |
| rest | breadcrumbLink | display | inline | block |
| rest | breadcrumbLink | width | auto | 134.672px |
| rest | breadcrumbLink | height | auto | 20px |
| rest | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbLink | box.y | 22.5 | 21.5 |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbLink | box.height | 18 | 20 |
| rest | breadcrumbSeparator | display | block | flex |
| rest | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparator | box.x | 165 | 156.67 |
| rest | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparatorIcon | box.x | 165 | 156.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.x | 189 | 176.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | rotate | 180deg | none |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsed | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | section | padding | 8px | 6px 8px |
| collapsed | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | section | text-align | left | start |
| collapsed | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sub | box.x | 1304 | 1303 |
| collapsed | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | subItem | box.x | 1315 | 1314 |
| collapsed | subLink | padding | 0px 8px | 4px 8px |
| collapsed | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | activeSubLink | padding | 0px 8px | 4px 8px |
| collapsed | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | margin | 0px -4px 0px 953px | 0px -4px 0px 968.156px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTrigger | rotate | 180deg | none |
| collapsed | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| collapsed | breadcrumb | width | 263px | 247.844px |
| collapsed | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumb | box.width | 263 | 247.84 |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbItem | display | block | flex |
| collapsed | breadcrumbItem | width | 139px | 134.672px |
| collapsed | breadcrumbItem | gap | 6px | 4px |
| collapsed | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbItem | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | display | inline | block |
| collapsed | breadcrumbLink | width | auto | 134.672px |
| collapsed | breadcrumbLink | height | auto | 20px |
| collapsed | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbLink | box.y | 22.5 | 21.5 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparator | box.x | 165 | 156.67 |
| collapsed | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparatorIcon | box.x | 165 | 156.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumbPage | box.x | 189 | 176.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | focusOrder | value | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"next.config.js Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Next.js Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Turbopack\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","body: the browser's own controls","wraps to stop 1, a[breadcrumb-link] \"Build Your Application\""] | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, a[breadcrumb-link] \"Build Your Application\""] |

## standalone-desktop-dark

Focus order by name differs. shadcn: Build Your Application → Toggle Sidebar → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → outside the block → Build Your Application. RemixCN: Build Your Application → Toggle Sidebar → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → outside the block → Build Your Application.

Collapsed focus order by name differs. shadcn: Build Your Application → Toggle Sidebar → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → outside the block → Build Your Application. RemixCN: Build Your Application → Toggle Sidebar → outside the block → Build Your Application.

Motion, railMotion:

- shadcn: []
- RemixCN: []

Motion, reopenMotion:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition right 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition left 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Table of ContentsGetting StartedInstalla\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Table of Contents\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition right 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition left 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 26.234259807529014ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 26.234259807529014ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Table of ContentsGetting StartedInstalla\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Table of Contents\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 68.56297629157909ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, sidebarSide, hover, linkHover, keyboardFocus, afterEnter, railBox, scrolled, reopened, railCollapse, railReopen.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | links | value | ["a Getting Started","a Installation","a Project Structure","a Build Your Application","a Routing","a Data Fetching","a Rendering","a Caching","a Styling","a Optimizing","a Configuring","a Testing","a Authentication","a Deploying","a Upgrading","a Examples","a API Reference","a Components","a File Conventions","a Functions","a next.config.js Options","a CLI","a Edge Runtime","a Architecture","a Accessibility","a Fast Refresh","a Next.js Compiler","a Supported Browsers","a Turbopack","a Community","a Contribution Guide"] | ["a Getting Started","a Installation","a Project Structure","a Build Your Application","a Routing","a Data Fetching aria-current=page","a Rendering","a Caching","a Styling","a Optimizing","a Configuring","a Testing","a Authentication","a Deploying","a Upgrading","a Examples","a API Reference","a Components","a File Conventions","a Functions","a Configuration Options","a CLI","a Edge Runtime","a Architecture","a Accessibility","a Fast Refresh","a Compiler","a Supported Browsers","a Bundler","a Community","a Contribution Guide"] |
| behavior | focusOrder | value | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"next.config.js Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Next.js Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Turbopack\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","body: the browser's own controls","wraps to stop 1, a[breadcrumb-link] \"Build Your Application\""] | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"Configuration Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Bundler\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","body: the browser's own controls","wraps to stop 1, a[breadcrumb-link] \"Build Your Application\""] |
| behavior | subFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} |
| behavior | sectionFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(250, 250, 250)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(250, 250, 250)"} |
| behavior | activeFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} |
| behavior | rail | value | {"cursor":"e-resize","background-color":"rgba(0, 0, 0, 0)","position":"absolute","width":"16px","transform":"none","translate":"-50%","after":{"left":"8px","width":"2px","background":"rgba(245, 255, 255, 0.1)","inset":"0px 6px 0px 8px"}} | {"cursor":"e-resize","background-color":"rgba(0, 0, 0, 0)","position":"absolute","width":"16px","transform":"none","translate":"-50%","after":{"left":"7px","width":"2px","background":"rgba(245, 255, 255, 0.1)","inset":"0px 7px"}} |
| behavior | triggerKeyboard | value | {"tabsToTrigger":2,"focusStyles":{"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(255, 255, 255)"},"name":"Toggle Sidebar","expandedBefore":null,"afterEnter":{"state":"collapsed","expanded":null,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""},"afterSpace":{"state":"expanded","expanded":null,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""}} | {"tabsToTrigger":2,"focusStyles":{"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(250, 250, 250)"},"name":"Toggle Sidebar","expandedBefore":"true","afterEnter":{"state":"collapsed","expanded":"false","focus":"button[sidebar-trigger] \"Toggle Sidebar\""},"afterSpace":{"state":"expanded","expanded":"true","focus":"button[sidebar-trigger] \"Toggle Sidebar\""}} |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | gap | rotate | 180deg | none |
| rest | groupLabel | gap | normal | 8px |
| rest | section | padding | 8px | 6px 8px |
| rest | section | text-align | left | start |
| rest | sub | box.x | 1048 | 1047 |
| rest | subItem | box.x | 1059 | 1058 |
| rest | subLink | padding | 0px 8px | 4px 8px |
| rest | activeSubLink | padding | 0px 8px | 4px 8px |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | margin | 0px -4px 0px 697px | 0px -4px 0px 712.156px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTrigger | rotate | 180deg | none |
| rest | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| rest | breadcrumb | width | 263px | 247.844px |
| rest | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | breadcrumb | box.width | 263 | 247.84 |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbItem | display | block | flex |
| rest | breadcrumbItem | width | 139px | 134.672px |
| rest | breadcrumbItem | gap | 6px | 4px |
| rest | breadcrumbItem | box.width | 139 | 134.67 |
| rest | breadcrumbLink | display | inline | block |
| rest | breadcrumbLink | width | auto | 134.672px |
| rest | breadcrumbLink | height | auto | 20px |
| rest | breadcrumbLink | box.y | 22.5 | 21.5 |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbLink | box.height | 18 | 20 |
| rest | breadcrumbSeparator | display | block | flex |
| rest | breadcrumbSeparator | box.x | 165 | 156.67 |
| rest | breadcrumbSeparatorIcon | box.x | 165 | 156.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | box.x | 189 | 176.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | gap | rotate | 180deg | none |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | section | padding | 8px | 6px 8px |
| collapsed | section | text-align | left | start |
| collapsed | sub | box.x | 1304 | 1303 |
| collapsed | subItem | box.x | 1315 | 1314 |
| collapsed | subLink | padding | 0px 8px | 4px 8px |
| collapsed | activeSubLink | padding | 0px 8px | 4px 8px |
| collapsed | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | margin | 0px -4px 0px 953px | 0px -4px 0px 968.156px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTrigger | rotate | 180deg | none |
| collapsed | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| collapsed | breadcrumb | width | 263px | 247.844px |
| collapsed | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | breadcrumb | box.width | 263 | 247.84 |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbItem | display | block | flex |
| collapsed | breadcrumbItem | width | 139px | 134.672px |
| collapsed | breadcrumbItem | gap | 6px | 4px |
| collapsed | breadcrumbItem | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | display | inline | block |
| collapsed | breadcrumbLink | width | auto | 134.672px |
| collapsed | breadcrumbLink | height | auto | 20px |
| collapsed | breadcrumbLink | box.y | 22.5 | 21.5 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | box.x | 165 | 156.67 |
| collapsed | breadcrumbSeparatorIcon | box.x | 165 | 156.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | box.x | 189 | 176.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | focusOrder | value | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"next.config.js Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Next.js Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Turbopack\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","body: the browser's own controls","wraps to stop 1, a[breadcrumb-link] \"Build Your Application\""] | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, a[breadcrumb-link] \"Build Your Application\""] |

## standalone-tablet-light

Focus order by name differs. shadcn: Build Your Application → Toggle Sidebar → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → outside the block → Build Your Application. RemixCN: Build Your Application → Toggle Sidebar → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → outside the block → Build Your Application.

Collapsed focus order by name differs. shadcn: Build Your Application → Toggle Sidebar → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → outside the block → Build Your Application. RemixCN: Build Your Application → Toggle Sidebar → outside the block → Build Your Application.

Motion, railMotion:

- shadcn: []
- RemixCN: []

Motion, reopenMotion:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition right 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition left 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Table of ContentsGetting StartedInstalla\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Table of Contents\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition right 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition left 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 26.339152945914293ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 26.339152945914293ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Table of ContentsGetting StartedInstalla\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Table of Contents\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 68.42610173801145ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, sidebarSide, hover, linkHover, keyboardFocus, afterEnter, railBox, scrolled, reopened, railCollapse, railReopen.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | links | value | ["a Getting Started","a Installation","a Project Structure","a Build Your Application","a Routing","a Data Fetching","a Rendering","a Caching","a Styling","a Optimizing","a Configuring","a Testing","a Authentication","a Deploying","a Upgrading","a Examples","a API Reference","a Components","a File Conventions","a Functions","a next.config.js Options","a CLI","a Edge Runtime","a Architecture","a Accessibility","a Fast Refresh","a Next.js Compiler","a Supported Browsers","a Turbopack","a Community","a Contribution Guide"] | ["a Getting Started","a Installation","a Project Structure","a Build Your Application","a Routing","a Data Fetching aria-current=page","a Rendering","a Caching","a Styling","a Optimizing","a Configuring","a Testing","a Authentication","a Deploying","a Upgrading","a Examples","a API Reference","a Components","a File Conventions","a Functions","a Configuration Options","a CLI","a Edge Runtime","a Architecture","a Accessibility","a Fast Refresh","a Compiler","a Supported Browsers","a Bundler","a Community","a Contribution Guide"] |
| behavior | focusOrder | value | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"next.config.js Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Next.js Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Turbopack\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","body: the browser's own controls","wraps to stop 1, a[breadcrumb-link] \"Build Your Application\""] | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"Configuration Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Bundler\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","body: the browser's own controls","wraps to stop 1, a[breadcrumb-link] \"Build Your Application\""] |
| behavior | subFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} |
| behavior | sectionFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(10, 10, 10)"} |
| behavior | activeFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} |
| behavior | rail | value | {"cursor":"e-resize","background-color":"rgba(0, 0, 0, 0)","position":"absolute","width":"16px","transform":"none","translate":"-50%","after":{"left":"8px","width":"2px","background":"rgb(229, 229, 229)","inset":"0px 6px 0px 8px"}} | {"cursor":"e-resize","background-color":"rgba(0, 0, 0, 0)","position":"absolute","width":"16px","transform":"none","translate":"-50%","after":{"left":"7px","width":"2px","background":"rgb(229, 229, 229)","inset":"0px 7px"}} |
| behavior | triggerKeyboard | value | {"tabsToTrigger":2,"focusStyles":{"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(0, 0, 0)"},"name":"Toggle Sidebar","expandedBefore":null,"afterEnter":{"state":"collapsed","expanded":null,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""},"afterSpace":{"state":"expanded","expanded":null,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""}} | {"tabsToTrigger":2,"focusStyles":{"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(10, 10, 10)"},"name":"Toggle Sidebar","expandedBefore":"true","afterEnter":{"state":"collapsed","expanded":"false","focus":"button[sidebar-trigger] \"Toggle Sidebar\""},"afterSpace":{"state":"expanded","expanded":"true","focus":"button[sidebar-trigger] \"Toggle Sidebar\""}} |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | rotate | 180deg | none |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | groupLabel | gap | normal | 8px |
| rest | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| rest | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | section | padding | 8px | 6px 8px |
| rest | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | section | text-align | left | start |
| rest | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sub | box.x | 536 | 535 |
| rest | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | subItem | box.x | 547 | 546 |
| rest | subLink | padding | 0px 8px | 4px 8px |
| rest | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | activeSubLink | padding | 0px 8px | 4px 8px |
| rest | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | margin | 0px -4px 0px 185px | 0px -4px 0px 200.156px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTrigger | rotate | 180deg | none |
| rest | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| rest | breadcrumb | width | 263px | 247.844px |
| rest | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumb | box.width | 263 | 247.84 |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbItem | display | block | flex |
| rest | breadcrumbItem | width | 139px | 134.672px |
| rest | breadcrumbItem | gap | 6px | 4px |
| rest | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbItem | box.width | 139 | 134.67 |
| rest | breadcrumbLink | display | inline | block |
| rest | breadcrumbLink | width | auto | 134.672px |
| rest | breadcrumbLink | height | auto | 20px |
| rest | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbLink | box.y | 22.5 | 21.5 |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbLink | box.height | 18 | 20 |
| rest | breadcrumbSeparator | display | block | flex |
| rest | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparator | box.x | 165 | 156.67 |
| rest | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparatorIcon | box.x | 165 | 156.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.x | 189 | 176.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | rotate | 180deg | none |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsed | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | section | padding | 8px | 6px 8px |
| collapsed | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | section | text-align | left | start |
| collapsed | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sub | box.x | 792 | 791 |
| collapsed | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | subItem | box.x | 803 | 802 |
| collapsed | subLink | padding | 0px 8px | 4px 8px |
| collapsed | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | activeSubLink | padding | 0px 8px | 4px 8px |
| collapsed | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | margin | 0px -4px 0px 441px | 0px -4px 0px 456.156px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTrigger | rotate | 180deg | none |
| collapsed | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| collapsed | breadcrumb | width | 263px | 247.844px |
| collapsed | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumb | box.width | 263 | 247.84 |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbItem | display | block | flex |
| collapsed | breadcrumbItem | width | 139px | 134.672px |
| collapsed | breadcrumbItem | gap | 6px | 4px |
| collapsed | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbItem | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | display | inline | block |
| collapsed | breadcrumbLink | width | auto | 134.672px |
| collapsed | breadcrumbLink | height | auto | 20px |
| collapsed | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbLink | box.y | 22.5 | 21.5 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparator | box.x | 165 | 156.67 |
| collapsed | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparatorIcon | box.x | 165 | 156.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumbPage | box.x | 189 | 176.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | focusOrder | value | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"next.config.js Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Next.js Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Turbopack\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","body: the browser's own controls","wraps to stop 1, a[breadcrumb-link] \"Build Your Application\""] | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, a[breadcrumb-link] \"Build Your Application\""] |

## standalone-tablet-dark

Focus order by name differs. shadcn: Build Your Application → Toggle Sidebar → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → outside the block → Build Your Application. RemixCN: Build Your Application → Toggle Sidebar → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → outside the block → Build Your Application.

Collapsed focus order by name differs. shadcn: Build Your Application → Toggle Sidebar → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → outside the block → Build Your Application. RemixCN: Build Your Application → Toggle Sidebar → outside the block → Build Your Application.

Motion, railMotion:

- shadcn: []
- RemixCN: []

Motion, reopenMotion:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition right 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition left 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Table of ContentsGetting StartedInstalla\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Table of Contents\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition right 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition left 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 26.214117635590597ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 26.214117635590597ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Table of ContentsGetting StartedInstalla\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Table of Contents\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 68.4871167998206ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, sidebarSide, hover, linkHover, keyboardFocus, afterEnter, railBox, scrolled, reopened, railCollapse, railReopen.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | links | value | ["a Getting Started","a Installation","a Project Structure","a Build Your Application","a Routing","a Data Fetching","a Rendering","a Caching","a Styling","a Optimizing","a Configuring","a Testing","a Authentication","a Deploying","a Upgrading","a Examples","a API Reference","a Components","a File Conventions","a Functions","a next.config.js Options","a CLI","a Edge Runtime","a Architecture","a Accessibility","a Fast Refresh","a Next.js Compiler","a Supported Browsers","a Turbopack","a Community","a Contribution Guide"] | ["a Getting Started","a Installation","a Project Structure","a Build Your Application","a Routing","a Data Fetching aria-current=page","a Rendering","a Caching","a Styling","a Optimizing","a Configuring","a Testing","a Authentication","a Deploying","a Upgrading","a Examples","a API Reference","a Components","a File Conventions","a Functions","a Configuration Options","a CLI","a Edge Runtime","a Architecture","a Accessibility","a Fast Refresh","a Compiler","a Supported Browsers","a Bundler","a Community","a Contribution Guide"] |
| behavior | focusOrder | value | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"next.config.js Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Next.js Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Turbopack\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","body: the browser's own controls","wraps to stop 1, a[breadcrumb-link] \"Build Your Application\""] | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"Configuration Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Bundler\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","body: the browser's own controls","wraps to stop 1, a[breadcrumb-link] \"Build Your Application\""] |
| behavior | subFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} |
| behavior | sectionFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(250, 250, 250)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(250, 250, 250)"} |
| behavior | activeFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} |
| behavior | rail | value | {"cursor":"e-resize","background-color":"rgba(0, 0, 0, 0)","position":"absolute","width":"16px","transform":"none","translate":"-50%","after":{"left":"8px","width":"2px","background":"rgba(245, 255, 255, 0.1)","inset":"0px 6px 0px 8px"}} | {"cursor":"e-resize","background-color":"rgba(0, 0, 0, 0)","position":"absolute","width":"16px","transform":"none","translate":"-50%","after":{"left":"7px","width":"2px","background":"rgba(245, 255, 255, 0.1)","inset":"0px 7px"}} |
| behavior | triggerKeyboard | value | {"tabsToTrigger":2,"focusStyles":{"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(255, 255, 255)"},"name":"Toggle Sidebar","expandedBefore":null,"afterEnter":{"state":"collapsed","expanded":null,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""},"afterSpace":{"state":"expanded","expanded":null,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""}} | {"tabsToTrigger":2,"focusStyles":{"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(250, 250, 250)"},"name":"Toggle Sidebar","expandedBefore":"true","afterEnter":{"state":"collapsed","expanded":"false","focus":"button[sidebar-trigger] \"Toggle Sidebar\""},"afterSpace":{"state":"expanded","expanded":"true","focus":"button[sidebar-trigger] \"Toggle Sidebar\""}} |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | gap | rotate | 180deg | none |
| rest | groupLabel | gap | normal | 8px |
| rest | section | padding | 8px | 6px 8px |
| rest | section | text-align | left | start |
| rest | sub | box.x | 536 | 535 |
| rest | subItem | box.x | 547 | 546 |
| rest | subLink | padding | 0px 8px | 4px 8px |
| rest | activeSubLink | padding | 0px 8px | 4px 8px |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | margin | 0px -4px 0px 185px | 0px -4px 0px 200.156px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTrigger | rotate | 180deg | none |
| rest | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| rest | breadcrumb | width | 263px | 247.844px |
| rest | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | breadcrumb | box.width | 263 | 247.84 |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbItem | display | block | flex |
| rest | breadcrumbItem | width | 139px | 134.672px |
| rest | breadcrumbItem | gap | 6px | 4px |
| rest | breadcrumbItem | box.width | 139 | 134.67 |
| rest | breadcrumbLink | display | inline | block |
| rest | breadcrumbLink | width | auto | 134.672px |
| rest | breadcrumbLink | height | auto | 20px |
| rest | breadcrumbLink | box.y | 22.5 | 21.5 |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbLink | box.height | 18 | 20 |
| rest | breadcrumbSeparator | display | block | flex |
| rest | breadcrumbSeparator | box.x | 165 | 156.67 |
| rest | breadcrumbSeparatorIcon | box.x | 165 | 156.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | box.x | 189 | 176.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | gap | rotate | 180deg | none |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | section | padding | 8px | 6px 8px |
| collapsed | section | text-align | left | start |
| collapsed | sub | box.x | 792 | 791 |
| collapsed | subItem | box.x | 803 | 802 |
| collapsed | subLink | padding | 0px 8px | 4px 8px |
| collapsed | activeSubLink | padding | 0px 8px | 4px 8px |
| collapsed | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | margin | 0px -4px 0px 441px | 0px -4px 0px 456.156px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTrigger | rotate | 180deg | none |
| collapsed | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| collapsed | breadcrumb | width | 263px | 247.844px |
| collapsed | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | breadcrumb | box.width | 263 | 247.84 |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbItem | display | block | flex |
| collapsed | breadcrumbItem | width | 139px | 134.672px |
| collapsed | breadcrumbItem | gap | 6px | 4px |
| collapsed | breadcrumbItem | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | display | inline | block |
| collapsed | breadcrumbLink | width | auto | 134.672px |
| collapsed | breadcrumbLink | height | auto | 20px |
| collapsed | breadcrumbLink | box.y | 22.5 | 21.5 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | box.x | 165 | 156.67 |
| collapsed | breadcrumbSeparatorIcon | box.x | 165 | 156.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | box.x | 189 | 176.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | focusOrder | value | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"next.config.js Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Next.js Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Turbopack\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","body: the browser's own controls","wraps to stop 1, a[breadcrumb-link] \"Build Your Application\""] | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, a[breadcrumb-link] \"Build Your Application\""] |

## standalone-phone-light

Focus order by name, the same on both: Toggle Sidebar → outside the block → Toggle Sidebar.

Drawer focus order by name differs. shadcn: SidebarDisplays the mobile sidebar.Table → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Getting Started. RemixCN: Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Getting Started.

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerCloseMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, links, focusOrder, drawerScrolled, drawerStillOpen, drawerClosed, drawerOutsideClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | sidebarSide | value | [] | ["right null null mobile"] |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","side":null,"box":{"x":102,"y":0,"width":288,"height":844},"fromRightEdge":0,"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"1px solid rgb(229, 229, 229)","border-right":"none"},"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\""} | {"tag":"dialog","role":null,"modal":null,"name":"c92-title","side":"right","box":{"x":102,"y":0,"width":288,"height":844},"fromRightEdge":0,"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"1px solid rgb(229, 229, 229)","border-right":"none"},"focus":"a[sidebar-menu-button] \"Getting Started\""} |
| behavior | drawerFocusOrder | value | ["starts on div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"next.config.js Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Next.js Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Turbopack\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","wraps to stop 2, a[sidebar-menu-button] \"Getting Started\""] | ["starts on a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"Configuration Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Bundler\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","wraps to stop 1, a[sidebar-menu-button] \"Getting Started\""] |
| behavior | drawerSubFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerAria | value | - dialog "Sidebar":   - heading "Sidebar" [level=2]   - paragraph: Displays the mobile sidebar.   - text: Table of Contents   - list:     - listitem:       - link "Getting Started":         - /url: "#"       - list:         - listitem:           - link "Installation":             - /url: "#"         - listitem:           - link "Project Structure":             - /url: "#"     - listitem:       - link "Build Your Application":         - /url: "#"       - list:         - listitem:           - link "Routing":             - /url: "#"         - listitem:           - link "Data Fetching":             - /url: "#"         - listitem:           - link "Rendering":             - /url: "#"         - listitem:           - link "Caching":             - /url: "#"         - listitem:           - link "Styling":             - /url: "#"         - listitem:           - link "Optimizing":             - /url: "#"         - listitem:           - link "Configuring":             - /url: "#"         - listitem:           - link "Testing":             - /url: "#"         - listitem:           - link "Authentication":             - /url: "#"         - listitem:           - link "Deploying":             - /url: "#"         - listitem:           - link "Upgrading":             - /url: "#"         - listitem:           - link "Examples":             - /url: "#"     - listitem:       - link "API Reference":         - /url: "#"       - list:         - listitem:           - link "Components":             - /url: "#"         - listitem:           - link "File Conventions":             - /url: "#"         - listitem:           - link "Functions":             - /url: "#"         - listitem:           - link "next.config.js Options":             - /url: "#"         - listitem:           - link "CLI":             - /url: "#"         - listitem:           - link "Edge Runtime":             - /url: "#"     - listitem:       - link "Architecture":         - /url: "#"       - list:         - listitem:           - link "Accessibility":             - /url: "#"         - listitem:           - link "Fast Refresh":             - /url: "#"         - listitem:           - link "Next.js Compiler":             - /url: "#"         - listitem:           - link "Supported Browsers":             - /url: "#"         - listitem:           - link "Turbopack":             - /url: "#"     - listitem:       - link "Community":         - /url: "#"       - list:         - listitem:           - link "Contribution Guide":             - /url: "#" | - dialog "Sidebar":   - heading "Sidebar" [level=2]   - paragraph: Displays the mobile sidebar.   - text: Table of Contents   - list "Table of Contents":     - listitem:       - link "Getting Started":         - /url: "#"       - list:         - listitem:           - link "Installation":             - /url: "#"         - listitem:           - link "Project Structure":             - /url: "#"     - listitem:       - link "Build Your Application":         - /url: "#"       - list:         - listitem:           - link "Routing":             - /url: "#"         - listitem:           - link "Data Fetching":             - /url: "#"         - listitem:           - link "Rendering":             - /url: "#"         - listitem:           - link "Caching":             - /url: "#"         - listitem:           - link "Styling":             - /url: "#"         - listitem:           - link "Optimizing":             - /url: "#"         - listitem:           - link "Configuring":             - /url: "#"         - listitem:           - link "Testing":             - /url: "#"         - listitem:           - link "Authentication":             - /url: "#"         - listitem:           - link "Deploying":             - /url: "#"         - listitem:           - link "Upgrading":             - /url: "#"         - listitem:           - link "Examples":             - /url: "#"     - listitem:       - link "API Reference":         - /url: "#"       - list:         - listitem:           - link "Components":             - /url: "#"         - listitem:           - link "File Conventions":             - /url: "#"         - listitem:           - link "Functions":             - /url: "#"         - listitem:           - link "Configuration Options":             - /url: "#"         - listitem:           - link "CLI":             - /url: "#"         - listitem:           - link "Edge Runtime":             - /url: "#"     - listitem:       - link "Architecture":         - /url: "#"       - list:         - listitem:           - link "Accessibility":             - /url: "#"         - listitem:           - link "Fast Refresh":             - /url: "#"         - listitem:           - link "Compiler":             - /url: "#"         - listitem:           - link "Supported Browsers":             - /url: "#"         - listitem:           - link "Bundler":             - /url: "#"     - listitem:       - link "Community":         - /url: "#"       - list:         - listitem:           - link "Contribution Guide":             - /url: "#" |
| behavior | drawerKeyboard | value | {"tabsToTrigger":1,"focusStyles":{"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(0, 0, 0)"},"name":"Toggle Sidebar","expandedBefore":null,"afterEnter":{"open":true,"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"","aria":"- dialog \"Sidebar\":\n  - heading \"Sidebar\" [level=2]\n  - paragraph: Displays the mobile sidebar.\n  - text: Table of Contents\n  - list:\n    - listitem:\n      - link \"Getting Started\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Installation\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Project Structure\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Build Your Application\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Routing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Data Fetching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Rendering\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Caching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Styling\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Optimizing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Configuring\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Testing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Authentication\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Deploying\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Upgrading\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Examples\":\n            - /url: \"#\"\n    - listitem:\n      - link \"API Reference\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Components\":\n            - /url: \"#\"\n        - listitem:\n          - link \"File Conventions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Functions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"next.config.js Options\":\n            - /url: \"#\"\n        - listitem:\n          - link \"CLI\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Edge Runtime\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Architecture\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Accessibility\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Fast Refresh\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Next.js Compiler\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Supported Browsers\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Turbopack\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Community\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Contribution Guide\":\n            - /url: \"#\""},"afterEscape":{"open":false,"focus":"body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""},"spaceFrom":"button[sidebar-trigger] \"Toggle Sidebar\"","afterSpace":{"open":true,"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\""}} | {"tabsToTrigger":1,"focusStyles":{"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(10, 10, 10)"},"name":"Toggle Sidebar","expandedBefore":"false","afterEnter":{"open":true,"focus":"a[sidebar-menu-button] \"Getting Started\"","aria":"- dialog \"Sidebar\":\n  - heading \"Sidebar\" [level=2]\n  - paragraph: Displays the mobile sidebar.\n  - text: Table of Contents\n  - list \"Table of Contents\":\n    - listitem:\n      - link \"Getting Started\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Installation\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Project Structure\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Build Your Application\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Routing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Data Fetching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Rendering\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Caching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Styling\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Optimizing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Configuring\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Testing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Authentication\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Deploying\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Upgrading\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Examples\":\n            - /url: \"#\"\n    - listitem:\n      - link \"API Reference\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Components\":\n            - /url: \"#\"\n        - listitem:\n          - link \"File Conventions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Functions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Configuration Options\":\n            - /url: \"#\"\n        - listitem:\n          - link \"CLI\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Edge Runtime\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Architecture\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Accessibility\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Fast Refresh\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Compiler\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Supported Browsers\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Bundler\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Community\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Contribution Guide\":\n            - /url: \"#\""},"afterEscape":{"open":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""},"spaceFrom":"button[sidebar-trigger] \"Toggle Sidebar\"","afterSpace":{"open":true,"focus":"a[sidebar-menu-button] \"Getting Started\""}} |
| behavior | drawerRail | value | {"buttons":[{"slot":"sidebar-rail","name":"Toggle Sidebar","tabindex":"-1","shown":false,"fromInnerEdge":null,"width":0},{"slot":null,"name":"Close","tabindex":null,"shown":false,"fromInnerEdge":null,"width":0}],"buttonsInTree":0,"clicks":[{"fromInnerEdge":-4,"hit":"div[sheet-overlay]","closed":true},{"fromInnerEdge":1,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false},{"fromInnerEdge":8,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false}]} | {"buttons":[],"buttonsInTree":0,"clicks":[{"fromInnerEdge":-4,"hit":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"","closed":true},{"fromInnerEdge":1,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false},{"fromInnerEdge":8,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false}]} |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | margin | 0px -4px 0px 236px | 0px -4px 0px 238.828px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTrigger | rotate | 180deg | none |
| rest | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| rest | breadcrumb | width | 90px | 87.1719px |
| rest | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumb | box.width | 90 | 87.17 |
| rest | breadcrumbList | width | 90px | 87.1719px |
| rest | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbList | box.width | 90 | 87.17 |
| rest | breadcrumbItem | width | 90px | 87.1719px |
| rest | breadcrumbItem | gap | 6px | 4px |
| rest | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbItem | box.width | 90 | 87.17 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | groupLabel | gap | normal | 8px |
| drawer | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawer | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | section | padding | 8px | 6px 8px |
| drawer | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | section | text-align | left | start |
| drawer | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sub | box.x | 126 | 125 |
| drawer | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | subItem | box.x | 137 | 136 |
| drawer | subLink | padding | 0px 8px | 4px 8px |
| drawer | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | activeSubLink | padding | 0px 8px | 4px 8px |
| drawer | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTrigger | padding | 0px | 4px 0px |
| drawer | sidebarTrigger | margin | 0px -4px 0px 236px | 0px -4px 0px 238.828px |
| drawer | sidebarTrigger | gap | 8px | normal |
| drawer | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | cursor | default | pointer |
| drawer | sidebarTrigger | rotate | 180deg | none |
| drawer | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTriggerIcon | cursor | default | pointer |
| drawer | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| drawer | breadcrumb | width | 90px | 87.1719px |
| drawer | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | breadcrumb | box.width | 90 | 87.17 |
| drawer | breadcrumbList | width | 90px | 87.1719px |
| drawer | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer | breadcrumbList | box.width | 90 | 87.17 |
| drawer | breadcrumbItem | width | 90px | 87.1719px |
| drawer | breadcrumbItem | gap | 6px | 4px |
| drawer | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer | breadcrumbItem | box.width | 90 | 87.17 |
| drawer | breadcrumbPage | width | 90px | 87.1719px |
| drawer | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | breadcrumbPage | box.width | 90 | 87.17 |
| drawer | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |

## standalone-phone-dark

Focus order by name, the same on both: Toggle Sidebar → outside the block → Toggle Sidebar.

Drawer focus order by name differs. shadcn: SidebarDisplays the mobile sidebar.Table → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Getting Started. RemixCN: Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Getting Started.

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerCloseMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, links, focusOrder, drawerScrolled, drawerStillOpen, drawerClosed, drawerOutsideClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | sidebarSide | value | [] | ["right null null mobile"] |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","side":null,"box":{"x":102,"y":0,"width":288,"height":844},"fromRightEdge":0,"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"1px solid rgba(245, 255, 255, 0.1)","border-right":"none"},"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\""} | {"tag":"dialog","role":null,"modal":null,"name":"c92-title","side":"right","box":{"x":102,"y":0,"width":288,"height":844},"fromRightEdge":0,"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"1px solid rgba(245, 255, 255, 0.1)","border-right":"none"},"focus":"a[sidebar-menu-button] \"Getting Started\""} |
| behavior | drawerFocusOrder | value | ["starts on div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"next.config.js Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Next.js Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Turbopack\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","wraps to stop 2, a[sidebar-menu-button] \"Getting Started\""] | ["starts on a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"Configuration Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Bundler\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","wraps to stop 1, a[sidebar-menu-button] \"Getting Started\""] |
| behavior | drawerSubFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerAria | value | - dialog "Sidebar":   - heading "Sidebar" [level=2]   - paragraph: Displays the mobile sidebar.   - text: Table of Contents   - list:     - listitem:       - link "Getting Started":         - /url: "#"       - list:         - listitem:           - link "Installation":             - /url: "#"         - listitem:           - link "Project Structure":             - /url: "#"     - listitem:       - link "Build Your Application":         - /url: "#"       - list:         - listitem:           - link "Routing":             - /url: "#"         - listitem:           - link "Data Fetching":             - /url: "#"         - listitem:           - link "Rendering":             - /url: "#"         - listitem:           - link "Caching":             - /url: "#"         - listitem:           - link "Styling":             - /url: "#"         - listitem:           - link "Optimizing":             - /url: "#"         - listitem:           - link "Configuring":             - /url: "#"         - listitem:           - link "Testing":             - /url: "#"         - listitem:           - link "Authentication":             - /url: "#"         - listitem:           - link "Deploying":             - /url: "#"         - listitem:           - link "Upgrading":             - /url: "#"         - listitem:           - link "Examples":             - /url: "#"     - listitem:       - link "API Reference":         - /url: "#"       - list:         - listitem:           - link "Components":             - /url: "#"         - listitem:           - link "File Conventions":             - /url: "#"         - listitem:           - link "Functions":             - /url: "#"         - listitem:           - link "next.config.js Options":             - /url: "#"         - listitem:           - link "CLI":             - /url: "#"         - listitem:           - link "Edge Runtime":             - /url: "#"     - listitem:       - link "Architecture":         - /url: "#"       - list:         - listitem:           - link "Accessibility":             - /url: "#"         - listitem:           - link "Fast Refresh":             - /url: "#"         - listitem:           - link "Next.js Compiler":             - /url: "#"         - listitem:           - link "Supported Browsers":             - /url: "#"         - listitem:           - link "Turbopack":             - /url: "#"     - listitem:       - link "Community":         - /url: "#"       - list:         - listitem:           - link "Contribution Guide":             - /url: "#" | - dialog "Sidebar":   - heading "Sidebar" [level=2]   - paragraph: Displays the mobile sidebar.   - text: Table of Contents   - list "Table of Contents":     - listitem:       - link "Getting Started":         - /url: "#"       - list:         - listitem:           - link "Installation":             - /url: "#"         - listitem:           - link "Project Structure":             - /url: "#"     - listitem:       - link "Build Your Application":         - /url: "#"       - list:         - listitem:           - link "Routing":             - /url: "#"         - listitem:           - link "Data Fetching":             - /url: "#"         - listitem:           - link "Rendering":             - /url: "#"         - listitem:           - link "Caching":             - /url: "#"         - listitem:           - link "Styling":             - /url: "#"         - listitem:           - link "Optimizing":             - /url: "#"         - listitem:           - link "Configuring":             - /url: "#"         - listitem:           - link "Testing":             - /url: "#"         - listitem:           - link "Authentication":             - /url: "#"         - listitem:           - link "Deploying":             - /url: "#"         - listitem:           - link "Upgrading":             - /url: "#"         - listitem:           - link "Examples":             - /url: "#"     - listitem:       - link "API Reference":         - /url: "#"       - list:         - listitem:           - link "Components":             - /url: "#"         - listitem:           - link "File Conventions":             - /url: "#"         - listitem:           - link "Functions":             - /url: "#"         - listitem:           - link "Configuration Options":             - /url: "#"         - listitem:           - link "CLI":             - /url: "#"         - listitem:           - link "Edge Runtime":             - /url: "#"     - listitem:       - link "Architecture":         - /url: "#"       - list:         - listitem:           - link "Accessibility":             - /url: "#"         - listitem:           - link "Fast Refresh":             - /url: "#"         - listitem:           - link "Compiler":             - /url: "#"         - listitem:           - link "Supported Browsers":             - /url: "#"         - listitem:           - link "Bundler":             - /url: "#"     - listitem:       - link "Community":         - /url: "#"       - list:         - listitem:           - link "Contribution Guide":             - /url: "#" |
| behavior | drawerKeyboard | value | {"tabsToTrigger":1,"focusStyles":{"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(255, 255, 255)"},"name":"Toggle Sidebar","expandedBefore":null,"afterEnter":{"open":true,"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"","aria":"- dialog \"Sidebar\":\n  - heading \"Sidebar\" [level=2]\n  - paragraph: Displays the mobile sidebar.\n  - text: Table of Contents\n  - list:\n    - listitem:\n      - link \"Getting Started\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Installation\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Project Structure\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Build Your Application\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Routing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Data Fetching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Rendering\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Caching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Styling\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Optimizing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Configuring\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Testing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Authentication\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Deploying\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Upgrading\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Examples\":\n            - /url: \"#\"\n    - listitem:\n      - link \"API Reference\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Components\":\n            - /url: \"#\"\n        - listitem:\n          - link \"File Conventions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Functions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"next.config.js Options\":\n            - /url: \"#\"\n        - listitem:\n          - link \"CLI\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Edge Runtime\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Architecture\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Accessibility\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Fast Refresh\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Next.js Compiler\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Supported Browsers\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Turbopack\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Community\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Contribution Guide\":\n            - /url: \"#\""},"afterEscape":{"open":false,"focus":"body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""},"spaceFrom":"button[sidebar-trigger] \"Toggle Sidebar\"","afterSpace":{"open":true,"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\""}} | {"tabsToTrigger":1,"focusStyles":{"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(250, 250, 250)"},"name":"Toggle Sidebar","expandedBefore":"false","afterEnter":{"open":true,"focus":"a[sidebar-menu-button] \"Getting Started\"","aria":"- dialog \"Sidebar\":\n  - heading \"Sidebar\" [level=2]\n  - paragraph: Displays the mobile sidebar.\n  - text: Table of Contents\n  - list \"Table of Contents\":\n    - listitem:\n      - link \"Getting Started\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Installation\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Project Structure\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Build Your Application\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Routing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Data Fetching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Rendering\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Caching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Styling\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Optimizing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Configuring\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Testing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Authentication\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Deploying\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Upgrading\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Examples\":\n            - /url: \"#\"\n    - listitem:\n      - link \"API Reference\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Components\":\n            - /url: \"#\"\n        - listitem:\n          - link \"File Conventions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Functions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Configuration Options\":\n            - /url: \"#\"\n        - listitem:\n          - link \"CLI\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Edge Runtime\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Architecture\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Accessibility\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Fast Refresh\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Compiler\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Supported Browsers\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Bundler\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Community\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Contribution Guide\":\n            - /url: \"#\""},"afterEscape":{"open":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""},"spaceFrom":"button[sidebar-trigger] \"Toggle Sidebar\"","afterSpace":{"open":true,"focus":"a[sidebar-menu-button] \"Getting Started\""}} |
| behavior | drawerRail | value | {"buttons":[{"slot":"sidebar-rail","name":"Toggle Sidebar","tabindex":"-1","shown":false,"fromInnerEdge":null,"width":0},{"slot":null,"name":"Close","tabindex":null,"shown":false,"fromInnerEdge":null,"width":0}],"buttonsInTree":0,"clicks":[{"fromInnerEdge":-4,"hit":"div[sheet-overlay]","closed":true},{"fromInnerEdge":1,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false},{"fromInnerEdge":8,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false}]} | {"buttons":[],"buttonsInTree":0,"clicks":[{"fromInnerEdge":-4,"hit":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"","closed":true},{"fromInnerEdge":1,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false},{"fromInnerEdge":8,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false}]} |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | margin | 0px -4px 0px 236px | 0px -4px 0px 238.828px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTrigger | rotate | 180deg | none |
| rest | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| rest | breadcrumb | width | 90px | 87.1719px |
| rest | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | breadcrumb | box.width | 90 | 87.17 |
| rest | breadcrumbList | width | 90px | 87.1719px |
| rest | breadcrumbList | box.width | 90 | 87.17 |
| rest | breadcrumbItem | width | 90px | 87.1719px |
| rest | breadcrumbItem | gap | 6px | 4px |
| rest | breadcrumbItem | box.width | 90 | 87.17 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebar | gap | 16px | 0px |
| drawer | sidebar | font-size | 16px | 14px |
| drawer | sidebar | line-height | 24px | 20px |
| drawer | sidebar | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| drawer | sidebar | overflow | visible | auto |
| drawer | inner | shown | no | yes |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | groupLabel | gap | normal | 8px |
| drawer | section | padding | 8px | 6px 8px |
| drawer | section | text-align | left | start |
| drawer | sub | box.x | 126 | 125 |
| drawer | subItem | box.x | 137 | 136 |
| drawer | subLink | padding | 0px 8px | 4px 8px |
| drawer | activeSubLink | padding | 0px 8px | 4px 8px |
| drawer | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTrigger | padding | 0px | 4px 0px |
| drawer | sidebarTrigger | margin | 0px -4px 0px 236px | 0px -4px 0px 238.828px |
| drawer | sidebarTrigger | gap | 8px | normal |
| drawer | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | cursor | default | pointer |
| drawer | sidebarTrigger | rotate | 180deg | none |
| drawer | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTriggerIcon | cursor | default | pointer |
| drawer | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| drawer | breadcrumb | width | 90px | 87.1719px |
| drawer | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | breadcrumb | box.width | 90 | 87.17 |
| drawer | breadcrumbList | width | 90px | 87.1719px |
| drawer | breadcrumbList | box.width | 90 | 87.17 |
| drawer | breadcrumbItem | width | 90px | 87.1719px |
| drawer | breadcrumbItem | gap | 6px | 4px |
| drawer | breadcrumbItem | box.width | 90 | 87.17 |
| drawer | breadcrumbPage | width | 90px | 87.1719px |
| drawer | breadcrumbPage | box.width | 90 | 87.17 |
| drawer | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |

## gallery-desktop-light

Focus order by name differs. shadcn: Build Your Application → Toggle Sidebar → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → leaves the frame for div role=separator[resizable-handle]. RemixCN: Build Your Application → Toggle Sidebar → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Width of the Sidebar 14 preview.

Collapsed focus order by name differs. shadcn: Build Your Application → Toggle Sidebar → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → leaves the frame for div role=separator[resizable-handle]. RemixCN: Build Your Application → Toggle Sidebar → Width of the Sidebar 14 preview.

Motion, railMotion:

- shadcn: []
- RemixCN: []

Motion, reopenMotion:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition right 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition left 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Table of ContentsGetting StartedInstalla\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Table of Contents\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition right 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition left 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 26.407878375714333ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 26.407878375714333ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Table of ContentsGetting StartedInstalla\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Table of Contents\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 68.43301358470404ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, sidebarSide, hover, linkHover, keyboardFocus, afterEnter, railBox, reopened, railCollapse, railReopen.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | links | value | ["a Getting Started","a Installation","a Project Structure","a Build Your Application","a Routing","a Data Fetching","a Rendering","a Caching","a Styling","a Optimizing","a Configuring","a Testing","a Authentication","a Deploying","a Upgrading","a Examples","a API Reference","a Components","a File Conventions","a Functions","a next.config.js Options","a CLI","a Edge Runtime","a Architecture","a Accessibility","a Fast Refresh","a Next.js Compiler","a Supported Browsers","a Turbopack","a Community","a Contribution Guide"] | ["a Getting Started","a Installation","a Project Structure","a Build Your Application","a Routing","a Data Fetching aria-current=page","a Rendering","a Caching","a Styling","a Optimizing","a Configuring","a Testing","a Authentication","a Deploying","a Upgrading","a Examples","a API Reference","a Components","a File Conventions","a Functions","a Configuration Options","a CLI","a Edge Runtime","a Architecture","a Accessibility","a Fast Refresh","a Compiler","a Supported Browsers","a Bundler","a Community","a Contribution Guide"] |
| behavior | focusOrder | value | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"next.config.js Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Next.js Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Turbopack\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","leaves the frame for div role=separator[resizable-handle]"] | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"Configuration Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Bundler\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","leaves the frame for div role=separator[resizable-handle] \"Width of the Sidebar 14 preview\""] |
| behavior | subFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} |
| behavior | sectionFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(10, 10, 10)"} |
| behavior | activeFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} |
| behavior | rail | value | {"cursor":"e-resize","background-color":"rgba(0, 0, 0, 0)","position":"absolute","width":"16px","transform":"none","translate":"-50%","after":{"left":"8px","width":"2px","background":"rgb(229, 229, 229)","inset":"0px 6px 0px 8px"}} | {"cursor":"e-resize","background-color":"rgba(0, 0, 0, 0)","position":"absolute","width":"16px","transform":"none","translate":"-50%","after":{"left":"7px","width":"2px","background":"rgb(229, 229, 229)","inset":"0px 7px"}} |
| behavior | scrolled | value | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":106,"scrollerMax":126,"page":0,"lastLinkInView":false,"galleryPage":14506},"atEnd":{"scroller":126,"scrollerMax":126,"page":0,"lastLinkInView":true,"galleryPage":14506},"afterExtraTurn":{"scroller":126,"scrollerMax":126,"page":0,"lastLinkInView":true,"galleryPage":14506}} | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":106,"scrollerMax":126,"page":0,"lastLinkInView":false,"galleryPage":14525},"atEnd":{"scroller":126,"scrollerMax":126,"page":0,"lastLinkInView":true,"galleryPage":14765},"afterExtraTurn":{"scroller":126,"scrollerMax":126,"page":0,"lastLinkInView":true,"galleryPage":15005}} |
| behavior | triggerKeyboard | value | {"tabsToTrigger":2,"focusStyles":{"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(0, 0, 0)"},"name":"Toggle Sidebar","expandedBefore":null,"afterEnter":{"state":"collapsed","expanded":null,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""},"afterSpace":{"state":"expanded","expanded":null,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""}} | {"tabsToTrigger":2,"focusStyles":{"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(10, 10, 10)"},"name":"Toggle Sidebar","expandedBefore":"true","afterEnter":{"state":"collapsed","expanded":"false","focus":"button[sidebar-trigger] \"Toggle Sidebar\""},"afterSpace":{"state":"expanded","expanded":"true","focus":"button[sidebar-trigger] \"Toggle Sidebar\""}} |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | rotate | 180deg | none |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | groupLabel | gap | normal | 8px |
| rest | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| rest | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | section | padding | 8px | 6px 8px |
| rest | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | section | text-align | left | start |
| rest | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sub | box.x | 954 | 953 |
| rest | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | subItem | box.x | 965 | 964 |
| rest | subLink | padding | 0px 8px | 4px 8px |
| rest | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | activeSubLink | padding | 0px 8px | 4px 8px |
| rest | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | margin | 0px -4px 0px 603px | 0px -4px 0px 618.156px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTrigger | rotate | 180deg | none |
| rest | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| rest | breadcrumb | width | 263px | 247.844px |
| rest | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumb | box.width | 263 | 247.84 |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbItem | display | block | flex |
| rest | breadcrumbItem | width | 139px | 134.672px |
| rest | breadcrumbItem | gap | 6px | 4px |
| rest | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbItem | box.width | 139 | 134.67 |
| rest | breadcrumbLink | display | inline | block |
| rest | breadcrumbLink | width | auto | 134.672px |
| rest | breadcrumbLink | height | auto | 20px |
| rest | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbLink | box.y | 22.5 | 21.5 |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbLink | box.height | 18 | 20 |
| rest | breadcrumbSeparator | display | block | flex |
| rest | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparator | box.x | 165 | 156.67 |
| rest | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparatorIcon | box.x | 165 | 156.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.x | 189 | 176.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | rotate | 180deg | none |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsed | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | section | padding | 8px | 6px 8px |
| collapsed | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | section | text-align | left | start |
| collapsed | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sub | box.x | 1210 | 1209 |
| collapsed | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | subItem | box.x | 1221 | 1220 |
| collapsed | subLink | padding | 0px 8px | 4px 8px |
| collapsed | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | activeSubLink | padding | 0px 8px | 4px 8px |
| collapsed | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | margin | 0px -4px 0px 859px | 0px -4px 0px 874.156px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTrigger | rotate | 180deg | none |
| collapsed | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| collapsed | breadcrumb | width | 263px | 247.844px |
| collapsed | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumb | box.width | 263 | 247.84 |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbItem | display | block | flex |
| collapsed | breadcrumbItem | width | 139px | 134.672px |
| collapsed | breadcrumbItem | gap | 6px | 4px |
| collapsed | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbItem | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | display | inline | block |
| collapsed | breadcrumbLink | width | auto | 134.672px |
| collapsed | breadcrumbLink | height | auto | 20px |
| collapsed | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbLink | box.y | 22.5 | 21.5 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparator | box.x | 165 | 156.67 |
| collapsed | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparatorIcon | box.x | 165 | 156.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumbPage | box.x | 189 | 176.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | focusOrder | value | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"next.config.js Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Next.js Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Turbopack\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","leaves the frame for div role=separator[resizable-handle]"] | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for div role=separator[resizable-handle] \"Width of the Sidebar 14 preview\""] |

## gallery-desktop-dark

Focus order by name differs. shadcn: Build Your Application → Toggle Sidebar → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → leaves the frame for div role=separator[resizable-handle]. RemixCN: Build Your Application → Toggle Sidebar → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Width of the Sidebar 14 preview.

Collapsed focus order by name differs. shadcn: Build Your Application → Toggle Sidebar → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → leaves the frame for div role=separator[resizable-handle]. RemixCN: Build Your Application → Toggle Sidebar → Width of the Sidebar 14 preview.

Motion, railMotion:

- shadcn: []
- RemixCN: []

Motion, reopenMotion:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition right 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition left 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Table of ContentsGetting StartedInstalla\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Table of Contents\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition right 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition left 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 26.264491022481174ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 26.264491022481174ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Table of ContentsGetting StartedInstalla\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Table of ContentsGetting StartedInstalla\": CSSTransition visibility 200ms linear","div[sidebar-group-label] \"Table of Contents\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 68.57331018692199ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, sidebarSide, hover, linkHover, keyboardFocus, afterEnter, railBox, reopened, railCollapse, railReopen.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | links | value | ["a Getting Started","a Installation","a Project Structure","a Build Your Application","a Routing","a Data Fetching","a Rendering","a Caching","a Styling","a Optimizing","a Configuring","a Testing","a Authentication","a Deploying","a Upgrading","a Examples","a API Reference","a Components","a File Conventions","a Functions","a next.config.js Options","a CLI","a Edge Runtime","a Architecture","a Accessibility","a Fast Refresh","a Next.js Compiler","a Supported Browsers","a Turbopack","a Community","a Contribution Guide"] | ["a Getting Started","a Installation","a Project Structure","a Build Your Application","a Routing","a Data Fetching aria-current=page","a Rendering","a Caching","a Styling","a Optimizing","a Configuring","a Testing","a Authentication","a Deploying","a Upgrading","a Examples","a API Reference","a Components","a File Conventions","a Functions","a Configuration Options","a CLI","a Edge Runtime","a Architecture","a Accessibility","a Fast Refresh","a Compiler","a Supported Browsers","a Bundler","a Community","a Contribution Guide"] |
| behavior | focusOrder | value | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"next.config.js Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Next.js Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Turbopack\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","leaves the frame for div role=separator[resizable-handle]"] | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"Configuration Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Bundler\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","leaves the frame for div role=separator[resizable-handle] \"Width of the Sidebar 14 preview\""] |
| behavior | subFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} |
| behavior | sectionFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(250, 250, 250)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(250, 250, 250)"} |
| behavior | activeFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} |
| behavior | rail | value | {"cursor":"e-resize","background-color":"rgba(0, 0, 0, 0)","position":"absolute","width":"16px","transform":"none","translate":"-50%","after":{"left":"8px","width":"2px","background":"rgba(245, 255, 255, 0.1)","inset":"0px 6px 0px 8px"}} | {"cursor":"e-resize","background-color":"rgba(0, 0, 0, 0)","position":"absolute","width":"16px","transform":"none","translate":"-50%","after":{"left":"7px","width":"2px","background":"rgba(245, 255, 255, 0.1)","inset":"0px 7px"}} |
| behavior | scrolled | value | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":106,"scrollerMax":126,"page":0,"lastLinkInView":false,"galleryPage":14506},"atEnd":{"scroller":126,"scrollerMax":126,"page":0,"lastLinkInView":true,"galleryPage":14506},"afterExtraTurn":{"scroller":126,"scrollerMax":126,"page":0,"lastLinkInView":true,"galleryPage":14506}} | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":106,"scrollerMax":126,"page":0,"lastLinkInView":false,"galleryPage":14525},"atEnd":{"scroller":126,"scrollerMax":126,"page":0,"lastLinkInView":true,"galleryPage":14765},"afterExtraTurn":{"scroller":126,"scrollerMax":126,"page":0,"lastLinkInView":true,"galleryPage":15005}} |
| behavior | triggerKeyboard | value | {"tabsToTrigger":2,"focusStyles":{"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(255, 255, 255)"},"name":"Toggle Sidebar","expandedBefore":null,"afterEnter":{"state":"collapsed","expanded":null,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""},"afterSpace":{"state":"expanded","expanded":null,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""}} | {"tabsToTrigger":2,"focusStyles":{"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(250, 250, 250)"},"name":"Toggle Sidebar","expandedBefore":"true","afterEnter":{"state":"collapsed","expanded":"false","focus":"button[sidebar-trigger] \"Toggle Sidebar\""},"afterSpace":{"state":"expanded","expanded":"true","focus":"button[sidebar-trigger] \"Toggle Sidebar\""}} |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | gap | rotate | 180deg | none |
| rest | groupLabel | gap | normal | 8px |
| rest | section | padding | 8px | 6px 8px |
| rest | section | text-align | left | start |
| rest | sub | box.x | 954 | 953 |
| rest | subItem | box.x | 965 | 964 |
| rest | subLink | padding | 0px 8px | 4px 8px |
| rest | activeSubLink | padding | 0px 8px | 4px 8px |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | margin | 0px -4px 0px 603px | 0px -4px 0px 618.156px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTrigger | rotate | 180deg | none |
| rest | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| rest | breadcrumb | width | 263px | 247.844px |
| rest | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | breadcrumb | box.width | 263 | 247.84 |
| rest | breadcrumbList | width | 263px | 247.844px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | box.width | 263 | 247.84 |
| rest | breadcrumbItem | display | block | flex |
| rest | breadcrumbItem | width | 139px | 134.672px |
| rest | breadcrumbItem | gap | 6px | 4px |
| rest | breadcrumbItem | box.width | 139 | 134.67 |
| rest | breadcrumbLink | display | inline | block |
| rest | breadcrumbLink | width | auto | 134.672px |
| rest | breadcrumbLink | height | auto | 20px |
| rest | breadcrumbLink | box.y | 22.5 | 21.5 |
| rest | breadcrumbLink | box.width | 139 | 134.67 |
| rest | breadcrumbLink | box.height | 18 | 20 |
| rest | breadcrumbSeparator | display | block | flex |
| rest | breadcrumbSeparator | box.x | 165 | 156.67 |
| rest | breadcrumbSeparatorIcon | box.x | 165 | 156.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | box.x | 189 | 176.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | gap | rotate | 180deg | none |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | section | padding | 8px | 6px 8px |
| collapsed | section | text-align | left | start |
| collapsed | sub | box.x | 1210 | 1209 |
| collapsed | subItem | box.x | 1221 | 1220 |
| collapsed | subLink | padding | 0px 8px | 4px 8px |
| collapsed | activeSubLink | padding | 0px 8px | 4px 8px |
| collapsed | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | margin | 0px -4px 0px 859px | 0px -4px 0px 874.156px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTrigger | rotate | 180deg | none |
| collapsed | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| collapsed | breadcrumb | width | 263px | 247.844px |
| collapsed | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | breadcrumb | box.width | 263 | 247.84 |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbItem | display | block | flex |
| collapsed | breadcrumbItem | width | 139px | 134.672px |
| collapsed | breadcrumbItem | gap | 6px | 4px |
| collapsed | breadcrumbItem | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | display | inline | block |
| collapsed | breadcrumbLink | width | auto | 134.672px |
| collapsed | breadcrumbLink | height | auto | 20px |
| collapsed | breadcrumbLink | box.y | 22.5 | 21.5 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | box.x | 165 | 156.67 |
| collapsed | breadcrumbSeparatorIcon | box.x | 165 | 156.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | box.x | 189 | 176.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | focusOrder | value | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"next.config.js Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Next.js Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Turbopack\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","leaves the frame for div role=separator[resizable-handle]"] | ["a[breadcrumb-link] \"Build Your Application\"","button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for div role=separator[resizable-handle] \"Width of the Sidebar 14 preview\""] |

## gallery-tablet-light, against shadcn's frame-tablet-light

Focus order by name differs. shadcn: Toggle Sidebar → outside the block → Toggle Sidebar. RemixCN: Toggle Sidebar → Preview.

Drawer focus order by name differs. shadcn: SidebarDisplays the mobile sidebar.Table → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Getting Started. RemixCN: Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Getting Started.

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerCloseMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, links, drawerStillOpen, drawerClosed, drawerOutsideClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | sidebarSide | value | [] | ["right null null mobile"] |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for button role=tab[tabs-trigger] \"Preview\""] |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","side":null,"box":{"x":430,"y":0,"width":288,"height":817},"fromRightEdge":0,"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"1px solid rgb(229, 229, 229)","border-right":"none"},"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\""} | {"tag":"dialog","role":null,"modal":null,"name":"c92-title","side":"right","box":{"x":430,"y":0,"width":288,"height":817},"fromRightEdge":0,"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"1px solid rgb(229, 229, 229)","border-right":"none"},"focus":"a[sidebar-menu-button] \"Getting Started\""} |
| behavior | drawerFocusOrder | value | ["starts on div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"next.config.js Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Next.js Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Turbopack\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","wraps to stop 2, a[sidebar-menu-button] \"Getting Started\""] | ["starts on a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"Configuration Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Bundler\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","wraps to stop 1, a[sidebar-menu-button] \"Getting Started\""] |
| behavior | drawerSubFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":239,"page":0,"lastLinkInView":false},"atEnd":{"scroller":239,"scrollerMax":239,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":239,"scrollerMax":239,"page":0,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":239,"page":0,"lastLinkInView":false,"galleryPage":13486},"atEnd":{"scroller":239,"scrollerMax":239,"page":0,"lastLinkInView":true,"galleryPage":13486},"afterExtraTurn":{"scroller":239,"scrollerMax":239,"page":0,"lastLinkInView":true,"galleryPage":13486}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerAria | value | - dialog "Sidebar":   - heading "Sidebar" [level=2]   - paragraph: Displays the mobile sidebar.   - text: Table of Contents   - list:     - listitem:       - link "Getting Started":         - /url: "#"       - list:         - listitem:           - link "Installation":             - /url: "#"         - listitem:           - link "Project Structure":             - /url: "#"     - listitem:       - link "Build Your Application":         - /url: "#"       - list:         - listitem:           - link "Routing":             - /url: "#"         - listitem:           - link "Data Fetching":             - /url: "#"         - listitem:           - link "Rendering":             - /url: "#"         - listitem:           - link "Caching":             - /url: "#"         - listitem:           - link "Styling":             - /url: "#"         - listitem:           - link "Optimizing":             - /url: "#"         - listitem:           - link "Configuring":             - /url: "#"         - listitem:           - link "Testing":             - /url: "#"         - listitem:           - link "Authentication":             - /url: "#"         - listitem:           - link "Deploying":             - /url: "#"         - listitem:           - link "Upgrading":             - /url: "#"         - listitem:           - link "Examples":             - /url: "#"     - listitem:       - link "API Reference":         - /url: "#"       - list:         - listitem:           - link "Components":             - /url: "#"         - listitem:           - link "File Conventions":             - /url: "#"         - listitem:           - link "Functions":             - /url: "#"         - listitem:           - link "next.config.js Options":             - /url: "#"         - listitem:           - link "CLI":             - /url: "#"         - listitem:           - link "Edge Runtime":             - /url: "#"     - listitem:       - link "Architecture":         - /url: "#"       - list:         - listitem:           - link "Accessibility":             - /url: "#"         - listitem:           - link "Fast Refresh":             - /url: "#"         - listitem:           - link "Next.js Compiler":             - /url: "#"         - listitem:           - link "Supported Browsers":             - /url: "#"         - listitem:           - link "Turbopack":             - /url: "#"     - listitem:       - link "Community":         - /url: "#"       - list:         - listitem:           - link "Contribution Guide":             - /url: "#"   - button "Toggle Sidebar" | - dialog "Sidebar":   - heading "Sidebar" [level=2]   - paragraph: Displays the mobile sidebar.   - text: Table of Contents   - list "Table of Contents":     - listitem:       - link "Getting Started":         - /url: "#"       - list:         - listitem:           - link "Installation":             - /url: "#"         - listitem:           - link "Project Structure":             - /url: "#"     - listitem:       - link "Build Your Application":         - /url: "#"       - list:         - listitem:           - link "Routing":             - /url: "#"         - listitem:           - link "Data Fetching":             - /url: "#"         - listitem:           - link "Rendering":             - /url: "#"         - listitem:           - link "Caching":             - /url: "#"         - listitem:           - link "Styling":             - /url: "#"         - listitem:           - link "Optimizing":             - /url: "#"         - listitem:           - link "Configuring":             - /url: "#"         - listitem:           - link "Testing":             - /url: "#"         - listitem:           - link "Authentication":             - /url: "#"         - listitem:           - link "Deploying":             - /url: "#"         - listitem:           - link "Upgrading":             - /url: "#"         - listitem:           - link "Examples":             - /url: "#"     - listitem:       - link "API Reference":         - /url: "#"       - list:         - listitem:           - link "Components":             - /url: "#"         - listitem:           - link "File Conventions":             - /url: "#"         - listitem:           - link "Functions":             - /url: "#"         - listitem:           - link "Configuration Options":             - /url: "#"         - listitem:           - link "CLI":             - /url: "#"         - listitem:           - link "Edge Runtime":             - /url: "#"     - listitem:       - link "Architecture":         - /url: "#"       - list:         - listitem:           - link "Accessibility":             - /url: "#"         - listitem:           - link "Fast Refresh":             - /url: "#"         - listitem:           - link "Compiler":             - /url: "#"         - listitem:           - link "Supported Browsers":             - /url: "#"         - listitem:           - link "Bundler":             - /url: "#"     - listitem:       - link "Community":         - /url: "#"       - list:         - listitem:           - link "Contribution Guide":             - /url: "#" |
| behavior | drawerKeyboard | value | {"tabsToTrigger":1,"focusStyles":{"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(0, 0, 0)"},"name":"Toggle Sidebar","expandedBefore":null,"afterEnter":{"open":true,"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"","aria":"- dialog \"Sidebar\":\n  - heading \"Sidebar\" [level=2]\n  - paragraph: Displays the mobile sidebar.\n  - text: Table of Contents\n  - list:\n    - listitem:\n      - link \"Getting Started\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Installation\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Project Structure\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Build Your Application\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Routing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Data Fetching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Rendering\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Caching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Styling\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Optimizing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Configuring\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Testing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Authentication\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Deploying\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Upgrading\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Examples\":\n            - /url: \"#\"\n    - listitem:\n      - link \"API Reference\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Components\":\n            - /url: \"#\"\n        - listitem:\n          - link \"File Conventions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Functions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"next.config.js Options\":\n            - /url: \"#\"\n        - listitem:\n          - link \"CLI\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Edge Runtime\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Architecture\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Accessibility\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Fast Refresh\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Next.js Compiler\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Supported Browsers\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Turbopack\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Community\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Contribution Guide\":\n            - /url: \"#\"\n  - button \"Toggle Sidebar\""},"afterEscape":{"open":false,"focus":"body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""},"spaceFrom":"button[sidebar-trigger] \"Toggle Sidebar\"","afterSpace":{"open":true,"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\""}} | {"tabsToTrigger":1,"focusStyles":{"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(10, 10, 10)"},"name":"Toggle Sidebar","expandedBefore":"false","afterEnter":{"open":true,"focus":"a[sidebar-menu-button] \"Getting Started\"","aria":"- dialog \"Sidebar\":\n  - heading \"Sidebar\" [level=2]\n  - paragraph: Displays the mobile sidebar.\n  - text: Table of Contents\n  - list \"Table of Contents\":\n    - listitem:\n      - link \"Getting Started\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Installation\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Project Structure\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Build Your Application\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Routing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Data Fetching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Rendering\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Caching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Styling\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Optimizing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Configuring\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Testing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Authentication\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Deploying\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Upgrading\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Examples\":\n            - /url: \"#\"\n    - listitem:\n      - link \"API Reference\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Components\":\n            - /url: \"#\"\n        - listitem:\n          - link \"File Conventions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Functions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Configuration Options\":\n            - /url: \"#\"\n        - listitem:\n          - link \"CLI\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Edge Runtime\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Architecture\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Accessibility\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Fast Refresh\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Compiler\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Supported Browsers\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Bundler\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Community\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Contribution Guide\":\n            - /url: \"#\""},"afterEscape":{"open":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""},"spaceFrom":"button[sidebar-trigger] \"Toggle Sidebar\"","afterSpace":{"open":true,"focus":"a[sidebar-menu-button] \"Getting Started\""}} |
| behavior | drawerRail | value | {"buttons":[{"slot":"sidebar-rail","name":"Toggle Sidebar","tabindex":"-1","shown":true,"fromInnerEdge":[-7,9],"width":16},{"slot":null,"name":"Close","tabindex":null,"shown":false,"fromInnerEdge":null,"width":0}],"buttonsInTree":1,"clicks":[{"fromInnerEdge":-4,"hit":"button[sidebar-rail] \"Toggle Sidebar\"","closed":true},{"fromInnerEdge":1,"hit":"button[sidebar-rail] \"Toggle Sidebar\"","closed":true},{"fromInnerEdge":8,"hit":"button[sidebar-rail] \"Toggle Sidebar\"","closed":true}]} | {"buttons":[],"buttonsInTree":0,"clicks":[{"fromInnerEdge":-4,"hit":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"","closed":true},{"fromInnerEdge":1,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false},{"fromInnerEdge":8,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false}]} |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | margin | 0px -4px 0px 564px | 0px -4px 0px 566.828px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTrigger | rotate | 180deg | none |
| rest | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| rest | breadcrumb | width | 90px | 87.1719px |
| rest | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumb | box.width | 90 | 87.17 |
| rest | breadcrumbList | width | 90px | 87.1719px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbList | box.width | 90 | 87.17 |
| rest | breadcrumbItem | width | 90px | 87.1719px |
| rest | breadcrumbItem | gap | 6px | 4px |
| rest | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbItem | box.width | 90 | 87.17 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | groupLabel | gap | normal | 8px |
| drawer | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawer | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | section | padding | 8px | 6px 8px |
| drawer | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | section | text-align | left | start |
| drawer | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sub | box.x | 454 | 453 |
| drawer | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | subItem | box.x | 465 | 464 |
| drawer | subLink | padding | 0px 8px | 4px 8px |
| drawer | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | activeSubLink | padding | 0px 8px | 4px 8px |
| drawer | rail | shown | yes | no |
| drawer | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTrigger | padding | 0px | 4px 0px |
| drawer | sidebarTrigger | margin | 0px -4px 0px 564px | 0px -4px 0px 566.828px |
| drawer | sidebarTrigger | gap | 8px | normal |
| drawer | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | cursor | default | pointer |
| drawer | sidebarTrigger | rotate | 180deg | none |
| drawer | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTriggerIcon | cursor | default | pointer |
| drawer | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| drawer | breadcrumb | width | 90px | 87.1719px |
| drawer | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | breadcrumb | box.width | 90 | 87.17 |
| drawer | breadcrumbList | width | 90px | 87.1719px |
| drawer | breadcrumbList | gap | 10px | 6px |
| drawer | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer | breadcrumbList | box.width | 90 | 87.17 |
| drawer | breadcrumbItem | width | 90px | 87.1719px |
| drawer | breadcrumbItem | gap | 6px | 4px |
| drawer | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer | breadcrumbItem | box.width | 90 | 87.17 |
| drawer | breadcrumbPage | width | 90px | 87.1719px |
| drawer | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | breadcrumbPage | box.width | 90 | 87.17 |
| drawer | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |

## gallery-tablet-dark, against shadcn's frame-tablet-dark

Focus order by name differs. shadcn: Toggle Sidebar → outside the block → Toggle Sidebar. RemixCN: Toggle Sidebar → Preview.

Drawer focus order by name differs. shadcn: SidebarDisplays the mobile sidebar.Table → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Getting Started. RemixCN: Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Getting Started.

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerCloseMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, links, drawerStillOpen, drawerClosed, drawerOutsideClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | sidebarSide | value | [] | ["right null null mobile"] |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for button role=tab[tabs-trigger] \"Preview\""] |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","side":null,"box":{"x":430,"y":0,"width":288,"height":817},"fromRightEdge":0,"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"1px solid rgba(245, 255, 255, 0.1)","border-right":"none"},"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\""} | {"tag":"dialog","role":null,"modal":null,"name":"c92-title","side":"right","box":{"x":430,"y":0,"width":288,"height":817},"fromRightEdge":0,"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"1px solid rgba(245, 255, 255, 0.1)","border-right":"none"},"focus":"a[sidebar-menu-button] \"Getting Started\""} |
| behavior | drawerFocusOrder | value | ["starts on div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"next.config.js Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Next.js Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Turbopack\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","wraps to stop 2, a[sidebar-menu-button] \"Getting Started\""] | ["starts on a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"Configuration Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Bundler\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","wraps to stop 1, a[sidebar-menu-button] \"Getting Started\""] |
| behavior | drawerSubFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":239,"page":0,"lastLinkInView":false},"atEnd":{"scroller":239,"scrollerMax":239,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":239,"scrollerMax":239,"page":0,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":239,"page":0,"lastLinkInView":false,"galleryPage":13486},"atEnd":{"scroller":239,"scrollerMax":239,"page":0,"lastLinkInView":true,"galleryPage":13486},"afterExtraTurn":{"scroller":239,"scrollerMax":239,"page":0,"lastLinkInView":true,"galleryPage":13486}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerAria | value | - dialog "Sidebar":   - heading "Sidebar" [level=2]   - paragraph: Displays the mobile sidebar.   - text: Table of Contents   - list:     - listitem:       - link "Getting Started":         - /url: "#"       - list:         - listitem:           - link "Installation":             - /url: "#"         - listitem:           - link "Project Structure":             - /url: "#"     - listitem:       - link "Build Your Application":         - /url: "#"       - list:         - listitem:           - link "Routing":             - /url: "#"         - listitem:           - link "Data Fetching":             - /url: "#"         - listitem:           - link "Rendering":             - /url: "#"         - listitem:           - link "Caching":             - /url: "#"         - listitem:           - link "Styling":             - /url: "#"         - listitem:           - link "Optimizing":             - /url: "#"         - listitem:           - link "Configuring":             - /url: "#"         - listitem:           - link "Testing":             - /url: "#"         - listitem:           - link "Authentication":             - /url: "#"         - listitem:           - link "Deploying":             - /url: "#"         - listitem:           - link "Upgrading":             - /url: "#"         - listitem:           - link "Examples":             - /url: "#"     - listitem:       - link "API Reference":         - /url: "#"       - list:         - listitem:           - link "Components":             - /url: "#"         - listitem:           - link "File Conventions":             - /url: "#"         - listitem:           - link "Functions":             - /url: "#"         - listitem:           - link "next.config.js Options":             - /url: "#"         - listitem:           - link "CLI":             - /url: "#"         - listitem:           - link "Edge Runtime":             - /url: "#"     - listitem:       - link "Architecture":         - /url: "#"       - list:         - listitem:           - link "Accessibility":             - /url: "#"         - listitem:           - link "Fast Refresh":             - /url: "#"         - listitem:           - link "Next.js Compiler":             - /url: "#"         - listitem:           - link "Supported Browsers":             - /url: "#"         - listitem:           - link "Turbopack":             - /url: "#"     - listitem:       - link "Community":         - /url: "#"       - list:         - listitem:           - link "Contribution Guide":             - /url: "#"   - button "Toggle Sidebar" | - dialog "Sidebar":   - heading "Sidebar" [level=2]   - paragraph: Displays the mobile sidebar.   - text: Table of Contents   - list "Table of Contents":     - listitem:       - link "Getting Started":         - /url: "#"       - list:         - listitem:           - link "Installation":             - /url: "#"         - listitem:           - link "Project Structure":             - /url: "#"     - listitem:       - link "Build Your Application":         - /url: "#"       - list:         - listitem:           - link "Routing":             - /url: "#"         - listitem:           - link "Data Fetching":             - /url: "#"         - listitem:           - link "Rendering":             - /url: "#"         - listitem:           - link "Caching":             - /url: "#"         - listitem:           - link "Styling":             - /url: "#"         - listitem:           - link "Optimizing":             - /url: "#"         - listitem:           - link "Configuring":             - /url: "#"         - listitem:           - link "Testing":             - /url: "#"         - listitem:           - link "Authentication":             - /url: "#"         - listitem:           - link "Deploying":             - /url: "#"         - listitem:           - link "Upgrading":             - /url: "#"         - listitem:           - link "Examples":             - /url: "#"     - listitem:       - link "API Reference":         - /url: "#"       - list:         - listitem:           - link "Components":             - /url: "#"         - listitem:           - link "File Conventions":             - /url: "#"         - listitem:           - link "Functions":             - /url: "#"         - listitem:           - link "Configuration Options":             - /url: "#"         - listitem:           - link "CLI":             - /url: "#"         - listitem:           - link "Edge Runtime":             - /url: "#"     - listitem:       - link "Architecture":         - /url: "#"       - list:         - listitem:           - link "Accessibility":             - /url: "#"         - listitem:           - link "Fast Refresh":             - /url: "#"         - listitem:           - link "Compiler":             - /url: "#"         - listitem:           - link "Supported Browsers":             - /url: "#"         - listitem:           - link "Bundler":             - /url: "#"     - listitem:       - link "Community":         - /url: "#"       - list:         - listitem:           - link "Contribution Guide":             - /url: "#" |
| behavior | drawerKeyboard | value | {"tabsToTrigger":1,"focusStyles":{"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(255, 255, 255)"},"name":"Toggle Sidebar","expandedBefore":null,"afterEnter":{"open":true,"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"","aria":"- dialog \"Sidebar\":\n  - heading \"Sidebar\" [level=2]\n  - paragraph: Displays the mobile sidebar.\n  - text: Table of Contents\n  - list:\n    - listitem:\n      - link \"Getting Started\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Installation\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Project Structure\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Build Your Application\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Routing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Data Fetching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Rendering\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Caching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Styling\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Optimizing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Configuring\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Testing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Authentication\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Deploying\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Upgrading\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Examples\":\n            - /url: \"#\"\n    - listitem:\n      - link \"API Reference\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Components\":\n            - /url: \"#\"\n        - listitem:\n          - link \"File Conventions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Functions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"next.config.js Options\":\n            - /url: \"#\"\n        - listitem:\n          - link \"CLI\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Edge Runtime\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Architecture\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Accessibility\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Fast Refresh\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Next.js Compiler\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Supported Browsers\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Turbopack\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Community\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Contribution Guide\":\n            - /url: \"#\"\n  - button \"Toggle Sidebar\""},"afterEscape":{"open":false,"focus":"body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""},"spaceFrom":"button[sidebar-trigger] \"Toggle Sidebar\"","afterSpace":{"open":true,"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\""}} | {"tabsToTrigger":1,"focusStyles":{"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(250, 250, 250)"},"name":"Toggle Sidebar","expandedBefore":"false","afterEnter":{"open":true,"focus":"a[sidebar-menu-button] \"Getting Started\"","aria":"- dialog \"Sidebar\":\n  - heading \"Sidebar\" [level=2]\n  - paragraph: Displays the mobile sidebar.\n  - text: Table of Contents\n  - list \"Table of Contents\":\n    - listitem:\n      - link \"Getting Started\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Installation\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Project Structure\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Build Your Application\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Routing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Data Fetching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Rendering\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Caching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Styling\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Optimizing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Configuring\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Testing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Authentication\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Deploying\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Upgrading\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Examples\":\n            - /url: \"#\"\n    - listitem:\n      - link \"API Reference\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Components\":\n            - /url: \"#\"\n        - listitem:\n          - link \"File Conventions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Functions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Configuration Options\":\n            - /url: \"#\"\n        - listitem:\n          - link \"CLI\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Edge Runtime\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Architecture\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Accessibility\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Fast Refresh\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Compiler\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Supported Browsers\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Bundler\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Community\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Contribution Guide\":\n            - /url: \"#\""},"afterEscape":{"open":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""},"spaceFrom":"button[sidebar-trigger] \"Toggle Sidebar\"","afterSpace":{"open":true,"focus":"a[sidebar-menu-button] \"Getting Started\""}} |
| behavior | drawerRail | value | {"buttons":[{"slot":"sidebar-rail","name":"Toggle Sidebar","tabindex":"-1","shown":true,"fromInnerEdge":[-7,9],"width":16},{"slot":null,"name":"Close","tabindex":null,"shown":false,"fromInnerEdge":null,"width":0}],"buttonsInTree":1,"clicks":[{"fromInnerEdge":-4,"hit":"button[sidebar-rail] \"Toggle Sidebar\"","closed":true},{"fromInnerEdge":1,"hit":"button[sidebar-rail] \"Toggle Sidebar\"","closed":true},{"fromInnerEdge":8,"hit":"button[sidebar-rail] \"Toggle Sidebar\"","closed":true}]} | {"buttons":[],"buttonsInTree":0,"clicks":[{"fromInnerEdge":-4,"hit":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"","closed":true},{"fromInnerEdge":1,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false},{"fromInnerEdge":8,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false}]} |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | margin | 0px -4px 0px 564px | 0px -4px 0px 566.828px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTrigger | rotate | 180deg | none |
| rest | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| rest | breadcrumb | width | 90px | 87.1719px |
| rest | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | breadcrumb | box.width | 90 | 87.17 |
| rest | breadcrumbList | width | 90px | 87.1719px |
| rest | breadcrumbList | gap | 10px | 6px |
| rest | breadcrumbList | box.width | 90 | 87.17 |
| rest | breadcrumbItem | width | 90px | 87.1719px |
| rest | breadcrumbItem | gap | 6px | 4px |
| rest | breadcrumbItem | box.width | 90 | 87.17 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebar | gap | 16px | 0px |
| drawer | sidebar | font-size | 16px | 14px |
| drawer | sidebar | line-height | 24px | 20px |
| drawer | sidebar | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| drawer | sidebar | overflow | visible | auto |
| drawer | inner | shown | no | yes |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | groupLabel | gap | normal | 8px |
| drawer | section | padding | 8px | 6px 8px |
| drawer | section | text-align | left | start |
| drawer | sub | box.x | 454 | 453 |
| drawer | subItem | box.x | 465 | 464 |
| drawer | subLink | padding | 0px 8px | 4px 8px |
| drawer | activeSubLink | padding | 0px 8px | 4px 8px |
| drawer | rail | shown | yes | no |
| drawer | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTrigger | padding | 0px | 4px 0px |
| drawer | sidebarTrigger | margin | 0px -4px 0px 564px | 0px -4px 0px 566.828px |
| drawer | sidebarTrigger | gap | 8px | normal |
| drawer | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | cursor | default | pointer |
| drawer | sidebarTrigger | rotate | 180deg | none |
| drawer | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTriggerIcon | cursor | default | pointer |
| drawer | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| drawer | breadcrumb | width | 90px | 87.1719px |
| drawer | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | breadcrumb | box.width | 90 | 87.17 |
| drawer | breadcrumbList | width | 90px | 87.1719px |
| drawer | breadcrumbList | gap | 10px | 6px |
| drawer | breadcrumbList | box.width | 90 | 87.17 |
| drawer | breadcrumbItem | width | 90px | 87.1719px |
| drawer | breadcrumbItem | gap | 6px | 4px |
| drawer | breadcrumbItem | box.width | 90 | 87.17 |
| drawer | breadcrumbPage | width | 90px | 87.1719px |
| drawer | breadcrumbPage | box.width | 90 | 87.17 |
| drawer | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |

## gallery-phone-light, against shadcn's frame-phone-light

Focus order by name differs. shadcn: Toggle Sidebar → outside the block → Toggle Sidebar. RemixCN: Toggle Sidebar → Preview.

Drawer focus order by name differs. shadcn: SidebarDisplays the mobile sidebar.Table → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Getting Started. RemixCN: Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Getting Started.

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerCloseMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, links, drawerStillOpen, drawerClosed, drawerOutsideClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | sidebarSide | value | [] | ["right null null mobile"] |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for button role=tab[tabs-trigger] \"Preview\""] |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","side":null,"box":{"x":52,"y":0,"width":288,"height":673},"fromRightEdge":0,"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"1px solid rgb(229, 229, 229)","border-right":"none"},"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\""} | {"tag":"dialog","role":null,"modal":null,"name":"c92-title","side":"right","box":{"x":52,"y":0,"width":288,"height":673},"fromRightEdge":0,"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"1px solid rgb(229, 229, 229)","border-right":"none"},"focus":"a[sidebar-menu-button] \"Getting Started\""} |
| behavior | drawerFocusOrder | value | ["starts on div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"next.config.js Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Next.js Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Turbopack\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","wraps to stop 2, a[sidebar-menu-button] \"Getting Started\""] | ["starts on a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"Configuration Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Bundler\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","wraps to stop 1, a[sidebar-menu-button] \"Getting Started\""] |
| behavior | drawerSubFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":0,"scrollerMax":383,"page":0,"lastLinkInView":false},"atEnd":{"scroller":383,"scrollerMax":383,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":383,"scrollerMax":383,"page":0,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":0,"scrollerMax":383,"page":0,"lastLinkInView":false,"galleryPage":11455},"atEnd":{"scroller":383,"scrollerMax":383,"page":0,"lastLinkInView":true,"galleryPage":11455},"afterExtraTurn":{"scroller":383,"scrollerMax":383,"page":0,"lastLinkInView":true,"galleryPage":11455}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerAria | value | - dialog "Sidebar":   - heading "Sidebar" [level=2]   - paragraph: Displays the mobile sidebar.   - text: Table of Contents   - list:     - listitem:       - link "Getting Started":         - /url: "#"       - list:         - listitem:           - link "Installation":             - /url: "#"         - listitem:           - link "Project Structure":             - /url: "#"     - listitem:       - link "Build Your Application":         - /url: "#"       - list:         - listitem:           - link "Routing":             - /url: "#"         - listitem:           - link "Data Fetching":             - /url: "#"         - listitem:           - link "Rendering":             - /url: "#"         - listitem:           - link "Caching":             - /url: "#"         - listitem:           - link "Styling":             - /url: "#"         - listitem:           - link "Optimizing":             - /url: "#"         - listitem:           - link "Configuring":             - /url: "#"         - listitem:           - link "Testing":             - /url: "#"         - listitem:           - link "Authentication":             - /url: "#"         - listitem:           - link "Deploying":             - /url: "#"         - listitem:           - link "Upgrading":             - /url: "#"         - listitem:           - link "Examples":             - /url: "#"     - listitem:       - link "API Reference":         - /url: "#"       - list:         - listitem:           - link "Components":             - /url: "#"         - listitem:           - link "File Conventions":             - /url: "#"         - listitem:           - link "Functions":             - /url: "#"         - listitem:           - link "next.config.js Options":             - /url: "#"         - listitem:           - link "CLI":             - /url: "#"         - listitem:           - link "Edge Runtime":             - /url: "#"     - listitem:       - link "Architecture":         - /url: "#"       - list:         - listitem:           - link "Accessibility":             - /url: "#"         - listitem:           - link "Fast Refresh":             - /url: "#"         - listitem:           - link "Next.js Compiler":             - /url: "#"         - listitem:           - link "Supported Browsers":             - /url: "#"         - listitem:           - link "Turbopack":             - /url: "#"     - listitem:       - link "Community":         - /url: "#"       - list:         - listitem:           - link "Contribution Guide":             - /url: "#" | - dialog "Sidebar":   - heading "Sidebar" [level=2]   - paragraph: Displays the mobile sidebar.   - text: Table of Contents   - list "Table of Contents":     - listitem:       - link "Getting Started":         - /url: "#"       - list:         - listitem:           - link "Installation":             - /url: "#"         - listitem:           - link "Project Structure":             - /url: "#"     - listitem:       - link "Build Your Application":         - /url: "#"       - list:         - listitem:           - link "Routing":             - /url: "#"         - listitem:           - link "Data Fetching":             - /url: "#"         - listitem:           - link "Rendering":             - /url: "#"         - listitem:           - link "Caching":             - /url: "#"         - listitem:           - link "Styling":             - /url: "#"         - listitem:           - link "Optimizing":             - /url: "#"         - listitem:           - link "Configuring":             - /url: "#"         - listitem:           - link "Testing":             - /url: "#"         - listitem:           - link "Authentication":             - /url: "#"         - listitem:           - link "Deploying":             - /url: "#"         - listitem:           - link "Upgrading":             - /url: "#"         - listitem:           - link "Examples":             - /url: "#"     - listitem:       - link "API Reference":         - /url: "#"       - list:         - listitem:           - link "Components":             - /url: "#"         - listitem:           - link "File Conventions":             - /url: "#"         - listitem:           - link "Functions":             - /url: "#"         - listitem:           - link "Configuration Options":             - /url: "#"         - listitem:           - link "CLI":             - /url: "#"         - listitem:           - link "Edge Runtime":             - /url: "#"     - listitem:       - link "Architecture":         - /url: "#"       - list:         - listitem:           - link "Accessibility":             - /url: "#"         - listitem:           - link "Fast Refresh":             - /url: "#"         - listitem:           - link "Compiler":             - /url: "#"         - listitem:           - link "Supported Browsers":             - /url: "#"         - listitem:           - link "Bundler":             - /url: "#"     - listitem:       - link "Community":         - /url: "#"       - list:         - listitem:           - link "Contribution Guide":             - /url: "#" |
| behavior | drawerKeyboard | value | {"tabsToTrigger":1,"focusStyles":{"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(0, 0, 0)"},"name":"Toggle Sidebar","expandedBefore":null,"afterEnter":{"open":true,"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"","aria":"- dialog \"Sidebar\":\n  - heading \"Sidebar\" [level=2]\n  - paragraph: Displays the mobile sidebar.\n  - text: Table of Contents\n  - list:\n    - listitem:\n      - link \"Getting Started\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Installation\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Project Structure\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Build Your Application\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Routing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Data Fetching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Rendering\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Caching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Styling\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Optimizing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Configuring\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Testing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Authentication\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Deploying\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Upgrading\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Examples\":\n            - /url: \"#\"\n    - listitem:\n      - link \"API Reference\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Components\":\n            - /url: \"#\"\n        - listitem:\n          - link \"File Conventions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Functions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"next.config.js Options\":\n            - /url: \"#\"\n        - listitem:\n          - link \"CLI\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Edge Runtime\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Architecture\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Accessibility\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Fast Refresh\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Next.js Compiler\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Supported Browsers\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Turbopack\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Community\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Contribution Guide\":\n            - /url: \"#\""},"afterEscape":{"open":false,"focus":"body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""},"spaceFrom":"button[sidebar-trigger] \"Toggle Sidebar\"","afterSpace":{"open":true,"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\""}} | {"tabsToTrigger":1,"focusStyles":{"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(10, 10, 10)"},"name":"Toggle Sidebar","expandedBefore":"false","afterEnter":{"open":true,"focus":"a[sidebar-menu-button] \"Getting Started\"","aria":"- dialog \"Sidebar\":\n  - heading \"Sidebar\" [level=2]\n  - paragraph: Displays the mobile sidebar.\n  - text: Table of Contents\n  - list \"Table of Contents\":\n    - listitem:\n      - link \"Getting Started\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Installation\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Project Structure\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Build Your Application\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Routing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Data Fetching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Rendering\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Caching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Styling\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Optimizing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Configuring\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Testing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Authentication\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Deploying\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Upgrading\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Examples\":\n            - /url: \"#\"\n    - listitem:\n      - link \"API Reference\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Components\":\n            - /url: \"#\"\n        - listitem:\n          - link \"File Conventions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Functions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Configuration Options\":\n            - /url: \"#\"\n        - listitem:\n          - link \"CLI\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Edge Runtime\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Architecture\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Accessibility\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Fast Refresh\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Compiler\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Supported Browsers\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Bundler\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Community\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Contribution Guide\":\n            - /url: \"#\""},"afterEscape":{"open":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""},"spaceFrom":"button[sidebar-trigger] \"Toggle Sidebar\"","afterSpace":{"open":true,"focus":"a[sidebar-menu-button] \"Getting Started\""}} |
| behavior | drawerRail | value | {"buttons":[{"slot":"sidebar-rail","name":"Toggle Sidebar","tabindex":"-1","shown":false,"fromInnerEdge":null,"width":0},{"slot":null,"name":"Close","tabindex":null,"shown":false,"fromInnerEdge":null,"width":0}],"buttonsInTree":0,"clicks":[{"fromInnerEdge":-4,"hit":"div[sheet-overlay]","closed":true},{"fromInnerEdge":1,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false},{"fromInnerEdge":8,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false}]} | {"buttons":[],"buttonsInTree":0,"clicks":[{"fromInnerEdge":-4,"hit":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"","closed":true},{"fromInnerEdge":1,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false},{"fromInnerEdge":8,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false}]} |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | margin | 0px -4px 0px 186px | 0px -4px 0px 188.828px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTrigger | rotate | 180deg | none |
| rest | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| rest | breadcrumb | width | 90px | 87.1719px |
| rest | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumb | box.width | 90 | 87.17 |
| rest | breadcrumbList | width | 90px | 87.1719px |
| rest | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbList | box.width | 90 | 87.17 |
| rest | breadcrumbItem | width | 90px | 87.1719px |
| rest | breadcrumbItem | gap | 6px | 4px |
| rest | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbItem | box.width | 90 | 87.17 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | groupLabel | gap | normal | 8px |
| drawer | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawer | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | section | padding | 8px | 6px 8px |
| drawer | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | section | text-align | left | start |
| drawer | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sub | box.x | 76 | 75 |
| drawer | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | subItem | box.x | 87 | 86 |
| drawer | subLink | padding | 0px 8px | 4px 8px |
| drawer | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | activeSubLink | padding | 0px 8px | 4px 8px |
| drawer | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTrigger | padding | 0px | 4px 0px |
| drawer | sidebarTrigger | margin | 0px -4px 0px 186px | 0px -4px 0px 188.828px |
| drawer | sidebarTrigger | gap | 8px | normal |
| drawer | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | cursor | default | pointer |
| drawer | sidebarTrigger | rotate | 180deg | none |
| drawer | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTriggerIcon | cursor | default | pointer |
| drawer | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| drawer | breadcrumb | width | 90px | 87.1719px |
| drawer | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | breadcrumb | box.width | 90 | 87.17 |
| drawer | breadcrumbList | width | 90px | 87.1719px |
| drawer | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer | breadcrumbList | box.width | 90 | 87.17 |
| drawer | breadcrumbItem | width | 90px | 87.1719px |
| drawer | breadcrumbItem | gap | 6px | 4px |
| drawer | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer | breadcrumbItem | box.width | 90 | 87.17 |
| drawer | breadcrumbPage | width | 90px | 87.1719px |
| drawer | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | breadcrumbPage | box.width | 90 | 87.17 |
| drawer | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |

## gallery-phone-dark, against shadcn's frame-phone-dark

Focus order by name differs. shadcn: Toggle Sidebar → outside the block → Toggle Sidebar. RemixCN: Toggle Sidebar → Preview.

Drawer focus order by name differs. shadcn: SidebarDisplays the mobile sidebar.Table → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Getting Started. RemixCN: Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Getting Started.

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerCloseMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, links, drawerStillOpen, drawerClosed, drawerOutsideClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | sidebarSide | value | [] | ["right null null mobile"] |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for button role=tab[tabs-trigger] \"Preview\""] |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","side":null,"box":{"x":52,"y":0,"width":288,"height":673},"fromRightEdge":0,"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"1px solid rgba(245, 255, 255, 0.1)","border-right":"none"},"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\""} | {"tag":"dialog","role":null,"modal":null,"name":"c92-title","side":"right","box":{"x":52,"y":0,"width":288,"height":673},"fromRightEdge":0,"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-left":"1px solid rgba(245, 255, 255, 0.1)","border-right":"none"},"focus":"a[sidebar-menu-button] \"Getting Started\""} |
| behavior | drawerFocusOrder | value | ["starts on div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"next.config.js Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Next.js Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Turbopack\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","wraps to stop 2, a[sidebar-menu-button] \"Getting Started\""] | ["starts on a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\"","a[sidebar-menu-sub-button] \"Styling\"","a[sidebar-menu-sub-button] \"Optimizing\"","a[sidebar-menu-sub-button] \"Configuring\"","a[sidebar-menu-sub-button] \"Testing\"","a[sidebar-menu-sub-button] \"Authentication\"","a[sidebar-menu-sub-button] \"Deploying\"","a[sidebar-menu-sub-button] \"Upgrading\"","a[sidebar-menu-sub-button] \"Examples\"","a[sidebar-menu-button] \"API Reference\"","a[sidebar-menu-sub-button] \"Components\"","a[sidebar-menu-sub-button] \"File Conventions\"","a[sidebar-menu-sub-button] \"Functions\"","a[sidebar-menu-sub-button] \"Configuration Options\"","a[sidebar-menu-sub-button] \"CLI\"","a[sidebar-menu-sub-button] \"Edge Runtime\"","a[sidebar-menu-button] \"Architecture\"","a[sidebar-menu-sub-button] \"Accessibility\"","a[sidebar-menu-sub-button] \"Fast Refresh\"","a[sidebar-menu-sub-button] \"Compiler\"","a[sidebar-menu-sub-button] \"Supported Browsers\"","a[sidebar-menu-sub-button] \"Bundler\"","a[sidebar-menu-button] \"Community\"","a[sidebar-menu-sub-button] \"Contribution Guide\"","wraps to stop 1, a[sidebar-menu-button] \"Getting Started\""] |
| behavior | drawerSubFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":0,"scrollerMax":383,"page":0,"lastLinkInView":false},"atEnd":{"scroller":383,"scrollerMax":383,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":383,"scrollerMax":383,"page":0,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":0,"scrollerMax":383,"page":0,"lastLinkInView":false,"galleryPage":11455},"atEnd":{"scroller":383,"scrollerMax":383,"page":0,"lastLinkInView":true,"galleryPage":11455},"afterExtraTurn":{"scroller":383,"scrollerMax":383,"page":0,"lastLinkInView":true,"galleryPage":11455}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerAria | value | - dialog "Sidebar":   - heading "Sidebar" [level=2]   - paragraph: Displays the mobile sidebar.   - text: Table of Contents   - list:     - listitem:       - link "Getting Started":         - /url: "#"       - list:         - listitem:           - link "Installation":             - /url: "#"         - listitem:           - link "Project Structure":             - /url: "#"     - listitem:       - link "Build Your Application":         - /url: "#"       - list:         - listitem:           - link "Routing":             - /url: "#"         - listitem:           - link "Data Fetching":             - /url: "#"         - listitem:           - link "Rendering":             - /url: "#"         - listitem:           - link "Caching":             - /url: "#"         - listitem:           - link "Styling":             - /url: "#"         - listitem:           - link "Optimizing":             - /url: "#"         - listitem:           - link "Configuring":             - /url: "#"         - listitem:           - link "Testing":             - /url: "#"         - listitem:           - link "Authentication":             - /url: "#"         - listitem:           - link "Deploying":             - /url: "#"         - listitem:           - link "Upgrading":             - /url: "#"         - listitem:           - link "Examples":             - /url: "#"     - listitem:       - link "API Reference":         - /url: "#"       - list:         - listitem:           - link "Components":             - /url: "#"         - listitem:           - link "File Conventions":             - /url: "#"         - listitem:           - link "Functions":             - /url: "#"         - listitem:           - link "next.config.js Options":             - /url: "#"         - listitem:           - link "CLI":             - /url: "#"         - listitem:           - link "Edge Runtime":             - /url: "#"     - listitem:       - link "Architecture":         - /url: "#"       - list:         - listitem:           - link "Accessibility":             - /url: "#"         - listitem:           - link "Fast Refresh":             - /url: "#"         - listitem:           - link "Next.js Compiler":             - /url: "#"         - listitem:           - link "Supported Browsers":             - /url: "#"         - listitem:           - link "Turbopack":             - /url: "#"     - listitem:       - link "Community":         - /url: "#"       - list:         - listitem:           - link "Contribution Guide":             - /url: "#" | - dialog "Sidebar":   - heading "Sidebar" [level=2]   - paragraph: Displays the mobile sidebar.   - text: Table of Contents   - list "Table of Contents":     - listitem:       - link "Getting Started":         - /url: "#"       - list:         - listitem:           - link "Installation":             - /url: "#"         - listitem:           - link "Project Structure":             - /url: "#"     - listitem:       - link "Build Your Application":         - /url: "#"       - list:         - listitem:           - link "Routing":             - /url: "#"         - listitem:           - link "Data Fetching":             - /url: "#"         - listitem:           - link "Rendering":             - /url: "#"         - listitem:           - link "Caching":             - /url: "#"         - listitem:           - link "Styling":             - /url: "#"         - listitem:           - link "Optimizing":             - /url: "#"         - listitem:           - link "Configuring":             - /url: "#"         - listitem:           - link "Testing":             - /url: "#"         - listitem:           - link "Authentication":             - /url: "#"         - listitem:           - link "Deploying":             - /url: "#"         - listitem:           - link "Upgrading":             - /url: "#"         - listitem:           - link "Examples":             - /url: "#"     - listitem:       - link "API Reference":         - /url: "#"       - list:         - listitem:           - link "Components":             - /url: "#"         - listitem:           - link "File Conventions":             - /url: "#"         - listitem:           - link "Functions":             - /url: "#"         - listitem:           - link "Configuration Options":             - /url: "#"         - listitem:           - link "CLI":             - /url: "#"         - listitem:           - link "Edge Runtime":             - /url: "#"     - listitem:       - link "Architecture":         - /url: "#"       - list:         - listitem:           - link "Accessibility":             - /url: "#"         - listitem:           - link "Fast Refresh":             - /url: "#"         - listitem:           - link "Compiler":             - /url: "#"         - listitem:           - link "Supported Browsers":             - /url: "#"         - listitem:           - link "Bundler":             - /url: "#"     - listitem:       - link "Community":         - /url: "#"       - list:         - listitem:           - link "Contribution Guide":             - /url: "#" |
| behavior | drawerKeyboard | value | {"tabsToTrigger":1,"focusStyles":{"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)","color":"rgb(255, 255, 255)"},"name":"Toggle Sidebar","expandedBefore":null,"afterEnter":{"open":true,"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"","aria":"- dialog \"Sidebar\":\n  - heading \"Sidebar\" [level=2]\n  - paragraph: Displays the mobile sidebar.\n  - text: Table of Contents\n  - list:\n    - listitem:\n      - link \"Getting Started\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Installation\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Project Structure\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Build Your Application\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Routing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Data Fetching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Rendering\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Caching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Styling\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Optimizing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Configuring\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Testing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Authentication\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Deploying\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Upgrading\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Examples\":\n            - /url: \"#\"\n    - listitem:\n      - link \"API Reference\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Components\":\n            - /url: \"#\"\n        - listitem:\n          - link \"File Conventions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Functions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"next.config.js Options\":\n            - /url: \"#\"\n        - listitem:\n          - link \"CLI\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Edge Runtime\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Architecture\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Accessibility\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Fast Refresh\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Next.js Compiler\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Supported Browsers\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Turbopack\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Community\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Contribution Guide\":\n            - /url: \"#\""},"afterEscape":{"open":false,"focus":"body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""},"spaceFrom":"button[sidebar-trigger] \"Toggle Sidebar\"","afterSpace":{"open":true,"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\""}} | {"tabsToTrigger":1,"focusStyles":{"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)","color":"rgb(250, 250, 250)"},"name":"Toggle Sidebar","expandedBefore":"false","afterEnter":{"open":true,"focus":"a[sidebar-menu-button] \"Getting Started\"","aria":"- dialog \"Sidebar\":\n  - heading \"Sidebar\" [level=2]\n  - paragraph: Displays the mobile sidebar.\n  - text: Table of Contents\n  - list \"Table of Contents\":\n    - listitem:\n      - link \"Getting Started\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Installation\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Project Structure\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Build Your Application\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Routing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Data Fetching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Rendering\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Caching\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Styling\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Optimizing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Configuring\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Testing\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Authentication\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Deploying\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Upgrading\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Examples\":\n            - /url: \"#\"\n    - listitem:\n      - link \"API Reference\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Components\":\n            - /url: \"#\"\n        - listitem:\n          - link \"File Conventions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Functions\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Configuration Options\":\n            - /url: \"#\"\n        - listitem:\n          - link \"CLI\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Edge Runtime\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Architecture\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Accessibility\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Fast Refresh\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Compiler\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Supported Browsers\":\n            - /url: \"#\"\n        - listitem:\n          - link \"Bundler\":\n            - /url: \"#\"\n    - listitem:\n      - link \"Community\":\n        - /url: \"#\"\n      - list:\n        - listitem:\n          - link \"Contribution Guide\":\n            - /url: \"#\""},"afterEscape":{"open":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""},"spaceFrom":"button[sidebar-trigger] \"Toggle Sidebar\"","afterSpace":{"open":true,"focus":"a[sidebar-menu-button] \"Getting Started\""}} |
| behavior | drawerRail | value | {"buttons":[{"slot":"sidebar-rail","name":"Toggle Sidebar","tabindex":"-1","shown":false,"fromInnerEdge":null,"width":0},{"slot":null,"name":"Close","tabindex":null,"shown":false,"fromInnerEdge":null,"width":0}],"buttonsInTree":0,"clicks":[{"fromInnerEdge":-4,"hit":"div[sheet-overlay]","closed":true},{"fromInnerEdge":1,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false},{"fromInnerEdge":8,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false}]} | {"buttons":[],"buttonsInTree":0,"clicks":[{"fromInnerEdge":-4,"hit":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Table\"","closed":true},{"fromInnerEdge":1,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false},{"fromInnerEdge":8,"hit":"div[sidebar-group] \"Table of ContentsGetting StartedInstalla\"","closed":false}]} |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | margin | 0px -4px 0px 186px | 0px -4px 0px 188.828px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTrigger | rotate | 180deg | none |
| rest | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| rest | breadcrumb | width | 90px | 87.1719px |
| rest | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | breadcrumb | box.width | 90 | 87.17 |
| rest | breadcrumbList | width | 90px | 87.1719px |
| rest | breadcrumbList | box.width | 90 | 87.17 |
| rest | breadcrumbItem | width | 90px | 87.1719px |
| rest | breadcrumbItem | gap | 6px | 4px |
| rest | breadcrumbItem | box.width | 90 | 87.17 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebar | gap | 16px | 0px |
| drawer | sidebar | font-size | 16px | 14px |
| drawer | sidebar | line-height | 24px | 20px |
| drawer | sidebar | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| drawer | sidebar | overflow | visible | auto |
| drawer | inner | shown | no | yes |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | groupLabel | gap | normal | 8px |
| drawer | section | padding | 8px | 6px 8px |
| drawer | section | text-align | left | start |
| drawer | sub | box.x | 76 | 75 |
| drawer | subItem | box.x | 87 | 86 |
| drawer | subLink | padding | 0px 8px | 4px 8px |
| drawer | activeSubLink | padding | 0px 8px | 4px 8px |
| drawer | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTrigger | padding | 0px | 4px 0px |
| drawer | sidebarTrigger | margin | 0px -4px 0px 186px | 0px -4px 0px 188.828px |
| drawer | sidebarTrigger | gap | 8px | normal |
| drawer | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | cursor | default | pointer |
| drawer | sidebarTrigger | rotate | 180deg | none |
| drawer | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTriggerIcon | cursor | default | pointer |
| drawer | sidebarTriggerIcon | transform | none | matrix(-1, 0, 0, 1, 0, 0) |
| drawer | breadcrumb | width | 90px | 87.1719px |
| drawer | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | breadcrumb | box.width | 90 | 87.17 |
| drawer | breadcrumbList | width | 90px | 87.1719px |
| drawer | breadcrumbList | box.width | 90 | 87.17 |
| drawer | breadcrumbItem | width | 90px | 87.1719px |
| drawer | breadcrumbItem | gap | 6px | 4px |
| drawer | breadcrumbItem | box.width | 90 | 87.17 |
| drawer | breadcrumbPage | width | 90px | 87.1719px |
| drawer | breadcrumbPage | box.width | 90 | 87.17 |
| drawer | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
