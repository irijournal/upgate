---
title: 'When a 3D website helps, and when it gets in the way'
seoTitle: '3D Website: When It Helps, and When It Hurts'
description: '3D sells what a photo can''t explain. It also drains batteries and patience. Five good reasons, four bad ones, loading rules, and safety for sensitive eyes.'
date: 2026-12-23
topic: 'design'
tags: ['3d', 'animation', 'performance']
service: '3d-animated-websites'
faqs:
  - q: 'Does a 3D website hurt SEO?'
    a: 'Not if the text is ordinary HTML and the 3D part loads later. It hurts when the headline lives inside the canvas, where search engines can''t read it.'
  - q: 'Does 3D work on cheap Android phones?'
    a: 'Simple scenes do. Test on a phone that costs what your customer''s phone costs. Offer a still picture when the scene is heavy or battery saver is on.'
---

We build 3D pages, so read this as advice from the pastry chef on how much cake to eat.

## It earns its place when

1. **People need to turn it around.** A ring, a shoe, a machine with something important on the back.
2. **It can be configured.** Oak or walnut, two seats or three.
3. **The inside matters.** How the pump works, where the filter sits.
4. **It doesn't exist yet.** A flat that is still a hole in the ground.
5. **You sell imagination.** A studio, a festival, a perfume.

## It gets in the way when

- the visitor wants a phone number and has to fly through a galaxy first;
- it only shows that somebody could;
- the text sits on top of something that never stops moving;
- your customers are on 4G in a moving bus.

A test: describe what the visitor *understands* because of the 3D. If the sentence contains "wow" and nothing else, a good photo will do more.

## Loading: picture first

Show a still image at once. Bring in the 3D when the visitor gets near it, and only if their phone wants it:

```js
const box = document.querySelector('#model');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

new IntersectionObserver(async ([entry], watcher) => {
  if (!entry.isIntersecting) return;
  watcher.disconnect();
  if (calm || navigator.connection?.saveData) return; // the picture stays
  const { start } = await import('/js/model.js');
  start(box);
}, { rootMargin: '300px' }).observe(box);
```

A model for the web should weigh a few megabytes at most. This command shrinks most of them without a visible difference:

```bash
npx @gltf-transform/cli optimize chair.glb chair-web.glb --texture-compress webp
```

## Be kind to eyes and stomachs

Motion makes some people dizzy, and flashing can trigger seizures. The accessibility rules are clear, and they cost little:

| Rule | In practice |
|---|---|
| [No more than three flashes a second](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html) | No strobe, ever |
| [Moving things can be paused](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) | A visible pause button if it runs longer than five seconds |
| Respect "reduce motion" | The code above does |
| Don't take over scrolling | The page should move as fast as the finger |

## Count what it brings

Measure two things: how many people *touch* the model, and whether those people write to you more often than the others. If nobody touches it, it's wallpaper. Heavy wallpaper.

You can see different amounts of it in our [work](/work/). And if you want to know whether your product needs it, send a photo of the thing. Sometimes our answer is a better photo.
