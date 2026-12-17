# Upgate — website

**Art × Internet × Technology.** The site for Upgate, an independent design & technology studio from India.

- **Stack:** Astro 7 (static) · GSAP + ScrollTrigger + SplitText · Lenis · Three.js (living Starry Night hero) · React islands with [React Bits](https://github.com/DavidHDev/react-bits) (ImageTrail, DomeGallery) · matter-js
- **Look:** “Museum After Hours” palette (canvas `#F1EBDD`, ink `#191A17`, vermilion `#D9573B`, moss `#59664D`, ultramarine `#344A9A`), Fraunces + Familjen Grotesk + IBM Plex Mono, public-domain paintings (see `/credits/`)
- **Leads:** multi-step enquiry form, project planner (no prices), free Lighthouse audit → Google Apps Script backend (`backend/`) → Google Sheet CRM + Gmail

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
| Email, WhatsApp, socials, availability, **forms endpoint** | `src/config/site.ts` |
| Services, timelines, FAQs per service | `src/data/services.ts` |
| Concept projects (portfolio) | `src/data/work.ts` |
| Real testimonials (only real ones!) | `src/data/testimonials.ts` |
| Artworks + wall labels | `src/data/art.ts` (images in `public/art`) |
| Journal articles | `src/content/journal/*.md` |
| Project planner options | `src/data/planner.ts` |

## Go live
1. **Backend:** follow [`backend/SETUP.md`](backend/SETUP.md) (≈10 min).
2. **GitHub Pages:** repo → Settings → Pages → Source: **GitHub Actions**. Merge to `main` → the workflow in `.github/workflows/deploy.yml` builds and publishes.
3. **Custom domain (optional):** Settings → Pages → Custom domain (e.g. `upgate.in`), then add a repository **variable** `SITE_URL=https://upgate.in`.

## Honesty rules
Portfolio brands are fictional concept projects and are labelled that way everywhere. No invented clients, ratings or testimonials.
