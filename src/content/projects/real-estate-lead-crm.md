---
order: 3
title: Real estate lead CRM
sector: Real estate
sticker: key
demo: kanban
timeline: 6–8 weeks
summary: Leads from the website, property portals and ads land in one pipeline, get assigned in seconds and never go cold.
seoTitle: Real Estate Lead Management CRM (Custom Build)
seoDescription: "How we build a real estate lead CRM: lead capture from website, portals and Meta ads, auto-assignment, pipeline, site visits, WhatsApp follow-ups and reports. A detailed sample project with a live demo."
problem: Leads arrive from five places, sit in someone’s inbox and get a call two days later. The owner cannot see which campaign brought real buyers, or who is following up.
outcomes:
  - Every lead captured automatically from site forms, portals and Meta lead ads
  - Round-robin assignment with a five-minute first-call target
  - A pipeline from new lead to booking, with the next action always clear
  - Site visits booked in slots, confirmed on WhatsApp with directions
  - Reports from lead source to booking, including cost per site visit
features:
  - title: Lead capture
    text: Website forms, portal enquiry emails (parsed automatically) and Meta lead ads, de-duplicated by phone number.
  - title: Smart assignment
    text: Round-robin by project and language, with a visible timer for the first call and automatic reassignment if it lapses.
  - title: Pipeline
    text: Clear stages, each with a required next action and a due date.
  - title: Site visits
    text: Slots per project, WhatsApp confirmations, a location pin and a reminder on the day.
  - title: Follow-ups
    text: Reminders, call notes and outcome codes, so nothing depends on memory.
  - title: Reports
    text: Source to booking, response times and team performance, by week and by project.
stack:
  - TypeScript
  - Node.js
  - PostgreSQL
  - React dashboard
  - WhatsApp Business API
  - Meta Lead Ads webhooks
  - Email parsing (IMAP)
  - Managed hosting
architecture:
  - layer: People
    items:
      - Buyers
      - Sales team (mobile)
      - Managers
      - Owner
  - layer: Apps
    items:
      - Pipeline board
      - Mobile lead view
      - Reports
  - layer: API
    items:
      - Lead intake
      - Assignment
      - Pipeline
      - Visits
      - Notifications
  - layer: Data
    items:
      - PostgreSQL
      - Intake queue
      - "Search index: phone, name"
  - layer: Integrations
    items:
      - Website forms
      - Portal emails
      - Meta Lead Ads
      - WhatsApp
      - Google Calendar
data:
  - table: leads
    fields: id, name, phone, source, project, budget, stage, owner_id, created_at
  - table: activities
    fields: lead_id, type, note, outcome, at
  - table: visits
    fields: lead_id, project, slot, status
  - table: users
    fields: id, name, role, languages[], active
  - table: sources
    fields: id, name, campaign, monthly_cost
api:
  - method: POST
    path: /v1/leads
    text: Create a lead, or merge it with an existing one
  - method: POST
    path: /v1/leads/:id/assign
    text: Assign or reassign
  - method: PATCH
    path: /v1/leads/:id/stage
    text: Move to a stage, with a reason
  - method: POST
    path: /v1/visits
    text: Book a site visit
  - method: POST
    path: /v1/webhooks/meta
    text: Meta lead ads intake
  - method: GET
    path: /v1/reports/funnel
    text: Source-to-booking funnel
security:
  - Phone numbers masked for junior roles; managers see everything
  - Every change to a lead is logged
  - Exports limited to owners
  - Two-factor sign-in for admins
  - WhatsApp consent recorded per lead
plan:
  - when: Week 1
    what: Map lead sources, stages and team rules
  - when: Weeks 2–3
    what: Intake, de-duplication and assignment
  - when: Weeks 4–5
    what: Pipeline board and mobile lead view
  - when: Week 6
    what: Site visits and WhatsApp messages
  - when: Weeks 7–8
    what: Reports, training and go-live
faqs:
  - q: Can it replace our Excel sheet?
    a: Yes. We import your existing leads and their history before go-live.
  - q: Does it work on phones?
    a: Yes. The sales team gets a mobile view with click-to-call and WhatsApp buttons.
  - q: Can we change the stages?
    a: Yes. Stages and required fields are settings the owner can change.
---
