---
title: 'Canonical tags: telling Google which page is the original'
seoTitle: 'Canonical Tag Explained: What It Is and When to Use It'
description: 'The same product can live at five addresses. A canonical tag names the real one. When you need it, how to write it, and four ways it goes wrong.'
date: 2026-12-23
topic: 'seo'
tags: ['seo', 'canonical', 'duplicates']
service: 'care-seo-growth'
faqs:
  - q: 'What is the difference between a canonical tag and a 301 redirect?'
    a: 'A redirect moves everyone to the new address. A canonical leaves both pages open and tells search engines which one counts. If visitors don''t need the second address, redirect it.'
  - q: 'Is a canonical tag an order or a suggestion?'
    a: 'A strong suggestion. If the two pages are clearly different, or your links and sitemap say something else, Google may pick another page.'
---

Your shop has one blue kurta. The website has this many addresses for it:

- `/kurta-blue/`
- `/kurta-blue/?utm_source=instagram`
- `/sale/kurta-blue/`
- `/kurta-blue/?size=m`

To you it is one product. To Google it is four pages with the same words, and it has to guess which to show. The canonical tag ends the guessing. It goes into the `<head>` of all four, and each time it names the same address:

```html
<link rel="canonical" href="https://example.com/kurta-blue/">
```

Now links and signals are added up in one place.

## When you need it

| Situation | Answer |
|---|---|
| Tracking codes such as utm or fbclid | Canonical to the clean address |
| Sort and filter pages | Canonical to the plain category |
| Product in two categories | Canonical to one of them |
| Same article on a partner's site | Ask them for a noindex on their copy |
| http and https, www and without | Redirect, not canonical |
| Hindi and English version | Each points to itself, plus [hreflang](/journal/hreflang-hindi-english/) |

Put one on every page, pointing to itself. It costs nothing and catches the addresses you didn't know about.

## Four ways it goes wrong

1. **Every page points to the home page.** One copied template can do this, and slowly all other pages leave Google. Check three inner pages, not only the front.
2. **It points to a page that redirects** or doesn't exist.
3. **Half an address.** Write it in full, with `https://` and the same slash at the end that you use everywhere.
4. **Page two of a list points to page one.** The products on page two are then forgotten. Let each page in the series point to itself.

## See what Google chose

In Search Console paste an address into the bar at the top and open **Page indexing**. Two lines matter: *User-declared canonical* and *Google-selected canonical*. The same address in both means all is well. If they differ, Google disagreed. Usually your internal links or your sitemap use the other address, so correct those first. Details are in Google's [guide to duplicate pages](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).

To look at your own tag without any tool, open the page, press Ctrl+U and search for "canonical". There should be exactly one.
