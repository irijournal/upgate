---
title: 'Logo file formats: which one to use where, and what to ask for'
seoTitle: 'Logo File Formats: SVG, PDF, PNG, and When to Use Each'
description: 'The printer wants a vector, the website wants SVG, WhatsApp wants a square PNG. A table of what goes where, a folder to ask for, and a ten-second test.'
date: 2026-12-23
topic: 'design'
tags: ['logo', 'files', 'print']
service: 'branding-identity'
faqs:
  - q: 'What is the difference between a vector and a pixel logo?'
    a: 'A vector is drawn from lines and curves, so it stays sharp on a truck. A pixel image such as PNG or JPG has a fixed number of dots and gets blurry when enlarged.'
  - q: 'My designer only gave me a JPG. What now?'
    a: 'Ask for the source file, usually AI, SVG, EPS or a vector PDF. If it''s lost, a designer can redraw a simple logo from a large picture.'
---

The sign painter calls: "Send me the logo in CDR or PDF." You send the picture from your WhatsApp profile. On Friday there's a two-metre board with a blurry logo, and everybody who passes thinks the shop is closing down.

## Two families

**Vectors** are drawings made of curves: `SVG`, `PDF`, `AI`, `EPS`, `CDR`. They can grow as large as you like.
**Pixel images** are made of dots: `PNG`, `JPG`, `WebP`. They have one size at which they look good.

| Where | File | Note |
|---|---|---|
| Website | SVG | Tiny, sharp on every screen |
| WhatsApp, Instagram, Google profile | PNG, square, 1024 px | Leave air around it, the corners get cut |
| Letterhead, visiting card, board | PDF or AI | Vector, colours set for print |
| T-shirt, stamp, engraving | One-colour vector | No shading, no thin lines |
| Word, PowerPoint, invoices | PNG with transparent background | 1000 px wide |
| Email signature | PNG, about 300 px wide | Many mail programs don't show SVG |

JPG is for photos. It has no transparency, so your logo will sit in a white box on every coloured page.

## The folder to ask for

```text
logo/
  1-main/        logo.svg  logo.pdf  logo.png
  2-one-colour/  logo-black.svg  logo-white.svg
  3-symbol-only/ icon.svg  icon-1024.png
  4-sources/     logo.ai (or .fig)  font names, colour codes
  read-me.txt    what is what
```

Put "all of the above" in the contract, together with a line that the rights are yours once it's paid.

## Is it really a vector?

Open the PDF or SVG and zoom in to 800%. Smooth edge: vector. Small steps: somebody placed a picture inside a vector file. It happens a lot, and it's worth ten seconds before you pay.

## For the website

An SVG can take the colour of the text around it, so one file works on light and dark:

```html
<a href="/" style="color: #3a0603">
  <svg viewBox="0 0 24 24" width="32" height="32" role="img" aria-label="Meera Handlooms, home">
    <path fill="currentColor" d="M12 2 2 22h20L12 2z"/>
  </svg>
</a>
```

`aria-label` is the name a screen reader says aloud. Without it, a blind visitor hears "image".

## Colours on paper

Screens mix light (RGB), printers mix ink (CMYK). Bright orange and electric blue always lose something on paper. Ask for the CMYK values, and for a printed sample before you order five thousand bags.

Next to the logo you need just a few more rules. They fit on [one page](/journal/one-page-brand-guide/). And the tiny icon in the browser tab is [a job of its own](/journal/favicon-sizes/).

No logo yet? Here is how to get one made, in Hinglish: [logo kaise banwaye](/journal/logo-kaise-banwaye/).
