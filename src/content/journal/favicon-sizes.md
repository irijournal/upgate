---
title: 'Favicon sizes: the four files you need'
seoTitle: 'Favicon Sizes: The 4 Files You Need, with Code'
description: 'Forget the pack of forty icons. Four files and four lines of HTML cover browser tabs, iPhones, Android and Google results. Plus why yours isn''t showing up.'
date: 2026-12-23
topic: 'design'
tags: ['favicon', 'icons', 'html']
service: 'website-design-development'
faqs:
  - q: 'How long until Google shows my new favicon?'
    a: 'It can take days or several weeks, because Google has to visit your home page again. Keep the address of the icon file the same when you replace it.'
  - q: 'Which size should the original be?'
    a: 'Draw it as SVG, or as a 512 × 512 PNG. Everything else can be made from that.'
---

It's sixteen pixels wide and has a hard job. It sits in the tab, in the bookmarks, on the home screen, and beside your name in Google's results on every phone.

Generators hand you forty files. You need four.

| File | Size | For |
|---|---|---|
| `favicon.ico` | 32 × 32 | Old browsers, and programs that look for it without asking |
| `icon.svg` | any | Modern browsers, always sharp |
| `apple-touch-icon.png` | 180 × 180 | iPhone and iPad home screen |
| `icon-512.png` | 512 × 512 | Android and installed web apps |

Put this into the `<head>` of every page:

```html
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
```

And this into `site.webmanifest`:

```json
{
  "name": "Meera Handlooms",
  "short_name": "Meera",
  "icons": [
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

Make the small ones from the big one with ImageMagick:

```bash
magick icon-512.png -resize 32x32 favicon.ico
magick icon-512.png -resize 180x180 apple-touch-icon.png
```

## Draw it for sixteen pixels

Your full logo won't fit. Take one letter, one shape or one colour. Then look at it at real size, from an arm's length:

- thick lines, no words;
- a background of its own, so that it survives both dark and light tabs;
- on the Apple icon a little margin and *no* transparency, or iOS paints the background black.

An SVG can even change with the visitor's theme:

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <style>path { fill: #8f2d1f } @media (prefers-color-scheme: dark) { path { fill: #ffd9a0 } }</style>
  <path d="M4 28V4l12 12L28 4v24h-6V16l-6 6-6-6v12z"/>
</svg>
```

## Why Google shows a globe instead

From [Google's own rules](https://developers.google.com/search/docs/appearance/favicon-in-search):

1. It must be square, and larger than 48 × 48 is recommended.
2. Google reads the link on your *home page*, so it has to stand there.
3. Neither the home page nor the icon file may be blocked in `robots.txt`.
4. One icon per hostname. `www` and a subdomain can differ, folders can't.
5. The address of the file should stay the same.

If all five are fine, ask for a new visit of the home page in Search Console and be patient.

## "I changed it, but I still see the old one"

Browsers hold on to favicons like nobody else. Open the icon file directly in the address bar and reload, or look in a private window. Your visitors will get the new one within a few days.

Three minutes of work, and you look like someone who finishes things. While you're at it, check the [other logo files](/journal/logo-file-formats/) too.
