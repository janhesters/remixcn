# Item beside shadcn's Nova, before and after #1509

Captured 2026-12-23T08:36:54.267Z in Chromium 156.0.8078.4, headless. shadcn: dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 9866f9564. After: 520571c5f.

Each example has one width on all three pages, shadcn's own on a wide window and 260px on the phone, and the same Inter. `item.json` has every value.

## Changed, and the same as shadcn now

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| Lead preview, item 1; Variant, item 1; Variant, item 2; Variant, item 3; and 13 more | height | 66.25px | 74.25px | 66.25px | all |
| Lead preview, item 1; Variant, item 1; Variant, item 2; Variant, item 3; and 16 more | padding | 10px 12px | 14px 16px | 10px 12px | all |
| Lead preview, item 1; Variant, item 1; Variant, item 2; Variant, item 3; and 16 more | gap | 10px | 14px | 10px | all |
| Lead preview, content 1; Lead preview, description 1 | width | 351px | 339px | 351px | desktop light, desktop dark |
| Variant, content 1; Variant, description 1; Variant, content 2; Variant, description 2; and 8 more | width | 396px | 384px | 396px | desktop light, desktop dark |
| Size, item 3 | height | 55.25px | 53.25px | 55.25px | all |
| Size, content 3 | height | 37.25px | 35.25px | 37.25px | all |
| Size, description 3 | height | 18px | 16px | 18px | all |
| Size, description 3 | line height | 18px | 16px | 18px | all |
| Icon, content 1; Icon, description 1 | width | 383px | 367px | 383px | desktop light, desktop dark |
| Avatar, content 1; Avatar, description 1 | width | 398px | 382px | 398px | desktop light, desktop dark |
| Avatar, content 2; Avatar, description 2; Image, content 5; Image, description 5 | width | 331px | 315px | 331px | desktop light, desktop dark |
| Image, group 1; Group, group 1 | height | 230.75px | 254.75px | 230.75px | desktop light, desktop dark |
| Image, content 1; Image, description 1; Image, content 3; Image, description 3 | width | 332px | 316px | 332px | desktop light, desktop dark |
| Group, content 1; Group, description 1; Group, content 2; Group, description 2; and 2 more | width | 274px | 258px | 274px | desktop light, desktop dark |
| Header, group 1; Header, item 1; Header, item 2; Header, item 3 | height | 252.58px | 256.58px | 252.58px | desktop light, desktop dark |
| Header, header 1; Header, content 1; Header, description 1; Header, header 2; and 5 more | width | 155.33px | 147.33px | 155.33px | desktop light, desktop dark |
| Header, header 1; Header, header 2; Header, header 3 | height | 155.33px | 147.33px | 155.33px | desktop light, desktop dark |
| RTL, content 1; RTL, description 1 | width | 365px | 353px | 365px | desktop light, desktop dark |
| Lead preview, item 1; Variant, item 1; Variant, item 2; Variant, item 3; and 5 more | height | 87.25px | 95.25px | 87.25px | phone light, phone dark |
| Lead preview, content 1; Lead preview, description 1 | width | 163px | 151px | 163px | phone light, phone dark |
| Variant, content 1; Variant, description 1; Variant, content 2; Variant, description 2; and 8 more | width | 208px | 196px | 208px | phone light, phone dark |
| Icon, content 1; Icon, description 1 | width | 131px | 196px | 131px | phone light, phone dark |
| Avatar, content 1; Avatar, description 1 | width | 146px | 130px | 146px | phone light, phone dark |
| Avatar, media 2 | width | 32px | 24px | 32px | phone light, phone dark |
| Image, group 1 | height | 230.75px | 289.75px | 230.75px | phone light, phone dark |
| Image, content 1; Image, title 1; Image, description 1; Image, content 3; and 2 more | width | 144px | 128px | 144px | phone light, phone dark |
| Image, item 3 | height | 66.25px | 109.25px | 66.25px | phone light, phone dark |
| Image, content 5; Image, title 3; Image, description 5 | width | 143px | 172px | 143px | phone light, phone dark |
| Group, group 1 | height | 230.75px | 275.75px | 230.75px | phone light, phone dark |
| Group, content 1; Group, description 1; Group, content 2; Group, description 2; and 2 more | width | 150px | 134px | 150px | phone light, phone dark |
| Group, item 3 | height | 66.25px | 95.25px | 66.25px | phone light, phone dark |
| Group, content 3 | height | 44.25px | 65.25px | 44.25px | phone light, phone dark |
| Group, description 3 | height | 21px | 42px | 21px | phone light, phone dark |
| Header, header 1; Header, header 2; Header, header 3 | width | 50px | 42px | 50px | phone light, phone dark |
| Header, header 1; Header, header 2; Header, header 3 | height | 50px | 42px | 50px | phone light, phone dark |
| RTL, content 1; RTL, description 1 | width | 177px | 165px | 177px | phone light, phone dark |

## Still different from shadcn at rest

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| Lead preview, item 1; Lead preview, content 1; Lead preview, title 1; Lead preview, actions 1; and 107 more | text | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) | desktop light, phone light |
| Image, group 1; Group, group 1; Header, group 1 | font size | 15px | 16px | 16px | desktop light, desktop dark |
| Image, group 1; Group, group 1; Header, group 1 | line height | 26.25px | 24px | 24px | desktop light, desktop dark |
| Icon, item 1 | height | 87.25px | 137.25px | 108.25px | phone light, phone dark |
| Icon, content 1 | height | 65.25px | 65.25px | 86.25px | phone light, phone dark |
| Icon, description 1 | height | 42px | 42px | 63px | phone light, phone dark |
| Avatar, item 2 | height | 87.25px | 137.25px | 125.25px | phone light, phone dark |
| Image, group 1; Group, group 1; Header, group 1 | font size | 18.9px | 16px | 16px | phone light, phone dark |
| Image, group 1; Group, group 1; Header, group 1 | line height | 33.08px | 24px | 24px | phone light, phone dark |
| Header, group 1; Header, item 1; Header, item 2; Header, item 3 | height | 166.5px | 294.75px | 269.75px | phone light, phone dark |
| Header, content 1 | height | 65.25px | 208.75px | 168.5px | phone light, phone dark |
| Header, title 1 | height | 19.25px | 57.75px | 38.5px | phone light, phone dark |
| Header, description 1; Header, description 3 | height | 42px | 147px | 126px | phone light, phone dark |
| Header, content 2 | height | 65.25px | 168.5px | 168.5px | phone light, phone dark |
| Header, title 2 | height | 19.25px | 38.5px | 38.5px | phone light, phone dark |
| Header, description 2 | height | 42px | 126px | 126px | phone light, phone dark |
| Header, content 3 | height | 84.5px | 208.75px | 187.75px | phone light, phone dark |
| Header, title 3 | height | 38.5px | 57.75px | 57.75px | phone light, phone dark |

## Every variant and size

Items with a description, on shadcn's own page of them in Nova and on RemixCN's Item page: padding; gap; border; corners; fill; description; title.

| Variant and size | shadcn | Before | After |
| --- | --- | --- | --- |
| default default | 10px 12px; 10px; 1px transparent; 10px; transparent; 14px on 21px; 19.25px title lines | 14px 16px; 14px; 1px transparent; 10px; transparent; 14px on 21px; 19.25px title lines | 10px 12px; 10px; 1px transparent; 10px; transparent; 14px on 21px; 19.25px title lines |
| outline default | 10px 12px; 10px; 1px rgb(229, 229, 229); 10px; transparent; 14px on 21px; 19.25px title lines | 14px 16px; 14px; 1px rgb(229, 229, 229); 10px; transparent; 14px on 21px; 19.25px title lines | 10px 12px; 10px; 1px rgb(229, 229, 229); 10px; transparent; 14px on 21px; 19.25px title lines |
| muted default | 10px 12px; 10px; 1px transparent; 10px; rgb(245, 245, 245) at 50%; 14px on 21px; 19.25px title lines | 14px 16px; 14px; 1px transparent; 10px; rgb(245, 245, 245) at 50%; 14px on 21px; 19.25px title lines | 10px 12px; 10px; 1px transparent; 10px; rgb(245, 245, 245) at 50%; 14px on 21px; 19.25px title lines |
| default sm | 10px 12px; 10px; 1px transparent; 10px; transparent; 14px on 21px; 19.25px title lines | 10px 12px; 10px; 1px transparent; 10px; transparent; 14px on 21px; 19.25px title lines | 10px 12px; 10px; 1px transparent; 10px; transparent; 14px on 21px; 19.25px title lines |
| outline sm | 10px 12px; 10px; 1px rgb(229, 229, 229); 10px; transparent; 14px on 21px; 19.25px title lines | 10px 12px; 10px; 1px rgb(229, 229, 229); 10px; transparent; 14px on 21px; 19.25px title lines | 10px 12px; 10px; 1px rgb(229, 229, 229); 10px; transparent; 14px on 21px; 19.25px title lines |
| muted sm | 10px 12px; 10px; 1px transparent; 10px; rgb(245, 245, 245) at 50%; 14px on 21px; 19.25px title lines | 10px 12px; 10px; 1px transparent; 10px; rgb(245, 245, 245) at 50%; 14px on 21px; 19.25px title lines | 10px 12px; 10px; 1px transparent; 10px; rgb(245, 245, 245) at 50%; 14px on 21px; 19.25px title lines |
| default xs | 8px 10px; 8px; 1px transparent; 10px; transparent; 12px on 18px; 19.25px title lines | 8px 10px; 8px; 1px transparent; 10px; transparent; 12px on 16px; 19.25px title lines | 8px 10px; 8px; 1px transparent; 10px; transparent; 12px on 18px; 19.25px title lines |
| outline xs | 8px 10px; 8px; 1px rgb(229, 229, 229); 10px; transparent; 12px on 18px; 19.25px title lines | 8px 10px; 8px; 1px rgb(229, 229, 229); 10px; transparent; 12px on 16px; 19.25px title lines | 8px 10px; 8px; 1px rgb(229, 229, 229); 10px; transparent; 12px on 18px; 19.25px title lines |
| muted xs | 8px 10px; 8px; 1px transparent; 10px; rgb(245, 245, 245) at 50%; 12px on 18px; 19.25px title lines | 8px 10px; 8px; 1px transparent; 10px; rgb(245, 245, 245) at 50%; 12px on 16px; 19.25px title lines | 8px 10px; 8px; 1px transparent; 10px; rgb(245, 245, 245) at 50%; 12px on 18px; 19.25px title lines |

## Under the pointer

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| Lead preview, item 2; Image, item 1; Image, item 2; Image, item 3; and 2 more | border | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | desktop light |
| Lead preview, item 2; Image, item 1; Image, item 2; Image, item 3; and 3 more | fill | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) | desktop light |
| Link, item 1 | border | 1px transparent | 1px transparent | 1px transparent | desktop light, desktop dark |
| Lead preview, item 2; Image, item 1; Image, item 2; Image, item 3; and 2 more | border | 1px rgb(245, 255, 255) at 10% | 1px rgb(245, 255, 255) at 10% | 1px rgb(245, 255, 255) at 10% | desktop dark |
| Lead preview, item 2; Image, item 1; Image, item 2; Image, item 3; and 3 more | fill | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) | desktop dark |

## With keyboard focus

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| Lead preview, item 2; Image, item 1; Image, item 2; Image, item 3; and 2 more | border | 1px rgb(161, 161, 161) | 1px rgb(229, 229, 229) | 1px rgb(161, 161, 161) | desktop light, phone light |
| Lead preview, item 2; Image, item 1; Image, item 2; Image, item 3; and 3 more | shadow | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none | desktop light, phone light |
| Lead preview, item 2; Image, item 1; Image, item 2; Image, item 3; and 3 more | outline | none | 2px rgb(161, 161, 161) 2px away | 2px rgb(161, 161, 161) 2px away | desktop light, phone light |
| Link, item 1 | border | 1px rgb(161, 161, 161) | 1px transparent | 1px rgb(161, 161, 161) | desktop light, phone light |
| Lead preview, item 2; Image, item 1; Image, item 2; Image, item 3; and 2 more | border | 1px rgb(115, 115, 115) | 1px rgb(245, 255, 255) at 10% | 1px rgb(115, 115, 115) | desktop dark, phone dark |
| Lead preview, item 2; Image, item 1; Image, item 2; Image, item 3; and 3 more | shadow | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none | desktop dark, phone dark |
| Lead preview, item 2; Image, item 1; Image, item 2; Image, item 3; and 3 more | outline | none | 2px rgb(115, 115, 115) 2px away | 2px rgb(115, 115, 115) 2px away | desktop dark, phone dark |
| Link, item 1 | border | 1px rgb(115, 115, 115) | 1px transparent | 1px rgb(115, 115, 115) | desktop dark, phone dark |

## Where a press lands on a link row

The box in which a press lands, then real presses on the first whole pixel inside each edge, by mouse on the wide window and by touch on the phone, and with the keys.

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| Lead preview, item 2; RTL, item 2 | press area | 449×43px | 449×43px | 449×43px | desktop light |
| Lead preview, item 2; Image, item 1; Image, item 2; Image, item 3; and 3 more | presses from its 4 edges | 4 | 4 | 4 | desktop light, phone light |
| Lead preview, item 2; Image, item 1; Image, item 2; Image, item 3; and 3 more | from Enter | 1 | 1 | 1 | desktop light, phone light |
| Lead preview, item 2; Image, item 1; Image, item 2; Image, item 3; and 3 more | from Space | 0 | 0 | 0 | desktop light, phone light |
| Image, item 1; Image, item 2; Image, item 3; Link, item 1; Link, item 2 | press area | 449×67px | 449×75px | 449×67px | desktop light |
| Lead preview, item 2 | press area | 261×61px | 261×61px | 261×61px | phone light |
| Image, item 1; Image, item 2 | press area | 261×67px | 261×75px | 261×67px | phone light |
| Image, item 3 | press area | 261×67px | 261×110px | 261×67px | phone light |
| Link, item 1; Link, item 2 | press area | 261×88px | 261×96px | 261×88px | phone light |
| RTL, item 2 | press area | 261×43px | 261×43px | 261×43px | phone light |

## Item in other components' examples

| Component | Part | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- | --- |
| Spinner | item | height | 42px | 50px | 42px | all |
| Spinner | item | padding | 10px 12px | 14px 16px | 10px 12px | all |
| Spinner | item | gap | 10px | 14px | 10px | all |
| Spinner | item | radius | 16px | 10px | 10px | all |
| Spinner | item | fill | rgb(245, 245, 245) at 50% | rgb(245, 245, 245) at 50% | rgb(245, 245, 245) at 50% | desktop light, phone light |
| Spinner | item | font size | 14px | 14px | 14px | all |
| Spinner | item | line height | 20px | 20px | 20px | all |
| Spinner | item | fill | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% | desktop dark, phone dark |
| Combobox | item | height | 39.25px | 37.25px | 39.25px | all |
| Combobox | item | padding | 0px | 0px | 0px | all |
| Combobox | item | gap | 8px | 8px | 8px | all |
| Combobox | item | radius | 10px | 10px | 10px | all |
| Combobox | item | fill | transparent | transparent | transparent | all |
| Combobox | item | font size | 14px | 14px | 14px | all |
| Combobox | item | line height | 20px | 20px | 20px | all |
| Combobox | description | height | 18px | 16px | 18px | all |
| Combobox | description | padding | 0px | 0px | 0px | all |
| Combobox | description | gap | 0px | 0px | 0px | all |
| Combobox | description | radius | 0px | 0px | 0px | all |
| Combobox | description | fill | transparent | transparent | transparent | all |
| Combobox | description | font size | 12px | 12px | 12px | all |
| Combobox | description | line height | 18px | 16px | 18px | all |
| Progress | item | height | 38px | 38px | 38px | desktop light, desktop dark |
| Progress | item | padding | 8px 0px | 8px 10px | 8px 0px | all |
| Progress | item | gap | 8px | 8px | 8px | all |
| Progress | item | radius | 10px | 10px | 10px | all |
| Progress | item | fill | transparent | transparent | transparent | all |
| Progress | item | font size | 14px | 14px | 14px | all |
| Progress | item | line height | 20px | 20px | 20px | all |
| Progress | item | height | 38px | 65.25px | 65.25px | phone light, phone dark |
| Select | item | height | 39.25px | 37.25px | 39.25px | all |
| Select | item | padding | 0px | 0px | 0px | all |
| Select | item | gap | 8px | 8px | 8px | all |
| Select | item | radius | 10px | 10px | 10px | all |
| Select | item | fill | transparent | transparent | transparent | all |
| Select | item | font size | 14px | 14px | 14px | all |
| Select | item | line height | 20px | 20px | 20px | all |
| Select | description | height | 18px | 16px | 18px | all |
| Select | description | padding | 0px | 0px | 0px | all |
| Select | description | gap | 0px | 0px | 0px | all |
| Select | description | radius | 0px | 0px | 0px | all |
| Select | description | fill | transparent | transparent | transparent | all |
| Select | description | font size | 12px | 12px | 12px | all |
| Select | description | line height | 18px | 16px | 18px | all |

## For readers who ask for it, after

Link's outlined row at 1280×800.

| Asked for | Border | Focused border | Focused outline | Color change |
| --- | --- | --- | --- | --- |
| more contrast, light | 1px rgb(229, 229, 229) | 1px rgb(115, 115, 115) | 2px rgb(115, 115, 115) 2px away | 0.1s |
| forced colors, light | 1px rgb(0, 0, 159) | 1px rgb(0, 0, 159) | 2px rgb(5, 0, 73) at 80% 2px away | 0.1s |
| reduced motion, light | 1px rgb(229, 229, 229) | 1px rgb(161, 161, 161) | 2px rgb(161, 161, 161) 2px away | 0s |
| more contrast, dark | 1px rgb(245, 255, 255) at 10% | 1px rgb(115, 115, 115) | 2px rgb(115, 115, 115) 2px away | 0.1s |
| forced colors, dark | 1px rgb(255, 255, 0) | 1px rgb(255, 255, 0) | 2px rgb(0, 230, 255) at 80% 2px away | 0.1s |
| reduced motion, dark | 1px rgb(245, 255, 255) at 10% | 1px rgb(115, 115, 115) | 2px rgb(115, 115, 115) 2px away | 0s |
