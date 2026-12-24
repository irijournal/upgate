---
title: 'How to stop double bookings: the database rule that never forgets'
seoTitle: 'How to Prevent Double Booking: Rules and SQL Example'
description: 'Two patients, one 10:20 slot. Checking first and saving later isn''t enough. The overlap rule, a PostgreSQL constraint to copy, and the details around it.'
date: 2026-12-23
topic: 'software'
tags: ['booking', 'sql', 'appointments']
service: 'web-apps-saas'
faqs:
  - q: 'Can Google Calendar prevent double bookings?'
    a: 'Not by itself. It shows clashes but lets you save them. Booking tools built on it check for free time first, which is fine for one person with few appointments.'
  - q: 'How do I leave a gap between appointments?'
    a: 'Store the time the room or person is busy, including the cleaning or travel time, and show the customer only the part that concerns them.'
---

The receptionist writes 10:20 for Mrs. Sen. In the same minute Mr. Das books 10:20 on the website. Both have a confirmation. Now it's your problem, in front of a full waiting room.

Most systems check "is this slot free?" and then save. Between the check and the save there is a tiny gap, and on a Monday morning two people will fall into it.

## When do two bookings clash?

Two times overlap when each one starts before the other ends:

```text
new_start < old_end   AND   new_end > old_start
```

That single line covers every case: inside, around, half over. Note `<` and not `<=`: a booking that starts exactly when another ends is fine.

## Let the database say no

PostgreSQL can hold this rule itself. Then no code, old or new, can break it.

```sql
-- postgres
CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TABLE bookings (
  id        serial PRIMARY KEY,
  doctor_id int NOT NULL,
  patient   text NOT NULL,
  during    tstzrange NOT NULL,
  status    text NOT NULL DEFAULT 'booked',
  EXCLUDE USING gist (doctor_id WITH =, during WITH &&) WHERE (status <> 'cancelled')
);

INSERT INTO bookings (doctor_id, patient, during)
VALUES (7, 'Mrs. Sen', '[2027-01-04 10:20+05:30, 2027-01-04 10:40+05:30)');
```

Try to add Mr. Das at 10:30 with the same doctor and the database refuses. The round bracket at the end means "up to, but not including", so 10:40 stays free. A cancelled booking no longer blocks anyone.

If all your slots have fixed lengths, a unique index on doctor and start time does the same job, in any database.

## Say it kindly

The second person has done nothing wrong. Don't show "Error 23P01". Show:

```text
Someone took 10:20 a moment ago. Still free today: 10:40, 11:20, 12:00.
```

## The details that cause trouble

| Detail | Do this |
|---|---|
| Paying first | Hold the slot for ten minutes, then release it |
| Walk-ins | Reception uses the *same* system, not a paper diary |
| Doctor on leave | Leave is a booking too, made by the doctor |
| Time zones | Store with a zone, show in Indian time |
| Room and doctor both needed | One rule for each |

## Test it in one minute

Open the page on two phones, choose the same slot, press the buttons together. Exactly one should win. Our [clinic booking demo](/projects/clinic-appointment-booking-system/) has a button for this moment, "Two patients tap the same slot", and it runs right in your browser.

Full book but empty chairs? That is a different problem, and [reminders](/journal/appointment-reminders-no-shows/) solve most of it.

Don’t want to build it? See [our booking systems](/services/online-booking-system/).
