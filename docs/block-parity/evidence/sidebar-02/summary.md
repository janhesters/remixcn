# Sidebar 02: shadcn against RemixCN after

Chromium 156.0.8078.4 (shadcn) and 156.0.8078.4 (RemixCN). Colors as painted sRGB; font families left out.

## standalone-desktop-light

Focus order by name differs. shadcn: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Toggle Sidebar → Build Your Application → outside the block → Documentationv1.0.1. RemixCN: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Toggle Sidebar → Build Your Application → outside the block → Documentationv1.0.1.

Collapsed focus order by name differs. shadcn: Documentationv1.1.0-alpha → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Toggle Sidebar → Build Your Application → outside the block → Documentationv1.1.0-alpha. RemixCN: Toggle Sidebar → Build Your Application → outside the block → Toggle Sidebar.

Motion, sectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, versionMenuMotion:

- shadcn: ["div role=menu[dropdown-menu-content] \"v1.0.1 v1.1.0-alpha v2.0.0-beta1\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["a[sidebar-menu-button] \"Installation\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Installation\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"v1.0.1v1.1.0-alphav2.0.0-beta1\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Documentationv1.1.0-alphaSearchGetting S\": CSSTransition left 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition right 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 26.234259965889304ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 26.234259965889304ms cubic-bezier(0.4, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 145.3601908483929ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Documentationv1.1.0-alphav1.0.1v1.1.0-al\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Documentationv1.1.0-alphav1.0.1v1.1.0-al\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Getting Started\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Build Your Application\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"API Reference\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Architecture\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Community\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 68.55838265342649ms cubic-bezier(0, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, sections, linkHover, keyboardStart, pointer, keyboardEnter, keyboardSpace, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | links | value | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","next.config.js Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Next.js Compiler","Supported Browsers","Turbopack","Contribution Guide"] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Contribution Guide"] |
| behavior | searchPlaceholder | value | Search the docs... | Search the docs… |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body: the browser's own controls","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.0.1\""] | ["button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","button[collapsible-trigger] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[collapsible-trigger] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[collapsible-trigger] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"Configuration Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[collapsible-trigger] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Bundler\"","button[collapsible-trigger] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body: the browser's own controls","wraps to stop 1, button[sidebar-menu-button] \"Documentationv1.0.1\""] |
| behavior | hover | value | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"default"} | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"pointer"} |
| behavior | search | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(161, 161, 161)","background-color":"rgb(255, 255, 255)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)"} |
| behavior | pointerFocus | value | button[sidebar-group-label] "Getting Started" | button[collapsible-trigger] "Getting Started" |
| behavior | triggerFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | scrolled | value | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":0,"scrollerMax":460,"page":0,"lastLinkInView":false},"atEnd":{"scroller":460,"scrollerMax":460,"page":240,"lastLinkInView":true},"afterExtraTurn":{"scroller":460,"scrollerMax":460,"page":480,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":8,"scrollerMax":460,"page":0,"lastLinkInView":false},"atEnd":{"scroller":460,"scrollerMax":460,"page":240,"lastLinkInView":true},"afterExtraTurn":{"scroller":460,"scrollerMax":460,"page":480,"lastLinkInView":true}} |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | version | padding | 8px | 6px 8px |
| rest | version | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | version | cursor | default | pointer |
| rest | version | text-align | left | start |
| rest | versionLogo | cursor | default | pointer |
| rest | versionLogo | text-align | left | start |
| rest | versionLogoIcon | cursor | default | pointer |
| rest | versionLogoIcon | text-align | left | start |
| rest | versionText | width | 104px | 94.1719px |
| rest | versionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | versionText | cursor | default | pointer |
| rest | versionText | text-align | left | start |
| rest | versionText | box.width | 104 | 94.17 |
| rest | versionTitle | width | 104px | 94.1719px |
| rest | versionTitle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | versionTitle | cursor | default | pointer |
| rest | versionTitle | text-align | left | start |
| rest | versionTitle | box.width | 104 | 94.17 |
| rest | versionNumber | width | 104px | 94.1719px |
| rest | versionNumber | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | versionNumber | cursor | default | pointer |
| rest | versionNumber | text-align | left | start |
| rest | versionNumber | box.width | 104 | 94.17 |
| rest | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| rest | versionChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | versionChevron | cursor | default | pointer |
| rest | versionChevron | text-align | left | start |
| rest | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchInput | display | inline-block | block |
| rest | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| rest | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-radius | 8px | 10px |
| rest | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| rest | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | trigger | padding | 0px 8px | 1px 8px |
| rest | trigger | gap | normal | 8px |
| rest | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | trigger | cursor | default | pointer |
| rest | trigger | text-align | center | start |
| rest | chevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| rest | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | chevron | cursor | default | pointer |
| rest | chevron | text-align | center | start |
| rest | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | link | padding | 8px | 6px 8px |
| rest | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | link | text-align | left | start |
| rest | activeLink | padding | 8px | 6px 8px |
| rest | activeLink | text-align | left | start |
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
| rest | separator | height | 63px | 16px |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 0 | 23.5 |
| rest | separator | box.height | 63 | 16 |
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
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | wrapper | box.y | -80 | -480 |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | box.y | -80 | -480 |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | version | padding | 8px | 6px 8px |
| collapsed | version | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | version | cursor | default | pointer |
| collapsed | version | text-align | left | start |
| collapsed | versionLogo | cursor | default | pointer |
| collapsed | versionLogo | text-align | left | start |
| collapsed | versionLogoIcon | cursor | default | pointer |
| collapsed | versionLogoIcon | text-align | left | start |
| collapsed | versionText | width | 104px | 94.1719px |
| collapsed | versionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | versionText | cursor | default | pointer |
| collapsed | versionText | text-align | left | start |
| collapsed | versionText | box.width | 104 | 94.17 |
| collapsed | versionTitle | width | 104px | 94.1719px |
| collapsed | versionTitle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | versionTitle | cursor | default | pointer |
| collapsed | versionTitle | text-align | left | start |
| collapsed | versionTitle | box.width | 104 | 94.17 |
| collapsed | versionNumber | width | 104px | 94.1719px |
| collapsed | versionNumber | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | versionNumber | cursor | default | pointer |
| collapsed | versionNumber | text-align | left | start |
| collapsed | versionNumber | box.width | 104 | 94.17 |
| collapsed | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| collapsed | versionChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | versionChevron | cursor | default | pointer |
| collapsed | versionChevron | text-align | left | start |
| collapsed | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchInput | display | inline-block | block |
| collapsed | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| collapsed | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-radius | 8px | 10px |
| collapsed | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| collapsed | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | trigger | padding | 0px 8px | 1px 8px |
| collapsed | trigger | gap | normal | 8px |
| collapsed | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | trigger | cursor | default | pointer |
| collapsed | trigger | text-align | center | start |
| collapsed | chevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| collapsed | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | chevron | cursor | default | pointer |
| collapsed | chevron | text-align | center | start |
| collapsed | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | link | padding | 8px | 6px 8px |
| collapsed | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | link | text-align | left | start |
| collapsed | activeLink | padding | 8px | 6px 8px |
| collapsed | activeLink | text-align | left | start |
| collapsed | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inset | box.y | -80 | -480 |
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
| collapsed | separator | height | 63px | 16px |
| collapsed | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsed | separator | box.y | 0 | 23.5 |
| collapsed | separator | box.height | 63 | 16 |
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
| collapsed | body | box.y | -16 | -416 |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | box.y | 0 | -400 |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body: the browser's own controls","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] |
| pointer | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | version | padding | 8px | 6px 8px |
| pointer | version | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | version | cursor | default | pointer |
| pointer | version | text-align | left | start |
| pointer | versionLogo | cursor | default | pointer |
| pointer | versionLogo | text-align | left | start |
| pointer | versionLogoIcon | cursor | default | pointer |
| pointer | versionLogoIcon | text-align | left | start |
| pointer | versionText | width | 104px | 94.1719px |
| pointer | versionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | versionText | cursor | default | pointer |
| pointer | versionText | text-align | left | start |
| pointer | versionText | box.width | 104 | 94.17 |
| pointer | versionTitle | width | 104px | 94.1719px |
| pointer | versionTitle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | versionTitle | cursor | default | pointer |
| pointer | versionTitle | text-align | left | start |
| pointer | versionTitle | box.width | 104 | 94.17 |
| pointer | versionNumber | width | 104px | 94.1719px |
| pointer | versionNumber | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | versionNumber | cursor | default | pointer |
| pointer | versionNumber | text-align | left | start |
| pointer | versionNumber | box.width | 104 | 94.17 |
| pointer | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| pointer | versionChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | versionChevron | cursor | default | pointer |
| pointer | versionChevron | text-align | left | start |
| pointer | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | searchInput | display | inline-block | block |
| pointer | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| pointer | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| pointer | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| pointer | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| pointer | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| pointer | searchInput | border-radius | 8px | 10px |
| pointer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| pointer | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | trigger | padding | 0px 8px | 1px 8px |
| pointer | trigger | gap | normal | 8px |
| pointer | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | trigger | cursor | default | pointer |
| pointer | trigger | text-align | center | start |
| pointer | closedTrigger | padding | 0px 8px | 1px 8px |
| pointer | closedTrigger | gap | normal | 8px |
| pointer | closedTrigger | cursor | default | pointer |
| pointer | closedTrigger | text-align | center | start |
| pointer | chevron | margin | 0px 0px 0px 110px | 0px 0px 0px 107.938px |
| pointer | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | chevron | cursor | default | pointer |
| pointer | chevron | text-align | center | start |
| pointer | closedChevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| pointer | closedChevron | cursor | default | pointer |
| pointer | closedChevron | text-align | center | start |
| pointer | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | link | padding | 8px | 6px 8px |
| pointer | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | link | text-align | left | start |
| pointer | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | sidebarTrigger | padding | 0px | 4px 0px |
| pointer | sidebarTrigger | gap | 8px | normal |
| pointer | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | cursor | default | pointer |
| pointer | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | sidebarTriggerIcon | cursor | default | pointer |
| pointer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| pointer | separator | height | 63px | 16px |
| pointer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| pointer | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| pointer | separator | box.y | 0 | 23.5 |
| pointer | separator | box.height | 63 | 16 |
| pointer | breadcrumb | width | 263px | 247.844px |
| pointer | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | breadcrumb | box.width | 263 | 247.84 |
| pointer | breadcrumbList | width | 263px | 247.844px |
| pointer | breadcrumbList | gap | 10px | 6px |
| pointer | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | breadcrumbList | box.width | 263 | 247.84 |
| pointer | breadcrumbItem | display | block | flex |
| pointer | breadcrumbItem | width | 139px | 134.672px |
| pointer | breadcrumbItem | gap | 6px | 4px |
| pointer | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | breadcrumbItem | box.width | 139 | 134.67 |
| pointer | breadcrumbLink | display | inline | block |
| pointer | breadcrumbLink | width | auto | 134.672px |
| pointer | breadcrumbLink | height | auto | 20px |
| pointer | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | breadcrumbLink | box.y | 22.5 | 21.5 |
| pointer | breadcrumbLink | box.width | 139 | 134.67 |
| pointer | breadcrumbLink | box.height | 18 | 20 |
| pointer | breadcrumbSeparator | display | block | flex |
| pointer | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | breadcrumbSeparator | box.x | 470 | 461.67 |
| pointer | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| pointer | breadcrumbPage | width | 90px | 87.1719px |
| pointer | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | breadcrumbPage | box.x | 494 | 481.67 |
| pointer | breadcrumbPage | box.width | 90 | 87.17 |
| pointer | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | menu | value | {"x":8,"y":60,"width":239,"height":106} | {"x":8,"y":60,"width":239,"height":94} |
| versionMenu | bottomFromTriggerBottom | value | 110 | 98 |
| versionMenu | roles | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=true","menuitemradio aria-checked=false","menuitemradio aria-checked=false"] |
| versionMenu | focus | value | div role=menu[dropdown-menu-content] "v1.0.1 v1.1.0-alpha v2.0.0-beta1" | div role=menu[dropdown-menu-content] "v1.0.1v1.1.0-alphav2.0.0-beta1" |
| versionMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "v1.0.1" | button role=menuitemradio[dropdown-menu-radio-item] "v1.0.1" |
| versionMenu | beforeEnter | value | div role=menuitem[dropdown-menu-item] "v1.1.0-alpha" | button role=menuitemradio[dropdown-menu-radio-item] "v1.1.0-alpha" |
| versionMenu | afterEnter | value | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\""} | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[sidebar-menu-button] \"Documentationv1.1.0-alpha\""} |
| versionMenu | afterPick | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=false","menuitemradio aria-checked=true","menuitemradio aria-checked=false"] |
| versionMenu | afterEscape | value | button[dropdown-menu-trigger] "Documentationv1.1.0-alpha" | button[sidebar-menu-button] "Documentationv1.1.0-alpha" |
| versionMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | version | padding | 8px | 6px 8px |
| versionMenu | version | cursor | default | pointer |
| versionMenu | version | text-align | left | start |
| versionMenu | versionLogo | cursor | default | pointer |
| versionMenu | versionLogo | text-align | left | start |
| versionMenu | versionLogoIcon | cursor | default | pointer |
| versionMenu | versionLogoIcon | text-align | left | start |
| versionMenu | versionText | width | 104px | 94.1719px |
| versionMenu | versionText | cursor | default | pointer |
| versionMenu | versionText | text-align | left | start |
| versionMenu | versionText | box.width | 104 | 94.17 |
| versionMenu | versionTitle | width | 104px | 94.1719px |
| versionMenu | versionTitle | cursor | default | pointer |
| versionMenu | versionTitle | text-align | left | start |
| versionMenu | versionTitle | box.width | 104 | 94.17 |
| versionMenu | versionNumber | width | 104px | 94.1719px |
| versionMenu | versionNumber | cursor | default | pointer |
| versionMenu | versionNumber | text-align | left | start |
| versionMenu | versionNumber | box.width | 104 | 94.17 |
| versionMenu | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| versionMenu | versionChevron | cursor | default | pointer |
| versionMenu | versionChevron | text-align | left | start |
| versionMenu | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | searchInput | display | inline-block | block |
| versionMenu | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| versionMenu | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| versionMenu | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| versionMenu | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| versionMenu | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| versionMenu | searchInput | border-radius | 8px | 10px |
| versionMenu | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| versionMenu | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | trigger | padding | 0px 8px | 1px 8px |
| versionMenu | trigger | gap | normal | 8px |
| versionMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | trigger | cursor | default | pointer |
| versionMenu | trigger | text-align | center | start |
| versionMenu | chevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| versionMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | chevron | cursor | default | pointer |
| versionMenu | chevron | text-align | center | start |
| versionMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | link | padding | 8px | 6px 8px |
| versionMenu | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | link | text-align | left | start |
| versionMenu | activeLink | padding | 8px | 6px 8px |
| versionMenu | activeLink | text-align | left | start |
| versionMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | sidebarTrigger | padding | 0px | 4px 0px |
| versionMenu | sidebarTrigger | gap | 8px | normal |
| versionMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | cursor | default | pointer |
| versionMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | sidebarTriggerIcon | cursor | default | pointer |
| versionMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| versionMenu | separator | height | 63px | 16px |
| versionMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| versionMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| versionMenu | separator | box.y | 0 | 23.5 |
| versionMenu | separator | box.height | 63 | 16 |
| versionMenu | breadcrumb | width | 263px | 247.844px |
| versionMenu | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | breadcrumb | box.width | 263 | 247.84 |
| versionMenu | breadcrumbList | width | 263px | 247.844px |
| versionMenu | breadcrumbList | gap | 10px | 6px |
| versionMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| versionMenu | breadcrumbList | box.width | 263 | 247.84 |
| versionMenu | breadcrumbItem | display | block | flex |
| versionMenu | breadcrumbItem | width | 139px | 134.672px |
| versionMenu | breadcrumbItem | gap | 6px | 4px |
| versionMenu | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| versionMenu | breadcrumbItem | box.width | 139 | 134.67 |
| versionMenu | breadcrumbLink | display | inline | block |
| versionMenu | breadcrumbLink | width | auto | 134.672px |
| versionMenu | breadcrumbLink | height | auto | 20px |
| versionMenu | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| versionMenu | breadcrumbLink | box.y | 22.5 | 21.5 |
| versionMenu | breadcrumbLink | box.width | 139 | 134.67 |
| versionMenu | breadcrumbLink | box.height | 18 | 20 |
| versionMenu | breadcrumbSeparator | display | block | flex |
| versionMenu | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| versionMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| versionMenu | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| versionMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| versionMenu | breadcrumbPage | width | 90px | 87.1719px |
| versionMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | breadcrumbPage | box.x | 494 | 481.67 |
| versionMenu | breadcrumbPage | box.width | 90 | 87.17 |
| versionMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | dropdown | display | block | flex |
| versionMenu | dropdown | height | 106px | 94px |
| versionMenu | dropdown | margin | 0px | 4px 5px 5px 0px |
| versionMenu | dropdown | font-size | 16px | 14px |
| versionMenu | dropdown | line-height | 24px | 20px |
| versionMenu | dropdown | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | dropdown | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| versionMenu | dropdown | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| versionMenu | dropdown | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| versionMenu | dropdown | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| versionMenu | dropdown | border-radius | 8px | 10px |
| versionMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| versionMenu | dropdown | position | static | fixed |
| versionMenu | dropdown | top | auto | 0px |
| versionMenu | dropdown | box.height | 106 | 94 |
| versionMenu | dropdownItem | height | 32px | 28px |
| versionMenu | dropdownItem | padding | 6px 8px | 4px 32px 4px 6px |
| versionMenu | dropdownItem | gap | 8px | 6px |
| versionMenu | dropdownItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | dropdownItem | border-radius | 6px | 8px |
| versionMenu | dropdownItem | box.y | 65 | 93 |
| versionMenu | dropdownItem | box.height | 32 | 28 |
| versionMenu | dropdownChosen | height | 32px | 28px |
| versionMenu | dropdownChosen | padding | 6px 8px | 4px 32px 4px 6px |
| versionMenu | dropdownChosen | gap | 8px | 6px |
| versionMenu | dropdownChosen | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | dropdownChosen | border-radius | 6px | 8px |
| versionMenu | dropdownChosen | box.height | 32 | 28 |
| versionMenu | dropdownCheck | margin | 0px 0px 0px 154px | 0px |
| versionMenu | dropdownCheck | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| versionMenu | dropdownCheck | box.y | 73 | 71 |

## standalone-desktop-dark

Focus order by name differs. shadcn: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Toggle Sidebar → Build Your Application → outside the block → Documentationv1.0.1. RemixCN: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Toggle Sidebar → Build Your Application → outside the block → Documentationv1.0.1.

Collapsed focus order by name differs. shadcn: Documentationv1.1.0-alpha → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Toggle Sidebar → Build Your Application → outside the block → Documentationv1.1.0-alpha. RemixCN: Toggle Sidebar → Build Your Application → outside the block → Toggle Sidebar.

Motion, sectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, versionMenuMotion:

- shadcn: ["div role=menu[dropdown-menu-content] \"v1.0.1 v1.1.0-alpha v2.0.0-beta1\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["a[sidebar-menu-button] \"Installation\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"v1.0.1v1.1.0-alphav2.0.0-beta1\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Documentationv1.1.0-alphaSearchGetting S\": CSSTransition left 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition right 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 26.331075168884396ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 26.331075168884396ms cubic-bezier(0.4, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 145.29786508563978ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Documentationv1.1.0-alphav1.0.1v1.1.0-al\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Documentationv1.1.0-alphav1.0.1v1.1.0-al\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Getting Started\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Build Your Application\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"API Reference\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Architecture\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Community\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 68.4848159766185ms cubic-bezier(0, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, sections, linkHover, keyboardStart, pointer, keyboardEnter, keyboardSpace, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | links | value | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","next.config.js Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Next.js Compiler","Supported Browsers","Turbopack","Contribution Guide"] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Contribution Guide"] |
| behavior | searchPlaceholder | value | Search the docs... | Search the docs… |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body: the browser's own controls","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.0.1\""] | ["button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","button[collapsible-trigger] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[collapsible-trigger] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[collapsible-trigger] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"Configuration Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[collapsible-trigger] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Bundler\"","button[collapsible-trigger] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body: the browser's own controls","wraps to stop 1, button[sidebar-menu-button] \"Documentationv1.0.1\""] |
| behavior | hover | value | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"default"} | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"pointer"} |
| behavior | search | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgba(255, 255, 255, 0.04)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)"} |
| behavior | pointerFocus | value | button[sidebar-group-label] "Getting Started" | button[collapsible-trigger] "Getting Started" |
| behavior | triggerFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | scrolled | value | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":0,"scrollerMax":460,"page":0,"lastLinkInView":false},"atEnd":{"scroller":460,"scrollerMax":460,"page":240,"lastLinkInView":true},"afterExtraTurn":{"scroller":460,"scrollerMax":460,"page":480,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":8,"scrollerMax":460,"page":0,"lastLinkInView":false},"atEnd":{"scroller":460,"scrollerMax":460,"page":240,"lastLinkInView":true},"afterExtraTurn":{"scroller":460,"scrollerMax":460,"page":480,"lastLinkInView":true}} |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | version | padding | 8px | 6px 8px |
| rest | version | cursor | default | pointer |
| rest | version | text-align | left | start |
| rest | versionLogo | cursor | default | pointer |
| rest | versionLogo | text-align | left | start |
| rest | versionLogoIcon | cursor | default | pointer |
| rest | versionLogoIcon | text-align | left | start |
| rest | versionText | width | 104px | 94.1719px |
| rest | versionText | cursor | default | pointer |
| rest | versionText | text-align | left | start |
| rest | versionText | box.width | 104 | 94.17 |
| rest | versionTitle | width | 104px | 94.1719px |
| rest | versionTitle | cursor | default | pointer |
| rest | versionTitle | text-align | left | start |
| rest | versionTitle | box.width | 104 | 94.17 |
| rest | versionNumber | width | 104px | 94.1719px |
| rest | versionNumber | cursor | default | pointer |
| rest | versionNumber | text-align | left | start |
| rest | versionNumber | box.width | 104 | 94.17 |
| rest | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| rest | versionChevron | cursor | default | pointer |
| rest | versionChevron | text-align | left | start |
| rest | searchInput | display | inline-block | block |
| rest | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| rest | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| rest | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-radius | 8px | 10px |
| rest | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| rest | trigger | padding | 0px 8px | 1px 8px |
| rest | trigger | gap | normal | 8px |
| rest | trigger | cursor | default | pointer |
| rest | trigger | text-align | center | start |
| rest | chevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| rest | chevron | cursor | default | pointer |
| rest | chevron | text-align | center | start |
| rest | link | padding | 8px | 6px 8px |
| rest | link | text-align | left | start |
| rest | activeLink | padding | 8px | 6px 8px |
| rest | activeLink | text-align | left | start |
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
| rest | separator | height | 63px | 16px |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 0 | 23.5 |
| rest | separator | box.height | 63 | 16 |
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
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | wrapper | box.y | -80 | -480 |
| collapsed | gap | box.y | -80 | -480 |
| collapsed | version | padding | 8px | 6px 8px |
| collapsed | version | cursor | default | pointer |
| collapsed | version | text-align | left | start |
| collapsed | versionLogo | cursor | default | pointer |
| collapsed | versionLogo | text-align | left | start |
| collapsed | versionLogoIcon | cursor | default | pointer |
| collapsed | versionLogoIcon | text-align | left | start |
| collapsed | versionText | width | 104px | 94.1719px |
| collapsed | versionText | cursor | default | pointer |
| collapsed | versionText | text-align | left | start |
| collapsed | versionText | box.width | 104 | 94.17 |
| collapsed | versionTitle | width | 104px | 94.1719px |
| collapsed | versionTitle | cursor | default | pointer |
| collapsed | versionTitle | text-align | left | start |
| collapsed | versionTitle | box.width | 104 | 94.17 |
| collapsed | versionNumber | width | 104px | 94.1719px |
| collapsed | versionNumber | cursor | default | pointer |
| collapsed | versionNumber | text-align | left | start |
| collapsed | versionNumber | box.width | 104 | 94.17 |
| collapsed | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| collapsed | versionChevron | cursor | default | pointer |
| collapsed | versionChevron | text-align | left | start |
| collapsed | searchInput | display | inline-block | block |
| collapsed | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| collapsed | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| collapsed | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-radius | 8px | 10px |
| collapsed | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| collapsed | trigger | padding | 0px 8px | 1px 8px |
| collapsed | trigger | gap | normal | 8px |
| collapsed | trigger | cursor | default | pointer |
| collapsed | trigger | text-align | center | start |
| collapsed | chevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| collapsed | chevron | cursor | default | pointer |
| collapsed | chevron | text-align | center | start |
| collapsed | link | padding | 8px | 6px 8px |
| collapsed | link | text-align | left | start |
| collapsed | activeLink | padding | 8px | 6px 8px |
| collapsed | activeLink | text-align | left | start |
| collapsed | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | inset | box.y | -80 | -480 |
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
| collapsed | separator | height | 63px | 16px |
| collapsed | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsed | separator | box.y | 0 | 23.5 |
| collapsed | separator | box.height | 63 | 16 |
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
| collapsed | body | box.y | -16 | -416 |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | box.y | 0 | -400 |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body: the browser's own controls","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] |
| pointer | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | version | padding | 8px | 6px 8px |
| pointer | version | cursor | default | pointer |
| pointer | version | text-align | left | start |
| pointer | versionLogo | cursor | default | pointer |
| pointer | versionLogo | text-align | left | start |
| pointer | versionLogoIcon | cursor | default | pointer |
| pointer | versionLogoIcon | text-align | left | start |
| pointer | versionText | width | 104px | 94.1719px |
| pointer | versionText | cursor | default | pointer |
| pointer | versionText | text-align | left | start |
| pointer | versionText | box.width | 104 | 94.17 |
| pointer | versionTitle | width | 104px | 94.1719px |
| pointer | versionTitle | cursor | default | pointer |
| pointer | versionTitle | text-align | left | start |
| pointer | versionTitle | box.width | 104 | 94.17 |
| pointer | versionNumber | width | 104px | 94.1719px |
| pointer | versionNumber | cursor | default | pointer |
| pointer | versionNumber | text-align | left | start |
| pointer | versionNumber | box.width | 104 | 94.17 |
| pointer | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| pointer | versionChevron | cursor | default | pointer |
| pointer | versionChevron | text-align | left | start |
| pointer | searchInput | display | inline-block | block |
| pointer | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| pointer | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| pointer | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| pointer | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| pointer | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| pointer | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| pointer | searchInput | border-radius | 8px | 10px |
| pointer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| pointer | trigger | padding | 0px 8px | 1px 8px |
| pointer | trigger | gap | normal | 8px |
| pointer | trigger | cursor | default | pointer |
| pointer | trigger | text-align | center | start |
| pointer | closedTrigger | padding | 0px 8px | 1px 8px |
| pointer | closedTrigger | gap | normal | 8px |
| pointer | closedTrigger | cursor | default | pointer |
| pointer | closedTrigger | text-align | center | start |
| pointer | chevron | margin | 0px 0px 0px 110px | 0px 0px 0px 107.938px |
| pointer | chevron | cursor | default | pointer |
| pointer | chevron | text-align | center | start |
| pointer | closedChevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| pointer | closedChevron | cursor | default | pointer |
| pointer | closedChevron | text-align | center | start |
| pointer | link | padding | 8px | 6px 8px |
| pointer | link | text-align | left | start |
| pointer | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | sidebarTrigger | padding | 0px | 4px 0px |
| pointer | sidebarTrigger | gap | 8px | normal |
| pointer | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | cursor | default | pointer |
| pointer | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | sidebarTriggerIcon | cursor | default | pointer |
| pointer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| pointer | separator | height | 63px | 16px |
| pointer | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| pointer | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| pointer | separator | box.y | 0 | 23.5 |
| pointer | separator | box.height | 63 | 16 |
| pointer | breadcrumb | width | 263px | 247.844px |
| pointer | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | breadcrumb | box.width | 263 | 247.84 |
| pointer | breadcrumbList | width | 263px | 247.844px |
| pointer | breadcrumbList | gap | 10px | 6px |
| pointer | breadcrumbList | box.width | 263 | 247.84 |
| pointer | breadcrumbItem | display | block | flex |
| pointer | breadcrumbItem | width | 139px | 134.672px |
| pointer | breadcrumbItem | gap | 6px | 4px |
| pointer | breadcrumbItem | box.width | 139 | 134.67 |
| pointer | breadcrumbLink | display | inline | block |
| pointer | breadcrumbLink | width | auto | 134.672px |
| pointer | breadcrumbLink | height | auto | 20px |
| pointer | breadcrumbLink | box.y | 22.5 | 21.5 |
| pointer | breadcrumbLink | box.width | 139 | 134.67 |
| pointer | breadcrumbLink | box.height | 18 | 20 |
| pointer | breadcrumbSeparator | display | block | flex |
| pointer | breadcrumbSeparator | box.x | 470 | 461.67 |
| pointer | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| pointer | breadcrumbPage | width | 90px | 87.1719px |
| pointer | breadcrumbPage | box.x | 494 | 481.67 |
| pointer | breadcrumbPage | box.width | 90 | 87.17 |
| pointer | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | menu | value | {"x":8,"y":60,"width":239,"height":106} | {"x":8,"y":60,"width":239,"height":94} |
| versionMenu | bottomFromTriggerBottom | value | 110 | 98 |
| versionMenu | roles | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=true","menuitemradio aria-checked=false","menuitemradio aria-checked=false"] |
| versionMenu | focus | value | div role=menu[dropdown-menu-content] "v1.0.1 v1.1.0-alpha v2.0.0-beta1" | div role=menu[dropdown-menu-content] "v1.0.1v1.1.0-alphav2.0.0-beta1" |
| versionMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "v1.0.1" | button role=menuitemradio[dropdown-menu-radio-item] "v1.0.1" |
| versionMenu | beforeEnter | value | div role=menuitem[dropdown-menu-item] "v1.1.0-alpha" | button role=menuitemradio[dropdown-menu-radio-item] "v1.1.0-alpha" |
| versionMenu | afterEnter | value | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\""} | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[sidebar-menu-button] \"Documentationv1.1.0-alpha\""} |
| versionMenu | afterPick | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=false","menuitemradio aria-checked=true","menuitemradio aria-checked=false"] |
| versionMenu | afterEscape | value | button[dropdown-menu-trigger] "Documentationv1.1.0-alpha" | button[sidebar-menu-button] "Documentationv1.1.0-alpha" |
| versionMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | version | padding | 8px | 6px 8px |
| versionMenu | version | cursor | default | pointer |
| versionMenu | version | text-align | left | start |
| versionMenu | versionLogo | cursor | default | pointer |
| versionMenu | versionLogo | text-align | left | start |
| versionMenu | versionLogoIcon | cursor | default | pointer |
| versionMenu | versionLogoIcon | text-align | left | start |
| versionMenu | versionText | width | 104px | 94.1719px |
| versionMenu | versionText | cursor | default | pointer |
| versionMenu | versionText | text-align | left | start |
| versionMenu | versionText | box.width | 104 | 94.17 |
| versionMenu | versionTitle | width | 104px | 94.1719px |
| versionMenu | versionTitle | cursor | default | pointer |
| versionMenu | versionTitle | text-align | left | start |
| versionMenu | versionTitle | box.width | 104 | 94.17 |
| versionMenu | versionNumber | width | 104px | 94.1719px |
| versionMenu | versionNumber | cursor | default | pointer |
| versionMenu | versionNumber | text-align | left | start |
| versionMenu | versionNumber | box.width | 104 | 94.17 |
| versionMenu | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| versionMenu | versionChevron | cursor | default | pointer |
| versionMenu | versionChevron | text-align | left | start |
| versionMenu | searchInput | display | inline-block | block |
| versionMenu | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| versionMenu | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| versionMenu | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| versionMenu | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| versionMenu | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| versionMenu | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| versionMenu | searchInput | border-radius | 8px | 10px |
| versionMenu | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| versionMenu | trigger | padding | 0px 8px | 1px 8px |
| versionMenu | trigger | gap | normal | 8px |
| versionMenu | trigger | cursor | default | pointer |
| versionMenu | trigger | text-align | center | start |
| versionMenu | chevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| versionMenu | chevron | cursor | default | pointer |
| versionMenu | chevron | text-align | center | start |
| versionMenu | link | padding | 8px | 6px 8px |
| versionMenu | link | text-align | left | start |
| versionMenu | activeLink | padding | 8px | 6px 8px |
| versionMenu | activeLink | text-align | left | start |
| versionMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | sidebarTrigger | padding | 0px | 4px 0px |
| versionMenu | sidebarTrigger | gap | 8px | normal |
| versionMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | cursor | default | pointer |
| versionMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | sidebarTriggerIcon | cursor | default | pointer |
| versionMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| versionMenu | separator | height | 63px | 16px |
| versionMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| versionMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| versionMenu | separator | box.y | 0 | 23.5 |
| versionMenu | separator | box.height | 63 | 16 |
| versionMenu | breadcrumb | width | 263px | 247.844px |
| versionMenu | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | breadcrumb | box.width | 263 | 247.84 |
| versionMenu | breadcrumbList | width | 263px | 247.844px |
| versionMenu | breadcrumbList | gap | 10px | 6px |
| versionMenu | breadcrumbList | box.width | 263 | 247.84 |
| versionMenu | breadcrumbItem | display | block | flex |
| versionMenu | breadcrumbItem | width | 139px | 134.672px |
| versionMenu | breadcrumbItem | gap | 6px | 4px |
| versionMenu | breadcrumbItem | box.width | 139 | 134.67 |
| versionMenu | breadcrumbLink | display | inline | block |
| versionMenu | breadcrumbLink | width | auto | 134.672px |
| versionMenu | breadcrumbLink | height | auto | 20px |
| versionMenu | breadcrumbLink | box.y | 22.5 | 21.5 |
| versionMenu | breadcrumbLink | box.width | 139 | 134.67 |
| versionMenu | breadcrumbLink | box.height | 18 | 20 |
| versionMenu | breadcrumbSeparator | display | block | flex |
| versionMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| versionMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| versionMenu | breadcrumbPage | width | 90px | 87.1719px |
| versionMenu | breadcrumbPage | box.x | 494 | 481.67 |
| versionMenu | breadcrumbPage | box.width | 90 | 87.17 |
| versionMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | dropdown | display | block | flex |
| versionMenu | dropdown | height | 106px | 94px |
| versionMenu | dropdown | margin | 0px | 4px 5px 5px 0px |
| versionMenu | dropdown | font-size | 16px | 14px |
| versionMenu | dropdown | line-height | 24px | 20px |
| versionMenu | dropdown | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| versionMenu | dropdown | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| versionMenu | dropdown | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| versionMenu | dropdown | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| versionMenu | dropdown | border-radius | 8px | 10px |
| versionMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| versionMenu | dropdown | position | static | fixed |
| versionMenu | dropdown | top | auto | 0px |
| versionMenu | dropdown | box.height | 106 | 94 |
| versionMenu | dropdownItem | height | 32px | 28px |
| versionMenu | dropdownItem | padding | 6px 8px | 4px 32px 4px 6px |
| versionMenu | dropdownItem | gap | 8px | 6px |
| versionMenu | dropdownItem | border-radius | 6px | 8px |
| versionMenu | dropdownItem | box.y | 65 | 93 |
| versionMenu | dropdownItem | box.height | 32 | 28 |
| versionMenu | dropdownChosen | height | 32px | 28px |
| versionMenu | dropdownChosen | padding | 6px 8px | 4px 32px 4px 6px |
| versionMenu | dropdownChosen | gap | 8px | 6px |
| versionMenu | dropdownChosen | border-radius | 6px | 8px |
| versionMenu | dropdownChosen | box.height | 32 | 28 |
| versionMenu | dropdownCheck | margin | 0px 0px 0px 154px | 0px |
| versionMenu | dropdownCheck | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| versionMenu | dropdownCheck | box.y | 73 | 71 |

## standalone-tablet-light

Focus order by name differs. shadcn: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Toggle Sidebar → Build Your Application → outside the block → Documentationv1.0.1. RemixCN: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Toggle Sidebar → Build Your Application → outside the block → Documentationv1.0.1.

Collapsed focus order by name differs. shadcn: Documentationv1.1.0-alpha → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Toggle Sidebar → Build Your Application → outside the block → Documentationv1.1.0-alpha. RemixCN: Toggle Sidebar → Build Your Application → outside the block → Toggle Sidebar.

Motion, sectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, versionMenuMotion:

- shadcn: ["div role=menu[dropdown-menu-content] \"v1.0.1 v1.1.0-alpha v2.0.0-beta1\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["a[sidebar-menu-button] \"Installation\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Installation\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"v1.0.1v1.1.0-alphav2.0.0-beta1\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Documentationv1.1.0-alphaSearchGetting S\": CSSTransition left 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition right 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 26.276589117457522ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 26.276589117457522ms cubic-bezier(0.4, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 145.29786508563978ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Documentationv1.1.0-alphav1.0.1v1.1.0-al\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Documentationv1.1.0-alphav1.0.1v1.1.0-al\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Getting Started\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Build Your Application\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"API Reference\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Architecture\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Community\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 68.5790501784518ms cubic-bezier(0, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, sections, linkHover, keyboardStart, pointer, keyboardEnter, keyboardSpace, scrolled, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | links | value | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","next.config.js Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Next.js Compiler","Supported Browsers","Turbopack","Contribution Guide"] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Contribution Guide"] |
| behavior | searchPlaceholder | value | Search the docs... | Search the docs… |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body: the browser's own controls","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.0.1\""] | ["button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","button[collapsible-trigger] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[collapsible-trigger] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[collapsible-trigger] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"Configuration Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[collapsible-trigger] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Bundler\"","button[collapsible-trigger] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body: the browser's own controls","wraps to stop 1, button[sidebar-menu-button] \"Documentationv1.0.1\""] |
| behavior | hover | value | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"default"} | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"pointer"} |
| behavior | search | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(161, 161, 161)","background-color":"rgb(255, 255, 255)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)"} |
| behavior | pointerFocus | value | button[sidebar-group-label] "Getting Started" | button[collapsible-trigger] "Getting Started" |
| behavior | triggerFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | version | padding | 8px | 6px 8px |
| rest | version | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | version | cursor | default | pointer |
| rest | version | text-align | left | start |
| rest | versionLogo | cursor | default | pointer |
| rest | versionLogo | text-align | left | start |
| rest | versionLogoIcon | cursor | default | pointer |
| rest | versionLogoIcon | text-align | left | start |
| rest | versionText | width | 104px | 94.1719px |
| rest | versionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | versionText | cursor | default | pointer |
| rest | versionText | text-align | left | start |
| rest | versionText | box.width | 104 | 94.17 |
| rest | versionTitle | width | 104px | 94.1719px |
| rest | versionTitle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | versionTitle | cursor | default | pointer |
| rest | versionTitle | text-align | left | start |
| rest | versionTitle | box.width | 104 | 94.17 |
| rest | versionNumber | width | 104px | 94.1719px |
| rest | versionNumber | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | versionNumber | cursor | default | pointer |
| rest | versionNumber | text-align | left | start |
| rest | versionNumber | box.width | 104 | 94.17 |
| rest | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| rest | versionChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | versionChevron | cursor | default | pointer |
| rest | versionChevron | text-align | left | start |
| rest | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchInput | display | inline-block | block |
| rest | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| rest | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-radius | 8px | 10px |
| rest | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| rest | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | trigger | padding | 0px 8px | 1px 8px |
| rest | trigger | gap | normal | 8px |
| rest | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | trigger | cursor | default | pointer |
| rest | trigger | text-align | center | start |
| rest | chevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| rest | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | chevron | cursor | default | pointer |
| rest | chevron | text-align | center | start |
| rest | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | link | padding | 8px | 6px 8px |
| rest | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | link | text-align | left | start |
| rest | activeLink | padding | 8px | 6px 8px |
| rest | activeLink | text-align | left | start |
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
| rest | separator | height | 63px | 16px |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 0 | 23.5 |
| rest | separator | box.height | 63 | 16 |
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
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | wrapper | box.y | 0 | -480 |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | box.y | 0 | -480 |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | version | padding | 8px | 6px 8px |
| collapsed | version | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | version | cursor | default | pointer |
| collapsed | version | text-align | left | start |
| collapsed | versionLogo | cursor | default | pointer |
| collapsed | versionLogo | text-align | left | start |
| collapsed | versionLogoIcon | cursor | default | pointer |
| collapsed | versionLogoIcon | text-align | left | start |
| collapsed | versionText | width | 104px | 94.1719px |
| collapsed | versionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | versionText | cursor | default | pointer |
| collapsed | versionText | text-align | left | start |
| collapsed | versionText | box.width | 104 | 94.17 |
| collapsed | versionTitle | width | 104px | 94.1719px |
| collapsed | versionTitle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | versionTitle | cursor | default | pointer |
| collapsed | versionTitle | text-align | left | start |
| collapsed | versionTitle | box.width | 104 | 94.17 |
| collapsed | versionNumber | width | 104px | 94.1719px |
| collapsed | versionNumber | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | versionNumber | cursor | default | pointer |
| collapsed | versionNumber | text-align | left | start |
| collapsed | versionNumber | box.width | 104 | 94.17 |
| collapsed | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| collapsed | versionChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | versionChevron | cursor | default | pointer |
| collapsed | versionChevron | text-align | left | start |
| collapsed | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchInput | display | inline-block | block |
| collapsed | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| collapsed | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-radius | 8px | 10px |
| collapsed | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| collapsed | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | trigger | padding | 0px 8px | 1px 8px |
| collapsed | trigger | gap | normal | 8px |
| collapsed | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | trigger | cursor | default | pointer |
| collapsed | trigger | text-align | center | start |
| collapsed | chevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| collapsed | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | chevron | cursor | default | pointer |
| collapsed | chevron | text-align | center | start |
| collapsed | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | link | padding | 8px | 6px 8px |
| collapsed | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | link | text-align | left | start |
| collapsed | activeLink | padding | 8px | 6px 8px |
| collapsed | activeLink | text-align | left | start |
| collapsed | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | rail | background-color | rgba(0, 0, 0, 0) | rgba(250, 250, 250, 0.44) |
| collapsed | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inset | box.y | 0 | -480 |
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
| collapsed | separator | height | 63px | 16px |
| collapsed | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsed | separator | box.y | 0 | 23.5 |
| collapsed | separator | box.height | 63 | 16 |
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
| collapsed | body | box.y | 64 | -416 |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | box.y | 80 | -400 |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body: the browser's own controls","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] |
| pointer | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | version | padding | 8px | 6px 8px |
| pointer | version | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | version | cursor | default | pointer |
| pointer | version | text-align | left | start |
| pointer | versionLogo | cursor | default | pointer |
| pointer | versionLogo | text-align | left | start |
| pointer | versionLogoIcon | cursor | default | pointer |
| pointer | versionLogoIcon | text-align | left | start |
| pointer | versionText | width | 104px | 94.1719px |
| pointer | versionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | versionText | cursor | default | pointer |
| pointer | versionText | text-align | left | start |
| pointer | versionText | box.width | 104 | 94.17 |
| pointer | versionTitle | width | 104px | 94.1719px |
| pointer | versionTitle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | versionTitle | cursor | default | pointer |
| pointer | versionTitle | text-align | left | start |
| pointer | versionTitle | box.width | 104 | 94.17 |
| pointer | versionNumber | width | 104px | 94.1719px |
| pointer | versionNumber | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | versionNumber | cursor | default | pointer |
| pointer | versionNumber | text-align | left | start |
| pointer | versionNumber | box.width | 104 | 94.17 |
| pointer | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| pointer | versionChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | versionChevron | cursor | default | pointer |
| pointer | versionChevron | text-align | left | start |
| pointer | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | searchInput | display | inline-block | block |
| pointer | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| pointer | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| pointer | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| pointer | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| pointer | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| pointer | searchInput | border-radius | 8px | 10px |
| pointer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| pointer | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | trigger | padding | 0px 8px | 1px 8px |
| pointer | trigger | gap | normal | 8px |
| pointer | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | trigger | cursor | default | pointer |
| pointer | trigger | text-align | center | start |
| pointer | closedTrigger | padding | 0px 8px | 1px 8px |
| pointer | closedTrigger | gap | normal | 8px |
| pointer | closedTrigger | cursor | default | pointer |
| pointer | closedTrigger | text-align | center | start |
| pointer | chevron | margin | 0px 0px 0px 110px | 0px 0px 0px 107.938px |
| pointer | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | chevron | cursor | default | pointer |
| pointer | chevron | text-align | center | start |
| pointer | closedChevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| pointer | closedChevron | cursor | default | pointer |
| pointer | closedChevron | text-align | center | start |
| pointer | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | link | padding | 8px | 6px 8px |
| pointer | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | link | text-align | left | start |
| pointer | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | sidebarTrigger | padding | 0px | 4px 0px |
| pointer | sidebarTrigger | gap | 8px | normal |
| pointer | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | cursor | default | pointer |
| pointer | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | sidebarTriggerIcon | cursor | default | pointer |
| pointer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| pointer | separator | height | 63px | 16px |
| pointer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| pointer | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| pointer | separator | box.y | 0 | 23.5 |
| pointer | separator | box.height | 63 | 16 |
| pointer | breadcrumb | width | 263px | 247.844px |
| pointer | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | breadcrumb | box.width | 263 | 247.84 |
| pointer | breadcrumbList | width | 263px | 247.844px |
| pointer | breadcrumbList | gap | 10px | 6px |
| pointer | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | breadcrumbList | box.width | 263 | 247.84 |
| pointer | breadcrumbItem | display | block | flex |
| pointer | breadcrumbItem | width | 139px | 134.672px |
| pointer | breadcrumbItem | gap | 6px | 4px |
| pointer | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | breadcrumbItem | box.width | 139 | 134.67 |
| pointer | breadcrumbLink | display | inline | block |
| pointer | breadcrumbLink | width | auto | 134.672px |
| pointer | breadcrumbLink | height | auto | 20px |
| pointer | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | breadcrumbLink | box.y | 22.5 | 21.5 |
| pointer | breadcrumbLink | box.width | 139 | 134.67 |
| pointer | breadcrumbLink | box.height | 18 | 20 |
| pointer | breadcrumbSeparator | display | block | flex |
| pointer | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | breadcrumbSeparator | box.x | 470 | 461.67 |
| pointer | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| pointer | breadcrumbPage | width | 90px | 87.1719px |
| pointer | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | breadcrumbPage | box.x | 494 | 481.67 |
| pointer | breadcrumbPage | box.width | 90 | 87.17 |
| pointer | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | menu | value | {"x":8,"y":60,"width":239,"height":106} | {"x":8,"y":60,"width":239,"height":94} |
| versionMenu | bottomFromTriggerBottom | value | 110 | 98 |
| versionMenu | roles | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=true","menuitemradio aria-checked=false","menuitemradio aria-checked=false"] |
| versionMenu | focus | value | div role=menu[dropdown-menu-content] "v1.0.1 v1.1.0-alpha v2.0.0-beta1" | div role=menu[dropdown-menu-content] "v1.0.1v1.1.0-alphav2.0.0-beta1" |
| versionMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "v1.0.1" | button role=menuitemradio[dropdown-menu-radio-item] "v1.0.1" |
| versionMenu | beforeEnter | value | div role=menuitem[dropdown-menu-item] "v1.1.0-alpha" | button role=menuitemradio[dropdown-menu-radio-item] "v1.1.0-alpha" |
| versionMenu | afterEnter | value | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\""} | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[sidebar-menu-button] \"Documentationv1.1.0-alpha\""} |
| versionMenu | afterPick | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=false","menuitemradio aria-checked=true","menuitemradio aria-checked=false"] |
| versionMenu | afterEscape | value | button[dropdown-menu-trigger] "Documentationv1.1.0-alpha" | button[sidebar-menu-button] "Documentationv1.1.0-alpha" |
| versionMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | version | padding | 8px | 6px 8px |
| versionMenu | version | cursor | default | pointer |
| versionMenu | version | text-align | left | start |
| versionMenu | versionLogo | cursor | default | pointer |
| versionMenu | versionLogo | text-align | left | start |
| versionMenu | versionLogoIcon | cursor | default | pointer |
| versionMenu | versionLogoIcon | text-align | left | start |
| versionMenu | versionText | width | 104px | 94.1719px |
| versionMenu | versionText | cursor | default | pointer |
| versionMenu | versionText | text-align | left | start |
| versionMenu | versionText | box.width | 104 | 94.17 |
| versionMenu | versionTitle | width | 104px | 94.1719px |
| versionMenu | versionTitle | cursor | default | pointer |
| versionMenu | versionTitle | text-align | left | start |
| versionMenu | versionTitle | box.width | 104 | 94.17 |
| versionMenu | versionNumber | width | 104px | 94.1719px |
| versionMenu | versionNumber | cursor | default | pointer |
| versionMenu | versionNumber | text-align | left | start |
| versionMenu | versionNumber | box.width | 104 | 94.17 |
| versionMenu | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| versionMenu | versionChevron | cursor | default | pointer |
| versionMenu | versionChevron | text-align | left | start |
| versionMenu | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | searchInput | display | inline-block | block |
| versionMenu | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| versionMenu | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| versionMenu | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| versionMenu | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| versionMenu | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| versionMenu | searchInput | border-radius | 8px | 10px |
| versionMenu | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| versionMenu | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | trigger | padding | 0px 8px | 1px 8px |
| versionMenu | trigger | gap | normal | 8px |
| versionMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | trigger | cursor | default | pointer |
| versionMenu | trigger | text-align | center | start |
| versionMenu | chevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| versionMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | chevron | cursor | default | pointer |
| versionMenu | chevron | text-align | center | start |
| versionMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | link | padding | 8px | 6px 8px |
| versionMenu | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | link | text-align | left | start |
| versionMenu | activeLink | padding | 8px | 6px 8px |
| versionMenu | activeLink | text-align | left | start |
| versionMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | sidebarTrigger | padding | 0px | 4px 0px |
| versionMenu | sidebarTrigger | gap | 8px | normal |
| versionMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | cursor | default | pointer |
| versionMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | sidebarTriggerIcon | cursor | default | pointer |
| versionMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| versionMenu | separator | height | 63px | 16px |
| versionMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| versionMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| versionMenu | separator | box.y | 0 | 23.5 |
| versionMenu | separator | box.height | 63 | 16 |
| versionMenu | breadcrumb | width | 263px | 247.844px |
| versionMenu | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | breadcrumb | box.width | 263 | 247.84 |
| versionMenu | breadcrumbList | width | 263px | 247.844px |
| versionMenu | breadcrumbList | gap | 10px | 6px |
| versionMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| versionMenu | breadcrumbList | box.width | 263 | 247.84 |
| versionMenu | breadcrumbItem | display | block | flex |
| versionMenu | breadcrumbItem | width | 139px | 134.672px |
| versionMenu | breadcrumbItem | gap | 6px | 4px |
| versionMenu | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| versionMenu | breadcrumbItem | box.width | 139 | 134.67 |
| versionMenu | breadcrumbLink | display | inline | block |
| versionMenu | breadcrumbLink | width | auto | 134.672px |
| versionMenu | breadcrumbLink | height | auto | 20px |
| versionMenu | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| versionMenu | breadcrumbLink | box.y | 22.5 | 21.5 |
| versionMenu | breadcrumbLink | box.width | 139 | 134.67 |
| versionMenu | breadcrumbLink | box.height | 18 | 20 |
| versionMenu | breadcrumbSeparator | display | block | flex |
| versionMenu | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| versionMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| versionMenu | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| versionMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| versionMenu | breadcrumbPage | width | 90px | 87.1719px |
| versionMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | breadcrumbPage | box.x | 494 | 481.67 |
| versionMenu | breadcrumbPage | box.width | 90 | 87.17 |
| versionMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | dropdown | display | block | flex |
| versionMenu | dropdown | height | 106px | 94px |
| versionMenu | dropdown | margin | 0px | 4px 5px 5px 0px |
| versionMenu | dropdown | font-size | 16px | 14px |
| versionMenu | dropdown | line-height | 24px | 20px |
| versionMenu | dropdown | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | dropdown | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| versionMenu | dropdown | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| versionMenu | dropdown | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| versionMenu | dropdown | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| versionMenu | dropdown | border-radius | 8px | 10px |
| versionMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| versionMenu | dropdown | position | static | fixed |
| versionMenu | dropdown | top | auto | 0px |
| versionMenu | dropdown | box.height | 106 | 94 |
| versionMenu | dropdownItem | height | 32px | 28px |
| versionMenu | dropdownItem | padding | 6px 8px | 4px 32px 4px 6px |
| versionMenu | dropdownItem | gap | 8px | 6px |
| versionMenu | dropdownItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | dropdownItem | border-radius | 6px | 8px |
| versionMenu | dropdownItem | box.y | 65 | 93 |
| versionMenu | dropdownItem | box.height | 32 | 28 |
| versionMenu | dropdownChosen | height | 32px | 28px |
| versionMenu | dropdownChosen | padding | 6px 8px | 4px 32px 4px 6px |
| versionMenu | dropdownChosen | gap | 8px | 6px |
| versionMenu | dropdownChosen | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | dropdownChosen | border-radius | 6px | 8px |
| versionMenu | dropdownChosen | box.height | 32 | 28 |
| versionMenu | dropdownCheck | margin | 0px 0px 0px 154px | 0px |
| versionMenu | dropdownCheck | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| versionMenu | dropdownCheck | box.y | 73 | 71 |

## standalone-tablet-dark

Focus order by name differs. shadcn: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Toggle Sidebar → Build Your Application → outside the block → Documentationv1.0.1. RemixCN: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Toggle Sidebar → Build Your Application → outside the block → Documentationv1.0.1.

Collapsed focus order by name differs. shadcn: Documentationv1.1.0-alpha → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Toggle Sidebar → Build Your Application → outside the block → Documentationv1.1.0-alpha. RemixCN: Toggle Sidebar → Build Your Application → outside the block → Toggle Sidebar.

Motion, sectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, versionMenuMotion:

- shadcn: ["div role=menu[dropdown-menu-content] \"v1.0.1 v1.1.0-alpha v2.0.0-beta1\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["a[sidebar-menu-button] \"Installation\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"v1.0.1v1.1.0-alphav2.0.0-beta1\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Documentationv1.1.0-alphaSearchGetting S\": CSSTransition left 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition right 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 26.37148028240154ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 26.37148028240154ms cubic-bezier(0.4, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 145.29786508563978ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Documentationv1.1.0-alphav1.0.1v1.1.0-al\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Documentationv1.1.0-alphav1.0.1v1.1.0-al\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Getting Started\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Build Your Application\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"API Reference\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Architecture\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Community\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 68.54115192704828ms cubic-bezier(0, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, sections, linkHover, keyboardStart, pointer, keyboardEnter, keyboardSpace, scrolled, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | links | value | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","next.config.js Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Next.js Compiler","Supported Browsers","Turbopack","Contribution Guide"] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Contribution Guide"] |
| behavior | searchPlaceholder | value | Search the docs... | Search the docs… |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body: the browser's own controls","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.0.1\""] | ["button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","button[collapsible-trigger] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[collapsible-trigger] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[collapsible-trigger] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"Configuration Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[collapsible-trigger] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Bundler\"","button[collapsible-trigger] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body: the browser's own controls","wraps to stop 1, button[sidebar-menu-button] \"Documentationv1.0.1\""] |
| behavior | hover | value | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"default"} | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"pointer"} |
| behavior | search | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgba(255, 255, 255, 0.04)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)"} |
| behavior | pointerFocus | value | button[sidebar-group-label] "Getting Started" | button[collapsible-trigger] "Getting Started" |
| behavior | triggerFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | version | padding | 8px | 6px 8px |
| rest | version | cursor | default | pointer |
| rest | version | text-align | left | start |
| rest | versionLogo | cursor | default | pointer |
| rest | versionLogo | text-align | left | start |
| rest | versionLogoIcon | cursor | default | pointer |
| rest | versionLogoIcon | text-align | left | start |
| rest | versionText | width | 104px | 94.1719px |
| rest | versionText | cursor | default | pointer |
| rest | versionText | text-align | left | start |
| rest | versionText | box.width | 104 | 94.17 |
| rest | versionTitle | width | 104px | 94.1719px |
| rest | versionTitle | cursor | default | pointer |
| rest | versionTitle | text-align | left | start |
| rest | versionTitle | box.width | 104 | 94.17 |
| rest | versionNumber | width | 104px | 94.1719px |
| rest | versionNumber | cursor | default | pointer |
| rest | versionNumber | text-align | left | start |
| rest | versionNumber | box.width | 104 | 94.17 |
| rest | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| rest | versionChevron | cursor | default | pointer |
| rest | versionChevron | text-align | left | start |
| rest | searchInput | display | inline-block | block |
| rest | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| rest | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| rest | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-radius | 8px | 10px |
| rest | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| rest | trigger | padding | 0px 8px | 1px 8px |
| rest | trigger | gap | normal | 8px |
| rest | trigger | cursor | default | pointer |
| rest | trigger | text-align | center | start |
| rest | chevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| rest | chevron | cursor | default | pointer |
| rest | chevron | text-align | center | start |
| rest | link | padding | 8px | 6px 8px |
| rest | link | text-align | left | start |
| rest | activeLink | padding | 8px | 6px 8px |
| rest | activeLink | text-align | left | start |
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
| rest | separator | height | 63px | 16px |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 0 | 23.5 |
| rest | separator | box.height | 63 | 16 |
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
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | wrapper | box.y | 0 | -480 |
| collapsed | gap | box.y | 0 | -480 |
| collapsed | version | padding | 8px | 6px 8px |
| collapsed | version | cursor | default | pointer |
| collapsed | version | text-align | left | start |
| collapsed | versionLogo | cursor | default | pointer |
| collapsed | versionLogo | text-align | left | start |
| collapsed | versionLogoIcon | cursor | default | pointer |
| collapsed | versionLogoIcon | text-align | left | start |
| collapsed | versionText | width | 104px | 94.1719px |
| collapsed | versionText | cursor | default | pointer |
| collapsed | versionText | text-align | left | start |
| collapsed | versionText | box.width | 104 | 94.17 |
| collapsed | versionTitle | width | 104px | 94.1719px |
| collapsed | versionTitle | cursor | default | pointer |
| collapsed | versionTitle | text-align | left | start |
| collapsed | versionTitle | box.width | 104 | 94.17 |
| collapsed | versionNumber | width | 104px | 94.1719px |
| collapsed | versionNumber | cursor | default | pointer |
| collapsed | versionNumber | text-align | left | start |
| collapsed | versionNumber | box.width | 104 | 94.17 |
| collapsed | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| collapsed | versionChevron | cursor | default | pointer |
| collapsed | versionChevron | text-align | left | start |
| collapsed | searchInput | display | inline-block | block |
| collapsed | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| collapsed | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| collapsed | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-radius | 8px | 10px |
| collapsed | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| collapsed | trigger | padding | 0px 8px | 1px 8px |
| collapsed | trigger | gap | normal | 8px |
| collapsed | trigger | cursor | default | pointer |
| collapsed | trigger | text-align | center | start |
| collapsed | chevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| collapsed | chevron | cursor | default | pointer |
| collapsed | chevron | text-align | center | start |
| collapsed | link | padding | 8px | 6px 8px |
| collapsed | link | text-align | left | start |
| collapsed | activeLink | padding | 8px | 6px 8px |
| collapsed | activeLink | text-align | left | start |
| collapsed | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | inset | box.y | 0 | -480 |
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
| collapsed | separator | height | 63px | 16px |
| collapsed | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsed | separator | box.y | 0 | 23.5 |
| collapsed | separator | box.height | 63 | 16 |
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
| collapsed | body | box.y | 64 | -416 |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | box.y | 80 | -400 |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body: the browser's own controls","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] |
| pointer | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | version | padding | 8px | 6px 8px |
| pointer | version | cursor | default | pointer |
| pointer | version | text-align | left | start |
| pointer | versionLogo | cursor | default | pointer |
| pointer | versionLogo | text-align | left | start |
| pointer | versionLogoIcon | cursor | default | pointer |
| pointer | versionLogoIcon | text-align | left | start |
| pointer | versionText | width | 104px | 94.1719px |
| pointer | versionText | cursor | default | pointer |
| pointer | versionText | text-align | left | start |
| pointer | versionText | box.width | 104 | 94.17 |
| pointer | versionTitle | width | 104px | 94.1719px |
| pointer | versionTitle | cursor | default | pointer |
| pointer | versionTitle | text-align | left | start |
| pointer | versionTitle | box.width | 104 | 94.17 |
| pointer | versionNumber | width | 104px | 94.1719px |
| pointer | versionNumber | cursor | default | pointer |
| pointer | versionNumber | text-align | left | start |
| pointer | versionNumber | box.width | 104 | 94.17 |
| pointer | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| pointer | versionChevron | cursor | default | pointer |
| pointer | versionChevron | text-align | left | start |
| pointer | searchInput | display | inline-block | block |
| pointer | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| pointer | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| pointer | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| pointer | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| pointer | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| pointer | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| pointer | searchInput | border-radius | 8px | 10px |
| pointer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| pointer | trigger | padding | 0px 8px | 1px 8px |
| pointer | trigger | gap | normal | 8px |
| pointer | trigger | cursor | default | pointer |
| pointer | trigger | text-align | center | start |
| pointer | closedTrigger | padding | 0px 8px | 1px 8px |
| pointer | closedTrigger | gap | normal | 8px |
| pointer | closedTrigger | cursor | default | pointer |
| pointer | closedTrigger | text-align | center | start |
| pointer | chevron | margin | 0px 0px 0px 110px | 0px 0px 0px 107.938px |
| pointer | chevron | cursor | default | pointer |
| pointer | chevron | text-align | center | start |
| pointer | closedChevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| pointer | closedChevron | cursor | default | pointer |
| pointer | closedChevron | text-align | center | start |
| pointer | link | padding | 8px | 6px 8px |
| pointer | link | text-align | left | start |
| pointer | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | sidebarTrigger | padding | 0px | 4px 0px |
| pointer | sidebarTrigger | gap | 8px | normal |
| pointer | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | cursor | default | pointer |
| pointer | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | sidebarTriggerIcon | cursor | default | pointer |
| pointer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| pointer | separator | height | 63px | 16px |
| pointer | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| pointer | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| pointer | separator | box.y | 0 | 23.5 |
| pointer | separator | box.height | 63 | 16 |
| pointer | breadcrumb | width | 263px | 247.844px |
| pointer | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | breadcrumb | box.width | 263 | 247.84 |
| pointer | breadcrumbList | width | 263px | 247.844px |
| pointer | breadcrumbList | gap | 10px | 6px |
| pointer | breadcrumbList | box.width | 263 | 247.84 |
| pointer | breadcrumbItem | display | block | flex |
| pointer | breadcrumbItem | width | 139px | 134.672px |
| pointer | breadcrumbItem | gap | 6px | 4px |
| pointer | breadcrumbItem | box.width | 139 | 134.67 |
| pointer | breadcrumbLink | display | inline | block |
| pointer | breadcrumbLink | width | auto | 134.672px |
| pointer | breadcrumbLink | height | auto | 20px |
| pointer | breadcrumbLink | box.y | 22.5 | 21.5 |
| pointer | breadcrumbLink | box.width | 139 | 134.67 |
| pointer | breadcrumbLink | box.height | 18 | 20 |
| pointer | breadcrumbSeparator | display | block | flex |
| pointer | breadcrumbSeparator | box.x | 470 | 461.67 |
| pointer | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| pointer | breadcrumbPage | width | 90px | 87.1719px |
| pointer | breadcrumbPage | box.x | 494 | 481.67 |
| pointer | breadcrumbPage | box.width | 90 | 87.17 |
| pointer | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | menu | value | {"x":8,"y":60,"width":239,"height":106} | {"x":8,"y":60,"width":239,"height":94} |
| versionMenu | bottomFromTriggerBottom | value | 110 | 98 |
| versionMenu | roles | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=true","menuitemradio aria-checked=false","menuitemradio aria-checked=false"] |
| versionMenu | focus | value | div role=menu[dropdown-menu-content] "v1.0.1 v1.1.0-alpha v2.0.0-beta1" | div role=menu[dropdown-menu-content] "v1.0.1v1.1.0-alphav2.0.0-beta1" |
| versionMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "v1.0.1" | button role=menuitemradio[dropdown-menu-radio-item] "v1.0.1" |
| versionMenu | beforeEnter | value | div role=menuitem[dropdown-menu-item] "v1.1.0-alpha" | button role=menuitemradio[dropdown-menu-radio-item] "v1.1.0-alpha" |
| versionMenu | afterEnter | value | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\""} | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[sidebar-menu-button] \"Documentationv1.1.0-alpha\""} |
| versionMenu | afterPick | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=false","menuitemradio aria-checked=true","menuitemradio aria-checked=false"] |
| versionMenu | afterEscape | value | button[dropdown-menu-trigger] "Documentationv1.1.0-alpha" | button[sidebar-menu-button] "Documentationv1.1.0-alpha" |
| versionMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | version | padding | 8px | 6px 8px |
| versionMenu | version | cursor | default | pointer |
| versionMenu | version | text-align | left | start |
| versionMenu | versionLogo | cursor | default | pointer |
| versionMenu | versionLogo | text-align | left | start |
| versionMenu | versionLogoIcon | cursor | default | pointer |
| versionMenu | versionLogoIcon | text-align | left | start |
| versionMenu | versionText | width | 104px | 94.1719px |
| versionMenu | versionText | cursor | default | pointer |
| versionMenu | versionText | text-align | left | start |
| versionMenu | versionText | box.width | 104 | 94.17 |
| versionMenu | versionTitle | width | 104px | 94.1719px |
| versionMenu | versionTitle | cursor | default | pointer |
| versionMenu | versionTitle | text-align | left | start |
| versionMenu | versionTitle | box.width | 104 | 94.17 |
| versionMenu | versionNumber | width | 104px | 94.1719px |
| versionMenu | versionNumber | cursor | default | pointer |
| versionMenu | versionNumber | text-align | left | start |
| versionMenu | versionNumber | box.width | 104 | 94.17 |
| versionMenu | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| versionMenu | versionChevron | cursor | default | pointer |
| versionMenu | versionChevron | text-align | left | start |
| versionMenu | searchInput | display | inline-block | block |
| versionMenu | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| versionMenu | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| versionMenu | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| versionMenu | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| versionMenu | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| versionMenu | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| versionMenu | searchInput | border-radius | 8px | 10px |
| versionMenu | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| versionMenu | trigger | padding | 0px 8px | 1px 8px |
| versionMenu | trigger | gap | normal | 8px |
| versionMenu | trigger | cursor | default | pointer |
| versionMenu | trigger | text-align | center | start |
| versionMenu | chevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| versionMenu | chevron | cursor | default | pointer |
| versionMenu | chevron | text-align | center | start |
| versionMenu | link | padding | 8px | 6px 8px |
| versionMenu | link | text-align | left | start |
| versionMenu | activeLink | padding | 8px | 6px 8px |
| versionMenu | activeLink | text-align | left | start |
| versionMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | sidebarTrigger | padding | 0px | 4px 0px |
| versionMenu | sidebarTrigger | gap | 8px | normal |
| versionMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | cursor | default | pointer |
| versionMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | sidebarTriggerIcon | cursor | default | pointer |
| versionMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| versionMenu | separator | height | 63px | 16px |
| versionMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| versionMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| versionMenu | separator | box.y | 0 | 23.5 |
| versionMenu | separator | box.height | 63 | 16 |
| versionMenu | breadcrumb | width | 263px | 247.844px |
| versionMenu | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | breadcrumb | box.width | 263 | 247.84 |
| versionMenu | breadcrumbList | width | 263px | 247.844px |
| versionMenu | breadcrumbList | gap | 10px | 6px |
| versionMenu | breadcrumbList | box.width | 263 | 247.84 |
| versionMenu | breadcrumbItem | display | block | flex |
| versionMenu | breadcrumbItem | width | 139px | 134.672px |
| versionMenu | breadcrumbItem | gap | 6px | 4px |
| versionMenu | breadcrumbItem | box.width | 139 | 134.67 |
| versionMenu | breadcrumbLink | display | inline | block |
| versionMenu | breadcrumbLink | width | auto | 134.672px |
| versionMenu | breadcrumbLink | height | auto | 20px |
| versionMenu | breadcrumbLink | box.y | 22.5 | 21.5 |
| versionMenu | breadcrumbLink | box.width | 139 | 134.67 |
| versionMenu | breadcrumbLink | box.height | 18 | 20 |
| versionMenu | breadcrumbSeparator | display | block | flex |
| versionMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| versionMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| versionMenu | breadcrumbPage | width | 90px | 87.1719px |
| versionMenu | breadcrumbPage | box.x | 494 | 481.67 |
| versionMenu | breadcrumbPage | box.width | 90 | 87.17 |
| versionMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | dropdown | display | block | flex |
| versionMenu | dropdown | height | 106px | 94px |
| versionMenu | dropdown | margin | 0px | 4px 5px 5px 0px |
| versionMenu | dropdown | font-size | 16px | 14px |
| versionMenu | dropdown | line-height | 24px | 20px |
| versionMenu | dropdown | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| versionMenu | dropdown | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| versionMenu | dropdown | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| versionMenu | dropdown | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| versionMenu | dropdown | border-radius | 8px | 10px |
| versionMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| versionMenu | dropdown | position | static | fixed |
| versionMenu | dropdown | top | auto | 0px |
| versionMenu | dropdown | box.height | 106 | 94 |
| versionMenu | dropdownItem | height | 32px | 28px |
| versionMenu | dropdownItem | padding | 6px 8px | 4px 32px 4px 6px |
| versionMenu | dropdownItem | gap | 8px | 6px |
| versionMenu | dropdownItem | border-radius | 6px | 8px |
| versionMenu | dropdownItem | box.y | 65 | 93 |
| versionMenu | dropdownItem | box.height | 32 | 28 |
| versionMenu | dropdownChosen | height | 32px | 28px |
| versionMenu | dropdownChosen | padding | 6px 8px | 4px 32px 4px 6px |
| versionMenu | dropdownChosen | gap | 8px | 6px |
| versionMenu | dropdownChosen | border-radius | 6px | 8px |
| versionMenu | dropdownChosen | box.height | 32 | 28 |
| versionMenu | dropdownCheck | margin | 0px 0px 0px 154px | 0px |
| versionMenu | dropdownCheck | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| versionMenu | dropdownCheck | box.y | 73 | 71 |

## standalone-phone-light

Focus order by name, the same on both: Toggle Sidebar → outside the block → Toggle Sidebar.

Drawer focus order by name differs. shadcn: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Documentationv1.0.1. RemixCN: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Documentationv1.0.1.

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerSectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, drawerCloseMotion:

- shadcn: ["input[sidebar-input]: CSSTransition boxShadow 150ms cubic-bezier(0.4, 0, 0.2, 1)","div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["input[sidebar-input]: CSSTransition borderBottomColor 100ms cubic-bezier(0, 0, 0.2, 1)","input[sidebar-input]: CSSTransition borderLeftColor 100ms cubic-bezier(0, 0, 0.2, 1)","input[sidebar-input]: CSSTransition borderRightColor 100ms cubic-bezier(0, 0, 0.2, 1)","input[sidebar-input]: CSSTransition borderTopColor 100ms cubic-bezier(0, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.1.0-alpha\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.1.0-alpha\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerVersionMenuMotion:

- shadcn: ["input[sidebar-input]: CSSTransition boxShadow 150ms cubic-bezier(0.4, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"v1.0.1 v1.1.0-alpha v2.0.0-beta1\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["input[sidebar-input]: CSSTransition borderBottomColor 100ms cubic-bezier(0, 0, 0.2, 1)","input[sidebar-input]: CSSTransition borderLeftColor 100ms cubic-bezier(0, 0, 0.2, 1)","input[sidebar-input]: CSSTransition borderRightColor 100ms cubic-bezier(0, 0, 0.2, 1)","input[sidebar-input]: CSSTransition borderTopColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"v1.0.1v1.1.0-alphav2.0.0-beta1\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, sections, focusOrder, drawerSection, drawerSectionKeyboard, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | links | value | [] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Contribution Guide"] |
| behavior | searchPlaceholder | value | null | Search the docs… |
| behavior | drawerSearch | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(161, 161, 161)","background-color":"rgb(255, 255, 255)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)"} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[dropdown-menu-trigger] \"Documentationv1.0.1\""} | {"tag":"dialog","role":null,"modal":null,"name":"c140-title","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerFocusOrder | value | ["starts on button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.0.1\""] | ["starts on button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","button[collapsible-trigger] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[collapsible-trigger] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[collapsible-trigger] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"Configuration Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[collapsible-trigger] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Bundler\"","button[collapsible-trigger] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[sidebar-menu-button] \"Documentationv1.0.1\""] |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":0,"scrollerMax":416,"page":0,"lastLinkInView":false},"atEnd":{"scroller":416,"scrollerMax":416,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":416,"scrollerMax":416,"page":0,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":0,"scrollerMax":418,"page":0,"lastLinkInView":false},"atEnd":{"scroller":418,"scrollerMax":418,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":418,"scrollerMax":418,"page":0,"lastLinkInView":true}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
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
| rest | separator | height | 63px | 16px |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 0 | 23.5 |
| rest | separator | box.height | 63 | 16 |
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
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | inner | shown | no | yes |
| drawer | header | height | 104px | 106px |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | header | box.height | 104 | 106 |
| drawer | version | padding | 8px | 6px 8px |
| drawer | version | cursor | default | pointer |
| drawer | version | text-align | left | start |
| drawer | versionLogo | cursor | default | pointer |
| drawer | versionLogo | text-align | left | start |
| drawer | versionLogoIcon | cursor | default | pointer |
| drawer | versionLogoIcon | text-align | left | start |
| drawer | versionText | width | 104px | 94.1719px |
| drawer | versionText | cursor | default | pointer |
| drawer | versionText | text-align | left | start |
| drawer | versionText | box.width | 104 | 94.17 |
| drawer | versionTitle | width | 104px | 94.1719px |
| drawer | versionTitle | cursor | default | pointer |
| drawer | versionTitle | text-align | left | start |
| drawer | versionTitle | box.width | 104 | 94.17 |
| drawer | versionNumber | width | 104px | 94.1719px |
| drawer | versionNumber | cursor | default | pointer |
| drawer | versionNumber | text-align | left | start |
| drawer | versionNumber | box.width | 104 | 94.17 |
| drawer | versionChevron | margin | 0px 0px 0px 87px | 0px 0px 0px 96.8281px |
| drawer | versionChevron | cursor | default | pointer |
| drawer | versionChevron | text-align | left | start |
| drawer | searchForm | height | 32px | 34px |
| drawer | searchForm | font-size | 16px | 14px |
| drawer | searchForm | line-height | 24px | 20px |
| drawer | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchForm | box.height | 32 | 34 |
| drawer | searchGroup | height | 32px | 34px |
| drawer | searchGroup | font-size | 16px | 14px |
| drawer | searchGroup | line-height | 24px | 20px |
| drawer | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchGroup | box.height | 32 | 34 |
| drawer | searchContent | height | 32px | 34px |
| drawer | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchContent | box.height | 32 | 34 |
| drawer | searchInput | display | inline-block | block |
| drawer | searchInput | height | 32px | 34px |
| drawer | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawer | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-radius | 8px | 10px |
| drawer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawer | searchInput | box.height | 32 | 34 |
| drawer | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchIcon | top | 16px | 17px |
| drawer | searchIcon | box.y | 72 | 73 |
| drawer | content | height | 740px | 738px |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | content | box.y | 104 | 106 |
| drawer | content | box.height | 740 | 738 |
| drawer | collapsible | font-size | 16px | 14px |
| drawer | collapsible | line-height | 24px | 20px |
| drawer | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | collapsible | box.y | 104 | 106 |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | group | box.y | 104 | 106 |
| drawer | trigger | padding | 0px 8px | 1px 8px |
| drawer | trigger | gap | normal | 8px |
| drawer | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | trigger | cursor | default | pointer |
| drawer | trigger | text-align | center | start |
| drawer | trigger | box.y | 112 | 114 |
| drawer | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawer | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | center | start |
| drawer | chevron | box.y | 120 | 122 |
| drawer | panel | font-size | 16px | 14px |
| drawer | panel | line-height | 24px | 20px |
| drawer | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | panel | box.y | 144 | 146 |
| drawer | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | groupContent | box.y | 144 | 146 |
| drawer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menu | box.y | 144 | 146 |
| drawer | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menuItem | box.y | 144 | 146 |
| drawer | link | padding | 8px | 6px 8px |
| drawer | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | link | text-align | left | start |
| drawer | link | box.y | 144 | 146 |
| drawer | activeLink | padding | 8px | 6px 8px |
| drawer | activeLink | text-align | left | start |
| drawer | activeLink | box.y | 296 | 298 |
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
| drawer | separator | height | 63px | 16px |
| drawer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawer | separator | box.y | 0 | 23.5 |
| drawer | separator | box.height | 63 | 16 |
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
| drawer | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | menu | value | {"x":8,"y":60,"width":271,"height":106} | {"x":8,"y":60,"width":271,"height":94} |
| drawerVersionMenu | bottomFromTriggerBottom | value | 110 | 98 |
| drawerVersionMenu | roles | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=true","menuitemradio aria-checked=false","menuitemradio aria-checked=false"] |
| drawerVersionMenu | focus | value | div role=menu[dropdown-menu-content] "v1.0.1 v1.1.0-alpha v2.0.0-beta1" | div role=menu[dropdown-menu-content] "v1.0.1v1.1.0-alphav2.0.0-beta1" |
| drawerVersionMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "v1.0.1" | button role=menuitemradio[dropdown-menu-radio-item] "v1.0.1" |
| drawerVersionMenu | beforeEnter | value | div role=menuitem[dropdown-menu-item] "v1.1.0-alpha" | button role=menuitemradio[dropdown-menu-radio-item] "v1.1.0-alpha" |
| drawerVersionMenu | afterEnter | value | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\""} | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[sidebar-menu-button] \"Documentationv1.1.0-alpha\""} |
| drawerVersionMenu | afterPick | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=false","menuitemradio aria-checked=true","menuitemradio aria-checked=false"] |
| drawerVersionMenu | afterEscape | value | button[dropdown-menu-trigger] "Documentationv1.1.0-alpha" | button[sidebar-menu-button] "Documentationv1.1.0-alpha" |
| drawerVersionMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | inner | shown | no | yes |
| drawerVersionMenu | header | height | 104px | 106px |
| drawerVersionMenu | header | font-size | 16px | 14px |
| drawerVersionMenu | header | line-height | 24px | 20px |
| drawerVersionMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | header | box.height | 104 | 106 |
| drawerVersionMenu | version | padding | 8px | 6px 8px |
| drawerVersionMenu | version | cursor | default | pointer |
| drawerVersionMenu | version | text-align | left | start |
| drawerVersionMenu | versionLogo | cursor | default | pointer |
| drawerVersionMenu | versionLogo | text-align | left | start |
| drawerVersionMenu | versionLogoIcon | cursor | default | pointer |
| drawerVersionMenu | versionLogoIcon | text-align | left | start |
| drawerVersionMenu | versionText | width | 104px | 94.1719px |
| drawerVersionMenu | versionText | cursor | default | pointer |
| drawerVersionMenu | versionText | text-align | left | start |
| drawerVersionMenu | versionText | box.width | 104 | 94.17 |
| drawerVersionMenu | versionTitle | width | 104px | 94.1719px |
| drawerVersionMenu | versionTitle | cursor | default | pointer |
| drawerVersionMenu | versionTitle | text-align | left | start |
| drawerVersionMenu | versionTitle | box.width | 104 | 94.17 |
| drawerVersionMenu | versionNumber | width | 104px | 94.1719px |
| drawerVersionMenu | versionNumber | cursor | default | pointer |
| drawerVersionMenu | versionNumber | text-align | left | start |
| drawerVersionMenu | versionNumber | box.width | 104 | 94.17 |
| drawerVersionMenu | versionChevron | margin | 0px 0px 0px 87px | 0px 0px 0px 96.8281px |
| drawerVersionMenu | versionChevron | cursor | default | pointer |
| drawerVersionMenu | versionChevron | text-align | left | start |
| drawerVersionMenu | searchForm | height | 32px | 34px |
| drawerVersionMenu | searchForm | font-size | 16px | 14px |
| drawerVersionMenu | searchForm | line-height | 24px | 20px |
| drawerVersionMenu | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchForm | box.height | 32 | 34 |
| drawerVersionMenu | searchGroup | height | 32px | 34px |
| drawerVersionMenu | searchGroup | font-size | 16px | 14px |
| drawerVersionMenu | searchGroup | line-height | 24px | 20px |
| drawerVersionMenu | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchGroup | box.height | 32 | 34 |
| drawerVersionMenu | searchContent | height | 32px | 34px |
| drawerVersionMenu | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchContent | box.height | 32 | 34 |
| drawerVersionMenu | searchInput | display | inline-block | block |
| drawerVersionMenu | searchInput | height | 32px | 34px |
| drawerVersionMenu | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawerVersionMenu | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-radius | 8px | 10px |
| drawerVersionMenu | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawerVersionMenu | searchInput | box.height | 32 | 34 |
| drawerVersionMenu | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchIcon | top | 16px | 17px |
| drawerVersionMenu | searchIcon | box.y | 72 | 73 |
| drawerVersionMenu | content | height | 740px | 738px |
| drawerVersionMenu | content | font-size | 16px | 14px |
| drawerVersionMenu | content | line-height | 24px | 20px |
| drawerVersionMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | content | box.y | 104 | 106 |
| drawerVersionMenu | content | box.height | 740 | 738 |
| drawerVersionMenu | collapsible | font-size | 16px | 14px |
| drawerVersionMenu | collapsible | line-height | 24px | 20px |
| drawerVersionMenu | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | collapsible | box.y | 104 | 106 |
| drawerVersionMenu | group | font-size | 16px | 14px |
| drawerVersionMenu | group | line-height | 24px | 20px |
| drawerVersionMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | group | box.y | 104 | 106 |
| drawerVersionMenu | trigger | padding | 0px 8px | 1px 8px |
| drawerVersionMenu | trigger | gap | normal | 8px |
| drawerVersionMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | trigger | cursor | default | pointer |
| drawerVersionMenu | trigger | text-align | center | start |
| drawerVersionMenu | trigger | box.y | 112 | 114 |
| drawerVersionMenu | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawerVersionMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | chevron | cursor | default | pointer |
| drawerVersionMenu | chevron | text-align | center | start |
| drawerVersionMenu | chevron | box.y | 120 | 122 |
| drawerVersionMenu | panel | font-size | 16px | 14px |
| drawerVersionMenu | panel | line-height | 24px | 20px |
| drawerVersionMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | panel | box.y | 144 | 146 |
| drawerVersionMenu | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | groupContent | box.y | 144 | 146 |
| drawerVersionMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | menu | box.y | 144 | 146 |
| drawerVersionMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | menuItem | box.y | 144 | 146 |
| drawerVersionMenu | link | padding | 8px | 6px 8px |
| drawerVersionMenu | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | link | text-align | left | start |
| drawerVersionMenu | link | box.y | 144 | 146 |
| drawerVersionMenu | activeLink | padding | 8px | 6px 8px |
| drawerVersionMenu | activeLink | text-align | left | start |
| drawerVersionMenu | activeLink | box.y | 296 | 298 |
| drawerVersionMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | sidebarTrigger | padding | 0px | 4px 0px |
| drawerVersionMenu | sidebarTrigger | gap | 8px | normal |
| drawerVersionMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | cursor | default | pointer |
| drawerVersionMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | sidebarTriggerIcon | cursor | default | pointer |
| drawerVersionMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawerVersionMenu | separator | height | 63px | 16px |
| drawerVersionMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerVersionMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawerVersionMenu | separator | box.y | 0 | 23.5 |
| drawerVersionMenu | separator | box.height | 63 | 16 |
| drawerVersionMenu | breadcrumb | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | breadcrumb | box.width | 90 | 87.17 |
| drawerVersionMenu | breadcrumbList | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerVersionMenu | breadcrumbList | box.width | 90 | 87.17 |
| drawerVersionMenu | breadcrumbItem | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumbItem | gap | 6px | 4px |
| drawerVersionMenu | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerVersionMenu | breadcrumbItem | box.width | 90 | 87.17 |
| drawerVersionMenu | breadcrumbPage | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | breadcrumbPage | box.width | 90 | 87.17 |
| drawerVersionMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | dropdown | display | block | flex |
| drawerVersionMenu | dropdown | height | 106px | 94px |
| drawerVersionMenu | dropdown | margin | 0px | 4px 5px 5px 0px |
| drawerVersionMenu | dropdown | font-size | 16px | 14px |
| drawerVersionMenu | dropdown | line-height | 24px | 20px |
| drawerVersionMenu | dropdown | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | dropdown | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerVersionMenu | dropdown | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerVersionMenu | dropdown | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerVersionMenu | dropdown | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerVersionMenu | dropdown | border-radius | 8px | 10px |
| drawerVersionMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerVersionMenu | dropdown | position | static | fixed |
| drawerVersionMenu | dropdown | top | auto | 0px |
| drawerVersionMenu | dropdown | box.height | 106 | 94 |
| drawerVersionMenu | dropdownItem | height | 32px | 28px |
| drawerVersionMenu | dropdownItem | padding | 6px 8px | 4px 32px 4px 6px |
| drawerVersionMenu | dropdownItem | gap | 8px | 6px |
| drawerVersionMenu | dropdownItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | dropdownItem | border-radius | 6px | 8px |
| drawerVersionMenu | dropdownItem | box.y | 65 | 93 |
| drawerVersionMenu | dropdownItem | box.height | 32 | 28 |
| drawerVersionMenu | dropdownChosen | height | 32px | 28px |
| drawerVersionMenu | dropdownChosen | padding | 6px 8px | 4px 32px 4px 6px |
| drawerVersionMenu | dropdownChosen | gap | 8px | 6px |
| drawerVersionMenu | dropdownChosen | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | dropdownChosen | border-radius | 6px | 8px |
| drawerVersionMenu | dropdownChosen | box.height | 32 | 28 |
| drawerVersionMenu | dropdownCheck | margin | 0px 0px 0px 186px | 0px |
| drawerVersionMenu | dropdownCheck | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| drawerVersionMenu | dropdownCheck | box.y | 73 | 71 |

## standalone-phone-dark

Focus order by name, the same on both: Toggle Sidebar → outside the block → Toggle Sidebar.

Drawer focus order by name differs. shadcn: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Documentationv1.0.1. RemixCN: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Documentationv1.0.1.

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerSectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, drawerCloseMotion:

- shadcn: ["input[sidebar-input]: CSSTransition boxShadow 150ms cubic-bezier(0.4, 0, 0.2, 1)","div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.1.0-alpha\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerVersionMenuMotion:

- shadcn: ["input[sidebar-input]: CSSTransition boxShadow 150ms cubic-bezier(0.4, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"v1.0.1 v1.1.0-alpha v2.0.0-beta1\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"v1.0.1v1.1.0-alphav2.0.0-beta1\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, sections, focusOrder, drawerSection, drawerSectionKeyboard, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | links | value | [] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Contribution Guide"] |
| behavior | searchPlaceholder | value | null | Search the docs… |
| behavior | drawerSearch | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgba(255, 255, 255, 0.04)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)"} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[dropdown-menu-trigger] \"Documentationv1.0.1\""} | {"tag":"dialog","role":null,"modal":null,"name":"c140-title","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerFocusOrder | value | ["starts on button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.0.1\""] | ["starts on button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","button[collapsible-trigger] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[collapsible-trigger] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[collapsible-trigger] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"Configuration Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[collapsible-trigger] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Bundler\"","button[collapsible-trigger] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[sidebar-menu-button] \"Documentationv1.0.1\""] |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":0,"scrollerMax":416,"page":0,"lastLinkInView":false},"atEnd":{"scroller":416,"scrollerMax":416,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":416,"scrollerMax":416,"page":0,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":0,"scrollerMax":418,"page":0,"lastLinkInView":false},"atEnd":{"scroller":418,"scrollerMax":418,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":418,"scrollerMax":418,"page":0,"lastLinkInView":true}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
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
| rest | separator | height | 63px | 16px |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 0 | 23.5 |
| rest | separator | box.height | 63 | 16 |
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
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | inner | shown | no | yes |
| drawer | header | height | 104px | 106px |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | header | box.height | 104 | 106 |
| drawer | version | padding | 8px | 6px 8px |
| drawer | version | cursor | default | pointer |
| drawer | version | text-align | left | start |
| drawer | versionLogo | cursor | default | pointer |
| drawer | versionLogo | text-align | left | start |
| drawer | versionLogoIcon | cursor | default | pointer |
| drawer | versionLogoIcon | text-align | left | start |
| drawer | versionText | width | 104px | 94.1719px |
| drawer | versionText | cursor | default | pointer |
| drawer | versionText | text-align | left | start |
| drawer | versionText | box.width | 104 | 94.17 |
| drawer | versionTitle | width | 104px | 94.1719px |
| drawer | versionTitle | cursor | default | pointer |
| drawer | versionTitle | text-align | left | start |
| drawer | versionTitle | box.width | 104 | 94.17 |
| drawer | versionNumber | width | 104px | 94.1719px |
| drawer | versionNumber | cursor | default | pointer |
| drawer | versionNumber | text-align | left | start |
| drawer | versionNumber | box.width | 104 | 94.17 |
| drawer | versionChevron | margin | 0px 0px 0px 87px | 0px 0px 0px 96.8281px |
| drawer | versionChevron | cursor | default | pointer |
| drawer | versionChevron | text-align | left | start |
| drawer | searchForm | height | 32px | 34px |
| drawer | searchForm | font-size | 16px | 14px |
| drawer | searchForm | line-height | 24px | 20px |
| drawer | searchForm | box.height | 32 | 34 |
| drawer | searchGroup | height | 32px | 34px |
| drawer | searchGroup | font-size | 16px | 14px |
| drawer | searchGroup | line-height | 24px | 20px |
| drawer | searchGroup | box.height | 32 | 34 |
| drawer | searchContent | height | 32px | 34px |
| drawer | searchContent | box.height | 32 | 34 |
| drawer | searchInput | display | inline-block | block |
| drawer | searchInput | height | 32px | 34px |
| drawer | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawer | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| drawer | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-radius | 8px | 10px |
| drawer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawer | searchInput | box.height | 32 | 34 |
| drawer | searchIcon | top | 16px | 17px |
| drawer | searchIcon | box.y | 72 | 73 |
| drawer | content | height | 740px | 738px |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | box.y | 104 | 106 |
| drawer | content | box.height | 740 | 738 |
| drawer | collapsible | font-size | 16px | 14px |
| drawer | collapsible | line-height | 24px | 20px |
| drawer | collapsible | box.y | 104 | 106 |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | box.y | 104 | 106 |
| drawer | trigger | padding | 0px 8px | 1px 8px |
| drawer | trigger | gap | normal | 8px |
| drawer | trigger | cursor | default | pointer |
| drawer | trigger | text-align | center | start |
| drawer | trigger | box.y | 112 | 114 |
| drawer | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | center | start |
| drawer | chevron | box.y | 120 | 122 |
| drawer | panel | font-size | 16px | 14px |
| drawer | panel | line-height | 24px | 20px |
| drawer | panel | box.y | 144 | 146 |
| drawer | groupContent | box.y | 144 | 146 |
| drawer | menu | box.y | 144 | 146 |
| drawer | menuItem | box.y | 144 | 146 |
| drawer | link | padding | 8px | 6px 8px |
| drawer | link | text-align | left | start |
| drawer | link | box.y | 144 | 146 |
| drawer | activeLink | padding | 8px | 6px 8px |
| drawer | activeLink | text-align | left | start |
| drawer | activeLink | box.y | 296 | 298 |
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
| drawer | separator | height | 63px | 16px |
| drawer | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawer | separator | box.y | 0 | 23.5 |
| drawer | separator | box.height | 63 | 16 |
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
| drawer | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | menu | value | {"x":8,"y":60,"width":271,"height":106} | {"x":8,"y":60,"width":271,"height":94} |
| drawerVersionMenu | bottomFromTriggerBottom | value | 110 | 98 |
| drawerVersionMenu | roles | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=true","menuitemradio aria-checked=false","menuitemradio aria-checked=false"] |
| drawerVersionMenu | focus | value | div role=menu[dropdown-menu-content] "v1.0.1 v1.1.0-alpha v2.0.0-beta1" | div role=menu[dropdown-menu-content] "v1.0.1v1.1.0-alphav2.0.0-beta1" |
| drawerVersionMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "v1.0.1" | button role=menuitemradio[dropdown-menu-radio-item] "v1.0.1" |
| drawerVersionMenu | beforeEnter | value | div role=menuitem[dropdown-menu-item] "v1.1.0-alpha" | button role=menuitemradio[dropdown-menu-radio-item] "v1.1.0-alpha" |
| drawerVersionMenu | afterEnter | value | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\""} | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[sidebar-menu-button] \"Documentationv1.1.0-alpha\""} |
| drawerVersionMenu | afterPick | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=false","menuitemradio aria-checked=true","menuitemradio aria-checked=false"] |
| drawerVersionMenu | afterEscape | value | button[dropdown-menu-trigger] "Documentationv1.1.0-alpha" | button[sidebar-menu-button] "Documentationv1.1.0-alpha" |
| drawerVersionMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | inner | shown | no | yes |
| drawerVersionMenu | header | height | 104px | 106px |
| drawerVersionMenu | header | font-size | 16px | 14px |
| drawerVersionMenu | header | line-height | 24px | 20px |
| drawerVersionMenu | header | box.height | 104 | 106 |
| drawerVersionMenu | version | padding | 8px | 6px 8px |
| drawerVersionMenu | version | cursor | default | pointer |
| drawerVersionMenu | version | text-align | left | start |
| drawerVersionMenu | versionLogo | cursor | default | pointer |
| drawerVersionMenu | versionLogo | text-align | left | start |
| drawerVersionMenu | versionLogoIcon | cursor | default | pointer |
| drawerVersionMenu | versionLogoIcon | text-align | left | start |
| drawerVersionMenu | versionText | width | 104px | 94.1719px |
| drawerVersionMenu | versionText | cursor | default | pointer |
| drawerVersionMenu | versionText | text-align | left | start |
| drawerVersionMenu | versionText | box.width | 104 | 94.17 |
| drawerVersionMenu | versionTitle | width | 104px | 94.1719px |
| drawerVersionMenu | versionTitle | cursor | default | pointer |
| drawerVersionMenu | versionTitle | text-align | left | start |
| drawerVersionMenu | versionTitle | box.width | 104 | 94.17 |
| drawerVersionMenu | versionNumber | width | 104px | 94.1719px |
| drawerVersionMenu | versionNumber | cursor | default | pointer |
| drawerVersionMenu | versionNumber | text-align | left | start |
| drawerVersionMenu | versionNumber | box.width | 104 | 94.17 |
| drawerVersionMenu | versionChevron | margin | 0px 0px 0px 87px | 0px 0px 0px 96.8281px |
| drawerVersionMenu | versionChevron | cursor | default | pointer |
| drawerVersionMenu | versionChevron | text-align | left | start |
| drawerVersionMenu | searchForm | height | 32px | 34px |
| drawerVersionMenu | searchForm | font-size | 16px | 14px |
| drawerVersionMenu | searchForm | line-height | 24px | 20px |
| drawerVersionMenu | searchForm | box.height | 32 | 34 |
| drawerVersionMenu | searchGroup | height | 32px | 34px |
| drawerVersionMenu | searchGroup | font-size | 16px | 14px |
| drawerVersionMenu | searchGroup | line-height | 24px | 20px |
| drawerVersionMenu | searchGroup | box.height | 32 | 34 |
| drawerVersionMenu | searchContent | height | 32px | 34px |
| drawerVersionMenu | searchContent | box.height | 32 | 34 |
| drawerVersionMenu | searchInput | display | inline-block | block |
| drawerVersionMenu | searchInput | height | 32px | 34px |
| drawerVersionMenu | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawerVersionMenu | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| drawerVersionMenu | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-radius | 8px | 10px |
| drawerVersionMenu | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawerVersionMenu | searchInput | box.height | 32 | 34 |
| drawerVersionMenu | searchIcon | top | 16px | 17px |
| drawerVersionMenu | searchIcon | box.y | 72 | 73 |
| drawerVersionMenu | content | height | 740px | 738px |
| drawerVersionMenu | content | font-size | 16px | 14px |
| drawerVersionMenu | content | line-height | 24px | 20px |
| drawerVersionMenu | content | box.y | 104 | 106 |
| drawerVersionMenu | content | box.height | 740 | 738 |
| drawerVersionMenu | collapsible | font-size | 16px | 14px |
| drawerVersionMenu | collapsible | line-height | 24px | 20px |
| drawerVersionMenu | collapsible | box.y | 104 | 106 |
| drawerVersionMenu | group | font-size | 16px | 14px |
| drawerVersionMenu | group | line-height | 24px | 20px |
| drawerVersionMenu | group | box.y | 104 | 106 |
| drawerVersionMenu | trigger | padding | 0px 8px | 1px 8px |
| drawerVersionMenu | trigger | gap | normal | 8px |
| drawerVersionMenu | trigger | cursor | default | pointer |
| drawerVersionMenu | trigger | text-align | center | start |
| drawerVersionMenu | trigger | box.y | 112 | 114 |
| drawerVersionMenu | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawerVersionMenu | chevron | cursor | default | pointer |
| drawerVersionMenu | chevron | text-align | center | start |
| drawerVersionMenu | chevron | box.y | 120 | 122 |
| drawerVersionMenu | panel | font-size | 16px | 14px |
| drawerVersionMenu | panel | line-height | 24px | 20px |
| drawerVersionMenu | panel | box.y | 144 | 146 |
| drawerVersionMenu | groupContent | box.y | 144 | 146 |
| drawerVersionMenu | menu | box.y | 144 | 146 |
| drawerVersionMenu | menuItem | box.y | 144 | 146 |
| drawerVersionMenu | link | padding | 8px | 6px 8px |
| drawerVersionMenu | link | text-align | left | start |
| drawerVersionMenu | link | box.y | 144 | 146 |
| drawerVersionMenu | activeLink | padding | 8px | 6px 8px |
| drawerVersionMenu | activeLink | text-align | left | start |
| drawerVersionMenu | activeLink | box.y | 296 | 298 |
| drawerVersionMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | sidebarTrigger | padding | 0px | 4px 0px |
| drawerVersionMenu | sidebarTrigger | gap | 8px | normal |
| drawerVersionMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | cursor | default | pointer |
| drawerVersionMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | sidebarTriggerIcon | cursor | default | pointer |
| drawerVersionMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawerVersionMenu | separator | height | 63px | 16px |
| drawerVersionMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerVersionMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerVersionMenu | separator | box.y | 0 | 23.5 |
| drawerVersionMenu | separator | box.height | 63 | 16 |
| drawerVersionMenu | breadcrumb | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | breadcrumb | box.width | 90 | 87.17 |
| drawerVersionMenu | breadcrumbList | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumbList | box.width | 90 | 87.17 |
| drawerVersionMenu | breadcrumbItem | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumbItem | gap | 6px | 4px |
| drawerVersionMenu | breadcrumbItem | box.width | 90 | 87.17 |
| drawerVersionMenu | breadcrumbPage | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumbPage | box.width | 90 | 87.17 |
| drawerVersionMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | dropdown | display | block | flex |
| drawerVersionMenu | dropdown | height | 106px | 94px |
| drawerVersionMenu | dropdown | margin | 0px | 4px 5px 5px 0px |
| drawerVersionMenu | dropdown | font-size | 16px | 14px |
| drawerVersionMenu | dropdown | line-height | 24px | 20px |
| drawerVersionMenu | dropdown | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerVersionMenu | dropdown | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerVersionMenu | dropdown | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerVersionMenu | dropdown | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerVersionMenu | dropdown | border-radius | 8px | 10px |
| drawerVersionMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerVersionMenu | dropdown | position | static | fixed |
| drawerVersionMenu | dropdown | top | auto | 0px |
| drawerVersionMenu | dropdown | box.height | 106 | 94 |
| drawerVersionMenu | dropdownItem | height | 32px | 28px |
| drawerVersionMenu | dropdownItem | padding | 6px 8px | 4px 32px 4px 6px |
| drawerVersionMenu | dropdownItem | gap | 8px | 6px |
| drawerVersionMenu | dropdownItem | border-radius | 6px | 8px |
| drawerVersionMenu | dropdownItem | box.y | 65 | 93 |
| drawerVersionMenu | dropdownItem | box.height | 32 | 28 |
| drawerVersionMenu | dropdownChosen | height | 32px | 28px |
| drawerVersionMenu | dropdownChosen | padding | 6px 8px | 4px 32px 4px 6px |
| drawerVersionMenu | dropdownChosen | gap | 8px | 6px |
| drawerVersionMenu | dropdownChosen | border-radius | 6px | 8px |
| drawerVersionMenu | dropdownChosen | box.height | 32 | 28 |
| drawerVersionMenu | dropdownCheck | margin | 0px 0px 0px 186px | 0px |
| drawerVersionMenu | dropdownCheck | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| drawerVersionMenu | dropdownCheck | box.y | 73 | 71 |

## gallery-desktop-light

Focus order by name differs. shadcn: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Toggle Sidebar → Build Your Application → leaves the frame for div role=separator[resizable-handle]. RemixCN: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Toggle Sidebar → Build Your Application → Width of the Sidebar 02 preview.

Collapsed focus order by name differs. shadcn: Documentationv1.1.0-alpha → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Toggle Sidebar → Build Your Application → leaves the frame for div role=separator[resizable-handle]. RemixCN: Toggle Sidebar → Build Your Application → Width of the Sidebar 02 preview.

Motion, sectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, versionMenuMotion:

- shadcn: ["div role=menu[dropdown-menu-content] \"v1.0.1 v1.1.0-alpha v2.0.0-beta1\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["a[sidebar-menu-button] \"Installation\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","a[sidebar-menu-button] \"Installation\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"v1.0.1v1.1.0-alphav2.0.0-beta1\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Documentationv1.1.0-alphaSearchGetting S\": CSSTransition left 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition right 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 68.61662762631376ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 68.61662762631376ms cubic-bezier(0.4, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 138.05936287332443ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Documentationv1.0.1v1.0.1v1.1.0-alphav2.\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Documentationv1.0.1v1.0.1v1.1.0-alphav2.\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Getting Started\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Build Your Application\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"API Reference\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Architecture\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Community\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 68.60085536364025ms cubic-bezier(0, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, sections, linkHover, keyboardStart, pointer, keyboardEnter, keyboardSpace, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | links | value | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","next.config.js Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Next.js Compiler","Supported Browsers","Turbopack","Contribution Guide"] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Contribution Guide"] |
| behavior | searchPlaceholder | value | Search the docs... | Search the docs… |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","leaves the frame for div role=separator[resizable-handle]"] | ["button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","button[collapsible-trigger] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[collapsible-trigger] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[collapsible-trigger] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"Configuration Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[collapsible-trigger] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Bundler\"","button[collapsible-trigger] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","leaves the frame for div role=separator[resizable-handle] \"Width of the Sidebar 02 preview\""] |
| behavior | hover | value | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"default"} | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"pointer"} |
| behavior | search | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(161, 161, 161)","background-color":"rgb(255, 255, 255)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)"} |
| behavior | pointerFocus | value | button[sidebar-group-label] "Getting Started" | button[collapsible-trigger] "Getting Started" |
| behavior | triggerFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | scrolled | value | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":0,"scrollerMax":330,"page":0,"lastLinkInView":false,"galleryPage":1618},"atEnd":{"scroller":330,"scrollerMax":330,"page":240,"lastLinkInView":true,"galleryPage":1618},"afterExtraTurn":{"scroller":330,"scrollerMax":330,"page":480,"lastLinkInView":true,"galleryPage":1618}} | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":0,"scrollerMax":330,"page":0,"lastLinkInView":false,"galleryPage":1613},"atEnd":{"scroller":330,"scrollerMax":330,"page":240,"lastLinkInView":true,"galleryPage":1613},"afterExtraTurn":{"scroller":330,"scrollerMax":330,"page":480,"lastLinkInView":true,"galleryPage":1613}} |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | version | padding | 8px | 6px 8px |
| rest | version | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | version | cursor | default | pointer |
| rest | version | text-align | left | start |
| rest | versionLogo | cursor | default | pointer |
| rest | versionLogo | text-align | left | start |
| rest | versionLogoIcon | cursor | default | pointer |
| rest | versionLogoIcon | text-align | left | start |
| rest | versionText | width | 104px | 94.1719px |
| rest | versionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | versionText | cursor | default | pointer |
| rest | versionText | text-align | left | start |
| rest | versionText | box.width | 104 | 94.17 |
| rest | versionTitle | width | 104px | 94.1719px |
| rest | versionTitle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | versionTitle | cursor | default | pointer |
| rest | versionTitle | text-align | left | start |
| rest | versionTitle | box.width | 104 | 94.17 |
| rest | versionNumber | width | 104px | 94.1719px |
| rest | versionNumber | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | versionNumber | cursor | default | pointer |
| rest | versionNumber | text-align | left | start |
| rest | versionNumber | box.width | 104 | 94.17 |
| rest | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| rest | versionChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | versionChevron | cursor | default | pointer |
| rest | versionChevron | text-align | left | start |
| rest | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchInput | display | inline-block | block |
| rest | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| rest | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| rest | searchInput | border-radius | 8px | 10px |
| rest | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| rest | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | trigger | padding | 0px 8px | 1px 8px |
| rest | trigger | gap | normal | 8px |
| rest | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | trigger | cursor | default | pointer |
| rest | trigger | text-align | center | start |
| rest | chevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| rest | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | chevron | cursor | default | pointer |
| rest | chevron | text-align | center | start |
| rest | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | link | padding | 8px | 6px 8px |
| rest | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | link | text-align | left | start |
| rest | activeLink | padding | 8px | 6px 8px |
| rest | activeLink | text-align | left | start |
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
| rest | separator | height | 63px | 16px |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 0 | 23.5 |
| rest | separator | box.height | 63 | 16 |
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
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | wrapper | box.y | 0 | -480 |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | box.y | 0 | -480 |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | version | padding | 8px | 6px 8px |
| collapsed | version | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | version | cursor | default | pointer |
| collapsed | version | text-align | left | start |
| collapsed | versionLogo | cursor | default | pointer |
| collapsed | versionLogo | text-align | left | start |
| collapsed | versionLogoIcon | cursor | default | pointer |
| collapsed | versionLogoIcon | text-align | left | start |
| collapsed | versionText | width | 104px | 94.1719px |
| collapsed | versionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | versionText | cursor | default | pointer |
| collapsed | versionText | text-align | left | start |
| collapsed | versionText | box.width | 104 | 94.17 |
| collapsed | versionTitle | width | 104px | 94.1719px |
| collapsed | versionTitle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | versionTitle | cursor | default | pointer |
| collapsed | versionTitle | text-align | left | start |
| collapsed | versionTitle | box.width | 104 | 94.17 |
| collapsed | versionNumber | width | 104px | 94.1719px |
| collapsed | versionNumber | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | versionNumber | cursor | default | pointer |
| collapsed | versionNumber | text-align | left | start |
| collapsed | versionNumber | box.width | 104 | 94.17 |
| collapsed | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| collapsed | versionChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | versionChevron | cursor | default | pointer |
| collapsed | versionChevron | text-align | left | start |
| collapsed | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchInput | display | inline-block | block |
| collapsed | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| collapsed | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-radius | 8px | 10px |
| collapsed | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| collapsed | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | trigger | padding | 0px 8px | 1px 8px |
| collapsed | trigger | gap | normal | 8px |
| collapsed | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | trigger | cursor | default | pointer |
| collapsed | trigger | text-align | center | start |
| collapsed | chevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| collapsed | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | chevron | cursor | default | pointer |
| collapsed | chevron | text-align | center | start |
| collapsed | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | link | padding | 8px | 6px 8px |
| collapsed | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | link | text-align | left | start |
| collapsed | activeLink | padding | 8px | 6px 8px |
| collapsed | activeLink | text-align | left | start |
| collapsed | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inset | box.y | 0 | -480 |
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
| collapsed | separator | height | 63px | 16px |
| collapsed | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsed | separator | box.y | 0 | 23.5 |
| collapsed | separator | box.height | 63 | 16 |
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
| collapsed | body | box.y | 64 | -416 |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | box.y | 80 | -400 |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","leaves the frame for div role=separator[resizable-handle]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","leaves the frame for div role=separator[resizable-handle] \"Width of the Sidebar 02 preview\""] |
| pointer | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | version | padding | 8px | 6px 8px |
| pointer | version | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | version | cursor | default | pointer |
| pointer | version | text-align | left | start |
| pointer | versionLogo | cursor | default | pointer |
| pointer | versionLogo | text-align | left | start |
| pointer | versionLogoIcon | cursor | default | pointer |
| pointer | versionLogoIcon | text-align | left | start |
| pointer | versionText | width | 104px | 94.1719px |
| pointer | versionText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | versionText | cursor | default | pointer |
| pointer | versionText | text-align | left | start |
| pointer | versionText | box.width | 104 | 94.17 |
| pointer | versionTitle | width | 104px | 94.1719px |
| pointer | versionTitle | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | versionTitle | cursor | default | pointer |
| pointer | versionTitle | text-align | left | start |
| pointer | versionTitle | box.width | 104 | 94.17 |
| pointer | versionNumber | width | 104px | 94.1719px |
| pointer | versionNumber | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | versionNumber | cursor | default | pointer |
| pointer | versionNumber | text-align | left | start |
| pointer | versionNumber | box.width | 104 | 94.17 |
| pointer | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| pointer | versionChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | versionChevron | cursor | default | pointer |
| pointer | versionChevron | text-align | left | start |
| pointer | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | searchInput | display | inline-block | block |
| pointer | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| pointer | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| pointer | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| pointer | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| pointer | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| pointer | searchInput | border-radius | 8px | 10px |
| pointer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| pointer | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | trigger | padding | 0px 8px | 1px 8px |
| pointer | trigger | gap | normal | 8px |
| pointer | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | trigger | cursor | default | pointer |
| pointer | trigger | text-align | center | start |
| pointer | closedTrigger | padding | 0px 8px | 1px 8px |
| pointer | closedTrigger | gap | normal | 8px |
| pointer | closedTrigger | cursor | default | pointer |
| pointer | closedTrigger | text-align | center | start |
| pointer | chevron | margin | 0px 0px 0px 110px | 0px 0px 0px 107.938px |
| pointer | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | chevron | cursor | default | pointer |
| pointer | chevron | text-align | center | start |
| pointer | closedChevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| pointer | closedChevron | cursor | default | pointer |
| pointer | closedChevron | text-align | center | start |
| pointer | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | link | padding | 8px | 6px 8px |
| pointer | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | link | text-align | left | start |
| pointer | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | sidebarTrigger | padding | 0px | 4px 0px |
| pointer | sidebarTrigger | gap | 8px | normal |
| pointer | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | cursor | default | pointer |
| pointer | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | sidebarTriggerIcon | cursor | default | pointer |
| pointer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| pointer | separator | height | 63px | 16px |
| pointer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| pointer | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| pointer | separator | box.y | 0 | 23.5 |
| pointer | separator | box.height | 63 | 16 |
| pointer | breadcrumb | width | 263px | 247.844px |
| pointer | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | breadcrumb | box.width | 263 | 247.84 |
| pointer | breadcrumbList | width | 263px | 247.844px |
| pointer | breadcrumbList | gap | 10px | 6px |
| pointer | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | breadcrumbList | box.width | 263 | 247.84 |
| pointer | breadcrumbItem | display | block | flex |
| pointer | breadcrumbItem | width | 139px | 134.672px |
| pointer | breadcrumbItem | gap | 6px | 4px |
| pointer | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | breadcrumbItem | box.width | 139 | 134.67 |
| pointer | breadcrumbLink | display | inline | block |
| pointer | breadcrumbLink | width | auto | 134.672px |
| pointer | breadcrumbLink | height | auto | 20px |
| pointer | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | breadcrumbLink | box.y | 22.5 | 21.5 |
| pointer | breadcrumbLink | box.width | 139 | 134.67 |
| pointer | breadcrumbLink | box.height | 18 | 20 |
| pointer | breadcrumbSeparator | display | block | flex |
| pointer | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | breadcrumbSeparator | box.x | 470 | 461.67 |
| pointer | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| pointer | breadcrumbPage | width | 90px | 87.1719px |
| pointer | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | breadcrumbPage | box.x | 494 | 481.67 |
| pointer | breadcrumbPage | box.width | 90 | 87.17 |
| pointer | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | menu | value | {"x":8,"y":60,"width":239,"height":106} | {"x":8,"y":60,"width":239,"height":94} |
| versionMenu | bottomFromTriggerBottom | value | 110 | 98 |
| versionMenu | roles | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=true","menuitemradio aria-checked=false","menuitemradio aria-checked=false"] |
| versionMenu | focus | value | div role=menu[dropdown-menu-content] "v1.0.1 v1.1.0-alpha v2.0.0-beta1" | div role=menu[dropdown-menu-content] "v1.0.1v1.1.0-alphav2.0.0-beta1" |
| versionMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "v1.0.1" | button role=menuitemradio[dropdown-menu-radio-item] "v1.0.1" |
| versionMenu | beforeEnter | value | div role=menuitem[dropdown-menu-item] "v1.1.0-alpha" | button role=menuitemradio[dropdown-menu-radio-item] "v1.1.0-alpha" |
| versionMenu | afterEnter | value | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\""} | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[sidebar-menu-button] \"Documentationv1.1.0-alpha\""} |
| versionMenu | afterPick | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=false","menuitemradio aria-checked=true","menuitemradio aria-checked=false"] |
| versionMenu | afterEscape | value | button[dropdown-menu-trigger] "Documentationv1.1.0-alpha" | button[sidebar-menu-button] "Documentationv1.1.0-alpha" |
| versionMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | version | padding | 8px | 6px 8px |
| versionMenu | version | cursor | default | pointer |
| versionMenu | version | text-align | left | start |
| versionMenu | versionLogo | cursor | default | pointer |
| versionMenu | versionLogo | text-align | left | start |
| versionMenu | versionLogoIcon | cursor | default | pointer |
| versionMenu | versionLogoIcon | text-align | left | start |
| versionMenu | versionText | width | 104px | 94.1719px |
| versionMenu | versionText | cursor | default | pointer |
| versionMenu | versionText | text-align | left | start |
| versionMenu | versionText | box.width | 104 | 94.17 |
| versionMenu | versionTitle | width | 104px | 94.1719px |
| versionMenu | versionTitle | cursor | default | pointer |
| versionMenu | versionTitle | text-align | left | start |
| versionMenu | versionTitle | box.width | 104 | 94.17 |
| versionMenu | versionNumber | width | 104px | 94.1719px |
| versionMenu | versionNumber | cursor | default | pointer |
| versionMenu | versionNumber | text-align | left | start |
| versionMenu | versionNumber | box.width | 104 | 94.17 |
| versionMenu | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| versionMenu | versionChevron | cursor | default | pointer |
| versionMenu | versionChevron | text-align | left | start |
| versionMenu | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | searchInput | display | inline-block | block |
| versionMenu | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| versionMenu | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| versionMenu | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| versionMenu | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| versionMenu | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| versionMenu | searchInput | border-radius | 8px | 10px |
| versionMenu | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| versionMenu | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | trigger | padding | 0px 8px | 1px 8px |
| versionMenu | trigger | gap | normal | 8px |
| versionMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | trigger | cursor | default | pointer |
| versionMenu | trigger | text-align | center | start |
| versionMenu | chevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| versionMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | chevron | cursor | default | pointer |
| versionMenu | chevron | text-align | center | start |
| versionMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | link | padding | 8px | 6px 8px |
| versionMenu | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | link | text-align | left | start |
| versionMenu | activeLink | padding | 8px | 6px 8px |
| versionMenu | activeLink | text-align | left | start |
| versionMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | sidebarTrigger | padding | 0px | 4px 0px |
| versionMenu | sidebarTrigger | gap | 8px | normal |
| versionMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | cursor | default | pointer |
| versionMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | sidebarTriggerIcon | cursor | default | pointer |
| versionMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| versionMenu | separator | height | 63px | 16px |
| versionMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| versionMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| versionMenu | separator | box.y | 0 | 23.5 |
| versionMenu | separator | box.height | 63 | 16 |
| versionMenu | breadcrumb | width | 263px | 247.844px |
| versionMenu | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | breadcrumb | box.width | 263 | 247.84 |
| versionMenu | breadcrumbList | width | 263px | 247.844px |
| versionMenu | breadcrumbList | gap | 10px | 6px |
| versionMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| versionMenu | breadcrumbList | box.width | 263 | 247.84 |
| versionMenu | breadcrumbItem | display | block | flex |
| versionMenu | breadcrumbItem | width | 139px | 134.672px |
| versionMenu | breadcrumbItem | gap | 6px | 4px |
| versionMenu | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| versionMenu | breadcrumbItem | box.width | 139 | 134.67 |
| versionMenu | breadcrumbLink | display | inline | block |
| versionMenu | breadcrumbLink | width | auto | 134.672px |
| versionMenu | breadcrumbLink | height | auto | 20px |
| versionMenu | breadcrumbLink | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| versionMenu | breadcrumbLink | box.y | 22.5 | 21.5 |
| versionMenu | breadcrumbLink | box.width | 139 | 134.67 |
| versionMenu | breadcrumbLink | box.height | 18 | 20 |
| versionMenu | breadcrumbSeparator | display | block | flex |
| versionMenu | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| versionMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| versionMenu | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| versionMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| versionMenu | breadcrumbPage | width | 90px | 87.1719px |
| versionMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | breadcrumbPage | box.x | 494 | 481.67 |
| versionMenu | breadcrumbPage | box.width | 90 | 87.17 |
| versionMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | dropdown | display | block | flex |
| versionMenu | dropdown | height | 106px | 94px |
| versionMenu | dropdown | margin | 0px | 4px 5px 5px 0px |
| versionMenu | dropdown | font-size | 16px | 14px |
| versionMenu | dropdown | line-height | 24px | 20px |
| versionMenu | dropdown | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | dropdown | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| versionMenu | dropdown | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| versionMenu | dropdown | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| versionMenu | dropdown | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| versionMenu | dropdown | border-radius | 8px | 10px |
| versionMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| versionMenu | dropdown | position | static | fixed |
| versionMenu | dropdown | top | auto | 0px |
| versionMenu | dropdown | box.height | 106 | 94 |
| versionMenu | dropdownItem | height | 32px | 28px |
| versionMenu | dropdownItem | padding | 6px 8px | 4px 32px 4px 6px |
| versionMenu | dropdownItem | gap | 8px | 6px |
| versionMenu | dropdownItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | dropdownItem | border-radius | 6px | 8px |
| versionMenu | dropdownItem | box.y | 65 | 93 |
| versionMenu | dropdownItem | box.height | 32 | 28 |
| versionMenu | dropdownChosen | height | 32px | 28px |
| versionMenu | dropdownChosen | padding | 6px 8px | 4px 32px 4px 6px |
| versionMenu | dropdownChosen | gap | 8px | 6px |
| versionMenu | dropdownChosen | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | dropdownChosen | border-radius | 6px | 8px |
| versionMenu | dropdownChosen | box.height | 32 | 28 |
| versionMenu | dropdownCheck | margin | 0px 0px 0px 154px | 0px |
| versionMenu | dropdownCheck | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| versionMenu | dropdownCheck | box.y | 73 | 71 |

## gallery-desktop-dark

Focus order by name differs. shadcn: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Toggle Sidebar → Build Your Application → leaves the frame for div role=separator[resizable-handle]. RemixCN: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Toggle Sidebar → Build Your Application → Width of the Sidebar 02 preview.

Collapsed focus order by name differs. shadcn: Documentationv1.1.0-alpha → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Toggle Sidebar → Build Your Application → leaves the frame for div role=separator[resizable-handle]. RemixCN: Toggle Sidebar → Build Your Application → Width of the Sidebar 02 preview.

Motion, sectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, versionMenuMotion:

- shadcn: ["div role=menu[dropdown-menu-content] \"v1.0.1 v1.1.0-alpha v2.0.0-beta1\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["a[sidebar-menu-button] \"Installation\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"v1.0.1v1.1.0-alphav2.0.0-beta1\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Documentationv1.1.0-alphaSearchGetting S\": CSSTransition left 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition right 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 26.288691207635623ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 26.288691207635623ms cubic-bezier(0.4, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 145.32909124997826ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"Documentationv1.1.0-alphav1.0.1v1.1.0-al\": CSSTransition translate 200ms linear","div[sidebar-inner] \"Documentationv1.1.0-alphav1.0.1v1.1.0-al\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Getting Started\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Build Your Application\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"API Reference\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Architecture\": CSSTransition visibility 200ms linear","button[collapsible-trigger] \"Community\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 68.40074934484869ms cubic-bezier(0, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","a[breadcrumb-link] \"Build Your Application\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, sections, linkHover, keyboardStart, pointer, keyboardEnter, keyboardSpace, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | links | value | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","next.config.js Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Next.js Compiler","Supported Browsers","Turbopack","Contribution Guide"] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Contribution Guide"] |
| behavior | searchPlaceholder | value | Search the docs... | Search the docs… |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","leaves the frame for div role=separator[resizable-handle]"] | ["button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","button[collapsible-trigger] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[collapsible-trigger] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[collapsible-trigger] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"Configuration Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[collapsible-trigger] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Bundler\"","button[collapsible-trigger] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","leaves the frame for div role=separator[resizable-handle] \"Width of the Sidebar 02 preview\""] |
| behavior | hover | value | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"default"} | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"pointer"} |
| behavior | search | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgba(255, 255, 255, 0.04)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)"} |
| behavior | pointerFocus | value | button[sidebar-group-label] "Getting Started" | button[collapsible-trigger] "Getting Started" |
| behavior | triggerFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | scrolled | value | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":0,"scrollerMax":330,"page":0,"lastLinkInView":false,"galleryPage":1618},"atEnd":{"scroller":330,"scrollerMax":330,"page":240,"lastLinkInView":true,"galleryPage":1618},"afterExtraTurn":{"scroller":330,"scrollerMax":330,"page":480,"lastLinkInView":true,"galleryPage":1618}} | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":0,"scrollerMax":330,"page":0,"lastLinkInView":false,"galleryPage":1613},"atEnd":{"scroller":330,"scrollerMax":330,"page":240,"lastLinkInView":true,"galleryPage":1613},"afterExtraTurn":{"scroller":330,"scrollerMax":330,"page":480,"lastLinkInView":true,"galleryPage":1613}} |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | version | padding | 8px | 6px 8px |
| rest | version | cursor | default | pointer |
| rest | version | text-align | left | start |
| rest | versionLogo | cursor | default | pointer |
| rest | versionLogo | text-align | left | start |
| rest | versionLogoIcon | cursor | default | pointer |
| rest | versionLogoIcon | text-align | left | start |
| rest | versionText | width | 104px | 94.1719px |
| rest | versionText | cursor | default | pointer |
| rest | versionText | text-align | left | start |
| rest | versionText | box.width | 104 | 94.17 |
| rest | versionTitle | width | 104px | 94.1719px |
| rest | versionTitle | cursor | default | pointer |
| rest | versionTitle | text-align | left | start |
| rest | versionTitle | box.width | 104 | 94.17 |
| rest | versionNumber | width | 104px | 94.1719px |
| rest | versionNumber | cursor | default | pointer |
| rest | versionNumber | text-align | left | start |
| rest | versionNumber | box.width | 104 | 94.17 |
| rest | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| rest | versionChevron | cursor | default | pointer |
| rest | versionChevron | text-align | left | start |
| rest | searchInput | display | inline-block | block |
| rest | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| rest | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| rest | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| rest | searchInput | border-radius | 8px | 10px |
| rest | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| rest | trigger | padding | 0px 8px | 1px 8px |
| rest | trigger | gap | normal | 8px |
| rest | trigger | cursor | default | pointer |
| rest | trigger | text-align | center | start |
| rest | chevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| rest | chevron | cursor | default | pointer |
| rest | chevron | text-align | center | start |
| rest | link | padding | 8px | 6px 8px |
| rest | link | text-align | left | start |
| rest | activeLink | padding | 8px | 6px 8px |
| rest | activeLink | text-align | left | start |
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
| rest | separator | height | 63px | 16px |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 0 | 23.5 |
| rest | separator | box.height | 63 | 16 |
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
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | wrapper | box.y | 0 | -480 |
| collapsed | gap | box.y | 0 | -480 |
| collapsed | version | padding | 8px | 6px 8px |
| collapsed | version | cursor | default | pointer |
| collapsed | version | text-align | left | start |
| collapsed | versionLogo | cursor | default | pointer |
| collapsed | versionLogo | text-align | left | start |
| collapsed | versionLogoIcon | cursor | default | pointer |
| collapsed | versionLogoIcon | text-align | left | start |
| collapsed | versionText | width | 104px | 94.1719px |
| collapsed | versionText | cursor | default | pointer |
| collapsed | versionText | text-align | left | start |
| collapsed | versionText | box.width | 104 | 94.17 |
| collapsed | versionTitle | width | 104px | 94.1719px |
| collapsed | versionTitle | cursor | default | pointer |
| collapsed | versionTitle | text-align | left | start |
| collapsed | versionTitle | box.width | 104 | 94.17 |
| collapsed | versionNumber | width | 104px | 94.1719px |
| collapsed | versionNumber | cursor | default | pointer |
| collapsed | versionNumber | text-align | left | start |
| collapsed | versionNumber | box.width | 104 | 94.17 |
| collapsed | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| collapsed | versionChevron | cursor | default | pointer |
| collapsed | versionChevron | text-align | left | start |
| collapsed | searchInput | display | inline-block | block |
| collapsed | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| collapsed | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| collapsed | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-radius | 8px | 10px |
| collapsed | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| collapsed | trigger | padding | 0px 8px | 1px 8px |
| collapsed | trigger | gap | normal | 8px |
| collapsed | trigger | cursor | default | pointer |
| collapsed | trigger | text-align | center | start |
| collapsed | chevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| collapsed | chevron | cursor | default | pointer |
| collapsed | chevron | text-align | center | start |
| collapsed | link | padding | 8px | 6px 8px |
| collapsed | link | text-align | left | start |
| collapsed | activeLink | padding | 8px | 6px 8px |
| collapsed | activeLink | text-align | left | start |
| collapsed | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | inset | box.y | 0 | -480 |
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
| collapsed | separator | height | 63px | 16px |
| collapsed | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsed | separator | box.y | 0 | 23.5 |
| collapsed | separator | box.height | 63 | 16 |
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
| collapsed | body | box.y | 64 | -416 |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | box.y | 80 | -400 |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","leaves the frame for div role=separator[resizable-handle]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","leaves the frame for div role=separator[resizable-handle] \"Width of the Sidebar 02 preview\""] |
| pointer | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | version | padding | 8px | 6px 8px |
| pointer | version | cursor | default | pointer |
| pointer | version | text-align | left | start |
| pointer | versionLogo | cursor | default | pointer |
| pointer | versionLogo | text-align | left | start |
| pointer | versionLogoIcon | cursor | default | pointer |
| pointer | versionLogoIcon | text-align | left | start |
| pointer | versionText | width | 104px | 94.1719px |
| pointer | versionText | cursor | default | pointer |
| pointer | versionText | text-align | left | start |
| pointer | versionText | box.width | 104 | 94.17 |
| pointer | versionTitle | width | 104px | 94.1719px |
| pointer | versionTitle | cursor | default | pointer |
| pointer | versionTitle | text-align | left | start |
| pointer | versionTitle | box.width | 104 | 94.17 |
| pointer | versionNumber | width | 104px | 94.1719px |
| pointer | versionNumber | cursor | default | pointer |
| pointer | versionNumber | text-align | left | start |
| pointer | versionNumber | box.width | 104 | 94.17 |
| pointer | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| pointer | versionChevron | cursor | default | pointer |
| pointer | versionChevron | text-align | left | start |
| pointer | searchInput | display | inline-block | block |
| pointer | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| pointer | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| pointer | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| pointer | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| pointer | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| pointer | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| pointer | searchInput | border-radius | 8px | 10px |
| pointer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| pointer | trigger | padding | 0px 8px | 1px 8px |
| pointer | trigger | gap | normal | 8px |
| pointer | trigger | cursor | default | pointer |
| pointer | trigger | text-align | center | start |
| pointer | closedTrigger | padding | 0px 8px | 1px 8px |
| pointer | closedTrigger | gap | normal | 8px |
| pointer | closedTrigger | cursor | default | pointer |
| pointer | closedTrigger | text-align | center | start |
| pointer | chevron | margin | 0px 0px 0px 110px | 0px 0px 0px 107.938px |
| pointer | chevron | cursor | default | pointer |
| pointer | chevron | text-align | center | start |
| pointer | closedChevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| pointer | closedChevron | cursor | default | pointer |
| pointer | closedChevron | text-align | center | start |
| pointer | link | padding | 8px | 6px 8px |
| pointer | link | text-align | left | start |
| pointer | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | sidebarTrigger | padding | 0px | 4px 0px |
| pointer | sidebarTrigger | gap | 8px | normal |
| pointer | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | cursor | default | pointer |
| pointer | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | sidebarTriggerIcon | cursor | default | pointer |
| pointer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| pointer | separator | height | 63px | 16px |
| pointer | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| pointer | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| pointer | separator | box.y | 0 | 23.5 |
| pointer | separator | box.height | 63 | 16 |
| pointer | breadcrumb | width | 263px | 247.844px |
| pointer | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | breadcrumb | box.width | 263 | 247.84 |
| pointer | breadcrumbList | width | 263px | 247.844px |
| pointer | breadcrumbList | gap | 10px | 6px |
| pointer | breadcrumbList | box.width | 263 | 247.84 |
| pointer | breadcrumbItem | display | block | flex |
| pointer | breadcrumbItem | width | 139px | 134.672px |
| pointer | breadcrumbItem | gap | 6px | 4px |
| pointer | breadcrumbItem | box.width | 139 | 134.67 |
| pointer | breadcrumbLink | display | inline | block |
| pointer | breadcrumbLink | width | auto | 134.672px |
| pointer | breadcrumbLink | height | auto | 20px |
| pointer | breadcrumbLink | box.y | 22.5 | 21.5 |
| pointer | breadcrumbLink | box.width | 139 | 134.67 |
| pointer | breadcrumbLink | box.height | 18 | 20 |
| pointer | breadcrumbSeparator | display | block | flex |
| pointer | breadcrumbSeparator | box.x | 470 | 461.67 |
| pointer | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| pointer | breadcrumbPage | width | 90px | 87.1719px |
| pointer | breadcrumbPage | box.x | 494 | 481.67 |
| pointer | breadcrumbPage | box.width | 90 | 87.17 |
| pointer | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | menu | value | {"x":8,"y":60,"width":239,"height":106} | {"x":8,"y":60,"width":239,"height":94} |
| versionMenu | bottomFromTriggerBottom | value | 110 | 98 |
| versionMenu | roles | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=true","menuitemradio aria-checked=false","menuitemradio aria-checked=false"] |
| versionMenu | focus | value | div role=menu[dropdown-menu-content] "v1.0.1 v1.1.0-alpha v2.0.0-beta1" | div role=menu[dropdown-menu-content] "v1.0.1v1.1.0-alphav2.0.0-beta1" |
| versionMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "v1.0.1" | button role=menuitemradio[dropdown-menu-radio-item] "v1.0.1" |
| versionMenu | beforeEnter | value | div role=menuitem[dropdown-menu-item] "v1.1.0-alpha" | button role=menuitemradio[dropdown-menu-radio-item] "v1.1.0-alpha" |
| versionMenu | afterEnter | value | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\""} | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[sidebar-menu-button] \"Documentationv1.1.0-alpha\""} |
| versionMenu | afterPick | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=false","menuitemradio aria-checked=true","menuitemradio aria-checked=false"] |
| versionMenu | afterEscape | value | button[dropdown-menu-trigger] "Documentationv1.1.0-alpha" | button[sidebar-menu-button] "Documentationv1.1.0-alpha" |
| versionMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | version | padding | 8px | 6px 8px |
| versionMenu | version | cursor | default | pointer |
| versionMenu | version | text-align | left | start |
| versionMenu | versionLogo | cursor | default | pointer |
| versionMenu | versionLogo | text-align | left | start |
| versionMenu | versionLogoIcon | cursor | default | pointer |
| versionMenu | versionLogoIcon | text-align | left | start |
| versionMenu | versionText | width | 104px | 94.1719px |
| versionMenu | versionText | cursor | default | pointer |
| versionMenu | versionText | text-align | left | start |
| versionMenu | versionText | box.width | 104 | 94.17 |
| versionMenu | versionTitle | width | 104px | 94.1719px |
| versionMenu | versionTitle | cursor | default | pointer |
| versionMenu | versionTitle | text-align | left | start |
| versionMenu | versionTitle | box.width | 104 | 94.17 |
| versionMenu | versionNumber | width | 104px | 94.1719px |
| versionMenu | versionNumber | cursor | default | pointer |
| versionMenu | versionNumber | text-align | left | start |
| versionMenu | versionNumber | box.width | 104 | 94.17 |
| versionMenu | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| versionMenu | versionChevron | cursor | default | pointer |
| versionMenu | versionChevron | text-align | left | start |
| versionMenu | searchInput | display | inline-block | block |
| versionMenu | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| versionMenu | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| versionMenu | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| versionMenu | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| versionMenu | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| versionMenu | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| versionMenu | searchInput | border-radius | 8px | 10px |
| versionMenu | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| versionMenu | trigger | padding | 0px 8px | 1px 8px |
| versionMenu | trigger | gap | normal | 8px |
| versionMenu | trigger | cursor | default | pointer |
| versionMenu | trigger | text-align | center | start |
| versionMenu | chevron | margin | 0px 0px 0px 101px | 0px 0px 0px 104.828px |
| versionMenu | chevron | cursor | default | pointer |
| versionMenu | chevron | text-align | center | start |
| versionMenu | link | padding | 8px | 6px 8px |
| versionMenu | link | text-align | left | start |
| versionMenu | activeLink | padding | 8px | 6px 8px |
| versionMenu | activeLink | text-align | left | start |
| versionMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | sidebarTrigger | padding | 0px | 4px 0px |
| versionMenu | sidebarTrigger | gap | 8px | normal |
| versionMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| versionMenu | sidebarTrigger | cursor | default | pointer |
| versionMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | sidebarTriggerIcon | cursor | default | pointer |
| versionMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| versionMenu | separator | height | 63px | 16px |
| versionMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| versionMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| versionMenu | separator | box.y | 0 | 23.5 |
| versionMenu | separator | box.height | 63 | 16 |
| versionMenu | breadcrumb | width | 263px | 247.844px |
| versionMenu | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | breadcrumb | box.width | 263 | 247.84 |
| versionMenu | breadcrumbList | width | 263px | 247.844px |
| versionMenu | breadcrumbList | gap | 10px | 6px |
| versionMenu | breadcrumbList | box.width | 263 | 247.84 |
| versionMenu | breadcrumbItem | display | block | flex |
| versionMenu | breadcrumbItem | width | 139px | 134.672px |
| versionMenu | breadcrumbItem | gap | 6px | 4px |
| versionMenu | breadcrumbItem | box.width | 139 | 134.67 |
| versionMenu | breadcrumbLink | display | inline | block |
| versionMenu | breadcrumbLink | width | auto | 134.672px |
| versionMenu | breadcrumbLink | height | auto | 20px |
| versionMenu | breadcrumbLink | box.y | 22.5 | 21.5 |
| versionMenu | breadcrumbLink | box.width | 139 | 134.67 |
| versionMenu | breadcrumbLink | box.height | 18 | 20 |
| versionMenu | breadcrumbSeparator | display | block | flex |
| versionMenu | breadcrumbSeparator | box.x | 470 | 461.67 |
| versionMenu | breadcrumbSeparatorIcon | box.x | 470 | 461.67 |
| versionMenu | breadcrumbPage | width | 90px | 87.1719px |
| versionMenu | breadcrumbPage | box.x | 494 | 481.67 |
| versionMenu | breadcrumbPage | box.width | 90 | 87.17 |
| versionMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | dropdown | display | block | flex |
| versionMenu | dropdown | height | 106px | 94px |
| versionMenu | dropdown | margin | 0px | 4px 5px 5px 0px |
| versionMenu | dropdown | font-size | 16px | 14px |
| versionMenu | dropdown | line-height | 24px | 20px |
| versionMenu | dropdown | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| versionMenu | dropdown | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| versionMenu | dropdown | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| versionMenu | dropdown | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| versionMenu | dropdown | border-radius | 8px | 10px |
| versionMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| versionMenu | dropdown | position | static | fixed |
| versionMenu | dropdown | top | auto | 0px |
| versionMenu | dropdown | box.height | 106 | 94 |
| versionMenu | dropdownItem | height | 32px | 28px |
| versionMenu | dropdownItem | padding | 6px 8px | 4px 32px 4px 6px |
| versionMenu | dropdownItem | gap | 8px | 6px |
| versionMenu | dropdownItem | border-radius | 6px | 8px |
| versionMenu | dropdownItem | box.y | 65 | 93 |
| versionMenu | dropdownItem | box.height | 32 | 28 |
| versionMenu | dropdownChosen | height | 32px | 28px |
| versionMenu | dropdownChosen | padding | 6px 8px | 4px 32px 4px 6px |
| versionMenu | dropdownChosen | gap | 8px | 6px |
| versionMenu | dropdownChosen | border-radius | 6px | 8px |
| versionMenu | dropdownChosen | box.height | 32 | 28 |
| versionMenu | dropdownCheck | margin | 0px 0px 0px 154px | 0px |
| versionMenu | dropdownCheck | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| versionMenu | dropdownCheck | box.y | 73 | 71 |

## gallery-tablet-light, against shadcn's frame-tablet-light

Focus order by name differs. shadcn: Toggle Sidebar → outside the block → Toggle Sidebar. RemixCN: Toggle Sidebar → Preview.

Drawer focus order by name differs. shadcn: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Documentationv1.0.1. RemixCN: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Documentationv1.0.1.

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerSectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, drawerCloseMotion:

- shadcn: ["input[sidebar-input]: CSSTransition boxShadow 150ms cubic-bezier(0.4, 0, 0.2, 1)","div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["input[sidebar-input]: CSSTransition borderBottomColor 100ms cubic-bezier(0, 0, 0.2, 1)","input[sidebar-input]: CSSTransition borderLeftColor 100ms cubic-bezier(0, 0, 0.2, 1)","input[sidebar-input]: CSSTransition borderRightColor 100ms cubic-bezier(0, 0, 0.2, 1)","input[sidebar-input]: CSSTransition borderTopColor 100ms cubic-bezier(0, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.1.0-alpha\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.1.0-alpha\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerVersionMenuMotion:

- shadcn: ["input[sidebar-input]: CSSTransition boxShadow 150ms cubic-bezier(0.4, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"v1.0.1 v1.1.0-alpha v2.0.0-beta1\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["input[sidebar-input]: CSSTransition borderBottomColor 100ms cubic-bezier(0, 0, 0.2, 1)","input[sidebar-input]: CSSTransition borderLeftColor 100ms cubic-bezier(0, 0, 0.2, 1)","input[sidebar-input]: CSSTransition borderRightColor 100ms cubic-bezier(0, 0, 0.2, 1)","input[sidebar-input]: CSSTransition borderTopColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"v1.0.1v1.1.0-alphav2.0.0-beta1\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, sections, drawerSection, drawerSectionKeyboard, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | links | value | [] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Contribution Guide"] |
| behavior | searchPlaceholder | value | null | Search the docs… |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for button role=tab[tabs-trigger] \"Preview\""] |
| behavior | drawerSearch | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(161, 161, 161)","background-color":"rgb(255, 255, 255)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)"} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[dropdown-menu-trigger] \"Documentationv1.0.1\""} | {"tag":"dialog","role":null,"modal":null,"name":"c140-title","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerFocusOrder | value | ["starts on button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.0.1\""] | ["starts on button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","button[collapsible-trigger] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[collapsible-trigger] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[collapsible-trigger] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"Configuration Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[collapsible-trigger] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Bundler\"","button[collapsible-trigger] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[sidebar-menu-button] \"Documentationv1.0.1\""] |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":0,"scrollerMax":443,"page":0,"lastLinkInView":false},"atEnd":{"scroller":443,"scrollerMax":443,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":443,"scrollerMax":443,"page":0,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":0,"scrollerMax":445,"page":0,"lastLinkInView":false,"galleryPage":1496},"atEnd":{"scroller":445,"scrollerMax":445,"page":0,"lastLinkInView":true,"galleryPage":1496},"afterExtraTurn":{"scroller":445,"scrollerMax":445,"page":0,"lastLinkInView":true,"galleryPage":1496}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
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
| rest | separator | height | 63px | 16px |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 0 | 23.5 |
| rest | separator | box.height | 63 | 16 |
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
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | inner | shown | no | yes |
| drawer | header | height | 104px | 106px |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | header | box.height | 104 | 106 |
| drawer | version | padding | 8px | 6px 8px |
| drawer | version | cursor | default | pointer |
| drawer | version | text-align | left | start |
| drawer | versionLogo | cursor | default | pointer |
| drawer | versionLogo | text-align | left | start |
| drawer | versionLogoIcon | cursor | default | pointer |
| drawer | versionLogoIcon | text-align | left | start |
| drawer | versionText | width | 104px | 94.1719px |
| drawer | versionText | cursor | default | pointer |
| drawer | versionText | text-align | left | start |
| drawer | versionText | box.width | 104 | 94.17 |
| drawer | versionTitle | width | 104px | 94.1719px |
| drawer | versionTitle | cursor | default | pointer |
| drawer | versionTitle | text-align | left | start |
| drawer | versionTitle | box.width | 104 | 94.17 |
| drawer | versionNumber | width | 104px | 94.1719px |
| drawer | versionNumber | cursor | default | pointer |
| drawer | versionNumber | text-align | left | start |
| drawer | versionNumber | box.width | 104 | 94.17 |
| drawer | versionChevron | margin | 0px 0px 0px 87px | 0px 0px 0px 96.8281px |
| drawer | versionChevron | cursor | default | pointer |
| drawer | versionChevron | text-align | left | start |
| drawer | searchForm | height | 32px | 34px |
| drawer | searchForm | font-size | 16px | 14px |
| drawer | searchForm | line-height | 24px | 20px |
| drawer | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchForm | box.height | 32 | 34 |
| drawer | searchGroup | height | 32px | 34px |
| drawer | searchGroup | font-size | 16px | 14px |
| drawer | searchGroup | line-height | 24px | 20px |
| drawer | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchGroup | box.height | 32 | 34 |
| drawer | searchContent | height | 32px | 34px |
| drawer | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchContent | box.height | 32 | 34 |
| drawer | searchInput | display | inline-block | block |
| drawer | searchInput | height | 32px | 34px |
| drawer | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawer | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-radius | 8px | 10px |
| drawer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawer | searchInput | box.height | 32 | 34 |
| drawer | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchIcon | top | 16px | 17px |
| drawer | searchIcon | box.y | 72 | 73 |
| drawer | content | height | 713px | 711px |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | content | box.y | 104 | 106 |
| drawer | content | box.height | 713 | 711 |
| drawer | collapsible | font-size | 16px | 14px |
| drawer | collapsible | line-height | 24px | 20px |
| drawer | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | collapsible | box.y | 104 | 106 |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | group | box.y | 104 | 106 |
| drawer | trigger | padding | 0px 8px | 1px 8px |
| drawer | trigger | gap | normal | 8px |
| drawer | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | trigger | cursor | default | pointer |
| drawer | trigger | text-align | center | start |
| drawer | trigger | box.y | 112 | 114 |
| drawer | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawer | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | center | start |
| drawer | chevron | box.y | 120 | 122 |
| drawer | panel | font-size | 16px | 14px |
| drawer | panel | line-height | 24px | 20px |
| drawer | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | panel | box.y | 144 | 146 |
| drawer | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | groupContent | box.y | 144 | 146 |
| drawer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menu | box.y | 144 | 146 |
| drawer | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menuItem | box.y | 144 | 146 |
| drawer | link | padding | 8px | 6px 8px |
| drawer | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | link | text-align | left | start |
| drawer | link | box.y | 144 | 146 |
| drawer | activeLink | padding | 8px | 6px 8px |
| drawer | activeLink | text-align | left | start |
| drawer | activeLink | box.y | 296 | 298 |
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
| drawer | separator | height | 63px | 16px |
| drawer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawer | separator | box.y | 0 | 23.5 |
| drawer | separator | box.height | 63 | 16 |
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
| drawer | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | menu | value | {"x":8,"y":60,"width":271,"height":106} | {"x":8,"y":60,"width":271,"height":94} |
| drawerVersionMenu | bottomFromTriggerBottom | value | 110 | 98 |
| drawerVersionMenu | roles | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=true","menuitemradio aria-checked=false","menuitemradio aria-checked=false"] |
| drawerVersionMenu | focus | value | div role=menu[dropdown-menu-content] "v1.0.1 v1.1.0-alpha v2.0.0-beta1" | div role=menu[dropdown-menu-content] "v1.0.1v1.1.0-alphav2.0.0-beta1" |
| drawerVersionMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "v1.0.1" | button role=menuitemradio[dropdown-menu-radio-item] "v1.0.1" |
| drawerVersionMenu | beforeEnter | value | div role=menuitem[dropdown-menu-item] "v1.1.0-alpha" | button role=menuitemradio[dropdown-menu-radio-item] "v1.1.0-alpha" |
| drawerVersionMenu | afterEnter | value | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\""} | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[sidebar-menu-button] \"Documentationv1.1.0-alpha\""} |
| drawerVersionMenu | afterPick | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=false","menuitemradio aria-checked=true","menuitemradio aria-checked=false"] |
| drawerVersionMenu | afterEscape | value | button[dropdown-menu-trigger] "Documentationv1.1.0-alpha" | button[sidebar-menu-button] "Documentationv1.1.0-alpha" |
| drawerVersionMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | inner | shown | no | yes |
| drawerVersionMenu | header | height | 104px | 106px |
| drawerVersionMenu | header | font-size | 16px | 14px |
| drawerVersionMenu | header | line-height | 24px | 20px |
| drawerVersionMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | header | box.height | 104 | 106 |
| drawerVersionMenu | version | padding | 8px | 6px 8px |
| drawerVersionMenu | version | cursor | default | pointer |
| drawerVersionMenu | version | text-align | left | start |
| drawerVersionMenu | versionLogo | cursor | default | pointer |
| drawerVersionMenu | versionLogo | text-align | left | start |
| drawerVersionMenu | versionLogoIcon | cursor | default | pointer |
| drawerVersionMenu | versionLogoIcon | text-align | left | start |
| drawerVersionMenu | versionText | width | 104px | 94.1719px |
| drawerVersionMenu | versionText | cursor | default | pointer |
| drawerVersionMenu | versionText | text-align | left | start |
| drawerVersionMenu | versionText | box.width | 104 | 94.17 |
| drawerVersionMenu | versionTitle | width | 104px | 94.1719px |
| drawerVersionMenu | versionTitle | cursor | default | pointer |
| drawerVersionMenu | versionTitle | text-align | left | start |
| drawerVersionMenu | versionTitle | box.width | 104 | 94.17 |
| drawerVersionMenu | versionNumber | width | 104px | 94.1719px |
| drawerVersionMenu | versionNumber | cursor | default | pointer |
| drawerVersionMenu | versionNumber | text-align | left | start |
| drawerVersionMenu | versionNumber | box.width | 104 | 94.17 |
| drawerVersionMenu | versionChevron | margin | 0px 0px 0px 87px | 0px 0px 0px 96.8281px |
| drawerVersionMenu | versionChevron | cursor | default | pointer |
| drawerVersionMenu | versionChevron | text-align | left | start |
| drawerVersionMenu | searchForm | height | 32px | 34px |
| drawerVersionMenu | searchForm | font-size | 16px | 14px |
| drawerVersionMenu | searchForm | line-height | 24px | 20px |
| drawerVersionMenu | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchForm | box.height | 32 | 34 |
| drawerVersionMenu | searchGroup | height | 32px | 34px |
| drawerVersionMenu | searchGroup | font-size | 16px | 14px |
| drawerVersionMenu | searchGroup | line-height | 24px | 20px |
| drawerVersionMenu | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchGroup | box.height | 32 | 34 |
| drawerVersionMenu | searchContent | height | 32px | 34px |
| drawerVersionMenu | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchContent | box.height | 32 | 34 |
| drawerVersionMenu | searchInput | display | inline-block | block |
| drawerVersionMenu | searchInput | height | 32px | 34px |
| drawerVersionMenu | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawerVersionMenu | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-radius | 8px | 10px |
| drawerVersionMenu | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawerVersionMenu | searchInput | box.height | 32 | 34 |
| drawerVersionMenu | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchIcon | top | 16px | 17px |
| drawerVersionMenu | searchIcon | box.y | 72 | 73 |
| drawerVersionMenu | content | height | 713px | 711px |
| drawerVersionMenu | content | font-size | 16px | 14px |
| drawerVersionMenu | content | line-height | 24px | 20px |
| drawerVersionMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | content | box.y | 104 | 106 |
| drawerVersionMenu | content | box.height | 713 | 711 |
| drawerVersionMenu | collapsible | font-size | 16px | 14px |
| drawerVersionMenu | collapsible | line-height | 24px | 20px |
| drawerVersionMenu | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | collapsible | box.y | 104 | 106 |
| drawerVersionMenu | group | font-size | 16px | 14px |
| drawerVersionMenu | group | line-height | 24px | 20px |
| drawerVersionMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | group | box.y | 104 | 106 |
| drawerVersionMenu | trigger | padding | 0px 8px | 1px 8px |
| drawerVersionMenu | trigger | gap | normal | 8px |
| drawerVersionMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | trigger | cursor | default | pointer |
| drawerVersionMenu | trigger | text-align | center | start |
| drawerVersionMenu | trigger | box.y | 112 | 114 |
| drawerVersionMenu | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawerVersionMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | chevron | cursor | default | pointer |
| drawerVersionMenu | chevron | text-align | center | start |
| drawerVersionMenu | chevron | box.y | 120 | 122 |
| drawerVersionMenu | panel | font-size | 16px | 14px |
| drawerVersionMenu | panel | line-height | 24px | 20px |
| drawerVersionMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | panel | box.y | 144 | 146 |
| drawerVersionMenu | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | groupContent | box.y | 144 | 146 |
| drawerVersionMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | menu | box.y | 144 | 146 |
| drawerVersionMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | menuItem | box.y | 144 | 146 |
| drawerVersionMenu | link | padding | 8px | 6px 8px |
| drawerVersionMenu | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | link | text-align | left | start |
| drawerVersionMenu | link | box.y | 144 | 146 |
| drawerVersionMenu | activeLink | padding | 8px | 6px 8px |
| drawerVersionMenu | activeLink | text-align | left | start |
| drawerVersionMenu | activeLink | box.y | 296 | 298 |
| drawerVersionMenu | rail | shown | yes | no |
| drawerVersionMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | sidebarTrigger | padding | 0px | 4px 0px |
| drawerVersionMenu | sidebarTrigger | gap | 8px | normal |
| drawerVersionMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | cursor | default | pointer |
| drawerVersionMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | sidebarTriggerIcon | cursor | default | pointer |
| drawerVersionMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawerVersionMenu | separator | height | 63px | 16px |
| drawerVersionMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerVersionMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawerVersionMenu | separator | box.y | 0 | 23.5 |
| drawerVersionMenu | separator | box.height | 63 | 16 |
| drawerVersionMenu | breadcrumb | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | breadcrumb | box.width | 90 | 87.17 |
| drawerVersionMenu | breadcrumbList | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumbList | gap | 10px | 6px |
| drawerVersionMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerVersionMenu | breadcrumbList | box.width | 90 | 87.17 |
| drawerVersionMenu | breadcrumbItem | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumbItem | gap | 6px | 4px |
| drawerVersionMenu | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerVersionMenu | breadcrumbItem | box.width | 90 | 87.17 |
| drawerVersionMenu | breadcrumbPage | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | breadcrumbPage | box.width | 90 | 87.17 |
| drawerVersionMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | dropdown | display | block | flex |
| drawerVersionMenu | dropdown | height | 106px | 94px |
| drawerVersionMenu | dropdown | margin | 0px | 4px 5px 5px 0px |
| drawerVersionMenu | dropdown | font-size | 16px | 14px |
| drawerVersionMenu | dropdown | line-height | 24px | 20px |
| drawerVersionMenu | dropdown | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | dropdown | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerVersionMenu | dropdown | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerVersionMenu | dropdown | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerVersionMenu | dropdown | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerVersionMenu | dropdown | border-radius | 8px | 10px |
| drawerVersionMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerVersionMenu | dropdown | position | static | fixed |
| drawerVersionMenu | dropdown | top | auto | 0px |
| drawerVersionMenu | dropdown | box.height | 106 | 94 |
| drawerVersionMenu | dropdownItem | height | 32px | 28px |
| drawerVersionMenu | dropdownItem | padding | 6px 8px | 4px 32px 4px 6px |
| drawerVersionMenu | dropdownItem | gap | 8px | 6px |
| drawerVersionMenu | dropdownItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | dropdownItem | border-radius | 6px | 8px |
| drawerVersionMenu | dropdownItem | box.y | 65 | 93 |
| drawerVersionMenu | dropdownItem | box.height | 32 | 28 |
| drawerVersionMenu | dropdownChosen | height | 32px | 28px |
| drawerVersionMenu | dropdownChosen | padding | 6px 8px | 4px 32px 4px 6px |
| drawerVersionMenu | dropdownChosen | gap | 8px | 6px |
| drawerVersionMenu | dropdownChosen | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | dropdownChosen | border-radius | 6px | 8px |
| drawerVersionMenu | dropdownChosen | box.height | 32 | 28 |
| drawerVersionMenu | dropdownCheck | margin | 0px 0px 0px 186px | 0px |
| drawerVersionMenu | dropdownCheck | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| drawerVersionMenu | dropdownCheck | box.y | 73 | 71 |

## gallery-tablet-dark, against shadcn's frame-tablet-dark

Focus order by name differs. shadcn: Toggle Sidebar → outside the block → Toggle Sidebar. RemixCN: Toggle Sidebar → Preview.

Drawer focus order by name differs. shadcn: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Documentationv1.0.1. RemixCN: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Documentationv1.0.1.

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerSectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, drawerCloseMotion:

- shadcn: ["input[sidebar-input]: CSSTransition boxShadow 150ms cubic-bezier(0.4, 0, 0.2, 1)","div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.1.0-alpha\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerVersionMenuMotion:

- shadcn: ["input[sidebar-input]: CSSTransition boxShadow 150ms cubic-bezier(0.4, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"v1.0.1 v1.1.0-alpha v2.0.0-beta1\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"v1.0.1v1.1.0-alphav2.0.0-beta1\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, sections, drawerSection, drawerSectionKeyboard, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | links | value | [] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Contribution Guide"] |
| behavior | searchPlaceholder | value | null | Search the docs… |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for button role=tab[tabs-trigger] \"Preview\""] |
| behavior | drawerSearch | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgba(255, 255, 255, 0.04)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)"} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[dropdown-menu-trigger] \"Documentationv1.0.1\""} | {"tag":"dialog","role":null,"modal":null,"name":"c140-title","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerFocusOrder | value | ["starts on button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.0.1\""] | ["starts on button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","button[collapsible-trigger] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[collapsible-trigger] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[collapsible-trigger] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"Configuration Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[collapsible-trigger] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Bundler\"","button[collapsible-trigger] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[sidebar-menu-button] \"Documentationv1.0.1\""] |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":0,"scrollerMax":443,"page":0,"lastLinkInView":false},"atEnd":{"scroller":443,"scrollerMax":443,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":443,"scrollerMax":443,"page":0,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":2,"before":{"scroller":0,"scrollerMax":445,"page":0,"lastLinkInView":false,"galleryPage":1496},"atEnd":{"scroller":445,"scrollerMax":445,"page":0,"lastLinkInView":true,"galleryPage":1496},"afterExtraTurn":{"scroller":445,"scrollerMax":445,"page":0,"lastLinkInView":true,"galleryPage":1496}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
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
| rest | separator | height | 63px | 16px |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 0 | 23.5 |
| rest | separator | box.height | 63 | 16 |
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
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | inner | shown | no | yes |
| drawer | header | height | 104px | 106px |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | header | box.height | 104 | 106 |
| drawer | version | padding | 8px | 6px 8px |
| drawer | version | cursor | default | pointer |
| drawer | version | text-align | left | start |
| drawer | versionLogo | cursor | default | pointer |
| drawer | versionLogo | text-align | left | start |
| drawer | versionLogoIcon | cursor | default | pointer |
| drawer | versionLogoIcon | text-align | left | start |
| drawer | versionText | width | 104px | 94.1719px |
| drawer | versionText | cursor | default | pointer |
| drawer | versionText | text-align | left | start |
| drawer | versionText | box.width | 104 | 94.17 |
| drawer | versionTitle | width | 104px | 94.1719px |
| drawer | versionTitle | cursor | default | pointer |
| drawer | versionTitle | text-align | left | start |
| drawer | versionTitle | box.width | 104 | 94.17 |
| drawer | versionNumber | width | 104px | 94.1719px |
| drawer | versionNumber | cursor | default | pointer |
| drawer | versionNumber | text-align | left | start |
| drawer | versionNumber | box.width | 104 | 94.17 |
| drawer | versionChevron | margin | 0px 0px 0px 87px | 0px 0px 0px 96.8281px |
| drawer | versionChevron | cursor | default | pointer |
| drawer | versionChevron | text-align | left | start |
| drawer | searchForm | height | 32px | 34px |
| drawer | searchForm | font-size | 16px | 14px |
| drawer | searchForm | line-height | 24px | 20px |
| drawer | searchForm | box.height | 32 | 34 |
| drawer | searchGroup | height | 32px | 34px |
| drawer | searchGroup | font-size | 16px | 14px |
| drawer | searchGroup | line-height | 24px | 20px |
| drawer | searchGroup | box.height | 32 | 34 |
| drawer | searchContent | height | 32px | 34px |
| drawer | searchContent | box.height | 32 | 34 |
| drawer | searchInput | display | inline-block | block |
| drawer | searchInput | height | 32px | 34px |
| drawer | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawer | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| drawer | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-radius | 8px | 10px |
| drawer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawer | searchInput | box.height | 32 | 34 |
| drawer | searchIcon | top | 16px | 17px |
| drawer | searchIcon | box.y | 72 | 73 |
| drawer | content | height | 713px | 711px |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | box.y | 104 | 106 |
| drawer | content | box.height | 713 | 711 |
| drawer | collapsible | font-size | 16px | 14px |
| drawer | collapsible | line-height | 24px | 20px |
| drawer | collapsible | box.y | 104 | 106 |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | box.y | 104 | 106 |
| drawer | trigger | padding | 0px 8px | 1px 8px |
| drawer | trigger | gap | normal | 8px |
| drawer | trigger | cursor | default | pointer |
| drawer | trigger | text-align | center | start |
| drawer | trigger | box.y | 112 | 114 |
| drawer | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | center | start |
| drawer | chevron | box.y | 120 | 122 |
| drawer | panel | font-size | 16px | 14px |
| drawer | panel | line-height | 24px | 20px |
| drawer | panel | box.y | 144 | 146 |
| drawer | groupContent | box.y | 144 | 146 |
| drawer | menu | box.y | 144 | 146 |
| drawer | menuItem | box.y | 144 | 146 |
| drawer | link | padding | 8px | 6px 8px |
| drawer | link | text-align | left | start |
| drawer | link | box.y | 144 | 146 |
| drawer | activeLink | padding | 8px | 6px 8px |
| drawer | activeLink | text-align | left | start |
| drawer | activeLink | box.y | 296 | 298 |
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
| drawer | separator | height | 63px | 16px |
| drawer | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawer | separator | box.y | 0 | 23.5 |
| drawer | separator | box.height | 63 | 16 |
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
| drawer | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | menu | value | {"x":8,"y":60,"width":271,"height":106} | {"x":8,"y":60,"width":271,"height":94} |
| drawerVersionMenu | bottomFromTriggerBottom | value | 110 | 98 |
| drawerVersionMenu | roles | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=true","menuitemradio aria-checked=false","menuitemradio aria-checked=false"] |
| drawerVersionMenu | focus | value | div role=menu[dropdown-menu-content] "v1.0.1 v1.1.0-alpha v2.0.0-beta1" | div role=menu[dropdown-menu-content] "v1.0.1v1.1.0-alphav2.0.0-beta1" |
| drawerVersionMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "v1.0.1" | button role=menuitemradio[dropdown-menu-radio-item] "v1.0.1" |
| drawerVersionMenu | beforeEnter | value | div role=menuitem[dropdown-menu-item] "v1.1.0-alpha" | button role=menuitemradio[dropdown-menu-radio-item] "v1.1.0-alpha" |
| drawerVersionMenu | afterEnter | value | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\""} | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[sidebar-menu-button] \"Documentationv1.1.0-alpha\""} |
| drawerVersionMenu | afterPick | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=false","menuitemradio aria-checked=true","menuitemradio aria-checked=false"] |
| drawerVersionMenu | afterEscape | value | button[dropdown-menu-trigger] "Documentationv1.1.0-alpha" | button[sidebar-menu-button] "Documentationv1.1.0-alpha" |
| drawerVersionMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | inner | shown | no | yes |
| drawerVersionMenu | header | height | 104px | 106px |
| drawerVersionMenu | header | font-size | 16px | 14px |
| drawerVersionMenu | header | line-height | 24px | 20px |
| drawerVersionMenu | header | box.height | 104 | 106 |
| drawerVersionMenu | version | padding | 8px | 6px 8px |
| drawerVersionMenu | version | cursor | default | pointer |
| drawerVersionMenu | version | text-align | left | start |
| drawerVersionMenu | versionLogo | cursor | default | pointer |
| drawerVersionMenu | versionLogo | text-align | left | start |
| drawerVersionMenu | versionLogoIcon | cursor | default | pointer |
| drawerVersionMenu | versionLogoIcon | text-align | left | start |
| drawerVersionMenu | versionText | width | 104px | 94.1719px |
| drawerVersionMenu | versionText | cursor | default | pointer |
| drawerVersionMenu | versionText | text-align | left | start |
| drawerVersionMenu | versionText | box.width | 104 | 94.17 |
| drawerVersionMenu | versionTitle | width | 104px | 94.1719px |
| drawerVersionMenu | versionTitle | cursor | default | pointer |
| drawerVersionMenu | versionTitle | text-align | left | start |
| drawerVersionMenu | versionTitle | box.width | 104 | 94.17 |
| drawerVersionMenu | versionNumber | width | 104px | 94.1719px |
| drawerVersionMenu | versionNumber | cursor | default | pointer |
| drawerVersionMenu | versionNumber | text-align | left | start |
| drawerVersionMenu | versionNumber | box.width | 104 | 94.17 |
| drawerVersionMenu | versionChevron | margin | 0px 0px 0px 87px | 0px 0px 0px 96.8281px |
| drawerVersionMenu | versionChevron | cursor | default | pointer |
| drawerVersionMenu | versionChevron | text-align | left | start |
| drawerVersionMenu | searchForm | height | 32px | 34px |
| drawerVersionMenu | searchForm | font-size | 16px | 14px |
| drawerVersionMenu | searchForm | line-height | 24px | 20px |
| drawerVersionMenu | searchForm | box.height | 32 | 34 |
| drawerVersionMenu | searchGroup | height | 32px | 34px |
| drawerVersionMenu | searchGroup | font-size | 16px | 14px |
| drawerVersionMenu | searchGroup | line-height | 24px | 20px |
| drawerVersionMenu | searchGroup | box.height | 32 | 34 |
| drawerVersionMenu | searchContent | height | 32px | 34px |
| drawerVersionMenu | searchContent | box.height | 32 | 34 |
| drawerVersionMenu | searchInput | display | inline-block | block |
| drawerVersionMenu | searchInput | height | 32px | 34px |
| drawerVersionMenu | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawerVersionMenu | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| drawerVersionMenu | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-radius | 8px | 10px |
| drawerVersionMenu | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawerVersionMenu | searchInput | box.height | 32 | 34 |
| drawerVersionMenu | searchIcon | top | 16px | 17px |
| drawerVersionMenu | searchIcon | box.y | 72 | 73 |
| drawerVersionMenu | content | height | 713px | 711px |
| drawerVersionMenu | content | font-size | 16px | 14px |
| drawerVersionMenu | content | line-height | 24px | 20px |
| drawerVersionMenu | content | box.y | 104 | 106 |
| drawerVersionMenu | content | box.height | 713 | 711 |
| drawerVersionMenu | collapsible | font-size | 16px | 14px |
| drawerVersionMenu | collapsible | line-height | 24px | 20px |
| drawerVersionMenu | collapsible | box.y | 104 | 106 |
| drawerVersionMenu | group | font-size | 16px | 14px |
| drawerVersionMenu | group | line-height | 24px | 20px |
| drawerVersionMenu | group | box.y | 104 | 106 |
| drawerVersionMenu | trigger | padding | 0px 8px | 1px 8px |
| drawerVersionMenu | trigger | gap | normal | 8px |
| drawerVersionMenu | trigger | cursor | default | pointer |
| drawerVersionMenu | trigger | text-align | center | start |
| drawerVersionMenu | trigger | box.y | 112 | 114 |
| drawerVersionMenu | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawerVersionMenu | chevron | cursor | default | pointer |
| drawerVersionMenu | chevron | text-align | center | start |
| drawerVersionMenu | chevron | box.y | 120 | 122 |
| drawerVersionMenu | panel | font-size | 16px | 14px |
| drawerVersionMenu | panel | line-height | 24px | 20px |
| drawerVersionMenu | panel | box.y | 144 | 146 |
| drawerVersionMenu | groupContent | box.y | 144 | 146 |
| drawerVersionMenu | menu | box.y | 144 | 146 |
| drawerVersionMenu | menuItem | box.y | 144 | 146 |
| drawerVersionMenu | link | padding | 8px | 6px 8px |
| drawerVersionMenu | link | text-align | left | start |
| drawerVersionMenu | link | box.y | 144 | 146 |
| drawerVersionMenu | activeLink | padding | 8px | 6px 8px |
| drawerVersionMenu | activeLink | text-align | left | start |
| drawerVersionMenu | activeLink | box.y | 296 | 298 |
| drawerVersionMenu | rail | shown | yes | no |
| drawerVersionMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | sidebarTrigger | padding | 0px | 4px 0px |
| drawerVersionMenu | sidebarTrigger | gap | 8px | normal |
| drawerVersionMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | cursor | default | pointer |
| drawerVersionMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | sidebarTriggerIcon | cursor | default | pointer |
| drawerVersionMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawerVersionMenu | separator | height | 63px | 16px |
| drawerVersionMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerVersionMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerVersionMenu | separator | box.y | 0 | 23.5 |
| drawerVersionMenu | separator | box.height | 63 | 16 |
| drawerVersionMenu | breadcrumb | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | breadcrumb | box.width | 90 | 87.17 |
| drawerVersionMenu | breadcrumbList | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumbList | gap | 10px | 6px |
| drawerVersionMenu | breadcrumbList | box.width | 90 | 87.17 |
| drawerVersionMenu | breadcrumbItem | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumbItem | gap | 6px | 4px |
| drawerVersionMenu | breadcrumbItem | box.width | 90 | 87.17 |
| drawerVersionMenu | breadcrumbPage | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumbPage | box.width | 90 | 87.17 |
| drawerVersionMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | dropdown | display | block | flex |
| drawerVersionMenu | dropdown | height | 106px | 94px |
| drawerVersionMenu | dropdown | margin | 0px | 4px 5px 5px 0px |
| drawerVersionMenu | dropdown | font-size | 16px | 14px |
| drawerVersionMenu | dropdown | line-height | 24px | 20px |
| drawerVersionMenu | dropdown | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerVersionMenu | dropdown | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerVersionMenu | dropdown | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerVersionMenu | dropdown | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerVersionMenu | dropdown | border-radius | 8px | 10px |
| drawerVersionMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerVersionMenu | dropdown | position | static | fixed |
| drawerVersionMenu | dropdown | top | auto | 0px |
| drawerVersionMenu | dropdown | box.height | 106 | 94 |
| drawerVersionMenu | dropdownItem | height | 32px | 28px |
| drawerVersionMenu | dropdownItem | padding | 6px 8px | 4px 32px 4px 6px |
| drawerVersionMenu | dropdownItem | gap | 8px | 6px |
| drawerVersionMenu | dropdownItem | border-radius | 6px | 8px |
| drawerVersionMenu | dropdownItem | box.y | 65 | 93 |
| drawerVersionMenu | dropdownItem | box.height | 32 | 28 |
| drawerVersionMenu | dropdownChosen | height | 32px | 28px |
| drawerVersionMenu | dropdownChosen | padding | 6px 8px | 4px 32px 4px 6px |
| drawerVersionMenu | dropdownChosen | gap | 8px | 6px |
| drawerVersionMenu | dropdownChosen | border-radius | 6px | 8px |
| drawerVersionMenu | dropdownChosen | box.height | 32 | 28 |
| drawerVersionMenu | dropdownCheck | margin | 0px 0px 0px 186px | 0px |
| drawerVersionMenu | dropdownCheck | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| drawerVersionMenu | dropdownCheck | box.y | 73 | 71 |

## gallery-phone-light, against shadcn's frame-phone-light

Focus order by name differs. shadcn: Toggle Sidebar → outside the block → Toggle Sidebar. RemixCN: Toggle Sidebar → Preview.

Drawer focus order by name differs. shadcn: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Documentationv1.0.1. RemixCN: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Documentationv1.0.1.

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerSectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, drawerCloseMotion:

- shadcn: ["input[sidebar-input]: CSSTransition boxShadow 150ms cubic-bezier(0.4, 0, 0.2, 1)","div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["input[sidebar-input]: CSSTransition borderBottomColor 100ms cubic-bezier(0, 0, 0.2, 1)","input[sidebar-input]: CSSTransition borderLeftColor 100ms cubic-bezier(0, 0, 0.2, 1)","input[sidebar-input]: CSSTransition borderRightColor 100ms cubic-bezier(0, 0, 0.2, 1)","input[sidebar-input]: CSSTransition borderTopColor 100ms cubic-bezier(0, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.1.0-alpha\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.1.0-alpha\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerVersionMenuMotion:

- shadcn: ["input[sidebar-input]: CSSTransition boxShadow 150ms cubic-bezier(0.4, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"v1.0.1 v1.1.0-alpha v2.0.0-beta1\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["input[sidebar-input]: CSSTransition borderBottomColor 100ms cubic-bezier(0, 0, 0.2, 1)","input[sidebar-input]: CSSTransition borderLeftColor 100ms cubic-bezier(0, 0, 0.2, 1)","input[sidebar-input]: CSSTransition borderRightColor 100ms cubic-bezier(0, 0, 0.2, 1)","input[sidebar-input]: CSSTransition borderTopColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"v1.0.1v1.1.0-alphav2.0.0-beta1\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, sections, drawerSection, drawerSectionKeyboard, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | links | value | [] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Contribution Guide"] |
| behavior | searchPlaceholder | value | null | Search the docs… |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for button role=tab[tabs-trigger] \"Preview\""] |
| behavior | drawerSearch | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(161, 161, 161)","background-color":"rgb(255, 255, 255)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)"} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[dropdown-menu-trigger] \"Documentationv1.0.1\""} | {"tag":"dialog","role":null,"modal":null,"name":"c140-title","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerFocusOrder | value | ["starts on button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.0.1\""] | ["starts on button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","button[collapsible-trigger] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[collapsible-trigger] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[collapsible-trigger] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"Configuration Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[collapsible-trigger] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Bundler\"","button[collapsible-trigger] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[sidebar-menu-button] \"Documentationv1.0.1\""] |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":3,"before":{"scroller":0,"scrollerMax":587,"page":0,"lastLinkInView":false},"atEnd":{"scroller":587,"scrollerMax":587,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":587,"scrollerMax":587,"page":0,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":3,"before":{"scroller":0,"scrollerMax":589,"page":0,"lastLinkInView":false,"galleryPage":1337},"atEnd":{"scroller":589,"scrollerMax":589,"page":0,"lastLinkInView":true,"galleryPage":1337},"afterExtraTurn":{"scroller":589,"scrollerMax":589,"page":0,"lastLinkInView":true,"galleryPage":1337}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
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
| rest | separator | height | 63px | 16px |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 0 | 23.5 |
| rest | separator | box.height | 63 | 16 |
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
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | inner | shown | no | yes |
| drawer | header | height | 104px | 106px |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | header | box.height | 104 | 106 |
| drawer | version | padding | 8px | 6px 8px |
| drawer | version | cursor | default | pointer |
| drawer | version | text-align | left | start |
| drawer | versionLogo | cursor | default | pointer |
| drawer | versionLogo | text-align | left | start |
| drawer | versionLogoIcon | cursor | default | pointer |
| drawer | versionLogoIcon | text-align | left | start |
| drawer | versionText | width | 104px | 94.1719px |
| drawer | versionText | cursor | default | pointer |
| drawer | versionText | text-align | left | start |
| drawer | versionText | box.width | 104 | 94.17 |
| drawer | versionTitle | width | 104px | 94.1719px |
| drawer | versionTitle | cursor | default | pointer |
| drawer | versionTitle | text-align | left | start |
| drawer | versionTitle | box.width | 104 | 94.17 |
| drawer | versionNumber | width | 104px | 94.1719px |
| drawer | versionNumber | cursor | default | pointer |
| drawer | versionNumber | text-align | left | start |
| drawer | versionNumber | box.width | 104 | 94.17 |
| drawer | versionChevron | margin | 0px 0px 0px 87px | 0px 0px 0px 96.8281px |
| drawer | versionChevron | cursor | default | pointer |
| drawer | versionChevron | text-align | left | start |
| drawer | searchForm | height | 32px | 34px |
| drawer | searchForm | font-size | 16px | 14px |
| drawer | searchForm | line-height | 24px | 20px |
| drawer | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchForm | box.height | 32 | 34 |
| drawer | searchGroup | height | 32px | 34px |
| drawer | searchGroup | font-size | 16px | 14px |
| drawer | searchGroup | line-height | 24px | 20px |
| drawer | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchGroup | box.height | 32 | 34 |
| drawer | searchContent | height | 32px | 34px |
| drawer | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchContent | box.height | 32 | 34 |
| drawer | searchInput | display | inline-block | block |
| drawer | searchInput | height | 32px | 34px |
| drawer | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawer | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-radius | 8px | 10px |
| drawer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawer | searchInput | box.height | 32 | 34 |
| drawer | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchIcon | top | 16px | 17px |
| drawer | searchIcon | box.y | 72 | 73 |
| drawer | content | height | 569px | 567px |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | content | box.y | 104 | 106 |
| drawer | content | box.height | 569 | 567 |
| drawer | collapsible | font-size | 16px | 14px |
| drawer | collapsible | line-height | 24px | 20px |
| drawer | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | collapsible | box.y | 104 | 106 |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | group | box.y | 104 | 106 |
| drawer | trigger | padding | 0px 8px | 1px 8px |
| drawer | trigger | gap | normal | 8px |
| drawer | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | trigger | cursor | default | pointer |
| drawer | trigger | text-align | center | start |
| drawer | trigger | box.y | 112 | 114 |
| drawer | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawer | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | center | start |
| drawer | chevron | box.y | 120 | 122 |
| drawer | panel | font-size | 16px | 14px |
| drawer | panel | line-height | 24px | 20px |
| drawer | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | panel | box.y | 144 | 146 |
| drawer | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | groupContent | box.y | 144 | 146 |
| drawer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menu | box.y | 144 | 146 |
| drawer | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menuItem | box.y | 144 | 146 |
| drawer | link | padding | 8px | 6px 8px |
| drawer | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | link | text-align | left | start |
| drawer | link | box.y | 144 | 146 |
| drawer | activeLink | padding | 8px | 6px 8px |
| drawer | activeLink | text-align | left | start |
| drawer | activeLink | box.y | 296 | 298 |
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
| drawer | separator | height | 63px | 16px |
| drawer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawer | separator | box.y | 0 | 23.5 |
| drawer | separator | box.height | 63 | 16 |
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
| drawer | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | menu | value | {"x":8,"y":60,"width":271,"height":106} | {"x":8,"y":60,"width":271,"height":94} |
| drawerVersionMenu | bottomFromTriggerBottom | value | 110 | 98 |
| drawerVersionMenu | roles | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=true","menuitemradio aria-checked=false","menuitemradio aria-checked=false"] |
| drawerVersionMenu | focus | value | div role=menu[dropdown-menu-content] "v1.0.1 v1.1.0-alpha v2.0.0-beta1" | div role=menu[dropdown-menu-content] "v1.0.1v1.1.0-alphav2.0.0-beta1" |
| drawerVersionMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "v1.0.1" | button role=menuitemradio[dropdown-menu-radio-item] "v1.0.1" |
| drawerVersionMenu | beforeEnter | value | div role=menuitem[dropdown-menu-item] "v1.1.0-alpha" | button role=menuitemradio[dropdown-menu-radio-item] "v1.1.0-alpha" |
| drawerVersionMenu | afterEnter | value | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\""} | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[sidebar-menu-button] \"Documentationv1.1.0-alpha\""} |
| drawerVersionMenu | afterPick | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=false","menuitemradio aria-checked=true","menuitemradio aria-checked=false"] |
| drawerVersionMenu | afterEscape | value | button[dropdown-menu-trigger] "Documentationv1.1.0-alpha" | button[sidebar-menu-button] "Documentationv1.1.0-alpha" |
| drawerVersionMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | inner | shown | no | yes |
| drawerVersionMenu | header | height | 104px | 106px |
| drawerVersionMenu | header | font-size | 16px | 14px |
| drawerVersionMenu | header | line-height | 24px | 20px |
| drawerVersionMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | header | box.height | 104 | 106 |
| drawerVersionMenu | version | padding | 8px | 6px 8px |
| drawerVersionMenu | version | cursor | default | pointer |
| drawerVersionMenu | version | text-align | left | start |
| drawerVersionMenu | versionLogo | cursor | default | pointer |
| drawerVersionMenu | versionLogo | text-align | left | start |
| drawerVersionMenu | versionLogoIcon | cursor | default | pointer |
| drawerVersionMenu | versionLogoIcon | text-align | left | start |
| drawerVersionMenu | versionText | width | 104px | 94.1719px |
| drawerVersionMenu | versionText | cursor | default | pointer |
| drawerVersionMenu | versionText | text-align | left | start |
| drawerVersionMenu | versionText | box.width | 104 | 94.17 |
| drawerVersionMenu | versionTitle | width | 104px | 94.1719px |
| drawerVersionMenu | versionTitle | cursor | default | pointer |
| drawerVersionMenu | versionTitle | text-align | left | start |
| drawerVersionMenu | versionTitle | box.width | 104 | 94.17 |
| drawerVersionMenu | versionNumber | width | 104px | 94.1719px |
| drawerVersionMenu | versionNumber | cursor | default | pointer |
| drawerVersionMenu | versionNumber | text-align | left | start |
| drawerVersionMenu | versionNumber | box.width | 104 | 94.17 |
| drawerVersionMenu | versionChevron | margin | 0px 0px 0px 87px | 0px 0px 0px 96.8281px |
| drawerVersionMenu | versionChevron | cursor | default | pointer |
| drawerVersionMenu | versionChevron | text-align | left | start |
| drawerVersionMenu | searchForm | height | 32px | 34px |
| drawerVersionMenu | searchForm | font-size | 16px | 14px |
| drawerVersionMenu | searchForm | line-height | 24px | 20px |
| drawerVersionMenu | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchForm | box.height | 32 | 34 |
| drawerVersionMenu | searchGroup | height | 32px | 34px |
| drawerVersionMenu | searchGroup | font-size | 16px | 14px |
| drawerVersionMenu | searchGroup | line-height | 24px | 20px |
| drawerVersionMenu | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchGroup | box.height | 32 | 34 |
| drawerVersionMenu | searchContent | height | 32px | 34px |
| drawerVersionMenu | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchContent | box.height | 32 | 34 |
| drawerVersionMenu | searchInput | display | inline-block | block |
| drawerVersionMenu | searchInput | height | 32px | 34px |
| drawerVersionMenu | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawerVersionMenu | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-radius | 8px | 10px |
| drawerVersionMenu | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawerVersionMenu | searchInput | box.height | 32 | 34 |
| drawerVersionMenu | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchIcon | top | 16px | 17px |
| drawerVersionMenu | searchIcon | box.y | 72 | 73 |
| drawerVersionMenu | content | height | 569px | 567px |
| drawerVersionMenu | content | font-size | 16px | 14px |
| drawerVersionMenu | content | line-height | 24px | 20px |
| drawerVersionMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | content | box.y | 104 | 106 |
| drawerVersionMenu | content | box.height | 569 | 567 |
| drawerVersionMenu | collapsible | font-size | 16px | 14px |
| drawerVersionMenu | collapsible | line-height | 24px | 20px |
| drawerVersionMenu | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | collapsible | box.y | 104 | 106 |
| drawerVersionMenu | group | font-size | 16px | 14px |
| drawerVersionMenu | group | line-height | 24px | 20px |
| drawerVersionMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | group | box.y | 104 | 106 |
| drawerVersionMenu | trigger | padding | 0px 8px | 1px 8px |
| drawerVersionMenu | trigger | gap | normal | 8px |
| drawerVersionMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | trigger | cursor | default | pointer |
| drawerVersionMenu | trigger | text-align | center | start |
| drawerVersionMenu | trigger | box.y | 112 | 114 |
| drawerVersionMenu | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawerVersionMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | chevron | cursor | default | pointer |
| drawerVersionMenu | chevron | text-align | center | start |
| drawerVersionMenu | chevron | box.y | 120 | 122 |
| drawerVersionMenu | panel | font-size | 16px | 14px |
| drawerVersionMenu | panel | line-height | 24px | 20px |
| drawerVersionMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | panel | box.y | 144 | 146 |
| drawerVersionMenu | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | groupContent | box.y | 144 | 146 |
| drawerVersionMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | menu | box.y | 144 | 146 |
| drawerVersionMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | menuItem | box.y | 144 | 146 |
| drawerVersionMenu | link | padding | 8px | 6px 8px |
| drawerVersionMenu | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | link | text-align | left | start |
| drawerVersionMenu | link | box.y | 144 | 146 |
| drawerVersionMenu | activeLink | padding | 8px | 6px 8px |
| drawerVersionMenu | activeLink | text-align | left | start |
| drawerVersionMenu | activeLink | box.y | 296 | 298 |
| drawerVersionMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | sidebarTrigger | padding | 0px | 4px 0px |
| drawerVersionMenu | sidebarTrigger | gap | 8px | normal |
| drawerVersionMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | cursor | default | pointer |
| drawerVersionMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | sidebarTriggerIcon | cursor | default | pointer |
| drawerVersionMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawerVersionMenu | separator | height | 63px | 16px |
| drawerVersionMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerVersionMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawerVersionMenu | separator | box.y | 0 | 23.5 |
| drawerVersionMenu | separator | box.height | 63 | 16 |
| drawerVersionMenu | breadcrumb | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | breadcrumb | box.width | 90 | 87.17 |
| drawerVersionMenu | breadcrumbList | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerVersionMenu | breadcrumbList | box.width | 90 | 87.17 |
| drawerVersionMenu | breadcrumbItem | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumbItem | gap | 6px | 4px |
| drawerVersionMenu | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerVersionMenu | breadcrumbItem | box.width | 90 | 87.17 |
| drawerVersionMenu | breadcrumbPage | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | breadcrumbPage | box.width | 90 | 87.17 |
| drawerVersionMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | dropdown | display | block | flex |
| drawerVersionMenu | dropdown | height | 106px | 94px |
| drawerVersionMenu | dropdown | margin | 0px | 4px 5px 5px 0px |
| drawerVersionMenu | dropdown | font-size | 16px | 14px |
| drawerVersionMenu | dropdown | line-height | 24px | 20px |
| drawerVersionMenu | dropdown | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | dropdown | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerVersionMenu | dropdown | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerVersionMenu | dropdown | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerVersionMenu | dropdown | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerVersionMenu | dropdown | border-radius | 8px | 10px |
| drawerVersionMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerVersionMenu | dropdown | position | static | fixed |
| drawerVersionMenu | dropdown | top | auto | 0px |
| drawerVersionMenu | dropdown | box.height | 106 | 94 |
| drawerVersionMenu | dropdownItem | height | 32px | 28px |
| drawerVersionMenu | dropdownItem | padding | 6px 8px | 4px 32px 4px 6px |
| drawerVersionMenu | dropdownItem | gap | 8px | 6px |
| drawerVersionMenu | dropdownItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | dropdownItem | border-radius | 6px | 8px |
| drawerVersionMenu | dropdownItem | box.y | 65 | 93 |
| drawerVersionMenu | dropdownItem | box.height | 32 | 28 |
| drawerVersionMenu | dropdownChosen | height | 32px | 28px |
| drawerVersionMenu | dropdownChosen | padding | 6px 8px | 4px 32px 4px 6px |
| drawerVersionMenu | dropdownChosen | gap | 8px | 6px |
| drawerVersionMenu | dropdownChosen | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | dropdownChosen | border-radius | 6px | 8px |
| drawerVersionMenu | dropdownChosen | box.height | 32 | 28 |
| drawerVersionMenu | dropdownCheck | margin | 0px 0px 0px 186px | 0px |
| drawerVersionMenu | dropdownCheck | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| drawerVersionMenu | dropdownCheck | box.y | 73 | 71 |

## gallery-phone-dark, against shadcn's frame-phone-dark

Focus order by name differs. shadcn: Toggle Sidebar → outside the block → Toggle Sidebar. RemixCN: Toggle Sidebar → Preview.

Drawer focus order by name differs. shadcn: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → next.config.js Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Next.js Compiler → Supported Browsers → Turbopack → Community → Contribution Guide → Documentationv1.0.1. RemixCN: Documentationv1.0.1 → input[sidebar-input] → Getting Started → Installation → Project Structure → Build Your Application → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing → Authentication → Deploying → Upgrading → Examples → API Reference → Components → File Conventions → Functions → Configuration Options → CLI → Edge Runtime → Architecture → Accessibility → Fast Refresh → Compiler → Supported Browsers → Bundler → Community → Contribution Guide → Documentationv1.0.1.

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerSectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)","div[collapsible-content] \"InstallationProject Structure\": CSSTransition height 200ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, drawerCloseMotion:

- shadcn: ["input[sidebar-input]: CSSTransition boxShadow 150ms cubic-bezier(0.4, 0, 0.2, 1)","div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"Documentationv1.1.0-alpha\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerVersionMenuMotion:

- shadcn: ["input[sidebar-input]: CSSTransition boxShadow 150ms cubic-bezier(0.4, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"v1.0.1 v1.1.0-alpha v2.0.0-beta1\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"Documentationv1.0.1\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"v1.0.1v1.1.0-alphav2.0.0-beta1\": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, sections, drawerSection, drawerSectionKeyboard, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | links | value | [] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Contribution Guide"] |
| behavior | searchPlaceholder | value | null | Search the docs… |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for button role=tab[tabs-trigger] \"Preview\""] |
| behavior | drawerSearch | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgba(255, 255, 255, 0.04)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)"} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[dropdown-menu-trigger] \"Documentationv1.0.1\""} | {"tag":"dialog","role":null,"modal":null,"name":"c140-title","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerFocusOrder | value | ["starts on button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.0.1\""] | ["starts on button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","button[collapsible-trigger] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[collapsible-trigger] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[collapsible-trigger] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"Configuration Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[collapsible-trigger] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Bundler\"","button[collapsible-trigger] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[sidebar-menu-button] \"Documentationv1.0.1\""] |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":3,"before":{"scroller":0,"scrollerMax":587,"page":0,"lastLinkInView":false},"atEnd":{"scroller":587,"scrollerMax":587,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":587,"scrollerMax":587,"page":0,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":3,"before":{"scroller":0,"scrollerMax":589,"page":0,"lastLinkInView":false,"galleryPage":1337},"atEnd":{"scroller":589,"scrollerMax":589,"page":0,"lastLinkInView":true,"galleryPage":1337},"afterExtraTurn":{"scroller":589,"scrollerMax":589,"page":0,"lastLinkInView":true,"galleryPage":1337}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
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
| rest | separator | height | 63px | 16px |
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 0 | 23.5 |
| rest | separator | box.height | 63 | 16 |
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
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | inner | shown | no | yes |
| drawer | header | height | 104px | 106px |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | header | box.height | 104 | 106 |
| drawer | version | padding | 8px | 6px 8px |
| drawer | version | cursor | default | pointer |
| drawer | version | text-align | left | start |
| drawer | versionLogo | cursor | default | pointer |
| drawer | versionLogo | text-align | left | start |
| drawer | versionLogoIcon | cursor | default | pointer |
| drawer | versionLogoIcon | text-align | left | start |
| drawer | versionText | width | 104px | 94.1719px |
| drawer | versionText | cursor | default | pointer |
| drawer | versionText | text-align | left | start |
| drawer | versionText | box.width | 104 | 94.17 |
| drawer | versionTitle | width | 104px | 94.1719px |
| drawer | versionTitle | cursor | default | pointer |
| drawer | versionTitle | text-align | left | start |
| drawer | versionTitle | box.width | 104 | 94.17 |
| drawer | versionNumber | width | 104px | 94.1719px |
| drawer | versionNumber | cursor | default | pointer |
| drawer | versionNumber | text-align | left | start |
| drawer | versionNumber | box.width | 104 | 94.17 |
| drawer | versionChevron | margin | 0px 0px 0px 87px | 0px 0px 0px 96.8281px |
| drawer | versionChevron | cursor | default | pointer |
| drawer | versionChevron | text-align | left | start |
| drawer | searchForm | height | 32px | 34px |
| drawer | searchForm | font-size | 16px | 14px |
| drawer | searchForm | line-height | 24px | 20px |
| drawer | searchForm | box.height | 32 | 34 |
| drawer | searchGroup | height | 32px | 34px |
| drawer | searchGroup | font-size | 16px | 14px |
| drawer | searchGroup | line-height | 24px | 20px |
| drawer | searchGroup | box.height | 32 | 34 |
| drawer | searchContent | height | 32px | 34px |
| drawer | searchContent | box.height | 32 | 34 |
| drawer | searchInput | display | inline-block | block |
| drawer | searchInput | height | 32px | 34px |
| drawer | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawer | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| drawer | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-radius | 8px | 10px |
| drawer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawer | searchInput | box.height | 32 | 34 |
| drawer | searchIcon | top | 16px | 17px |
| drawer | searchIcon | box.y | 72 | 73 |
| drawer | content | height | 569px | 567px |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | box.y | 104 | 106 |
| drawer | content | box.height | 569 | 567 |
| drawer | collapsible | font-size | 16px | 14px |
| drawer | collapsible | line-height | 24px | 20px |
| drawer | collapsible | box.y | 104 | 106 |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | box.y | 104 | 106 |
| drawer | trigger | padding | 0px 8px | 1px 8px |
| drawer | trigger | gap | normal | 8px |
| drawer | trigger | cursor | default | pointer |
| drawer | trigger | text-align | center | start |
| drawer | trigger | box.y | 112 | 114 |
| drawer | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | center | start |
| drawer | chevron | box.y | 120 | 122 |
| drawer | panel | font-size | 16px | 14px |
| drawer | panel | line-height | 24px | 20px |
| drawer | panel | box.y | 144 | 146 |
| drawer | groupContent | box.y | 144 | 146 |
| drawer | menu | box.y | 144 | 146 |
| drawer | menuItem | box.y | 144 | 146 |
| drawer | link | padding | 8px | 6px 8px |
| drawer | link | text-align | left | start |
| drawer | link | box.y | 144 | 146 |
| drawer | activeLink | padding | 8px | 6px 8px |
| drawer | activeLink | text-align | left | start |
| drawer | activeLink | box.y | 296 | 298 |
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
| drawer | separator | height | 63px | 16px |
| drawer | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawer | separator | box.y | 0 | 23.5 |
| drawer | separator | box.height | 63 | 16 |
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
| drawer | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | menu | value | {"x":8,"y":60,"width":271,"height":106} | {"x":8,"y":60,"width":271,"height":94} |
| drawerVersionMenu | bottomFromTriggerBottom | value | 110 | 98 |
| drawerVersionMenu | roles | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=true","menuitemradio aria-checked=false","menuitemradio aria-checked=false"] |
| drawerVersionMenu | focus | value | div role=menu[dropdown-menu-content] "v1.0.1 v1.1.0-alpha v2.0.0-beta1" | div role=menu[dropdown-menu-content] "v1.0.1v1.1.0-alphav2.0.0-beta1" |
| drawerVersionMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "v1.0.1" | button role=menuitemradio[dropdown-menu-radio-item] "v1.0.1" |
| drawerVersionMenu | beforeEnter | value | div role=menuitem[dropdown-menu-item] "v1.1.0-alpha" | button role=menuitemradio[dropdown-menu-radio-item] "v1.1.0-alpha" |
| drawerVersionMenu | afterEnter | value | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\""} | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[sidebar-menu-button] \"Documentationv1.1.0-alpha\""} |
| drawerVersionMenu | afterPick | value | ["menuitem","menuitem","menuitem"] | ["group","menuitemradio aria-checked=false","menuitemradio aria-checked=true","menuitemradio aria-checked=false"] |
| drawerVersionMenu | afterEscape | value | button[dropdown-menu-trigger] "Documentationv1.1.0-alpha" | button[sidebar-menu-button] "Documentationv1.1.0-alpha" |
| drawerVersionMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | inner | shown | no | yes |
| drawerVersionMenu | header | height | 104px | 106px |
| drawerVersionMenu | header | font-size | 16px | 14px |
| drawerVersionMenu | header | line-height | 24px | 20px |
| drawerVersionMenu | header | box.height | 104 | 106 |
| drawerVersionMenu | version | padding | 8px | 6px 8px |
| drawerVersionMenu | version | cursor | default | pointer |
| drawerVersionMenu | version | text-align | left | start |
| drawerVersionMenu | versionLogo | cursor | default | pointer |
| drawerVersionMenu | versionLogo | text-align | left | start |
| drawerVersionMenu | versionLogoIcon | cursor | default | pointer |
| drawerVersionMenu | versionLogoIcon | text-align | left | start |
| drawerVersionMenu | versionText | width | 104px | 94.1719px |
| drawerVersionMenu | versionText | cursor | default | pointer |
| drawerVersionMenu | versionText | text-align | left | start |
| drawerVersionMenu | versionText | box.width | 104 | 94.17 |
| drawerVersionMenu | versionTitle | width | 104px | 94.1719px |
| drawerVersionMenu | versionTitle | cursor | default | pointer |
| drawerVersionMenu | versionTitle | text-align | left | start |
| drawerVersionMenu | versionTitle | box.width | 104 | 94.17 |
| drawerVersionMenu | versionNumber | width | 104px | 94.1719px |
| drawerVersionMenu | versionNumber | cursor | default | pointer |
| drawerVersionMenu | versionNumber | text-align | left | start |
| drawerVersionMenu | versionNumber | box.width | 104 | 94.17 |
| drawerVersionMenu | versionChevron | margin | 0px 0px 0px 87px | 0px 0px 0px 96.8281px |
| drawerVersionMenu | versionChevron | cursor | default | pointer |
| drawerVersionMenu | versionChevron | text-align | left | start |
| drawerVersionMenu | searchForm | height | 32px | 34px |
| drawerVersionMenu | searchForm | font-size | 16px | 14px |
| drawerVersionMenu | searchForm | line-height | 24px | 20px |
| drawerVersionMenu | searchForm | box.height | 32 | 34 |
| drawerVersionMenu | searchGroup | height | 32px | 34px |
| drawerVersionMenu | searchGroup | font-size | 16px | 14px |
| drawerVersionMenu | searchGroup | line-height | 24px | 20px |
| drawerVersionMenu | searchGroup | box.height | 32 | 34 |
| drawerVersionMenu | searchContent | height | 32px | 34px |
| drawerVersionMenu | searchContent | box.height | 32 | 34 |
| drawerVersionMenu | searchInput | display | inline-block | block |
| drawerVersionMenu | searchInput | height | 32px | 34px |
| drawerVersionMenu | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawerVersionMenu | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| drawerVersionMenu | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-radius | 8px | 10px |
| drawerVersionMenu | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawerVersionMenu | searchInput | box.height | 32 | 34 |
| drawerVersionMenu | searchIcon | top | 16px | 17px |
| drawerVersionMenu | searchIcon | box.y | 72 | 73 |
| drawerVersionMenu | content | height | 569px | 567px |
| drawerVersionMenu | content | font-size | 16px | 14px |
| drawerVersionMenu | content | line-height | 24px | 20px |
| drawerVersionMenu | content | box.y | 104 | 106 |
| drawerVersionMenu | content | box.height | 569 | 567 |
| drawerVersionMenu | collapsible | font-size | 16px | 14px |
| drawerVersionMenu | collapsible | line-height | 24px | 20px |
| drawerVersionMenu | collapsible | box.y | 104 | 106 |
| drawerVersionMenu | group | font-size | 16px | 14px |
| drawerVersionMenu | group | line-height | 24px | 20px |
| drawerVersionMenu | group | box.y | 104 | 106 |
| drawerVersionMenu | trigger | padding | 0px 8px | 1px 8px |
| drawerVersionMenu | trigger | gap | normal | 8px |
| drawerVersionMenu | trigger | cursor | default | pointer |
| drawerVersionMenu | trigger | text-align | center | start |
| drawerVersionMenu | trigger | box.y | 112 | 114 |
| drawerVersionMenu | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawerVersionMenu | chevron | cursor | default | pointer |
| drawerVersionMenu | chevron | text-align | center | start |
| drawerVersionMenu | chevron | box.y | 120 | 122 |
| drawerVersionMenu | panel | font-size | 16px | 14px |
| drawerVersionMenu | panel | line-height | 24px | 20px |
| drawerVersionMenu | panel | box.y | 144 | 146 |
| drawerVersionMenu | groupContent | box.y | 144 | 146 |
| drawerVersionMenu | menu | box.y | 144 | 146 |
| drawerVersionMenu | menuItem | box.y | 144 | 146 |
| drawerVersionMenu | link | padding | 8px | 6px 8px |
| drawerVersionMenu | link | text-align | left | start |
| drawerVersionMenu | link | box.y | 144 | 146 |
| drawerVersionMenu | activeLink | padding | 8px | 6px 8px |
| drawerVersionMenu | activeLink | text-align | left | start |
| drawerVersionMenu | activeLink | box.y | 296 | 298 |
| drawerVersionMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | sidebarTrigger | padding | 0px | 4px 0px |
| drawerVersionMenu | sidebarTrigger | gap | 8px | normal |
| drawerVersionMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerVersionMenu | sidebarTrigger | cursor | default | pointer |
| drawerVersionMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | sidebarTriggerIcon | cursor | default | pointer |
| drawerVersionMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawerVersionMenu | separator | height | 63px | 16px |
| drawerVersionMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerVersionMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerVersionMenu | separator | box.y | 0 | 23.5 |
| drawerVersionMenu | separator | box.height | 63 | 16 |
| drawerVersionMenu | breadcrumb | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | breadcrumb | box.width | 90 | 87.17 |
| drawerVersionMenu | breadcrumbList | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumbList | box.width | 90 | 87.17 |
| drawerVersionMenu | breadcrumbItem | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumbItem | gap | 6px | 4px |
| drawerVersionMenu | breadcrumbItem | box.width | 90 | 87.17 |
| drawerVersionMenu | breadcrumbPage | width | 90px | 87.1719px |
| drawerVersionMenu | breadcrumbPage | box.width | 90 | 87.17 |
| drawerVersionMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | dropdown | display | block | flex |
| drawerVersionMenu | dropdown | height | 106px | 94px |
| drawerVersionMenu | dropdown | margin | 0px | 4px 5px 5px 0px |
| drawerVersionMenu | dropdown | font-size | 16px | 14px |
| drawerVersionMenu | dropdown | line-height | 24px | 20px |
| drawerVersionMenu | dropdown | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerVersionMenu | dropdown | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerVersionMenu | dropdown | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerVersionMenu | dropdown | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerVersionMenu | dropdown | border-radius | 8px | 10px |
| drawerVersionMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerVersionMenu | dropdown | position | static | fixed |
| drawerVersionMenu | dropdown | top | auto | 0px |
| drawerVersionMenu | dropdown | box.height | 106 | 94 |
| drawerVersionMenu | dropdownItem | height | 32px | 28px |
| drawerVersionMenu | dropdownItem | padding | 6px 8px | 4px 32px 4px 6px |
| drawerVersionMenu | dropdownItem | gap | 8px | 6px |
| drawerVersionMenu | dropdownItem | border-radius | 6px | 8px |
| drawerVersionMenu | dropdownItem | box.y | 65 | 93 |
| drawerVersionMenu | dropdownItem | box.height | 32 | 28 |
| drawerVersionMenu | dropdownChosen | height | 32px | 28px |
| drawerVersionMenu | dropdownChosen | padding | 6px 8px | 4px 32px 4px 6px |
| drawerVersionMenu | dropdownChosen | gap | 8px | 6px |
| drawerVersionMenu | dropdownChosen | border-radius | 6px | 8px |
| drawerVersionMenu | dropdownChosen | box.height | 32 | 28 |
| drawerVersionMenu | dropdownCheck | margin | 0px 0px 0px 186px | 0px |
| drawerVersionMenu | dropdownCheck | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| drawerVersionMenu | dropdownCheck | box.y | 73 | 71 |
