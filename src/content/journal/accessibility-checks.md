---
title: 'Ten accessibility checks you can do without special tools'
seoTitle: 'Website Accessibility: 10 Checks You Can Do Today'
description: 'Put the mouse away, zoom to 200%, switch off the sound. Ten checks of a minute each, how to fix what you find, and whom the European law concerns.'
date: 2026-12-23
topic: 'security'
tags: ['accessibility', 'wcag', 'testing']
service: 'ui-ux-app-design'
faqs:
  - q: 'Is website accessibility required by law?'
    a: 'It depends on where and what you sell. In the EU, online shops for consumers are covered since 28 June 2025, except very small service companies. Government sites in India have their own standard. Ask a lawyer about your case.'
  - q: 'Is an accessibility plugin or overlay enough?'
    a: 'No. A widget on top can''t repair missing labels or a menu that ignores the keyboard, and it often gets in the way of a real screen reader.'
---

Your customer broke an arm. Or sits in the sun, holds a baby, forgot their glasses, turned 68. Accessibility sounds like a special topic for a few people. It's really about all of us on a bad day.

Take your home page and your most important form.

## The ten checks

1. **Put the mouse away.** Press Tab. Can you reach every link, and always *see* where you are?
2. **Press Enter** on the menu, the pop-up, the slider. Does it open? Does Escape close it?
3. **Zoom to 200%** with Ctrl and +. Does text disappear or overlap?
4. **Step into the sun** with the phone. Is the grey text gone? Then the [contrast](/journal/colour-contrast/) is too low.
5. **Look at it in black and white.** Do you still see what is wrong in the form, or was it only red?
6. **Turn off the sound.** Do videos have captions?
7. **Read only the headings**, top to bottom. Do they tell a story, or is it "Welcome, Our services, More"?
8. **Read only the links.** "Click here, click here, read more" helps nobody who jumps from link to link.
9. **Turn on the screen reader** for two minutes. On Android it's TalkBack, on the iPhone VoiceOver. Listen to your own home page. It's humbling.
10. **Tap with your thumb.** Do you hit the right thing the first time?

## Repairs that solve most of it

```html
<!doctype html>
<html lang="en">
<body>
  <a class="skip" href="#content">Skip to the content</a>
  <main id="content">
    <label for="email">Email</label>
    <input id="email" type="email" autocomplete="email" aria-describedby="email-help">
    <p id="email-help">We only use it to answer you.</p>
    <button aria-label="Close the menu">×</button>
  </main>
</body>
</html>
```

```css
:focus-visible { outline: 3px solid #1b2a49; outline-offset: 2px; }
.skip { position: absolute; left: -9999px; }
.skip:focus { left: 1rem; top: 1rem; }
```

The worst line in many stylesheets is `outline: none`. It removes the only sign that tells keyboard users where they are. Search for it and delete it.

| Found | Fix |
|---|---|
| Field without a label | A real `label`, not only a placeholder |
| Picture without a text | [Alt text](/journal/alt-text-examples/) that says what matters |
| Clickable `div` | Make it a `button` |
| Page language missing | `lang="en"` or `lang="hi"` |

## Selling to Europe?

The [European Accessibility Act](https://eur-lex.europa.eu/EN/legal-content/summary/accessibility-of-products-and-services.html) has applied since 28 June 2025, and online shops for consumers are included. Service companies with fewer than ten people and a turnover of up to two million euros are exempt. If you're an exporter with a shop of your own, put it on the list for your next project.

## Why it pays

Everything here also helps search engines, old phones and hurried people. We've never heard a customer complain that the text was too easy to read.

Do three checks today and the others next week. Start with number one. It hurts the most, and it teaches the most.
