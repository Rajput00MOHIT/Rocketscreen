# RocketScreens — Remaining Pages Content Audit & Change Summary

**Context Source:** `.agents/product-marketing.md` (`v1`, `2026-12-14`)
**Inventory:** `docs/content/remaining-pages-inventory.md`

---

## 1. Excluded (Protected) Pages

Per instructions, no changes were made or proposed for:
- `/` (`src/app/page.tsx`)
- `/product` (`src/app/product/page.tsx`)
- `/about` (`src/app/about/page.tsx`)
- `/resources` (`src/app/resources/page.tsx`)

---

## 2. High-Priority Content & Data Gaps Remaining (Requires Approval Before Implementation)

| Priority | Page(s) | Issue Found | Proposed Action |
|---|---|---|---|
| **P0 — Legal** | `/privacy-policy`, `/terms-and-conditions` | Both routes currently render 3-paragraph summaries instead of the full verbatim GDPR/CCPA policy (~2,700 words) and 16-section Terms (~4,750 words). | Migrate verbatim live legal text after legal counsel resolves entity names (`RocketScreens Solutions, LLC` vs `RocketScreens LLC` vs `US-Analytics`) and office address. |
| **P0 — Routing & Auth** | `/product/three-players`, `/login` | `/product/three-players` duplicates `/product/players`. `/login` posts to unimplemented `/api/auth/login` and links to non-existent `/free-trial`. | Add `301` redirect `/product/three-players` → `/product/players` (and legacy HubSpot URLs) in `next.config.mjs`; redirect `/login` → `https://app.rocketscreens.com/login/` and `/free-trial` → `https://app.rocketscreens.com/signup`. |
| **P1 — Data Completeness** | `/product/integrations`, `/resources/video-tutorials`, `/blog`, `/integrations` | Directory has 10 of 74 live apps; Video Tutorials has 4 of 17 live tutorials; Blog has 6 unverified/placeholder posts in `blogData.ts`; Integrations overview Social filter is empty. | Hydrate full 74-app dataset, all 17 tutorials (with `videoUrl`), verified live blog articles (removing placeholder posts), and add YouTube/Vimeo + Tableau to `ExploreIntegrations`. |
| **P1 — Pricing & Claims** | `/pricing`, `/faq`, `/industries` | Pricing has unexplained `*` and `**` footnote markers; FAQ Q9 ("unlimited players" vs per-screen pricing) needs sign-off; Industries is missing *Places of Worship* and needs confirmation on *Personal Use*. | Add visible footnote definitions on `/pricing`, confirm `V-09`/`V-10`/`V-13` with product team, and confirm *Places of Worship* / *Personal Use*. |
| **P2 — Forms & UX Copy** | `/book-a-demo`, `/contact`, `/support`, `404` | Demo picker lacks Date & Time Zone; Contact form lacks Topic selector & verified address; `SupportSearch` isn't wired to `knowledge.rocketscreens.com`; `404` has only 1 exit link. | Add Date/Time Zone on Demo, Topic select + verified NAP on Contact, wire Support search to KB, and add quick navigation links on `404`. |

---

## 3. Verification & Open Questions Checklist

1. **Entity & NAP (`V-06`, `V-07`):** Confirm one legal entity name and one official Texas office address for Contact, Footer, Privacy Policy, and Terms.
2. **Integration Count (`V-01`):** Live `/apps` lists 74 apps vs "100+" / "120+" in marketing copy — confirm exact count to publish.
3. **Player Types & Limits (`V-09`, `V-10`, `V-13`):** Confirm 3 vs. 4 player types (Physical, Desktop, WebTV, Streams), supported OS/hardware minimums, and per-screen billing vs unlimited registered players.
4. **External URLs (`V-24`, `V-25`):** Confirm live `app.rocketscreens.com` login/signup/reset URLs, `knowledge.rocketscreens.com` search URL, and Google Play / Apple App Store / Amazon Appstore URLs.
5. **Blog Migration (`V-18`, `V-21`):** Confirm keeping the 212 live articles at `/resources/[slug]` and removing the 6 placeholder posts in `blogData.ts`.
