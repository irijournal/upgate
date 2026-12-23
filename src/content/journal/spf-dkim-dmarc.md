---
title: 'SPF, DKIM and DMARC: why your quotations land in spam'
seoTitle: 'SPF, DKIM and DMARC Setup, with Records to Copy'
description: 'Three DNS lines prove that an email really comes from you. What each one does, records to copy, the right order, and how to check from your own Gmail.'
date: 2026-12-23
topic: 'security'
tags: ['email', 'dns', 'spam']
service: 'care-seo-growth'
faqs:
  - q: 'I only send a few emails a day. Do I need this?'
    a: 'Yes. Gmail asks every sender for SPF or DKIM, and bulk senders for all three. Quotations are exactly the kind of mail you can''t afford to lose.'
  - q: 'Can I have two SPF records?'
    a: 'No. Two records count as an error, and both stop working. Put all services into one line.'
---

You sent the quotation on Monday. On Friday the customer says "I never got it". It's in spam, between a prince and a lottery.

Email was invented without a signature. Anybody can write "from: accounts@yourcompany.com" on an envelope. So mailbox providers look for three lines in your DNS that prove it's you.

| Line | Says | Like |
|---|---|---|
| **SPF** | These servers may send for us | A list of authorised drivers |
| **DKIM** | This message is sealed and unchanged | A wax seal |
| **DMARC** | If neither fits, do this and tell us | Instructions for the guard |

## The records

An example for a company that sends through Google Workspace:

```text
Type   Name                 Value
TXT    @                    v=spf1 include:_spf.google.com ~all
TXT    google._domainkey    v=DKIM1; k=rsa; p=(long key from your mail provider)
TXT    _dmarc               v=DMARC1; p=none; rua=mailto:dmarc@example.com
```

With Zoho, Microsoft 365 or another provider the first two look different. Each has a help page with the exact text. If your shop system or newsletter tool also sends in your name, it needs its own `include:` in the same SPF line and its own DKIM key.

## The right order

1. **SPF and DKIM first.** Wait a day, then test.
2. **DMARC with `p=none`.** It changes nothing, it only sends you reports. Read them for some weeks. You'll find a forgotten tool that sends invoices for you.
3. **`p=quarantine`** when everything legitimate passes. Fakes go to spam.
4. **`p=reject`** when you're sure. Fakes don't arrive at all.

People jump to step 4 on the first evening and block their own invoices. Don't.

## Check

```bash
dig +short TXT example.com | grep spf1
dig +short TXT _dmarc.example.com
```

Or without a terminal: send yourself a mail to a Gmail address, open it, three dots, **Show original**. At the top it should say PASS three times.

## What Gmail wants

From [Google's rules for senders](https://support.google.com/a/answer/81126):

- everybody: SPF or DKIM;
- about 5,000 mails a day to Gmail: SPF, DKIM and DMARC, and for marketing an unsubscribe link that works with one click;
- complaints below 0.1%, and never 0.3%.

The last one can't be repaired in the DNS. If people press "spam", you're writing to people who didn't ask.

## Domains that never send

An old domain without any mail is a gift for cheats. Lock it:

```text
TXT    @         v=spf1 -all
TXT    _dmarc    v=DMARC1; p=reject
```

Passing the three checks doesn't guarantee the inbox. It gets you past the guard. After that it counts what you write and to whom. But without them even the best quotation stands outside in the rain.

If you don't know where your DNS is managed, start with [who owns your website](/journal/who-owns-your-website/). It's the same login.
