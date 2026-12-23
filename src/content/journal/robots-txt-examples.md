---
title: 'robots.txt explained, with five examples to copy'
seoTitle: 'robots.txt Explained: 5 Examples You Can Copy'
description: 'robots.txt tells crawlers where not to go. Five ready files, the one line that can remove a website from Google, and why it is not a lock.'
date: 2026-12-23
topic: 'seo'
tags: ['seo', 'robots.txt', 'crawling']
service: 'care-seo-growth'
faqs:
  - q: 'Does robots.txt keep a page out of Google?'
    a: 'No. It stops crawling, not indexing. If other sites link to the page, its address can still appear without a description. Use a noindex tag to keep it out, and let Google crawl the page so it can read that tag.'
  - q: 'Do I have to have a robots.txt file?'
    a: 'No. Without one, everything may be crawled, which is right for most small sites. It is still a handy place to name your sitemap.'
---

`robots.txt` is a small text file at the root of your site. Polite crawlers read it first and stay out of the places you name. Rude ones ignore it. It is a sign on the door, not a lock.

## Five files

**1. A normal website.** Let everyone in, and say where the sitemap is.

```text
User-agent: *
Disallow:

Sitemap: https://example.com/sitemap.xml
```

**2. WordPress.** Keep crawlers out of the engine room, except for one file that pages need.

```text
User-agent: *
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php
```

**3. An online store.** Filters can create thousands of addresses with the same products.

```text
User-agent: *
Disallow: /cart/
Disallow: /checkout/
Disallow: /*?sort=
Disallow: /*&colour=
```

**4. No AI training, search still welcome.** `Google-Extended` covers Gemini and does not touch your Google ranking.

```text
User-agent: GPTBot
User-agent: Google-Extended
User-agent: CCBot
Disallow: /

User-agent: *
Disallow:
```

These three collect text for training. ChatGPT's search uses another crawler, `OAI-SearchBot`, and this file still lets it in. If you want to be [quoted in AI answers](/journal/found-in-ai-answers/), leave that one alone.

**5. A test site.** Nobody should come here.

```text
User-agent: *
Disallow: /
```

## The dangerous line

Number five is one slash away from number one. Developers use it while building. Then the site goes live, the file comes along, and two weeks later somebody asks why the calls have stopped. After every launch, open `yoursite.in/robots.txt` in a browser and read it. It takes five seconds.

For a test site a password is better. It keeps out people as well.

## Three common mistakes

- **Hiding secrets here.** `Disallow: /private-price-list/` tells every curious person where the price list is.
- **Blocking CSS or JavaScript.** Google opens pages like a browser does. Without the styles it sees a broken page.
- **Disallow together with noindex.** If Google may not open the page, it can't see the noindex on it. Choose one.

## Check it

Search Console has a robots.txt report under **Settings**, with the date Google last read the file and any line it could not understand. Google's [own description](https://developers.google.com/search/docs/crawling-indexing/robots/intro) is short and worth reading once.
