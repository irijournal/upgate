---
title: 'How to fix LCP: find the one element that is slow'
seoTitle: 'How to Fix LCP (Largest Contentful Paint), Step by Step'
description: 'LCP measures when the biggest thing on the first screen appears. Find which element it is, see which of four delays is to blame, and fix that one.'
date: 2026-12-23
topic: 'speed'
tags: ['core web vitals', 'speed', 'images']
service: 'care-seo-growth'
faqs:
  - q: 'What is a good LCP score?'
    a: '2.5 seconds or less for at least 75 out of 100 real visits. Above 4 seconds Google calls it poor.'
  - q: 'Why is my LCP good on my laptop and bad in PageSpeed Insights?'
    a: 'Your laptop has fast wifi and a warm cache. PageSpeed tests a mid-range phone on a slow connection, and the field data at the top comes from real visitors.'
---

LCP is the moment the largest text or picture on the first screen shows up. Google wants it within [2.5 seconds](https://web.dev/articles/lcp). Most people start by compressing everything. Start by finding the element.

## Step 1: which element is it?

Open the page in Chrome, press F12, paste this in the Console and reload:

```js
new PerformanceObserver((list) => {
  const last = list.getEntries().at(-1);
  console.log(Math.round(last.startTime) + ' ms', last.element);
}).observe({ type: 'largest-contentful-paint', buffered: true });
```

Nine times out of ten it is a hero photo, a banner slider or a big heading waiting for its font.

## Step 2: which delay is it?

| Delay | What you see | Fix |
|---|---|---|
| Server is slow | Nothing at all for a second | Cache pages, use a CDN, better hosting |
| Picture is found late | Text first, long gap, then photo | Put it in the HTML, not in CSS or a slider script |
| Picture is heavy | Photo appears top to bottom | Right size, AVIF or WebP |
| Shown late | File has arrived but stays invisible | Remove the fade-in, the hidden slide, the blocking script |

The second row is the one people miss. A background image in a stylesheet can't start loading until the stylesheet has arrived and been read.

## Step 3: write the hero properly

```html
<img src="/hero-960.avif"
     srcset="/hero-640.avif 640w, /hero-960.avif 960w, /hero-1600.avif 1600w"
     sizes="100vw" width="1600" height="900"
     fetchpriority="high" alt="Tea being poured at our counter in Shillong">
```

Three details do the work. `fetchpriority="high"` tells the browser this one comes first. There is no `loading="lazy"`, which belongs on pictures further down and only delays this one. Width and height keep the page [from jumping](/journal/cls-layout-shift-fix/).

## Step 4: look at the first byte

If the HTML itself takes 1.5 seconds to arrive, no picture will be on time. Check it with the one-line test in our [hosting guide](/journal/website-hosting-types-explained/).

## A real one

A portfolio site we built had a painted gate as its first view, drawn by a script. On a simulated slow phone it took 3.7 seconds. We put a photo of that same gate in the HTML and let the script take over afterwards. First view: 1.9 seconds, same look.

Change one thing, measure, then change the next. The [audit](/audit/) shows where to begin.

For the owner who doesn’t write code, the same topic in Hinglish: [website slow kyu hai](/journal/website-slow-kyu-hai/).
