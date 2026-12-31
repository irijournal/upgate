---
title: 'GST invoice for an online store: what has to be on it'
seoTitle: 'GST Invoice for an Online Store: What Must Be on It'
description: 'Your store sends the invoice by itself, so it has to be right every time. The fields Rule 46 asks for, the tax split by State, and five setup mistakes.'
date: 2026-12-23
topic: 'online-store'
tags: ['gst', 'invoice', 'online store']
service: 'ecommerce-online-stores'
faqs:
  - q: 'Do I need GST registration to sell on my own website?'
    a: 'Sending taxable goods to another State usually needs registration whatever your turnover, with some exceptions such as certain handicrafts. Within one State the normal limits apply. Ask your CA before the first parcel leaves.'
  - q: 'Is an e-invoice the same as a PDF invoice?'
    a: 'No. An e-invoice is registered on the government portal and gets a number and a QR code. It applies to B2B invoices once turnover has crossed ₹5 crore in any year since 2017-18.'
---

In a shop you write the bill and see your own mistake. Online, the software writes five hundred of them, and the same mistake is on every one. Twenty minutes with your CA now saves a bad week in September.

We build stores, we aren't tax advisers. The official text is [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html), and here is what it means for your settings.

## What a GST invoice must show

- your name, address and GSTIN;
- a serial number, unique for the financial year, 16 characters at most;
- date;
- the buyer's name and address, and their GSTIN if they are registered;
- place of supply, with the name of the State when it is another State;
- HSN code, description and quantity;
- value, discount, taxable value;
- rate and amount of each tax on its own line;
- signature or digital signature, unless the invoice is issued electronically under the IT Act.

## CGST + SGST or IGST: which tax to charge

| Parcel goes | Charge |
|---|---|
| Within your State | CGST + SGST, half each |
| To another State | IGST |

For a consumer it depends on where the goods are *delivered*, not on where the buyer sits. A customer in Mumbai who sends a gift to Jaipur can catch your plugin out. Test that case.

## Five mistakes in store settings

1. **Old rates.** Since [22 September 2025](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc202594628401.pdf) most goods sit at 5% or 18%, and some at 40%. If your tax list still offers 12% and 28%, it is old.
2. **Numbers that jump.** The serial has to run on without gaps. Don't use the order number: failed orders leave holes.
3. **Short HSN codes.** Four digits if last year's turnover was up to ₹5 crore, six above that.
4. **Tax added at the end.** For consumers, show prices with GST included, and split it on the invoice.
5. **Refunds without a credit note.** Money back without the paper means you pay tax on a sale that didn't happen.

## What your software should do

Give the number at the moment of *shipping* or payment, never by hand. Save the PDF exactly as it was sent, so that a later change of your address doesn't rewrite last year's bills. And send your CA a monthly file with invoice number, State, HSN, taxable value and each tax, instead of 400 PDFs.

In our own [stock and order system](/projects/ecommerce-inventory-order-management/) the invoice is written from the order itself, so nobody types the same address twice. The page shows how it is built.
