---
title: 'GST from 1 January 2027: longer numbers and two more e-invoices'
seoTitle: 'GST Changes From 1 January 2027, in Plain Words'
description: 'The e-invoice limit stays at ₹5 crore, but two kinds of invoices join and e-way bill numbers get 14 digits. What to check in your billing software.'
date: 2026-12-31
topic: 'trending'
tags: ['gst', 'billing', 'rules']
service: 'web-apps-saas'
faqs:
  - q: 'Does the e-invoice limit go down on 1 January 2027?'
    a: 'No. It stays at ₹5 crore of turnover. What changes is the kind of documents that firms above the limit have to register.'
  - q: 'Will old e-way bill numbers with 12 digits stop working?'
    a: 'Bills made before the change keep their number. Your software has to accept both, the old length and the new one.'
---

Nothing makes a small office go quiet like the words "GST change". This time the list is short. If your turnover is below ₹5 crore, you may be done in five minutes.

## What changes

1. **Two more e-invoices, only above ₹5 crore.** Firms that already make e-invoices now need the government's reference number (IRN) for two more things: invoices they write to themselves under reverse charge, and services they buy from abroad. It comes from a notification of 26 October 2026.
2. **E-way bill numbers get longer.** 14 digits instead of 12, for everybody who sends goods.

## What stays

- The ₹5 crore limit for e-invoicing.
- Your returns and their dates, as far as this change goes.
- Bills you have already made.

## Does it touch me?

| You are | What to do |
|---|---|
| A shop below ₹5 crore, no goods sent far | Nothing. Drink your tea |
| Below ₹5 crore, but you use e-way bills | Check that 14 digits fit everywhere |
| Above ₹5 crore, you pay for foreign software or ads | Ask your CA about IRNs for imported services |
| Above ₹5 crore, with reverse-charge purchases | The same question, today |

## The trap: 14 digits in Excel

Excel likes to turn long numbers into `2.31E+13`. If somebody then saves the file as CSV, the real number is gone. Format the column as **text** before you paste. It takes one click in December and saves a weekend in March.

Look at the other places where the number lives:

- the field in your billing or dispatch software,
- the box on the printed delivery challan,
- the form your transporter fills in,
- any script that checks for "exactly 12 digits".

That last one is the classic. Nobody remembers who wrote it, and on Friday evening it rejects every truck.

## Message to your software provider

```text
From 1 January 2027 e-way bill numbers have 14 digits instead of 12. Please confirm in writing that our version accepts and prints both. We also need IRNs for reverse-charge self-invoices and imported services, if they apply to us. When will the update be installed?
```

## Message to your CA

```text
Turnover last year: ₹... We pay for these services from abroad: ... We have reverse-charge purchases: yes/no. Do the January e-invoice changes apply to us, and from which invoice on?
```

You'll get a better answer than to "sir, any new rule?"

## If your billing is held together by tape

A change like this shows quickly whether your software is alive. If nobody answers the phone at the provider, plan the move now, in the quiet weeks. Our guide [from Excel to software](/journal/excel-to-software/) explains how to do it without losing a year of data, and here's what [a billing system made for you](/services/billing-inventory-software/) can include. Selling online? See the [GST invoice for an online store](/journal/gst-invoice-online-store/).

**Sources:** [ClearTax](https://www.cleartax.com/in/gst-e-invoicing-itc-changes-2027), [Taxguru, 28 questions](https://taxguru.in/goods-and-service-tax/gst-invoicing-rcm-invoices-1-january-2027-28-faqs.html), [ABM Tech on e-way bills](https://abmtech.in/blog/gst-e-invoice-e-way-bill-changes-january-2027). Checked on 31 December 2026. We build websites and software, we aren't tax advisers. Your CA has the last word.
