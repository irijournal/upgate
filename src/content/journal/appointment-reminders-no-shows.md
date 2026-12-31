---
title: 'Appointment reminders that cut no-shows'
seoTitle: 'Appointment Reminder Messages That Cut No-Shows'
description: 'Trials with 6,615 patients: 68 of 100 came without a reminder, 79 with a message. When to send, what to write, what a clinic must not say, and the query.'
date: 2026-12-23
topic: 'ai-whatsapp'
tags: ['reminders', 'appointments', 'whatsapp']
service: 'ai-assistants-automation'
faqs:
  - q: 'How many reminders should I send?'
    a: 'Two are enough for most: one the day before with a way to change the time, one a few hours before with the address. A third makes people stop reading.'
  - q: 'Should I charge for no-shows?'
    a: 'A deposit works better than a penalty, because nobody has to chase money afterwards. Say it clearly while booking, and be generous the first time.'
---

An empty chair costs as much as a full one. The rent runs, the doctor waits, and somebody who wanted that slot was told "sorry, we're full".

People rarely mean harm. They forget, or something came up and calling felt awkward. Both can be solved with a message. Researchers looked at [eight trials with 6,615 patients](https://www.cochrane.org/evidence/CD007458_mobile-phone-messaging-reminders-attendance-healthcare-appointments): without a reminder about 68 of 100 came, with a text message about 79, with a phone call about 80. So the message does nearly the same as the call, at a fraction of the effort.

## When to send appointment reminders

| Moment | Purpose |
|---|---|
| At once | Confirm: date, time, place, how to change it |
| The day before, late morning | They can still change, and you can still fill the slot |
| Two to three hours before | Address, parking, what to bring |

Late morning isn't a detail. A reminder at 9 pm gets a cancellation at 9 pm, when nobody can fill the gap.

## Appointment reminder messages to copy

```text
Hello Mrs. Sen, your visit at Asha Clinic is tomorrow, Tuesday, at 10:20.
[I'm coming]   [Change the time]
```

```text
See you at 10:20 today. We're on the first floor above the State Bank, lift on the left: [map]. Please bring your earlier reports.
```

The button "Change the time" is the clever half. It feels like permission. Somebody who can move an appointment with one tap doesn't disappear.

**For clinics:** leave out the treatment, the department and the test. "Your visit" is enough. Phones lie on kitchen tables, and "your fertility appointment" isn't something for the whole family to read.

## Who needs a message now?

```sql
-- sqlite
CREATE TABLE visits (id INTEGER PRIMARY KEY, name TEXT, starts_at TEXT, status TEXT, reminded_at TEXT);
INSERT INTO visits (name, starts_at, status) VALUES
  ('Mrs. Sen', datetime('now', '+20 hours'), 'booked'),
  ('Mr. Das',  datetime('now', '+3 days'),   'booked');

SELECT id, name, starts_at FROM visits
WHERE status = 'booked'
  AND reminded_at IS NULL
  AND starts_at BETWEEN datetime('now') AND datetime('now', '+1 day');
```

Run it every ten minutes and write `reminded_at` *before* sending. If the program stops in the middle, one person gets no message. The other way round, one person gets forty.

## Fill the gap

Keep a short waiting list. When somebody cancels, offer the time to three people: "10:20 tomorrow has become free. First yes gets it." The software must give it to [exactly one of them](/journal/prevent-double-booking/).

## Measure

Write down two numbers a month: visits booked, visits missed. Without the figures from before, you will never know whether the reminders help or whether it was simply a better month.

You can cancel a booking and watch what happens to the slot in our [clinic demo](/projects/clinic-appointment-booking-system/).
