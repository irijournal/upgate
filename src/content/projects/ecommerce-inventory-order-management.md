---
order: 2
title: D2C store with one stock count & an order desk
sector: Retail / D2C
sticker: package
demo: orders
timeline: 8–10 weeks
summary: A fast storefront plus one stock count across the website, marketplaces and the shop counter, and an order desk that ships faster.
seoTitle: E-commerce Inventory & Order Management System (Multi-channel)
seoDescription: "How we build multi-channel inventory and order management for a D2C brand: one stock ledger, order desk, shipping labels, GST invoices, data model and API. A detailed sample project with a live demo."
problem: "Stock lives in three places: the store admin, a marketplace seller panel and an Excel sheet at the shop. Items oversell, refunds pile up, and packing slips are written by hand on busy days."
outcomes:
  - One stock count for every channel, updated within seconds
  - Orders from all channels in one queue, with packing slips and shipping labels
  - Low-stock alerts and purchase-order drafts, automatically
  - A GST invoice for every order, ready for the accountant
  - Daily sales, returns and margin by product
features:
  - title: Stock ledger
    text: Every unit in or out is a ledger entry with a reason, so stock is always explainable and never just “a number someone typed”.
  - title: Channel sync
    text: Website, marketplace and counter sales reduce the same stock. Webhooks are verified and retried until they succeed.
  - title: Order desk
    text: Pick lists, packing slips, label printing and courier booking, in one screen that works with a barcode scanner.
  - title: Returns
    text: Return requests, pickups, quality checks and refunds, with good stock put back automatically.
  - title: GST invoices
    text: Invoices with HSN codes and tax splits, numbered correctly per financial year.
  - title: Fast storefront
    text: Product pages that load in about a second on 4G and are built for search.
stack:
  - TypeScript
  - Next.js storefront
  - Node.js
  - PostgreSQL
  - Shopify Admin API
  - Razorpay
  - Shiprocket API
  - BullMQ background jobs
architecture:
  - layer: People
    items:
      - Shoppers
      - Packing team
      - Support
      - Owner & accountant
  - layer: Apps
    items:
      - Storefront
      - Order desk
      - Admin
  - layer: API
    items:
      - Catalogue
      - Stock ledger
      - Orders
      - Shipping
      - Invoices
  - layer: Data
    items:
      - PostgreSQL
      - Job queue
      - "Object storage: labels, invoices"
  - layer: Integrations
    items:
      - Shopify
      - Marketplace seller APIs
      - Razorpay
      - Shiprocket
data:
  - table: products
    fields: id, title, hsn_code, status
  - table: variants
    fields: id, product_id, sku, barcode, price, mrp
  - table: stock_moves
    fields: id, sku, qty, reason, channel, ref, created_at
  - table: orders
    fields: id, channel, customer_id, total, payment_status, fulfilment_status
  - table: shipments
    fields: order_id, courier, awb, label_url, status
api:
  - method: GET
    path: /v1/stock/:sku
    text: Live stock for a SKU across channels
  - method: POST
    path: /v1/orders
    text: Create an order from any channel (idempotent)
  - method: POST
    path: /v1/orders/:id/fulfil
    text: Pick, pack and book the courier
  - method: POST
    path: /v1/returns
    text: Open a return and schedule a pickup
  - method: POST
    path: /v1/webhooks/shopify
    text: Order and refund events
  - method: GET
    path: /v1/reports/sales
    text: Sales, returns and margins
security:
  - Webhooks verified by signature before anything is processed
  - "Idempotent order creation: retries never create duplicates"
  - Staff roles for packing, support and the owner
  - Card data never touches our servers; the gateway handles it
  - Alerts on failed syncs, plus daily backups
plan:
  - when: Week 1
    what: Audit of channels, SKUs and how stock moves today
  - when: Weeks 2–4
    what: Stock ledger, orders API and channel sync
  - when: Weeks 5–6
    what: Order desk, labels and courier booking
  - when: Weeks 7–8
    what: Storefront and GST invoices
  - when: Weeks 9–10
    what: Parallel run with the old process, data migration, go-live
faqs:
  - q: Do we have to leave Shopify?
    a: No. Shopify can stay as the checkout and admin; the system adds the stock ledger and order desk around it, or replaces parts later when it makes sense.
  - q: Which couriers does it support?
    a: Through Shiprocket, most Indian couriers. Direct courier integrations are possible where volume justifies them.
  - q: Can the packing team use phones?
    a: Yes. The order desk works on phones and with handheld barcode scanners.
---
