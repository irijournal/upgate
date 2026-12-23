---
title: 'Track WhatsApp and phone clicks in GA4 with one short script'
seoTitle: 'How to Track WhatsApp and Call Clicks in GA4'
description: 'Many enquiries start with a tap on WhatsApp, and Analytics files it under "click". One script for the whole site, the setup in GA4, and its limits.'
date: 2026-12-23
topic: 'enquiries'
tags: ['whatsapp', 'ga4', 'javascript']
service: 'care-seo-growth'
faqs:
  - q: 'Does GA4 track WhatsApp clicks automatically?'
    a: 'Only roughly. A link to wa.me counts as an outbound click, mixed with all others. Taps on phone and email links aren''t counted at all.'
  - q: 'Can I see who clicked on WhatsApp?'
    a: 'No, and you shouldn''t try. You see how many people tapped, on which page and from which source. The name comes with their message.'
---

Your form brought three enquiries last month. WhatsApp brought sixty, but the report says "3". So you decide that the website doesn't work, and you're wrong.

GA4 notices when somebody leaves for another site, and `wa.me` is another site. But it throws that tap into the same box as your links to Instagram and Google Maps. `tel:` and `mailto:` links it doesn't see at all.

## One script for all pages

Put it where it loads on every page, after the Google tag:

```js
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link || typeof gtag !== 'function') return;

  const href = link.getAttribute('href');
  const method = /^tel:/i.test(href) ? 'phone'
    : /^mailto:/i.test(href) ? 'email'
    : /^https?:\/\/(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)\//i.test(href) ? 'whatsapp'
    : '';
  if (!method) return;

  gtag('event', 'contact_click', {
    method,
    page_path: location.pathname,
    link_place: link.closest('header, footer, main')?.tagName.toLowerCase() ?? 'floating',
  });
});
```

It listens to the entire page, so buttons you add next year are included. `link_place` tells you whether people use the button in the header, in the text or in the footer.

No phone number is sent. Keep it like that.

## In Google Analytics

1. Tap the button yourself and look into **Admin → DebugView**, with Tag Assistant switched on.
2. **Admin → Key events:** add `contact_click`.
3. **Admin → Custom definitions:** create two dimensions of the scope *event*, `method` and `link_place`. Without this step GA4 collects them and never shows them.
4. Wait a day. Then *Explore → Free form*: rows `method`, columns `page_path`, values *Event count*.

Do step 3 today even if you look at it later. Dimensions don't fill in the past.

## What the number means

A tap isn't a chat. Some people open WhatsApp, look at your photo and close it. Compare once a month:

| | This month |
|---|---|
| Taps on WhatsApp in GA4 | 60 |
| New chats that began with your prepared text | 41 |
| Turned into orders | 9 |

(Example numbers.) The prepared text is the trick. If the button on the product page writes "Hello, I have a question about the blue saree", you can recognise and count these chats. Our free [link generator](/tools/whatsapp-link-generator/) builds such links.

If there's a large gap between taps and chats, look at your WhatsApp profile. No photo, no name, "last seen a week ago": people turn around at the door.

And if there are many chats but few orders, the website has done its job. Then it's a matter of [how fast you reply](/journal/reply-to-enquiries-fast/).
