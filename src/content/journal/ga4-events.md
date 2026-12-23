---
title: 'GA4: the five events a small business should track'
seoTitle: 'GA4 Events for Small Business: The 5 That Matter'
description: 'Analytics counts visits by itself. It doesn''t know what an enquiry is until you tell it. Five events, the code, key events, and a report you''ll read.'
date: 2026-12-23
topic: 'enquiries'
tags: ['analytics', 'ga4', 'enquiries']
service: 'care-seo-growth'
faqs:
  - q: 'Is Google Analytics enough, or do I need Tag Manager?'
    a: 'For five events a few lines of code are enough. Tag Manager helps when a marketing team wants to change tracking without a developer.'
  - q: 'Do I need a cookie banner for GA4 in India?'
    a: 'Tell visitors in your privacy notice and get consent where the law asks for it. Visitors from Europe need to agree before analytics cookies are set. Check the rules for the countries you sell to.'
---

"We had 1,200 visitors last month." Good. And how many of them wanted something from you?

GA4 can't answer that on its own. It counts page views, scrolling, outbound clicks and downloads through [enhanced measurement](https://support.google.com/analytics/answer/9216061). What an *enquiry* is, you have to teach it.

## Five events

| Event | When | Key event? |
|---|---|---|
| `generate_lead` | A form was really sent | Yes |
| `contact_click` | Tap on phone, WhatsApp or email | Yes |
| `view_prices` | Somebody opens prices, fees or menu | No |
| `file_download` | Brochure, automatic | No |
| `purchase` | Paid order, only for shops | Yes |

`generate_lead` and `purchase` are names from [Google's own list](https://support.google.com/analytics/answer/9267735). Use those where they exist, because reports and ads understand them.

## The code

Send the lead event on the thank-you page, or after your server has said "received". Not when the button is pressed, or you'll count every typing mistake as a customer.

```js
export function leadSent(form) {
  if (typeof gtag !== 'function') return;
  gtag('event', 'generate_lead', {
    form_name: form.getAttribute('name') || 'contact',
    page_path: location.pathname,
  });
}
```

For taps on phone and WhatsApp there's a [short script](/journal/track-whatsapp-clicks-ga4/) that covers the entire site.

Never send names, phone numbers or emails to Analytics. Google forbids it, and so does common sense.

## Three settings on the first day

1. **Admin → Key events:** switch on the three from the table.
2. **Admin → Data retention:** from 2 months to 14. It doesn't work backwards, so do it now.
3. **Admin → Data filters:** leave out your own office, or you'll be your most loyal visitor.

## Check it

Open *Admin → DebugView* on the laptop and your site on the phone, with Google's Tag Assistant switched on. Send a test enquiry. The event should appear within seconds. If two appear, the code is on the page twice, which is the most common mistake of all.

## The one report

Go to *Reports → Acquisition → Traffic acquisition* and look at two columns: sessions and key events. It might look like this:

```text
Google, organic     640 visits    19 enquiries
Instagram         1,900 visits     4 enquiries
Google Maps         210 visits    22 enquiries
```

(Invented, but typical of what surprises people.) Suddenly it's clear where Saturday morning should go.

Write the numbers down on the first of each month, together with what you changed. In spring you'll be able to say "the new title brought nine enquiries" instead of "I think it's going better". And label your own links, otherwise half of Instagram ends up under "Direct": here's [how to do that](/journal/utm-links/).
