# Connect the website to upgate.in@gmail.com (≈10 minutes)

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

## Changed `Code.gs` later?
**Deploy → Manage deployments → ✏️ → Version: New version → Deploy.** The URL stays the same.

## Limits
A free Gmail account can send ~100 emails/day from scripts — plenty for a studio. Spam never triggers emails.
