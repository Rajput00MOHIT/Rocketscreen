# Content Audit & Proposal: Video Tutorials

- **Page URL:** `/resources/video-tutorials` (Live equivalent: `/videos`)
- **Objective & Target Audience:** Self-serve onboarding hub helping trial users and evaluators set up accounts, channels, devices, and app connections.

## Existing Content
- **Hero:** Badge `Video tutorials`, H1 `RocketScreens video tutorials`, clear onboarding description.
- **Directory:** H2 `Watch a tutorial`, filters (`All`, `Multipurpose`, `Sales Teams`, `Dashboards and Analytics`, `Productivity`), and **4** tutorials in `tutorials-data.ts` (`Account Sign-up`, `Navigate Home Screen`, `Create a Channel`, `Upload Content`).

## Content Problems
- **Missing 13 of 17 live tutorials:** Live `/videos` has 17 tutorials (including `Register + Add Devices`, `Add Recipients`, `Connect to Power BI`, `Salesforce`, `Tableau`, `Trello`, `Grafana`, `Jira`, `Databox`, `Canva`, `Asana`, `PowerPoint`, `Add Apps to a Channel`).
- **Mis-categorized item & confusing filter labels:** `Upload Content` is filed under `Dashboards and Analytics`; filter labels can be clearer (`All`, `Getting started`, `Connect apps`, `Devices & sharing`).
- **Missing video URLs / thumbnails / durations:** `videoUrl` is currently unset in `tutorials-data.ts`.

## Recommended Replacement
- Update `tutorials-data.ts` (once video URLs/thumbnails are provided) to restore all **17** tutorials with 1-line descriptions and clearer categories (`Getting started`, `Connect apps`, `Devices & sharing`).

## Reason for Changes
- Helps trial users reach a live screen faster and turns tutorial pages into practical onboarding support.

## Verified Product Facts
- Live `/videos` lists 17 tutorials covering account setup, channels, devices, recipients, and 10+ app connections.

## Suggested CTA
- Play tutorial modal; secondary link to **Support Portal** (`/support`) or **Start Free Trial**.
