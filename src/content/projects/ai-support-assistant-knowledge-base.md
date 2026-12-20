---
order: 7
title: AI support assistant with human handoff
sector: Customer support
sticker: robot
demo: chat
timeline: 4–6 weeks
summary: An assistant on the website and WhatsApp that answers from your own documents, books calls, and hands over to a person when it should.
seoTitle: AI Customer Support Chatbot Trained on Your Documents
seoDescription: How we build an AI support assistant that answers from your own documents with sources, hands over to a human, works on WhatsApp, and is tested before launch. A detailed sample project with a live demo.
problem: The support team answers the same twenty questions every day, customers wait hours for simple answers, and nobody knows what people actually ask.
outcomes:
  - Instant answers from your policies, FAQs and catalogue, with the source shown
  - A clean handoff to a person, with the whole conversation and a summary
  - Leads captured and calls booked, day or night
  - A weekly report of top questions and gaps in your content
  - "It never invents prices or policies: it answers only from approved content"
features:
  - title: Knowledge base
    text: Upload PDFs, pages and FAQs. Content is split, indexed and kept in sync when you edit it.
  - title: Grounded answers
    text: The assistant answers only from retrieved passages and shows where each answer came from.
  - title: Guardrails
    text: Topics it must not answer, tone rules, and clear triggers for handing over to a person.
  - title: Human handoff
    text: To WhatsApp, email or your helpdesk, with the conversation and a short summary attached.
  - title: Safe actions
    text: Look up an order, book a call or open a ticket through narrow, read-only tools.
  - title: Insights
    text: Question clusters, unanswered questions and satisfaction, every week.
stack:
  - TypeScript
  - Node.js
  - PostgreSQL + pgvector
  - Claude API (or another LLM)
  - WhatsApp Business API
  - Website chat widget
  - Evaluation test set
architecture:
  - layer: People
    items:
      - Customers (website, WhatsApp)
      - Support team
      - Content owner
  - layer: Apps
    items:
      - Chat widget
      - Support inbox
      - Knowledge admin
  - layer: API
    items:
      - Conversations
      - Retrieval
      - "Tools: orders, bookings"
      - Handoff
  - layer: Data
    items:
      - PostgreSQL + pgvector
      - Conversation logs (masked)
      - Evaluation set
  - layer: Integrations
    items:
      - LLM API
      - WhatsApp
      - Helpdesk or email
      - Calendar
data:
  - table: documents
    fields: id, title, source_url, updated_at, approved
  - table: chunks
    fields: document_id, text, embedding
  - table: conversations
    fields: id, channel, customer_ref, status, started_at
  - table: messages
    fields: conversation_id, role, text, sources[], at
  - table: handoffs
    fields: conversation_id, reason, assignee, resolved_at
api:
  - method: POST
    path: /v1/chat
    text: Send a message; get an answer with sources
  - method: POST
    path: /v1/documents
    text: Add or update knowledge
  - method: POST
    path: /v1/handoffs
    text: Hand a conversation to a person
  - method: POST
    path: /v1/webhooks/whatsapp
    text: Incoming WhatsApp messages
  - method: GET
    path: /v1/insights/questions
    text: Top and unanswered questions
security:
  - Answers only from approved documents, checked against a test set before every release
  - Personal details masked in logs and analytics
  - Tools run with the least access they need
  - Rate limits and abuse filters
  - A “talk to a person” option at every step
plan:
  - when: Week 1
    what: Collect and clean content; write the test questions
  - when: Week 2
    what: Retrieval and answers with sources
  - when: Week 3
    what: Website widget and human handoff
  - when: Week 4
    what: WhatsApp and safe actions
  - when: Weeks 5–6
    what: Evaluation, tuning and a launch with a person in the loop
faqs:
  - q: Will it make things up?
    a: It answers from your approved content, says when it does not know, and offers a person instead. We test it on real questions before launch.
  - q: Can it answer in Hindi?
    a: Yes. It can reply in the customer’s language while using the same knowledge base.
  - q: Who can see the conversations?
    a: Your team, in your own database. Personal details are masked in analytics.
---
