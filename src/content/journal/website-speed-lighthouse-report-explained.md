---
title: 'Slow website? How to read a Lighthouse report without a developer'
seoTitle: 'Slow Website? Your Lighthouse Report in Plain Words'
description: 'What the Lighthouse score means, the three numbers that matter, why it changes every time, and which fixes are worth asking your developer for.'
date: 2026-12-23
tags: ['speed', 'websites']
service: 'care-seo-growth'
faqs:
  - q: 'What is a good Lighthouse score?'
    a: 'Google colours 90 and above green, 50 to 89 orange and below 50 red. A steady 75 on mobile with a site people like is better than a fight for 100.'
  - q: 'Why is my mobile score so much lower than desktop?'
    a: 'The mobile test pretends to be a mid-range phone on a slow connection. That is closer to what many of your visitors have, so use the mobile number.'
  - q: 'Will a faster site rank higher on Google?'
    a: 'Google says it looks at page experience, and also that good scores do not guarantee a good position. A useful page comes first. Speed mostly helps you keep the visitors you already have.'
  - q: 'Is a speed plugin enough?'
    a: 'Sometimes it helps a lot, mostly with caching and images. It cannot fix a heavy theme with fifteen add-ons.'
topic: 'speed'
---

Someone sends you a screenshot with a red circle and a 34 in it and says your website has a problem. Maybe it has. Maybe they are selling something. Here is how to read that report yourself.

## Run your own test

Open [PageSpeed Insights](https://pagespeed.web.dev/), paste your address and wait a minute. It is Google’s own tool, it is free, and it uses Lighthouse. Look at the **mobile** tab first.

You get two different things on one page:

- **What real people had.** The box at the top shows visits from the last 28 days. New or quiet sites do not have enough visits, and then it is empty.
- **One lab test.** The coloured circles come from a single visit by a pretend phone on a slow connection. Helpful for finding problems. Not a school grade.

If the two disagree, believe the real people.

## The three numbers that matter

Google calls them [Core Web Vitals](https://web.dev/articles/vitals).

| Name | What your visitor feels | Good |
| --- | --- | --- |
| LCP | “When do I see the main thing?” | 2.5 seconds or less |
| INP | “I tapped. Did anything happen?” | 200 milliseconds or less |
| CLS | “The button moved and I tapped the advert.” | 0.1 or less |

If all three are green for real visitors, you are done. Close the report and go and serve a customer.

## Why the score changes every time

Run the test three times and you may see 61, 74 and 68. The internet was busy, a chat widget answered late, the test machine had a bad day. That is normal. Run it three times, take the middle one, and ignore anybody who shows you a single screenshot.

## What the warnings mean, and who fixes them

| The report says | In plain words | Who can fix it |
| --- | --- | --- |
| Properly size images, or improve image delivery | A 4,000-pixel photo sits in a small box | You, before uploading |
| Reduce unused JavaScript | The page loads tools it never uses | A developer. Also: remove plugins |
| Eliminate render-blocking resources | Fonts and styles make the page wait | A developer |
| Reduce initial server response time | Your hosting is slow to answer | Your host, or a better one |
| Avoid large layout shifts | Things jump while loading | A developer. Images need fixed sizes |

The names of the warnings change a little from version to version. The causes do not.

## Five usual suspects

1. **Huge photos.** Straight from the phone, 5 MB each. Shrink them to about 1,600 pixels wide and save as WebP. On many small sites this makes the biggest difference.
2. **The slider at the top.** Five banners load and people see one. Keep the best one.
3. **Too many extras.** Chat, pop-ups, three analytics tools, a heat map. Remove what nobody has opened this month.
4. **A video that plays by itself.** Show a picture with a play button instead.
5. **The cheapest hosting.** If the server takes two seconds to answer, nothing else can save you.

## What to ask your developer

Send them this, word for word:

> Please check our site on mobile in PageSpeed Insights, three times. Tell me the LCP, INP and CLS, what is causing the worst one, and what you would remove rather than add. Then show me the same three numbers after the fix.

“What would you remove” is the important part. Most slow sites do not need another plugin.

## What you can safely ignore

- The last ten points before 100.
- Warnings about files from Google, Facebook or your payment gateway. You cannot change those.
- Emails that start with “we found critical errors on your website”.

Our [free audit](../../audit/) opens Google’s test for your site and adds eight questions a speed test cannot answer, such as whether people know how to contact you. If the site is fast and still quiet, read [why nobody calls](../why-website-gets-no-enquiries/).

Yahi baat Hinglish mein: [website slow kyu hai](/journal/website-slow-kyu-hai/).
