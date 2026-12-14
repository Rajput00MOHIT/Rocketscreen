# Content Audit & Proposal: Three Players

- **Page URL:** `/product/three-players`
- **Objective & Target Audience:** Currently renders the exact same components (`ThreePlayersHero`, `ThreePlayersShowcase`, `SimplifyManagementSection`) as `/product/players`.

## Existing Content
- Identical rendered copy to `/product/players`, with separate metadata (`Three Players | RocketScreens Digital Signage`).

## Content Problems
- **Duplicate route / SEO cannibalization:** Two indexable pages with identical H1s and content split search signals and confuse crawlers.

## Recommended Replacement
1. **Recommended (No UI change):** Configure a `301` permanent redirect from `/product/three-players` to `/product/players` in `next.config.mjs`, and remove `threePlayers` from `ROUTES.marketing`.
2. **Alternative (if kept live):** Repurpose as a step-by-step **Player Setup Guide** (H1: *How to set up a RocketScreens player*), using the 3 existing rows for Fire TV/Android setup, Desktop app setup, and WebTV browser setup.

## Reason for Changes
- Eliminates duplicate-content SEO issues cleanly or gives the URL a distinct search intent ("how to set up digital signage player").

## Verified Product Facts
- Physical Player requires installing RocketScreens from the device app store (e.g., Amazon Appstore on Fire TV) and claiming the player in the CMS.
- WebTV Player uses a browser registration link claimed in the account.

## Suggested CTA
- **Watch setup tutorials** (`/resources/video-tutorials`) or **Start Free Trial**.
