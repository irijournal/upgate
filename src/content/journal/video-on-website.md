---
title: 'How to put video on a website without slowing it down'
seoTitle: 'How to Add Video to a Website Without Slowing It Down'
description: 'Background loop, YouTube or your own file? Which one to choose, the ffmpeg command that shrinks a clip, and the few lines that load it only when seen.'
date: 2026-12-23
topic: 'speed'
tags: ['video', 'speed']
service: 'website-design-development'
faqs:
  - q: 'How long should a background video be?'
    a: 'Six to ten seconds, without sound, starting and ending on a similar frame. Nobody watches a longer loop, and everybody downloads it.'
  - q: 'Should I host video on my own server?'
    a: 'Short loops, yes. Anything longer than a minute belongs on YouTube, Vimeo or a video CDN, which send each viewer a quality that fits their connection.'
---

A 60 MB clip straight from a phone will play beautifully on your office wifi. In a train between Kanpur and Prayagraj it will not play at all. So first decide what the video is for.

| Purpose | Do this |
|---|---|
| Mood, behind a headline | Short silent loop, your own file, under 2 MB |
| Showing how something works | Your own file with controls and captions |
| A long talk or a tour | YouTube, loaded only when tapped |

## Shrink it

Install [ffmpeg](https://ffmpeg.org/) and run two commands: one makes a small silent loop, the other a still picture to show while it loads.

```bash
ffmpeg -i shop.mov -t 8 -an -vf "scale=1280:-2,fps=24" -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -movflags +faststart shop.mp4
ffmpeg -i shop.mp4 -frames:v 1 -q:v 4 shop-poster.jpg
```

`-an` drops the sound. `-crf 28` sets the quality; raise it to 30 for a smaller file. `+faststart` lets playing begin before the download ends. People forget that one.

## Load it only when it is seen

```html
<video class="loop" muted loop playsinline preload="none" poster="/shop-poster.jpg" width="1280" height="720" data-src="/shop.mp4"></video>
<script>
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
  const seen = new IntersectionObserver((items) => items.forEach(({ target: v, isIntersecting }) => {
    if (calm) return;
    if (isIntersecting) { v.src ||= v.dataset.src; v.play().catch(() => {}); } else v.pause();
  }));
  document.querySelectorAll('.loop').forEach((v) => seen.observe(v));
</script>
```

`muted` and `playsinline` are needed, or iPhones refuse to start it. Visitors who asked their phone for less motion, or for data saving, simply keep the still picture.

Check the result in the Network tab: scroll to the clip, and only then should the file appear in the list. If it is there from the start, `preload` or a stray `autoplay` is still switched on somewhere.

## Two courtesies

Anything that moves for more than five seconds needs a way to [pause it](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html). And if somebody speaks in the video, add captions: half of your visitors are watching with the sound off anyway, in an office, a bus or next to a sleeping child.

For a YouTube film, show the thumbnail as an ordinary picture and put the player in its place on tap. Use the address `www.youtube-nocookie.com/embed/VIDEO-ID`, which holds back tracking until somebody presses play.

## Before you film

Ask if a photo would do. Video earns its weight when movement is the point: how the fabric falls, how the machine folds the box, how the dosa leaves the pan. For a picture of your building, a good photo wins, and it also makes a better [first screen](/journal/lcp-fix-largest-contentful-paint/).
