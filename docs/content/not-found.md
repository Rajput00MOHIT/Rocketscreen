# Content Audit & Proposal: 404 — Page Not Found

- **Page URL:** Unmatched routes (`src/components/shared/NotFound/NotFoundPage.tsx`)
- **Objective & Target Audience:** Help visitors who land on a dead or moved URL recover cleanly.

## Existing Content
- **Eyebrow:** `404` / `Signal Not Found`
- **H1:** `This screen has gone off the grid`
- **Description:** `We checked every channel and player, but this page isn't broadcasting. It may have moved.`
- **CTA:** `Back to Homepage` (`/`)

## Content Problems
- **Single exit link:** Visitors looking for Pricing, Integrations, Blog, or Contact only have a single `Back to Homepage` button.
- **Redirect dependency:** Old live URLs (`/apps`, `/playertypes`, `/pricing-plans`, `/videos`, `/schedule-demo`, `/privacypolicy`, `/termsandconditions`) need `301` redirects in `next.config.mjs` so users don't hit 404 after launch.

## Recommended Replacement
- Keep the current heading and description.
- Pending approval: add a clean row of text links (*Product · Pricing · Apps & Integrations · Blog · Contact*) above or below `Back to Homepage`, and add `301` redirects for legacy HubSpot URLs in `next.config.mjs`.

## Reason for Changes
- Reduces bounce rate from broken/old links and preserves SEO equity across URL changes.

## Verified Product Facts
- Live URLs that change in the redesign: `/apps` → `/product/integrations`, `/playertypes` → `/product/players`, `/pricing-plans` → `/pricing`, `/videos` → `/resources/video-tutorials`, `/schedule-demo` → `/book-a-demo`, `/privacypolicy` → `/privacy-policy`, `/termsandconditions` → `/terms-and-conditions`.

## Suggested CTA
- **Back to Homepage** (`/`), plus quick links to Product, Pricing, Integrations, Blog, and Contact.
