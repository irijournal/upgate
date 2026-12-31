---
title: 'Reduce image size for your website: 5 MB in, 150 KB out'
seoTitle: 'Reduce Image Size for Website Without Losing Quality'
description: 'Photos from a phone are far too heavy for a web page. How to shrink them in three steps, free tools, the right numbers, and what not to do.'
date: 2026-12-31
topic: 'speed'
tags: ['images', 'speed', 'photos']
service: 'care-seo-growth'
faqs:
  - q: 'What is a good image size for a website?'
    a: 'For large pictures up to about 200 KB, for small ones under 60 KB. In width, 1,600 pixels are enough for almost everything, 800 for product photos.'
  - q: 'Does reducing the image size reduce the quality?'
    a: 'If you do it moderately, nobody sees it. At 75 to 80 percent quality, a photo looks the same on a phone and weighs a tenth.'
---

Your phone takes photos big enough for a poster at a bus stop. 4,000 pixels wide, 5 megabytes. On your website, the photo's as big as a matchbox. The visitor still has to carry the whole poster home, on two bars of network, and pays for it out of their data pack.

They don't. They leave.

## Three steps

**1. Make it smaller.** Not lighter, smaller: fewer pixels.

| Where | Width |
|---|---|
| Across the whole page | 1,600 px |
| Product, half a page | 800 px |
| Small preview | 400 px |
| Logo | SVG, no pixels at all |

**2. Take a modern format.** WebP is smaller than JPG and works in every current browser. [AVIF is smaller still](/journal/avif-vs-webp-vs-jpeg/).

**3. Quality to 75.** Not 100. Between 75 and 100 nobody sees a difference except the file.

## With what?

**Squoosh** (squoosh.app) runs in the browser, free, and your photos don't leave your computer. Drag it in, set the width, choose WebP, move the slider, compare left and right. One minute per picture.

For a hundred pictures there are programs that do the whole folder in one go. If you know someone with a command line:

```text
mkdir web
for f in *.jpg; do
  cwebp -q 75 -resize 1600 0 "$f" -o "web/${f%.jpg}.webp"
done
```

Keep the originals. Always. In a folder called "Originals, don't touch".

## Names and descriptions

`IMG_20260914_183355.jpg` tells Google nothing. `blue-block-print-kurta.webp` does. And write one sentence for each picture for people who can't see it: [examples of good alt texts](/journal/alt-text-examples/).

## Don't

- Send photos to yourself on WhatsApp to make them small. They do get small. And mushy.
- Make a small picture bigger. Mush again.
- Put text into the picture. Nobody can read it on a phone, and Google can't either.
- Upload PNG photos. PNG is for drawings and logos.

## How do I know it's worked?

Open your page on PageSpeed Insights. If it still complains about pictures, it names them. The first big one on the page counts most, [because it decides when the page feels ready](/journal/lcp-fix-largest-contentful-paint/).

A page with twelve photos went from 40 megabytes to under two in this way, simply by doing the sums above: 12 times 150 KB. If you'd rather never think about it, let the website do it by itself. On ours you upload the poster, and visitors get the matchbox. That's part of [how we build](/services/website-design-development/) and of [our care plan](/services/care-seo-growth/).
