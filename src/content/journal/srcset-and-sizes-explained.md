---
title: 'Responsive images: srcset and sizes explained with one photo'
seoTitle: 'srcset and sizes Explained: Responsive Images Made Simple'
description: 'One photo, a small phone, a big laptop. How srcset and sizes let the browser pick the right file, and the mistake that makes phones fetch the big one.'
date: 2026-12-23
topic: 'speed'
tags: ['images', 'speed', 'html']
service: 'care-seo-growth'
faqs:
  - q: 'How many image sizes should I make?'
    a: 'Four or five are enough: 480, 800, 1200, 1600 and perhaps 2400 pixels wide. More files bring very little and fill the server.'
  - q: 'Do WordPress and Shopify do this for me?'
    a: 'They create the sizes and the srcset. The sizes attribute is often left at a guess, so check it on your product grid. That is where the waste hides.'
---

You have one photo of your shop. A cheap phone needs it 480 pixels wide, a good phone 1200, a laptop 1600. Send the big one to everybody and the person on the weakest network pays the most.

`srcset` lists the files you have. `sizes` tells the browser how wide the picture will be on the page. The browser does the sum.

```html
<img
  src="/shop-800.avif"
  srcset="/shop-480.avif 480w, /shop-800.avif 800w,
          /shop-1200.avif 1200w, /shop-1600.avif 1600w"
  sizes="(min-width: 900px) 50vw, 100vw"
  width="1600" height="1067" loading="lazy"
  alt="Our spice shop on Johari Bazaar, shutters half open">
```

Read `sizes` aloud: "On screens of 900 pixels or more the picture takes half the width. Otherwise it takes all of it."

One command makes the four files from the original:

```bash
for w in 480 800 1200 1600; do npx sharp-cli -i shop.jpg -o shop-$w.avif -f avif -q 55 resize $w; done
```

## The sum the browser does

Width on the page × pixel density = pixels needed.

| Device | Shown at | Density | Needs | Picks |
|---|---|---|---|---|
| Basic phone | 360 px | 2 | 720 | 800w |
| New phone | 390 px | 3 | 1170 | 1200w |
| Laptop | half of 1440 = 720 px | 1 | 720 | 800w |
| Laptop, sharp screen | 720 px | 2 | 1440 | 1600w |

The new phone needs a bigger file than the plain laptop. That surprises everyone the first time.

## The mistake

Leave `sizes` out and the browser assumes `100vw`, the full width of the screen. On a product grid with four pictures in a row, each phone and laptop then downloads files two to four times too large, forty times over. For a grid, write what is true:

```html
sizes="(min-width: 1100px) 25vw, (min-width: 600px) 50vw, 100vw"
```

For lazy pictures there is a shortcut: `sizes="auto, 100vw"`. Browsers that know it measure the space themselves, the others read the second value.

## When the crop should change too

A wide shot of the shop turns into a thin strip on a phone. Then you want a different picture, not a smaller one. Put a `<source media="(max-width: 600px)" srcset="/shop-tall.avif">` inside a `<picture>` and give the phone its own upright crop.

## Check it

In Chrome, right-click the picture, choose Inspect, and hover over the `src`. It shows **rendered size** and **intrinsic size**. Intrinsic should be about twice the rendered one on a sharp screen. Five times means your `sizes` is lying.

One more thing: the first picture on the page should not be lazy. It has [its own rules](/journal/lcp-fix-largest-contentful-paint/). For choosing the file type itself, see [AVIF, WebP or JPEG](/journal/avif-vs-webp-vs-jpeg/).
