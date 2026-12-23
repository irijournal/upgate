---
title: '301 or 302? How to move a page without losing its place on Google'
seoTitle: '301 vs 302 Redirect: Which One to Use, with Examples'
description: '301 means moved for good, 302 means back soon. Which one to use when, rules to copy for Nginx, Apache and Netlify, and a one-line test.'
date: 2026-12-23
topic: 'seo'
tags: ['seo', 'redirects', 'migration']
service: 'care-seo-growth'
faqs:
  - q: 'Does a 301 redirect lose SEO value?'
    a: 'Google has said that redirects no longer lose link value. What costs you is pointing old pages to something unrelated, or leaving them as 404 errors.'
  - q: 'How long should I keep redirects?'
    a: 'At least a year, and forever if it costs you nothing. Old links live on in PDFs, WhatsApp chats and printed menus.'
---

A redirect says: this page isn't here, go there. The number says whether to remember it.

| Code | Means | Use it for |
|---|---|---|
| 301 | Moved for good | New address, new domain, merged pages |
| 302 | Away for a while | Sale page for a week, product out of stock |
| 308 | Like 301, keeps form data | Moving an API or a form address |
| 410 | Gone on purpose | A page you deleted and won't replace |

If you use a 302 for a permanent move, Google may keep showing the old address and wait for you to come back. If you use a 301 for a one-week offer, browsers remember it and keep sending people to the offer after it has ended.

## Copy it

**Nginx**

```nginx
location = /our-services.html { return 301 /services/; }
```

**Apache**, in `.htaccess`:

```apache
Redirect 301 /our-services.html /services/
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]
```

**Netlify or Cloudflare Pages**, in a file called `_redirects`:

```text
/our-services.html   /services/      301
/blog/*              /journal/:splat 301
```

## Test it

```bash
curl -sIL https://example.com/our-services.html | grep -iE "^HTTP|^location"
```

You want to see one 301 and then one 200. If you see 301, 301, 302, 200, the visitor is being sent around the block. Point the first address straight to the last one.

## The list to make before a new website

1. Collect the old addresses: from the sitemap, from Search Console under Performance, and from Analytics for the last year.
2. Put them in a sheet. Beside each write the new page that answers *the same question*.
3. No match? Pick the closest category. Don't send everything to the home page. Google treats that like a missing page, and visitors feel cheated.
4. Turn the sheet into rules, launch, and test the twenty busiest ones by hand.
5. Watch the 404 list in Search Console for a month.

People also forget two quiet things: change the links inside your own pages to the new addresses, and update the ones you control elsewhere, such as Instagram, Justdial and your email signature. A redirect is a bandage for links you can't edit.

We go through this list on [every redesign](/journal/website-redesign-checklist/), because a site can lose in one evening what took it five years to earn. The two hours spent on the sheet are the best paid hours of the whole project.
