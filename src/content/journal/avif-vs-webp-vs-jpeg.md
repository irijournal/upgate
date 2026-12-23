---
title: 'AVIF, WebP or JPEG: which image format should a website use?'
seoTitle: 'AVIF vs WebP vs JPEG: Which Format for Your Website?'
description: 'We saved the same photos in three formats and weighed them. Which one to use for photos, logos and screenshots, and the commands to convert yours.'
date: 2026-12-23
topic: 'speed'
tags: ['images', 'speed']
service: 'care-seo-growth'
faqs:
  - q: 'Do all browsers open AVIF now?'
    a: 'Every current version of Chrome, Edge, Firefox and Safari does. For very old phones, the picture element lets you offer WebP or JPEG as a second choice.'
  - q: 'Can I just rename photo.jpg to photo.webp?'
    a: 'No. The file has to be converted. Renaming only changes the label; the weight stays the same and some browsers will refuse to show it.'
---

Short answer: AVIF for photos, SVG for logos and icons, WebP or PNG for screenshots with small text. Keep JPEG as the version that opens anywhere, such as in an email.

We took two photos and one screenshot, cut them to 1200 pixels wide, and saved each so that it stayed equally close to the original (measured with SSIM, with JPEG at quality 80 as the bar):

| Picture | PNG | JPEG | WebP | AVIF |
|---|---|---|---|---|
| Clay jar, plain background | 1840 KB | 119 KB | 107 KB | 91 KB |
| Patterned shawl | 2386 KB | 274 KB | 244 KB | 217 KB |
| Long screenshot with text | 3059 KB | 433 KB | 255 KB | 215 KB |

AVIF saved a fifth to a quarter on the photos and half on the screenshot. The real crime is the first column: a photo saved as PNG.

## What to use where

| Picture | Format | Why |
|---|---|---|
| Product, food, people, rooms | AVIF | Smallest at the same look |
| Logo, icon, line drawing | SVG | Sharp at any size, often 2–5 KB |
| Screenshot, table, text | WebP (lossless) or PNG | Letters stay crisp |
| Photo with a cut-out background | AVIF or WebP | Both keep transparency, JPEG can't |
| Picture inside an email | JPEG | Some mail apps show nothing else |

## Convert a folder at once

With Node installed, this turns every JPG in a folder into AVIF at a sensible width:

```bash
mkdir -p web
npx sharp-cli --input "photos/*.jpg" --output web --format avif --quality 55 resize 1600
```

No terminal? [Squoosh](https://squoosh.app/) does one picture at a time in the browser, and shows before and after side by side. Move the slider down until you can see the difference, then go back one step.

## Offer both

```html
<picture>
  <source type="image/avif" srcset="/thali.avif">
  <source type="image/webp" srcset="/thali.webp">
  <img src="/thali.jpg" width="1200" height="800" loading="lazy" alt="Rajasthani thali with dal, bati and churma">
</picture>
```

The browser takes the first line it understands and never downloads the others.

## Format is the second question

Size comes first. A 4000-pixel photo from a phone, shown 400 pixels wide, wastes ninety-odd per cent of its pixels in any format. Cut it to twice the width it is shown at, then convert. If one picture has to serve phones and laptops, use [srcset](/journal/srcset-and-sizes-explained/).

And don't convert twice. Going from JPEG to WebP to AVIF adds the damage of each step. Keep the originals in a folder called "originals", and always start from there.
