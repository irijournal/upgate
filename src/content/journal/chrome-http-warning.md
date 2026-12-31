---
title: 'Chrome now asks before it opens your site. Here''s why'
seoTitle: 'Chrome Warning Before Opening a Website? How to Fix It'
description: 'If your address still starts with http, Chrome puts a question in front of it. How to check yours in one minute and what to tell your hosting company.'
date: 2026-12-31
topic: 'security'
tags: ['https', 'chrome', 'security', 'trending']
service: 'care-seo-growth'
faqs:
  - q: 'Does the Chrome warning mean my site is hacked?'
    a: 'No. It means the connection isn''t encrypted. The site can be perfectly harmless, but nobody can be sure that nothing was changed on the way.'
  - q: 'Is an SSL certificate free?'
    a: 'Yes, in most cases. Most hosting companies include a free one, for example from Let''s Encrypt. Paying makes sense only for special cases.'
---

A customer taps on the link in your WhatsApp message. Instead of your menu, there's a page from Chrome: this site doesn't support a secure connection. **Go back**, or continue at your own risk.

What would you do? Exactly. So would they.

## What changed

Chrome has marked old http sites as "Not secure" for years, in small grey letters. Since version 154, in autumn 2026, it goes further. By default it asks *before* it opens a public website that has no https. The site must first be approved by hand.

If your address starts with **https**, nothing changes for you.

## One minute

Type each of these into a phone that isn't yours:

1. `http://yourshop.in`
2. `http://www.yourshop.in`
3. `https://yourshop.in`
4. `https://www.yourshop.in`

All four should end up at the *same* https address, without a question in between. If one gets stuck, that's the one printed on your visiting card.

## The fix

**Hosting with a panel (cPanel, Hostinger, GoDaddy and so on):** find "SSL" or "Let's Encrypt" and switch it on. Then switch on "Force HTTPS".

**Shopify, Wix, WordPress.com, Squarespace:** it's built in. Look under domains if an old address causes trouble.

**An old site that nobody looks after:** send this.

```text
Hello, our site www.yourshop.in opens without https and Chrome shows a warning. Please:
1. install a free certificate for the address with and without www,
2. redirect every http address to https (301),
3. switch on automatic renewal,
4. check pages with pictures or forms that still load over http.
How soon can you do it, and what does it cost?
```

It's an hour of work, not a project. If somebody quotes ₹15,000 for it, ask a second person.

## Afterwards

- Change the link in your Google profile, on Instagram and in your WhatsApp profile to the https address.
- Test your QR codes. The old ones keep working if the redirect is right.
- Open the page with your form. If it still says "not secure", a picture or script is loaded the old way.

[The full guide to "Not secure"](/journal/https-not-secure-fix/) has the details. Certificates will also [have to be renewed more often](/journal/ssl-certificate-100-days/) from March 2027, so make sure that yours renews itself.

You can test a page with our [free website check](/audit/). It tells you in plain words what's missing.

**Source:** [BleepingComputer on Chrome's change](https://www.bleepingcomputer.com/news/google/google-chrome-to-warn-users-before-opening-insecure-http-sites/). Checked on 31 December 2026.
