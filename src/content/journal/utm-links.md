---
title: 'UTM links: find out which post, poster or message brought the customer'
seoTitle: 'UTM Links Explained: Know What Brings Customers'
description: 'Five extra words in a link tell you whether the customer came from Instagram, the QR on the counter or the Diwali message. Naming rules and a tiny builder.'
date: 2026-12-23
topic: 'enquiries'
tags: ['analytics', 'utm', 'campaigns']
service: 'care-seo-growth'
faqs:
  - q: 'Do UTM links hurt SEO?'
    a: 'No, as long as your pages have a canonical tag, which nearly every system adds. Use them for links outside your site only.'
  - q: 'Can customers see the UTM text?'
    a: 'Yes, in the address bar. So don''t write "cheap-customers-list" there. For print and WhatsApp use a short address that redirects to the long one.'
---

Somebody calls and says "I found you online". Online is big. Was it the reel on Tuesday, the poster at the metro station, or the message to old customers?

A UTM link answers that. It's your normal address with a label at the end:

```text
https://example.com/diwali/?utm_source=instagram&utm_medium=social&utm_campaign=diwali-2027
```

Analytics reads the label and puts the visit in the right drawer.

| Part | Question | Examples |
|---|---|---|
| `utm_source` | Where was the link? | instagram, newsletter, shop-counter |
| `utm_medium` | What kind of channel? | social, email, cpc, sms, qr |
| `utm_campaign` | For what occasion? | diwali-2027, new-menu |
| `utm_content` | Which one of several? | reel-3, blue-poster |

## A list to copy

| Place | source | medium |
|---|---|---|
| Instagram bio | instagram | social |
| WhatsApp message or status | whatsapp | social |
| Newsletter | newsletter | email |
| Google profile button | google-profile | organic |
| QR on the counter | shop-counter | qr |
| Paid ad | the platform | cpc |

Google sorts visits into channels [by these words](https://support.google.com/analytics/answer/9756891). `social`, `email` and `sms` are known to it. `qr` isn't, so those visits land under "Unassigned", but you can still find them by source.

## Four rules

1. **Small letters, no spaces.** `Instagram`, `instagram` and `insta` become three sources in your reports.
2. **Never on links inside your own website.** They overwrite where the visitor came from, and Google traffic suddenly looks like "home-page banner".
3. **Keep one list.** A sheet with date, link and place. Two people without a list will invent two languages.
4. **Shorten for people.** `example.com/menu` on the poster, with a [redirect](/journal/301-vs-302-redirect/) to the long address. A temporary one, since the target will change.

## A tiny builder

```js
export function tag(url, { source, medium, campaign, content }) {
  const link = new URL(url);
  for (const [key, value] of Object.entries({ source, medium, campaign, content })) {
    if (value) link.searchParams.set(`utm_${key}`, value.trim().toLowerCase().replace(/\s+/g, '-'));
  }
  return link.href;
}

console.log(tag('https://example.com/diwali/', { source: 'Instagram', medium: 'social', campaign: 'Diwali 2027' }));
```

It makes capital letters and spaces impossible, which is most of the work.

## Read it

After a week: *Reports → Acquisition → Traffic acquisition*, then change the first column to *Session source / medium*. Look at enquiries, not visits. For that you need [events](/journal/ga4-events/).

One honest warning. Not everybody can be counted. Someone sees the poster, goes home and types your name into Google. That visit says "google", and the poster did the work. So ask on the phone as well: "How did you come across us?" and write down the answer. Together the two are as close to the truth as you'll get.

Making codes for the counter? This is [how big they have to be](/journal/qr-code-size-placement/).
