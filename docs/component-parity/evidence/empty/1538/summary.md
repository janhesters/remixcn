# Empty's examples beside shadcn's Nova, before and after #1538

Captured 2026-12-23T16:55:34.626Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/empty, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 5d3a65003. After: 9ceddec8b. [empty.json](empty.json) holds every value, also the ones that match on all three.

## Presses and keys

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| desktop light, desktop dark | Lead preview | clicks, middle and four edges | 5 of 5 | 5 of 5 | 5 of 5 |
| all | Lead preview | Enter | follows it | follows it | follows it |
| desktop light, desktop dark | InputGroup | clicks, middle and four edges | 5 of 5 | 5 of 5 | 5 of 5 |
| all | InputGroup | typed text | billing | billing | billing |
| all | InputGroup | Tab goes on to | Contact support | Contact support | Contact support |
| all | InputGroup | Contact support: top, middle and bottom | 3 of 3 | 3 of 3 | 3 of 3 |
| all | InputGroup | Contact support: Enter | follows it | follows it | follows it |
| desktop light, desktop dark | RTL | clicks, middle and four edges | 5 of 5 | 5 of 5 | 5 of 5 |
| all | RTL | Enter | follows it | follows it | follows it |
| phone light, phone dark | Lead preview | taps, middle and four edges | 5 of 5 | 5 of 5 | 5 of 5 |
| phone light, phone dark | InputGroup | taps, middle and four edges | 3 of 5 | 5 of 5 | 5 of 5 |
| phone light, phone dark | RTL | taps, middle and four edges | 5 of 5 | 5 of 5 | 5 of 5 |

## In each page's own font

### Changed

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| all | Lead preview | Learn More size | 109px × 28px | 101.45px × 28px | 105.45px × 28px |
| all | Lead preview | Learn More padding | 0px 10px | 1px 6px 1px 10px | 1px 10px |
| all | Lead preview | Learn More target | 109px × 28px | 101.45px × 28px | 105.45px × 35px |
| all | Lead preview | Learn More target beyond its box | 0px 0px 0px 0px | 0px 0px 0px 0px | 4px 0px 3px 0px |
| desktop light, desktop dark | Background | empty state size | 638px × 384px | 638px × 217.5px | 638px × 384px |
| all | InputGroup | Contact support size | 106px × 18px | 98.84px × 16px | 98.84px × 20px |
| all | InputGroup | Contact support padding | 0px | 0px | 2px 0px |
| desktop light, desktop dark | InputGroup | Contact support target | 106px × 20px | 98.84px × 16px | 98.84px × 20px |
| all | RTL | Learn More target | 123px × 30px | 112.13px × 28px | 112.13px × 35px |
| all | RTL | Learn More target beyond its box | 2px 0px 0px 0px | 0px 0px 0px 0px | 4px 0px 3px 0px |
| phone light, phone dark | Background | empty state size | 340px × 384px | 340px × 217.5px | 340px × 384px |
| phone light, phone dark | InputGroup | Contact support target | 106px × 18px | 98.84px × 18px | 98.84px × 22px |

### Different from Nova, and not changed

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| all | Lead preview | title size | 99.77px × 20px | 90.48px × 20px | 90.48px × 20px |
| desktop light, phone light | Lead preview | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, phone light | Lead preview | first words | No Projects Yet: 500, rgb(0, 0, 0) | No Projects Yet: 500, rgb(10, 10, 10) | No Projects Yet: 500, rgb(10, 10, 10) |
| desktop light, phone light | Lead preview | Learn More text | 12.8px on 22.4px, 500, rgb(115, 115, 115) | 12.8px on 19.2px, 500, rgb(115, 115, 115) | 12.8px on 19.2px, 500, rgb(115, 115, 115) |
| desktop light, desktop dark | Outline | empty state size | 558px × 215.5px | 558px × 192.75px | 558px × 192.75px |
| desktop light, desktop dark | Outline | header size | 384px × 121.5px | 374.31px × 98.75px | 374.31px × 98.75px |
| all | Outline | title size | 138.36px × 20px | 126.42px × 20px | 126.42px × 20px |
| desktop light, phone light | Outline | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, desktop dark | Outline | description size | 384px × 45.5px | 374.31px × 22.75px | 374.31px × 22.75px |
| desktop light, phone light | Outline | first words | Cloud Storage Empty: 500, rgb(0, 0, 0) | Cloud Storage Empty: 500, rgb(10, 10, 10) | Cloud Storage Empty: 500, rgb(10, 10, 10) |
| all | Background | title size | 104.41px × 20px | 92.45px × 20px | 92.45px × 20px |
| desktop light, phone light | Background | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, phone light | Background | first words | No Notifications: 500, rgb(0, 0, 0) | No Notifications: 500, rgb(10, 10, 10) | No Notifications: 500, rgb(10, 10, 10) |
| all | Avatar | title size | 78.81px × 20px | 69.47px × 20px | 69.47px × 20px |
| desktop light, phone light | Avatar | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, phone light | Avatar | first words | User Offline: 500, rgb(0, 0, 0) | LR: 400, rgb(115, 115, 115) | LR: 400, rgb(115, 115, 115) |
| desktop light, phone light | Avatar | initials | not there | 14px on 20px, 400, rgb(115, 115, 115), on rgb(245, 245, 245) | 14px on 20px, 400, rgb(115, 115, 115), on rgb(245, 245, 245) |
| desktop light, desktop dark | Avatar Group | header size | 300px × 114.75px | 282.48px × 114.75px | 282.48px × 114.75px |
| all | Avatar Group | title size | 123.77px × 20px | 112.77px × 20px | 112.77px × 20px |
| desktop light, phone light | Avatar Group | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, desktop dark | Avatar Group | description size | 300px × 22.75px | 282.48px × 22.75px | 282.48px × 22.75px |
| desktop light, phone light | Avatar Group | first words | No Team Members: 500, rgb(0, 0, 0) | CN: 400, rgb(115, 115, 115) | CN: 400, rgb(115, 115, 115) |
| desktop light, phone light | Avatar Group | initials | not there | 14px on 20px, 400, rgb(115, 115, 115), on rgb(245, 245, 245) | 14px on 20px, 400, rgb(115, 115, 115), on rgb(245, 245, 245) |
| desktop light, desktop dark | InputGroup | empty state size | 638px × 202.25px | 638px × 206.25px | 638px × 206.25px |
| all | InputGroup | title size | 107.77px × 20px | 95.94px × 20px | 95.94px × 20px |
| desktop light, phone light | InputGroup | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| all | InputGroup | description 2 size | 182px × 22.75px | 174.36px × 22.75px | 174.36px × 22.75px |
| desktop light, desktop dark | InputGroup | content size | 384px × 64.75px | 384px × 68.75px | 384px × 68.75px |
| desktop light, phone light | InputGroup | first words | 404 - Not Found: 500, rgb(0, 0, 0) | 404 - Not Found: 500, rgb(10, 10, 10) | 404 - Not Found: 500, rgb(10, 10, 10) |
| desktop light, desktop dark | InputGroup | input group size | 288px × 32px | 288px × 36px | 288px × 36px |
| desktop light, desktop dark | InputGroup | search field size | 236.39px × 32px | 236.41px × 34px | 236.41px × 34px |
| desktop light | InputGroup | search field text | 14px on 20px, 400, rgb(0, 0, 0) | 14px on 20px, 400, rgb(10, 10, 10) | 14px on 20px, 400, rgb(10, 10, 10) |
| desktop light, desktop dark | InputGroup | search field target | 236.39px × 32px | 236.41px × 34px | 236.41px × 34px |
| desktop light, desktop dark | InputGroup | Contact support target beyond its box | 2px 0px 0px 0px | 0px 0px 0px 0px | 0px 0px 0px 0px |
| desktop light, desktop dark | RTL | header size | 315px × 98.75px | 283.8px × 98.75px | 283.8px × 98.75px |
| all | RTL | title size | 95.95px × 20px | 98.63px × 20px | 98.63px × 20px |
| desktop light, phone light | RTL | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, desktop dark | RTL | description size | 315px × 22.75px | 283.8px × 22.75px | 283.8px × 22.75px |
| desktop light, phone light | RTL | first words | لا توجد مشاريع بعد: 500, rgb(0, 0, 0) | لا توجد مشاريع بعد: 500, rgb(10, 10, 10) | لا توجد مشاريع بعد: 500, rgb(10, 10, 10) |
| all | RTL | Learn More size | 123px × 28px | 112.13px × 28px | 112.13px × 28px |
| all | RTL | Learn More padding | 0px 10px 0px 6px | 1px 10px 1px 6px | 1px 10px 1px 6px |
| desktop light, phone light | RTL | Learn More text | 12.8px on 22.4px, 500, rgb(115, 115, 115) | 12.8px on 19.2px, 500, rgb(115, 115, 115) | 12.8px on 19.2px, 500, rgb(115, 115, 115) |
| desktop dark, phone dark | Lead preview | Learn More text | 12.8px on 22.4px, 500, rgb(161, 161, 161) | 12.8px on 19.2px, 500, rgb(161, 161, 161) | 12.8px on 19.2px, 500, rgb(161, 161, 161) |
| desktop dark, phone dark | Avatar | first words | User Offline: 500, rgb(250, 250, 250) | LR: 400, rgb(161, 161, 161) | LR: 400, rgb(161, 161, 161) |
| desktop dark, phone dark | Avatar | initials | not there | 14px on 20px, 400, rgb(161, 161, 161), on rgb(38, 38, 38) | 14px on 20px, 400, rgb(161, 161, 161), on rgb(38, 38, 38) |
| desktop dark, phone dark | Avatar Group | first words | No Team Members: 500, rgb(250, 250, 250) | CN: 400, rgb(161, 161, 161) | CN: 400, rgb(161, 161, 161) |
| desktop dark, phone dark | Avatar Group | initials | not there | 14px on 20px, 400, rgb(161, 161, 161), on rgb(38, 38, 38) | 14px on 20px, 400, rgb(161, 161, 161), on rgb(38, 38, 38) |
| desktop dark, phone dark | RTL | Learn More text | 12.8px on 22.4px, 500, rgb(161, 161, 161) | 12.8px on 19.2px, 500, rgb(161, 161, 161) | 12.8px on 19.2px, 500, rgb(161, 161, 161) |
| phone light, phone dark | Avatar Group | empty state size | 340px × 229.5px | 340px × 206.75px | 340px × 206.75px |
| phone light, phone dark | Avatar Group | header size | 292px × 137.5px | 282.48px × 114.75px | 282.48px × 114.75px |
| phone light, phone dark | Avatar Group | description size | 292px × 45.5px | 282.48px × 22.75px | 282.48px × 22.75px |
| phone light, phone dark | InputGroup | empty state size | 340px × 202.25px | 340px × 206.25px | 340px × 206.25px |
| phone light, phone dark | InputGroup | content size | 292px × 64.75px | 292px × 68.75px | 292px × 68.75px |
| phone light, phone dark | InputGroup | input group size | 292px × 32px | 292px × 36px | 292px × 36px |
| phone light, phone dark | InputGroup | search field size | 240.39px × 32px | 240.41px × 34px | 240.41px × 34px |
| phone light | InputGroup | search field text | 16px on 24px, 400, rgb(0, 0, 0) | 16px on 24px, 400, rgb(10, 10, 10) | 16px on 24px, 400, rgb(10, 10, 10) |
| phone light, phone dark | InputGroup | search field target | 240.39px × 32px | 240.41px × 34px | 240.41px × 34px |
| phone light, phone dark | InputGroup | Contact support target beyond its box | 0px 0px 0px 0px | 2px 0px 0px 0px | 2px 0px 0px 0px |
| phone light, phone dark | RTL | frame size | 340px × 288px | 340px × 293.5px | 340px × 293.5px |

## In the same font

### Changed

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| all | Lead preview | Learn More size | 107px × 28px | 103px × 28px | 107px × 28px |
| all | Lead preview | Learn More padding | 0px 10px | 1px 6px 1px 10px | 1px 10px |
| all | Lead preview | Learn More target | 107px × 28px | 103px × 28px | 107px × 35px |
| all | Lead preview | Learn More target beyond its box | 0px 0px 0px 0px | 0px 0px 0px 0px | 4px 0px 3px 0px |
| desktop light, desktop dark | Background | empty state size | 638px × 384px | 638px × 217.5px | 638px × 384px |
| all | InputGroup | Contact support size | 103px × 18px | 103px × 18px | 103px × 22px |
| all | InputGroup | Contact support padding | 0px | 0px | 2px 0px |
| desktop light, desktop dark | InputGroup | Contact support target | 103px × 20px | 103px × 18px | 103px × 22px |
| all | RTL | Learn More target | 111px × 28px | 111px × 28px | 111px × 35px |
| all | RTL | Learn More target beyond its box | 0px 0px 0px 0px | 0px 0px 0px 0px | 4px 0px 3px 0px |
| phone light, phone dark | Background | empty state size | 340px × 384px | 340px × 217.5px | 340px × 384px |
| phone light, phone dark | InputGroup | Contact support target | 103px × 18px | 103px × 20px | 103px × 22px |
| phone light, phone dark | InputGroup | Contact support target beyond its box | 0px 0px 0px 0px | 2px 0px 0px 0px | 0px 0px 0px 0px |

### Different from Nova, and not changed

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| desktop light, phone light | Lead preview | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, phone light | Lead preview | first words | No Projects Yet: 500, rgb(0, 0, 0) | No Projects Yet: 500, rgb(10, 10, 10) | No Projects Yet: 500, rgb(10, 10, 10) |
| desktop light, phone light | Lead preview | Learn More text | 12.8px on 22.4px, 500, rgb(115, 115, 115) | 12.8px on 19.2px, 500, rgb(115, 115, 115) | 12.8px on 19.2px, 500, rgb(115, 115, 115) |
| desktop light, phone light | Outline | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, phone light | Outline | first words | Cloud Storage Empty: 500, rgb(0, 0, 0) | Cloud Storage Empty: 500, rgb(10, 10, 10) | Cloud Storage Empty: 500, rgb(10, 10, 10) |
| desktop light, phone light | Background | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, phone light | Background | first words | No Notifications: 500, rgb(0, 0, 0) | No Notifications: 500, rgb(10, 10, 10) | No Notifications: 500, rgb(10, 10, 10) |
| desktop light, phone light | Avatar | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, phone light | Avatar | first words | User Offline: 500, rgb(0, 0, 0) | LR: 400, rgb(115, 115, 115) | LR: 400, rgb(115, 115, 115) |
| desktop light, phone light | Avatar | initials | not there | 14px on 20px, 400, rgb(115, 115, 115), on rgb(245, 245, 245) | 14px on 20px, 400, rgb(115, 115, 115), on rgb(245, 245, 245) |
| desktop light, phone light | Avatar Group | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, phone light | Avatar Group | first words | No Team Members: 500, rgb(0, 0, 0) | CN: 400, rgb(115, 115, 115) | CN: 400, rgb(115, 115, 115) |
| desktop light, phone light | Avatar Group | initials | not there | 14px on 20px, 400, rgb(115, 115, 115), on rgb(245, 245, 245) | 14px on 20px, 400, rgb(115, 115, 115), on rgb(245, 245, 245) |
| desktop light, desktop dark | InputGroup | empty state size | 638px × 202.25px | 638px × 206.25px | 638px × 206.25px |
| desktop light, phone light | InputGroup | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, desktop dark | InputGroup | content size | 384px × 64.75px | 384px × 68.75px | 384px × 68.75px |
| desktop light, phone light | InputGroup | first words | 404 - Not Found: 500, rgb(0, 0, 0) | 404 - Not Found: 500, rgb(10, 10, 10) | 404 - Not Found: 500, rgb(10, 10, 10) |
| desktop light, desktop dark | InputGroup | input group size | 288px × 32px | 288px × 36px | 288px × 36px |
| desktop light, desktop dark | InputGroup | search field size | 236.39px × 32px | 236.41px × 34px | 236.41px × 34px |
| desktop light | InputGroup | search field text | 14px on 20px, 400, rgb(0, 0, 0) | 14px on 20px, 400, rgb(10, 10, 10) | 14px on 20px, 400, rgb(10, 10, 10) |
| desktop light, desktop dark | InputGroup | search field target | 236.39px × 32px | 236.41px × 34px | 236.41px × 34px |
| desktop light, desktop dark | InputGroup | Contact support target beyond its box | 2px 0px 0px 0px | 0px 0px 0px 0px | 0px 0px 0px 0px |
| desktop light, phone light | RTL | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, phone light | RTL | first words | لا توجد مشاريع بعد: 500, rgb(0, 0, 0) | لا توجد مشاريع بعد: 500, rgb(10, 10, 10) | لا توجد مشاريع بعد: 500, rgb(10, 10, 10) |
| all | RTL | Learn More padding | 0px 10px 0px 6px | 1px 10px 1px 6px | 1px 10px 1px 6px |
| desktop light, phone light | RTL | Learn More text | 12.8px on 22.4px, 500, rgb(115, 115, 115) | 12.8px on 19.2px, 500, rgb(115, 115, 115) | 12.8px on 19.2px, 500, rgb(115, 115, 115) |
| desktop dark, phone dark | Lead preview | Learn More text | 12.8px on 22.4px, 500, rgb(161, 161, 161) | 12.8px on 19.2px, 500, rgb(161, 161, 161) | 12.8px on 19.2px, 500, rgb(161, 161, 161) |
| desktop dark, phone dark | Avatar | first words | User Offline: 500, rgb(250, 250, 250) | LR: 400, rgb(161, 161, 161) | LR: 400, rgb(161, 161, 161) |
| desktop dark, phone dark | Avatar | initials | not there | 14px on 20px, 400, rgb(161, 161, 161), on rgb(38, 38, 38) | 14px on 20px, 400, rgb(161, 161, 161), on rgb(38, 38, 38) |
| desktop dark, phone dark | Avatar Group | first words | No Team Members: 500, rgb(250, 250, 250) | CN: 400, rgb(161, 161, 161) | CN: 400, rgb(161, 161, 161) |
| desktop dark, phone dark | Avatar Group | initials | not there | 14px on 20px, 400, rgb(161, 161, 161), on rgb(38, 38, 38) | 14px on 20px, 400, rgb(161, 161, 161), on rgb(38, 38, 38) |
| desktop dark, phone dark | RTL | Learn More text | 12.8px on 22.4px, 500, rgb(161, 161, 161) | 12.8px on 19.2px, 500, rgb(161, 161, 161) | 12.8px on 19.2px, 500, rgb(161, 161, 161) |
| phone light, phone dark | InputGroup | empty state size | 340px × 202.25px | 340px × 206.25px | 340px × 206.25px |
| phone light, phone dark | InputGroup | content size | 292px × 64.75px | 292px × 68.75px | 292px × 68.75px |
| phone light, phone dark | InputGroup | input group size | 292px × 32px | 292px × 36px | 292px × 36px |
| phone light, phone dark | InputGroup | search field size | 240.39px × 32px | 240.41px × 34px | 240.41px × 34px |
| phone light | InputGroup | search field text | 16px on 24px, 400, rgb(0, 0, 0) | 16px on 24px, 400, rgb(10, 10, 10) | 16px on 24px, 400, rgb(10, 10, 10) |
| phone light, phone dark | InputGroup | search field target | 240.39px × 32px | 240.41px × 34px | 240.41px × 34px |
| phone light, phone dark | RTL | frame size | 340px × 288px | 340px × 293.5px | 340px × 293.5px |

## Without photos

### Changed

None.

### Different from Nova, and not changed

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| desktop light, phone light | Avatar | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, phone light | Avatar Group | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |

## With more contrast

### Changed

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| all | Lead preview | Learn More size | 107px × 28px | 103px × 28px | 107px × 28px |
| all | Lead preview | Learn More padding | 0px 10px | 1px 6px 1px 10px | 1px 10px |
| all | Lead preview | Learn More target | 107px × 28px | 103px × 28px | 107px × 35px |
| all | Lead preview | Learn More target beyond its box | 0px 0px 0px 0px | 0px 0px 0px 0px | 4px 0px 3px 0px |
| desktop light, desktop dark | Background | empty state size | 638px × 384px | 638px × 217.5px | 638px × 384px |
| all | InputGroup | Contact support size | 103px × 18px | 103px × 18px | 103px × 22px |
| all | InputGroup | Contact support padding | 0px | 0px | 2px 0px |
| desktop light, desktop dark | InputGroup | Contact support target | 103px × 20px | 103px × 18px | 103px × 22px |
| all | RTL | Learn More target | 111px × 28px | 111px × 28px | 111px × 35px |
| all | RTL | Learn More target beyond its box | 0px 0px 0px 0px | 0px 0px 0px 0px | 4px 0px 3px 0px |
| phone light, phone dark | Background | empty state size | 340px × 384px | 340px × 217.5px | 340px × 384px |
| phone light, phone dark | InputGroup | Contact support target | 103px × 18px | 103px × 20px | 103px × 22px |
| phone light, phone dark | InputGroup | Contact support target beyond its box | 0px 0px 0px 0px | 2px 0px 0px 0px | 0px 0px 0px 0px |

### Different from Nova, and not changed

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| desktop light, phone light | Lead preview | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, phone light | Lead preview | description text | 14px on 22.75px, 400, rgb(115, 115, 115) | 14px on 22.75px, 400, rgb(110, 111, 111) | 14px on 22.75px, 400, rgb(110, 111, 111) |
| desktop light, phone light | Lead preview | first words | No Projects Yet: 500, rgb(0, 0, 0) | No Projects Yet: 500, rgb(10, 10, 10) | No Projects Yet: 500, rgb(10, 10, 10) |
| desktop light, phone light | Lead preview | Learn More text | 12.8px on 22.4px, 500, rgb(115, 115, 115) | 12.8px on 19.2px, 500, rgb(110, 111, 111) | 12.8px on 19.2px, 500, rgb(110, 111, 111) |
| desktop light, phone light | Outline | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, phone light | Outline | description text | 14px on 22.75px, 400, rgb(115, 115, 115) | 14px on 22.75px, 400, rgb(110, 111, 111) | 14px on 22.75px, 400, rgb(110, 111, 111) |
| desktop light, phone light | Outline | first words | Cloud Storage Empty: 500, rgb(0, 0, 0) | Cloud Storage Empty: 500, rgb(10, 10, 10) | Cloud Storage Empty: 500, rgb(10, 10, 10) |
| desktop light, phone light | Background | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, phone light | Background | description text | 14px on 22.75px, 400, rgb(115, 115, 115) | 14px on 22.75px, 400, rgb(110, 111, 111) | 14px on 22.75px, 400, rgb(110, 111, 111) |
| desktop light, phone light | Background | first words | No Notifications: 500, rgb(0, 0, 0) | No Notifications: 500, rgb(10, 10, 10) | No Notifications: 500, rgb(10, 10, 10) |
| desktop light, phone light | Avatar | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, phone light | Avatar | description text | 14px on 22.75px, 400, rgb(115, 115, 115) | 14px on 22.75px, 400, rgb(110, 111, 111) | 14px on 22.75px, 400, rgb(110, 111, 111) |
| desktop light, phone light | Avatar | first words | User Offline: 500, rgb(0, 0, 0) | LR: 400, rgb(110, 111, 111) | LR: 400, rgb(110, 111, 111) |
| desktop light, phone light | Avatar | initials | not there | 14px on 20px, 400, rgb(110, 111, 111), on rgb(245, 245, 245) | 14px on 20px, 400, rgb(110, 111, 111), on rgb(245, 245, 245) |
| desktop light, phone light | Avatar Group | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, phone light | Avatar Group | description text | 14px on 22.75px, 400, rgb(115, 115, 115) | 14px on 22.75px, 400, rgb(110, 111, 111) | 14px on 22.75px, 400, rgb(110, 111, 111) |
| desktop light, phone light | Avatar Group | first words | No Team Members: 500, rgb(0, 0, 0) | CN: 400, rgb(110, 111, 111) | CN: 400, rgb(110, 111, 111) |
| desktop light, phone light | Avatar Group | initials | not there | 14px on 20px, 400, rgb(110, 111, 111), on rgb(245, 245, 245) | 14px on 20px, 400, rgb(110, 111, 111), on rgb(245, 245, 245) |
| desktop light, desktop dark | InputGroup | empty state size | 638px × 202.25px | 638px × 206.25px | 638px × 206.25px |
| desktop light, phone light | InputGroup | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, phone light | InputGroup | description text | 14px on 22.75px, 400, rgb(115, 115, 115) | 14px on 22.75px, 400, rgb(110, 111, 111) | 14px on 22.75px, 400, rgb(110, 111, 111) |
| desktop light, phone light | InputGroup | description 2 text | 14px on 22.75px, 400, rgb(115, 115, 115) | 14px on 22.75px, 400, rgb(110, 111, 111) | 14px on 22.75px, 400, rgb(110, 111, 111) |
| desktop light, desktop dark | InputGroup | content size | 384px × 64.75px | 384px × 68.75px | 384px × 68.75px |
| desktop light, phone light | InputGroup | first words | 404 - Not Found: 500, rgb(0, 0, 0) | 404 - Not Found: 500, rgb(10, 10, 10) | 404 - Not Found: 500, rgb(10, 10, 10) |
| desktop light, desktop dark | InputGroup | input group size | 288px × 32px | 288px × 36px | 288px × 36px |
| desktop light, desktop dark | InputGroup | search field size | 236.39px × 32px | 236.41px × 34px | 236.41px × 34px |
| desktop light | InputGroup | search field text | 14px on 20px, 400, rgb(0, 0, 0) | 14px on 20px, 400, rgb(10, 10, 10) | 14px on 20px, 400, rgb(10, 10, 10) |
| desktop light, desktop dark | InputGroup | search field target | 236.39px × 32px | 236.41px × 34px | 236.41px × 34px |
| desktop light, phone light | InputGroup | Contact support text | 14px on 22.75px, 400, rgb(115, 115, 115) | 14px on 22.75px, 400, rgb(110, 111, 111) | 14px on 22.75px, 400, rgb(110, 111, 111) |
| desktop light, desktop dark | InputGroup | Contact support target beyond its box | 2px 0px 0px 0px | 0px 0px 0px 0px | 0px 0px 0px 0px |
| desktop light, phone light | RTL | title text | 14px on 20px, 500, rgb(0, 0, 0) | 14px on 20px, 500, rgb(10, 10, 10) | 14px on 20px, 500, rgb(10, 10, 10) |
| desktop light, phone light | RTL | description text | 14px on 22.75px, 400, rgb(115, 115, 115) | 14px on 22.75px, 400, rgb(110, 111, 111) | 14px on 22.75px, 400, rgb(110, 111, 111) |
| desktop light, phone light | RTL | first words | لا توجد مشاريع بعد: 500, rgb(0, 0, 0) | لا توجد مشاريع بعد: 500, rgb(10, 10, 10) | لا توجد مشاريع بعد: 500, rgb(10, 10, 10) |
| all | RTL | Learn More padding | 0px 10px 0px 6px | 1px 10px 1px 6px | 1px 10px 1px 6px |
| desktop light, phone light | RTL | Learn More text | 12.8px on 22.4px, 500, rgb(115, 115, 115) | 12.8px on 19.2px, 500, rgb(110, 111, 111) | 12.8px on 19.2px, 500, rgb(110, 111, 111) |
| desktop dark, phone dark | Lead preview | Learn More text | 12.8px on 22.4px, 500, rgb(161, 161, 161) | 12.8px on 19.2px, 500, rgb(161, 161, 161) | 12.8px on 19.2px, 500, rgb(161, 161, 161) |
| desktop dark, phone dark | Avatar | first words | User Offline: 500, rgb(250, 250, 250) | LR: 400, rgb(161, 161, 161) | LR: 400, rgb(161, 161, 161) |
| desktop dark, phone dark | Avatar | initials | not there | 14px on 20px, 400, rgb(161, 161, 161), on rgb(38, 38, 38) | 14px on 20px, 400, rgb(161, 161, 161), on rgb(38, 38, 38) |
| desktop dark, phone dark | Avatar Group | first words | No Team Members: 500, rgb(250, 250, 250) | CN: 400, rgb(161, 161, 161) | CN: 400, rgb(161, 161, 161) |
| desktop dark, phone dark | Avatar Group | initials | not there | 14px on 20px, 400, rgb(161, 161, 161), on rgb(38, 38, 38) | 14px on 20px, 400, rgb(161, 161, 161), on rgb(38, 38, 38) |
| desktop dark, phone dark | RTL | Learn More text | 12.8px on 22.4px, 500, rgb(161, 161, 161) | 12.8px on 19.2px, 500, rgb(161, 161, 161) | 12.8px on 19.2px, 500, rgb(161, 161, 161) |
| phone light, phone dark | InputGroup | empty state size | 340px × 202.25px | 340px × 206.25px | 340px × 206.25px |
| phone light, phone dark | InputGroup | content size | 292px × 64.75px | 292px × 68.75px | 292px × 68.75px |
| phone light, phone dark | InputGroup | input group size | 292px × 32px | 292px × 36px | 292px × 36px |
| phone light, phone dark | InputGroup | search field size | 240.39px × 32px | 240.41px × 34px | 240.41px × 34px |
| phone light | InputGroup | search field text | 16px on 24px, 400, rgb(0, 0, 0) | 16px on 24px, 400, rgb(10, 10, 10) | 16px on 24px, 400, rgb(10, 10, 10) |
| phone light, phone dark | InputGroup | search field target | 240.39px × 32px | 240.41px × 34px | 240.41px × 34px |
| phone light, phone dark | RTL | frame size | 340px × 288px | 340px × 293.5px | 340px × 293.5px |

## In forced colors

### Changed

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| all | Lead preview | Learn More size | 107px × 28px | 103px × 28px | 107px × 28px |
| all | Lead preview | Learn More padding | 0px 10px | 1px 6px 1px 10px | 1px 10px |
| all | Lead preview | Learn More target | 107px × 28px | 103px × 28px | 107px × 35px |
| all | Lead preview | Learn More target beyond its box | 0px 0px 0px 0px | 0px 0px 0px 0px | 4px 0px 3px 0px |
| desktop light, desktop dark | Background | empty state size | 638px × 384px | 638px × 217.5px | 638px × 384px |
| all | InputGroup | Contact support size | 103px × 18px | 103px × 18px | 103px × 22px |
| all | InputGroup | Contact support padding | 0px | 0px | 2px 0px |
| desktop light, desktop dark | InputGroup | Contact support target | 103px × 20px | 103px × 18px | 103px × 22px |
| all | RTL | Learn More target | 111px × 28px | 111px × 28px | 111px × 35px |
| all | RTL | Learn More target beyond its box | 0px 0px 0px 0px | 0px 0px 0px 0px | 4px 0px 3px 0px |
| phone light, phone dark | Background | empty state size | 340px × 384px | 340px × 217.5px | 340px × 384px |
| phone light, phone dark | InputGroup | Contact support target | 103px × 18px | 103px × 20px | 103px × 22px |
| phone light, phone dark | InputGroup | Contact support target beyond its box | 0px 0px 0px 0px | 2px 0px 0px 0px | 0px 0px 0px 0px |

### Different from Nova, and not changed

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| desktop light, phone light | Lead preview | Learn More text | 12.8px on 22.4px, 500, rgb(0, 0, 159) | 12.8px on 19.2px, 500, rgb(0, 0, 159) | 12.8px on 19.2px, 500, rgb(0, 0, 159) |
| desktop light, phone light | Avatar | first words | User Offline: 500, rgb(0, 0, 0) | LR: 400, rgb(0, 0, 0) | LR: 400, rgb(0, 0, 0) |
| desktop light, phone light | Avatar | initials | not there | 14px on 20px, 400, rgb(0, 0, 0), on rgb(255, 255, 255) | 14px on 20px, 400, rgb(0, 0, 0), on rgb(255, 255, 255) |
| desktop light, phone light | Avatar Group | first words | No Team Members: 500, rgb(0, 0, 0) | CN: 400, rgb(0, 0, 0) | CN: 400, rgb(0, 0, 0) |
| desktop light, phone light | Avatar Group | initials | not there | 14px on 20px, 400, rgb(0, 0, 0), on rgb(255, 255, 255) | 14px on 20px, 400, rgb(0, 0, 0), on rgb(255, 255, 255) |
| desktop light, desktop dark | InputGroup | empty state size | 638px × 202.25px | 638px × 206.25px | 638px × 206.25px |
| desktop light, desktop dark | InputGroup | content size | 384px × 64.75px | 384px × 68.75px | 384px × 68.75px |
| desktop light, desktop dark | InputGroup | input group size | 288px × 32px | 288px × 36px | 288px × 36px |
| desktop light, desktop dark | InputGroup | search field size | 236.39px × 32px | 236.41px × 34px | 236.41px × 34px |
| desktop light, desktop dark | InputGroup | search field target | 236.39px × 32px | 236.41px × 34px | 236.41px × 34px |
| desktop light, desktop dark | InputGroup | Contact support target beyond its box | 2px 0px 0px 0px | 0px 0px 0px 0px | 0px 0px 0px 0px |
| all | RTL | Learn More padding | 0px 10px 0px 6px | 1px 10px 1px 6px | 1px 10px 1px 6px |
| desktop light, phone light | RTL | Learn More text | 12.8px on 22.4px, 500, rgb(0, 0, 159) | 12.8px on 19.2px, 500, rgb(0, 0, 159) | 12.8px on 19.2px, 500, rgb(0, 0, 159) |
| desktop dark, phone dark | Lead preview | Learn More text | 12.8px on 22.4px, 500, rgb(255, 255, 0) | 12.8px on 19.2px, 500, rgb(255, 255, 0) | 12.8px on 19.2px, 500, rgb(255, 255, 0) |
| desktop dark, phone dark | Avatar | first words | User Offline: 500, rgb(255, 255, 255) | LR: 400, rgb(255, 255, 255) | LR: 400, rgb(255, 255, 255) |
| desktop dark, phone dark | Avatar | initials | not there | 14px on 20px, 400, rgb(255, 255, 255), on rgb(0, 0, 0) | 14px on 20px, 400, rgb(255, 255, 255), on rgb(0, 0, 0) |
| desktop dark, phone dark | Avatar Group | first words | No Team Members: 500, rgb(255, 255, 255) | CN: 400, rgb(255, 255, 255) | CN: 400, rgb(255, 255, 255) |
| desktop dark, phone dark | Avatar Group | initials | not there | 14px on 20px, 400, rgb(255, 255, 255), on rgb(0, 0, 0) | 14px on 20px, 400, rgb(255, 255, 255), on rgb(0, 0, 0) |
| desktop dark, phone dark | RTL | Learn More text | 12.8px on 22.4px, 500, rgb(255, 255, 0) | 12.8px on 19.2px, 500, rgb(255, 255, 0) | 12.8px on 19.2px, 500, rgb(255, 255, 0) |
| phone light, phone dark | InputGroup | empty state size | 340px × 202.25px | 340px × 206.25px | 340px × 206.25px |
| phone light, phone dark | InputGroup | content size | 292px × 64.75px | 292px × 68.75px | 292px × 68.75px |
| phone light, phone dark | InputGroup | input group size | 292px × 32px | 292px × 36px | 292px × 36px |
| phone light, phone dark | InputGroup | search field size | 240.39px × 32px | 240.41px × 34px | 240.41px × 34px |
| phone light, phone dark | InputGroup | search field target | 240.39px × 32px | 240.41px × 34px | 240.41px × 34px |
| phone light, phone dark | RTL | frame size | 340px × 288px | 340px × 293.5px | 340px × 293.5px |

## With text at 200%

### Changed

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| desktop light, desktop dark | Lead preview | Learn More size | 213px × 56px | 34px × 311.13px | 42px × 311.13px |
| all | Lead preview | Learn More padding | 0px 20px | 1px 12px 1px 20px | 1px 20px |
| desktop light, desktop dark | InputGroup | Contact support size | 102px × 81.5px | 21px × 582px | 21px × 590px |
| all | InputGroup | Contact support padding | 0px | 0px | 4px 0px |
| phone light, phone dark | Lead preview | Learn More target | 213px × 56px | 196px × 80.78px | 196px × 95.78px |
| phone light, phone dark | Lead preview | Learn More target beyond its box | 0px 0px 0px 0px | 0px 0px 0px 0px | 8px 0px 7px 0px |
| phone light, phone dark | Background | empty state size | 292px × 768px | 292px × 657px | 292px × 768px |
| phone light, phone dark | InputGroup | Contact support size | 102px × 81.5px | 102px × 81.5px | 102px × 89.5px |
| phone light, phone dark | InputGroup | Contact support target | 102px × 36px | 102px × 36px | 102px × 90px |
| phone light, phone dark | InputGroup | Contact support target beyond its box | 0px 0px 0px 0px | 0px 0px 0px 0px | 0px 0px 46px 0px |
| phone light, phone dark | RTL | Learn More target | takes no press | 98.5px × 311.13px | 98.5px × 326.13px |
| phone light, phone dark | RTL | Learn More target beyond its box | not there | 0px 0px 0px 0px | 8px 0px 7px 0px |

### Different from Nova, and not changed

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| desktop light, desktop dark | Lead preview | frame size | 94px × 768px | 0px × 4553.13px | 0px × 4553.13px |
| desktop light, desktop dark | Lead preview | empty state size | 96px × 1058px | 96px × 4553.13px | 96px × 4553.13px |
| desktop light, desktop dark | Lead preview | header size | 106px × 778px | 0px × 3544px | 0px × 3544px |
| desktop light, desktop dark | Lead preview | title size | 106px × 120px | 20.31px × 520px | 20.31px × 520px |
| desktop light, phone light | Lead preview | title text | 28px on 40px, 500, rgb(0, 0, 0) | 28px on 40px, 500, rgb(10, 10, 10) | 28px on 40px, 500, rgb(10, 10, 10) |
| desktop light, desktop dark | Lead preview | description size | 106px × 546px | 20px × 2912px | 20px × 2912px |
| desktop light, desktop dark | Lead preview | content size | 0px × 64px | 0px × 538px | 0px × 538px |
| desktop light, phone light | Lead preview | first words | No Projects Yet: 500, rgb(0, 0, 0) | No Projects Yet: 500, rgb(10, 10, 10) | No Projects Yet: 500, rgb(10, 10, 10) |
| desktop light, phone light | Lead preview | Learn More text | 25.6px on 44.8px, 500, rgb(115, 115, 115) | 25.6px on 38.4px, 500, rgb(115, 115, 115) | 25.6px on 38.4px, 500, rgb(115, 115, 115) |
| desktop light, desktop dark | Outline | frame size | 160px × 768px | 160px × 3368.13px | 160px × 3368.13px |
| desktop light, desktop dark | Outline | empty state size | 98px × 782px | 98px × 3208.13px | 98px × 3208.13px |
| desktop light, desktop dark | Outline | runs out sideways | yes | no | no |
| desktop light, desktop dark | Outline | header size | 132px × 596px | 0px × 2708.5px | 0px × 2708.5px |
| desktop light, desktop dark | Outline | title size | 132px × 120px | 23.3px × 640px | 23.3px × 640px |
| desktop light, phone light | Outline | title text | 28px on 40px, 500, rgb(0, 0, 0) | 28px on 40px, 500, rgb(10, 10, 10) | 28px on 40px, 500, rgb(10, 10, 10) |
| desktop light, desktop dark | Outline | description size | 132px × 364px | 25px × 1956.5px | 25px × 1956.5px |
| desktop light, desktop dark | Outline | content size | 0px × 56px | 0px × 369.63px | 0px × 369.63px |
| desktop light, phone light | Outline | first words | Cloud Storage Empty: 500, rgb(0, 0, 0) | Cloud Storage Empty: 500, rgb(10, 10, 10) | Cloud Storage Empty: 500, rgb(10, 10, 10) |
| desktop light, desktop dark | Background | frame size | 94px × 768px | 0px × 2792.5px | 0px × 2792.5px |
| desktop light, desktop dark | Background | empty state size | 96px × 768px | 96px × 2792.5px | 96px × 2792.5px |
| desktop light, desktop dark | Background | runs out sideways | yes | no | no |
| desktop light, desktop dark | Background | header size | 159px × 465px | 0px × 2366.5px | 0px × 2366.5px |
| desktop light, desktop dark | Background | title size | 159px × 80px | 20.31px × 480px | 20.31px × 480px |
| desktop light, phone light | Background | title text | 28px on 40px, 500, rgb(0, 0, 0) | 28px on 40px, 500, rgb(10, 10, 10) | 28px on 40px, 500, rgb(10, 10, 10) |
| desktop light, desktop dark | Background | description size | 159px × 273px | 23px × 1774.5px | 23px × 1774.5px |
| desktop light, desktop dark | Background | content size | 0px × 64px | 0px × 298px | 0px × 298px |
| desktop light, phone light | Background | first words | No Notifications: 500, rgb(0, 0, 0) | No Notifications: 500, rgb(10, 10, 10) | No Notifications: 500, rgb(10, 10, 10) |
| desktop light, desktop dark | Avatar | frame size | 94px × 768px | 0px × 3799.25px | 0px × 3799.25px |
| desktop light, desktop dark | Avatar | empty state size | 96px × 908.5px | 96px × 3799.25px | 96px × 3799.25px |
| desktop light, desktop dark | Avatar | runs out sideways | yes | no | no |
| desktop light, desktop dark | Avatar | header size | 119px × 724.5px | 0px × 3228.5px | 0px × 3228.5px |
| desktop light, desktop dark | Avatar | title size | 119px × 80px | 20.3px × 400px | 20.3px × 400px |
| desktop light, phone light | Avatar | title text | 28px on 40px, 500, rgb(0, 0, 0) | 28px on 40px, 500, rgb(10, 10, 10) | 28px on 40px, 500, rgb(10, 10, 10) |
| desktop light, desktop dark | Avatar | description size | 119px × 500.5px | 25px × 2684.5px | 25px × 2684.5px |
| desktop light, desktop dark | Avatar | content size | 0px × 56px | 0px × 442.75px | 0px × 442.75px |
| desktop light, phone light | Avatar | first words | User Offline: 500, rgb(0, 0, 0) | LR: 400, rgb(115, 115, 115) | LR: 400, rgb(115, 115, 115) |
| desktop light, phone light | Avatar | initials | not there | 28px on 40px, 400, rgb(115, 115, 115), on rgb(245, 245, 245) | 28px on 40px, 400, rgb(115, 115, 115), on rgb(245, 245, 245) |
| desktop light, desktop dark | Avatar Group | frame size | 94px × 768px | 0px × 2623.13px | 0px × 2623.13px |
| desktop light, desktop dark | Avatar Group | empty state size | 96px × 504.5px | 96px × 2623.13px | 96px × 2623.13px |
| desktop light, desktop dark | Avatar Group | header size | 256px × 320.5px | 0px × 2125.5px | 0px × 2125.5px |
| desktop light, desktop dark | Avatar Group | title size | 235.52px × 40px | 24.3px × 480px | 24.3px × 480px |
| desktop light, phone light | Avatar Group | title text | 28px on 40px, 500, rgb(0, 0, 0) | 28px on 40px, 500, rgb(10, 10, 10) | 28px on 40px, 500, rgb(10, 10, 10) |
| desktop light, desktop dark | Avatar Group | description size | 256px × 136.5px | 25px × 1501.5px | 25px × 1501.5px |
| desktop light, desktop dark | Avatar Group | content size | 0px × 56px | 0px × 369.63px | 0px × 369.63px |
| desktop light, phone light | Avatar Group | first words | No Team Members: 500, rgb(0, 0, 0) | CN: 400, rgb(115, 115, 115) | CN: 400, rgb(115, 115, 115) |
| desktop light, phone light | Avatar Group | initials | not there | 28px on 40px, 400, rgb(115, 115, 115), on rgb(245, 245, 245) | 28px on 40px, 400, rgb(115, 115, 115), on rgb(245, 245, 245) |
| desktop light, desktop dark | InputGroup | frame size | 94px × 768px | 0px × 4519px | 0px × 4519px |
| desktop light, desktop dark | InputGroup | empty state size | 96px × 945px | 96px × 4519px | 96px × 4519px |
| desktop light, desktop dark | InputGroup | header size | 127px × 551px | 0px × 3226px | 0px × 3226px |
| desktop light, desktop dark | InputGroup | title size | 127px × 80px | 20.3px × 480px | 20.3px × 480px |
| desktop light, phone light | InputGroup | title text | 28px on 40px, 500, rgb(0, 0, 0) | 28px on 40px, 500, rgb(10, 10, 10) | 28px on 40px, 500, rgb(10, 10, 10) |
| desktop light, desktop dark | InputGroup | description size | 127px × 455px | 23px × 2730px | 23px × 2730px |
| desktop light, desktop dark | InputGroup | description 2 size | 102px × 182px | 21px × 1001px | 21px × 1001px |
| desktop light, desktop dark | InputGroup | content size | 0px × 266px | 0px × 1165px | 0px × 1165px |
| desktop light, phone light | InputGroup | first words | 404 - Not Found: 500, rgb(0, 0, 0) | 404 - Not Found: 500, rgb(10, 10, 10) | 404 - Not Found: 500, rgb(10, 10, 10) |
| desktop light, desktop dark | InputGroup | input group size | 2px × 64px | 2px × 144px | 2px × 144px |
| desktop light, desktop dark | InputGroup | search field size | 24px × 64px | 24px × 70px | 24px × 70px |
| desktop light | InputGroup | search field text | 28px on 40px, 400, rgb(0, 0, 0) | 28px on 40px, 400, rgb(10, 10, 10) | 28px on 40px, 400, rgb(10, 10, 10) |
| desktop light, desktop dark | InputGroup | search field target | 24px × 64px | takes no press | takes no press |
| desktop light, desktop dark | InputGroup | search field target beyond its box | 0px 0px 0px 0px | not there | not there |
| desktop light, desktop dark | InputGroup | Contact support target | 95px × 38px | takes no press | takes no press |
| desktop light, desktop dark | InputGroup | Contact support target beyond its box | 2px -4px 0px -3px | not there | not there |
| desktop light, desktop dark | RTL | frame size | 160px × 576px | 160px × 3081.13px | 160px × 3081.13px |
| desktop light, desktop dark | RTL | empty state size | 96px × 876px | 96px × 3017.13px | 96px × 3017.13px |
| desktop light, desktop dark | RTL | header size | 91px × 596px | 0px × 2088px | 0px × 2088px |
| desktop light, desktop dark | RTL | title size | 91px × 120px | 19px × 520px | 19px × 520px |
| desktop light, phone light | RTL | title text | 28px on 40px, 500, rgb(0, 0, 0) | 28px on 40px, 500, rgb(10, 10, 10) | 28px on 40px, 500, rgb(10, 10, 10) |
| desktop light, desktop dark | RTL | description size | 91px × 364px | 21px × 1456px | 21px × 1456px |
| desktop light, desktop dark | RTL | content size | 0px × 64px | 0px × 458px | 0px × 458px |
| desktop light, phone light | RTL | first words | لا توجد مشاريع بعد: 500, rgb(0, 0, 0) | لا توجد مشاريع بعد: 500, rgb(10, 10, 10) | لا توجد مشاريع بعد: 500, rgb(10, 10, 10) |
| desktop light, desktop dark | RTL | Learn More size | 224px × 56px | 34px × 311.13px | 34px × 311.13px |
| all | RTL | Learn More padding | 0px 20px 0px 12px | 1px 20px 1px 12px | 1px 20px 1px 12px |
| desktop light, phone light | RTL | Learn More text | 25.6px on 44.8px, 500, rgb(115, 115, 115) | 25.6px on 38.4px, 500, rgb(115, 115, 115) | 25.6px on 38.4px, 500, rgb(115, 115, 115) |
| desktop dark, phone dark | Lead preview | Learn More text | 25.6px on 44.8px, 500, rgb(161, 161, 161) | 25.6px on 38.4px, 500, rgb(161, 161, 161) | 25.6px on 38.4px, 500, rgb(161, 161, 161) |
| desktop dark, phone dark | Avatar | first words | User Offline: 500, rgb(250, 250, 250) | LR: 400, rgb(161, 161, 161) | LR: 400, rgb(161, 161, 161) |
| desktop dark, phone dark | Avatar | initials | not there | 28px on 40px, 400, rgb(161, 161, 161), on rgb(38, 38, 38) | 28px on 40px, 400, rgb(161, 161, 161), on rgb(38, 38, 38) |
| desktop dark, phone dark | Avatar Group | first words | No Team Members: 500, rgb(250, 250, 250) | CN: 400, rgb(161, 161, 161) | CN: 400, rgb(161, 161, 161) |
| desktop dark, phone dark | Avatar Group | initials | not there | 28px on 40px, 400, rgb(161, 161, 161), on rgb(38, 38, 38) | 28px on 40px, 400, rgb(161, 161, 161), on rgb(38, 38, 38) |
| desktop dark, phone dark | RTL | Learn More text | 25.6px on 44.8px, 500, rgb(161, 161, 161) | 25.6px on 38.4px, 500, rgb(161, 161, 161) | 25.6px on 38.4px, 500, rgb(161, 161, 161) |
| phone light, phone dark | Lead preview | empty state size | 292px × 705px | 292px × 763.78px | 292px × 763.78px |
| phone light, phone dark | Lead preview | content size | 196px × 64px | 196px × 98px | 196px × 98px |
| phone light, phone dark | Lead preview | Learn More size | 213px × 56px | 196px × 80.78px | 196px × 80.78px |
| phone light, phone dark | Outline | frame size | 292px × 768px | 292px × 1103.25px | 292px × 1103.25px |
| phone light, phone dark | Outline | empty state size | 196px × 782px | 196px × 1007.25px | 196px × 1007.25px |
| phone light, phone dark | Outline | header size | 132px × 596px | 98px × 727px | 98px × 727px |
| phone light, phone dark | Outline | title size | 132px × 120px | 98px × 160px | 98px × 160px |
| phone light, phone dark | Outline | description size | 132px × 364px | 98px × 455px | 98px × 455px |
| phone light, phone dark | Outline | content size | 98px × 56px | 98px × 150.25px | 98px × 150.25px |
| phone light, phone dark | Avatar | empty state size | 292px × 686.5px | 292px × 707.63px | 292px × 707.63px |
| phone light, phone dark | Avatar | content size | 196px × 56px | 196px × 77.13px | 196px × 77.13px |
| phone light, phone dark | Avatar Group | empty state size | 292px × 504.5px | 292px × 611.13px | 292px × 611.13px |
| phone light, phone dark | Avatar Group | header size | 256px × 320.5px | 196px × 406px | 196px × 406px |
| phone light, phone dark | Avatar Group | title size | 235.52px × 40px | 196px × 80px | 196px × 80px |
| phone light, phone dark | Avatar Group | description size | 256px × 136.5px | 196px × 182px | 196px × 182px |
| phone light, phone dark | Avatar Group | content size | 196px × 56px | 196px × 77.13px | 196px × 77.13px |
| phone light, phone dark | InputGroup | frame size | 292px × 768px | 292px × 811px | 292px × 811px |
| phone light, phone dark | InputGroup | empty state size | 292px × 763px | 292px × 811px | 292px × 811px |
| phone light, phone dark | InputGroup | content size | 196px × 220.5px | 196px × 268.5px | 196px × 268.5px |
| phone light, phone dark | InputGroup | input group size | 196px × 64px | 196px × 112px | 196px × 112px |
| phone light, phone dark | InputGroup | search field size | 94.8px × 64px | 146px × 70px | 146px × 70px |
| phone light | InputGroup | search field text | 32px on 48px, 400, rgb(0, 0, 0) | 32px on 48px, 400, rgb(10, 10, 10) | 32px on 48px, 400, rgb(10, 10, 10) |
| phone light, phone dark | InputGroup | search field target | 94.8px × 64px | 146px × 70px | 146px × 70px |
| phone light, phone dark | RTL | frame size | 292px × 576px | 292px × 1201.13px | 292px × 1201.13px |
| phone light, phone dark | RTL | empty state size | 132px × 876px | 194.5px × 1199.63px | 194.5px × 1199.63px |
| phone light, phone dark | RTL | header size | 91px × 596px | 98.5px × 550.5px | 98.5px × 550.5px |
| phone light, phone dark | RTL | title size | 91px × 120px | 98.5px × 120px | 98.5px × 120px |
| phone light, phone dark | RTL | description size | 91px × 364px | 98.5px × 318.5px | 98.5px × 318.5px |
| phone light, phone dark | RTL | content size | 36px × 64px | 98.5px × 178px | 98.5px × 178px |
| phone light, phone dark | RTL | Learn More size | 224px × 56px | 98.5px × 311.13px | 98.5px × 311.13px |
