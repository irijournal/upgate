---
order: 4
title: Restaurant QR ordering & kitchen display
sector: Food & hospitality
sticker: plate
demo: kds
timeline: 5–7 weeks
summary: Guests order and pay from a QR code at the table; orders appear on the kitchen screen instantly, and the owner sees what sells.
seoTitle: Restaurant QR Ordering & Kitchen Display System (KDS)
seoDescription: "How we build QR table ordering with a real-time kitchen display: menu, live orders by station, UPI payments, split bills, reports, data model and API. A detailed sample project with a live demo."
problem: On busy nights, orders get lost between the table, the waiter’s notepad and the kitchen. Guests wait to order, then wait again to pay.
outcomes:
  - A QR menu with photos, add-ons and dietary tags
  - Orders reach the right kitchen station in real time
  - UPI or card payment at the table, with split bills
  - Mark an item sold out in one tap, everywhere
  - Item-level sales, prep times and table turnover
features:
  - title: QR menu
    text: One QR per table; a menu with photos, add-ons and veg or Jain tags, in English and Hindi.
  - title: Live kitchen display
    text: Orders by station (tandoor, curry, bar), coloured by waiting time, bumped when ready.
  - title: Waiter app
    text: Call-waiter requests, table status and manual orders from a phone.
  - title: Payments
    text: UPI and cards through Razorpay, split bills and tips.
  - title: Menu control
    text: Sold-out items, happy hours and scheduled menus.
  - title: Reports
    text: Bestsellers, prep times and table turnover by hour.
stack:
  - TypeScript
  - Node.js
  - WebSockets
  - PostgreSQL
  - Redis pub/sub
  - Razorpay
  - PWA for tablets
  - Thermal printer bridge
architecture:
  - layer: People
    items:
      - Guests (phone)
      - Kitchen (screens)
      - Waiters (phone)
      - Owner
  - layer: Apps
    items:
      - QR menu (PWA)
      - Kitchen display
      - Waiter app
      - Back office
  - layer: API
    items:
      - Menu
      - Orders
      - Tables
      - Payments
      - Realtime gateway
  - layer: Data
    items:
      - PostgreSQL
      - "Redis: live order streams"
      - Local print queue
  - layer: Integrations
    items:
      - Razorpay (UPI)
      - Thermal printers
      - POS export
data:
  - table: tables
    fields: id, area, qr_code, status
  - table: menu_items
    fields: id, name, station, price, tags[], available
  - table: orders
    fields: id, table_id, status, placed_at, paid
  - table: order_items
    fields: order_id, item_id, qty, notes, station, ready_at
  - table: payments
    fields: order_id, method, amount, status
api:
  - method: GET
    path: /v1/menu?table=…
    text: Menu for a table
  - method: POST
    path: /v1/orders
    text: Place an order from a table
  - method: WS
    path: /v1/stations/:id
    text: Live orders for a kitchen station
  - method: POST
    path: /v1/items/:id/ready
    text: Bump an item as ready
  - method: POST
    path: /v1/payments
    text: Start a UPI or card payment
  - method: PATCH
    path: /v1/menu/:id
    text: Mark sold out or change a price
security:
  - Table sessions close after payment
  - Rate limits on order placement
  - Kitchen screens locked to their station
  - Payments handled entirely by the gateway
  - Screens keep working briefly offline and sync when back
plan:
  - when: Week 1
    what: Menu, stations and the flow of a busy night
  - when: Weeks 2–3
    what: Menu and orders API, plus the realtime gateway
  - when: Week 4
    what: QR menu and payments
  - when: Week 5
    what: Kitchen display and waiter app
  - when: Weeks 6–7
    what: Pilot nights, tuning and staff training
faqs:
  - q: Do guests need to install an app?
    a: No. The menu opens in the phone’s browser from the QR code.
  - q: What if the internet drops?
    a: Kitchen screens keep the current queue and sync when the connection returns. A printer fallback can be added.
  - q: Will it work with our POS?
    a: We can export to most POS systems, or integrate through their API where one exists.
---
