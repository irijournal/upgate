---
title: 'Security headers: the lines to copy, and what each one stops'
seoTitle: 'Security Headers Explained: Copy for Nginx and Apache'
description: 'Six headers tell the browser what your site would never do. Ready-made blocks for Nginx, Apache and Netlify, a safe way to begin with CSP, and how to test.'
date: 2026-12-23
topic: 'security'
tags: ['security', 'headers', 'nginx']
service: 'care-seo-growth'
faqs:
  - q: 'Can security headers break my website?'
    a: 'Content-Security-Policy can, because it blocks everything you forgot to allow. Start with the report-only version. The other five are harmless on most sites.'
  - q: 'Do they matter for a small site without a login?'
    a: 'Yes. Attackers also use small sites, to show visitors a false login or to send them elsewhere. The headers cost ten minutes, once.'
---

A security header is a note that your server sends along with each page. It tells the browser: this site never needs the microphone, never runs inside somebody else's page, never loads code from a stranger. If something tries anyway, the browser refuses.

| Header | What it stops |
|---|---|
| `Strict-Transport-Security` | Being pushed back to http on a café network |
| `X-Content-Type-Options` | A "picture" that is really a script |
| `Referrer-Policy` | Full addresses of your pages leaking to other sites |
| `Permissions-Policy` | Hidden use of camera, microphone, location |
| `X-Frame-Options` | Your page inside a fake one, with invisible buttons on top |
| `Content-Security-Policy` | Code from anywhere you didn't allow |

## Nginx

```nginx
add_header Strict-Transport-Security "max-age=31536000" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
add_header X-Frame-Options "SAMEORIGIN" always;
add_header Content-Security-Policy-Report-Only "default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; script-src 'self' https://www.googletagmanager.com; connect-src 'self' https://*.google-analytics.com; base-uri 'self'; form-action 'self'" always;
```

One trap: if a `location` block has an `add_header` of its own, Nginx forgets all the lines above for that location. Repeat them there.

## Apache

```apache
<IfModule mod_headers.c>
  Header always set Strict-Transport-Security "max-age=31536000"
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
  Header always set X-Frame-Options "SAMEORIGIN"
</IfModule>
```

On Netlify and Cloudflare Pages the same lines go into a file called `_headers`. GitHub Pages doesn't let you set any, which is one reason to move when a site starts handling logins.

## Start carefully

1. **HSTS last.** It makes browsers refuse http for a whole year, even if you change your mind. Begin with `max-age=300`, and raise it when [https works everywhere](/journal/https-not-secure-fix/), subdomains included.
2. **CSP in report-only mode.** That's the long line above. It blocks nothing and writes complaints into the browser console. Click through your site for a week: shop, forms, maps, videos. Add what is missing. Only then remove `-Report-Only`.
3. **Location allowed?** If you have a "find the nearest shop" button, write `geolocation=(self)`.

## Test

```bash
curl -sI https://example.com | grep -iE 'strict-transport|x-content|referrer|permissions|x-frame|content-security'
```

You should see six lines. Mozilla's [guide to CSP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP) explains each word of the long one.

You may find both `X-Frame-Options` and a CSP rule called `frame-ancestors` in other guides. They do the same job. The second is newer and lets you name exactly who may embed your page, for example a partner who shows your booking calendar. If you use both, browsers follow the newer one.

Don't chase the A+ in online scanners. A site with an A+ and last year's plugins is less safe than one with a B that is updated every week. Headers are the seat belt. You still have to look at the road.
