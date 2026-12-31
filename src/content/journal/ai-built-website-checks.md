---
title: 'Built your website with AI? Ten checks before you share the link'
seoTitle: 'AI-Built Website? 10 Security Checks Before Launch'
description: 'Built a site or an app by chatting with an AI tool? Ten quick checks for open databases, leaked keys, missing HTTPS and forms that go nowhere.'
date: 2026-12-31
topic: 'trending'
tags: ['ai', 'security', 'checklist']
service: 'website-design-development'
faqs:
  - q: 'Is a website built with AI safe?'
    a: 'It can be, once somebody checks it. In a 2026 study of about 200 AI-built apps, 91 percent had at least one security hole. Most were simple things like missing access rules.'
  - q: 'What is the most common mistake in AI-built apps?'
    a: 'A database that anyone can read. The page looks private, but the data behind it has no lock. Test it from a private window without logging in.'
---

You told a chat window what you wanted, and forty minutes later there was a working booking app. It's a lovely feeling. It's also the exact moment to close the laptop, drink something, and come back as a stranger.

Early in 2026 researchers looked at about 200 apps made this way. In 91 percent they found at least one hole. The apps worked fine. That was the trouble: nothing looked broken.

## Ten checks, about an hour

1. **Open it in a private window.** Can you see anything that should need a login?
2. **Guess the admin address.** Try `/admin`, `/dashboard`, `/api/users`. You should be thrown out.
3. **Change the number.** If your order is at `/order/41`, open `/order/42`. If you can read somebody else's order, stop everything.
4. **Look for keys.** Right click, view source, search for "key", "secret" and "sk-". A secret in the page belongs to everyone now. Replace it, don't just delete it.
5. **Check the lock.** The address must start with https, also without www.
6. **Send every form once.** Where did the message go? Did anyone get it?
7. **Send the same form twenty times.** If nothing slows you down, a bot will do it twenty thousand times.
8. **Upload something silly.** A 40 MB photo, a text file named .jpg.
9. **Open it on an old phone** with one bar of signal.
10. **Ask who owns it.** Which account holds the code, the database, the domain? It should be yours.

## Let the AI check its own work

It's better at finding holes than at avoiding them. Paste this in the same chat:

```text
Act as a security tester for this project. Do not add features.
1. List every table or file that holds personal data.
2. For each one: who can read it, who can write it, and which rule in the code says so.
3. List every secret key and where it is stored.
4. Show me three requests a stranger could send that should fail, and prove that they fail.
```

If the answer to number two is "the page hides it", there's no rule. A hidden button isn't a lock.

## When to call a person

A page with your menu and your timings: check it yourself and go. As soon as it stores phone numbers, takes payments or has more than one kind of user, have someone read the [roles and permissions](/journal/roles-and-permissions/). That's an afternoon of work, and much nicer than the phone call you'd have to make otherwise.

More for launch day: [the full launch checklist](/journal/website-launch-checklist/) and our [free website audit](/audit/).

Checked on 31 December 2026. The study is a preprint, so other researchers hadn't reviewed it yet when it was quoted.

**Sources:** [KESQ, on risks of vibe-coded websites](https://kesq.com/stacker-cybersecurity-privacy/2026/12/21/why-your-vibe-coded-website-could-be-a-security-risk-and-how-to-build-with-safety-in-mind/), [Forbes, March 2026](https://www.forbes.com/sites/jodiecook/2026/03/20/vibe-coding-has-a-massive-security-problem/)
