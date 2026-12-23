---
title: 'Website hosting explained: shared, VPS, cloud or static'
seoTitle: 'Website Hosting Types Explained: Shared, VPS, Cloud'
description: 'Shared, VPS, cloud, managed or static hosting? What each one is, who it suits and where it hurts, so that you rent the right room.'
date: 2026-12-23
topic: 'planning'
tags: ['hosting', 'planning', 'speed']
service: 'website-design-development'
faqs:
  - q: 'Is free hosting good enough for a business website?'
    a: 'For a static site, often yes: GitHub Pages, Cloudflare Pages and Netlify have solid free plans. Read their limits on commercial use and traffic first. Avoid free hosts that put adverts on your pages.'
  - q: 'Does the server have to be in India?'
    a: 'It helps when pages are built on request. For static files a CDN matters more, because it keeps copies in Indian cities whatever country the server sits in.'
---

Hosting is renting a computer that never sleeps. The types differ in one thing: how much of that computer is yours, and how much of the housekeeping.

| Type | What you get | Good for | Where it hurts |
|---|---|---|---|
| Shared | A bed in a dormitory | Small WordPress sites | A noisy neighbour slows you down |
| VPS | Your own flat | Custom software, many sites | You do the repairs and security updates |
| Cloud | Rooms that appear when needed | Apps with changing traffic | Bills that also appear when needed |
| Managed | A flat with a caretaker | Shops, busy WordPress | Costs more, fewer freedoms |
| Static + CDN | Printed copies in every city | Company sites, blogs, landing pages | Needs a service for forms and logins |

## Which one do you need?

Ask what happens when a visitor opens a page. If the page is the same for everyone, it can be made once and handed out as a finished file. That is [static hosting](/journal/static-vs-dynamic-website/), and it is hard to beat on speed or price. This website works that way.

If the page changes for each person (a cart, a booking, a dashboard), a server has to think. Then you are choosing between managed, VPS and cloud, and the honest question is who will be awake when it breaks. If the answer is "nobody", take managed.

## Five questions for the host

1. How long does the server take to send the first byte? Under 0.8 seconds is [what Google calls good](https://web.dev/articles/ttfb).
2. Are backups daily, kept elsewhere, and can I restore one myself?
3. Is the SSL certificate free and renewed on its own?
4. What happens when I cross the limit: slower, a bigger bill, or offline?
5. Does support answer at 9 pm on a Sunday?

You can test the first one now. In a terminal:

```bash
curl -s -o /dev/null -w "First byte: %{time_starttransfer}s\n" https://example.com/
```

Run it five times and ignore the first result.

## A mistake we see often

A slow site gets moved to a bigger server and stays slow. Usually the page is heavy: four-megabyte photos, nine plugins, three chat widgets. A better room does not fix that. [Run the free audit](/audit/) first, then talk about hosting.
