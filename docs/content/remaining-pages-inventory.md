# Remaining Pages Content Inventory

**Project:** RocketScreens Website Redesign
**Context Reference:** `.agents/product-marketing.md` (v1, 2026-12-14)
**Status:** Audit & Proposal Complete — Awaiting Page-by-Page Approval

---

## 1. Strictly Excluded (Protected) Pages

Per project instructions, these 4 routes already have approved content and were **excluded** from editing or restructuring:

| Route | File | Status |
|---|---|---|
| `/` | `src/app/page.tsx` | Excluded (Protected) |
| `/product` | `src/app/product/page.tsx` | Excluded (Protected) |
| `/about` | `src/app/about/page.tsx` | Excluded (Protected) |
| `/resources` | `src/app/resources/page.tsx` | Excluded (Protected) |

---

## 2. Inventory of Remaining Pages (17 Pages)

| # | Route | Source File(s) | Current Audit Status | Doc File |
|---|---|---|---|---|
| 1 | `/product/players` | `src/app/product/players/page.tsx`, `ThreePlayersHero.tsx`, `ThreePlayersShowcase.tsx` | Updated copy in place; remaining gap: OS/hardware minimum specs & comparison table/FAQ | [product-players.md](./product-players.md) |
| 2 | `/product/three-players` | `src/app/product/three-players/page.tsx` | Duplicate of `/product/players`; still has old hero/showcase defaults if not redirected | [product-three-players.md](./product-three-players.md) |
| 3 | `/product/integrations` | `src/app/product/integrations/page.tsx`, `ProductIntegrationsDirectory.tsx`, `integrations-data.ts` | Copy updated; still lists only 10 of 74 live apps & lacks `/contact` link in empty state | [product-integrations.md](./product-integrations.md) |
| 4 | `/industries` | `src/app/industries/page.tsx`, `IndustriesHero.tsx`, `SmartScreensEverySpace.tsx`, `industries-data.ts` | Updated copy in place; missing *Places of Worship* & confirmation of *Personal Use* | [industries.md](./industries.md) |
| 5 | `/solutions` | `src/app/solutions/page.tsx`, `SolutionsHero.tsx`, `team-clearer-view-data.ts`, `achieve-cards-data.ts`, `spaces-data.ts` | Updated copy in place; links point to hubs until `/resources/[slug]` exists | [solutions.md](./solutions.md) |
| 6 | `/integrations` | `src/app/integrations/page.tsx`, `IntegrationHero.tsx`, `integration-categories-data.ts`, `ExploreIntegrations.tsx` | Copy updated; `ExploreIntegrations` Social filter still empty & needs YouTube/Vimeo | [integrations.md](./integrations.md) |
| 7 | `/pricing` | `src/app/pricing/page.tsx`, `PricingHero.tsx`, `pricing-data.ts`, `pricing-faq-data.ts` | Updated pricing & FAQ; still needs visible `*`/`**` footnote definitions & BusinessApps alignment | [pricing.md](./pricing.md) |
| 8 | `/resources/video-tutorials` | `src/app/resources/video-tutorials/page.tsx`, `VideoTutorialsHero.tsx`, `TutorialDirectory.tsx`, `tutorials-data.ts` | Hero/heading updated; `tutorials-data.ts` still has only 4 of 17 live tutorials & old categories | [video-tutorials.md](./video-tutorials.md) |
| 9 | `/blog` | `src/app/blog/page.tsx`, `BlogHero.tsx`, `BlogListingHeader.tsx`, `blogData.ts` | Hero/header updated; `blogData.ts` still has 6 placeholder/unverified posts & old categories | [blog.md](./blog.md) |
| 10 | `/book-a-demo` | `src/app/book-a-demo/page.tsx`, `DemoHero.tsx`, `DemoRequestForm.tsx` | Copy updated; form asks for time without date or time zone | [book-a-demo.md](./book-a-demo.md) |
| 11 | `/contact` | `src/app/contact/page.tsx`, `ContactForm.tsx` | Copy updated; lacks Topic selector & verified NAP block below/beside form | [contact.md](./contact.md) |
| 12 | `/faq` | `src/app/faq/page.tsx` | Full 18-Q FAQ updated; needs V-13 confirmation ("unlimited players" vs per-screen pricing) | [faq.md](./faq.md) |
| 13 | `/support` | `src/app/support/page.tsx`, `SupportHero.tsx`, `SupportSearch.tsx`, `HelpCategories.tsx`, `supportCategories.ts` | Copy & routes updated; `SupportSearch` not yet wired to `knowledge.rocketscreens.com` | [support.md](./support.md) |
| 14 | `/login` | `src/app/login/page.tsx`, `LoginModal.tsx`, `LoginForm.tsx`, `SocialLogin.tsx` | Metadata & errors updated; posts to unimplemented `/api/auth/login` & shows unconfigured social auth | [login.md](./login.md) |
| 15 | `/privacy-policy` | `src/app/privacy-policy/page.tsx` | Metadata & date updated; body still 3-paragraph summary instead of full verbatim live GDPR/CCPA policy | [privacy-policy.md](./privacy-policy.md) |
| 16 | `/terms-and-conditions` | `src/app/terms-and-conditions/page.tsx` | Metadata & date updated; body still 3-paragraph summary instead of full verbatim live 16-section Terms | [terms-and-conditions.md](./terms-and-conditions.md) |
| 17 | `404` (`NotFoundPage`) | `src/components/shared/NotFound/NotFoundPage.tsx` | Heading/description fixed; optional quick navigation links can be added | [not-found.md](./not-found.md) |
