---
title: 'A brand guide on one page: the template'
seoTitle: 'One-Page Brand Guide Template for Small Businesses'
description: 'Nobody opens an 80-page brand book. One page with logo, colours, type, tone and five don''ts keeps the printer, the intern and the web team in line.'
date: 2026-12-23
topic: 'design'
tags: ['brand', 'guide', 'template']
service: 'branding-identity'
faqs:
  - q: 'What should a brand guide contain at least?'
    a: 'Logo files with a minimum size, three to five colours with their codes, one or two typefaces, a few sentences about tone, and examples of what not to do.'
  - q: 'Who should have it?'
    a: 'Everybody who makes something in your name: printer, social media person, web developer, the cousin who designs the Diwali post. Send a link, not a file.'
---

There are two kinds of brand guides. One has 80 pages and a chapter called "Our essence". The other is used.

You need the second kind when a third person begins to make things for you: a printer, an intern, a marketplace. Until then the brand lives in your head. Afterwards it starts to drift, a little bluer here, a little louder there.

## The page

```text
MEERA HANDLOOMS · how we look and sound · updated Jan 2027

LOGO       Files: [link]. Never smaller than 20 mm in print, 100 px on screen.
           Free space around it: the height of the letter M.
           On photos use the white one.

COLOURS    Madder   #8F2D1F   headlines, buttons
           Indigo   #1B2A49   text
           Ivory    #FFF8E7   background
           Haldi    #E0A526   small accents, never for text

TYPE       Headlines: Rozha One.  Everything else: Mukta, Hindi and English.
           No other fonts. Not even for Diwali.

VOICE      We write as we speak in the shop: short, warm, exact.
           Yes: "Woven in Chanderi. Takes four days."
           No:  "Experience timeless elegance."

PHOTOS     Daylight, real people, hands at work. No stock photos.

PLEASE DON'T   stretch the logo · put it in a white box · add a shadow ·
               write in all capitals · use more than two exclamation marks a year
```

(Our invented shop. The structure is yours.)

## How to fill it in

1. **Look before you decide.** Put your board, bill, website and last ten posts side by side. Which three belong together? Describe those.
2. **Colours need jobs.** "Main, secondary, tertiary" tells nobody anything. "Buttons" does.
3. **Check readability.** Indigo on ivory has a [contrast](/journal/colour-contrast/) of 13.5. Haldi on ivory is far too weak for text, so the page says so.
4. **Voice by example.** Two real sentences explain more than five adjectives.

## The same page for the website

Your developer can turn it into variables, so that a colour is changed in one place:

```css
:root {
  --madder: #8f2d1f;
  --indigo: #1b2a49;
  --ivory: #fff8e7;
  --haldi: #e0a526;
  --headline: 'Rozha One', serif;
  --text: 'Mukta', sans-serif;
}
body { background: var(--ivory); color: var(--indigo); font-family: var(--text); }
h1, h2 { color: var(--madder); font-family: var(--headline); }
```

## Keep it alive

Put it on a page or a shared document with one address, and write the date on top. When somebody asks a question that isn't answered there, add a line. When a rule is broken for the third time, perhaps the rule is wrong.

Look at it again once a year, with a pencil. If you're starting from zero, begin with [the logo files](/journal/logo-file-formats/). If Hindi and English stand side by side in your work, choose [a typeface that can do both](/journal/hindi-english-fonts/).
