# Sidebar 02: shadcn against RemixCN after

Chromium 156.0.8078.4 (shadcn) and 156.0.8078.4 (RemixCN). Colors as painted sRGB; font families left out.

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

Same on both: frameShown, frameWidth, frameInnerWidth, background, sections, focusOrder, drawerSection, drawerSectionKeyboard, drawerScrolled, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | links | value | [] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Contribution Guide"] |
| behavior | searchPlaceholder | value | null | Search the docs… |
| behavior | drawerSearch | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(161, 161, 161)","background-color":"rgb(255, 255, 255)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(255, 255, 255)"} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[dropdown-menu-trigger] \"Documentationv1.0.1\""} | {"tag":"dialog","role":null,"modal":null,"name":"c141-title","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerFocusOrder | value | ["starts on button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.0.1\""] | ["starts on button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","button[collapsible-trigger] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[collapsible-trigger] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[collapsible-trigger] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"Configuration Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[collapsible-trigger] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Bundler\"","button[collapsible-trigger] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[sidebar-menu-button] \"Documentationv1.0.1\""] |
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
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| drawer | searchForm | font-size | 16px | 14px |
| drawer | searchForm | line-height | 24px | 20px |
| drawer | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchGroup | font-size | 16px | 14px |
| drawer | searchGroup | line-height | 24px | 20px |
| drawer | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchInput | display | inline-block | block |
| drawer | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawer | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-radius | 8px | 10px |
| drawer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawer | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | collapsible | font-size | 16px | 14px |
| drawer | collapsible | line-height | 24px | 20px |
| drawer | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | trigger | padding | 0px 8px | 1px 8px |
| drawer | trigger | gap | normal | 8px |
| drawer | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | trigger | cursor | default | pointer |
| drawer | trigger | text-align | center | start |
| drawer | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawer | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | center | start |
| drawer | panel | font-size | 16px | 14px |
| drawer | panel | line-height | 24px | 20px |
| drawer | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | link | padding | 8px | 6px 8px |
| drawer | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | link | text-align | left | start |
| drawer | activeLink | padding | 8px | 6px 8px |
| drawer | activeLink | text-align | left | start |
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
| drawerVersionMenu | header | font-size | 16px | 14px |
| drawerVersionMenu | header | line-height | 24px | 20px |
| drawerVersionMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| drawerVersionMenu | searchForm | font-size | 16px | 14px |
| drawerVersionMenu | searchForm | line-height | 24px | 20px |
| drawerVersionMenu | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchGroup | font-size | 16px | 14px |
| drawerVersionMenu | searchGroup | line-height | 24px | 20px |
| drawerVersionMenu | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchInput | display | inline-block | block |
| drawerVersionMenu | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawerVersionMenu | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-radius | 8px | 10px |
| drawerVersionMenu | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawerVersionMenu | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | content | font-size | 16px | 14px |
| drawerVersionMenu | content | line-height | 24px | 20px |
| drawerVersionMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | collapsible | font-size | 16px | 14px |
| drawerVersionMenu | collapsible | line-height | 24px | 20px |
| drawerVersionMenu | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | group | font-size | 16px | 14px |
| drawerVersionMenu | group | line-height | 24px | 20px |
| drawerVersionMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | trigger | padding | 0px 8px | 1px 8px |
| drawerVersionMenu | trigger | gap | normal | 8px |
| drawerVersionMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | trigger | cursor | default | pointer |
| drawerVersionMenu | trigger | text-align | center | start |
| drawerVersionMenu | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawerVersionMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | chevron | cursor | default | pointer |
| drawerVersionMenu | chevron | text-align | center | start |
| drawerVersionMenu | panel | font-size | 16px | 14px |
| drawerVersionMenu | panel | line-height | 24px | 20px |
| drawerVersionMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | link | padding | 8px | 6px 8px |
| drawerVersionMenu | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | link | text-align | left | start |
| drawerVersionMenu | activeLink | padding | 8px | 6px 8px |
| drawerVersionMenu | activeLink | text-align | left | start |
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

Same on both: frameShown, frameWidth, frameInnerWidth, sections, focusOrder, drawerSection, drawerSectionKeyboard, drawerScrolled, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | links | value | [] | ["Installation","Project Structure","Routing","Data Fetching","Rendering","Caching","Styling","Optimizing","Configuring","Testing","Authentication","Deploying","Upgrading","Examples","Components","File Conventions","Functions","Configuration Options","CLI","Edge Runtime","Accessibility","Fast Refresh","Compiler","Supported Browsers","Bundler","Contribution Guide"] |
| behavior | searchPlaceholder | value | null | Search the docs… |
| behavior | drawerSearch | value | {"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgba(255, 255, 255, 0.04)"} | {"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","border-top":"1px solid rgb(115, 115, 115)","background-color":"rgb(10, 10, 10)"} |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[dropdown-menu-trigger] \"Documentationv1.0.1\""} | {"tag":"dialog","role":null,"modal":null,"name":"c141-title","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerFocusOrder | value | ["starts on button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.0.1\""] | ["starts on button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","button[collapsible-trigger] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[collapsible-trigger] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[collapsible-trigger] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"Configuration Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[collapsible-trigger] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Bundler\"","button[collapsible-trigger] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[sidebar-menu-button] \"Documentationv1.0.1\""] |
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
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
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
| drawer | searchForm | font-size | 16px | 14px |
| drawer | searchForm | line-height | 24px | 20px |
| drawer | searchGroup | font-size | 16px | 14px |
| drawer | searchGroup | line-height | 24px | 20px |
| drawer | searchInput | display | inline-block | block |
| drawer | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawer | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| drawer | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-radius | 8px | 10px |
| drawer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | collapsible | font-size | 16px | 14px |
| drawer | collapsible | line-height | 24px | 20px |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | trigger | padding | 0px 8px | 1px 8px |
| drawer | trigger | gap | normal | 8px |
| drawer | trigger | cursor | default | pointer |
| drawer | trigger | text-align | center | start |
| drawer | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | center | start |
| drawer | panel | font-size | 16px | 14px |
| drawer | panel | line-height | 24px | 20px |
| drawer | link | padding | 8px | 6px 8px |
| drawer | link | text-align | left | start |
| drawer | activeLink | padding | 8px | 6px 8px |
| drawer | activeLink | text-align | left | start |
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
| drawerVersionMenu | header | font-size | 16px | 14px |
| drawerVersionMenu | header | line-height | 24px | 20px |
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
| drawerVersionMenu | searchForm | font-size | 16px | 14px |
| drawerVersionMenu | searchForm | line-height | 24px | 20px |
| drawerVersionMenu | searchGroup | font-size | 16px | 14px |
| drawerVersionMenu | searchGroup | line-height | 24px | 20px |
| drawerVersionMenu | searchInput | display | inline-block | block |
| drawerVersionMenu | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawerVersionMenu | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| drawerVersionMenu | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-radius | 8px | 10px |
| drawerVersionMenu | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawerVersionMenu | content | font-size | 16px | 14px |
| drawerVersionMenu | content | line-height | 24px | 20px |
| drawerVersionMenu | collapsible | font-size | 16px | 14px |
| drawerVersionMenu | collapsible | line-height | 24px | 20px |
| drawerVersionMenu | group | font-size | 16px | 14px |
| drawerVersionMenu | group | line-height | 24px | 20px |
| drawerVersionMenu | trigger | padding | 0px 8px | 1px 8px |
| drawerVersionMenu | trigger | gap | normal | 8px |
| drawerVersionMenu | trigger | cursor | default | pointer |
| drawerVersionMenu | trigger | text-align | center | start |
| drawerVersionMenu | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawerVersionMenu | chevron | cursor | default | pointer |
| drawerVersionMenu | chevron | text-align | center | start |
| drawerVersionMenu | panel | font-size | 16px | 14px |
| drawerVersionMenu | panel | line-height | 24px | 20px |
| drawerVersionMenu | link | padding | 8px | 6px 8px |
| drawerVersionMenu | link | text-align | left | start |
| drawerVersionMenu | activeLink | padding | 8px | 6px 8px |
| drawerVersionMenu | activeLink | text-align | left | start |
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
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[dropdown-menu-trigger] \"Documentationv1.0.1\""} | {"tag":"dialog","role":null,"modal":null,"name":"c141-title","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerFocusOrder | value | ["starts on button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.0.1\""] | ["starts on button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","button[collapsible-trigger] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[collapsible-trigger] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[collapsible-trigger] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"Configuration Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[collapsible-trigger] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Bundler\"","button[collapsible-trigger] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[sidebar-menu-button] \"Documentationv1.0.1\""] |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":2,"reachedMax":true,"before":{"scroller":0,"scrollerMax":443,"page":0,"lastLinkInView":false},"atEnd":{"scroller":443,"scrollerMax":443,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":443,"scrollerMax":443,"page":0,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":2,"reachedMax":true,"before":{"scroller":0,"scrollerMax":443,"page":0,"lastLinkInView":false,"galleryPage":1496},"atEnd":{"scroller":443,"scrollerMax":443,"page":0,"lastLinkInView":true,"galleryPage":1496},"afterExtraTurn":{"scroller":443,"scrollerMax":443,"page":0,"lastLinkInView":true,"galleryPage":1496}} |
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
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| drawer | searchForm | font-size | 16px | 14px |
| drawer | searchForm | line-height | 24px | 20px |
| drawer | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchGroup | font-size | 16px | 14px |
| drawer | searchGroup | line-height | 24px | 20px |
| drawer | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchInput | display | inline-block | block |
| drawer | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawer | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-radius | 8px | 10px |
| drawer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawer | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | collapsible | font-size | 16px | 14px |
| drawer | collapsible | line-height | 24px | 20px |
| drawer | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | trigger | padding | 0px 8px | 1px 8px |
| drawer | trigger | gap | normal | 8px |
| drawer | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | trigger | cursor | default | pointer |
| drawer | trigger | text-align | center | start |
| drawer | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawer | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | center | start |
| drawer | panel | font-size | 16px | 14px |
| drawer | panel | line-height | 24px | 20px |
| drawer | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | link | padding | 8px | 6px 8px |
| drawer | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | link | text-align | left | start |
| drawer | activeLink | padding | 8px | 6px 8px |
| drawer | activeLink | text-align | left | start |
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
| drawerVersionMenu | header | font-size | 16px | 14px |
| drawerVersionMenu | header | line-height | 24px | 20px |
| drawerVersionMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| drawerVersionMenu | searchForm | font-size | 16px | 14px |
| drawerVersionMenu | searchForm | line-height | 24px | 20px |
| drawerVersionMenu | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchGroup | font-size | 16px | 14px |
| drawerVersionMenu | searchGroup | line-height | 24px | 20px |
| drawerVersionMenu | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchInput | display | inline-block | block |
| drawerVersionMenu | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawerVersionMenu | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-radius | 8px | 10px |
| drawerVersionMenu | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawerVersionMenu | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | content | font-size | 16px | 14px |
| drawerVersionMenu | content | line-height | 24px | 20px |
| drawerVersionMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | collapsible | font-size | 16px | 14px |
| drawerVersionMenu | collapsible | line-height | 24px | 20px |
| drawerVersionMenu | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | group | font-size | 16px | 14px |
| drawerVersionMenu | group | line-height | 24px | 20px |
| drawerVersionMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | trigger | padding | 0px 8px | 1px 8px |
| drawerVersionMenu | trigger | gap | normal | 8px |
| drawerVersionMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | trigger | cursor | default | pointer |
| drawerVersionMenu | trigger | text-align | center | start |
| drawerVersionMenu | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawerVersionMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | chevron | cursor | default | pointer |
| drawerVersionMenu | chevron | text-align | center | start |
| drawerVersionMenu | panel | font-size | 16px | 14px |
| drawerVersionMenu | panel | line-height | 24px | 20px |
| drawerVersionMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | link | padding | 8px | 6px 8px |
| drawerVersionMenu | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | link | text-align | left | start |
| drawerVersionMenu | activeLink | padding | 8px | 6px 8px |
| drawerVersionMenu | activeLink | text-align | left | start |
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
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[dropdown-menu-trigger] \"Documentationv1.0.1\""} | {"tag":"dialog","role":null,"modal":null,"name":"c141-title","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerFocusOrder | value | ["starts on button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.0.1\""] | ["starts on button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","button[collapsible-trigger] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[collapsible-trigger] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[collapsible-trigger] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"Configuration Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[collapsible-trigger] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Bundler\"","button[collapsible-trigger] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[sidebar-menu-button] \"Documentationv1.0.1\""] |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":2,"reachedMax":true,"before":{"scroller":0,"scrollerMax":443,"page":0,"lastLinkInView":false},"atEnd":{"scroller":443,"scrollerMax":443,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":443,"scrollerMax":443,"page":0,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":2,"reachedMax":true,"before":{"scroller":0,"scrollerMax":443,"page":0,"lastLinkInView":false,"galleryPage":1496},"atEnd":{"scroller":443,"scrollerMax":443,"page":0,"lastLinkInView":true,"galleryPage":1496},"afterExtraTurn":{"scroller":443,"scrollerMax":443,"page":0,"lastLinkInView":true,"galleryPage":1496}} |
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
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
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
| drawer | searchForm | font-size | 16px | 14px |
| drawer | searchForm | line-height | 24px | 20px |
| drawer | searchGroup | font-size | 16px | 14px |
| drawer | searchGroup | line-height | 24px | 20px |
| drawer | searchInput | display | inline-block | block |
| drawer | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawer | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| drawer | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-radius | 8px | 10px |
| drawer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | collapsible | font-size | 16px | 14px |
| drawer | collapsible | line-height | 24px | 20px |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | trigger | padding | 0px 8px | 1px 8px |
| drawer | trigger | gap | normal | 8px |
| drawer | trigger | cursor | default | pointer |
| drawer | trigger | text-align | center | start |
| drawer | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | center | start |
| drawer | panel | font-size | 16px | 14px |
| drawer | panel | line-height | 24px | 20px |
| drawer | link | padding | 8px | 6px 8px |
| drawer | link | text-align | left | start |
| drawer | activeLink | padding | 8px | 6px 8px |
| drawer | activeLink | text-align | left | start |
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
| drawerVersionMenu | header | font-size | 16px | 14px |
| drawerVersionMenu | header | line-height | 24px | 20px |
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
| drawerVersionMenu | searchForm | font-size | 16px | 14px |
| drawerVersionMenu | searchForm | line-height | 24px | 20px |
| drawerVersionMenu | searchGroup | font-size | 16px | 14px |
| drawerVersionMenu | searchGroup | line-height | 24px | 20px |
| drawerVersionMenu | searchInput | display | inline-block | block |
| drawerVersionMenu | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawerVersionMenu | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| drawerVersionMenu | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-radius | 8px | 10px |
| drawerVersionMenu | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawerVersionMenu | content | font-size | 16px | 14px |
| drawerVersionMenu | content | line-height | 24px | 20px |
| drawerVersionMenu | collapsible | font-size | 16px | 14px |
| drawerVersionMenu | collapsible | line-height | 24px | 20px |
| drawerVersionMenu | group | font-size | 16px | 14px |
| drawerVersionMenu | group | line-height | 24px | 20px |
| drawerVersionMenu | trigger | padding | 0px 8px | 1px 8px |
| drawerVersionMenu | trigger | gap | normal | 8px |
| drawerVersionMenu | trigger | cursor | default | pointer |
| drawerVersionMenu | trigger | text-align | center | start |
| drawerVersionMenu | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawerVersionMenu | chevron | cursor | default | pointer |
| drawerVersionMenu | chevron | text-align | center | start |
| drawerVersionMenu | panel | font-size | 16px | 14px |
| drawerVersionMenu | panel | line-height | 24px | 20px |
| drawerVersionMenu | link | padding | 8px | 6px 8px |
| drawerVersionMenu | link | text-align | left | start |
| drawerVersionMenu | activeLink | padding | 8px | 6px 8px |
| drawerVersionMenu | activeLink | text-align | left | start |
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
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[dropdown-menu-trigger] \"Documentationv1.0.1\""} | {"tag":"dialog","role":null,"modal":null,"name":"c141-title","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerFocusOrder | value | ["starts on button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.0.1\""] | ["starts on button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","button[collapsible-trigger] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[collapsible-trigger] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[collapsible-trigger] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"Configuration Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[collapsible-trigger] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Bundler\"","button[collapsible-trigger] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[sidebar-menu-button] \"Documentationv1.0.1\""] |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":3,"reachedMax":true,"before":{"scroller":0,"scrollerMax":587,"page":0,"lastLinkInView":false},"atEnd":{"scroller":587,"scrollerMax":587,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":587,"scrollerMax":587,"page":0,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":3,"reachedMax":true,"before":{"scroller":0,"scrollerMax":587,"page":0,"lastLinkInView":false,"galleryPage":1337},"atEnd":{"scroller":587,"scrollerMax":587,"page":0,"lastLinkInView":true,"galleryPage":1337},"afterExtraTurn":{"scroller":587,"scrollerMax":587,"page":0,"lastLinkInView":true,"galleryPage":1337}} |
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
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| drawer | searchForm | font-size | 16px | 14px |
| drawer | searchForm | line-height | 24px | 20px |
| drawer | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchGroup | font-size | 16px | 14px |
| drawer | searchGroup | line-height | 24px | 20px |
| drawer | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchInput | display | inline-block | block |
| drawer | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawer | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawer | searchInput | border-radius | 8px | 10px |
| drawer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawer | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | collapsible | font-size | 16px | 14px |
| drawer | collapsible | line-height | 24px | 20px |
| drawer | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | trigger | padding | 0px 8px | 1px 8px |
| drawer | trigger | gap | normal | 8px |
| drawer | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | trigger | cursor | default | pointer |
| drawer | trigger | text-align | center | start |
| drawer | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawer | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | center | start |
| drawer | panel | font-size | 16px | 14px |
| drawer | panel | line-height | 24px | 20px |
| drawer | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | link | padding | 8px | 6px 8px |
| drawer | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | link | text-align | left | start |
| drawer | activeLink | padding | 8px | 6px 8px |
| drawer | activeLink | text-align | left | start |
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
| drawerVersionMenu | header | font-size | 16px | 14px |
| drawerVersionMenu | header | line-height | 24px | 20px |
| drawerVersionMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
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
| drawerVersionMenu | searchForm | font-size | 16px | 14px |
| drawerVersionMenu | searchForm | line-height | 24px | 20px |
| drawerVersionMenu | searchForm | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchGroup | font-size | 16px | 14px |
| drawerVersionMenu | searchGroup | line-height | 24px | 20px |
| drawerVersionMenu | searchGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchInput | display | inline-block | block |
| drawerVersionMenu | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawerVersionMenu | searchInput | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | searchInput | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgb(134, 134, 134) |
| drawerVersionMenu | searchInput | border-radius | 8px | 10px |
| drawerVersionMenu | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawerVersionMenu | searchIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | content | font-size | 16px | 14px |
| drawerVersionMenu | content | line-height | 24px | 20px |
| drawerVersionMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | collapsible | font-size | 16px | 14px |
| drawerVersionMenu | collapsible | line-height | 24px | 20px |
| drawerVersionMenu | collapsible | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | group | font-size | 16px | 14px |
| drawerVersionMenu | group | line-height | 24px | 20px |
| drawerVersionMenu | group | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | trigger | padding | 0px 8px | 1px 8px |
| drawerVersionMenu | trigger | gap | normal | 8px |
| drawerVersionMenu | trigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | trigger | cursor | default | pointer |
| drawerVersionMenu | trigger | text-align | center | start |
| drawerVersionMenu | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawerVersionMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | chevron | cursor | default | pointer |
| drawerVersionMenu | chevron | text-align | center | start |
| drawerVersionMenu | panel | font-size | 16px | 14px |
| drawerVersionMenu | panel | line-height | 24px | 20px |
| drawerVersionMenu | panel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | groupContent | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | menuItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | link | padding | 8px | 6px 8px |
| drawerVersionMenu | link | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerVersionMenu | link | text-align | left | start |
| drawerVersionMenu | activeLink | padding | 8px | 6px 8px |
| drawerVersionMenu | activeLink | text-align | left | start |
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
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_1_","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[dropdown-menu-trigger] \"Documentationv1.0.1\""} | {"tag":"dialog","role":null,"modal":null,"name":"c141-title","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[sidebar-menu-button] \"Documentationv1.0.1\""} |
| behavior | drawerFocusOrder | value | ["starts on button[dropdown-menu-trigger] \"Documentationv1.0.1\"","input[sidebar-input]","button[sidebar-group-label] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[sidebar-group-label] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[sidebar-group-label] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"next.config.js Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[sidebar-group-label] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Next.js Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Turbopack\"","button[sidebar-group-label] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[dropdown-menu-trigger] \"Documentationv1.0.1\""] | ["starts on button[sidebar-menu-button] \"Documentationv1.0.1\"","input[sidebar-input]","button[collapsible-trigger] \"Getting Started\"","a[sidebar-menu-button] \"Installation\"","a[sidebar-menu-button] \"Project Structure\"","button[collapsible-trigger] \"Build Your Application\"","a[sidebar-menu-button] \"Routing\"","a[sidebar-menu-button] \"Data Fetching\"","a[sidebar-menu-button] \"Rendering\"","a[sidebar-menu-button] \"Caching\"","a[sidebar-menu-button] \"Styling\"","a[sidebar-menu-button] \"Optimizing\"","a[sidebar-menu-button] \"Configuring\"","a[sidebar-menu-button] \"Testing\"","a[sidebar-menu-button] \"Authentication\"","a[sidebar-menu-button] \"Deploying\"","a[sidebar-menu-button] \"Upgrading\"","a[sidebar-menu-button] \"Examples\"","button[collapsible-trigger] \"API Reference\"","a[sidebar-menu-button] \"Components\"","a[sidebar-menu-button] \"File Conventions\"","a[sidebar-menu-button] \"Functions\"","a[sidebar-menu-button] \"Configuration Options\"","a[sidebar-menu-button] \"CLI\"","a[sidebar-menu-button] \"Edge Runtime\"","button[collapsible-trigger] \"Architecture\"","a[sidebar-menu-button] \"Accessibility\"","a[sidebar-menu-button] \"Fast Refresh\"","a[sidebar-menu-button] \"Compiler\"","a[sidebar-menu-button] \"Supported Browsers\"","a[sidebar-menu-button] \"Bundler\"","button[collapsible-trigger] \"Community\"","a[sidebar-menu-button] \"Contribution Guide\"","wraps to stop 1, button[sidebar-menu-button] \"Documentationv1.0.1\""] |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":3,"reachedMax":true,"before":{"scroller":0,"scrollerMax":587,"page":0,"lastLinkInView":false},"atEnd":{"scroller":587,"scrollerMax":587,"page":0,"lastLinkInView":true},"afterExtraTurn":{"scroller":587,"scrollerMax":587,"page":0,"lastLinkInView":true}} | {"input":"mouse wheel, 240px a turn","turns":3,"reachedMax":true,"before":{"scroller":0,"scrollerMax":587,"page":0,"lastLinkInView":false,"galleryPage":1337},"atEnd":{"scroller":587,"scrollerMax":587,"page":0,"lastLinkInView":true,"galleryPage":1337},"afterExtraTurn":{"scroller":587,"scrollerMax":587,"page":0,"lastLinkInView":true,"galleryPage":1337}} |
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
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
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
| drawer | searchForm | font-size | 16px | 14px |
| drawer | searchForm | line-height | 24px | 20px |
| drawer | searchGroup | font-size | 16px | 14px |
| drawer | searchGroup | line-height | 24px | 20px |
| drawer | searchInput | display | inline-block | block |
| drawer | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawer | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| drawer | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawer | searchInput | border-radius | 8px | 10px |
| drawer | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | collapsible | font-size | 16px | 14px |
| drawer | collapsible | line-height | 24px | 20px |
| drawer | group | font-size | 16px | 14px |
| drawer | group | line-height | 24px | 20px |
| drawer | trigger | padding | 0px 8px | 1px 8px |
| drawer | trigger | gap | normal | 8px |
| drawer | trigger | cursor | default | pointer |
| drawer | trigger | text-align | center | start |
| drawer | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | center | start |
| drawer | panel | font-size | 16px | 14px |
| drawer | panel | line-height | 24px | 20px |
| drawer | link | padding | 8px | 6px 8px |
| drawer | link | text-align | left | start |
| drawer | activeLink | padding | 8px | 6px 8px |
| drawer | activeLink | text-align | left | start |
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
| drawerVersionMenu | header | font-size | 16px | 14px |
| drawerVersionMenu | header | line-height | 24px | 20px |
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
| drawerVersionMenu | searchForm | font-size | 16px | 14px |
| drawerVersionMenu | searchForm | line-height | 24px | 20px |
| drawerVersionMenu | searchGroup | font-size | 16px | 14px |
| drawerVersionMenu | searchGroup | line-height | 24px | 20px |
| drawerVersionMenu | searchInput | display | inline-block | block |
| drawerVersionMenu | searchInput | padding | 4px 12px 4px 32px | 4px 10px 4px 32px |
| drawerVersionMenu | searchInput | background-color | rgba(255, 255, 255, 0.04) | rgb(10, 10, 10) |
| drawerVersionMenu | searchInput | border-top | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-right | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-bottom | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-left | 1px solid rgba(255, 255, 255, 0.15) | 1px solid rgb(115, 115, 115) |
| drawerVersionMenu | searchInput | border-radius | 8px | 10px |
| drawerVersionMenu | searchInput | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| drawerVersionMenu | content | font-size | 16px | 14px |
| drawerVersionMenu | content | line-height | 24px | 20px |
| drawerVersionMenu | collapsible | font-size | 16px | 14px |
| drawerVersionMenu | collapsible | line-height | 24px | 20px |
| drawerVersionMenu | group | font-size | 16px | 14px |
| drawerVersionMenu | group | line-height | 24px | 20px |
| drawerVersionMenu | trigger | padding | 0px 8px | 1px 8px |
| drawerVersionMenu | trigger | gap | normal | 8px |
| drawerVersionMenu | trigger | cursor | default | pointer |
| drawerVersionMenu | trigger | text-align | center | start |
| drawerVersionMenu | chevron | margin | 0px 0px 0px 133px | 0px 0px 0px 136.828px |
| drawerVersionMenu | chevron | cursor | default | pointer |
| drawerVersionMenu | chevron | text-align | center | start |
| drawerVersionMenu | panel | font-size | 16px | 14px |
| drawerVersionMenu | panel | line-height | 24px | 20px |
| drawerVersionMenu | link | padding | 8px | 6px 8px |
| drawerVersionMenu | link | text-align | left | start |
| drawerVersionMenu | activeLink | padding | 8px | 6px 8px |
| drawerVersionMenu | activeLink | text-align | left | start |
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
