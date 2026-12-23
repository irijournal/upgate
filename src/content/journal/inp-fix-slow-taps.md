---
title: 'What is INP? Why your website feels stuck when you tap it'
seoTitle: 'What Is INP, and How to Fix Slow Taps and Clicks'
description: 'INP measures how long a page takes to answer a tap. How to find the slow tap, and the four-line change that makes most buttons feel instant.'
date: 2026-12-23
topic: 'speed'
tags: ['core web vitals', 'speed', 'javascript']
service: 'care-seo-growth'
faqs:
  - q: 'What is a good INP score?'
    a: '200 milliseconds or less, for at least 75 out of 100 real visits. Above 500 milliseconds Google calls it poor.'
  - q: 'Does INP affect Google rankings?'
    a: 'It is one of the three Core Web Vitals, and those are part of Google''s page experience signals. A useful page with a slow button still beats a fast page with nothing on it.'
---

You tap "Add to cart". Nothing. You tap again. Now there are two in the cart. That gap between the finger and the first visible change is what INP measures, on every tap, click and key press of the visit, and it reports close to the worst one.

Good is [200 milliseconds or less](https://web.dev/articles/inp). Most slow taps have one cause: the browser is busy running JavaScript and can't draw until it finishes.

## Find the slow tap

Open your page in Chrome, press F12, paste this in the Console, then use the page as a customer would:

```js
new PerformanceObserver((list) => {
  for (const e of list.getEntries()) {
    if (e.interactionId) console.log(e.name, e.duration + ' ms', e.target);
  }
}).observe({ type: 'event', durationThreshold: 40, buffered: true });
```

Your laptop hides the problem. In the Performance tab set CPU throttling to 4x or 6x and try again: that is closer to the phone in your customer's hand.

## Fix it: answer first, work later

Usually a click handler does everything in one breath: update the cart, recalculate shipping, tell Analytics, tell the ad pixel. The screen changes only after the last of them. Cut it into pieces and give the browser a moment to draw:

```js
const pause = () => globalThis.scheduler?.yield?.() ?? new Promise((r) => setTimeout(r, 0));

button.addEventListener('click', async () => {
  button.textContent = 'Adding…'; // 1. answer the finger
  await pause();                  // 2. let the screen change
  addToCart();                    // 3. do the work
  await pause();
  tellAnalytics();                // 4. the least urgent comes last
});
```

Nothing became faster here. The order changed, and it feels like a different shop.

## The other usual suspects

- **A filter that redraws 500 products on each letter typed.** Wait until the typing stops for 200 milliseconds, then redraw.
- **A menu that opens with a heavy animation.** Move `transform` and `opacity`, never `height` or `top`.
- **Chat and ad scripts.** They run on the same thread as your buttons. See [what third-party scripts cost](/journal/third-party-scripts-cost/).
- **A very long page.** Add `content-visibility: auto` to sections far below the fold.

## Check with real people

Lab tools can't tap your page like a customer in a hurry. Look at the Core Web Vitals report in Search Console: it uses real Chrome visits over the last 28 days, so a fix needs about a month to show fully.

If you only do one thing, fix the button that makes you money. Then run the [audit](/audit/) for the rest.
