---
title: 'UPI, cards and COD: a checkout that works in India'
seoTitle: 'UPI, Cards and COD: How to Set Up an Indian Checkout'
description: 'Most carts are lost on the last screen. The order of payment options, what changed for UPI in 2026, and COD rules that don''t punish honest buyers.'
date: 2026-12-23
topic: 'online-store'
tags: ['checkout', 'upi', 'cod']
service: 'ecommerce-online-stores'
faqs:
  - q: 'Do I need a business account to accept UPI on my website?'
    a: 'For automatic confirmation, yes: a payment gateway with a current account and KYC. A personal UPI QR works for a small stall, but someone has to match every payment by hand.'
  - q: 'Should I charge extra for COD?'
    a: 'Many shops do, and it is allowed if the fee is shown before the last step. A small discount for paying online usually works better and feels kinder.'
---

The buyer has chosen the size, found the PIN code, and now you ask them to create an account. This is where the cart dies.

## The shortest useful checkout

Phone, name, address, payment. That's all. Ask for email only if you send something useful there. Offer an account *after* the order: "Want to track it? Set a password."

Let the PIN code fill in the city and State. It saves typing and wrong addresses.

## The order of payment options

| On a phone | On a laptop |
|---|---|
| 1. UPI: buttons that open the app | 1. UPI: a QR code to scan |
| 2. Cards | 2. Cards |
| 3. COD, with its conditions | 3. Net banking |
| 4. Net banking, wallets, EMI | 4. COD |

## UPI has changed

The old way was a box: type your UPI ID, wait for a request, approve it. NPCI set 28 February 2026 for retiring that flow, with a few exceptions, and gateways have moved to opening the app directly on phones and showing a QR on larger screens. Razorpay has a [note for shops](https://razorpay.com/docs/announcements/upi-collect-migration/standard-integration). If your checkout still shows the box, the plugin is old. Update it, then place a real order of one rupee to test.

## COD without the pain

COD brings customers who don't trust you yet. It also brings parcels that come back. Some fences that honest buyers don't mind:

- a limit per order, for example no COD above a value you choose;
- one confirmation on WhatsApp or by OTP before packing;
- no COD in PIN codes where most parcels return;
- a small benefit for paying online.

More on this in [how to get fewer returns](/journal/reduce-rto-returns/).

## When a payment fails

This will happen every day, so design it.

```text
The payment didn't go through. No money has left your account, or it will come back on its own.
Your cart is safe.
[Try UPI again]   [Pay another way]   [Order with COD]
```

Never empty the cart after a failure. And never decide from the browser alone that somebody has paid: phones lose network at exactly that moment. Your server should wait for the gateway's own message, called a [webhook](/journal/webhooks-explained/).

## No surprises

Show shipping and fees on the product or cart page. A charge that appears on the last screen is called drip pricing, and it is on the government's list of [dark patterns](/journal/ecommerce-rules-india/). It is also the most common reason people give for leaving.

How the money travels from the customer to your bank, in Hinglish: [payment gateway kaise kaam karta hai](/journal/payment-gateway-kaise-kaam-karta-hai/).
