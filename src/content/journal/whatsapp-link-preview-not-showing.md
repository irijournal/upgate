---
title: 'WhatsApp link preview not showing? Seven reasons and the fix'
seoTitle: 'WhatsApp Link Preview Not Showing? 7 Reasons, 7 Fixes'
description: 'You share your website on WhatsApp and there’s no picture, or an old one. The tags you need, the right image size, and how to refresh the preview.'
date: 2026-12-24
topic: 'seo'
tags: ['whatsapp', 'open graph', 'sharing']
service: 'care-seo-growth'
faqs:
  - q: 'How do I refresh an old WhatsApp preview?'
    a: 'Correct the tags, then share the address with a small addition such as ?v=2. Apps treat it as a new link. The old preview in old chats doesn’t change.'
  - q: 'What size should the preview image be?'
    a: '1200 × 630 pixels works for WhatsApp, Facebook and LinkedIn. Keep the file small, a few hundred KB at most, as a JPG or PNG.'
---

You send your new website to forty people. It arrives as a bare blue line. No picture, no title. It looks like spam, and it gets treated like spam.

WhatsApp builds the preview from a few hidden lines in your page. If they're missing or wrong, there's nothing to show.

## The lines you need

```html
<meta property="og:title" content="Eggless cakes in Aundh, ready the next day">
<meta property="og:description" content="Choose, pay an advance, pick up. From 500 g.">
<meta property="og:image" content="https://meerabakes.in/share.jpg">
<meta property="og:url" content="https://meerabakes.in/">
```

They belong in the `<head>` of **each page**. With WordPress, an SEO plugin adds them, and you choose the picture in the page's settings.

## Seven reasons, most common first

| | Reason | Fix |
|---|---|---|
| 1 | No `og:image` | Add the lines above |
| 2 | Address of the image starts with `/` | Write it in full, with `https://` |
| 3 | Image too heavy | 1200 × 630, a few hundred KB at most |
| 4 | Wrong format | JPG or PNG. SVG doesn't work, and WebP isn't safe everywhere |
| 5 | An old version is stored | Share with `?v=2` at the end |
| 6 | The page needs a login, or blocks bots | It must open without login |
| 7 | Lines are added later by JavaScript | They must be in the page as it's delivered |

For number 7, open "View page source" (not the inspector) and search for `og:image`. If it isn't there, WhatsApp doesn't see it either.

## Test it

- Send the link to yourself on WhatsApp and wait two seconds before pressing send. The preview is made while you type.
- Meta's [Sharing Debugger](https://developers.facebook.com/tools/debug/) shows what Facebook reads, and can fetch the page again. It's a good hint for WhatsApp, not a guarantee.

## A picture that works small

In the chat, the preview is as wide as a thumb. So:

- One subject, or four to six words in very large letters
- Nothing important at the edges, since some apps cut it to a square
- No screenshot of your website. It turns into grey dust

## Different pages, different pictures

If a dentist shares the page about braces, the picture should say braces, not "Welcome to our clinic". It's one of those details people don't notice, but they tap more.

Our title preview is made for Google, but it's useful for the words too: [try it](/tools/google-title-preview/).

## Do it now

Send your home page to yourself. Picture there? Right title? Then send your most important service page. The second one is where most people find the gap.
