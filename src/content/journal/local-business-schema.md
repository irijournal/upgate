---
title: 'LocalBusiness schema: tell Google your hours, address and phone in code'
seoTitle: 'LocalBusiness Schema Example (JSON-LD) to Copy'
description: 'A block of JSON-LD that gives search engines your name, address, hours and phone without guessing. Copy it, change ten lines, test it.'
date: 2026-12-23
topic: 'seo'
tags: ['seo', 'schema', 'local business']
service: 'care-seo-growth'
faqs:
  - q: 'Will schema make me rank higher?'
    a: 'Not by itself. It removes doubt about who and where you are, and it can make your result richer. Your content, reviews and Google Business Profile do the ranking.'
  - q: 'Can I add my Google rating to my own LocalBusiness schema?'
    a: 'It does no harm and no good. Google doesn''t show stars that a business publishes about itself on its own site. Stars next to your name on Maps come from your Google profile.'
---

Your page says "Open Mon–Sat, 10 to 7, near the old clock tower". A person understands that. A machine has to guess. Schema is the same information in a form that leaves nothing to guess.

Copy this into the `<head>` of your home or contact page and change the values:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "Sharma Dental Care",
  "url": "https://example.com/",
  "image": "https://example.com/photos/clinic-front.jpg",
  "telephone": "+91-00000-00000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2nd Floor, Karve Road, opposite the petrol pump",
    "addressLocality": "Pune",
    "addressRegion": "MH",
    "postalCode": "411038",
    "addressCountry": "IN"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 18.5000, "longitude": 73.8200 },
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "10:00", "closes": "20:00" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "10:00", "closes": "14:00" }
  ],
  "sameAs": ["https://www.instagram.com/example", "https://maps.google.com/?cid=0000000000"]
}
</script>
```

## Choose the right type

`LocalBusiness` works, but a narrower one says more: `Dentist`, `Restaurant`, `BeautySalon`, `ClothingStore`, `RealEstateAgent`, `LodgingBusiness`, `AccountingService`, `School`. Take the closest that is true. The [full list](https://schema.org/LocalBusiness) is on schema.org.

## The details that matter

- **Everything here must also be visible on the page.** Schema repeats what people can read. It isn't a place for extra claims.
- **Same name, address and phone everywhere.** Your site, your Google profile, Justdial, Instagram. "Rd" on one and "Road" on another is harmless; two phone numbers are not.
- **Closed on Sunday?** Leave Sunday out. Don't write 00:00.
- **More than one branch?** Give each branch its own page with its own block.
- **Coordinates:** right-click your door in Google Maps, and the first line is the latitude and longitude.

## What you can stop writing

Many plugins still add FAQ markup to win extra lines on Google. Those lines are gone: Google [stopped showing FAQ results](https://developers.google.com/search/updates) on 7 May 2026. Questions and answers are still good for readers, so keep them on the page. Just don't pay anyone to mark them up. Business details, products, breadcrumbs, events and reviews of *products* are the types that still earn their keep.

## Test it

Paste the page address into Google's [Rich Results Test](https://search.google.com/test/rich-results). Errors must go, warnings are optional. A comma missing after a line is the most common error, and it silently cancels the whole block.

Then open your [Google Business Profile](/journal/google-business-profile-kaise-banaye/) and compare. If the hours differ, one of the two is lying to your customers, and they'll find out at a closed door.
