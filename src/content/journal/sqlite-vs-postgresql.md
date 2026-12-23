---
title: 'SQLite or PostgreSQL: how far can the small one go?'
seoTitle: 'SQLite vs PostgreSQL: Which One Should You Choose?'
description: 'SQLite is a file, PostgreSQL is a server. What each does well, four settings that make SQLite ready for real work, and the signs that it''s time to move.'
date: 2026-12-23
topic: 'software'
tags: ['database', 'sql', 'planning']
service: 'web-apps-saas'
faqs:
  - q: 'Can SQLite be used for a live website?'
    a: 'Yes. The SQLite project itself says that sites with fewer than 100,000 hits a day should work fine. The limit is writing, since only one write happens at a time.'
  - q: 'Is it hard to move from SQLite to PostgreSQL later?'
    a: 'Moderate. Dates, booleans and loose types cause most of the work. Use STRICT tables from the start and keep SQL in one place, and it takes days, not weeks.'
---

SQLite is probably the most used database in the world. It's in your phone, your browser and your television. It is also the one developers apologise for: "we'll use a real database later". Often later never needs to come.

## The difference in one line

SQLite is a **file** that your program opens. PostgreSQL is a **server** that your program talks to. Everything else follows from that.

| | SQLite | PostgreSQL |
|---|---|---|
| Setup | None | Install, users, passwords, updates |
| Reading | Extremely fast, no network | Fast |
| Writing | One at a time | Many at once |
| Several app servers | No | Yes |
| Backup | Copy one file, properly | Dump or continuous archive |
| Extras | Full-text search, JSON | Row security, maps, vector search, much more |

## When the small one is right

A clinic with three doctors. A school's fee register. A booking page. An internal tool for twenty people. The project's own page on [when to use it](https://www.sqlite.org/whentouse.html) is refreshingly honest and worth five minutes.

Turn these on every time a connection opens:

```sql
-- sqlite
PRAGMA journal_mode = WAL;     -- people can read while someone writes
PRAGMA busy_timeout = 5000;    -- wait five seconds instead of failing at once
PRAGMA foreign_keys = ON;      -- off by default, sadly
PRAGMA synchronous = NORMAL;   -- safe together with WAL, and faster

CREATE TABLE payments (
  id INTEGER PRIMARY KEY,
  paise INTEGER NOT NULL CHECK (paise > 0),
  paid_at TEXT NOT NULL
) STRICT;
```

Without `STRICT`, SQLite will happily store the word "banana" in a number column. And notice `paise`: keep money in whole paise, never in decimals.

## Backup, but correctly

Don't copy the file while the app is writing to it. Let SQLite do it: `VACUUM INTO 'backup-2027-01-04.db';` gives you a clean copy. Then send it to another machine.

## Signs that it's time to move

1. You see "database is locked" even with the settings above.
2. You need a second app server, for safety or for load.
3. Several programs write at the same moment, all day.
4. You need rules per row, for example in a [product with many customers](/journal/multi-tenant-database/).

If you already know that one of these is coming within a year, begin with PostgreSQL. If not, begin small. You will spend the saved weekend on something customers can see.

By the way, the [systems in our lab](/projects/) run on SQLite inside your browser. Open one, break it, reload, and it is whole again.
