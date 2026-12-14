# Content Audit & Proposal: Blog

- **Page URL:** `/blog` (Live equivalent: `/resources` listing)
- **Objective & Target Audience:** Searchable article listing for researchers comparing signage tools and learning how to display dashboards.

## Existing Content
- **Hero:** Badge `Blog`, H1 `Ideas for putting your business on screen`.
- **Listing:** H2 `Latest articles`, search input, category filter, and 9 cards in `src/data/blog/blogData.ts`.

## Content Problems
- **6 fabricated/placeholder posts in `blogData.ts`:** Only 3 of the 9 posts match real live articles (NoviSign alternatives, Digital Signage Control, Rise Vision alternatives). The other 6 — including *"Product Update: Faster Offline Caching and Instant Channel Sync"* and a manufacturing customer story — do not exist on the live site and make unverified product/customer claims.
- **No article detail route (`/resources/[slug]` or `/blog/[slug]`):** Clicking cards does not lead to full articles yet.
- **Generic search placeholder & categories:** Update categories to match actual content clusters (Dashboards on TV, Sales performance & leaderboards, Workplace communication, Operations visibility, Industries, Choosing digital signage, Content & design, Product news).

## Recommended Replacement
- Remove the 6 unverified/placeholder posts from `blogData.ts` and populate only verified live articles from the CMS/inventory, linking to `/resources/[slug]`.
- Update search placeholder in `BlogSearch.tsx` to *"Search articles — e.g. Power BI, leaderboards, Slack"*.

## Reason for Changes
- Prevents publishing fabricated product release notes or customer stories while organizing articles by real buyer topics.

## Verified Product Facts
- Live `/resources` hosts 212 articles, including NoviSign alternatives, Digital Signage Control, and Rise Vision alternatives.

## Suggested CTA
- **Read article** on cards; **Start Free Trial** in global CTA.
