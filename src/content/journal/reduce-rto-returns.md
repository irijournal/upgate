---
title: 'RTO: how to get fewer parcels that come back undelivered'
seoTitle: 'How to Reduce RTO in E-commerce: COD, Address, Speed'
description: 'Each parcel that returns costs you twice. Where RTO comes from, seven things that lower it, and a query that shows your worst PIN codes and products.'
date: 2026-12-23
topic: 'online-store'
tags: ['cod', 'shipping', 'rto']
service: 'ecommerce-online-stores'
faqs:
  - q: 'What does RTO mean in e-commerce?'
    a: 'Return to origin: the courier could not deliver, or the buyer refused, so the parcel comes back to you. You pay for both trips and the stock is missing meanwhile.'
  - q: 'What is a normal RTO rate?'
    a: 'It differs a lot by category, city and share of COD, so somebody else''s number won''t help you much. Measure your own per month and try to beat that.'
---

A parcel goes to Gorakhpur, waits three days, and comes back. You have paid the courier twice, the kurta is creased, and the size was out of stock all week for someone who wanted it.

Return to origin has four main causes, and only one of them is a bad customer.

| Cause | What it looks like |
|---|---|
| Changed mind | COD, ordered at 1 am, delivered after eight days |
| Can't be found | "Near temple, main road" and a wrong digit in the phone number |
| Courier didn't try | "Customer not available", though they were home |
| Never meant it | Same number, five orders, five refusals |

## Seven things that work

1. **Confirm COD orders** before packing. One WhatsApp with two buttons: "Yes, send it" and "Cancel".
2. **Check the PIN code** at the start of the checkout.
3. **Ask for a landmark** in its own box, and for a second phone number as an option.
4. **Ship the same day.** The feeling that made them buy has a short life.
5. **Tell them it is coming.** "Out for delivery today. Amount to keep ready: ₹749."
6. **Act on failed attempts the same day.** Couriers send you a list called NDR. Call before lunch, and rebook.
7. **Reward paying online**, for all or for part of the order.

## Look at your own numbers

Export orders to a table and ask two questions. This runs in SQLite as it is:

```sql
-- sqlite
CREATE TABLE orders (id INTEGER, pin TEXT, sku TEXT, cod INTEGER, status TEXT);
INSERT INTO orders VALUES (1,'273001','KRT-M',1,'rto'),(2,'273001','KRT-L',1,'delivered'),(3,'411038','KRT-M',0,'delivered');

SELECT pin,
       COUNT(*) AS cod_orders,
       ROUND(100.0 * SUM(status = 'rto') / COUNT(*), 1) AS rto_percent
FROM orders
WHERE cod = 1
GROUP BY pin
HAVING COUNT(*) >= 1      -- use 20 on real data
ORDER BY rto_percent DESC;
```

Change `pin` to `sku` and run it again. If one product comes back twice as often as the others, the customer isn't the problem. The [photo or the size chart](/journal/product-page-checklist/) is.

## A word about blocking people

Blocking a phone number after three refusals is fair. Blocking a whole district because of twenty orders is lazy: you lose the honest buyers there, and they talk. Switch COD off for that area first and keep online payment open.

Change one thing per month and write down the rate. Confirming COD orders is the place to start, since it needs no software at all.
