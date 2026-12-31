---
title: 'SSL certificates shrink to 100 days in March 2027. Is yours automatic?'
seoTitle: 'SSL Certificate Validity Drops to 100 Days in 2027'
description: 'From 15 March 2027 a website certificate lasts 100 days at most. Who can ignore that, who can''t, and how to find out in two minutes which one you are.'
date: 2026-12-31
topic: 'security'
tags: ['ssl', 'security', 'trending']
service: 'care-seo-growth'
faqs:
  - q: 'Will my current SSL certificate stop working in March 2027?'
    a: 'No. A certificate that was issued before 15 March 2027 stays valid until its own end date. Only new ones have the shorter life.'
  - q: 'Do I have to pay every 100 days now?'
    a: 'Usually not. Free certificates renew by themselves, and paid ones are still sold by the year. You only have to install the new file more often, unless that is automatic.'
---

The little lock in the browser is a certificate, and it has an expiry date like milk. When it goes off, visitors see "Your connection is not private". Most of them leave.

Not long ago you could buy one, put it in and forget it for a year. That's over.

## The new dates

| Issued from | Longest life |
|---|---|
| Now | 200 days |
| 15 March 2027 | 100 days |
| March 2029 | 47 days |

The browser makers and certificate companies agreed on this together. A stolen certificate should be useless soon, and shorter lives force everybody to automate. That's the real point.

## Who can stop reading

If your site is on a hosting that renews by itself (Let's Encrypt, Cloudflare, Netlify, Vercel, GitHub Pages, Shopify, Wix and most good hosts), nothing changes for you. You didn't notice the last renewal either.

## Who should read on

You, if one of these is true:

- Once a year somebody sends you a bill for "SSL renewal".
- A former developer "has the file".
- Your certificate covers a shop, a mail server and an old app.
- You don't know.

## Two minutes to find out

1. Open your website in Chrome on a computer.
2. Click the icon to the left of the address, then **Connection is secure**, then **Certificate is valid**.
3. Look at **Issued by** and at the two dates.

Is it "Let's Encrypt" or "Google Trust Services" with about 90 days between the dates? It's almost certainly automatic. Is it a different name with a longer life? Ask who renews it.

```text
Hi, our certificate for asha-stores.in ends on 14 April 2027. From 15 March new ones last only 100 days. Is the renewal automatic? If not, please set it up now and tell me how we'd notice if it failed.
```

The last sentence is the important one. Automatic things fail too, quietly.

## Don't pay for fear

Expect letters: "New SSL law, pay ₹4,999 now." There is no such law for you, and the lock on a free certificate protects a visitor exactly as well as the one on a paid one. The same people send [fake domain bills](/journal/fake-domain-renewal-notice/).

## Set one reminder

Put the end date in your calendar, two weeks early, with the name of the person who fixes it. If you see a warning already, [this guide](/journal/https-not-secure-fix/) takes you through it. If you'd rather not think about certificates, backups and updates at all, that's what [website care](/services/care-seo-growth/) is for.

**Sources:** [DigiCert on validity](https://www.digicert.com/faq/tls-ssl-certificate-validity), [SSL.com](https://www.ssl.com/article/ssl-certificate-validity-changes-what-you-need-to-know/). Checked on 31 December 2026.
