# Content Audit & Proposal: Support Portal

- **Page URL:** `/support` (Live equivalent: `https://knowledge.rocketscreens.com/en/knowledge`)
- **Objective & Target Audience:** Help existing customers and trial users find setup answers or reach support.

## Existing Content
- **Hero:** Badge `Support`, H1 `How can we help?`, description pointing to knowledge base, setup videos, and support team.
- **Search & Categories:** `SupportSearch` with 5 suggested keywords (`Pair a screen`, `Connect Power BI`, `Google Slides`, `Offline playback`, `Change screen orientation`) and 5 category cards (`Getting started`, `Integrations`, `Channels & content`, `Players & hardware`, `Contact support`).

## Content Problems
- **Search submission target:** `SupportSearch` does not yet route queries to `https://knowledge.rocketscreens.com/en/knowledge` when submitted without an `onSearchSubmit` handler.
- **Knowledge base links:** Category cards currently route to internal site pages (`/resources/video-tutorials`, `/product/integrations`, `/resources`, `/product/players`, `/contact`) rather than dedicated knowledge-base sections until KB URLs are confirmed.

## Recommended Replacement
- Keep the updated hero, suggested keywords, and 5 category titles/descriptions.
- Pending approval: wire `onSearchSubmit` to open the verified `knowledge.rocketscreens.com` search URL, and confirm whether `Integrations` / `Channels & content` cards should link directly to KB sections.

## Reason for Changes
- Eliminates the broken `/support/*` 404 routes and makes the search panel immediately useful for customers.

## Verified Product Facts
- Live navigation links Knowledge Base to `knowledge.rocketscreens.com`.

## Suggested CTA
- **Search** knowledge base or **Contact support** (`/contact`).
