# Content Audit & Proposal: Integrations Overview

- **Page URL:** `/integrations`
- **Objective & Target Audience:** Category-led overview for evaluators asking "Will RocketScreens show our business tools?"

## Existing Content
- **Hero:** Badge `Integrations`, H1 `Put the data from your business apps on every screen`.
- **Categories:** 6 alternating rows (*Dashboards & Analytics*, *CRM & Sales*, *Project Management*, *Social & Video*, *Calendars & Communication*, *Documents & Presentations*).
- **Popular Integrations:** H2 `Popular integrations` with filter pills (`All`, `Analytics`, `Productivity`, `Social Media`, `Creative`) and 8 cards.
- **FAQ:** 5 integration-specific questions.

## Content Problems
- **Empty Social Media filter:** In `ExploreIntegrations` (`integration-data.ts`), filtering by `Social Media` still returns zero cards and displays *"Social media integrations are scheduled for upcoming releases"*, contradicting the live directory (YouTube, Vimeo, Facebook, Instagram, X).
- **Generic card / destination:** Includes a generic `Google` card and lacks a `Tableau` card in the popular grid.

## Recommended Replacement
- Update `integration-data.ts` (on approval) to rename filter `Social Media` → `Social & Video`, add **YouTube** (`Social & Video`), replace generic `Google` with **Google Workspace** + **Tableau**, and update the empty-state copy to: *"No integrations in this category yet. Search the full directory or ask about a custom integration."*

## Reason for Changes
- Fixes the false claim that social/video integrations don't exist yet and gives evaluators accurate, clickable popular apps.

## Verified Product Facts
- Live directory includes YouTube, Vimeo, Facebook, Instagram, Twitter/X, Tableau, Google Workspace, and Microsoft 365.

## Suggested CTA
- **View all integrations** (`/product/integrations`).
