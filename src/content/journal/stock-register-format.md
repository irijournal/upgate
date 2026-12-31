---
title: 'Stock register format: know what you have without walking to the shelf'
seoTitle: 'Stock Register Format in Excel: Example to Copy'
description: 'A stock register with six columns, a filled example you can paste into Excel, the reorder line that does the thinking, and a count that takes ten minutes.'
date: 2026-12-31
topic: 'software'
tags: ['formats', 'stock', 'inventory']
service: 'web-apps-saas'
faqs:
  - q: 'What is a stock register?'
    a: 'A list that shows for every product what came in, what went out and what''s left. The last column must match what''s on the shelf.'
  - q: 'How often should I count my stock?'
    a: 'Not all at once. Count ten products a day. In a month you''ve been through three hundred without closing the shop once.'
---

"We have it, one moment." You disappear into the back. The customer looks at the ceiling. Three minutes later you return with dust on your sleeve and an apology.

The register knows it in three seconds.

## Paste this into Excel

```text
Product              Unit  Start  In   Out  Left  Order at
LED bulb 9 W         pc    120    0    84   36    40
Wire 1.5 mm, red     roll  14     20   11   23    10
Switch, white        pc    260    0    95   165   100
Fan regulator        pc    9      0    9    0     5
```

The formula is Start + In − Out = Left. That's all the accounting you need.

## The column that thinks for you

"Order at" is the number at which you reorder. It has two parts: how many you sell while you wait for the supplier, plus a little for bad luck.

You sell 6 bulbs a day. The supplier takes 5 days. That's 30, plus 10 for bad luck: **40**. In the example above there are 36 left, so you should have called yesterday. Let Excel colour the row red when Left is below Order at. Then you don't need to read, only to look.

## Ten products a day

Counting everything on 31 March is a tradition, like getting a cold on holiday. Do this instead:

1. Take ten lines each morning, before opening.
2. Count. Compare with "Left".
3. Different? Write the real number and a reason: broken, wrong bill, gone.
4. Look at the reasons once a month. "Gone" three times for the same product isn't bad luck.

## Where registers go wrong

- Nobody writes down **what's taken for the shop itself.** The bulb over the till also came from the shelf.
- **Returns** go back onto the shelf and not into the list.
- One product has **three names.** "Bulb 9W", "LED 9", "9 watt bulb". Decide on one.

## When Excel gets tired

Two people can't sell from the same Excel file at the same time without surprises. And if you sell in the shop and online, the last piece gets sold twice. [This is how to prevent it](/journal/stock-sync-overselling/). At that point the bill should lower the stock by itself. See it working in [our inventory demo](/projects/ecommerce-inventory-order-management/), or read about [billing and inventory software](/services/billing-inventory-software/).
