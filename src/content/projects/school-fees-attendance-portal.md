---
order: 5
title: School fees, attendance & results portal
sector: Education
sticker: grad-cap
demo: school
timeline: 8–12 weeks
summary: Attendance in two taps, online fees with automatic reminders, and one parent login for results and notices.
seoTitle: "School Management Portal: Fees, Attendance & Results"
seoDescription: "How we build a school portal: mobile attendance, online fee collection with reminders, dues dashboard, report cards and a parent app, with data model and API. A detailed sample project with a live demo."
problem: Teachers take attendance on paper, the office chases fees with phone calls, and parents hear about results and holidays through forwarded WhatsApp messages.
outcomes:
  - Attendance on a phone in a minute, with parents told about absences
  - Online fees with instant receipts and polite automatic reminders
  - A dues dashboard for the office, class by class
  - Results and report cards published securely
  - Notices and homework sent to the right class, not the whole school
features:
  - title: Attendance
    text: Class lists on teachers’ phones; absence alerts to parents by SMS or WhatsApp.
  - title: Fees
    text: Fee plans, instalments, concessions and late fees; UPI and net banking through a gateway; automatic receipts.
  - title: Dues & reminders
    text: Who owes what, and a gentle reminder sequence before anyone has to call.
  - title: Results
    text: Marks entry, grading rules and PDF report cards.
  - title: Parent portal
    text: Attendance, fees, results and notices, with one login per family.
  - title: Admin
    text: Classes, sections, staff roles and academic years.
stack:
  - TypeScript
  - Node.js
  - PostgreSQL
  - React (teachers & office)
  - PWA parent app
  - Razorpay / PayU
  - SMS & WhatsApp
  - PDF generation
architecture:
  - layer: People
    items:
      - Parents
      - Teachers
      - Office
      - Principal
  - layer: Apps
    items:
      - Parent portal (PWA)
      - Teacher app
      - Office dashboard
  - layer: API
    items:
      - Students & classes
      - Attendance
      - Fees & receipts
      - Results
      - Notices
  - layer: Data
    items:
      - PostgreSQL
      - "Object storage: PDFs"
      - "Job queue: reminders"
  - layer: Integrations
    items:
      - Payment gateway
      - SMS & WhatsApp
      - Email
data:
  - table: students
    fields: id, name, class_id, section, guardian_id, admission_no
  - table: attendance
    fields: student_id, date, status, marked_by
  - table: fee_plans
    fields: id, class_id, heads[], instalments[]
  - table: invoices
    fields: id, student_id, due_date, amount, status
  - table: payments
    fields: invoice_id, method, amount, receipt_no
  - table: results
    fields: student_id, exam_id, subject, marks, grade
api:
  - method: GET
    path: /v1/classes/:id/students
    text: Class list for a teacher
  - method: POST
    path: /v1/attendance
    text: Mark a class for a date
  - method: GET
    path: /v1/families/:id/dues
    text: What a family owes
  - method: POST
    path: /v1/payments/checkout
    text: Start a fee payment
  - method: POST
    path: /v1/webhooks/payments
    text: Payment confirmations from the gateway
  - method: POST
    path: /v1/results/publish
    text: Publish an exam’s results
security:
  - Parents see only their own children
  - Teachers see only their own classes
  - Receipts issued only after the gateway confirms payment
  - Report cards behind a login; shared links expire
  - Hosting in an Indian region when the school requires it
plan:
  - when: Weeks 1–2
    what: Import students, classes and fee plans
  - when: Weeks 3–5
    what: Attendance, fees and payments
  - when: Weeks 6–8
    what: Results and report cards
  - when: Weeks 9–10
    what: Parent portal and notices
  - when: Weeks 11–12
    what: Pilot with two classes, then the whole school
faqs:
  - q: Can we import from Excel?
    a: Yes. Students, guardians and fee plans import from spreadsheets.
  - q: Do parents need to install anything?
    a: No. It is a web app they can add to their home screen.
  - q: Can it handle concessions and sibling discounts?
    a: Yes, as rules on fee plans, so the office never calculates them by hand.
---
