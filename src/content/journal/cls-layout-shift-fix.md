---
title: 'CLS: how to stop a page from jumping while it loads'
seoTitle: 'How to Fix CLS: Stop Your Page Jumping While It Loads'
description: 'You go to tap a link and the page jumps. That is layout shift. Five causes, a snippet that names the culprit, and the CSS that holds things still.'
date: 2026-12-23
topic: 'speed'
tags: ['core web vitals', 'speed', 'css']
service: 'care-seo-growth'
faqs:
  - q: 'What is a good CLS score?'
    a: '0.1 or less. Above 0.25 is poor. It has no unit: it combines how much of the screen moved and how far it moved.'
  - q: 'My CLS is fine in Lighthouse but poor in Search Console. Why?'
    a: 'Lighthouse only watches the page load. Real visitors scroll, and lazy pictures or ads further down can shift things then. Scroll slowly with the snippet running and you will see them.'
---

You are about to tap "Cancel". A banner loads, everything slides down, and you have tapped "Pay now". Google measures that jump as Cumulative Layout Shift and wants it [below 0.1](https://web.dev/articles/cls).

The rule behind every fix is the same: **keep the place before the thing arrives.**

## Who is pushing?

Paste this in the Chrome console, reload, then scroll slowly to the bottom:

```js
new PerformanceObserver((list) => {
  for (const s of list.getEntries()) {
    if (!s.hadRecentInput) console.log(s.value.toFixed(3), s.sources.map((x) => x.node));
  }
}).observe({ type: 'layout-shift', buffered: true });
```

It prints the elements that were moved. The culprit is usually the thing just above them.

## Five causes, five fixes

| Cause | Fix |
|---|---|
| Images without a size | Write `width` and `height` on every `<img>` |
| Maps, videos, ads | A box with a fixed shape around them |
| Offer bar added at the top by a script | Print it in the HTML, or let it float over the page |
| Web font swaps in with other proportions | A fallback font adjusted to match |
| Animating `top`, `height` or `margin` | Animate `transform` instead |

The CSS for the first four:

```css
img, video { max-width: 100%; height: auto; }   /* with width and height in the HTML */
.map, .embed { aspect-ratio: 16 / 9; }
.offer-bar { min-height: 48px; }
.cookie-note { position: fixed; inset: auto 16px 16px; }

@font-face {
  font-family: "Brand fallback";
  src: local("Arial");
  size-adjust: 104%;        /* nudge until a paragraph wraps the same way */
  ascent-override: 92%;
}
body { font-family: "Brand", "Brand fallback", sans-serif; }
```

People worry that `width="1600" height="900"` will break the phone layout. It won't. With `height: auto` the browser uses the two numbers only to work out the shape.

## Test it slowly

Jumps only show when things arrive late. In Chrome's Network tab choose **Slow 4G**, tick **Disable cache** and reload. On your fast office wifi the page looked calm. Now you see what a customer on a crowded bus sees, and in which order the pieces land.

## Shifts that don't count

Movement within half a second of a tap is expected, so opening a menu or a "read more" is free. Loading ten more products a full second after the tap is not: show empty grey cards first.

## Where to look first

Test the page with a phone-sized window, because the same banner is 5% of a laptop screen and 20% of a phone. Start with the product page or the page your ads point to. After that comes [LCP](/journal/lcp-fix-largest-contentful-paint/), and the two together cover most of what [Lighthouse complains about](/journal/website-speed-lighthouse-report-explained/).
