---
title: 'Contact form: which fields to keep and which to delete'
seoTitle: 'Contact Form Fields: What to Keep, What to Delete'
description: 'Every extra field is a reason to stop. Three fields that are enough, a table for deciding on the rest, and accessible HTML that phones fill in alone.'
date: 2026-12-23
topic: 'enquiries'
tags: ['forms', 'enquiries', 'html']
service: 'website-design-development'
faqs:
  - q: 'Should a contact form ask for email or phone?'
    a: 'Ask for the one you will really use. In India that is mostly phone or WhatsApp. If you serve customers abroad, ask for email and leave the phone optional.'
  - q: 'Do I need a CAPTCHA?'
    a: 'Not at first. A hidden field and a check of how fast the form was filled stop most robots without bothering anybody. Add a CAPTCHA only if spam still gets through.'
---

Imagine somebody walks into your shop and asks for the price of a sofa. You hand them a clipboard: first name, last name, company, designation, city, budget, "how did you hear about us". They'd put it down and leave. Online they do exactly that, and you never see it.

## The 3 contact form fields you need

Name, phone (or email), and one open question. That's enough to call back, and calling back is the whole purpose.

For everything else, ask: **what will we do differently because of the answer?**

| Field | Keep it if | Otherwise |
|---|---|---|
| Company | You sell only to firms | Ask on the call |
| City | You deliver in certain places | Delete |
| Budget | You offer ranges to choose from | Delete, it scares people |
| Date | You rent, cater or book | Delete |
| Service | Different people answer | "What do you need?" says it already |
| How did you find us | Somebody reads the answers | Look in [Analytics](/journal/ga4-events/) |
| File upload | A photo saves you a visit | "Send photos on WhatsApp" |

If you need many details, split the form. First three fields and "Send". Afterwards, on the thank-you page: "Want a faster answer? Tell us a little more." Whoever stops there has still sent the first part.

## Copy this

```html
<form action="/send" method="post">
  <label for="name">Your name</label>
  <input id="name" name="name" autocomplete="name" required>

  <label for="phone">Phone or WhatsApp</label>
  <input id="phone" name="phone" type="tel" autocomplete="tel" required>

  <label for="need">What do you need?</label>
  <textarea id="need" name="need" rows="3" placeholder="A sofa for a small room, before Diwali"></textarea>

  <button>Send my question</button>
  <p>We call back the same day, 10 to 7. Your number is used for this answer only.</p>
</form>
```

Small things in there do a lot of work:

- `autocomplete` lets the phone fill in name and number with one tap.
- `type="tel"` opens the number keyboard.
- `label` stays visible. A placeholder disappears when you start typing, and then nobody remembers what was asked.
- The sentence at the end answers the silent question: what happens now?

## When something is wrong

Say it next to the field, in words: "This number has nine digits, one seems to be missing." Keep everything they typed. A form that empties itself after a mistake won't be filled in twice.

And be generous with input. Accept `98765 43210`, `+91 98765-43210` and `09876543210`, and clean it on your side.

## After "Send"

Show a proper page and not only a green line: what happens next, by when, and your WhatsApp for people in a hurry. That page is also the honest way to count enquiries.

Then test it, today, with your own phone. Fill it in, send it and see where it lands. You'd be surprised how many forms have been sending mail to an address that nobody opens since the last employee left. More reasons why [websites stay silent](/journal/why-website-gets-no-enquiries/) are in our list, and [spam](/journal/contact-form-spam/) has a post of its own.
