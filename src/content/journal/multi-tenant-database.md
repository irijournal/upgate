---
title: 'One app, many customers: how to keep their data apart'
seoTitle: 'Multi-Tenant Database Design: 3 Ways, with SQL Example'
description: 'In a SaaS product, one missing WHERE shows a customer someone else''s data. Three ways to separate tenants, and the PostgreSQL rule that guards each row.'
date: 2026-12-23
topic: 'software'
tags: ['saas', 'database', 'security']
service: 'web-apps-saas'
faqs:
  - q: 'Which multi-tenant model should a new SaaS choose?'
    a: 'Shared tables with a tenant id and row-level security. It is the cheapest to run and the easiest to update. Offer a separate database later to the few customers who need one.'
  - q: 'Can a big customer get their own database later?'
    a: 'Yes, if every table has the tenant id from the first day. Then exporting one customer is a simple filter.'
---

Fifty clinics use your software. All of them have patients, and all patients sit on your server. One day a developer writes a report and forgets half a line. Now clinic 12 can read the names of clinic 31's patients. No hacker was needed.

"Tenant" is the word for one customer company. Keeping tenants apart is the first promise of any SaaS product.

## Three ways

| | Separate databases | Separate schemas | Shared tables |
|---|---|---|---|
| Like | Separate houses | Flats in one building | Desks in one room |
| Separation | Strongest | Strong | Depends on your rules |
| Cost per customer | Highest | Medium | Lowest |
| Changing the structure | Once per customer | Once per customer | Once |
| Fits | Banks, hospitals, big contracts | A few dozen customers | Hundreds or thousands |

Nearly every young product should take the third, and build the wall between the desks properly.

## The wall

The weak version is trust: every developer adds `WHERE tenant_id = …` to every query, forever. PostgreSQL can do it for them. It's called row-level security:

```sql
-- postgres
CREATE TABLE invoices (
  id        serial PRIMARY KEY,
  tenant_id int NOT NULL,
  total     numeric(12,2) NOT NULL
);

ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices FORCE ROW LEVEL SECURITY;

CREATE POLICY own_rows ON invoices
  USING      (tenant_id = current_setting('app.tenant_id')::int)
  WITH CHECK (tenant_id = current_setting('app.tenant_id')::int);
```

At the start of each request your app says who is asking, and only inside that one transaction:

```sql
-- postgres
BEGIN;
SET LOCAL app.tenant_id = '12';
SELECT * FROM invoices;      -- clinic 12 only, even without a WHERE
COMMIT;
```

`WITH CHECK` stops the opposite mistake, which is saving a row into somebody else's account. One trap: a superuser ignores these rules, so your app must log in as an ordinary database user.

## Beyond the tables

Data leaks through side doors too. Put the tenant id into:

- file paths (`/12/reports/jan.pdf`), with a check before each download;
- cache keys, or clinic 31 gets the cached page of clinic 12;
- background jobs and exports;
- logs, so that you can answer "who saw this?".

## A test that runs every night

Create two pretend customers. Log in as the first and ask for everything the second one owns: each list, each file, each address with an id in it. The right answer is always "not found". Let a machine repeat it after every change.

In our [SaaS demo](/projects/saas-dashboard-subscription-billing/) you can press "One customer asks for another’s invoice" and watch the server refuse. Inside each account you'll still need [roles](/journal/roles-and-permissions/).
