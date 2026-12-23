---
title: 'Web fonts without the flash: load fewer, load them early'
seoTitle: 'Web Font Loading: Make Fonts Fast Without the Flash'
description: 'Fonts can hide your text for seconds or make it jump. Four habits that fix both, the CSS to copy, and a check for the missing ₹ sign.'
date: 2026-12-23
topic: 'speed'
tags: ['fonts', 'speed', 'css']
service: 'care-seo-growth'
faqs:
  - q: 'Is it faster to load fonts from Google Fonts or my own server?'
    a: 'Your own server, in most cases. The old advantage of a shared cache between websites is gone: browsers now keep a separate cache for each site. Self-hosting also saves two extra connections.'
  - q: 'How many fonts should a website use?'
    a: 'Two families are plenty: one for headings and one for text. A variable font counts as one file for all weights.'
---

A font file is a drawing of every letter. Until it arrives the browser either hides your text or shows it in Arial and swaps later. Both annoy the reader. You can't avoid the wait, but you can make it very short.

## 1. Load fewer files

Regular, medium, semibold, bold, and the italics: that is eight files. A variable font holds all weights in one. If you use only regular and bold, load only those two.

## 2. Cut the letters you never use

A font may carry Greek, Cyrillic and Vietnamese. If your site is in English, keep Latin and the rupee sign:

```bash
pip install fonttools brotli
pyftsubset Brand.ttf --flavor=woff2 --layout-features='*' --output-file=brand.woff2 \
  --unicodes="U+0020-007E,U+00A0-00FF,U+2013,U+2014,U+2018-201D,U+2026,U+20B9"
```

`U+20B9` is ₹. Plenty of handsome foreign fonts don't have it, and your prices show up with one sign in a different style. Check before you fall in love.

A real case: a handwriting font on one of our sites came with Korean letters, cut into more than a hundred pieces. The rules alone made the stylesheet 380 KB. We kept the Latin part and it fell to 74 KB.

## 3. Start early, and only for one

```html
<link rel="preload" href="/fonts/brand.woff2" as="font" type="font/woff2" crossorigin>
```

Preload the font of your main heading. Preload four and they fight with the hero photo for the same road. The `crossorigin` word is needed even on your own domain; without it the file is downloaded twice.

## 4. Decide what happens while waiting

```css
@font-face {
  font-family: "Brand";
  src: url("/fonts/brand.woff2") format("woff2");
  font-weight: 400 700;
  font-display: swap;
}
```

- `swap` shows a normal font at once and changes it later. Right for headings and logos.
- `optional` waits a blink and otherwise keeps the normal font for this visit. Right for body text, because nothing jumps.

If the swap makes lines wrap differently, tune the fallback as shown in [stop the page from jumping](/journal/cls-layout-shift-fix/).

## The fastest font

It is the one already on the phone. `font-family: system-ui, sans-serif` costs nothing, looks native and supports Hindi, Tamil and Bengali on every recent phone. Many good sites use a brand font for headings and the system font for everything you actually read.

## Check

Open the Network tab, choose Font, reload. More than three files or 150 KB in total? Start again at step one. Choosing the pair itself is another matter, especially with [Hindi and English together](/journal/hindi-english-fonts/).
