---
title: 'Contact form spam: stop it without making people click on traffic lights'
seoTitle: 'How to Stop Contact Form Spam Without a CAPTCHA'
description: 'Forty messages about casino links and one real customer in between. Four quiet checks that robots fail and people never notice, with the code for each.'
date: 2026-12-23
topic: 'security'
tags: ['forms', 'spam', 'javascript']
service: 'website-design-development'
faqs:
  - q: 'Is reCAPTCHA bad for conversions?'
    a: 'Picture puzzles annoy people and shut some out completely. Invisible alternatives exist, such as Cloudflare Turnstile. Try the quiet checks first, since many small sites need nothing more.'
  - q: 'Why do I get spam from real people?'
    a: 'Some of it is typed by hand: SEO offers, loans, link exchange. No technical check stops a person. A folder and a few filter words do.'
---

Robots fill in every form they find. They're fast, they're blind, and they're greedy. Each of these habits gives them away.

## 1. A field that people can't see

Robots fill in everything. Give them something extra:

```html
<p class="extra" aria-hidden="true">
  <label for="website">Leave this empty</label>
  <input id="website" name="website" tabindex="-1" autocomplete="off">
</p>
<input type="hidden" id="openedAt" name="openedAt">
<script>document.getElementById('openedAt').value = Date.now();</script>
```

```css
.extra { position: absolute; left: -9999px; }
```

Don't use `display: none`, some robots have learnt that one. `tabindex` and `aria-hidden` keep it away from people who use a keyboard or a screen reader.

## 2 to 4. Time, links, and too many

These run on the server, where nobody can switch them off:

```js
const recent = new Map(); // address → times of its last messages

export function spamReason({ ip, website, openedAt, message }, now = Date.now()) {
  if (website) return 'hidden field was filled';
  if (now - Number(openedAt) < 3000) return 'sent within three seconds';
  if ((message.match(/https?:\/\//gi) ?? []).length > 2) return 'too many links';

  const lastHour = (recent.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  recent.set(ip, [...lastHour, now]);
  return lastHour.length >= 10 ? 'too many from one address' : '';
}
```

Why ten and not two? In India thousands of mobile customers can share one internet address. A strict limit would lock out a whole neighbourhood because of one robot.

## Don't tell the robot

If a message looks like spam, say "Thank you" as always, and put it into a separate folder. An error message teaches the author of the robot what to change.

Then **look into that folder once a week.** Sooner or later a real customer lands there: someone who pasted three links to sofas they like. A filter you never check is a hole in your pocket.

## If that's not enough

| Next step | For whom |
|---|---|
| Turnstile or a similar invisible check | Robots that run a real browser |
| Ask for a phone number with ten digits | Attacks from abroad on a local business |
| Filter words: "backlinks", "casino", "crypto" | Offers typed by hand |
| Confirm by email before it counts | Newsletter sign-ups |

Check on the server that the answer from Turnstile is real. A check that happens only in the browser is decoration.

## Your address in plain text

Robots collect email addresses from pages, too. You could hide yours, but then customers can't copy it either. We'd leave it visible and use a good mail provider, whose filter is better than any trick.

## Which robots are left?

Mostly none. We'd build it in this order: hidden field, time, limit, then wait two weeks and count. And keep the form itself [short and friendly](/journal/contact-form-fields/), because the person in between the forty robots is why you do all this.
