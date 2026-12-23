---
title: 'A website in Hindi and English: hreflang without mistakes'
seoTitle: 'Hindi + English Website: hreflang Tags Done Right'
description: 'Two languages, one website. How to set up the addresses, the hreflang tags to copy, and why automatic translation and forced redirects backfire.'
date: 2026-12-23
topic: 'seo'
tags: ['seo', 'hindi', 'languages']
service: 'website-design-development'
faqs:
  - q: 'What code should I use for Hinglish?'
    a: 'hi-Latn, which means Hindi in Latin letters. Use it when the whole page is written that way. A few Hindi words in an English page don''t need it.'
  - q: 'Do I have to translate every page?'
    a: 'No. Translate the pages that earn trust and enquiries first. A page without a translation simply gets no hreflang tag.'
---

If half your customers read Hindi more easily than English, a Hindi page isn't decoration. It is the page they will actually finish. Google can show each person the right one, if you tell it that the two belong together.

## One address per language

| Good | Trouble |
|---|---|
| `/about/` and `/hi/about/` | The same address that changes with a cookie |
| `hi.example.com` | `?lang=hi` on some pages only |

Folders are the simplest. One domain, one sitemap, and nothing to renew twice.

## Tie them together

Both pages carry the same three lines:

```html
<link rel="alternate" hreflang="en-IN" href="https://example.com/about/">
<link rel="alternate" hreflang="hi-IN" href="https://example.com/hi/about/">
<link rel="alternate" hreflang="x-default" href="https://example.com/about/">
```

Three rules cover most of the errors people make:

1. **It works both ways.** If English names Hindi but Hindi doesn't name English, Google ignores both.
2. **Each page also names itself.**
3. **The [canonical](/journal/canonical-tag-explained/) points to itself.** A Hindi page whose canonical points to the English one is asking to be left out.

Also set the language on the page, so that a screen reader uses the right voice:

```html
<html lang="hi">
```

## Let people choose

Put a switch in the header that says **हिन्दी** and **English**, each in its own script. Don't use flags: a flag is a country, and India has more than one language. The switch should lead to the *same* page in the other language, not to the home page.

Don't redirect people by location or browser language. Somebody in Patna may want English for the documents and Hindi for the instructions. Google's crawler mostly visits from the United States and may never see your Hindi pages at all.

## Translate like a person

Machine translation is a fair first draft. Then give it to somebody who speaks to customers. "Book now" as "अभी पुस्तक" (now book, the paper kind) has happened on real websites. Search words change too: people type "दाँत दर्द का इलाज", not a translation of "dental pain management".

Translate the title, the description and the alt text as well. They are the part people see on Google.

Then choose a font that has both scripts at the same visual size. We wrote about [pairing Hindi and English fonts](/journal/hindi-english-fonts/). Google's [own page on hreflang](https://developers.google.com/search/docs/specialty/international/localized-versions) covers the rarer cases.
