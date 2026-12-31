# Upgate website

The website of Upgate Creative, https://upgate.in: websites, online stores, software and AI assistants for small businesses.

- **Stack:** Astro 7, static pages, no framework in the browser. The systems at `/projects/` run on a real SQLite database inside the page (sql.js).
- **Look:** black with one soft blue light, Upgate Sans (made from Mona Sans) and Instrument Serif (`src/styles/global.css`). No paintings, no strips. The design before December 2026 is in the branch `original-website`.
- **Enquiries:** a form with two boxes on every page, the project planner and the free audit go to a Google Apps Script backend (`backend/`), a Google Sheet and Gmail.

## Everyday commands
```bash
npm install          # once
npm run dev          # local preview at http://localhost:4321
npm run build        # production build into dist/
npm run test:backend # tests for the Apps Script backend
```

## Where to change things
| What | File |
| --- | --- |
| Email, WhatsApp, socials, **forms endpoint** | `src/data/settings.json` |
| Words on the home page | `src/data/home.json` |
| Services, timelines, FAQs per service | `src/data/services.json`, `src/data/focus.json` |
| Pages for one kind of business | `src/data/industries.json` |
| Texts to copy at `/texts/` | `src/data/texts.json` |
| Concept websites | `src/data/work.json` |
| Real testimonials (only real ones!) | `src/data/testimonials.json` |
| Journal articles | `src/content/journal/*.md` |
| Project planner options | `src/data/planner.ts` |

## Go live
1. **Backend:** follow [`backend/SETUP.md`](backend/SETUP.md) (≈10 min).
2. **GitHub Pages:** repo → Settings → Pages → Source: **GitHub Actions**. Merge to `main` → the workflow in `.github/workflows/deploy.yml` builds and publishes.
3. **Custom domain (optional):** Settings → Pages → Custom domain (e.g. `upgate.in`), then add a repository **variable** `SITE_URL=https://upgate.in`.

## Honesty rules
Portfolio brands are fictional concept projects and are labelled that way everywhere. No invented clients, ratings or testimonials.

## Edit content with Pages CMS (no code)

The repo has a `.pages.yml`, so [Pages CMS](https://pagescms.org) can edit the site's content:

1. Open **app.pagescms.org** and sign in with GitHub.
2. Install the Pages CMS GitHub app for **irijournal/upgate** only.
3. Open the repo and pick the branch that deploys the site (`claude/clever-hopper-6qhgfd`).
4. Edit and save. Each save is a commit; the site redeploys in about two minutes.

| In the CMS | What it changes |
| --- | --- |
| Journal | Blog posts (`src/content/journal`) |
| Backend projects | The sample backend projects and their pages (`src/content/projects`) |
| Proof | Real numbers and client logos on the home page and About; empty = nothing is shown |
| Testimonials | Client quotes on the home page and About; empty = nothing is shown |
| Team | People on the About page; hidden while empty |
| FAQs | FAQ page and the home page FAQ |
| Site settings | Email, WhatsApp, socials, form backend URL, analytics and search-console codes |

Images uploaded in the CMS go to `public/media/`. Only add real numbers, logos and quotes, with permission.
