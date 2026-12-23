---
title: 'Website backup: the 3-2-1 rule and a script that runs at night'
seoTitle: 'Website Backup: The 3-2-1 Rule and a Nightly Script'
description: '"The host does backups" isn''t a plan. Three copies, two places, one far away. A tested script for files and database, and a ten-minute restore exercise.'
date: 2026-12-23
topic: 'security'
tags: ['backup', 'bash', 'security']
service: 'care-seo-growth'
faqs:
  - q: 'How often should I back up my website?'
    a: 'As often as you can bear to lose. A shop: every night, the database more often. A site that changes once a month: after each change.'
  - q: 'Doesn''t my hosting company already back up?'
    a: 'Often, but those copies sit in the same account. If the account is hacked, locked or not paid, they''re gone with it.'
---

Two kinds of people exist: those who have lost a website, and those who will. The first kind has a script.

## 3-2-1

- **3** copies of everything: the live one and two more,
- on **2** different systems,
- **1** of them somewhere else, under another login.

Add a fourth rule: one copy that can't be deleted with the password of the server. Whoever breaks in deletes the backups first.

## What belongs in it

| Part | Why people forget it |
|---|---|
| Database | Orders and texts are here, not in the files |
| Uploads | Photos of ten years |
| Configuration and secrets | Without them nothing starts. Keep them encrypted |
| The code | Usually safe in Git, check that it's really there |
| DNS records | A screenshot is enough |

## The script

For a site with an SQLite database. With PostgreSQL, replace the marked line by `pg_dump --format=custom --file="backups/db-$now.dump" shop`; with WordPress by `wp db export "backups/db-$now.sql"`.

```bash
#!/usr/bin/env bash
set -euo pipefail
cd /srv/shop
now=$(date +%F-%H%M)
mkdir -p backups

sqlite3 data/shop.db "VACUUM INTO 'backups/db-$now.sqlite'"   # <- the database
tar -czf "backups/files-$now.tar.gz" uploads
( cd backups && sha256sum ./*"$now"* > "sum-$now.txt" )

rclone copy backups faraway:shop-backups --max-age 2d         # <- the far-away copy
find backups -type f -mtime +14 -delete                       # <- keep two weeks here
```

`set -euo pipefail` matters: if one step fails, the script stops, and it never deletes old copies after a failed night. Start it at 3:15 with one line in `crontab -e`:

```text
15 3 * * * /srv/shop/backup.sh && curl -fsS https://example.com/backup-was-fine > /dev/null
```

The second half calls a monitoring address. If that call doesn't come for a day, the service writes to you. A backup that stops quietly is the most common kind.

## The exercise

A backup you've never restored is a hope. Once every three months, with tea:

1. Take the newest copy from the *far-away* place, not from the server.
2. Unpack it in an empty folder: `sha256sum -c sum-….txt` should say OK for each file.
3. Open the database and count: `SELECT count(*) FROM orders;`. Does it match?
4. Start the site from it on your laptop.
5. Write down how long it took. That's your real answer when somebody asks "how long would we be offline?"

## If you have no server at all

With Shopify, Wix or Instagram you can't run scripts, but you can export: products, customers and orders as a file, once a month, into a folder that belongs to you. Photos as well.

Personal data in a backup is still personal data. Encrypt the far-away copy, and delete it when its time has come. If the worst has already happened, go straight to [the first hour after a hack](/journal/hacked-website-first-hour/).
