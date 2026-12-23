---
title: 'Product schema: show price and stock in Google results'
seoTitle: 'Product Schema Example: Show Price and Stock in Google'
description: 'Price, stock, delivery and return days can appear under your Google result. A complete Product JSON-LD block in rupees to copy, and how to test it.'
date: 2026-12-23
topic: 'online-store'
tags: ['schema', 'seo', 'online store']
service: 'ecommerce-online-stores'
faqs:
  - q: 'Is Product schema enough to appear in the Google Shopping tab?'
    a: 'Google can read products from your pages, but a free Merchant Center account gives you control over images, prices and errors. Use both; they should say the same thing.'
  - q: 'Can I add reviews to my Product schema?'
    a: 'Yes, if real customers wrote them and they can be read on that page. Copied or invented reviews can cost you all rich results.'
---

Two results for "brass diya set of 5". One shows a blue line and some text. The other shows ₹649, In stock, Free delivery, 7-day returns. The second got its extra lines from a block of code that nobody sees.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Brass Diya, Set of 5",
  "image": ["https://example.com/p/diya-front.jpg", "https://example.com/p/diya-lit.jpg"],
  "description": "Five hand-cast brass diyas, 6 cm wide, made in Moradabad.",
  "sku": "DIYA-5",
  "brand": { "@type": "Brand", "name": "Meera Handmade" },
  "offers": {
    "@type": "Offer",
    "url": "https://example.com/brass-diya-set/",
    "price": "649.00",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition",
    "shippingDetails": {
      "@type": "OfferShippingDetails",
      "shippingRate": { "@type": "MonetaryAmount", "value": "0", "currency": "INR" },
      "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "IN" },
      "deliveryTime": {
        "@type": "ShippingDeliveryTime",
        "handlingTime": { "@type": "QuantitativeValue", "minValue": 0, "maxValue": 1, "unitCode": "DAY" },
        "transitTime": { "@type": "QuantitativeValue", "minValue": 2, "maxValue": 6, "unitCode": "DAY" }
      }
    },
    "hasMerchantReturnPolicy": {
      "@type": "MerchantReturnPolicy",
      "applicableCountry": "IN",
      "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
      "merchantReturnDays": 7,
      "returnMethod": "https://schema.org/ReturnByMail",
      "returnFees": "https://schema.org/FreeReturn"
    }
  }
}
</script>
```

## What matters most

| Line | Rule |
|---|---|
| `price` | A plain number: no ₹, no comma |
| `priceCurrency` | `INR`. Without it Google may leave the price out |
| `availability` | Must change when the stock does |
| `image` | Large, no text or logo on it |
| `aggregateRating` | Only with real reviews on the page |

The price in the code and on the page have to match. If the code says 649 and the page 799, Google may drop the extras, and Merchant Center can reject the product.

## Let the shop write it

Never type this by hand for each product. Shopify, WooCommerce and most systems print it from the product data. The question is whether yours is complete. Many themes leave out shipping and returns, and those are the two lines a nervous buyer wants.

If all products ship and return on the same terms, you can say that once for the whole shop, in the `Organization` block, and shorten each product.

## Sizes and colours

A kurta in five sizes is one product with five variants. If all sizes cost the same, one block with one price is enough. If the price changes with the size, use `ProductGroup` and list each variant with its own `sku`, price and stock, otherwise Google may show the price of the smallest one to somebody who needs an XL. Google has a [page on variants](https://developers.google.com/search/docs/appearance/structured-data/product-variants) with full examples.

## Test, then wait

1. Paste one product address into the [Rich Results Test](https://search.google.com/test/rich-results).
2. Fix the errors. Then read the warnings: they are suggestions for a richer result.
3. In Search Console look at **Merchant listings** and **Product snippets** after a week.

Google decides when to show the extras, so a valid block is a ticket and not a promise. The full list of fields is in its [merchant listing guide](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing).
