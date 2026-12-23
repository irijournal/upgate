---
title: 'Subscription billing: the states every SaaS has to handle'
seoTitle: 'Subscription Billing States for SaaS, Explained Simply'
description: 'Trial, active, past due, ending, expired: six states and the events between them. A small state machine to copy, plus the RBI rules on automatic payments.'
date: 2026-12-23
topic: 'software'
tags: ['subscriptions', 'billing', 'saas']
service: 'web-apps-saas'
faqs:
  - q: 'What happens when an automatic payment fails?'
    a: 'Keep the account open, try again after a few days, and tell the customer each time how to fix it. Most failures are expired cards or a low balance, not a decision to leave.'
  - q: 'Is an OTP needed for every subscription payment in India?'
    a: 'It is needed when the mandate is set up. Later debits up to ₹15,000 can go through without one, with a higher limit of ₹1 lakh for insurance, mutual funds and credit card bills.'
---

"Is this customer paid up?" sounds like a yes-or-no question. Build it as a yes-or-no column and you will be patching it for years. A subscription lives through states:

| State | Can they use it? | What they see |
|---|---|---|
| Trialing | Yes | "6 days left" |
| Active | Yes | Nothing. Leave them in peace |
| Past due | Yes, for some days | "Your payment didn't go through. Fix it" |
| Paused | Read only | "Paused until 1 March" |
| Ending | Yes, until the paid date | "Ends on 30 April. Changed your mind?" |
| Expired | Read only, export allowed | "Your data is safe until…" |

Between them there are events. Write the allowed ones down and refuse the rest:

```js
const next = {
  trialing: { paid: 'active', trial_over: 'expired', cancelled: 'expired' },
  active:   { payment_failed: 'past_due', cancelled: 'ending', paused: 'paused' },
  past_due: { paid: 'active', grace_over: 'expired', cancelled: 'expired' },
  paused:   { resumed: 'active', cancelled: 'expired' },
  ending:   { resumed: 'active', period_over: 'expired' },
  expired:  { paid: 'active' },
};

export const move = (state, event) => next[state]?.[event] ?? state;
```

An unknown event changes nothing. That matters, because [webhooks](/journal/webhooks-explained/) arrive twice and out of order.

## When a payment fails

Don't lock the door the same day. A calm schedule:

- **Day 0:** try again after some hours, send one message.
- **Day 3:** try again; "Your card ending 4242 was declined."
- **Day 7:** a personal note, with a UPI link as another way.
- **Day 14:** switch to read only. Keep the data at least 60 days.

## India's rules on automatic payments

RBI brought its rules together in the [E-mandate Framework of April 2026](https://rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13374). It covers cards, UPI and prepaid instruments. Extra authentication is needed when the mandate is created. Later debits up to ₹15,000 may run without it. Customers can change, pause or cancel a mandate whenever they like, so your software has to notice when they do. Your payment gateway handles most of this. Ask them which part is yours.

## The unglamorous list

1. **Upgrade in the middle of a month:** charge the difference for the days left, and show the sum.
2. **An invoice for every charge**, with GST and an unbroken number series.
3. **Cancel in the app.** One tap to start and a phone call to stop is a named [dark pattern](/journal/ecommerce-rules-india/).
4. **Price changes:** old customers keep the old plan until you tell them otherwise, in writing.

In our [SaaS billing demo](/projects/saas-dashboard-subscription-billing/) you can let a card stop working, or upgrade in the middle of a month, and see what the server does next.
