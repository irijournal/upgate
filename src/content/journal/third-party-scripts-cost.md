---
title: 'Chat widgets, pixels, sliders: what third-party scripts really cost'
seoTitle: 'Third-Party Scripts: What They Cost, How to Load Them Later'
description: 'Each widget on your site brings its own code, fonts and trackers. How to weigh them in two minutes, and lighter replacements for six common ones.'
date: 2026-12-23
topic: 'speed'
tags: ['speed', 'javascript', 'privacy']
service: 'care-seo-growth'
faqs:
  - q: 'Should I remove Google Analytics to make my site faster?'
    a: 'Usually not. It is loaded async and is one of the lighter ones. Chat widgets, heatmaps and review sliders cost more, so weigh those first.'
  - q: 'Does Google Tag Manager slow a website?'
    a: 'The container itself is small. What people put in it is not. Open it once a year and delete the tags for campaigns that ended.'
---

"Just paste this line before the closing body tag." Each of those lines is an open door. The script behind it can load more scripts, draw on your page, read what visitors type and slow every button.

## Weigh them

Open Chrome's Network tab on your home page and reload. Note the total at the bottom. Tick **3rd-party requests** in the filter row and look again: that part of the weight isn't yours.

Then switch one off. Right-click a request, choose **Block request domain**, reload. If the page suddenly feels quick, you have found your culprit.

## Lighter ways to get the same thing

| You have | Try instead |
|---|---|
| Chat widget on every page | A WhatsApp link, or load the widget on the first tap |
| Embedded Google Map | A picture of the map that links to Google Maps |
| YouTube player | The thumbnail with a play button; load the player on tap |
| Instagram feed | Your six best photos, uploaded properly |
| Slider plugin | CSS `scroll-snap`, no script at all |
| Review widget | Three real reviews typed out, with a link to all of them |

## Load it when someone wants it

This loads a chat script on the first tap and never for the people who don't chat:

```js
const open = document.querySelector('#open-chat');
open.addEventListener('click', () => {
  open.textContent = 'Opening…';
  const s = document.createElement('script');
  s.src = 'https://widget.example.com/chat.js';
  s.onload = () => window.ExampleChat?.open();
  document.head.append(s);
}, { once: true });
```

Our own chat assistant works this way: the plane in the corner is a button, and what it knows arrives only after you tap it.

## The privacy bill

A tracking pixel tells another company who visited you. Under India's [DPDP Act](/journal/dpdp-act-website-checklist/) you should be able to say what you collect, why and with whom you share it. Every script you delete is one less line to explain. If you must keep one, load it after the visitor agrees.

## A yearly habit

List every third-party script with three columns: who asked for it, what we learned from it this year, who would miss it. In our experience the third column is mostly empty. Delete those lines, measure again, and enjoy a page that answers [when you tap it](/journal/inp-fix-slow-taps/).
