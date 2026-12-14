# Content Audit & Proposal: Book a Demo

- **Page URL:** `/book-a-demo` (Live equivalent: `/schedule-demo`)
- **Objective & Target Audience:** Convert qualified multi-screen or enterprise buyers into scheduled 20-minute live walkthroughs.

## Existing Content
- **Hero:** Badge `Book a demo`, H1 `See RocketScreens with your own apps and screens`, description promising a 20-minute walkthrough.
- **Form (`DemoRequestForm.tsx`):** `Name *`, `Work email *`, `Phone number *`, `Preferred time *` (clock picker), `Request my demo` button.

## Content Problems
- **Time without Date or Time Zone:** `Preferred time` lets users pick `04:00 PM` without selecting a date or time zone, which creates scheduling ambiguity.
- **Missing qualification context (optional):** Knowing number of screens or target apps helps specialists prepare the 20-minute demo.
- **Confirm SLA:** Confirm the "20-minute live demo" and "within one business day" response promise with sales.

## Recommended Replacement
- Keep the current hero and form copy.
- Pending functional approval: add **Preferred date** and **Time zone** alongside `Preferred time`, plus a short privacy note below the button (*"We'll only use your details to arrange the demo. See our Privacy Policy."*).

## Reason for Changes
- Reduces back-and-forth emails and no-shows caused by missing dates/time zones.

## Verified Product Facts
- Live `/schedule-demo` offers a 20-minute live demo.
- Fallback contact email in form error state: `info@rocketscreens.com`.

## Suggested CTA
- **Request my demo** (primary submit), plus fallback text link: *"Prefer to try it yourself? Start a 14-day free trial."*
