# Sidebar 01: shadcn against RemixCN after

Chromium 156.0.8078.4 (shadcn) and 156.0.8078.4 (RemixCN). Colors as painted sRGB; font families left out.

## standalone-desktop-light

Focus order by name, the same on both: Documentationv1.0.1 → input[sidebar-input] → Installation → Project Structure → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing.

Collapsed focus order by name differs. shadcn: Documentationv1.1.0-alpha → input[sidebar-input] → Installation → Project Structure. RemixCN: Toggle Sidebar → Build Your Application → outside the block → Toggle Sidebar.

Same on both: frameShown, frameWidth, frameInnerWidth, background, groups, linkHover, activeHover, pointerPressed, pointer, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | links | value | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","next.config.js Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Next.js Compiler","Supported Browsers","Turbopack"] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler"] |
| behavior | searchPlaceholder | value | Search the docs... | Search the docs… |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\""] | ["button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\""] |
| behavior | versionHover | value | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"default"} | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"pointer"} |
| behavior | search | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(161, 161, 161)","background-color":"rgb(255, 255, 255)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)"} |
| behavior | linkFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} |
| behavior | keyboardEnter | value | {"hash":"","focus":"a[sidebar-menu-button] \"Data Fetching\""} | {"hash":"","focus":"body \"Documentationv1.1.0-alphav1.0.1v1.1.0-al\""} |
| behavior | scrolled | value | {"scrollTop":404,"scrollHeight":1100,"clientHeight":696,"last":"Turbopack"} | {"scrollTop":404,"scrollHeight":1100,"clientHeight":696,"last":"Bundler"} |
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
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | groupLabel | gap | normal | 8px |
| rest | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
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
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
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
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsed | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | link | padding | 8px | 6px 8px |
| collapsed | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | link | text-align | left | start |
| collapsed | activeLink | padding | 8px | 6px 8px |
| collapsed | activeLink | text-align | left | start |
| collapsed | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | rail | background-color | rgba(246, 246, 246, 0.11) | rgba(0, 0, 0, 0) |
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
| collapsed | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgb(229, 229, 229) |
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
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Documentationv1.1.0-alphav1.0.1v1.1.0-al\"","button[sidebar-trigger] \"Toggle Sidebar\""] |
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
| versionMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | groupLabel | gap | normal | 8px |
| versionMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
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
| versionMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| versionMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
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

Focus order by name, the same on both: Documentationv1.0.1 → input[sidebar-input] → Installation → Project Structure → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing.

Collapsed focus order by name differs. shadcn: Documentationv1.1.0-alpha → input[sidebar-input] → Installation → Project Structure. RemixCN: Toggle Sidebar → Build Your Application → outside the block → Toggle Sidebar.

Same on both: frameShown, frameWidth, frameInnerWidth, groups, linkHover, activeHover, pointerPressed, pointer, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | links | value | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","next.config.js Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Next.js Compiler","Supported Browsers","Turbopack"] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler"] |
| behavior | searchPlaceholder | value | Search the docs... | Search the docs… |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\""] | ["button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\""] |
| behavior | versionHover | value | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"default"} | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"pointer"} |
| behavior | search | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgba(255, 255, 255, 0.04)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)"} |
| behavior | linkFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} |
| behavior | keyboardEnter | value | {"hash":"","focus":"a[sidebar-menu-button] \"Data Fetching\""} | {"hash":"","focus":"body \"Documentationv1.1.0-alphav1.0.1v1.1.0-al\""} |
| behavior | scrolled | value | {"scrollTop":404,"scrollHeight":1100,"clientHeight":696,"last":"Turbopack"} | {"scrollTop":404,"scrollHeight":1100,"clientHeight":696,"last":"Bundler"} |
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
| rest | groupLabel | gap | normal | 8px |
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
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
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
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | link | padding | 8px | 6px 8px |
| collapsed | link | text-align | left | start |
| collapsed | activeLink | padding | 8px | 6px 8px |
| collapsed | activeLink | text-align | left | start |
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
| collapsed | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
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
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Documentationv1.1.0-alphav1.0.1v1.1.0-al\"","button[sidebar-trigger] \"Toggle Sidebar\""] |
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
| versionMenu | groupLabel | gap | normal | 8px |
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
| versionMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| versionMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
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

Focus order by name, the same on both: Documentationv1.0.1 → input[sidebar-input] → Installation → Project Structure → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing.

Collapsed focus order by name differs. shadcn: Documentationv1.1.0-alpha → input[sidebar-input] → Installation → Project Structure. RemixCN: Toggle Sidebar → Build Your Application → outside the block → Toggle Sidebar.

Same on both: frameShown, frameWidth, frameInnerWidth, background, groups, linkHover, activeHover, pointerPressed, pointer, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | links | value | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","next.config.js Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Next.js Compiler","Supported Browsers","Turbopack"] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler"] |
| behavior | searchPlaceholder | value | Search the docs... | Search the docs… |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\""] | ["button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\""] |
| behavior | versionHover | value | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"default"} | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"pointer"} |
| behavior | search | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(161, 161, 161)","background-color":"rgb(255, 255, 255)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)"} |
| behavior | linkFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} |
| behavior | keyboardEnter | value | {"hash":"","focus":"a[sidebar-menu-button] \"Data Fetching\""} | {"hash":"","focus":"body \"Documentationv1.1.0-alphav1.0.1v1.1.0-al\""} |
| behavior | scrolled | value | {"scrollTop":180,"scrollHeight":1100,"clientHeight":920,"last":"Turbopack"} | {"scrollTop":180,"scrollHeight":1100,"clientHeight":920,"last":"Bundler"} |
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
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | groupLabel | gap | normal | 8px |
| rest | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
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
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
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
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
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
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Documentationv1.1.0-alphav1.0.1v1.1.0-al\"","button[sidebar-trigger] \"Toggle Sidebar\""] |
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
| versionMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | groupLabel | gap | normal | 8px |
| versionMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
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
| versionMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| versionMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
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

Focus order by name, the same on both: Documentationv1.0.1 → input[sidebar-input] → Installation → Project Structure → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing.

Collapsed focus order by name differs. shadcn: Documentationv1.1.0-alpha → input[sidebar-input] → Installation → Project Structure. RemixCN: Toggle Sidebar → Build Your Application → outside the block → Toggle Sidebar.

Same on both: frameShown, frameWidth, frameInnerWidth, groups, linkHover, activeHover, pointerPressed, pointer, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | links | value | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","next.config.js Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Next.js Compiler","Supported Browsers","Turbopack"] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler"] |
| behavior | searchPlaceholder | value | Search the docs... | Search the docs… |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\""] | ["button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\""] |
| behavior | versionHover | value | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"default"} | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"pointer"} |
| behavior | search | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgba(255, 255, 255, 0.04)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)"} |
| behavior | linkFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} |
| behavior | keyboardEnter | value | {"hash":"","focus":"a[sidebar-menu-button] \"Data Fetching\""} | {"hash":"","focus":"body \"Documentationv1.1.0-alphav1.0.1v1.1.0-al\""} |
| behavior | scrolled | value | {"scrollTop":180,"scrollHeight":1100,"clientHeight":920,"last":"Turbopack"} | {"scrollTop":180,"scrollHeight":1100,"clientHeight":920,"last":"Bundler"} |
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
| rest | groupLabel | gap | normal | 8px |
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
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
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
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | link | padding | 8px | 6px 8px |
| collapsed | link | text-align | left | start |
| collapsed | activeLink | padding | 8px | 6px 8px |
| collapsed | activeLink | text-align | left | start |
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
| collapsed | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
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
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","a[breadcrumb-link] \"Build Your Application\"","body \"Documentationv1.1.0-alphav1.0.1v1.1.0-al\"","button[sidebar-trigger] \"Toggle Sidebar\""] |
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
| versionMenu | groupLabel | gap | normal | 8px |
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
| versionMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| versionMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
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

Focus order by name, the same on both: Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block.

Drawer focus order by name, the same on both: input[sidebar-input] → Installation → Project Structure → Routing → Data Fetching → Rendering → Caching → Styling.

Same on both: frameShown, frameWidth, frameInnerWidth, background, drawerFocusOrder, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | groups | value | [] | ["Getting Started","Build Your Application","API Reference","Architecture"] |
| behavior | links | value | [] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler"] |
| behavior | searchPlaceholder | value | null | Search the docs… |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\""] |
| behavior | drawerSearch | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(161, 161, 161)","background-color":"rgb(255, 255, 255)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)"} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[dropdown-menu-trigger] \"Documentationv1.0.1\""} | {"tag":"dialog","role":null,"modal":null,"name":"c114-title","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerScrolled | value | {"scrollTop":360,"scrollHeight":1100,"clientHeight":740,"last":"Turbopack"} | {"scrollTop":362,"scrollHeight":1100,"clientHeight":738,"last":"Bundler"} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerMotion | value | {"open":{"animations":[{"kind":"CSSAnimation","name":"enter","target":"div[sheet-overlay]","duration":150,"delay":0,"easing":"linear"},{"kind":"CSSAnimation","name":"enter","target":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar","duration":500,"delay":0,"easing":"linear"}],"settledAfter":481},"close":{"animations":[{"kind":"CSSAnimation","name":"exit","target":"div[sheet-overlay]","duration":150,"delay":0,"easing":"linear"},{"kind":"CSSAnimation","name":"exit","target":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar","duration":300,"delay":0,"easing":"linear"}],"settledAfter":232},"closed":true} | {"open":{"animations":[{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":298},"close":{"animations":[{"kind":"CSSTransition","name":"display","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"overlay","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-trigger] \"Toggle Sidebar\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":212},"closed":true} |
| behavior | drawerLink | value | {"pointer":{"drawerOpen":true,"focus":"a[sidebar-menu-button] \"Routing\"","hash":""},"keyboard":{"drawerOpen":true,"focus":"a[sidebar-menu-button] \"Rendering\"","hash":""}} | {"pointer":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""},"keyboard":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""}} |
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
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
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
| drawer | version | outline | none | rgb(115, 115, 115) solid 2px |
| drawer | version | outline-offset | 0px | 2px |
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
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | group | box.y | 104 | 106 |
| drawer | groupLabel | gap | normal | 8px |
| drawer | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawer | groupLabel | box.y | 112 | 114 |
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
| drawer | activeLink | box.y | 304 | 306 |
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
| drawer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgb(229, 229, 229) |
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
| drawerVersionMenu | group | font-size | 16px | 14px |
| drawerVersionMenu | group | line-height | 24px | 20px |
| drawerVersionMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | group | box.y | 104 | 106 |
| drawerVersionMenu | groupLabel | gap | normal | 8px |
| drawerVersionMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawerVersionMenu | groupLabel | box.y | 112 | 114 |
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
| drawerVersionMenu | activeLink | box.y | 304 | 306 |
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
| drawerVersionMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerVersionMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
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

Focus order by name, the same on both: Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block.

Drawer focus order by name, the same on both: input[sidebar-input] → Installation → Project Structure → Routing → Data Fetching → Rendering → Caching → Styling.

Same on both: frameShown, frameWidth, frameInnerWidth, drawerFocusOrder, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | groups | value | [] | ["Getting Started","Build Your Application","API Reference","Architecture"] |
| behavior | links | value | [] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler"] |
| behavior | searchPlaceholder | value | null | Search the docs… |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\""] |
| behavior | drawerSearch | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgba(255, 255, 255, 0.04)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)"} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[dropdown-menu-trigger] \"Documentationv1.0.1\""} | {"tag":"dialog","role":null,"modal":null,"name":"c114-title","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerScrolled | value | {"scrollTop":360,"scrollHeight":1100,"clientHeight":740,"last":"Turbopack"} | {"scrollTop":362,"scrollHeight":1100,"clientHeight":738,"last":"Bundler"} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerMotion | value | {"open":{"animations":[{"kind":"CSSAnimation","name":"enter","target":"div[sheet-overlay]","duration":150,"delay":0,"easing":"linear"},{"kind":"CSSAnimation","name":"enter","target":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar","duration":500,"delay":0,"easing":"linear"}],"settledAfter":468},"close":{"animations":[{"kind":"CSSAnimation","name":"exit","target":"div[sheet-overlay]","duration":150,"delay":0,"easing":"linear"},{"kind":"CSSAnimation","name":"exit","target":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar","duration":300,"delay":0,"easing":"linear"}],"settledAfter":268},"closed":true} | {"open":{"animations":[{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":201},"close":{"animations":[{"kind":"CSSTransition","name":"display","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"overlay","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-trigger] \"Toggle Sidebar\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":187},"closed":true} |
| behavior | drawerLink | value | {"pointer":{"drawerOpen":true,"focus":"a[sidebar-menu-button] \"Routing\"","hash":""},"keyboard":{"drawerOpen":true,"focus":"a[sidebar-menu-button] \"Rendering\"","hash":""}} | {"pointer":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""},"keyboard":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""}} |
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
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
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
| drawer | version | outline | none | rgb(115, 115, 115) solid 2px |
| drawer | version | outline-offset | 0px | 2px |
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
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | box.y | 104 | 106 |
| drawer | groupLabel | gap | normal | 8px |
| drawer | groupLabel | box.y | 112 | 114 |
| drawer | groupContent | box.y | 144 | 146 |
| drawer | menu | box.y | 144 | 146 |
| drawer | menuItem | box.y | 144 | 146 |
| drawer | link | padding | 8px | 6px 8px |
| drawer | link | text-align | left | start |
| drawer | link | box.y | 144 | 146 |
| drawer | activeLink | padding | 8px | 6px 8px |
| drawer | activeLink | text-align | left | start |
| drawer | activeLink | box.y | 304 | 306 |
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
| drawer | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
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
| drawerVersionMenu | group | font-size | 16px | 14px |
| drawerVersionMenu | group | line-height | 24px | 20px |
| drawerVersionMenu | group | box.y | 104 | 106 |
| drawerVersionMenu | groupLabel | gap | normal | 8px |
| drawerVersionMenu | groupLabel | box.y | 112 | 114 |
| drawerVersionMenu | groupContent | box.y | 144 | 146 |
| drawerVersionMenu | menu | box.y | 144 | 146 |
| drawerVersionMenu | menuItem | box.y | 144 | 146 |
| drawerVersionMenu | link | padding | 8px | 6px 8px |
| drawerVersionMenu | link | text-align | left | start |
| drawerVersionMenu | link | box.y | 144 | 146 |
| drawerVersionMenu | activeLink | padding | 8px | 6px 8px |
| drawerVersionMenu | activeLink | text-align | left | start |
| drawerVersionMenu | activeLink | box.y | 304 | 306 |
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
| drawerVersionMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerVersionMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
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

Focus order by name, the same on both: Documentationv1.0.1 → input[sidebar-input] → Installation → Project Structure → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing.

Collapsed focus order by name differs. shadcn: Documentationv1.1.0-alpha → input[sidebar-input] → Installation → Project Structure. RemixCN: Documentationv1.0.1 → input[sidebar-input] → Installation → Project Structure.

Same on both: frameShown, frameWidth, frameInnerWidth, background, groups, linkHover, activeHover, pointerPressed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | links | value | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","next.config.js Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Next.js Compiler","Supported Browsers","Turbopack"] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler"] |
| behavior | searchPlaceholder | value | Search the docs... | Search the docs… |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\""] | ["button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\""] |
| behavior | versionHover | value | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"default"} | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"pointer"} |
| behavior | search | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(161, 161, 161)","background-color":"rgb(255, 255, 255)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)"} |
| behavior | pointer | value | {"hash":"","focus":"a[sidebar-menu-button] \"Routing\"","active":["Data Fetching"]} | {"hash":"","focus":"button[sidebar-trigger] \"Toggle Sidebar\"","active":["Data Fetching"]} |
| behavior | linkFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} |
| behavior | keyboardEnter | value | {"hash":"","focus":"a[sidebar-menu-button] \"Data Fetching\""} | {"hash":"","focus":"button[sidebar-trigger] \"Toggle Sidebar\""} |
| behavior | scrolled | value | {"scrollTop":274,"scrollHeight":1100,"clientHeight":826,"last":"Turbopack"} | {"scrollTop":274,"scrollHeight":1100,"clientHeight":826,"last":"Bundler"} |
| behavior | reopened | value | expanded | collapsed |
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
| rest | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | groupLabel | gap | normal | 8px |
| rest | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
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
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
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
| collapsed | gap | width | 0px | 256px |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | box.width | 0 | 256 |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | container | box.x | -256 | 0 |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | box.x | -256 | 0 |
| collapsed | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | header | box.x | -256 | 0 |
| collapsed | version | padding | 8px | 6px 8px |
| collapsed | version | color | rgb(0, 0, 0) | rgb(23, 23, 23) |
| collapsed | version | background-color | rgba(0, 0, 0, 0) | rgb(245, 245, 245) |
| collapsed | version | cursor | default | pointer |
| collapsed | version | text-align | left | start |
| collapsed | version | box.x | -248 | 8 |
| collapsed | versionLogo | cursor | default | pointer |
| collapsed | versionLogo | text-align | left | start |
| collapsed | versionLogo | box.x | -240 | 16 |
| collapsed | versionLogoIcon | cursor | default | pointer |
| collapsed | versionLogoIcon | text-align | left | start |
| collapsed | versionLogoIcon | box.x | -232 | 24 |
| collapsed | versionText | width | 104px | 94.1719px |
| collapsed | versionText | color | rgb(0, 0, 0) | rgb(23, 23, 23) |
| collapsed | versionText | cursor | default | pointer |
| collapsed | versionText | text-align | left | start |
| collapsed | versionText | box.x | -200 | 56 |
| collapsed | versionText | box.width | 104 | 94.17 |
| collapsed | versionTitle | width | 104px | 94.1719px |
| collapsed | versionTitle | color | rgb(0, 0, 0) | rgb(23, 23, 23) |
| collapsed | versionTitle | cursor | default | pointer |
| collapsed | versionTitle | text-align | left | start |
| collapsed | versionTitle | box.x | -200 | 56 |
| collapsed | versionTitle | box.width | 104 | 94.17 |
| collapsed | versionNumber | width | 104px | 94.1719px |
| collapsed | versionNumber | color | rgb(0, 0, 0) | rgb(23, 23, 23) |
| collapsed | versionNumber | cursor | default | pointer |
| collapsed | versionNumber | text-align | left | start |
| collapsed | versionNumber | box.x | -200 | 56 |
| collapsed | versionNumber | box.width | 104 | 94.17 |
| collapsed | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| collapsed | versionChevron | color | rgb(0, 0, 0) | rgb(23, 23, 23) |
| collapsed | versionChevron | cursor | default | pointer |
| collapsed | versionChevron | text-align | left | start |
| collapsed | versionChevron | box.x | -33 | 223 |
| collapsed | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchForm | box.x | -248 | 8 |
| collapsed | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchGroup | box.x | -248 | 8 |
| collapsed | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchContent | box.x | -240 | 16 |
| collapsed | searchInput | display | inline-block | block |
| collapsed | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| collapsed | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| collapsed | searchInput | border-radius | 8px | 10px |
| collapsed | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| collapsed | searchInput | box.x | -240 | 16 |
| collapsed | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | searchIcon | box.x | -232 | 24 |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | content | box.x | -256 | 0 |
| collapsed | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | group | box.x | -256 | 0 |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| collapsed | groupLabel | box.x | -248 | 8 |
| collapsed | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | groupContent | box.x | -248 | 8 |
| collapsed | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menu | box.x | -248 | 8 |
| collapsed | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menuItem | box.x | -248 | 8 |
| collapsed | link | padding | 8px | 6px 8px |
| collapsed | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | link | text-align | left | start |
| collapsed | link | box.x | -248 | 8 |
| collapsed | activeLink | padding | 8px | 6px 8px |
| collapsed | activeLink | text-align | left | start |
| collapsed | activeLink | box.x | -248 | 8 |
| collapsed | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | rail | cursor | e-resize | w-resize |
| collapsed | rail | box.x | -9 | 247 |
| collapsed | inset | width | 1186px | 930px |
| collapsed | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inset | box.x | 0 | 256 |
| collapsed | inset | box.width | 1186 | 930 |
| collapsed | insetHeader | width | 1186px | 930px |
| collapsed | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | insetHeader | box.x | 0 | 256 |
| collapsed | insetHeader | box.width | 1186 | 930 |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTrigger | box.x | 12 | 268 |
| collapsed | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | box.x | 18 | 274 |
| collapsed | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsed | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsed | separator | box.x | 48 | 304 |
| collapsed | breadcrumb | width | 263px | 247.844px |
| collapsed | breadcrumb | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumb | box.x | 65 | 321 |
| collapsed | breadcrumb | box.width | 263 | 247.84 |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbList | box.x | 65 | 321 |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbItem | display | block | flex |
| collapsed | breadcrumbItem | width | 139px | 134.672px |
| collapsed | breadcrumbItem | gap | 6px | 4px |
| collapsed | breadcrumbItem | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbItem | box.x | 65 | 321 |
| collapsed | breadcrumbItem | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | display | inline | block |
| collapsed | breadcrumbLink | width | auto | 134.672px |
| collapsed | breadcrumbLink | height | auto | 20px |
| collapsed | breadcrumbLink | color | rgb(114, 114, 114) | rgb(110, 111, 111) |
| collapsed | breadcrumbLink | box.x | 65 | 321 |
| collapsed | breadcrumbLink | box.y | 22.5 | 21.5 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparator | box.x | 214 | 461.67 |
| collapsed | breadcrumbSeparatorIcon | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | breadcrumbSeparatorIcon | box.x | 214 | 461.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumbPage | box.x | 238 | 481.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | width | 1186px | 930px |
| collapsed | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | body | box.x | 0 | 256 |
| collapsed | body | box.width | 1186 | 930 |
| collapsed | tile | width | 1154px | 898px |
| collapsed | tile | height | 210.375px | 162.375px |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | box.x | 16 | 272 |
| collapsed | tile | box.width | 1154 | 898 |
| collapsed | tile | box.height | 210.38 | 162.38 |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\""] | ["button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\""] |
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
| versionMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | groupLabel | gap | normal | 8px |
| versionMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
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
| versionMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| versionMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| versionMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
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

Focus order by name, the same on both: Documentationv1.0.1 → input[sidebar-input] → Installation → Project Structure → Routing → Data Fetching → Rendering → Caching → Styling → Optimizing → Configuring → Testing.

Collapsed focus order by name differs. shadcn: Documentationv1.1.0-alpha → input[sidebar-input] → Installation → Project Structure. RemixCN: Documentationv1.0.1 → input[sidebar-input] → Installation → Project Structure.

Same on both: frameShown, frameWidth, frameInnerWidth, groups, linkHover, activeHover, pointerPressed, pointer.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | links | value | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","next.config.js Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Next.js Compiler","Supported Browsers","Turbopack"] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler"] |
| behavior | searchPlaceholder | value | Search the docs... | Search the docs… |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\""] | ["button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\""] |
| behavior | versionHover | value | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"default"} | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"pointer"} |
| behavior | search | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgba(255, 255, 255, 0.04)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)"} |
| behavior | linkFocus | value | {"focused":true,"outline":"none","outline-offset":"1px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} |
| behavior | keyboardEnter | value | {"hash":"","focus":"a[sidebar-menu-button] \"Data Fetching\""} | {"hash":"","focus":"button[sidebar-trigger] \"Toggle Sidebar\""} |
| behavior | scrolled | value | {"scrollTop":274,"scrollHeight":1100,"clientHeight":826,"last":"Turbopack"} | {"scrollTop":274,"scrollHeight":1100,"clientHeight":826,"last":"Bundler"} |
| behavior | reopened | value | expanded | collapsed |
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
| rest | groupLabel | gap | normal | 8px |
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
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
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
| collapsed | gap | width | 0px | 256px |
| collapsed | gap | box.width | 0 | 256 |
| collapsed | container | box.x | -256 | 0 |
| collapsed | inner | box.x | -256 | 0 |
| collapsed | header | box.x | -256 | 0 |
| collapsed | version | padding | 8px | 6px 8px |
| collapsed | version | background-color | rgba(0, 0, 0, 0) | rgba(38, 38, 38, 0.31) |
| collapsed | version | cursor | default | pointer |
| collapsed | version | text-align | left | start |
| collapsed | version | box.x | -248 | 8 |
| collapsed | versionLogo | cursor | default | pointer |
| collapsed | versionLogo | text-align | left | start |
| collapsed | versionLogo | box.x | -240 | 16 |
| collapsed | versionLogoIcon | cursor | default | pointer |
| collapsed | versionLogoIcon | text-align | left | start |
| collapsed | versionLogoIcon | box.x | -232 | 24 |
| collapsed | versionText | width | 104px | 94.1719px |
| collapsed | versionText | cursor | default | pointer |
| collapsed | versionText | text-align | left | start |
| collapsed | versionText | box.x | -200 | 56 |
| collapsed | versionText | box.width | 104 | 94.17 |
| collapsed | versionTitle | width | 104px | 94.1719px |
| collapsed | versionTitle | cursor | default | pointer |
| collapsed | versionTitle | text-align | left | start |
| collapsed | versionTitle | box.x | -200 | 56 |
| collapsed | versionTitle | box.width | 104 | 94.17 |
| collapsed | versionNumber | width | 104px | 94.1719px |
| collapsed | versionNumber | cursor | default | pointer |
| collapsed | versionNumber | text-align | left | start |
| collapsed | versionNumber | box.x | -200 | 56 |
| collapsed | versionNumber | box.width | 104 | 94.17 |
| collapsed | versionChevron | margin | 0px 0px 0px 55px | 0px 0px 0px 64.8281px |
| collapsed | versionChevron | cursor | default | pointer |
| collapsed | versionChevron | text-align | left | start |
| collapsed | versionChevron | box.x | -33 | 223 |
| collapsed | searchForm | box.x | -248 | 8 |
| collapsed | searchGroup | box.x | -248 | 8 |
| collapsed | searchContent | box.x | -240 | 16 |
| collapsed | searchInput | display | inline-block | block |
| collapsed | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| collapsed | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| collapsed | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| collapsed | searchInput | border-radius | 8px | 10px |
| collapsed | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| collapsed | searchInput | box.x | -240 | 16 |
| collapsed | searchIcon | box.x | -232 | 24 |
| collapsed | content | box.x | -256 | 0 |
| collapsed | group | box.x | -256 | 0 |
| collapsed | groupLabel | gap | normal | 8px |
| collapsed | groupLabel | box.x | -248 | 8 |
| collapsed | groupContent | box.x | -248 | 8 |
| collapsed | menu | box.x | -248 | 8 |
| collapsed | menuItem | box.x | -248 | 8 |
| collapsed | link | padding | 8px | 6px 8px |
| collapsed | link | text-align | left | start |
| collapsed | link | box.x | -248 | 8 |
| collapsed | activeLink | padding | 8px | 6px 8px |
| collapsed | activeLink | text-align | left | start |
| collapsed | activeLink | box.x | -248 | 8 |
| collapsed | rail | cursor | e-resize | w-resize |
| collapsed | rail | box.x | -9 | 247 |
| collapsed | inset | width | 1186px | 930px |
| collapsed | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | inset | box.x | 0 | 256 |
| collapsed | inset | box.width | 1186 | 930 |
| collapsed | insetHeader | width | 1186px | 930px |
| collapsed | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | insetHeader | box.x | 0 | 256 |
| collapsed | insetHeader | box.width | 1186 | 930 |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTrigger | box.x | 12 | 268 |
| collapsed | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | box.x | 18 | 274 |
| collapsed | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsed | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsed | separator | box.x | 48 | 304 |
| collapsed | breadcrumb | width | 263px | 247.844px |
| collapsed | breadcrumb | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | breadcrumb | box.x | 65 | 321 |
| collapsed | breadcrumb | box.width | 263 | 247.84 |
| collapsed | breadcrumbList | width | 263px | 247.844px |
| collapsed | breadcrumbList | gap | 10px | 6px |
| collapsed | breadcrumbList | box.x | 65 | 321 |
| collapsed | breadcrumbList | box.width | 263 | 247.84 |
| collapsed | breadcrumbItem | display | block | flex |
| collapsed | breadcrumbItem | width | 139px | 134.672px |
| collapsed | breadcrumbItem | gap | 6px | 4px |
| collapsed | breadcrumbItem | box.x | 65 | 321 |
| collapsed | breadcrumbItem | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | display | inline | block |
| collapsed | breadcrumbLink | width | auto | 134.672px |
| collapsed | breadcrumbLink | height | auto | 20px |
| collapsed | breadcrumbLink | box.x | 65 | 321 |
| collapsed | breadcrumbLink | box.y | 22.5 | 21.5 |
| collapsed | breadcrumbLink | box.width | 139 | 134.67 |
| collapsed | breadcrumbLink | box.height | 18 | 20 |
| collapsed | breadcrumbSeparator | display | block | flex |
| collapsed | breadcrumbSeparator | box.x | 214 | 461.67 |
| collapsed | breadcrumbSeparatorIcon | box.x | 214 | 461.67 |
| collapsed | breadcrumbPage | width | 90px | 87.1719px |
| collapsed | breadcrumbPage | box.x | 238 | 481.67 |
| collapsed | breadcrumbPage | box.width | 90 | 87.17 |
| collapsed | body | width | 1186px | 930px |
| collapsed | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | body | box.x | 0 | 256 |
| collapsed | body | box.width | 1186 | 930 |
| collapsed | tile | width | 1154px | 898px |
| collapsed | tile | height | 210.375px | 162.375px |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | box.x | 16 | 272 |
| collapsed | tile | box.width | 1154 | 898 |
| collapsed | tile | box.height | 210.38 | 162.38 |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"Documentationv1.1.0-alpha\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\""] | ["button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\""] |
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
| versionMenu | groupLabel | gap | normal | 8px |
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
| versionMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| versionMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| versionMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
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

## gallery-tablet-light

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | frameShown | value | false | true |
| behavior | frameWidth | value | null | 718 |
| behavior | frameInnerWidth | value | null | 718 |
| behavior | background | value | null | rgb(255, 255, 255) |
| behavior | groups | value | null | ["Getting Started","Build Your Application","API Reference","Architecture"] |
| behavior | links | value | null | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler"] |
| behavior | searchPlaceholder | value | null | Search the docs… |
| behavior | focusOrder | value | null | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\""] |
| behavior | drawerSearch | value | null | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)"} |
| behavior | drawer | value | null | {"tag":"dialog","role":null,"modal":null,"name":"c114-title","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerFocusOrder | value | null | ["input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\""] |
| behavior | drawerScrolled | value | null | {"scrollTop":389,"scrollHeight":1100,"clientHeight":711,"last":"Bundler"} |
| behavior | drawerStillOpen | value | null | 1 |
| behavior | drawerClosedFocus | value | null | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerClosed | value | null | true |
| behavior | drawerMotion | value | null | {"open":{"animations":[{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":243},"close":{"animations":[{"kind":"CSSTransition","name":"display","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"overlay","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-trigger] \"Toggle Sidebar\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":188},"closed":true} |
| behavior | drawerLink | value | null | {"pointer":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""},"keyboard":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""}} |
| drawerVersionMenu | menu | value | null | {"x":8,"y":60,"width":271,"height":94} |
| drawerVersionMenu | gapFromTriggerEnd | value | null | -271 |
| drawerVersionMenu | topFromTriggerTop | value | null | 52 |
| drawerVersionMenu | bottomFromTriggerBottom | value | null | 98 |
| drawerVersionMenu | endFromTriggerEnd | value | null | 0 |
| drawerVersionMenu | items | value | null | ["v1.0.1","v1.1.0-alpha","v2.0.0-beta1"] |
| drawerVersionMenu | roles | value | null | ["group","menuitemradio aria-checked=true","menuitemradio aria-checked=false","menuitemradio aria-checked=false"] |
| drawerVersionMenu | focus | value | null | div role=menu[dropdown-menu-content] "v1.0.1v1.1.0-alphav2.0.0-beta1" |
| drawerVersionMenu | triggerOpen | value | null | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} |
| drawerVersionMenu | afterArrowDown | value | null | button role=menuitemradio[dropdown-menu-radio-item] "v1.0.1" |
| drawerVersionMenu | beforeEnter | value | null | button role=menuitemradio[dropdown-menu-radio-item] "v1.1.0-alpha" |
| drawerVersionMenu | afterEnter | value | null | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[sidebar-menu-button] \"Documentationv1.1.0-alpha\""} |
| drawerVersionMenu | afterPick | value | null | ["group","menuitemradio aria-checked=false","menuitemradio aria-checked=true","menuitemradio aria-checked=false"] |
| drawerVersionMenu | afterEscape | value | null | button[sidebar-menu-button] "Documentationv1.1.0-alpha" |
| drawerVersionMenu | closed | value | null | true |

## gallery-tablet-dark

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | frameShown | value | false | true |
| behavior | frameWidth | value | null | 718 |
| behavior | frameInnerWidth | value | null | 718 |
| behavior | background | value | null | rgb(10, 10, 10) |
| behavior | groups | value | null | ["Getting Started","Build Your Application","API Reference","Architecture"] |
| behavior | links | value | null | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler"] |
| behavior | searchPlaceholder | value | null | Search the docs… |
| behavior | focusOrder | value | null | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\""] |
| behavior | drawerSearch | value | null | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)"} |
| behavior | drawer | value | null | {"tag":"dialog","role":null,"modal":null,"name":"c114-title","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerFocusOrder | value | null | ["input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\""] |
| behavior | drawerScrolled | value | null | {"scrollTop":389,"scrollHeight":1100,"clientHeight":711,"last":"Bundler"} |
| behavior | drawerStillOpen | value | null | 1 |
| behavior | drawerClosedFocus | value | null | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerClosed | value | null | true |
| behavior | drawerMotion | value | null | {"open":{"animations":[{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":220},"close":{"animations":[{"kind":"CSSTransition","name":"display","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"overlay","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-trigger] \"Toggle Sidebar\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":232},"closed":true} |
| behavior | drawerLink | value | null | {"pointer":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""},"keyboard":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""}} |
| drawerVersionMenu | menu | value | null | {"x":8,"y":60,"width":271,"height":94} |
| drawerVersionMenu | gapFromTriggerEnd | value | null | -271 |
| drawerVersionMenu | topFromTriggerTop | value | null | 52 |
| drawerVersionMenu | bottomFromTriggerBottom | value | null | 98 |
| drawerVersionMenu | endFromTriggerEnd | value | null | 0 |
| drawerVersionMenu | items | value | null | ["v1.0.1","v1.1.0-alpha","v2.0.0-beta1"] |
| drawerVersionMenu | roles | value | null | ["group","menuitemradio aria-checked=true","menuitemradio aria-checked=false","menuitemradio aria-checked=false"] |
| drawerVersionMenu | focus | value | null | div role=menu[dropdown-menu-content] "v1.0.1v1.1.0-alphav2.0.0-beta1" |
| drawerVersionMenu | triggerOpen | value | null | {"background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} |
| drawerVersionMenu | afterArrowDown | value | null | button role=menuitemradio[dropdown-menu-radio-item] "v1.0.1" |
| drawerVersionMenu | beforeEnter | value | null | button role=menuitemradio[dropdown-menu-radio-item] "v1.1.0-alpha" |
| drawerVersionMenu | afterEnter | value | null | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[sidebar-menu-button] \"Documentationv1.1.0-alpha\""} |
| drawerVersionMenu | afterPick | value | null | ["group","menuitemradio aria-checked=false","menuitemradio aria-checked=true","menuitemradio aria-checked=false"] |
| drawerVersionMenu | afterEscape | value | null | button[sidebar-menu-button] "Documentationv1.1.0-alpha" |
| drawerVersionMenu | closed | value | null | true |

## gallery-phone-light

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | frameShown | value | false | true |
| behavior | frameWidth | value | null | 340 |
| behavior | frameInnerWidth | value | null | 340 |
| behavior | background | value | null | rgb(255, 255, 255) |
| behavior | groups | value | null | ["Getting Started","Build Your Application","API Reference","Architecture"] |
| behavior | links | value | null | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler"] |
| behavior | searchPlaceholder | value | null | Search the docs… |
| behavior | focusOrder | value | null | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\""] |
| behavior | drawerSearch | value | null | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)"} |
| behavior | drawer | value | null | {"tag":"dialog","role":null,"modal":null,"name":"c114-title","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerFocusOrder | value | null | ["input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\""] |
| behavior | drawerScrolled | value | null | {"scrollTop":533,"scrollHeight":1100,"clientHeight":567,"last":"Bundler"} |
| behavior | drawerStillOpen | value | null | 1 |
| behavior | drawerClosedFocus | value | null | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerClosed | value | null | true |
| behavior | drawerMotion | value | null | {"open":{"animations":[{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":191},"close":{"animations":[{"kind":"CSSTransition","name":"display","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"overlay","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-trigger] \"Toggle Sidebar\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":171},"closed":true} |
| behavior | drawerLink | value | null | {"pointer":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""},"keyboard":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""}} |
| drawerVersionMenu | menu | value | null | {"x":8,"y":60,"width":271,"height":94} |
| drawerVersionMenu | gapFromTriggerEnd | value | null | -271 |
| drawerVersionMenu | topFromTriggerTop | value | null | 52 |
| drawerVersionMenu | bottomFromTriggerBottom | value | null | 98 |
| drawerVersionMenu | endFromTriggerEnd | value | null | 0 |
| drawerVersionMenu | items | value | null | ["v1.0.1","v1.1.0-alpha","v2.0.0-beta1"] |
| drawerVersionMenu | roles | value | null | ["group","menuitemradio aria-checked=true","menuitemradio aria-checked=false","menuitemradio aria-checked=false"] |
| drawerVersionMenu | focus | value | null | div role=menu[dropdown-menu-content] "v1.0.1v1.1.0-alphav2.0.0-beta1" |
| drawerVersionMenu | triggerOpen | value | null | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} |
| drawerVersionMenu | afterArrowDown | value | null | button role=menuitemradio[dropdown-menu-radio-item] "v1.0.1" |
| drawerVersionMenu | beforeEnter | value | null | button role=menuitemradio[dropdown-menu-radio-item] "v1.1.0-alpha" |
| drawerVersionMenu | afterEnter | value | null | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[sidebar-menu-button] \"Documentationv1.1.0-alpha\""} |
| drawerVersionMenu | afterPick | value | null | ["group","menuitemradio aria-checked=false","menuitemradio aria-checked=true","menuitemradio aria-checked=false"] |
| drawerVersionMenu | afterEscape | value | null | button[sidebar-menu-button] "Documentationv1.1.0-alpha" |
| drawerVersionMenu | closed | value | null | true |

## gallery-phone-dark

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | frameShown | value | false | true |
| behavior | frameWidth | value | null | 340 |
| behavior | frameInnerWidth | value | null | 340 |
| behavior | background | value | null | rgb(10, 10, 10) |
| behavior | groups | value | null | ["Getting Started","Build Your Application","API Reference","Architecture"] |
| behavior | links | value | null | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler"] |
| behavior | searchPlaceholder | value | null | Search the docs… |
| behavior | focusOrder | value | null | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\"","body \"SidebarDisplays the mobile sidebar.Docum\""] |
| behavior | drawerSearch | value | null | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)"} |
| behavior | drawer | value | null | {"tag":"dialog","role":null,"modal":null,"name":"c114-title","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerFocusOrder | value | null | ["input[sidebar-input]","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\""] |
| behavior | drawerScrolled | value | null | {"scrollTop":533,"scrollHeight":1100,"clientHeight":567,"last":"Bundler"} |
| behavior | drawerStillOpen | value | null | 1 |
| behavior | drawerClosedFocus | value | null | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerClosed | value | null | true |
| behavior | drawerMotion | value | null | {"open":{"animations":[{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":199},"close":{"animations":[{"kind":"CSSTransition","name":"display","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"overlay","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-trigger] \"Toggle Sidebar\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":198},"closed":true} |
| behavior | drawerLink | value | null | {"pointer":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""},"keyboard":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""}} |
| drawerVersionMenu | menu | value | null | {"x":8,"y":60,"width":271,"height":94} |
| drawerVersionMenu | gapFromTriggerEnd | value | null | -271 |
| drawerVersionMenu | topFromTriggerTop | value | null | 52 |
| drawerVersionMenu | bottomFromTriggerBottom | value | null | 98 |
| drawerVersionMenu | endFromTriggerEnd | value | null | 0 |
| drawerVersionMenu | items | value | null | ["v1.0.1","v1.1.0-alpha","v2.0.0-beta1"] |
| drawerVersionMenu | roles | value | null | ["group","menuitemradio aria-checked=true","menuitemradio aria-checked=false","menuitemradio aria-checked=false"] |
| drawerVersionMenu | focus | value | null | div role=menu[dropdown-menu-content] "v1.0.1v1.1.0-alphav2.0.0-beta1" |
| drawerVersionMenu | triggerOpen | value | null | {"background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)"} |
| drawerVersionMenu | afterArrowDown | value | null | button role=menuitemradio[dropdown-menu-radio-item] "v1.0.1" |
| drawerVersionMenu | beforeEnter | value | null | button role=menuitemradio[dropdown-menu-radio-item] "v1.1.0-alpha" |
| drawerVersionMenu | afterEnter | value | null | {"closed":true,"version":"Documentationv1.1.0-alpha","focus":"button[sidebar-menu-button] \"Documentationv1.1.0-alpha\""} |
| drawerVersionMenu | afterPick | value | null | ["group","menuitemradio aria-checked=false","menuitemradio aria-checked=true","menuitemradio aria-checked=false"] |
| drawerVersionMenu | afterEscape | value | null | button[sidebar-menu-button] "Documentationv1.1.0-alpha" |
| drawerVersionMenu | closed | value | null | true |

## frame-tablet-light

Focus order by name, the same on both: Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block.

Drawer focus order by name, the same on both: input[sidebar-input] → Installation → Project Structure → Routing → Data Fetching → Rendering → Caching → Styling.

Same on both: frameShown, frameWidth, frameInnerWidth, background, drawerFocusOrder, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | groups | value | [] | ["Getting Started","Build Your Application","API Reference","Architecture"] |
| behavior | links | value | [] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler"] |
| behavior | searchPlaceholder | value | null | Search the docs… |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\""] |
| behavior | drawerSearch | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(161, 161, 161)","background-color":"rgb(255, 255, 255)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)"} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[dropdown-menu-trigger] \"Documentationv1.0.1\""} | {"tag":"dialog","role":null,"modal":null,"name":"c114-title","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerScrolled | value | {"scrollTop":387,"scrollHeight":1100,"clientHeight":713,"last":"Turbopack"} | {"scrollTop":389,"scrollHeight":1100,"clientHeight":711,"last":"Bundler"} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerMotion | value | {"open":{"animations":[{"kind":"CSSAnimation","name":"enter","target":"div[sheet-overlay]","duration":150,"delay":0,"easing":"linear"},{"kind":"CSSAnimation","name":"enter","target":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar","duration":500,"delay":0,"easing":"linear"}],"settledAfter":481},"close":{"animations":[{"kind":"CSSAnimation","name":"exit","target":"div[sheet-overlay]","duration":150,"delay":0,"easing":"linear"},{"kind":"CSSAnimation","name":"exit","target":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar","duration":300,"delay":0,"easing":"linear"}],"settledAfter":278},"closed":true} | {"open":{"animations":[{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":224},"close":{"animations":[{"kind":"CSSTransition","name":"display","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"overlay","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-trigger] \"Toggle Sidebar\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":198},"closed":true} |
| behavior | drawerLink | value | {"pointer":{"drawerOpen":true,"focus":"a[sidebar-menu-button] \"Routing\"","hash":""},"keyboard":{"drawerOpen":true,"focus":"a[sidebar-menu-button] \"Rendering\"","hash":""}} | {"pointer":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""},"keyboard":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""}} |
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
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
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
| drawer | version | outline | none | rgb(115, 115, 115) solid 2px |
| drawer | version | outline-offset | 0px | 2px |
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
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | group | box.y | 104 | 106 |
| drawer | groupLabel | gap | normal | 8px |
| drawer | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawer | groupLabel | box.y | 112 | 114 |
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
| drawer | activeLink | box.y | 304 | 306 |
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
| drawer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgb(229, 229, 229) |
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
| drawerVersionMenu | group | font-size | 16px | 14px |
| drawerVersionMenu | group | line-height | 24px | 20px |
| drawerVersionMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | group | box.y | 104 | 106 |
| drawerVersionMenu | groupLabel | gap | normal | 8px |
| drawerVersionMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawerVersionMenu | groupLabel | box.y | 112 | 114 |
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
| drawerVersionMenu | activeLink | box.y | 304 | 306 |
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
| drawerVersionMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerVersionMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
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

## frame-tablet-dark

Focus order by name, the same on both: Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block.

Drawer focus order by name, the same on both: input[sidebar-input] → Installation → Project Structure → Routing → Data Fetching → Rendering → Caching → Styling.

Same on both: frameShown, frameWidth, frameInnerWidth, drawerFocusOrder, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | groups | value | [] | ["Getting Started","Build Your Application","API Reference","Architecture"] |
| behavior | links | value | [] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler"] |
| behavior | searchPlaceholder | value | null | Search the docs… |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\""] |
| behavior | drawerSearch | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgba(255, 255, 255, 0.04)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)"} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[dropdown-menu-trigger] \"Documentationv1.0.1\""} | {"tag":"dialog","role":null,"modal":null,"name":"c114-title","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerScrolled | value | {"scrollTop":387,"scrollHeight":1100,"clientHeight":713,"last":"Turbopack"} | {"scrollTop":389,"scrollHeight":1100,"clientHeight":711,"last":"Bundler"} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerMotion | value | {"open":{"animations":[{"kind":"CSSAnimation","name":"enter","target":"div[sheet-overlay]","duration":150,"delay":0,"easing":"linear"},{"kind":"CSSAnimation","name":"enter","target":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar","duration":500,"delay":0,"easing":"linear"}],"settledAfter":482},"close":{"animations":[{"kind":"CSSAnimation","name":"exit","target":"div[sheet-overlay]","duration":150,"delay":0,"easing":"linear"},{"kind":"CSSAnimation","name":"exit","target":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar","duration":300,"delay":0,"easing":"linear"}],"settledAfter":268},"closed":true} | {"open":{"animations":[{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":199},"close":{"animations":[{"kind":"CSSTransition","name":"display","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"overlay","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-trigger] \"Toggle Sidebar\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":157},"closed":true} |
| behavior | drawerLink | value | {"pointer":{"drawerOpen":true,"focus":"a[sidebar-menu-button] \"Routing\"","hash":""},"keyboard":{"drawerOpen":true,"focus":"a[sidebar-menu-button] \"Rendering\"","hash":""}} | {"pointer":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""},"keyboard":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""}} |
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
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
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
| drawer | version | outline | none | rgb(115, 115, 115) solid 2px |
| drawer | version | outline-offset | 0px | 2px |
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
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | box.y | 104 | 106 |
| drawer | groupLabel | gap | normal | 8px |
| drawer | groupLabel | box.y | 112 | 114 |
| drawer | groupContent | box.y | 144 | 146 |
| drawer | menu | box.y | 144 | 146 |
| drawer | menuItem | box.y | 144 | 146 |
| drawer | link | padding | 8px | 6px 8px |
| drawer | link | text-align | left | start |
| drawer | link | box.y | 144 | 146 |
| drawer | activeLink | padding | 8px | 6px 8px |
| drawer | activeLink | text-align | left | start |
| drawer | activeLink | box.y | 304 | 306 |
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
| drawer | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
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
| drawerVersionMenu | group | font-size | 16px | 14px |
| drawerVersionMenu | group | line-height | 24px | 20px |
| drawerVersionMenu | group | box.y | 104 | 106 |
| drawerVersionMenu | groupLabel | gap | normal | 8px |
| drawerVersionMenu | groupLabel | box.y | 112 | 114 |
| drawerVersionMenu | groupContent | box.y | 144 | 146 |
| drawerVersionMenu | menu | box.y | 144 | 146 |
| drawerVersionMenu | menuItem | box.y | 144 | 146 |
| drawerVersionMenu | link | padding | 8px | 6px 8px |
| drawerVersionMenu | link | text-align | left | start |
| drawerVersionMenu | link | box.y | 144 | 146 |
| drawerVersionMenu | activeLink | padding | 8px | 6px 8px |
| drawerVersionMenu | activeLink | text-align | left | start |
| drawerVersionMenu | activeLink | box.y | 304 | 306 |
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
| drawerVersionMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerVersionMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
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

## frame-phone-light

Focus order by name, the same on both: Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block.

Drawer focus order by name, the same on both: input[sidebar-input] → Installation → Project Structure → Routing → Data Fetching → Rendering → Caching → Styling.

Same on both: frameShown, frameWidth, frameInnerWidth, background, drawerFocusOrder, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | groups | value | [] | ["Getting Started","Build Your Application","API Reference","Architecture"] |
| behavior | links | value | [] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler"] |
| behavior | searchPlaceholder | value | null | Search the docs… |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\""] |
| behavior | drawerSearch | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(161, 161, 161)","background-color":"rgb(255, 255, 255)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)"} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[dropdown-menu-trigger] \"Documentationv1.0.1\""} | {"tag":"dialog","role":null,"modal":null,"name":"c114-title","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerScrolled | value | {"scrollTop":531,"scrollHeight":1100,"clientHeight":569,"last":"Turbopack"} | {"scrollTop":533,"scrollHeight":1100,"clientHeight":567,"last":"Bundler"} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerMotion | value | {"open":{"animations":[{"kind":"CSSAnimation","name":"enter","target":"div[sheet-overlay]","duration":150,"delay":0,"easing":"linear"},{"kind":"CSSAnimation","name":"enter","target":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar","duration":500,"delay":0,"easing":"linear"}],"settledAfter":482},"close":{"animations":[{"kind":"CSSAnimation","name":"exit","target":"div[sheet-overlay]","duration":150,"delay":0,"easing":"linear"},{"kind":"CSSAnimation","name":"exit","target":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar","duration":300,"delay":0,"easing":"linear"}],"settledAfter":282},"closed":true} | {"open":{"animations":[{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":192},"close":{"animations":[{"kind":"CSSTransition","name":"display","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"overlay","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-trigger] \"Toggle Sidebar\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":198},"closed":true} |
| behavior | drawerLink | value | {"pointer":{"drawerOpen":true,"focus":"a[sidebar-menu-button] \"Routing\"","hash":""},"keyboard":{"drawerOpen":true,"focus":"a[sidebar-menu-button] \"Rendering\"","hash":""}} | {"pointer":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""},"keyboard":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""}} |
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
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgb(229, 229, 229) |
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
| drawer | version | outline | none | rgb(115, 115, 115) solid 2px |
| drawer | version | outline-offset | 0px | 2px |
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
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | group | box.y | 104 | 106 |
| drawer | groupLabel | gap | normal | 8px |
| drawer | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawer | groupLabel | box.y | 112 | 114 |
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
| drawer | activeLink | box.y | 304 | 306 |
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
| drawer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgb(229, 229, 229) |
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
| drawerVersionMenu | group | font-size | 16px | 14px |
| drawerVersionMenu | group | line-height | 24px | 20px |
| drawerVersionMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | group | box.y | 104 | 106 |
| drawerVersionMenu | groupLabel | gap | normal | 8px |
| drawerVersionMenu | groupLabel | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) |
| drawerVersionMenu | groupLabel | box.y | 112 | 114 |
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
| drawerVersionMenu | activeLink | box.y | 304 | 306 |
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
| drawerVersionMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerVersionMenu | separator | border-left | none | 1px solid rgb(229, 229, 229) |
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

## frame-phone-dark

Focus order by name, the same on both: Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block → Toggle Sidebar → outside the block.

Drawer focus order by name, the same on both: input[sidebar-input] → Installation → Project Structure → Routing → Data Fetching → Rendering → Caching → Styling.

Same on both: frameShown, frameWidth, frameInnerWidth, drawerFocusOrder, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | groups | value | [] | ["Getting Started","Build Your Application","API Reference","Architecture"] |
| behavior | links | value | [] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler"] |
| behavior | searchPlaceholder | value | null | Search the docs… |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\"","button[sidebar-trigger] \"Toggle Sidebar\"","body \"SidebarDisplays the mobile sidebar.Docum\""] |
| behavior | drawerSearch | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgba(255, 255, 255, 0.04)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)"} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[dropdown-menu-trigger] \"Documentationv1.0.1\""} | {"tag":"dialog","role":null,"modal":null,"name":"c114-title","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerScrolled | value | {"scrollTop":531,"scrollHeight":1100,"clientHeight":569,"last":"Turbopack"} | {"scrollTop":533,"scrollHeight":1100,"clientHeight":567,"last":"Bundler"} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| behavior | drawerMotion | value | {"open":{"animations":[{"kind":"CSSAnimation","name":"enter","target":"div[sheet-overlay]","duration":150,"delay":0,"easing":"linear"},{"kind":"CSSAnimation","name":"enter","target":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar","duration":500,"delay":0,"easing":"linear"}],"settledAfter":483},"close":{"animations":[{"kind":"CSSAnimation","name":"exit","target":"div[sheet-overlay]","duration":150,"delay":0,"easing":"linear"},{"kind":"CSSAnimation","name":"exit","target":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar","duration":300,"delay":0,"easing":"linear"}],"settledAfter":300},"closed":true} | {"open":{"animations":[{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":200},"close":{"animations":[{"kind":"CSSTransition","name":"display","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"overlay","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"translate","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":200,"delay":0,"easing":"cubic-bezier(0.4, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"opacity","target":"dialog[sidebar] \"SidebarDisplays the mobile sidebar.Docum\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-menu-button] \"Documentationv1.0.1\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"},{"kind":"CSSTransition","name":"background-color","target":"button[sidebar-trigger] \"Toggle Sidebar\"","duration":100,"delay":0,"easing":"cubic-bezier(0, 0, 0.2, 1)"}],"settledAfter":199},"closed":true} |
| behavior | drawerLink | value | {"pointer":{"drawerOpen":true,"focus":"a[sidebar-menu-button] \"Routing\"","hash":""},"keyboard":{"drawerOpen":true,"focus":"a[sidebar-menu-button] \"Rendering\"","hash":""}} | {"pointer":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""},"keyboard":{"drawerOpen":false,"focus":"button[sidebar-trigger] \"Toggle Sidebar\"","hash":""}} |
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
| rest | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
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
| drawer | version | outline | none | rgb(115, 115, 115) solid 2px |
| drawer | version | outline-offset | 0px | 2px |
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
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | box.y | 104 | 106 |
| drawer | groupLabel | gap | normal | 8px |
| drawer | groupLabel | box.y | 112 | 114 |
| drawer | groupContent | box.y | 144 | 146 |
| drawer | menu | box.y | 144 | 146 |
| drawer | menuItem | box.y | 144 | 146 |
| drawer | link | padding | 8px | 6px 8px |
| drawer | link | text-align | left | start |
| drawer | link | box.y | 144 | 146 |
| drawer | activeLink | padding | 8px | 6px 8px |
| drawer | activeLink | text-align | left | start |
| drawer | activeLink | box.y | 304 | 306 |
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
| drawer | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawer | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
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
| drawerVersionMenu | group | font-size | 16px | 14px |
| drawerVersionMenu | group | line-height | 24px | 20px |
| drawerVersionMenu | group | box.y | 104 | 106 |
| drawerVersionMenu | groupLabel | gap | normal | 8px |
| drawerVersionMenu | groupLabel | box.y | 112 | 114 |
| drawerVersionMenu | groupContent | box.y | 144 | 146 |
| drawerVersionMenu | menu | box.y | 144 | 146 |
| drawerVersionMenu | menuItem | box.y | 144 | 146 |
| drawerVersionMenu | link | padding | 8px | 6px 8px |
| drawerVersionMenu | link | text-align | left | start |
| drawerVersionMenu | link | box.y | 144 | 146 |
| drawerVersionMenu | activeLink | padding | 8px | 6px 8px |
| drawerVersionMenu | activeLink | text-align | left | start |
| drawerVersionMenu | activeLink | box.y | 304 | 306 |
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
| drawerVersionMenu | separator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerVersionMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerVersionMenu | separator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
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
