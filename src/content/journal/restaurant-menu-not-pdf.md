---
title: 'Why your restaurant menu shouldn''t be a PDF'
seoTitle: 'Restaurant Menu on a Website: Why Not a PDF'
description: 'A PDF menu can''t be read on a phone, can''t be found for "masala dosa near me" and is always one price behind. What to build instead, with code to copy.'
date: 2026-12-23
topic: 'by-business'
tags: ['restaurant', 'menu', 'local seo']
service: 'website-design-development'
faqs:
  - q: 'Can Google read a PDF menu?'
    a: 'It can index the text of some PDFs, but a PDF rarely shows up for "dosa near me", and people who open it on a phone have to pinch and drag. A normal page does both jobs better.'
  - q: 'Do I have to show calories on an online menu?'
    a: 'Food businesses with a central licence, or with outlets at ten or more locations, have to show calories. Rules on allergens and the veg and non-veg marks reach further. Look at the FSSAI''s FAQ.'
---

It's 8 pm. Four people stand on the pavement and decide where to eat. One of them opens your menu. It downloads. It's an A3 page folded into three, turned sideways, with letters the size of ants. "Let's go to the other place."

A PDF is made for paper. Your guests hold a phone.

| | PDF | Page |
|---|---|---|
| Read with one hand | No | Yes |
| Found for "Jain food near me" | Rarely | Yes |
| Change a price | Designer, export, upload | One minute |
| Sold out today | Impossible | One tap |
| Hindi and English | Two files | One switch |

## What a good menu page has

1. **Sections you can jump to**, fixed at the top: Starters, Dosa, Thali, Drinks.
2. **Name, one honest line, price.** "Crisp rice crepe with potato and onion" helps a visitor from abroad more than an adjective.
3. **Marks**: veg, non-veg, egg, Jain, spicy, nuts.
4. **Five photos, not fifty.** Only the dishes you're proud of, and by daylight.
5. **Phone, map and hours** at the end, since that's where they decide.

A dish in HTML, readable for people, search engines and screen readers:

```html
<section id="dosa" aria-labelledby="dosa-title">
  <h2 id="dosa-title">Dosa</h2>
  <article>
    <h3>Masala dosa <span>(veg)</span></h3>
    <p>Crisp rice crepe with potato and onion. Contains mustard.</p>
    <p>₹120</p>
  </article>
</section>
```

And this tells Google where the menu is:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": "Asha Tiffin Room",
  "servesCuisine": ["South Indian", "Jain"],
  "priceRange": "₹₹",
  "menu": "https://example.com/menu/",
  "acceptsReservations": true,
  "address": { "@type": "PostalAddress", "streetAddress": "12 Temple Road", "addressLocality": "Mysuru", "postalCode": "570001", "addressCountry": "IN" }
}
</script>
```

Set the same link in your Google Business Profile, under *Menu*.

## What the food authority asks for

The [FSSAI's questions and answers](https://fssai.gov.in/upload/uploadfiles/files/FAQ-%20Display%20of%20Information.pdf) say that information such as allergens and veg or non-veg also belongs on menus on websites and in apps. Calories are required for a central licence or ten and more outlets. If you're small, write the allergens anyway. Somebody's evening depends on it.

## From the table

The same page can be the QR menu. Point the code to `yoursite.in/menu`, so that you never have to [print it again](/journal/qr-code-size-placement/). Whoever wants to go further lets guests order there, and the kitchen sees it at once. You can send an order through our [QR ordering demo](/projects/restaurant-qr-ordering-kitchen-display/) and watch it arrive. A second code next to it can [connect guests to your Wi-Fi](/tools/wifi-qr-code-generator/), so the menu opens even where the network is weak.

Keep the PDF if you like, for people who want to print. Just don't make it the door. More for the trade on our page about [websites for restaurants](/for/restaurants/).
