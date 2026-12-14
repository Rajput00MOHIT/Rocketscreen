# Content Audit & Proposal: Apps & Integrations Directory

- **Page URL:** `/product/integrations` (Live equivalent: `/apps`)
- **Objective & Target Audience:** Searchable directory allowing evaluators and users to confirm whether RocketScreens supports their tools and check plan tiers.

## Existing Content
- **Hero:** Badge `Apps & Integrations`, H1 `Every app you can show on a RocketScreens screen`, description explaining Pro apps on Professional+.
- **Directory:** H2 `Find an app`, search placeholder `Search apps — e.g. Power BI, Slack, weather`, filter `Category`, and **10** app cards (Salesforce, Power BI, Canva, Asana, Trello, Tableau, Jira, Confluence, Google Drive, YouTube).

## Content Problems
- **Incomplete app dataset:** Live `/apps` lists **74** apps across 3 pages; the redesign currently contains only **10** items in `integrations-data.ts`.
- **Category coverage:** `INTEGRATION_CATEGORIES` has 7 categories instead of the full consolidated set (e.g., Dashboards & BI, CRM & Sales, Calendars & Scheduling, Communication, News, Weather/Utilities).
- **Empty state CTA:** Currently offers only `Reset Filters`, missing a link to `/contact` for custom integration requests.

## Recommended Replacement
- Keep the current hero and card copy style ("Show/Display [what] on screen").
- Expand `integrations-data.ts` (once remaining vendor icons/tiers are verified) to include all 74 live integrations with accurate `FREE` vs `PRO` tags.
- Add a secondary text link in the empty state: *"Ask us about a custom integration → /contact"*.

## Reason for Changes
- Ensures buyers searching for Slack, Microsoft Teams, HubSpot, Looker Studio, Datadog, ServiceNow, or Google Calendar find them immediately instead of assuming they aren't supported.

## Verified Product Facts
- 74 apps are publicly listed on live `https://www.rocketscreens.com/apps`.
- Confluence, Google Drive, and YouTube are Free/Standard; Salesforce, Power BI, Canva, Asana, Trello, Tableau, and Jira are Pro.

## Suggested CTA
- Empty-state / Enterprise inquiry: **Contact us** (`/contact`) for custom integrations.
