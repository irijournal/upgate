# Connect the website to upgate.in@gmail.com

## The quick way: one click (already built in)
Until the script below is set up, a free service called FormSubmit emails every enquiry to upgate.in@gmail.com.
It needs one click, and again if the site ever moves to a new address:
- [ ] In the upgate.in@gmail.com inbox search `in:anywhere formsubmit` (this looks in Spam too).
- [ ] Open any mail with an **Activate Form** button and press it. If it is in Spam, press **Not spam** first.

Enquiries sent before the click are kept by FormSubmit and arrive after it. The service is slow on some days, so the form waits a minute and offers Gmail or the visitor's mail app meanwhile. For something faster that also keeps every enquiry in a sheet, use the script below.

# The full way: our own script (≈10 minutes)

One step at a time. Tick each box. Breaks are allowed. ☕

The backend is a small Google Apps Script that lives in the **upgate.in@gmail.com** Google account. Every form on the site sends its answers there. It saves them in a Google Sheet (your CRM), emails you, and emails the client a thank-you.

## 1 · Make the script (3 min)
- [ ] Log in to Google as **upgate.in@gmail.com**.
- [ ] Open <https://script.google.com> → **New project**. Name it `Upgate leads`.
- [ ] Delete the sample code. Paste everything from `backend/apps-script/Code.gs`. Press **Save** (💾).
- [ ] Gear icon (**Project Settings**) → tick **Show "appsscript.json"**. Open that file in the editor, replace it with `backend/apps-script/appsscript.json`, save.

## 2 · Run setup once (2 min)
- [ ] At the top, choose the function **`setup`** → **Run**.
- [ ] Google asks for permission → **Review permissions** → choose the Upgate account → *Advanced* → *Go to Upgate leads* → **Allow**. (It's your own script, so this is safe.)
- [ ] Open **Execution log**. You'll see two lines: the link to your new **Leads CRM sheet** and a **dashboard key**. Save both somewhere.

## 3 · Publish it as a web app (2 min)
- [ ] **Deploy** → **New deployment** → gear → **Web app**.
- [ ] *Execute as:* **Me** · *Who has access:* **Anyone** → **Deploy**.
- [ ] Copy the **Web app URL** (ends in `/exec`).

## 4 · Tell the website (1 min)
- [ ] In this repo, open `src/config/site.ts` and paste the URL into `formsEndpoint: ''`.
- [ ] Commit and push. Done — the site now sends leads to the sheet + your inbox.

## 5 · Test (1 min)
- [ ] In the script editor run **`sendTestLead`** → you get two emails and a row in the sheet.
- [ ] Then fill the real form on the live site once.

## Your dashboard
`<web app URL>?view=dashboard&key=<dashboard key>` — bookmark it on your phone.

## What happens automatically
| When | What |
| --- | --- |
| Every form | Row in **Leads** (or **Spam**), email to you with Reply / WhatsApp buttons, thank-you email to the client |
| 9:00 IST daily | Digest of new leads + anyone still waiting |
| 18:00 IST daily | Gentle reminder for Hot/Warm leads not answered in ~20 h |

In the sheet, change **Status** (New → Replied → Call booked → Quoted → Won/Lost) as you go. The reminders stop once Status isn't "New".

## Settings (optional)
Script editor → Project Settings → **Script properties**: `OWNER_EMAIL`, `STUDIO_NAME`, `SITE_URL`, `REPLY_PROMISE`.

## Turn on AI answers in the chat (optional, 5 min)
The chat bubble (Udaan, the little plane) already answers common questions from the site's own notes. To let it answer anything with AI:
- [ ] Sign in at <https://platform.claude.com> → **API keys** → create a key (it starts with `sk-ant-`). Add a little credit under **Billing**.
- [ ] Script editor → Project Settings → **Script properties** → add `ANTHROPIC_API_KEY` = your key. Never put the key in the website code.
- [ ] Optional: `CHAT_DAILY_LIMIT` (default 300 replies a day) caps the bill. Each visitor also gets at most 30 replies every 6 hours.
- [ ] Deploy a new version (see below). Make sure `formsEndpoint` is set in the site settings.

If the key is missing, the limit is reached or the AI is slow, the chat quietly falls back to its built-in answers.

## Changed `Code.gs` later?
**Deploy → Manage deployments → ✏️ → Version: New version → Deploy.** The URL stays the same.

## Limits
A free Gmail account can send ~100 emails/day from scripts — plenty for a studio. Spam never triggers emails.
