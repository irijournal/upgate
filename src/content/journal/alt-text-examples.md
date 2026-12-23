---
title: 'Alt text: how to describe a picture for people who can''t see it'
seoTitle: 'Alt Text Examples: How to Write Good Image Alt Text'
description: 'Good alt text says what matters in the picture, in one plain line. Twelve examples from Indian shops, clinics and hotels, and when to leave it empty.'
date: 2026-12-23
topic: 'seo'
tags: ['seo', 'accessibility', 'images']
service: 'care-seo-growth'
faqs:
  - q: 'How long should alt text be?'
    a: 'One sentence, usually 5 to 15 words. If a chart or an infographic needs more, put the explanation on the page as normal text for everyone.'
  - q: 'Should I put keywords in alt text?'
    a: 'Only if they describe the picture. If you sell brass lamps and the photo shows a brass lamp, the word is already there. A list of keywords is noise to a blind reader and looks like spam to Google.'
---

Imagine describing the photo to a friend on the phone. You wouldn't say "image of", and you wouldn't say "IMG_2041". You'd say what matters, given what you are talking about. That is alt text.

It is read aloud by screen readers, shown when a picture doesn't load, and used by Google Images to understand what it sees.

```html
<img src="/diya-set.avif" width="800" height="800"
     alt="Five brass diyas on a wooden tray, the largest one lit">
```

## Weak and better

| Weak | Better |
|---|---|
| kurta | Indigo cotton kurta with white block print, front view |
| clinic image | Reception of our Kothrud clinic with a ramp at the entrance |
| food | Masala dosa on a steel plate with coconut and tomato chutney |
| team | Dr. Mehta explaining an X-ray to a patient |
| room1.jpg | Double room with a balcony facing Naini Lake |
| best hotel nainital cheap | Breakfast table set for two beside a window |

The better ones answer the question behind the picture. For a hotel room that is the view. For a clinic it may be the ramp.

## The same photo, two answers

A photo of your founder on the About page: "Meera Joshi in her Jaipur workshop, checking a hem." The same photo beside an article on hemming: "A hem folded twice and pinned every two inches." Context decides.

## When to leave it empty

If the picture only decorates (a wave, a blob, a second photo of the same thing), write `alt=""`. Screen readers then skip it. Leaving the word `alt` out completely is worse: some readers will read the file name aloud, letter by letter.

## Special cases

- **Logo that links home:** `alt="Sharma Dental Care, home"`. Say where it goes.
- **Icon button:** describe the action, such as "Search" or "Open menu", and not the magnifying glass.
- **Text inside a picture:** repeat the text. Better still, don't put text in pictures. An offer in a JPEG can't be read, translated or found.
- **Chart:** the message first. "Enquiries doubled from June to September."

## A ten-minute check

Open your home page, press Ctrl+U and search for `alt=`. Read each one aloud without looking at the photo. If you can picture it, it's good. Our [accessibility checks](/journal/accessibility-checks/) cover the next steps, and W3C keeps a handy [decision tree](https://www.w3.org/WAI/tutorials/images/decision-tree/) for difficult pictures.
