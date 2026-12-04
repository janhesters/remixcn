# Sidebar 03: shadcn against RemixCN after

Chromium 156.0.8078.4 (shadcn) and 156.0.8078.4 (RemixCN). Colors as painted sRGB; font families left out.

## standalone-desktop-light

Focus order by name, the same on both: Documentationv1.0.0 → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring.

Collapsed focus order by name differs. shadcn: Documentationv1.0.0 → Getting Started → Installation → Project Structure. RemixCN: Toggle Sidebar → Build Your Application → outside the block → Toggle Sidebar.

Same on both: frameShown, frameWidth, frameInnerWidth, background, focusOrder, sectionHover, subLinkHover, logoHover, scrolled, reopened, railHover, railCollapsed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | links | value | ["Documentationv1.0.0","Getting Started","Installation","Project Structure","Build Your Application","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","API Reference","Components","File Conventions","Functions","next.config.js Options","CLI","Edge Runtime","Architecture","Accessibility","Fast Refresh","Next.js Compiler","Supported Browsers","Turbopack","Community","Contribution Guide","Build Your Application"] | ["Documentationv1.0.0","Getting Started","Installation","Project Structure","Build Your Application","Routing","Data Fetching aria-current=page","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","API Reference","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Architecture","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Community","Contribution Guide","Build Your Application"] |
| behavior | icons | value | ["sidebar-menu-button \"Documentationv1.0.0\" ba49da8d 16×16","sidebar-trigger \"Toggle Sidebar\" 69ebb62c 16×16","breadcrumb-separator \"\" 7211d473 14×14"] | ["sidebar-menu-button \"Documentationv1.0.0\" ba49da8d 16×16","sidebar-trigger \"Toggle Sidebar\" 778029c7 16×16","breadcrumb-separator \"\" 7211d473 14×14"] |
| behavior | breadcrumbHover | value | {"color":"rgb(0, 0, 0)","background-color":"rgba(0, 0, 0, 0)","cursor":"pointer","text-decoration-line":"none"} | {"color":"rgb(10, 10, 10)","background-color":"rgba(0, 0, 0, 0)","cursor":"pointer","text-decoration-line":"none"} |
| behavior | keyboard | value | {"tabs":7,"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"},"afterEnter":{"hash":"","focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","drawer":false}} | {"tabs":7,"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"},"afterEnter":{"hash":"","focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","drawer":false}} |
| behavior | collapseMotion | value | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"left","properties":["left"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"right","properties":["right"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-trigger]","name":"background-color","properties":["backgroundColor"],"durationMs":150,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"button[sidebar-trigger]","name":"color","properties":["color"],"durationMs":150,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"}],"from":"0","to":"-256","startsAfterMs":61,"lastsMs":183} | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-inner]","name":"visibility","properties":["visibility"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"button[sidebar-trigger]","name":"background-color","properties":["backgroundColor"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"0","to":"-256","startsAfterMs":112,"lastsMs":195} |
| behavior | railCollapse | value | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"left","properties":["left"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"background-color","properties":["backgroundColor"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"right","properties":["right"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":150,"delayMs":0,"easing":"linear"}],"from":"0","to":"-256","startsAfterMs":70,"lastsMs":184,"state":"collapsed"} | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-inner]","name":"visibility","properties":["visibility"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"background-color","properties":["backgroundColor"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"0","to":"-256","startsAfterMs":98,"lastsMs":183,"state":"collapsed"} |
| behavior | railExpand | value | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"left","properties":["left"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"right","properties":["right"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":150,"delayMs":0,"easing":"linear"}],"from":"-256","to":"0","startsAfterMs":64,"lastsMs":182,"state":"expanded"} | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-inner]","name":"visibility","properties":["visibility"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"-256","to":"0","startsAfterMs":125,"lastsMs":196,"state":"expanded"} |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerMenu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | logo | padding | 8px | 6px 8px |
| rest | logo | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | logo | text-align | left | start |
| rest | logoTile | text-align | left | start |
| rest | logoIcon | text-align | left | start |
| rest | logoText | width | 104px | 94.1719px |
| rest | logoText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | logoText | text-align | left | start |
| rest | logoText | box.width | 104 | 94.17 |
| rest | logoTitle | width | 104px | 94.1719px |
| rest | logoTitle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | logoTitle | text-align | left | start |
| rest | logoTitle | box.width | 104 | 94.17 |
| rest | logoVersion | width | 104px | 94.1719px |
| rest | logoVersion | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | logoVersion | text-align | left | start |
| rest | logoVersion | box.width | 104 | 94.17 |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | section | padding | 8px | 6px 8px |
| rest | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | section | text-align | left | start |
| rest | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sub | box.x | 23 | 22 |
| rest | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | subItem | box.x | 34 | 33 |
| rest | subLink | padding | 0px 8px | 4px 8px |
| rest | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | activeSubLink | padding | 0px 8px | 4px 8px |
| rest | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| rest | separator | height | 0px | 16px |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 31.5 | 23.5 |
| rest | separator | box.height | 0 | 16 |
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
| rest | breadcrumbSeparator | box.x | 470 | 461.67 |
| rest | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.x | 494 | 481.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | headerMenu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | logo | padding | 8px | 6px 8px |
| collapsed | logo | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | logo | text-align | left | start |
| collapsed | logoTile | text-align | left | start |
| collapsed | logoIcon | text-align | left | start |
| collapsed | logoText | width | 104px | 94.1719px |
| collapsed | logoText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | logoText | text-align | left | start |
| collapsed | logoText | box.width | 104 | 94.17 |
| collapsed | logoTitle | width | 104px | 94.1719px |
| collapsed | logoTitle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | logoTitle | text-align | left | start |
| collapsed | logoTitle | box.width | 104 | 94.17 |
| collapsed | logoVersion | width | 104px | 94.1719px |
| collapsed | logoVersion | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | logoVersion | text-align | left | start |
| collapsed | logoVersion | box.width | 104 | 94.17 |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | section | padding | 8px | 6px 8px |
| collapsed | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | section | text-align | left | start |
| collapsed | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sub | box.x | -233 | -234 |
| collapsed | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | subItem | box.x | -222 | -223 |
| collapsed | subLink | padding | 0px 8px | 4px 8px |
| collapsed | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | activeSubLink | padding | 0px 8px | 4px 8px |
| collapsed | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| collapsed | separator | height | 0px | 16px |
| collapsed | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsed | separator | box.y | 31.5 | 23.5 |
| collapsed | separator | box.height | 0 | 16 |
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
| collapsed | breadcrumbSeparator | box.x | 214 | 205.67 |
| collapsed | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparatorIcon | box.x | 214 | 205.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumbPage | box.x | 238 | 225.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | focusOrder | value | ["a[sidebar-menu-button] \"Documentationv1.0.0\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Documentationv1.0.0Getting StartedInstal\"","button[sidebar-trigger] \"Toggle Sidebar\""] |

## standalone-desktop-dark

Focus order by name, the same on both: Documentationv1.0.0 → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring.

Collapsed focus order by name differs. shadcn: Documentationv1.0.0 → Getting Started → Installation → Project Structure. RemixCN: Toggle Sidebar → Build Your Application → outside the block → Toggle Sidebar.

Same on both: frameShown, frameWidth, frameInnerWidth, focusOrder, sectionHover, subLinkHover, logoHover, breadcrumbHover, scrolled, reopened, railHover, railCollapsed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | links | value | ["Documentationv1.0.0","Getting Started","Installation","Project Structure","Build Your Application","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","API Reference","Components","File Conventions","Functions","next.config.js Options","CLI","Edge Runtime","Architecture","Accessibility","Fast Refresh","Next.js Compiler","Supported Browsers","Turbopack","Community","Contribution Guide","Build Your Application"] | ["Documentationv1.0.0","Getting Started","Installation","Project Structure","Build Your Application","Routing","Data Fetching aria-current=page","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","API Reference","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Architecture","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Community","Contribution Guide","Build Your Application"] |
| behavior | icons | value | ["sidebar-menu-button \"Documentationv1.0.0\" ba49da8d 16×16","sidebar-trigger \"Toggle Sidebar\" 69ebb62c 16×16","breadcrumb-separator \"\" 7211d473 14×14"] | ["sidebar-menu-button \"Documentationv1.0.0\" ba49da8d 16×16","sidebar-trigger \"Toggle Sidebar\" 778029c7 16×16","breadcrumb-separator \"\" 7211d473 14×14"] |
| behavior | keyboard | value | {"tabs":7,"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"},"afterEnter":{"hash":"","focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","drawer":false}} | {"tabs":7,"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"},"afterEnter":{"hash":"","focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","drawer":false}} |
| behavior | collapseMotion | value | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"left","properties":["left"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"right","properties":["right"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-trigger]","name":"background-color","properties":["backgroundColor"],"durationMs":150,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"button[sidebar-trigger]","name":"color","properties":["color"],"durationMs":150,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"}],"from":"0","to":"-256","startsAfterMs":75,"lastsMs":183} | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-inner]","name":"visibility","properties":["visibility"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"button[sidebar-trigger]","name":"background-color","properties":["backgroundColor"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"0","to":"-256","startsAfterMs":176,"lastsMs":192} |
| behavior | railCollapse | value | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"left","properties":["left"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"background-color","properties":["backgroundColor"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"right","properties":["right"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":150,"delayMs":0,"easing":"linear"}],"from":"0","to":"-256","startsAfterMs":60,"lastsMs":193,"state":"collapsed"} | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-inner]","name":"visibility","properties":["visibility"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"background-color","properties":["backgroundColor"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"0","to":"-256","startsAfterMs":102,"lastsMs":237,"state":"collapsed"} |
| behavior | railExpand | value | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"left","properties":["left"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"right","properties":["right"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":150,"delayMs":0,"easing":"linear"}],"from":"-256","to":"0","startsAfterMs":55,"lastsMs":184,"state":"expanded"} | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-inner]","name":"visibility","properties":["visibility"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"-256","to":"0","startsAfterMs":224,"lastsMs":185,"state":"expanded"} |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | logo | padding | 8px | 6px 8px |
| rest | logo | text-align | left | start |
| rest | logoTile | text-align | left | start |
| rest | logoIcon | text-align | left | start |
| rest | logoText | width | 104px | 94.1719px |
| rest | logoText | text-align | left | start |
| rest | logoText | box.width | 104 | 94.17 |
| rest | logoTitle | width | 104px | 94.1719px |
| rest | logoTitle | text-align | left | start |
| rest | logoTitle | box.width | 104 | 94.17 |
| rest | logoVersion | width | 104px | 94.1719px |
| rest | logoVersion | text-align | left | start |
| rest | logoVersion | box.width | 104 | 94.17 |
| rest | section | padding | 8px | 6px 8px |
| rest | section | text-align | left | start |
| rest | sub | box.x | 23 | 22 |
| rest | subItem | box.x | 34 | 33 |
| rest | subLink | padding | 0px 8px | 4px 8px |
| rest | activeSubLink | padding | 0px 8px | 4px 8px |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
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
| rest | separator | height | 0px | 16px |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 31.5 | 23.5 |
| rest | separator | box.height | 0 | 16 |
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
| rest | breadcrumbSeparator | box.x | 470 | 461.67 |
| rest | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | box.x | 494 | 481.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | logo | padding | 8px | 6px 8px |
| collapsed | logo | text-align | left | start |
| collapsed | logoTile | text-align | left | start |
| collapsed | logoIcon | text-align | left | start |
| collapsed | logoText | width | 104px | 94.1719px |
| collapsed | logoText | text-align | left | start |
| collapsed | logoText | box.width | 104 | 94.17 |
| collapsed | logoTitle | width | 104px | 94.1719px |
| collapsed | logoTitle | text-align | left | start |
| collapsed | logoTitle | box.width | 104 | 94.17 |
| collapsed | logoVersion | width | 104px | 94.1719px |
| collapsed | logoVersion | text-align | left | start |
| collapsed | logoVersion | box.width | 104 | 94.17 |
| collapsed | section | padding | 8px | 6px 8px |
| collapsed | section | text-align | left | start |
| collapsed | sub | box.x | -233 | -234 |
| collapsed | subItem | box.x | -222 | -223 |
| collapsed | subLink | padding | 0px 8px | 4px 8px |
| collapsed | activeSubLink | padding | 0px 8px | 4px 8px |
| collapsed | rail | background-color | rgba(0, 0, 0, 0) | rgba(23, 23, 23, 0.84) |
| collapsed | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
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
| collapsed | separator | height | 0px | 16px |
| collapsed | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsed | separator | box.y | 31.5 | 23.5 |
| collapsed | separator | box.height | 0 | 16 |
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
| collapsed | breadcrumbSeparator | box.x | 214 | 205.67 |
| collapsed | breadcrumbSeparatorIcon | box.x | 214 | 205.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | box.x | 238 | 225.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | focusOrder | value | ["a[sidebar-menu-button] \"Documentationv1.0.0\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Documentationv1.0.0Getting StartedInstal\"","button[sidebar-trigger] \"Toggle Sidebar\""] |

## standalone-tablet-light

Focus order by name, the same on both: Documentationv1.0.0 → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring.

Collapsed focus order by name differs. shadcn: Documentationv1.0.0 → Getting Started → Installation → Project Structure. RemixCN: Toggle Sidebar → Build Your Application → outside the block → Toggle Sidebar.

Same on both: frameShown, frameWidth, frameInnerWidth, background, focusOrder, sectionHover, subLinkHover, logoHover, scrolled, reopened, railHover, railCollapsed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | links | value | ["Documentationv1.0.0","Getting Started","Installation","Project Structure","Build Your Application","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","API Reference","Components","File Conventions","Functions","next.config.js Options","CLI","Edge Runtime","Architecture","Accessibility","Fast Refresh","Next.js Compiler","Supported Browsers","Turbopack","Community","Contribution Guide","Build Your Application"] | ["Documentationv1.0.0","Getting Started","Installation","Project Structure","Build Your Application","Routing","Data Fetching aria-current=page","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","API Reference","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Architecture","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Community","Contribution Guide","Build Your Application"] |
| behavior | icons | value | ["sidebar-menu-button \"Documentationv1.0.0\" ba49da8d 16×16","sidebar-trigger \"Toggle Sidebar\" 69ebb62c 16×16","breadcrumb-separator \"\" 7211d473 14×14"] | ["sidebar-menu-button \"Documentationv1.0.0\" ba49da8d 16×16","sidebar-trigger \"Toggle Sidebar\" 778029c7 16×16","breadcrumb-separator \"\" 7211d473 14×14"] |
| behavior | breadcrumbHover | value | {"color":"rgb(0, 0, 0)","background-color":"rgba(0, 0, 0, 0)","cursor":"pointer","text-decoration-line":"none"} | {"color":"rgb(10, 10, 10)","background-color":"rgba(0, 0, 0, 0)","cursor":"pointer","text-decoration-line":"none"} |
| behavior | keyboard | value | {"tabs":7,"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"},"afterEnter":{"hash":"","focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","drawer":false}} | {"tabs":7,"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"},"afterEnter":{"hash":"","focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","drawer":false}} |
| behavior | collapseMotion | value | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"left","properties":["left"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"right","properties":["right"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-trigger]","name":"background-color","properties":["backgroundColor"],"durationMs":150,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"button[sidebar-trigger]","name":"color","properties":["color"],"durationMs":150,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"}],"from":"0","to":"-256","startsAfterMs":89,"lastsMs":185} | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-inner]","name":"visibility","properties":["visibility"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"button[sidebar-trigger]","name":"background-color","properties":["backgroundColor"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"0","to":"-256","startsAfterMs":143,"lastsMs":182} |
| behavior | railCollapse | value | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"left","properties":["left"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"background-color","properties":["backgroundColor"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"right","properties":["right"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":150,"delayMs":0,"easing":"linear"}],"from":"0","to":"-256","startsAfterMs":63,"lastsMs":182,"state":"collapsed"} | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-inner]","name":"visibility","properties":["visibility"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"background-color","properties":["backgroundColor"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"0","to":"-256","startsAfterMs":173,"lastsMs":201,"state":"collapsed"} |
| behavior | railExpand | value | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"left","properties":["left"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"right","properties":["right"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":150,"delayMs":0,"easing":"linear"}],"from":"-256","to":"0","startsAfterMs":54,"lastsMs":184,"state":"expanded"} | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-inner]","name":"visibility","properties":["visibility"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"-256","to":"0","startsAfterMs":119,"lastsMs":209,"state":"expanded"} |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerMenu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | logo | padding | 8px | 6px 8px |
| rest | logo | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | logo | text-align | left | start |
| rest | logoTile | text-align | left | start |
| rest | logoIcon | text-align | left | start |
| rest | logoText | width | 104px | 94.1719px |
| rest | logoText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | logoText | text-align | left | start |
| rest | logoText | box.width | 104 | 94.17 |
| rest | logoTitle | width | 104px | 94.1719px |
| rest | logoTitle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | logoTitle | text-align | left | start |
| rest | logoTitle | box.width | 104 | 94.17 |
| rest | logoVersion | width | 104px | 94.1719px |
| rest | logoVersion | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | logoVersion | text-align | left | start |
| rest | logoVersion | box.width | 104 | 94.17 |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | section | padding | 8px | 6px 8px |
| rest | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | section | text-align | left | start |
| rest | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sub | box.x | 23 | 22 |
| rest | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | subItem | box.x | 34 | 33 |
| rest | subLink | padding | 0px 8px | 4px 8px |
| rest | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | activeSubLink | padding | 0px 8px | 4px 8px |
| rest | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| rest | separator | height | 0px | 16px |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 31.5 | 23.5 |
| rest | separator | box.height | 0 | 16 |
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
| rest | breadcrumbSeparator | box.x | 470 | 461.67 |
| rest | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.x | 494 | 481.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | headerMenu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | logo | padding | 8px | 6px 8px |
| collapsed | logo | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | logo | text-align | left | start |
| collapsed | logoTile | text-align | left | start |
| collapsed | logoIcon | text-align | left | start |
| collapsed | logoText | width | 104px | 94.1719px |
| collapsed | logoText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | logoText | text-align | left | start |
| collapsed | logoText | box.width | 104 | 94.17 |
| collapsed | logoTitle | width | 104px | 94.1719px |
| collapsed | logoTitle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | logoTitle | text-align | left | start |
| collapsed | logoTitle | box.width | 104 | 94.17 |
| collapsed | logoVersion | width | 104px | 94.1719px |
| collapsed | logoVersion | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | logoVersion | text-align | left | start |
| collapsed | logoVersion | box.width | 104 | 94.17 |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | section | padding | 8px | 6px 8px |
| collapsed | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | section | text-align | left | start |
| collapsed | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sub | box.x | -233 | -234 |
| collapsed | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | subItem | box.x | -222 | -223 |
| collapsed | subLink | padding | 0px 8px | 4px 8px |
| collapsed | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | activeSubLink | padding | 0px 8px | 4px 8px |
| collapsed | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | rail | background-color | rgba(0, 0, 0, 0) | rgba(250, 250, 250, 0.44) |
| collapsed | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| collapsed | separator | height | 0px | 16px |
| collapsed | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsed | separator | box.y | 31.5 | 23.5 |
| collapsed | separator | box.height | 0 | 16 |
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
| collapsed | breadcrumbSeparator | box.x | 214 | 205.67 |
| collapsed | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparatorIcon | box.x | 214 | 205.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumbPage | box.x | 238 | 225.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | focusOrder | value | ["a[sidebar-menu-button] \"Documentationv1.0.0\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Documentationv1.0.0Getting StartedInstal\"","button[sidebar-trigger] \"Toggle Sidebar\""] |

## standalone-tablet-dark

Focus order by name, the same on both: Documentationv1.0.0 → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring.

Collapsed focus order by name differs. shadcn: Documentationv1.0.0 → Getting Started → Installation → Project Structure. RemixCN: Toggle Sidebar → Build Your Application → outside the block → Toggle Sidebar.

Same on both: frameShown, frameWidth, frameInnerWidth, focusOrder, sectionHover, subLinkHover, logoHover, breadcrumbHover, scrolled, reopened, railHover, railCollapsed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | links | value | ["Documentationv1.0.0","Getting Started","Installation","Project Structure","Build Your Application","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","API Reference","Components","File Conventions","Functions","next.config.js Options","CLI","Edge Runtime","Architecture","Accessibility","Fast Refresh","Next.js Compiler","Supported Browsers","Turbopack","Community","Contribution Guide","Build Your Application"] | ["Documentationv1.0.0","Getting Started","Installation","Project Structure","Build Your Application","Routing","Data Fetching aria-current=page","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","API Reference","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Architecture","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Community","Contribution Guide","Build Your Application"] |
| behavior | icons | value | ["sidebar-menu-button \"Documentationv1.0.0\" ba49da8d 16×16","sidebar-trigger \"Toggle Sidebar\" 69ebb62c 16×16","breadcrumb-separator \"\" 7211d473 14×14"] | ["sidebar-menu-button \"Documentationv1.0.0\" ba49da8d 16×16","sidebar-trigger \"Toggle Sidebar\" 778029c7 16×16","breadcrumb-separator \"\" 7211d473 14×14"] |
| behavior | keyboard | value | {"tabs":7,"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"},"afterEnter":{"hash":"","focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","drawer":false}} | {"tabs":7,"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"},"afterEnter":{"hash":"","focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","drawer":false}} |
| behavior | collapseMotion | value | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"left","properties":["left"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"right","properties":["right"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-trigger]","name":"background-color","properties":["backgroundColor"],"durationMs":150,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"button[sidebar-trigger]","name":"color","properties":["color"],"durationMs":150,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"}],"from":"0","to":"-256","startsAfterMs":71,"lastsMs":184} | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-inner]","name":"visibility","properties":["visibility"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"button[sidebar-trigger]","name":"background-color","properties":["backgroundColor"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"0","to":"-256","startsAfterMs":69,"lastsMs":184} |
| behavior | railCollapse | value | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"left","properties":["left"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"background-color","properties":["backgroundColor"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"right","properties":["right"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":150,"delayMs":0,"easing":"linear"}],"from":"0","to":"-256","startsAfterMs":59,"lastsMs":184,"state":"collapsed"} | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-inner]","name":"visibility","properties":["visibility"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"background-color","properties":["backgroundColor"],"durationMs":68.46755553390486,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"0","to":"-256","startsAfterMs":96,"lastsMs":176,"state":"collapsed"} |
| behavior | railExpand | value | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"left","properties":["left"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"right","properties":["right"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":150,"delayMs":0,"easing":"linear"}],"from":"-256","to":"0","startsAfterMs":56,"lastsMs":203,"state":"expanded"} | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-inner]","name":"visibility","properties":["visibility"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"-256","to":"0","startsAfterMs":88,"lastsMs":183,"state":"expanded"} |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | logo | padding | 8px | 6px 8px |
| rest | logo | text-align | left | start |
| rest | logoTile | text-align | left | start |
| rest | logoIcon | text-align | left | start |
| rest | logoText | width | 104px | 94.1719px |
| rest | logoText | text-align | left | start |
| rest | logoText | box.width | 104 | 94.17 |
| rest | logoTitle | width | 104px | 94.1719px |
| rest | logoTitle | text-align | left | start |
| rest | logoTitle | box.width | 104 | 94.17 |
| rest | logoVersion | width | 104px | 94.1719px |
| rest | logoVersion | text-align | left | start |
| rest | logoVersion | box.width | 104 | 94.17 |
| rest | section | padding | 8px | 6px 8px |
| rest | section | text-align | left | start |
| rest | sub | box.x | 23 | 22 |
| rest | subItem | box.x | 34 | 33 |
| rest | subLink | padding | 0px 8px | 4px 8px |
| rest | activeSubLink | padding | 0px 8px | 4px 8px |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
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
| rest | separator | height | 0px | 16px |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 31.5 | 23.5 |
| rest | separator | box.height | 0 | 16 |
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
| rest | breadcrumbSeparator | box.x | 470 | 461.67 |
| rest | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | box.x | 494 | 481.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | logo | padding | 8px | 6px 8px |
| collapsed | logo | text-align | left | start |
| collapsed | logoTile | text-align | left | start |
| collapsed | logoIcon | text-align | left | start |
| collapsed | logoText | width | 104px | 94.1719px |
| collapsed | logoText | text-align | left | start |
| collapsed | logoText | box.width | 104 | 94.17 |
| collapsed | logoTitle | width | 104px | 94.1719px |
| collapsed | logoTitle | text-align | left | start |
| collapsed | logoTitle | box.width | 104 | 94.17 |
| collapsed | logoVersion | width | 104px | 94.1719px |
| collapsed | logoVersion | text-align | left | start |
| collapsed | logoVersion | box.width | 104 | 94.17 |
| collapsed | section | padding | 8px | 6px 8px |
| collapsed | section | text-align | left | start |
| collapsed | sub | box.x | -233 | -234 |
| collapsed | subItem | box.x | -222 | -223 |
| collapsed | subLink | padding | 0px 8px | 4px 8px |
| collapsed | activeSubLink | padding | 0px 8px | 4px 8px |
| collapsed | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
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
| collapsed | separator | height | 0px | 16px |
| collapsed | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsed | separator | box.y | 31.5 | 23.5 |
| collapsed | separator | box.height | 0 | 16 |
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
| collapsed | breadcrumbSeparator | box.x | 214 | 205.67 |
| collapsed | breadcrumbSeparatorIcon | box.x | 214 | 205.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | box.x | 238 | 225.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | focusOrder | value | ["a[sidebar-menu-button] \"Documentationv1.0.0\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Documentationv1.0.0Getting StartedInstal\"","button[sidebar-trigger] \"Toggle Sidebar\""] |

## standalone-phone-light

Focus order by name, the same on both: Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block.

Drawer focus order by name differs. shadcn: Documentationv1.0.0 → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering. RemixCN: Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching.

Same on both: frameShown, frameWidth, frameInnerWidth, background, drawerScrolled, drawerClosed, drawerOutsideClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | links | value | ["Build Your Application"] | ["Documentationv1.0.0","Getting Started","Installation","Project Structure","Build Your Application","Routing","Data Fetching aria-current=page","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","API Reference","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Architecture","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Community","Contribution Guide","Build Your Application"] |
| behavior | icons | value | ["sidebar-trigger \"Toggle Sidebar\" 69ebb62c 16×16"] | ["sidebar-trigger \"Toggle Sidebar\" 778029c7 16×16"] |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\""] |
| behavior | drawerOpenMotion | value | {"animations":[{"kind":"CSSAnimation","target":"div[sheet-overlay]","name":"enter","properties":["transform","filter","opacity"],"durationMs":150,"delayMs":0,"easing":"ease"},{"kind":"CSSAnimation","target":"div[sidebar]","name":"enter","properties":["transform","filter","opacity"],"durationMs":500,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"}],"from":"hidden","to":"0","startsAfterMs":99,"lastsMs":451} | {"animations":[{"kind":"CSSTransition","target":"dialog[sidebar]","name":"opacity","properties":["opacity"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]::backdrop","name":"opacity","properties":["opacity"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"a[sidebar-menu-button]","name":"background-color","properties":["backgroundColor"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"a[sidebar-menu-button]","name":"color","properties":["color"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"hidden","to":"0","startsAfterMs":195,"lastsMs":273} |
| behavior | drawerCloseMotion | value | {"animations":[{"kind":"CSSAnimation","target":"div[sheet-overlay]","name":"exit","properties":["transform","filter","opacity"],"durationMs":150,"delayMs":0,"easing":"ease"},{"kind":"CSSAnimation","target":"div[sidebar]","name":"exit","properties":["transform","filter","opacity"],"durationMs":300,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"}],"from":"0","to":"hidden","startsAfterMs":30,"lastsMs":314} | {"animations":[{"kind":"CSSTransition","target":"dialog[sidebar]","name":"display","properties":["display"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"opacity","properties":["opacity"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"overlay","properties":["overlay"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]::backdrop","name":"opacity","properties":["opacity"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"0","to":"hidden","startsAfterMs":163,"lastsMs":189} |
| behavior | backdrop | value | {"kind":"element","background-color":"rgba(0, 0, 0, 0.5)","backdrop-filter":"none","opacity":"1","box":{"x":0,"y":0,"width":390,"height":844}} | {"kind":"::backdrop","background-color":"rgba(0, 0, 0, 0.1)","backdrop-filter":"blur(4px)","opacity":"1"} |
| behavior | backdropPaint | value | {"closed":{"x":378,"y":400,"color":"rgb(255, 255, 255)"},"open":{"x":378,"y":400,"color":"rgb(127, 127, 127)"}} | {"closed":{"x":378,"y":400,"color":"rgb(255, 255, 255)"},"open":{"x":378,"y":400,"color":"rgb(228, 228, 228)"}} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)","font-size":"16px"},"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\""} | {"tag":"dialog","role":null,"modal":null,"name":"c97-title","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)","font-size":"14px"},"focus":"a[sidebar-menu-button] \"Documentationv1.0.0\""} |
| behavior | drawerFocusOrder | value | ["a[sidebar-menu-button] \"Documentationv1.0.0\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\""] | ["a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\""] |
| behavior | drawerKeyboard | value | {"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"},"afterEnter":{"open":1,"focus":"a[sidebar-menu-sub-button] \"Data Fetching\""}} | {"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"},"afterEnter":{"open":0,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerOutsideFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| rest | separator | height | 0px | 16px |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 31.5 | 23.5 |
| rest | separator | box.height | 0 | 16 |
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
| drawer | inner | shown | no | yes |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | headerMenu | font-size | 16px | 14px |
| drawer | headerMenu | line-height | 24px | 20px |
| drawer | headerMenu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | logo | padding | 8px | 6px 8px |
| drawer | logo | outline | none | rgb(115, 115, 115) solid 2px |
| drawer | logo | outline-offset | 0px | 2px |
| drawer | logo | text-align | left | start |
| drawer | logoTile | text-align | left | start |
| drawer | logoIcon | text-align | left | start |
| drawer | logoText | width | 104px | 94.1719px |
| drawer | logoText | text-align | left | start |
| drawer | logoText | box.width | 104 | 94.17 |
| drawer | logoTitle | width | 104px | 94.1719px |
| drawer | logoTitle | text-align | left | start |
| drawer | logoTitle | box.width | 104 | 94.17 |
| drawer | logoVersion | width | 104px | 94.1719px |
| drawer | logoVersion | text-align | left | start |
| drawer | logoVersion | box.width | 104 | 94.17 |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menu | font-size | 16px | 14px |
| drawer | menu | line-height | 24px | 20px |
| drawer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menuItem | font-size | 16px | 14px |
| drawer | menuItem | line-height | 24px | 20px |
| drawer | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | section | padding | 8px | 6px 8px |
| drawer | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | section | text-align | left | start |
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
| drawer | activeSubLink | padding | 0px 8px | 4px 8px |
| drawer | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| drawer | separator | height | 0px | 16px |
| drawer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawer | separator | box.y | 31.5 | 23.5 |
| drawer | separator | box.height | 0 | 16 |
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

Focus order by name, the same on both: Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block.

Drawer focus order by name differs. shadcn: Documentationv1.0.0 → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering. RemixCN: Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching.

Same on both: frameShown, frameWidth, frameInnerWidth, drawerScrolled, drawerClosed, drawerOutsideClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | links | value | ["Build Your Application"] | ["Documentationv1.0.0","Getting Started","Installation","Project Structure","Build Your Application","Routing","Data Fetching aria-current=page","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","API Reference","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Architecture","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Community","Contribution Guide","Build Your Application"] |
| behavior | icons | value | ["sidebar-trigger \"Toggle Sidebar\" 69ebb62c 16×16"] | ["sidebar-trigger \"Toggle Sidebar\" 778029c7 16×16"] |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\""] |
| behavior | drawerOpenMotion | value | {"animations":[{"kind":"CSSAnimation","target":"div[sheet-overlay]","name":"enter","properties":["transform","filter","opacity"],"durationMs":150,"delayMs":0,"easing":"ease"},{"kind":"CSSAnimation","target":"div[sidebar]","name":"enter","properties":["transform","filter","opacity"],"durationMs":500,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"}],"from":"hidden","to":"0","startsAfterMs":66,"lastsMs":485} | {"animations":[{"kind":"CSSTransition","target":"dialog[sidebar]","name":"opacity","properties":["opacity"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]::backdrop","name":"opacity","properties":["opacity"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"a[sidebar-menu-button]","name":"background-color","properties":["backgroundColor"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"hidden","to":"0","startsAfterMs":107,"lastsMs":219} |
| behavior | drawerCloseMotion | value | {"animations":[{"kind":"CSSAnimation","target":"div[sheet-overlay]","name":"exit","properties":["transform","filter","opacity"],"durationMs":150,"delayMs":0,"easing":"ease"},{"kind":"CSSAnimation","target":"div[sidebar]","name":"exit","properties":["transform","filter","opacity"],"durationMs":300,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"}],"from":"0","to":"hidden","startsAfterMs":30,"lastsMs":316} | {"animations":[{"kind":"CSSTransition","target":"dialog[sidebar]","name":"display","properties":["display"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"opacity","properties":["opacity"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"overlay","properties":["overlay"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]::backdrop","name":"opacity","properties":["opacity"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"0","to":"hidden","startsAfterMs":86,"lastsMs":161} |
| behavior | backdrop | value | {"kind":"element","background-color":"rgba(0, 0, 0, 0.5)","backdrop-filter":"none","opacity":"1","box":{"x":0,"y":0,"width":390,"height":844}} | {"kind":"::backdrop","background-color":"rgba(0, 0, 0, 0.1)","backdrop-filter":"blur(4px)","opacity":"1"} |
| behavior | backdropPaint | value | {"closed":{"x":378,"y":400,"color":"rgb(10, 10, 10)"},"open":{"x":378,"y":400,"color":"rgb(5, 5, 5)"}} | {"closed":{"x":378,"y":400,"color":"rgb(10, 10, 10)"},"open":{"x":378,"y":400,"color":"rgb(10, 10, 10)"}} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)","font-size":"16px"},"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\""} | {"tag":"dialog","role":null,"modal":null,"name":"c97-title","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)","font-size":"14px"},"focus":"a[sidebar-menu-button] \"Documentationv1.0.0\""} |
| behavior | drawerFocusOrder | value | ["a[sidebar-menu-button] \"Documentationv1.0.0\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\""] | ["a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\""] |
| behavior | drawerKeyboard | value | {"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"},"afterEnter":{"open":1,"focus":"a[sidebar-menu-sub-button] \"Data Fetching\""}} | {"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"},"afterEnter":{"open":0,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerOutsideFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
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
| rest | separator | height | 0px | 16px |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 31.5 | 23.5 |
| rest | separator | box.height | 0 | 16 |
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
| drawer | inner | shown | no | yes |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | headerMenu | font-size | 16px | 14px |
| drawer | headerMenu | line-height | 24px | 20px |
| drawer | logo | padding | 8px | 6px 8px |
| drawer | logo | outline | none | rgb(115, 115, 115) solid 2px |
| drawer | logo | outline-offset | 0px | 2px |
| drawer | logo | text-align | left | start |
| drawer | logoTile | text-align | left | start |
| drawer | logoIcon | text-align | left | start |
| drawer | logoText | width | 104px | 94.1719px |
| drawer | logoText | text-align | left | start |
| drawer | logoText | box.width | 104 | 94.17 |
| drawer | logoTitle | width | 104px | 94.1719px |
| drawer | logoTitle | text-align | left | start |
| drawer | logoTitle | box.width | 104 | 94.17 |
| drawer | logoVersion | width | 104px | 94.1719px |
| drawer | logoVersion | text-align | left | start |
| drawer | logoVersion | box.width | 104 | 94.17 |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | menu | font-size | 16px | 14px |
| drawer | menu | line-height | 24px | 20px |
| drawer | menuItem | font-size | 16px | 14px |
| drawer | menuItem | line-height | 24px | 20px |
| drawer | section | padding | 8px | 6px 8px |
| drawer | section | text-align | left | start |
| drawer | sub | font-size | 16px | 14px |
| drawer | sub | line-height | 24px | 20px |
| drawer | sub | box.x | 23 | 22 |
| drawer | subItem | font-size | 16px | 14px |
| drawer | subItem | line-height | 24px | 20px |
| drawer | subItem | box.x | 34 | 33 |
| drawer | subLink | padding | 0px 8px | 4px 8px |
| drawer | activeSubLink | padding | 0px 8px | 4px 8px |
| drawer | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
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
| drawer | separator | height | 0px | 16px |
| drawer | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawer | separator | box.y | 31.5 | 23.5 |
| drawer | separator | box.height | 0 | 16 |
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

Focus order by name, the same on both: Documentationv1.0.0 → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring.

Collapsed focus order by name differs. shadcn: Documentationv1.0.0 → Getting Started → Installation → Project Structure. RemixCN: Toggle Sidebar → Build Your Application → outside the block → outside the block.

Same on both: frameShown, frameWidth, frameInnerWidth, background, focusOrder, sectionHover, subLinkHover, logoHover, scrolled, reopened, railHover, railCollapsed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | links | value | ["Documentationv1.0.0","Getting Started","Installation","Project Structure","Build Your Application","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","API Reference","Components","File Conventions","Functions","next.config.js Options","CLI","Edge Runtime","Architecture","Accessibility","Fast Refresh","Next.js Compiler","Supported Browsers","Turbopack","Community","Contribution Guide","Build Your Application"] | ["Documentationv1.0.0","Getting Started","Installation","Project Structure","Build Your Application","Routing","Data Fetching aria-current=page","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","API Reference","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Architecture","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Community","Contribution Guide","Build Your Application"] |
| behavior | icons | value | ["sidebar-menu-button \"Documentationv1.0.0\" ba49da8d 16×16","sidebar-trigger \"Toggle Sidebar\" 69ebb62c 16×16","breadcrumb-separator \"\" 7211d473 14×14"] | ["sidebar-menu-button \"Documentationv1.0.0\" ba49da8d 16×16","sidebar-trigger \"Toggle Sidebar\" 778029c7 16×16","breadcrumb-separator \"\" 7211d473 14×14"] |
| behavior | breadcrumbHover | value | {"color":"rgb(0, 0, 0)","background-color":"rgba(0, 0, 0, 0)","cursor":"pointer","text-decoration-line":"none"} | {"color":"rgb(10, 10, 10)","background-color":"rgba(0, 0, 0, 0)","cursor":"pointer","text-decoration-line":"none"} |
| behavior | keyboard | value | {"tabs":7,"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"},"afterEnter":{"hash":"","focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","drawer":false}} | {"tabs":7,"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"},"afterEnter":{"hash":"","focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","drawer":false}} |
| behavior | collapseMotion | value | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"left","properties":["left"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"right","properties":["right"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-trigger]","name":"background-color","properties":["backgroundColor"],"durationMs":150,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"button[sidebar-trigger]","name":"color","properties":["color"],"durationMs":150,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"}],"from":"0","to":"-256","startsAfterMs":76,"lastsMs":201} | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-inner]","name":"visibility","properties":["visibility"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"button[sidebar-trigger]","name":"background-color","properties":["backgroundColor"],"durationMs":68.42955774816573,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"a[breadcrumb-link]","name":"color","properties":["color"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"0","to":"-256","startsAfterMs":139,"lastsMs":178} |
| behavior | railCollapse | value | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"left","properties":["left"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"background-color","properties":["backgroundColor"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"right","properties":["right"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":150,"delayMs":0,"easing":"linear"}],"from":"0","to":"-256","startsAfterMs":73,"lastsMs":184,"state":"collapsed"} | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-inner]","name":"visibility","properties":["visibility"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"background-color","properties":["backgroundColor"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"0","to":"-256","startsAfterMs":203,"lastsMs":171,"state":"collapsed"} |
| behavior | railExpand | value | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"left","properties":["left"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"right","properties":["right"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":150,"delayMs":0,"easing":"linear"}],"from":"-256","to":"0","startsAfterMs":66,"lastsMs":184,"state":"expanded"} | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-inner]","name":"visibility","properties":["visibility"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"-256","to":"0","startsAfterMs":160,"lastsMs":228,"state":"expanded"} |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerMenu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | logo | padding | 8px | 6px 8px |
| rest | logo | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | logo | text-align | left | start |
| rest | logoTile | text-align | left | start |
| rest | logoIcon | text-align | left | start |
| rest | logoText | width | 104px | 94.1719px |
| rest | logoText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | logoText | text-align | left | start |
| rest | logoText | box.width | 104 | 94.17 |
| rest | logoTitle | width | 104px | 94.1719px |
| rest | logoTitle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | logoTitle | text-align | left | start |
| rest | logoTitle | box.width | 104 | 94.17 |
| rest | logoVersion | width | 104px | 94.1719px |
| rest | logoVersion | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | logoVersion | text-align | left | start |
| rest | logoVersion | box.width | 104 | 94.17 |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | section | padding | 8px | 6px 8px |
| rest | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | section | text-align | left | start |
| rest | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sub | box.x | 23 | 22 |
| rest | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | subItem | box.x | 34 | 33 |
| rest | subLink | padding | 0px 8px | 4px 8px |
| rest | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | activeSubLink | padding | 0px 8px | 4px 8px |
| rest | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| rest | separator | height | 0px | 16px |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 31.5 | 23.5 |
| rest | separator | box.height | 0 | 16 |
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
| rest | breadcrumbSeparator | box.x | 470 | 461.67 |
| rest | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.x | 494 | 481.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | headerMenu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | logo | padding | 8px | 6px 8px |
| collapsed | logo | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | logo | text-align | left | start |
| collapsed | logoTile | text-align | left | start |
| collapsed | logoIcon | text-align | left | start |
| collapsed | logoText | width | 104px | 94.1719px |
| collapsed | logoText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | logoText | text-align | left | start |
| collapsed | logoText | box.width | 104 | 94.17 |
| collapsed | logoTitle | width | 104px | 94.1719px |
| collapsed | logoTitle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | logoTitle | text-align | left | start |
| collapsed | logoTitle | box.width | 104 | 94.17 |
| collapsed | logoVersion | width | 104px | 94.1719px |
| collapsed | logoVersion | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | logoVersion | text-align | left | start |
| collapsed | logoVersion | box.width | 104 | 94.17 |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | section | padding | 8px | 6px 8px |
| collapsed | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | section | text-align | left | start |
| collapsed | sub | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sub | box.x | -233 | -234 |
| collapsed | subItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | subItem | box.x | -222 | -223 |
| collapsed | subLink | padding | 0px 8px | 4px 8px |
| collapsed | subLink | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | activeSubLink | padding | 0px 8px | 4px 8px |
| collapsed | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| collapsed | separator | height | 0px | 16px |
| collapsed | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsed | separator | box.y | 31.5 | 23.5 |
| collapsed | separator | box.height | 0 | 16 |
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
| collapsed | breadcrumbSeparator | box.x | 214 | 205.67 |
| collapsed | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparatorIcon | box.x | 214 | 205.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumbPage | box.x | 238 | 225.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tiles | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | focusOrder | value | ["a[sidebar-menu-button] \"Documentationv1.0.0\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Documentationv1.0.0Getting StartedInstal\"","body \"Documentationv1.0.0Getting StartedInstal\""] |

## gallery-desktop-dark

Focus order by name, the same on both: Documentationv1.0.0 → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring.

Collapsed focus order by name differs. shadcn: Documentationv1.0.0 → Getting Started → Installation → Project Structure. RemixCN: Toggle Sidebar → Build Your Application → outside the block → outside the block.

Same on both: frameShown, frameWidth, frameInnerWidth, focusOrder, sectionHover, subLinkHover, logoHover, breadcrumbHover, scrolled, reopened, railHover, railCollapsed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | links | value | ["Documentationv1.0.0","Getting Started","Installation","Project Structure","Build Your Application","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","API Reference","Components","File Conventions","Functions","next.config.js Options","CLI","Edge Runtime","Architecture","Accessibility","Fast Refresh","Next.js Compiler","Supported Browsers","Turbopack","Community","Contribution Guide","Build Your Application"] | ["Documentationv1.0.0","Getting Started","Installation","Project Structure","Build Your Application","Routing","Data Fetching aria-current=page","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","API Reference","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Architecture","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Community","Contribution Guide","Build Your Application"] |
| behavior | icons | value | ["sidebar-menu-button \"Documentationv1.0.0\" ba49da8d 16×16","sidebar-trigger \"Toggle Sidebar\" 69ebb62c 16×16","breadcrumb-separator \"\" 7211d473 14×14"] | ["sidebar-menu-button \"Documentationv1.0.0\" ba49da8d 16×16","sidebar-trigger \"Toggle Sidebar\" 778029c7 16×16","breadcrumb-separator \"\" 7211d473 14×14"] |
| behavior | keyboard | value | {"tabs":7,"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"},"afterEnter":{"hash":"","focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","drawer":false}} | {"tabs":7,"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"},"afterEnter":{"hash":"","focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","drawer":false}} |
| behavior | collapseMotion | value | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"left","properties":["left"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"right","properties":["right"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-trigger]","name":"background-color","properties":["backgroundColor"],"durationMs":150,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"button[sidebar-trigger]","name":"color","properties":["color"],"durationMs":150,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"}],"from":"0","to":"-256","startsAfterMs":79,"lastsMs":201} | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-inner]","name":"visibility","properties":["visibility"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"button[sidebar-trigger]","name":"background-color","properties":["backgroundColor"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"0","to":"-256","startsAfterMs":375,"lastsMs":246} |
| behavior | railCollapse | value | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"left","properties":["left"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"background-color","properties":["backgroundColor"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"right","properties":["right"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":150,"delayMs":0,"easing":"linear"}],"from":"0","to":"-256","startsAfterMs":109,"lastsMs":191,"state":"collapsed"} | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-inner]","name":"visibility","properties":["visibility"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"background-color","properties":["backgroundColor"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"0","to":"-256","startsAfterMs":447,"lastsMs":209,"state":"collapsed"} |
| behavior | railExpand | value | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"left","properties":["left"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"right","properties":["right"],"durationMs":150,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":150,"delayMs":0,"easing":"linear"}],"from":"-256","to":"0","startsAfterMs":97,"lastsMs":189,"state":"expanded"} | {"animations":[{"kind":"CSSTransition","target":"div[sidebar-gap]","name":"width","properties":["width"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-container]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"div[sidebar-inner]","name":"visibility","properties":["visibility"],"durationMs":200,"delayMs":0,"easing":"linear"},{"kind":"CSSTransition","target":"button[sidebar-rail]","name":"translate","properties":["translate"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"-256","to":"0","startsAfterMs":284,"lastsMs":198,"state":"expanded"} |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | logo | padding | 8px | 6px 8px |
| rest | logo | text-align | left | start |
| rest | logoTile | text-align | left | start |
| rest | logoIcon | text-align | left | start |
| rest | logoText | width | 104px | 94.1719px |
| rest | logoText | text-align | left | start |
| rest | logoText | box.width | 104 | 94.17 |
| rest | logoTitle | width | 104px | 94.1719px |
| rest | logoTitle | text-align | left | start |
| rest | logoTitle | box.width | 104 | 94.17 |
| rest | logoVersion | width | 104px | 94.1719px |
| rest | logoVersion | text-align | left | start |
| rest | logoVersion | box.width | 104 | 94.17 |
| rest | section | padding | 8px | 6px 8px |
| rest | section | text-align | left | start |
| rest | sub | box.x | 23 | 22 |
| rest | subItem | box.x | 34 | 33 |
| rest | subLink | padding | 0px 8px | 4px 8px |
| rest | activeSubLink | padding | 0px 8px | 4px 8px |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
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
| rest | separator | height | 0px | 16px |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 31.5 | 23.5 |
| rest | separator | box.height | 0 | 16 |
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
| rest | breadcrumbSeparator | box.x | 470 | 461.67 |
| rest | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| rest | breadcrumbPage | width | 90px | 87.1719px |
| rest | breadcrumbPage | box.x | 494 | 481.67 |
| rest | breadcrumbPage | box.width | 90 | 87.17 |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | logo | padding | 8px | 6px 8px |
| collapsed | logo | text-align | left | start |
| collapsed | logoTile | text-align | left | start |
| collapsed | logoIcon | text-align | left | start |
| collapsed | logoText | width | 104px | 94.1719px |
| collapsed | logoText | text-align | left | start |
| collapsed | logoText | box.width | 104 | 94.17 |
| collapsed | logoTitle | width | 104px | 94.1719px |
| collapsed | logoTitle | text-align | left | start |
| collapsed | logoTitle | box.width | 104 | 94.17 |
| collapsed | logoVersion | width | 104px | 94.1719px |
| collapsed | logoVersion | text-align | left | start |
| collapsed | logoVersion | box.width | 104 | 94.17 |
| collapsed | section | padding | 8px | 6px 8px |
| collapsed | section | text-align | left | start |
| collapsed | sub | box.x | -233 | -234 |
| collapsed | subItem | box.x | -222 | -223 |
| collapsed | subLink | padding | 0px 8px | 4px 8px |
| collapsed | activeSubLink | padding | 0px 8px | 4px 8px |
| collapsed | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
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
| collapsed | separator | height | 0px | 16px |
| collapsed | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsed | separator | box.y | 31.5 | 23.5 |
| collapsed | separator | box.height | 0 | 16 |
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
| collapsed | breadcrumbSeparator | box.x | 214 | 205.67 |
| collapsed | breadcrumbSeparatorIcon | box.x | 214 | 205.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | box.x | 238 | 225.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tiles | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | panel | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | focusOrder | value | ["a[sidebar-menu-button] \"Documentationv1.0.0\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Documentationv1.0.0Getting StartedInstal\"","body \"Documentationv1.0.0Getting StartedInstal\""] |

## gallery-tablet-light

shadcn's gallery shows a static picture at this width, so shadcn's side is its page at the frame's inner size, 718×817. The frame's own width and `frameShown` compare that page's window with RemixCN's frame.

Focus order by name differs. shadcn: Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block. RemixCN: Toggle Sidebar → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block.

Drawer focus order by name differs. shadcn: Documentationv1.0.0 → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering. RemixCN: Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching.

Same on both: frameShown, frameWidth, frameInnerWidth, background, drawerScrolled, drawerClosed, drawerOutsideClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | links | value | ["Build Your Application"] | ["Documentationv1.0.0","Getting Started","Installation","Project Structure","Build Your Application","Routing","Data Fetching aria-current=page","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","API Reference","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Architecture","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Community","Contribution Guide","Build Your Application"] |
| behavior | icons | value | ["sidebar-trigger \"Toggle Sidebar\" 69ebb62c 16×16"] | ["sidebar-trigger \"Toggle Sidebar\" 778029c7 16×16"] |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\""] |
| behavior | drawerOpenMotion | value | {"animations":[{"kind":"CSSAnimation","target":"div[sheet-overlay]","name":"enter","properties":["transform","filter","opacity"],"durationMs":150,"delayMs":0,"easing":"ease"},{"kind":"CSSAnimation","target":"div[sidebar]","name":"enter","properties":["transform","filter","opacity"],"durationMs":500,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"}],"from":"hidden","to":"0","startsAfterMs":124,"lastsMs":422} | {"animations":[{"kind":"CSSTransition","target":"dialog[sidebar]","name":"opacity","properties":["opacity"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]::backdrop","name":"opacity","properties":["opacity"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"a[sidebar-menu-button]","name":"background-color","properties":["backgroundColor"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"a[sidebar-menu-button]","name":"color","properties":["color"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"hidden","to":"0","startsAfterMs":118,"lastsMs":261} |
| behavior | drawerCloseMotion | value | {"animations":[{"kind":"CSSAnimation","target":"div[sheet-overlay]","name":"exit","properties":["transform","filter","opacity"],"durationMs":150,"delayMs":0,"easing":"ease"},{"kind":"CSSAnimation","target":"div[sidebar]","name":"exit","properties":["transform","filter","opacity"],"durationMs":300,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"}],"from":"0","to":"hidden","startsAfterMs":30,"lastsMs":300} | {"animations":[{"kind":"CSSTransition","target":"dialog[sidebar]","name":"display","properties":["display"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"opacity","properties":["opacity"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"overlay","properties":["overlay"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]::backdrop","name":"opacity","properties":["opacity"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"0","to":"hidden","startsAfterMs":154,"lastsMs":153} |
| behavior | backdrop | value | {"kind":"element","background-color":"rgba(0, 0, 0, 0.5)","backdrop-filter":"none","opacity":"1","box":{"x":0,"y":0,"width":718,"height":817}} | {"kind":"::backdrop","background-color":"rgba(0, 0, 0, 0.1)","backdrop-filter":"blur(4px)","opacity":"1"} |
| behavior | backdropPaint | value | {"closed":{"x":706,"y":400,"color":"rgb(255, 255, 255)"},"open":{"x":706,"y":400,"color":"rgb(127, 127, 127)"}} | {"closed":{"x":706,"y":400,"color":"rgb(255, 255, 255)"},"open":{"x":706,"y":400,"color":"rgb(228, 228, 228)"}} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)","font-size":"16px"},"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\""} | {"tag":"dialog","role":null,"modal":null,"name":"c97-title","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)","font-size":"14px"},"focus":"a[sidebar-menu-button] \"Documentationv1.0.0\""} |
| behavior | drawerFocusOrder | value | ["a[sidebar-menu-button] \"Documentationv1.0.0\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\""] | ["a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\""] |
| behavior | drawerKeyboard | value | {"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"},"afterEnter":{"open":1,"focus":"a[sidebar-menu-sub-button] \"Data Fetching\""}} | {"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"},"afterEnter":{"open":0,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerOutsideFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| rest | separator | height | 0px | 16px |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 31.5 | 23.5 |
| rest | separator | box.height | 0 | 16 |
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
| drawer | inner | shown | no | yes |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | headerMenu | font-size | 16px | 14px |
| drawer | headerMenu | line-height | 24px | 20px |
| drawer | headerMenu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | logo | padding | 8px | 6px 8px |
| drawer | logo | outline | none | rgb(115, 115, 115) solid 2px |
| drawer | logo | outline-offset | 0px | 2px |
| drawer | logo | text-align | left | start |
| drawer | logoTile | text-align | left | start |
| drawer | logoIcon | text-align | left | start |
| drawer | logoText | width | 104px | 94.1719px |
| drawer | logoText | text-align | left | start |
| drawer | logoText | box.width | 104 | 94.17 |
| drawer | logoTitle | width | 104px | 94.1719px |
| drawer | logoTitle | text-align | left | start |
| drawer | logoTitle | box.width | 104 | 94.17 |
| drawer | logoVersion | width | 104px | 94.1719px |
| drawer | logoVersion | text-align | left | start |
| drawer | logoVersion | box.width | 104 | 94.17 |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menu | font-size | 16px | 14px |
| drawer | menu | line-height | 24px | 20px |
| drawer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menuItem | font-size | 16px | 14px |
| drawer | menuItem | line-height | 24px | 20px |
| drawer | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | section | padding | 8px | 6px 8px |
| drawer | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | section | text-align | left | start |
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
| drawer | activeSubLink | padding | 0px 8px | 4px 8px |
| drawer | rail | shown | yes | no |
| drawer | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| drawer | separator | height | 0px | 16px |
| drawer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawer | separator | box.y | 31.5 | 23.5 |
| drawer | separator | box.height | 0 | 16 |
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

## gallery-tablet-dark

shadcn's gallery shows a static picture at this width, so shadcn's side is its page at the frame's inner size, 718×817. The frame's own width and `frameShown` compare that page's window with RemixCN's frame.

Focus order by name differs. shadcn: Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block. RemixCN: Toggle Sidebar → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block.

Drawer focus order by name differs. shadcn: Documentationv1.0.0 → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering. RemixCN: Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching.

Same on both: frameShown, frameWidth, frameInnerWidth, drawerScrolled, drawerClosed, drawerOutsideClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | links | value | ["Build Your Application"] | ["Documentationv1.0.0","Getting Started","Installation","Project Structure","Build Your Application","Routing","Data Fetching aria-current=page","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","API Reference","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Architecture","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Community","Contribution Guide","Build Your Application"] |
| behavior | icons | value | ["sidebar-trigger \"Toggle Sidebar\" 69ebb62c 16×16"] | ["sidebar-trigger \"Toggle Sidebar\" 778029c7 16×16"] |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\""] |
| behavior | drawerOpenMotion | value | {"animations":[{"kind":"CSSAnimation","target":"div[sheet-overlay]","name":"enter","properties":["transform","filter","opacity"],"durationMs":150,"delayMs":0,"easing":"ease"},{"kind":"CSSAnimation","target":"div[sidebar]","name":"enter","properties":["transform","filter","opacity"],"durationMs":500,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"}],"from":"hidden","to":"0","startsAfterMs":69,"lastsMs":475} | {"animations":[{"kind":"CSSTransition","target":"dialog[sidebar]","name":"opacity","properties":["opacity"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]::backdrop","name":"opacity","properties":["opacity"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"a[sidebar-menu-button]","name":"background-color","properties":["backgroundColor"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"hidden","to":"0","startsAfterMs":181,"lastsMs":217} |
| behavior | drawerCloseMotion | value | {"animations":[{"kind":"CSSAnimation","target":"div[sheet-overlay]","name":"exit","properties":["transform","filter","opacity"],"durationMs":150,"delayMs":0,"easing":"ease"},{"kind":"CSSAnimation","target":"div[sidebar]","name":"exit","properties":["transform","filter","opacity"],"durationMs":300,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"}],"from":"0","to":"hidden","startsAfterMs":26,"lastsMs":311} | {"animations":[{"kind":"CSSTransition","target":"dialog[sidebar]","name":"display","properties":["display"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"opacity","properties":["opacity"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"overlay","properties":["overlay"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]::backdrop","name":"opacity","properties":["opacity"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"0","to":"hidden","startsAfterMs":83,"lastsMs":165} |
| behavior | backdrop | value | {"kind":"element","background-color":"rgba(0, 0, 0, 0.5)","backdrop-filter":"none","opacity":"1","box":{"x":0,"y":0,"width":718,"height":817}} | {"kind":"::backdrop","background-color":"rgba(0, 0, 0, 0.1)","backdrop-filter":"blur(4px)","opacity":"1"} |
| behavior | backdropPaint | value | {"closed":{"x":706,"y":400,"color":"rgb(10, 10, 10)"},"open":{"x":706,"y":400,"color":"rgb(5, 5, 5)"}} | {"closed":{"x":706,"y":400,"color":"rgb(10, 10, 10)"},"open":{"x":706,"y":400,"color":"rgb(10, 10, 10)"}} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)","font-size":"16px"},"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\""} | {"tag":"dialog","role":null,"modal":null,"name":"c97-title","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)","font-size":"14px"},"focus":"a[sidebar-menu-button] \"Documentationv1.0.0\""} |
| behavior | drawerFocusOrder | value | ["a[sidebar-menu-button] \"Documentationv1.0.0\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\""] | ["a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\""] |
| behavior | drawerKeyboard | value | {"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"},"afterEnter":{"open":1,"focus":"a[sidebar-menu-sub-button] \"Data Fetching\""}} | {"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"},"afterEnter":{"open":0,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerOutsideFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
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
| rest | separator | height | 0px | 16px |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 31.5 | 23.5 |
| rest | separator | box.height | 0 | 16 |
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
| drawer | inner | shown | no | yes |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | headerMenu | font-size | 16px | 14px |
| drawer | headerMenu | line-height | 24px | 20px |
| drawer | logo | padding | 8px | 6px 8px |
| drawer | logo | outline | none | rgb(115, 115, 115) solid 2px |
| drawer | logo | outline-offset | 0px | 2px |
| drawer | logo | text-align | left | start |
| drawer | logoTile | text-align | left | start |
| drawer | logoIcon | text-align | left | start |
| drawer | logoText | width | 104px | 94.1719px |
| drawer | logoText | text-align | left | start |
| drawer | logoText | box.width | 104 | 94.17 |
| drawer | logoTitle | width | 104px | 94.1719px |
| drawer | logoTitle | text-align | left | start |
| drawer | logoTitle | box.width | 104 | 94.17 |
| drawer | logoVersion | width | 104px | 94.1719px |
| drawer | logoVersion | text-align | left | start |
| drawer | logoVersion | box.width | 104 | 94.17 |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | menu | font-size | 16px | 14px |
| drawer | menu | line-height | 24px | 20px |
| drawer | menuItem | font-size | 16px | 14px |
| drawer | menuItem | line-height | 24px | 20px |
| drawer | section | padding | 8px | 6px 8px |
| drawer | section | text-align | left | start |
| drawer | sub | font-size | 16px | 14px |
| drawer | sub | line-height | 24px | 20px |
| drawer | sub | box.x | 23 | 22 |
| drawer | subItem | font-size | 16px | 14px |
| drawer | subItem | line-height | 24px | 20px |
| drawer | subItem | box.x | 34 | 33 |
| drawer | subLink | padding | 0px 8px | 4px 8px |
| drawer | activeSubLink | padding | 0px 8px | 4px 8px |
| drawer | rail | shown | yes | no |
| drawer | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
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
| drawer | separator | height | 0px | 16px |
| drawer | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawer | separator | box.y | 31.5 | 23.5 |
| drawer | separator | box.height | 0 | 16 |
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

## gallery-phone-light

shadcn's gallery shows a static picture at this width, so shadcn's side is its page at the frame's inner size, 340×673. The frame's own width and `frameShown` compare that page's window with RemixCN's frame.

Focus order by name differs. shadcn: Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block. RemixCN: Toggle Sidebar → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block.

Drawer focus order by name differs. shadcn: Documentationv1.0.0 → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering. RemixCN: Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching.

Same on both: frameShown, frameWidth, frameInnerWidth, background, drawerScrolled, drawerClosed, drawerOutsideClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | links | value | ["Build Your Application"] | ["Documentationv1.0.0","Getting Started","Installation","Project Structure","Build Your Application","Routing","Data Fetching aria-current=page","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","API Reference","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Architecture","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Community","Contribution Guide","Build Your Application"] |
| behavior | icons | value | ["sidebar-trigger \"Toggle Sidebar\" 69ebb62c 16×16"] | ["sidebar-trigger \"Toggle Sidebar\" 778029c7 16×16"] |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\""] |
| behavior | drawerOpenMotion | value | {"animations":[{"kind":"CSSAnimation","target":"div[sheet-overlay]","name":"enter","properties":["transform","filter","opacity"],"durationMs":150,"delayMs":0,"easing":"ease"},{"kind":"CSSAnimation","target":"div[sidebar]","name":"enter","properties":["transform","filter","opacity"],"durationMs":500,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"}],"from":"hidden","to":"0","startsAfterMs":89,"lastsMs":460} | {"animations":[{"kind":"CSSTransition","target":"dialog[sidebar]","name":"opacity","properties":["opacity"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]::backdrop","name":"opacity","properties":["opacity"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"a[sidebar-menu-button]","name":"background-color","properties":["backgroundColor"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"a[sidebar-menu-button]","name":"color","properties":["color"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"hidden","to":"0","startsAfterMs":109,"lastsMs":251} |
| behavior | drawerCloseMotion | value | {"animations":[{"kind":"CSSAnimation","target":"div[sheet-overlay]","name":"exit","properties":["transform","filter","opacity"],"durationMs":150,"delayMs":0,"easing":"ease"},{"kind":"CSSAnimation","target":"div[sidebar]","name":"exit","properties":["transform","filter","opacity"],"durationMs":300,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"}],"from":"0","to":"hidden","startsAfterMs":43,"lastsMs":302} | {"animations":[{"kind":"CSSTransition","target":"dialog[sidebar]","name":"display","properties":["display"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"opacity","properties":["opacity"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"overlay","properties":["overlay"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]::backdrop","name":"opacity","properties":["opacity"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"0","to":"hidden","startsAfterMs":65,"lastsMs":191} |
| behavior | backdrop | value | {"kind":"element","background-color":"rgba(0, 0, 0, 0.5)","backdrop-filter":"none","opacity":"1","box":{"x":0,"y":0,"width":340,"height":673}} | {"kind":"::backdrop","background-color":"rgba(0, 0, 0, 0.1)","backdrop-filter":"blur(4px)","opacity":"1"} |
| behavior | backdropPaint | value | {"closed":{"x":328,"y":400,"color":"rgb(255, 255, 255)"},"open":{"x":328,"y":400,"color":"rgb(127, 127, 127)"}} | {"closed":{"x":328,"y":400,"color":"rgb(255, 255, 255)"},"open":{"x":328,"y":400,"color":"rgb(228, 228, 228)"}} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)","font-size":"16px"},"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\""} | {"tag":"dialog","role":null,"modal":null,"name":"c97-title","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)","font-size":"14px"},"focus":"a[sidebar-menu-button] \"Documentationv1.0.0\""} |
| behavior | drawerFocusOrder | value | ["a[sidebar-menu-button] \"Documentationv1.0.0\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\""] | ["a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\""] |
| behavior | drawerKeyboard | value | {"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"},"afterEnter":{"open":1,"focus":"a[sidebar-menu-sub-button] \"Data Fetching\""}} | {"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"},"afterEnter":{"open":0,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerOutsideFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| rest | separator | height | 0px | 16px |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 31.5 | 23.5 |
| rest | separator | box.height | 0 | 16 |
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
| drawer | inner | shown | no | yes |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | headerMenu | font-size | 16px | 14px |
| drawer | headerMenu | line-height | 24px | 20px |
| drawer | headerMenu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | logo | padding | 8px | 6px 8px |
| drawer | logo | outline | none | rgb(115, 115, 115) solid 2px |
| drawer | logo | outline-offset | 0px | 2px |
| drawer | logo | text-align | left | start |
| drawer | logoTile | text-align | left | start |
| drawer | logoIcon | text-align | left | start |
| drawer | logoText | width | 104px | 94.1719px |
| drawer | logoText | text-align | left | start |
| drawer | logoText | box.width | 104 | 94.17 |
| drawer | logoTitle | width | 104px | 94.1719px |
| drawer | logoTitle | text-align | left | start |
| drawer | logoTitle | box.width | 104 | 94.17 |
| drawer | logoVersion | width | 104px | 94.1719px |
| drawer | logoVersion | text-align | left | start |
| drawer | logoVersion | box.width | 104 | 94.17 |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menu | font-size | 16px | 14px |
| drawer | menu | line-height | 24px | 20px |
| drawer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menuItem | font-size | 16px | 14px |
| drawer | menuItem | line-height | 24px | 20px |
| drawer | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | section | padding | 8px | 6px 8px |
| drawer | section | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | section | text-align | left | start |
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
| drawer | activeSubLink | padding | 0px 8px | 4px 8px |
| drawer | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| drawer | separator | height | 0px | 16px |
| drawer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawer | separator | box.y | 31.5 | 23.5 |
| drawer | separator | box.height | 0 | 16 |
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

## gallery-phone-dark

shadcn's gallery shows a static picture at this width, so shadcn's side is its page at the frame's inner size, 340×673. The frame's own width and `frameShown` compare that page's window with RemixCN's frame.

Focus order by name differs. shadcn: Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block. RemixCN: Toggle Sidebar → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block → outside the block.

Drawer focus order by name differs. shadcn: Documentationv1.0.0 → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering. RemixCN: Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching.

Same on both: frameShown, frameWidth, frameInnerWidth, drawerScrolled, drawerClosed, drawerOutsideClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | links | value | ["Build Your Application"] | ["Documentationv1.0.0","Getting Started","Installation","Project Structure","Build Your Application","Routing","Data Fetching aria-current=page","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","API Reference","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Architecture","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Community","Contribution Guide","Build Your Application"] |
| behavior | icons | value | ["sidebar-trigger \"Toggle Sidebar\" 69ebb62c 16×16"] | ["sidebar-trigger \"Toggle Sidebar\" 778029c7 16×16"] |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\""] |
| behavior | drawerOpenMotion | value | {"animations":[{"kind":"CSSAnimation","target":"div[sheet-overlay]","name":"enter","properties":["transform","filter","opacity"],"durationMs":150,"delayMs":0,"easing":"ease"},{"kind":"CSSAnimation","target":"div[sidebar]","name":"enter","properties":["transform","filter","opacity"],"durationMs":500,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"}],"from":"hidden","to":"0","startsAfterMs":103,"lastsMs":460} | {"animations":[{"kind":"CSSTransition","target":"dialog[sidebar]","name":"opacity","properties":["opacity"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]::backdrop","name":"opacity","properties":["opacity"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"a[sidebar-menu-button]","name":"background-color","properties":["backgroundColor"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"hidden","to":"0","startsAfterMs":566,"lastsMs":429} |
| behavior | drawerCloseMotion | value | {"animations":[{"kind":"CSSAnimation","target":"div[sheet-overlay]","name":"exit","properties":["transform","filter","opacity"],"durationMs":150,"delayMs":0,"easing":"ease"},{"kind":"CSSAnimation","target":"div[sidebar]","name":"exit","properties":["transform","filter","opacity"],"durationMs":300,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"}],"from":"0","to":"hidden","startsAfterMs":40,"lastsMs":313} | {"animations":[{"kind":"CSSTransition","target":"dialog[sidebar]","name":"display","properties":["display"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"opacity","properties":["opacity"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"overlay","properties":["overlay"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]","name":"translate","properties":["translate"],"durationMs":200,"delayMs":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","target":"dialog[sidebar]::backdrop","name":"opacity","properties":["opacity"],"durationMs":100,"delayMs":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"from":"0","to":"hidden","startsAfterMs":169,"lastsMs":246} |
| behavior | backdrop | value | {"kind":"element","background-color":"rgba(0, 0, 0, 0.5)","backdrop-filter":"none","opacity":"1","box":{"x":0,"y":0,"width":340,"height":673}} | {"kind":"::backdrop","background-color":"rgba(0, 0, 0, 0.1)","backdrop-filter":"blur(4px)","opacity":"1"} |
| behavior | backdropPaint | value | {"closed":{"x":328,"y":400,"color":"rgb(10, 10, 10)"},"open":{"x":328,"y":400,"color":"rgb(5, 5, 5)"}} | {"closed":{"x":328,"y":400,"color":"rgb(10, 10, 10)"},"open":{"x":328,"y":400,"color":"rgb(10, 10, 10)"}} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)","font-size":"16px"},"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\""} | {"tag":"dialog","role":null,"modal":null,"name":"c97-title","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)","font-size":"14px"},"focus":"a[sidebar-menu-button] \"Documentationv1.0.0\""} |
| behavior | drawerFocusOrder | value | ["a[sidebar-menu-button] \"Documentationv1.0.0\"","a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\""] | ["a[sidebar-menu-button] \"Getting Started\"","a[sidebar-menu-sub-button] \"Installation\"","a[sidebar-menu-sub-button] \"Project Structure\"","a[sidebar-menu-button] \"Build Your Application\"","a[sidebar-menu-sub-button] \"Routing\"","a[sidebar-menu-sub-button] \"Data Fetching\"","a[sidebar-menu-sub-button] \"Rendering\"","a[sidebar-menu-sub-button] \"Caching\""] |
| behavior | drawerKeyboard | value | {"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"},"afterEnter":{"open":1,"focus":"a[sidebar-menu-sub-button] \"Data Fetching\""}} | {"focus":"a[sidebar-menu-sub-button] \"Data Fetching\"","styles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"},"afterEnter":{"open":0,"focus":"button[sidebar-trigger] \"Toggle Sidebar\""}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerOutsideFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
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
| rest | separator | height | 0px | 16px |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 31.5 | 23.5 |
| rest | separator | box.height | 0 | 16 |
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
| drawer | inner | shown | no | yes |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | headerMenu | font-size | 16px | 14px |
| drawer | headerMenu | line-height | 24px | 20px |
| drawer | logo | padding | 8px | 6px 8px |
| drawer | logo | outline | none | rgb(115, 115, 115) solid 2px |
| drawer | logo | outline-offset | 0px | 2px |
| drawer | logo | text-align | left | start |
| drawer | logoTile | text-align | left | start |
| drawer | logoIcon | text-align | left | start |
| drawer | logoText | width | 104px | 94.1719px |
| drawer | logoText | text-align | left | start |
| drawer | logoText | box.width | 104 | 94.17 |
| drawer | logoTitle | width | 104px | 94.1719px |
| drawer | logoTitle | text-align | left | start |
| drawer | logoTitle | box.width | 104 | 94.17 |
| drawer | logoVersion | width | 104px | 94.1719px |
| drawer | logoVersion | text-align | left | start |
| drawer | logoVersion | box.width | 104 | 94.17 |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | menu | font-size | 16px | 14px |
| drawer | menu | line-height | 24px | 20px |
| drawer | menuItem | font-size | 16px | 14px |
| drawer | menuItem | line-height | 24px | 20px |
| drawer | section | padding | 8px | 6px 8px |
| drawer | section | text-align | left | start |
| drawer | sub | font-size | 16px | 14px |
| drawer | sub | line-height | 24px | 20px |
| drawer | sub | box.x | 23 | 22 |
| drawer | subItem | font-size | 16px | 14px |
| drawer | subItem | line-height | 24px | 20px |
| drawer | subItem | box.x | 34 | 33 |
| drawer | subLink | padding | 0px 8px | 4px 8px |
| drawer | activeSubLink | padding | 0px 8px | 4px 8px |
| drawer | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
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
| drawer | separator | height | 0px | 16px |
| drawer | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawer | separator | box.y | 31.5 | 23.5 |
| drawer | separator | box.height | 0 | 16 |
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
