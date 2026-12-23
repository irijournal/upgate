---
title: 'WhatsApp template rejected? The usual reasons, and three that work'
seoTitle: 'WhatsApp Template Rejected? Reasons and Examples'
description: 'Meta checks every template before you can send it. Six reasons for a no, three examples written to pass, and the JSON for one with a tracking button.'
date: 2026-12-23
topic: 'ai-whatsapp'
tags: ['whatsapp', 'templates', 'api']
service: 'ai-assistants-automation'
faqs:
  - q: 'How long does WhatsApp template approval take?'
    a: 'Often minutes, sometimes up to a day. If it says "in review" for longer, wait before you send the same one again.'
  - q: 'Can I edit a template after it was approved?'
    a: 'Yes, and it is checked again. For a big change make a new template, so that the old one keeps working in the meantime.'
---

You wrote a perfectly friendly message. Meta said no, with one word as the reason. In most cases it isn't the meaning. It's the form.

## Six reasons for a no

| Reason | Example | Better |
|---|---|---|
| Broken braces | `{{1}` | `{{1}}` |
| Numbers out of order | `{{1}} … {{3}}` | `{{1}} … {{2}}` |
| Variable at the very start or end | `{{1}}, your order is ready` | `Hi {{1}}, your order is ready.` |
| Too many variables for the length | `{{1}} {{2}} {{3}} {{4}}` | Write the sentence, fill two gaps |
| `#`, `$` or `%` inside a variable | `{{order#}}` | `{{1}}` |
| Wrong category | An offer sent as *utility* | Call it *marketing* |

Meta explains them on its [review page](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-review/).

## The category question

*Utility* means: about something this person already did. Their order, their appointment, their bill. As soon as you add "and get 10% off your next one", it is *marketing*. One friendly extra sentence can change the category, and with it the price.

## Three written to pass

```text
UTILITY · order_shipped
Hi {{1}}, your order {{2}} left our shop today and should reach you by {{3}}. Reply here if something looks wrong.
```

```text
UTILITY · visit_tomorrow
Hello {{1}}, this is a reminder of your visit on {{2}} at {{3}}. Need another time? Tap below.
[Coming]  [Change time]
```

```text
MARKETING · diwali_open_house
Namaste {{1}}, our new block prints are here. We're open for visitors on {{2}}, chai included. Reply STOP and we won't write about offers again.
[See the prints]
```

Notice what they share: the reader knows who writes, why, and what to do next.

## As JSON

If your software creates templates, send a sample for each gap. Without samples many are turned down.

```json
{
  "name": "order_shipped",
  "language": "en",
  "category": "UTILITY",
  "components": [
    {
      "type": "BODY",
      "text": "Hi {{1}}, your order {{2}} left our shop today and should reach you by {{3}}. Reply here if something looks wrong.",
      "example": { "body_text": [["Kavya", "1042", "Thursday"]] }
    },
    {
      "type": "BUTTONS",
      "buttons": [
        { "type": "URL", "text": "Track order", "url": "https://example.com/track/{{1}}", "example": ["https://example.com/track/1042"] }
      ]
    }
  ]
}
```

## Approved isn't the finish

Meta watches how people react. If many block or report you, the quality rating falls, and a template can be paused. So send only to people who agreed, at decent hours, and make "stop" work on the first try.

One habit saves a lot of trouble: a version for each language, written by a person who speaks it. A Hindi template translated by a machine sounds like a bank. People block banks.

Not sure whether you need templates at all? Read [app or API](/journal/whatsapp-app-vs-api/) first.
