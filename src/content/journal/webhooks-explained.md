---
title: 'What is a webhook, and why does your payment status go missing?'
seoTitle: 'What Is a Webhook? Simple Explanation with Example'
description: 'A webhook is a doorbell: the other system tells you when something happened. How to verify it, answer it, and survive the same message arriving twice.'
date: 2026-12-23
topic: 'software'
tags: ['webhooks', 'payments', 'api']
service: 'web-apps-saas'
faqs:
  - q: 'What is the difference between an API and a webhook?'
    a: 'With an API you ask and get an answer. With a webhook the other side calls you when something happens. Most integrations use both.'
  - q: 'Why do I receive the same webhook twice?'
    a: 'If your server answers slowly or with an error, the sender tries again. That is normal, so store the event id and ignore one you have already handled.'
---

You are waiting for a parcel. You can walk to the gate every five minutes and look. Or there is a doorbell. A webhook is the doorbell.

When a customer pays, the payment company sends a message to an address on your server: order 1042, paid. You don't ask. They ring.

## Why orders get stuck in "pending"

Many websites mark an order as paid when the customer *returns* to the thank-you page. But the customer's train enters a tunnel, or they close the tab as soon as the money has left. The page never opens, and the order stays pending although it's paid. The webhook arrives anyway, because it goes from server to server.

## Is it really them?

Anyone can send a message to that address, so the sender signs it. You calculate the same signature with your shared secret and compare:

```js
import crypto from 'node:crypto';

export function isGenuine(rawBody, signature, secret) {
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  const a = Buffer.from(expected);
  const b = Buffer.from(String(signature));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
```

Use the *raw* text of the message. If your framework turns it into an object first and you turn it back, a single space can change and the signature won't match. This is the most common hour lost with webhooks.

## Twice is normal

Write the event's id into a table where it can exist only once. If it's already there, answer "OK" and do nothing:

```sql
-- sqlite
CREATE TABLE events (id TEXT PRIMARY KEY, seen_at TEXT DEFAULT CURRENT_TIMESTAMP);
INSERT INTO events (id) VALUES ('evt_81') ON CONFLICT DO NOTHING;
INSERT INTO events (id) VALUES ('evt_81') ON CONFLICT DO NOTHING;
SELECT COUNT(*) FROM events;   -- 1
```

## The four rules

1. **Check the signature** before reading anything else.
2. **Answer 200 within a few seconds**, then do the slow work: emails, invoices, stock.
3. **Expect the wrong order.** "Refunded" can arrive before "paid". Look at the status inside the message, not at the sequence.
4. **Have a plan B.** Once an hour, ask the payment company about orders that are still pending. A doorbell can break too.

## Where else you'll meet them

A new lead from an advert, a WhatsApp message, a courier's "delivered", a signed document. Whenever somebody says "it should update automatically", there is usually a webhook behind it, or one missing.

Before launch, make a test payment and close the tab at the worst moment. If the order still turns to paid, you can sleep. Our [school portal demo](/projects/school-fees-attendance-portal/) has a button for the other trouble, "The bank confirms one payment twice". More about the money side in our [checkout guide](/journal/upi-cod-checkout/).
