---
order: 1
title: Clinic appointment booking & reminders
sector: Healthcare
sticker: stethoscope
demo: bookings
timeline: 6–8 weeks
summary: Online booking for a multi-doctor clinic, with WhatsApp reminders, a front-desk dashboard and far fewer no-shows.
seoTitle: Clinic Appointment Booking System with WhatsApp Reminders
seoDescription: "How we design and build a clinic appointment booking system: online slots, WhatsApp reminders, front-desk dashboard, reports, data model and API. A detailed sample project with a live demo."
problem: Patients call during the busiest hours, the receptionist juggles a paper diary and WhatsApp, double bookings happen, and no-shows leave doctors idle. Nobody can see which doctor is booked out next week.
outcomes:
  - Patients book a genuinely free slot in under a minute, from the website or a WhatsApp link
  - Automatic WhatsApp and SMS reminders the day before and two hours before
  - One live calendar for every doctor and room, so double bookings cannot happen
  - A front-desk view for walk-ins, cancellations and the waitlist
  - "Daily and weekly reports: bookings, no-shows, busiest hours, revenue by doctor"
features:
  - title: Slot engine
    text: Each doctor sets working hours, breaks, leave and slot length. The engine only offers slots that are really free, across rooms and equipment.
  - title: Holds, then confirmations
    text: A slot is held for five minutes while the patient confirms, so two people never take the same time.
  - title: Reminders that cut no-shows
    text: WhatsApp templates with one-tap confirm, reschedule or cancel. Cancelled slots go straight to the waitlist.
  - title: Front desk on a tablet
    text: Today’s queue, check-in, walk-ins and quick rebooking, in one screen.
  - title: Light patient records
    text: Visit history and notes behind role-based access. No clinical details ever go into a reminder.
  - title: Optional prepayment
    text: Prepaid consultations through Razorpay, with refunds that follow your cancellation rules.
stack:
  - TypeScript
  - Node.js (Fastify)
  - PostgreSQL
  - Redis
  - WhatsApp Business API
  - Razorpay
  - Astro front end
  - Managed cloud hosting
architecture:
  - layer: People
    items:
      - Patients (web, WhatsApp)
      - Front desk (tablet)
      - Doctors (phone)
      - Owner (reports)
  - layer: Apps
    items:
      - Booking site
      - Front-desk dashboard
      - Admin settings
  - layer: API
    items:
      - Auth & roles
      - Slot engine
      - Bookings
      - Notifications
      - Payments
  - layer: Data
    items:
      - "PostgreSQL: schedules, bookings"
      - "Redis: slot holds, job queue"
      - Encrypted nightly backups
  - layer: Integrations
    items:
      - WhatsApp Business API
      - SMS gateway
      - Razorpay
      - Google Calendar sync
data:
  - table: doctors
    fields: id, name, speciality, slot_minutes, rooms[]
  - table: schedules
    fields: doctor_id, weekday, starts_at, ends_at, breaks[]
  - table: appointments
    fields: id, patient_id, doctor_id, starts_at, status, source, paid
  - table: patients
    fields: id, name, phone, whatsapp_consent, created_at
  - table: reminders
    fields: appointment_id, channel, send_at, status
api:
  - method: GET
    path: /v1/slots?doctor=…&date=…
    text: Free slots for a doctor and day
  - method: POST
    path: /v1/holds
    text: Hold a slot for five minutes
  - method: POST
    path: /v1/appointments
    text: Confirm a booking from a hold
  - method: PATCH
    path: /v1/appointments/:id
    text: Reschedule, cancel or check in
  - method: POST
    path: /v1/webhooks/whatsapp
    text: "Replies to reminders: confirm or cancel"
  - method: GET
    path: /v1/reports/daily
    text: Bookings, no-shows and revenue
security:
  - Role-based access for front desk, doctors and the owner
  - Patient data encrypted in transit and at rest
  - Reminders carry only a first name and a time, never clinical details
  - An audit log of every change to an appointment
  - Daily backups, with a restore we actually test
plan:
  - when: Week 1
    what: Workshops with the front desk; booking rules written down and agreed
  - when: Weeks 2–3
    what: Slot engine, database and API, with automated tests
  - when: Weeks 4–5
    what: Booking site and front-desk dashboard
  - when: Week 6
    what: WhatsApp templates approved; reminders switched on
  - when: Weeks 7–8
    what: Pilot with one doctor, then everyone; training and handover
faqs:
  - q: Can patients book on WhatsApp?
    a: Yes. Reminders and a booking link go out on WhatsApp, and replies such as “confirm” or “cancel” update the calendar. A full WhatsApp chat flow can be added later.
  - q: Does it work for several branches?
    a: Yes. Branches, rooms and doctors are kept separate, with one owner dashboard across all of them.
  - q: Who owns the data?
    a: You do. The database and hosting live in your own account, and you can export everything at any time.
---
