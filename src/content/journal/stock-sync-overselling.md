---
title: 'Overselling: why stock goes wrong, and the SQL that stops it'
seoTitle: 'How to Prevent Overselling: Stock Sync and SQL Example'
description: 'Two people buy the last piece in the same second. Why it happens, the one-line database rule that prevents it, and how to sync your shop and Amazon.'
date: 2026-12-23
topic: 'online-store'
tags: ['stock', 'sql', 'orders']
service: 'web-apps-saas'
faqs:
  - q: 'How often should stock sync between my website and marketplaces?'
    a: 'Your own database should be exact at every second. Marketplaces can follow every few minutes, with a safety stock of one or two pieces for fast sellers.'
  - q: 'Can I manage stock in Excel?'
    a: 'As long as one person sells in one place. With two channels or two people, the sheet is always a little wrong, and you find out from an angry customer.'
---

One saree left. Asha pays at 10:14:07, Beena at 10:14:07 as well. Your website asked "is there stock?" twice and got "yes" twice. Now you have one saree and two happy customers, for about an hour.

The mistake is in the order of steps: *look, then sell*. Between looking and selling, the world changes. The cure is to do both in one step and let the database be the judge.

```sql
-- sqlite
CREATE TABLE stock (sku TEXT PRIMARY KEY, qty INTEGER NOT NULL CHECK (qty >= 0));
INSERT INTO stock VALUES ('SAREE-BLUE', 1);

-- one step: take a piece only if there is one
UPDATE stock SET qty = qty - 1 WHERE sku = 'SAREE-BLUE' AND qty >= 1;
SELECT changes();   -- 1: it's yours
UPDATE stock SET qty = qty - 1 WHERE sku = 'SAREE-BLUE' AND qty >= 1;
SELECT changes();   -- 0: sold out, say so kindly
```

Asha gets a 1 and Beena a 0, even in the same millisecond. The `CHECK` is a second lock: if somebody writes careless code next year, the database still refuses to go below zero.

## Hold it while they pay

Payment takes minutes. Take the piece out of stock when the payment *starts*, note the time, and give it back if nothing arrives in fifteen minutes:

```sql
-- sqlite
CREATE TABLE holds (order_id INTEGER PRIMARY KEY, sku TEXT, until TEXT);
INSERT INTO holds VALUES (1042, 'SAREE-BLUE', datetime('now', '+15 minutes'));

SELECT order_id, sku FROM holds WHERE until < datetime('now');   -- give these back every minute
```

If the money arrives after the hold has run out and the piece is gone, refund at once and write a real apology. It will happen a few times a year.

## Several shops, one truth

| Channel | Role |
|---|---|
| Your database | The truth |
| Website | Reads it live |
| Amazon, Flipkart, Instagram | Get a copy every few minutes |
| Shop counter | Must write to the same database |

The counter is where most syncs break. Someone sells a piece for cash at 6 pm and tells the computer at 9. A small billing screen or a barcode app fixes more than any clever connector.

For fast sellers, tell the marketplaces a little less than the truth. If four pieces are left, show them three. That one piece covers the minutes in which their copy is old, and it costs less than a cancelled order and a bad seller rating.

## Every change leaves a line

Don't only store "qty = 4". Store why: +10 bought, −1 order 1042, −1 broken, +1 returned. When the count is wrong, and one day it is, you can read back what happened.

Our [stock and order demo](/projects/ecommerce-inventory-order-management/) has a button called "Sell the last mug on three channels at once". Press it and see who gets the mug. The same idea stops [double bookings](/journal/prevent-double-booking/).
