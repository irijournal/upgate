---
title: 'Clean up your customer list in Excel before you move to software'
seoTitle: 'Clean a Customer List in Excel: 7 Steps With Formulas'
description: 'Double names, numbers with and without +91, dates as text. Seven steps with formulas to clean your list before any import. Works in Google Sheets.'
date: 2026-12-24
topic: 'software'
tags: ['excel', 'data', 'import']
service: 'web-apps-saas'
faqs:
  - q: 'How do I find duplicates in Excel?'
    a: 'Clean the phone numbers first, then use Conditional Formatting, Highlight Duplicate Values on that column. Names are a poor way to compare, because people write them differently.'
  - q: 'Should I delete old customers from the list?'
    a: 'If you don’t need their data any more, yes. Old lists cost you time, and privacy law expects you not to keep personal data forever.'
---

New software doesn't fix an old list. It imports the mess, only faster. One afternoon of cleaning saves weeks of "why is she in there twice?"

## Before you start

Save a copy: `customers-original.xlsx`. Don't touch it again. Work on the second file.

## How to clean a customer list in 7 steps

**1. One row, one person. One column, one fact.** If a cell says "Rakesh 98xxx Pune", split it with *Data, Text to Columns*.

**2. Remove invisible spaces.**

```text
=TRIM(CLEAN(A2))
```

"Asha" and "Asha " look the same to you, but not to a computer.

**3. One format for phone numbers.** Take off everything that isn't part of the last ten digits:

```text
=RIGHT(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(B2," ",""),"-",""),"+",""),10)
```

This works for Indian mobile numbers. Keep numbers from other countries in a separate column.

**4. Check that ten digits are there.**

```text
=IF(LEN(C2)=10,"ok","check")
```

Filter by "check" and look at them by hand. There'll be fewer than you fear.

**5. Real dates.** If a date sits on the left side of the cell, it's text. `=DATEVALUE(D2)` often helps. Watch out for 03/04: is that March or April? Look at a row where the day is above 12.

**6. Fixed words.** "Pune", "PUNE", "poona", "Pune city" become one. Copy the column, remove duplicates, and you see all variants. Then find and replace.

**7. Now the duplicates,** by phone number. Don't delete blindly. Two rows with one number may be a couple.

## Columns that are enough

```text
name | phone | email | city | first_order | last_order | what | may_we_message (yes/no) | note
```

`may_we_message` is the one everybody forgets. Without a yes, the row is a contact, not a marketing list.

## Notes that shouldn't move along

Read the notes column once with the customer's eyes. "Talks too much." "Never pays." In new software, more people will read it, and one day perhaps the customer.

## A trial with twenty rows

Never import everything at once. Take twenty rows, including the strange ones: a name with an apostrophe, a missing number, Hindi letters. Look at them in the new system. Then the rest.

If you're still deciding whether you need software at all, start with [these signs](/journal/excel-to-software/). A clean list may be enough for another year.
