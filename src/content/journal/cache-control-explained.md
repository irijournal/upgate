---
title: 'Cache-Control explained: make the second visit instant'
seoTitle: 'Cache-Control Headers Explained, with Settings to Copy'
description: 'Returning visitors should not download your logo twice. Four Cache-Control settings a normal website needs, to copy for Nginx, Apache and Netlify.'
date: 2026-12-23
topic: 'speed'
tags: ['speed', 'hosting', 'headers']
service: 'care-seo-growth'
faqs:
  - q: 'I changed my CSS but visitors still see the old design. Why?'
    a: 'Their browser was told to keep the old file. Give the file a new name on each change (style.4f2a.css), or let the HTML check with the server on every visit.'
  - q: 'What is the difference between no-cache and no-store?'
    a: 'no-cache means keep a copy but ask before using it. no-store means don''t keep a copy at all. The names are misleading, and half of all caching bugs come from that.'
---

The first visit downloads everything. The second should download almost nothing. Whether it does depends on one line that your server sends with each file: `Cache-Control`.

See what yours sends now:

```bash
curl -sI https://example.com/ | grep -i cache-control
```

## Four kinds of files, four answers

| File | Setting | In words |
|---|---|---|
| HTML pages | `no-cache` | Keep it, but ask me each time whether it changed |
| CSS, JS, fonts with a code in the name | `public, max-age=31536000, immutable` | Keep it for a year and don't ask |
| Images and PDFs without a code | `public, max-age=86400, stale-while-revalidate=604800` | Keep it a day; after that show the old one while you fetch the new |
| Account, cart, invoices | `private, no-store` | Never keep a copy |

The second row works because of the name. `app.9f3c1.css` never changes; when the design changes, the page asks for `app.b72e0.css`. Most build tools do this on their own.

The last row is about safety. One shared cache holding somebody's invoice is a very bad morning.

## Copy it

**Nginx**

```nginx
location / { add_header Cache-Control "no-cache"; }
location ^~ /assets/ { add_header Cache-Control "public, max-age=31536000, immutable"; }
location ~* \.(avif|webp|jpg|png|pdf)$ { add_header Cache-Control "public, max-age=86400, stale-while-revalidate=604800"; }
location ^~ /account/ { add_header Cache-Control "private, no-store"; }
```

**Netlify or Cloudflare Pages**, in a file called `_headers`. Both already check HTML on each visit, so you only add the exceptions:

```text
/assets/*
  Cache-Control: public, max-age=31536000, immutable
/account/*
  Cache-Control: private, no-store
```

**Apache**, in `.htaccess`:

```apache
<FilesMatch "\.(css|js|woff2)$">
  Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>
```

Use the Apache rule only if your file names carry a code. Otherwise visitors will keep last year's stylesheet.

## Did it work?

Open the Network tab and load the page twice. On the second visit the Size column should say "disk cache" or "memory cache" for styles, scripts and fonts. HTML should show a tiny 304 answer, which means "nothing has changed".

## Two things to know

GitHub Pages sends ten minutes for every file and you can't change it. That is fine for a small site, and Lighthouse will grumble anyway.

A CDN has a cache of its own. After a big change, press "purge" there, or you will spend an hour fixing a page that is already fixed. Curious how the rest of the page behaves? [Run the audit](/audit/), or read about [types of hosting](/journal/website-hosting-types-explained/).
