---
order: 6
title: "SaaS foundation: teams, billing & dashboard"
sector: SaaS
sticker: bar-chart
demo: metrics
timeline: 10–14 weeks
summary: "A multi-tenant SaaS foundation: team accounts, roles, subscription and usage billing, and a dashboard customers actually open."
seoTitle: "SaaS Development: Multi-tenant Dashboard & Subscription Billing"
seoDescription: "How we build a SaaS foundation: multi-tenant workspaces, roles, Stripe or Razorpay subscriptions, usage billing, customer dashboard, admin console, data model and API. A detailed sample project with a live demo."
problem: A founder has a working prototype but no proper accounts, teams or billing. Every new customer means manual setup, and invoices are made by hand at month end.
outcomes:
  - Self-serve sign-up, team invites and roles
  - Plans, trials, upgrades and usage-based billing that run themselves
  - A customer dashboard with the numbers they care about
  - An admin console so support never needs a developer
  - Tenant data kept apart by the database itself, with audit logs
features:
  - title: Multi-tenancy
    text: Every row belongs to a workspace, and PostgreSQL row-level security keeps tenants apart even if a query is wrong.
  - title: Auth & teams
    text: Email or Google sign-in, invites and roles, ready for SSO later.
  - title: Billing
    text: "Stripe or Razorpay subscriptions: trials, proration, metered usage and GST or VAT invoices."
  - title: Customer dashboard
    text: Charts on usage and outcomes, with CSV export.
  - title: Admin console
    text: Plan changes, refunds, feature flags and support access with the customer’s consent.
  - title: Developer API
    text: Scoped API keys, rate limits and signed webhooks.
stack:
  - TypeScript
  - Next.js
  - Node.js
  - PostgreSQL (row-level security)
  - Stripe Billing / Razorpay Subscriptions
  - Event store for analytics
  - OpenTelemetry
  - CI/CD with preview environments
architecture:
  - layer: People
    items:
      - Customer teams
      - Your support team
      - Your developers
  - layer: Apps
    items:
      - Marketing site
      - Product dashboard
      - Admin console
  - layer: API
    items:
      - Auth & workspaces
      - Billing
      - Usage metering
      - Public API
      - Webhooks
  - layer: Data
    items:
      - PostgreSQL with RLS
      - Event store
      - Object storage
  - layer: Integrations
    items:
      - Stripe or Razorpay
      - Transactional email
      - Slack alerts
data:
  - table: workspaces
    fields: id, name, plan, trial_ends_at, status
  - table: members
    fields: workspace_id, user_id, role
  - table: subscriptions
    fields: workspace_id, provider_id, plan, status, renews_at
  - table: usage_events
    fields: workspace_id, metric, qty, at
  - table: invoices
    fields: workspace_id, number, amount, tax, status, pdf_url
  - table: api_keys
    fields: workspace_id, prefix, hash, scopes[], last_used_at
api:
  - method: POST
    path: /v1/workspaces
    text: Create a workspace
  - method: POST
    path: /v1/workspaces/:id/invites
    text: Invite a teammate
  - method: POST
    path: /v1/billing/checkout
    text: Start or change a subscription
  - method: POST
    path: /v1/usage
    text: Record metered usage
  - method: POST
    path: /v1/webhooks/billing
    text: Payment and subscription events
  - method: GET
    path: /v1/metrics?range=30d
    text: Dashboard metrics
security:
  - Row-level security per workspace, tested in CI
  - API keys hashed, scoped and rotatable
  - Two-factor sign-in for admins; SSO-ready
  - Audit log for every admin and billing action
  - Point-in-time recovery and uptime alerts
plan:
  - when: Weeks 1–2
    what: Product rules, plans and billing model agreed
  - when: Weeks 3–5
    what: Auth, workspaces and roles
  - when: Weeks 6–8
    what: Billing and usage metering
  - when: Weeks 9–11
    what: Customer dashboard and admin console
  - when: Weeks 12–14
    what: Hardening, load tests and launch
faqs:
  - q: Stripe or Razorpay?
    a: Stripe for global customers; Razorpay for Indian cards, UPI and mandates. Some products use both, and the billing layer supports either.
  - q: Can you take over our prototype?
    a: Yes. We review it first and keep everything that is solid.
  - q: How do you handle scale?
    a: Proven pieces first (Postgres, queues, caching). We load test before launch and measure before we optimise.
---
