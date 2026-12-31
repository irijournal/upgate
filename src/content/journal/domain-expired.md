---
title: 'Domain expired? What happens day by day, and how to get it back'
seoTitle: 'Domain Expired? What Happens Day by Day (.in and .com)'
description: 'First the website goes dark, then the email, then the price goes up, and finally a stranger may buy your name. The timeline, and how to prevent it.'
date: 2026-12-23
topic: 'security'
tags: ['domain', 'renewal', 'dns']
service: 'care-seo-growth'
faqs:
  - q: 'Can I get my domain back after it expired?'
    a: 'Usually yes in the first weeks, by paying the renewal. Later there''s a recovery fee. After it has been released, anyone can register it.'
  - q: 'Is my email also gone when the domain expires?'
    a: 'Yes. Mail to your address bounces or disappears. That''s often the bigger damage, because password resets for other accounts go there as well.'
---

Monday, 9 am. The website shows adverts for shoes, and no mail has come since Saturday. The card that paid for the domain was replaced in March.

First: don't panic, and don't buy a similar name. You most likely still have time.

## What happens after a domain expires

| Days after expiry | What happens | What it costs you |
|---|---|---|
| 0–3 | Website and email stop, or an advert page appears | The normal renewal |
| Up to about 30 | The registrar still lets you renew. How long is up to them | Renewal, sometimes a late fee |
| The next 30 or so | *Redemption*: only recovery is possible | A clearly higher recovery fee |
| Then | *Pending delete*, a few days | Nothing can be done |
| After that | Free for everybody | Your name, perhaps for good |

For `.in`, the whole journey takes roughly 60 to 75 days, depending on the registrar. For `.com` [ICANN describes the steps](https://www.icann.org/resources/pages/gtld-lifecycle-2012-02-25-en): up to 45 days of grace, 30 days of redemption, 5 days until it's deleted. Many registrars sell expired names at auction *before* that. So act in the first week.

## How to renew an expired domain

```bash
whois example.in | grep -iE 'registrar:|expiry|status'
```

1. The answer shows **who the registrar is**. That's where you have to pay, not at your host and not at your web designer, unless they're the same.
2. Log in and renew. If you don't have the login, use "forgot password". If the mail address doesn't work any more, call them with invoice and ID.
3. After payment, wait. The website usually comes back within hours, sometimes a day.
4. Check that the DNS records are still there. Some registrars reset them.

If the status says `redemptionPeriod`, call. There's no button for it at most registrars.

## Ignore this letter

"Your domain expires. Pay here." If it doesn't come from the registrar in the `whois` answer, it's [a trick](/journal/fake-seo-emails/). They take their list from public data.

## Make it impossible

- **Automatic renewal on**, and a second card or UPI mandate behind it.
- **Renew for several years.** Ten is the maximum. For the name of a company that's cheap insurance.
- **The registrar's emails go to an address that doesn't depend on this domain.** Otherwise the warning disappears together with the domain.
- **Two people** have access.
- **A calendar entry** 60 days before, in the owner's calendar and not in the intern's.
- **Your name as the owner.** Look [here](/journal/who-owns-your-website/) if you aren't sure.

## Someone else has it now

Sometimes they'll sell. If your brand is registered as a trademark, there's a formal procedure: INDRP for `.in` and UDRP for `.com`. It costs money and some months. Compare that with the price of one year. Then go and look at your expiry date, today, while you're thinking of it. It takes a minute.
