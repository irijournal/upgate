---
title: 'Website hacked: what to do in the first hour'
seoTitle: 'Website Hacked? What to Do in the First Hour'
description: 'Don''t delete anything yet. A calm plan for the first sixty minutes: what to switch off, which passwords, what to save, whom to tell, and how to come back.'
date: 2026-12-23
topic: 'security'
tags: ['security', 'hacked', 'wordpress']
service: 'care-seo-growth'
faqs:
  - q: 'How do I know if my website was hacked?'
    a: 'Signs are strange pages in Google, redirects to other sites, new admin users, warnings from Chrome, or a letter from your host. Sometimes only visitors from Google are redirected, and you never see it yourself.'
  - q: 'Can I simply restore a backup?'
    a: 'Only together with closing the hole. If the old plugin or the stolen password is still there, they''ll be back within days.'
---

Take a breath. Somebody ran a program against ten thousand websites, and yours had a window open. It isn't personal. And the next hour matters more than the last one.

## Minutes 0 to 10: stop the damage

- **Don't delete anything.** You'll need the traces.
- Take screenshots of what you see, with the time.
- Put the site into maintenance mode at your host. If customers pay there, switch the shop off.

## Minutes 10 to 30: change the locks

From a *different* computer, because yours might be the leak:

1. the email account that receives the resets,
2. hosting and domain,
3. admin users of the website (delete the ones nobody knows),
4. database and FTP,
5. keys for payment, WhatsApp and newsletter services.

Then log everybody out, everywhere. New passwords don't help if the old session stays open. Switch on two-step login.

## Minutes 30 to 45: keep the evidence

Copy the whole site as it is now, files, database and server logs, and name the folder "infected". Then look at what changed:

```bash
# PHP files changed in the last ten days, oldest first
find . -name '*.php' -mtime -10 -printf '%TY-%Tm-%Td %TH:%TM  %p\n' | sort

# places where injected code likes to hide
grep -rnlE 'eval\s*\(\s*(base64_decode|gzinflate|str_rot13)' --include='*.php' .
```

The first strange date tells you which backup is still clean.

## Minutes 45 to 60: tell people

| Who | When |
|---|---|
| Your host | Now. They see things you can't |
| Payment provider | If there's a shop |
| CERT-In | Its [directions of 2022](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf) ask companies to report listed incidents within six hours of noticing them |
| Your customers | If their data may have been seen |

If personal data is involved, the data protection rules have duties of their own. [Our checklist](/journal/dpdp-act-website-checklist/) explains from when. For anything serious, call a lawyer on the same day.

Write to customers plainly: what happened, what was affected, what they should do, whom they can ask. People forgive a burglary. They don't forgive hearing about it from somebody else.

## The days after

1. Restore from a backup [older than the break-in](/journal/website-backup-321/).
2. Update everything, and remove plugins and themes you don't use.
3. Compare: no unknown users, no unknown scheduled tasks, no unknown files in the uploads folder.
4. Open *Security issues* in Search Console and ask for a review, so that the warning goes away. Then look for spam pages with `site:yourdomain.com` and let them end in a 404 or 410.
5. Watch the logs closely for two weeks.

## Most of it is dull

Nearly all of these stories begin with an old plugin, a password used twice, or an account of somebody who left long ago. Updates every week, one login per person, two-step login, [a backup that was tested](/journal/website-backup-321/). None of it is exciting. That's the idea.
