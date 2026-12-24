---
title: 'Google Search Console: a ten-minute weekly routine'
seoTitle: 'Google Search Console: A 10-Minute Weekly Routine'
description: 'Search Console shows what people typed before they found you. How to set it up properly, the four things to look at each week, and what to do with them.'
date: 2026-12-23
topic: 'seo'
tags: ['search console', 'seo', 'analytics']
service: 'care-seo-growth'
faqs:
  - q: 'Why does Search Console show different numbers than Google Analytics?'
    a: 'They count different things. Search Console counts clicks in Google''s results. Analytics counts sessions on your site from everywhere, and only for visitors whose browser runs its script.'
  - q: 'How long does it take to show data?'
    a: 'The first numbers appear after a few days, and it keeps 16 months. Set it up today, even if you won''t read it until later. It can''t show you the past.'
---

Analytics tells you what people did on your site. Search Console tells you what they typed *before* they came, and that is the more valuable half. It is free, and most small businesses open it twice in their life.

## Set it up once, properly

Add a **Domain** property, not a single address. It covers http, https, www and every folder. Google gives you a line of text to put into your DNS:

```text
Type: TXT    Name: @    Value: google-site-verification=xxxxxxxxxxxx
```

Then submit your [sitemap](/journal/xml-sitemap-guide/), and make sure the *owner* is you and not your agency. They can be added as users.

## Every Monday, ten minutes

**1. Performance (5 minutes).** Set the dates to "Last 28 days" and compare with the period before. Then sort queries by impressions.

| You see | It means | Do |
|---|---|---|
| Many impressions, few clicks, position 1–5 | The title doesn't tempt | [Rewrite the title](/journal/title-tag-examples/) |
| Position 8–20 | Google likes you a little | Improve that page, link to it |
| Queries you never thought of | A gift | Write the page |
| Your own name only | Nobody new is finding you | Start answering questions |

To see only the questions, filter queries with this regular expression:

```text
^(how|what|why|when|which|can|is|kya|kaise|kitna|kyu)\b
```

**2. Pages (2 minutes).** Has the number of indexed pages dropped? Click the reason. One or two odd pages are normal. A sudden jump in "Not found" or "Blocked by robots.txt" is not.

**3. Core Web Vitals (1 minute).** Any address that turned red. Start with the page that has the most visitors.

**4. Manual actions and Security issues (10 seconds).** Both should say "No issues detected". If they don't, forget the other three.

## Write one line

Keep a note with the date, one number and one action. "4 Jan: tiffin page 900 impressions, 11 clicks, new title." Four weeks later you'll know if it worked. Without the line you will only have an opinion.

## Two traps

A big drop on the last two days is only data that hasn't arrived yet. And average position is an average: one new query at position 60 makes the whole number look worse while nothing bad has happened. Look at clicks first.

Too busy for Mondays? This routine is part of [what we do for clients](/services/care-seo-growth/), and you get the one line.

New to all this, and more comfortable in Hinglish? Start with [SEO kya hota hai](/journal/seo-kya-hota-hai/).
