---
title: 'Website says "Not secure": six causes and how to fix each'
seoTitle: 'Website Says Not Secure? 6 Causes and How to Fix Them'
description: 'A wrong DNS line, an expired certificate, one old image link or a form can all trigger the warning. How to find which one it is, with commands to copy.'
date: 2026-12-23
topic: 'security'
tags: ['https', 'ssl', 'dns']
service: 'care-seo-growth'
faqs:
  - q: 'Is an SSL certificate free?'
    a: 'Yes. Let''s Encrypt and most hosts issue them at no cost and renew them automatically. Pay only if a contract asks you for a special kind.'
  - q: 'My certificate is fine, so why does Chrome still warn?'
    a: 'Usually because the page was opened with http, or because something on it still uses http: an image, a script or the address a form sends to.'
---

This one happened to us, this very month. Our own address showed "Not secure", and we build websites for a living. The cause was a single line in the DNS settings: `www` pointed to the wrong place, so nobody could issue a certificate. We corrected it, waited, and the padlock came.

So no blame here. Just find out which of the six it is.

## Look in this order

| What you see | Cause | Fix |
|---|---|---|
| Warning on every page, no padlock at all | No certificate | Switch it on at your host: "SSL", "HTTPS" or "Let's Encrypt" |
| Works without `www`, fails with it | Certificate covers one name only | Correct the DNS of the other name, issue it again |
| "Certificate expired" | Renewal failed | Renew by hand, then find out why |
| Padlock missing on some pages | Images or scripts loaded with `http://` | Change those links to `https://` |
| Warning when typing into a form | Form sends to `http://` or `mailto:` | Send it to an https address |
| Fine if you type https, not otherwise | No redirect | Send every http visit to https |

## Three commands that tell you

```bash
# 1. Where do both names point?
dig +short example.com A
dig +short www.example.com CNAME

# 2. Which names does the certificate cover, and until when?
echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null \
  | openssl x509 -noout -enddate -ext subjectAltName

# 3. Does http send people to https?
curl -sI http://example.com | grep -iE '^(HTTP|location)'
```

The third should show `301` and an address that begins with `https`. If it says `200`, your site is open on both, and old links keep people on the unsafe one.

No terminal? Click on the symbol left of the address in Chrome, then *Connection is secure → Certificate is valid*. There you'll find names and dates.

## Hunting for one old image

Open the page, press F12 and look at the *Console*. Lines with "Mixed Content" name the exact file. In WordPress the culprits are usually pictures inserted years ago. A search-and-replace from `http://yoursite` to `https://yoursite` in the database solves them all at once. [Back up](/journal/website-backup-321/) first.

## Traps

- **Cloudflare set to "Flexible".** Visitors see a padlock, but the way from Cloudflare to your server stays open. It also causes endless redirects. Choose "Full (strict)".
- **A CAA record** in the DNS that allows only one certificate company. `dig CAA example.com` shows it.
- **Impatience.** After a DNS change, some hosts need up to a day to issue the certificate. Changing the settings again starts the clock from zero.

## When it all works

Turn on *Force HTTPS* at your host, and put a reminder in the calendar for a week before the certificate expires. Automatic renewal fails silently, and always on a holiday. Then add the [security headers](/journal/security-headers/), but only now. One of them tells browsers never to use http again, which is wonderful unless https is broken.
