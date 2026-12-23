---
title: 'Colour contrast: why people can''t read your button'
seoTitle: 'Colour Contrast for Websites: Ratios and Examples'
description: 'Grey on white looks elegant on a laptop and vanishes in the sun. Two numbers to remember, ten common pairs measured, and a function to test yours.'
date: 2026-12-23
topic: 'design'
tags: ['colour', 'accessibility', 'readability']
service: 'ui-ux-app-design'
faqs:
  - q: 'What contrast ratio do I need?'
    a: 'At least 4.5 to 1 for normal text, and 3 to 1 for large text, icons and the borders of input fields. That is level AA of WCAG, the standard most rules refer to.'
  - q: 'Does contrast help with SEO?'
    a: 'Not directly. But text that people can''t read makes them leave, and readable pages get more enquiries. That''s reason enough.'
---

Take your phone, open your website and step outside at noon. Can you read the small grey text? Your customers do this every day, at bus stops, with a scratched screen and tired eyes.

Contrast can be measured. Two colours give a number between 1 (the same) and 21 (black on white). [The rule](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) is short:

- **4.5** or more for normal text;
- **3** or more for large text (24 px, or 19 px in bold) and for icons and input borders.

## Ten pairs, measured

| Text on background | Ratio | Normal text |
|---|---|---|
| Black on white | 21 | Yes |
| `#595959` on white | 7.0 | Yes |
| `#767676` on white | 4.54 | Just about |
| `#777777` on white | 4.48 | Just misses |
| `#999999` on white | 2.85 | No |
| White on WhatsApp green `#25D366` | 1.98 | No |
| Near-black on WhatsApp green | 9.52 | Yes |
| White on orange `#FF6B00` | 2.86 | No |
| Gold `#C9A227` on white | 2.42 | No |
| Gold on near-black | 7.12 | Yes |

Look at rows six and seven. Half the internet writes "Chat on WhatsApp" in white on bright green. Dark text on the same green is nearly five times as strong, and it's still green.

And gold, the favourite of Indian weddings and jewellers, needs a dark background. On white it is only a nice idea.

## Test your own

```js
const light = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const contrast = (a, b) => {
  const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x);
  return +((hi + 0.05) / (lo + 0.05)).toFixed(2);
};

console.log(contrast('#ffffff', '#25d366')); // 1.98
```

Without code: in Chrome right-click the text, choose *Inspect*, and click the little colour square beside `color`. The ratio is shown there, with a line that marks what passes.

## Where it usually fails

1. Placeholder text inside forms.
2. White words on a photo. Put a dark layer under them, not a shadow.
3. "Disabled" buttons that aren't disabled.
4. Links in the footer.
5. Prices that were crossed out a little too gently.

## Colour alone is not a message

Pure red on green has a ratio of 1.15. Several men in every hundred see red and green differently, and for them "available" and "sold out" look the same. Add a word, a tick or a shape.

You don't have to change your brand colours. Keep the hue and make it darker for text, lighter for surfaces, then write both down in the [brand guide](/journal/one-page-brand-guide/). There are [more checks like this](/journal/accessibility-checks/), and most take a minute.
