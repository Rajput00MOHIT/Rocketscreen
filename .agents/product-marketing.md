# Product Marketing Context

**Document version:** v1
**Last updated:** 2026-12-14

---

## 1. Product Overview (What RocketScreens Actually Is)

- **One-liner:** Cloud-based digital signage software that displays live business dashboards, KPIs, and company announcements from the apps teams already use onto any TV or office screen.
- **What it does:** RocketScreens connects to business applications (such as Salesforce, Power BI, Tableau, Google Workspace, Microsoft 365, Asana, Trello, and Jira), combines live app views with uploaded files (images, videos, PDFs, PowerPoint) and built-in Canva designs into **Channels**, and broadcasts them to **Players** (Physical media devices, Desktop apps, or Smart TV WebTV browsers) managed from one web CMS or mobile app.
- **Product category:** Digital Signage Software / Business Dashboard & Workplace TV Software.
- **Product type:** B2B SaaS (web CMS + mobile management apps + Physical / Desktop / WebTV player clients).
- **Business model & pricing (verified from live `/pricing-plans` & repo `pricing-data.ts`):**
  - **14-day free trial**, no credit card required.
  - **Standard:** \$15/screen/month (monthly) or \$10/screen/month (billed annually; save 33%) — Physical & Desktop players, up to 10 CMS users, 1 workspace, 1 GB storage, up to 10 channels.
  - **Professional (Most Popular):** \$25/screen/month (monthly) or \$20/screen/month (billed annually; save 20%) — adds WebTV players\*, Schedules, Announcements, Premium (Pro) apps, up to 5 workspaces, up to 50 CMS users, 10 GB storage, chat support.
  - **Enterprise:** Custom pricing (billed annually, minimum screens required) — adds Streams\*\*, SSO, white-label, dedicated environments (single-tenant, BYOC), custom integrations, API access, unlimited CMS users/workspaces/channels/apps, 50 GB storage, dedicated success team.

---

## 2. Product Positioning

RocketScreens is positioned for **organizations that run on live business data**, not just static promotional posters:
- **Core positioning:** Unlike generic digital signage tools built mainly for static slides, menus, and ad loops, RocketScreens connects directly to operational, sales, BI, and collaboration tools so live KPIs, leaderboards, and team updates stay visible across offices, sales floors, and shared spaces without manual exports or screenshots.
- **Three-player flexibility:** Teams can mix dedicated **Physical Players** (e.g., Fire TV Stick / Android media player), **Desktop Players** (spare PCs), and hardware-free **WebTV Players** (smart TV browser) in one account.

---

## 3. Target Customers & Buyer Personas

- **Target companies:** Small and mid-sized organizations, multi-office businesses, and enterprise departments across Corporate, Sales-driven orgs, Healthcare, Education, Hospitality, Retail, Entertainment, Small Businesses, and Places of Worship. *(Assumption / needs verification: Personal Use appears in live/redesign industry lists — confirm whether it remains an active target segment.)*
- **Primary decision-makers:** Operations leaders, Sales Operations / VP of Sales, IT Directors / Admins, HR / Internal Communications, and Office / Facilities Managers.
- **Primary use case:** Putting live dashboards (Salesforce, Power BI, Tableau, Grafana), sales leaderboards (RocketRankings), schedules, and company announcements onto shared TVs and office displays.
- **Jobs to be done:**
  - Keep teams aligned on real-time goals and KPIs without extra meetings or status emails.
  - Recognize sales wins and drive friendly competition with live leaderboards.
  - Manage screens across multiple rooms, departments, or office locations from one central dashboard (and mobile app).

| Persona | Cares about | Challenge | Value we promise |
|---|---|---|---|
| **Sales / RevOps Leader (Champion)** | Quota visibility, deal celebration, CRM adoption | Reps ignore buried CRM reports; wins go unseen | Live Salesforce/HubSpot dashboards and RocketRankings leaderboards on floor TVs |
| **IT Director / Admin (Technical Buyer)** | Security, minimal hardware upkeep, offline resilience | Managing passwords/public links, remote troubleshooting, hardware sprawl | No shared logins/public Power BI links (verify scope across apps), offline content caching, mixed Physical/Desktop/WebTV players |
| **Operations / Facilities / HR Manager (User)** | Easy updates, department autonomy, multi-site control | Outdated slides, scattered tools, bottlenecked updates | Drag-and-drop channels, workspaces/player groups per team, scheduling, mobile control |
| **Executive / Finance (Economic Buyer)** | Clear ROI, predictable per-screen pricing, low risk | Upfront hardware/contract lock-in | \$10–\$25/screen/month (annual/monthly), 14-day no-card trial, start on existing TVs/PCs |

---

## 4. Customer Pain Points

- **Core problem:** Critical metrics, project boards, and company announcements sit trapped inside CRM, BI, inbox, and PM tools where employees rarely look unless prompted.
- **Why alternatives fall short:**
  - Manual slide decks / USB drives go stale immediately and require repeating work across screens.
  - Generic signage platforms focus on media loops and require workarounds/screenshots to display live authenticated dashboards.
- **Cost & emotional tension:** Missed targets, unnoticed wins, repeated status questions in meetings, and wasted wall TVs that stay blank or show outdated slides.

---

## 5. Product Capabilities & Feature-to-Benefit Mapping

| Capability / Feature | What it does (Verified) | Customer Benefit |
|---|---|---|
| **App Integrations & Pro Apps** | Connects to CRM, BI, PM, calendar, document, news, weather, and social apps (74 apps verified on live `/apps` directory; Pro apps on Professional+) | Dashboards and feeds update automatically from the source without screenshots or exports |
| **RocketRankings** | Live sales leaderboards built from Salesforce or HubSpot activity | Motivates reps and makes quota progress visible all day |
| **Content Library & Built-in Canva** | Upload images, videos, PDFs, PowerPoint; design slides inside the dashboard with Canva; organize via Workspaces, favorites, and tags | One place for both live data and branded announcements |
| **Channels (Drag-and-Drop Playlists)** | Combine apps, uploads, and Canva designs; set item durations; clone, lock, and preview | Build once and update every assigned screen in seconds |
| **Three Player Types** | Physical (Fire TV / Android), Desktop app, and WebTV (smart TV / PC browser) | Start fast with existing hardware or standardize on dedicated always-on players |
| **Offline Caching** | Players cache content locally and keep playing if network drops; offline alerts available *(verify exact trigger behavior)* | Screens stay reliable during Wi-Fi hiccups |
| **Workspaces & Player Groups** | Segment apps, channels, and players by department, team, or location | Each team runs its own screens without stepping on others |
| **Scheduling (Professional+)** | Schedule channels by day/time with schedule preview (fast-forward/rewind) | Right content plays automatically for morning standups, shifts, or lobby hours |
| **Mobile App (iOS, Android, Amazon)** | Manage channels, players, schedules, and Canva designs on the go *(verify Amazon Appstore URL & current feature parity)* | Update screens from anywhere without returning to a desk |

---

## 6. Real Differentiators

1. **Built for live business data, not just media loops:** Direct integrations with operational tools (Salesforce, Power BI, Tableau, Jira, Asana, Grafana, Datadog) plus **RocketRankings** sales leaderboards.
2. **Flexible 3-player deployment:** Mix Physical, Desktop, and hardware-free WebTV players in the same account.
3. **Origin grounded in enterprise performance management:** Founded by Scott Preszler after 25+ years building performance management systems (US-Analytics) to solve the visibility gap for dashboards and KPIs.
4. **Department-level autonomy:** Workspaces and player groups let Sales, IT, Marketing, HR, and Operations manage their own screens centrally.

---

## 7. Brand Voice & Writing Style

- **Voice attributes:**
  - **Direct & plain-spoken:** Lead with what the product does and who it helps; avoid SaaS fluff (*"transform your synergy"*, *"elevate to unprecedented levels"*).
  - **Practical & concrete:** Name real apps (Salesforce, Power BI), real hardware (Fire TV, Android, smart TV browser), and real mechanics (channels, players, schedules).
  - **Credible & transparent:** State plan requirements (e.g., WebTV and Scheduling on Professional+) and trial terms (14 days, no card) openly.
- **Tone by context:**
  - *Marketing / Hero:* Crisp, outcome-led, scannable.
  - *Support / FAQ:* Answer in the first sentence, then give steps.
  - *Errors / Forms:* Blame-free, specific, helpful fallback (`info@rocketscreens.com`).

---

## 8. Approved Product Terminology

| Term | Approved Meaning & Usage | Avoid |
|---|---|---|
| **Channel** | A playlist combining apps, uploaded files, and Canva designs assigned to screens. | "Broadcast feed", "stream" (unless referring to Enterprise Streams) |
| **Player** | Software/hardware endpoint showing a channel on a screen: **Physical Player**, **Desktop Player**, or **WebTV Player**. | Mixing "Virtual Player" / "Web Player" inconsistently (unless clarified as Enterprise Stream/Web link) |
| **Workspace** | Team, department, or location container for segmenting content, apps, and channels. | "Sub-account" |
| **Player Group** | Group of players organized by location or audience. | "Device cluster" |
| **RocketRankings** | RocketScreens' live leaderboard app for Salesforce and HubSpot. | Generic "gamification widget" |
| **Pro Apps** | Premium integrations included on Professional and Enterprise plans. | Calling free apps (YouTube, Google Drive, Confluence) "Pro" |

---

## 9. Verified Claims vs. Unsupported / Unverified Claims

### Verified Facts (Observed in Live Site & Codebase)
- Legal entity in footer & privacy policy: **RocketScreens Solutions, LLC**; contact email `info@rocketscreens.com`. *(Note: `brand.ts` lists `RocketScreens Inc.` and `support@rocketscreens.com`, and live Terms reference `US-Analytics` — needs reconciliation.)*
- **14-day free trial, no credit card required.**
- **3 primary player types** in product UI: Physical Player (Fire TV, Android), Desktop Player, WebTV Player.
- **74 apps** publicly listed across 3 pages on live `https://www.rocketscreens.com/apps`.
- **Live pricing tiers:** Standard (\$15 monthly / \$10 annual per screen), Professional (\$25 monthly / \$20 annual per screen), Enterprise (Custom).
- **Named customer testimonials on live site:** Sean Simkins (TCWGlobal), Patrick F. (VP of Technology), Jim Decker (CheckedUp), Brett K. (IT Director), Wyatt Humphreys (Renton Regional Fire Authority).

### Unsupported / Contradictory Claims (Do NOT Publish Without Verification)
- **"100+ integrations" / "120+ integrations":** Live `/apps` directory lists **74** apps; pricing lists "Up to 100 apps" / "Up to 120+ Standard & Pro Apps". Use **"dozens of apps"** or name specific apps until exact live count is verified.
- **"More direct integrations than any other digital signage provider":** Unsubstantiated superlative — remove.
- **"First-ever mobile-friendly digital signage solution":** Unsubstantiated superlative — remove.
- **"4.8 rating / 500+ Reviews"** (`RatingSummary.tsx`): No verified third-party review source (G2/Capterra/Trustpilot) linked — remove or replace with verified source.
- **Reworded quotes in `TestimonialsSection.tsx`:** Repo contains paraphrased quotes attributed to Sean Simkins (`TCGWGlobal` typo) and Patrick F. — replace with verbatim approved quotes.
- **4 vs. 3 Player Types & "Unlimited players" vs. per-screen pricing:** Live FAQ mentions 4 players (Virtual, Physical, Web URL, Stream) and "unlimited players on any tier" while pricing is per screen — needs product confirmation.
- **Multiple Dallas/Frisco/Addison/McKinney addresses** across live pages vs. `Frisco, TX 75033` in footer.
- **No-login / no-public-link Power BI security claim:** Confirm whether this applies only to Power BI or to all OAuth/BI integrations.
- **Placeholder blog posts (`blogData.ts`):** 6 of 9 posts in the redesign repo do not exist on the live site (including fabricated product update / customer story entries).

---

## 10. Customer Objections & Anti-Personas

| Objection | Response / Proof Needed |
|---|---|
| *"We don't want to buy dedicated signage hardware for every TV."* | Start with **WebTV Player** (smart TV browser) or **Desktop Player** (existing PC); add Physical Players only for always-on screens. |
| *"Dashboards break or require sharing admin logins on wall TVs."* | RocketScreens connects through your account so viewers don't log in *(verify scope beyond Power BI)*. |
| *"What happens if Wi-Fi drops?"* | Players cache content locally and keep playing offline *(verify exact cache duration/behavior)*. |
| *"Each department wants different content."* | Workspaces and player groups let Sales, IT, Marketing, and Operations manage their own screens independently. |

- **Anti-persona (poor fit):** Organizations wanting only outdoor LED/billboard ad-network programmatic DOOH bidding, or heavy custom multi-zone video-wall hardware synchronization without business-app data needs *(confirm with product team)*.

---

## 11. CTA Strategy

- **Primary conversion action:** **Start Free Trial** (14-day free trial, no credit card required → app signup). Best for self-serve evaluators, single-team buyers, and small-to-midsize teams.
- **Secondary conversion action:** **Book a Demo** (`/book-a-demo` — 20-minute live walkthrough). Best for multi-location buyers, IT/security evaluators, and Enterprise prospects.
- **Supporting conversion / retention actions:** **Contact Sales / Talk to Us** (`/contact`) for Enterprise/custom integrations; **Watch Videos** (`/resources/video-tutorials`) and **Support Portal** (`/support`) for trial activation.
- **App download strip (`FixedBottomCTA`):** Update placeholder Google Play / App Store root URLs to actual RocketScreens store listing URLs before launch.

---

## 12. Competitor Research Requirements

Before writing comparison pages (`X vs RocketScreens` / `RocketScreens vs X`) or sales battle cards, research and verify current pricing, dashboard integration depth, and player models for direct digital signage competitors already targeted in the blog cluster:
- **Direct digital signage SaaS competitors:** ScreenCloud, OptiSigns, Yodeck, Rise Vision, NoviSign, TelemetryTV, Raydiant, Screenly (Anthias), Xibo, Play Digital Signage.
- **Secondary alternatives:** PowerPoint / Google Slides loops on USB/TV, manual browser tabs on mini-PCs, dedicated BI wallboards.
- **What to verify per competitor:** Per-screen starting price, native authenticated BI/CRM integrations (Power BI, Salesforce, Tableau) vs. embed/URL-only workarounds, sales leaderboard support, and smart-TV browser/hardware requirements.

---

## 13. Changelog

- **v1 (2026-12-14)** — Initial product marketing context auto-drafted from codebase audit, existing redesign routes, and live `rocketscreens.com` inventory. Separated verified facts from unverified claims and open product/legal questions.
