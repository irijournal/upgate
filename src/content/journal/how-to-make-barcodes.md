---
title: 'How to make barcodes for your products, for free or for the big shops'
seoTitle: 'How to Make Barcodes for Products in India'
description: 'Do you need an official barcode or your own? How to print labels with Excel and a cheap scanner, when GS1 is necessary, and seven typical mistakes.'
date: 2026-12-31
topic: 'software'
tags: ['barcode', 'stock', 'billing']
service: 'web-apps-saas'
faqs:
  - q: 'Can I make barcodes for free?'
    a: 'For your own shop, yes. Invent a number for each product and print it as Code 128. Nobody has to approve it, because only your till has to understand it.'
  - q: 'When do I need a GS1 barcode?'
    a: 'When other shops, supermarkets or marketplaces should scan your product. Then the number has to be unique in the world, and GS1 India gives it out.'
---

Beep. You love this sound. No typing, no "how much was the blue one again?", no queue.

There are two sorts of barcode, and most people buy the wrong one first.

## Your own or official?

| | Your own code | GS1 (EAN-13) |
|---|---|---|
| For | Your own till and stock | Other shops, supermarkets, marketplaces |
| Number | You invent it | Assigned to you |
| Costs | Paper | Registration and yearly renewal |
| Known as | Code 128 | The 13 digit one, in India often starting with 890 |

Some marketplaces let small brands sell without a GS1 number if they apply for an exemption. Ask there first, then pay.

## Your own in an afternoon

**1. Make a list.** One line per version. A shirt in three sizes is three products.

```text
Code      Product             Size   Price
SH1001    Shirt, white        M      ₹799
SH1002    Shirt, white        L      ₹799
SH2001    Shirt, blue check   M      ₹899
```

**2. Keep the code short.** Letters for the type, then a number. No meaning beyond that, no price in the code. Prices change, codes don't.

**3. Print.** Billing programs do that by themselves. Otherwise use a barcode font or a free label tool and print on sticker sheets.

**4. Buy a scanner.** The simple ones with a cable type the number as if you had a very fast finger. Try it in Excel: scan, and the number appears in the cell.

## Seven mistakes

1. Too small. Under three centimetres wide it gets difficult.
2. No white space left and right. The scanner needs it to find the beginning.
3. Shiny foil over it.
4. Around the curve of a bottle. Turn it so that the lines stand like a ladder.
5. Red on white. Scanners see red as white. Use black.
6. Two codes on one product.
7. A thousand printed without scanning one.

## Barcode or QR?

A barcode carries a number, and the till knows the rest. A QR code can carry a web address and is for people with phones. On the box you might want both: the barcode on the back for the till, the [QR code](/journal/static-or-dynamic-qr-code/) on the side for care instructions.

## What it's really about

The beep isn't the benefit. The benefit is that after each sale the stock is right. For that, till and stock have to be friends. That's [billing and inventory software](/services/billing-inventory-software/), and you can see one [at work here](/projects/ecommerce-inventory-order-management/). Still counting by hand? Start with [a stock register](/journal/stock-register-format/).
