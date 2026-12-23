---
title: 'Static or dynamic website: what is the difference, and which one is faster?'
seoTitle: 'Static vs Dynamic Website: Which One Do You Need?'
description: 'A static page is printed once; a dynamic page is cooked to order. What that means for speed, safety, cost and editing, with a simple test.'
date: 2026-12-23
topic: 'planning'
tags: ['planning', 'speed', 'hosting']
service: 'website-design-development'
faqs:
  - q: 'Can a static website have a contact form or a payment button?'
    a: 'Yes. The form posts to a small service that emails you, and the payment button opens the gateway''s page. The website itself stays static.'
  - q: 'Is WordPress static or dynamic?'
    a: 'Dynamic. Every visit runs PHP and asks the database. A caching plugin stores finished pages, which makes it behave much more like a static site.'
---

A static page is made once, before anyone asks for it. A dynamic page is made fresh each time somebody does. Think of a printed menu and a dish cooked to order.

For the visitor both look the same. The difference shows in speed, safety and the bill.

| | Static | Dynamic |
|---|---|---|
| When is the page made? | When you publish | On every visit |
| Speed | Very fast, even on a cheap plan | Depends on server and database |
| What can be hacked? | Very little: there is no login on the site | Admin login, plugins, database |
| Sudden traffic | Shrugs | Needs planning |
| Can it know who you are? | No | Yes |

## The test

Go through your pages and ask one question of each: *does this look different for two people opening it at the same minute?*

- About, services, blog, menu, contact: no. Static.
- Cart, "my orders", fees due, slots still free: yes. Dynamic.

Most small business sites answer "no" everywhere. They run a database day and night to serve the same six pages.

## The mix that works

You don't have to pick one. Keep the pages static and make only the living part dynamic. A clinic's site can be printed once, while the box with free slots asks a small API:

```js
const box = document.querySelector('#slots');
fetch('/api/slots?day=2027-01-04')
  .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
  .then((free) => { box.textContent = free.length + ' slots free today'; })
  .catch(() => { box.textContent = 'Call us for today’s slots'; });
```

If the API is down, the page still stands and shows the phone number. Our [clinic booking demo](/projects/clinic-appointment-booking-system/) is built like this.

## The bill

A static site can sit on a free or very cheap plan for years. A dynamic one needs a server, a database, backups and a person who updates them. That person is the expensive part, and the part people forget to plan for.

## But how do I edit a static site?

With an editor, as you would anywhere. You change the text in a form, press save, and the site prints itself again in about a minute. The people reading it never notice.

So start static. Add a server on the day a page has to know who is looking at it. If you already know that day is coming, read [website or web app](/journal/website-or-web-app/) before anyone starts to build.
