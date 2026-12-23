---
title: 'What is an XML sitemap, and does a small website need one?'
seoTitle: 'What Is an XML Sitemap? A Simple Guide with Example'
description: 'An XML sitemap is a list of your pages for Google. When it helps, what to leave out, the two tags Google ignores, and how to submit it in a minute.'
date: 2026-12-23
topic: 'seo'
tags: ['seo', 'sitemap', 'search console']
service: 'care-seo-growth'
faqs:
  - q: 'How long after submitting a sitemap do pages appear on Google?'
    a: 'Anywhere from a day to several weeks, longer for a new domain. The sitemap helps Google find pages. Whether they are shown depends on the pages.'
  - q: 'Where is my sitemap?'
    a: 'Try yoursite.in/sitemap.xml, /sitemap_index.xml or /wp-sitemap.xml. If none opens, look for a Sitemap line in yoursite.in/robots.txt.'
---

A sitemap is a plain list of the addresses you want Google to know. Nobody visits it. It exists so that a crawler doesn't have to find each page by following links.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com/services/root-canal/</loc>
    <lastmod>2026-12-18</lastmod>
  </url>
  <url>
    <loc>https://example.com/contact/</loc>
    <lastmod>2026-11-02</lastmod>
  </url>
</urlset>
```

## Do you need one?

Google says a small site, up to about 500 pages, can live without one if every page is linked from another. It becomes useful when the site is new and nobody links to it, or when some pages sit deep, such as old products. It costs nothing, so have one anyway.

## What goes in

Only pages that are finished, public and worth finding.

| Put in | Leave out |
|---|---|
| Services, products, articles | Cart, login, search results |
| Category pages with real content | Thank-you page |
| Contact and about | Pages marked noindex |
| The final address of each page | Addresses that redirect elsewhere |

One sitemap may hold 50,000 addresses, so you are safe. Use the same form everywhere: `https`, with or without `www`, with the slash at the end if your site uses one.

## Two lines you can delete

Many plugins write `<priority>` and `<changefreq>`. [Google ignores both](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap). It does read `<lastmod>`, as long as you are honest. If every page says "changed today" each day, it stops believing you. Set the date when the text really changes.

## Tell Google where it is

1. Add a line to `robots.txt`: `Sitemap: https://example.com/sitemap.xml`
2. Open Search Console, choose **Sitemaps**, type the address, press Submit.
3. Come back in a few days. "Success" means Google could read the file. It doesn't mean the pages are in the index.

For that, look under **Pages** in the same menu. If a page is listed there as crawled but not indexed, we wrote about [what that means](/journal/crawled-currently-not-indexed/).

## Bing, and quick updates

Bing accepts the same file in its Webmaster Tools. It also supports [IndexNow](https://www.indexnow.org/), where your site announces a changed page the moment you publish it. Google doesn't use it, but Bing's index feeds other search and chat products, so it is worth the ten minutes. Our own site sends that note after every update, by itself.
