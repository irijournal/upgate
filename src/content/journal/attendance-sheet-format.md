---
title: 'Attendance sheet format: one grid, five letters, no guessing on the 31st'
seoTitle: 'Staff Attendance Sheet Format in Excel (Example)'
description: 'An attendance sheet for a small team: one grid per month, five letters, late rules everybody knows, and an Excel formula that counts the days for you.'
date: 2026-12-31
topic: 'software'
tags: ['formats', 'staff', 'attendance']
service: 'web-apps-saas'
faqs:
  - q: 'Which letters are used in an attendance sheet?'
    a: 'P for present, A for absent, H for half day, L for paid leave and W for weekly off. Five letters are enough. Write the legend on the sheet.'
  - q: 'How do I count present days in Excel?'
    a: 'Use =COUNTIF(B2:AF2,"P")+COUNTIF(B2:AF2,"H")/2 for each row. It counts full days and adds half days as 0.5.'
---

"I was here on the 14th."
"No, that was the 13th."
"On the 13th was my cousin's engagement."

So there are two people and three memories. The sheet has only one.

## Monthly attendance sheet format

```text
January 2027    1 2 3 4 5 6 7 8 9 10 ...  P    H   L   A
Raju            P P W P P H P P P W       23   1   1   0
Sunita          L P W P P P P P H W       22   2   2   0
Imran           P W P P P P A P W P       24   0   0   1

P present   H half day   L paid leave   A absent   W weekly off
```

One page per month, on the wall or in Excel. Everybody can see it. That's not to shame anyone. When all can see it, mistakes get noticed on the 14th and not on the 31st.

## Excel attendance formula: present, leave, absent

Names in column A, days in B to AF. Then, for each row:

```text
Present:   =COUNTIF(B2:AF2,"P")+COUNTIF(B2:AF2,"H")/2
Leave:     =COUNTIF(B2:AF2,"L")
Absent:    =COUNTIF(B2:AF2,"A")
```

Copy it down. You'll never count with a pencil tip again.

## Decide these four things first

| Question | One possible answer |
|---|---|
| From when is it "late"? | 15 minutes, three times a month are free |
| What's a half day? | Less than five hours |
| Who enters it? | The first person who opens, before 11 |
| Until when can it be corrected? | The next evening, both initial it |

Talk it over with the team, then write it under the grid. A rule nobody knows is an ambush.

## About fingerprint machines and selfies

A machine at the door is right for thirty people and three shifts. For five it says something you may not want to say. If you do collect fingerprints or locations, you're holding sensitive data. Tell people what it's for, keep it no longer than needed, and protect it.

## Look for patterns kindly

Somebody is absent on three Mondays in a row. You can write a warning. Or you can ask, "Is everything all right on Sundays?" Sometimes it's a sick father. The sheet shows you where to ask. It doesn't tell you what the answer is.

From here it's a short way to the [salary slip](/journal/salary-slip-format/), because days, leave and advances are already there. With several shops or shifts, let the phone do the ticking. That's a small piece of [custom software](/services/custom-crm-software/) and not a big one.
